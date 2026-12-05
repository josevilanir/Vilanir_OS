import { describe, it, expect } from 'vitest'
import {
  PROJECTS,
  PROJECT_ORIGINS,
  PROJECT_PURPOSES,
  filterProjects,
  getAvailableStacks,
  getDeployedProjects,
  getOriginCounts,
  getPurposeCounts,
} from '@/constants/projects'

describe('PROJECTS catalog integrity', () => {
  it('contains 30 projects with unique ids and non-empty stacks', () => {
    expect(PROJECTS).toHaveLength(30)
    const ids = new Set(PROJECTS.map((p) => p.id))
    expect(ids.size).toBe(PROJECTS.length)

    for (const project of PROJECTS) {
      expect(project.name.trim().length).toBeGreaterThan(0)
      expect(project.description.trim().length).toBeGreaterThan(0)
      expect(project.stack.length).toBeGreaterThan(0)
    }
  })

  it('never exposes broken GitHub links on private repositories', () => {
    const privateRepos = PROJECTS.filter((p) => p.visibility === 'private')
    expect(privateRepos.length).toBeGreaterThan(0)
    for (const repo of privateRepos) {
      expect(repo.github).toBeUndefined()
    }
  })

  it('includes valid https URLs on all github and demo links', () => {
    for (const project of PROJECTS) {
      if (project.github) {
        expect(project.github).toMatch(/^https:\/\/github\.com\/josevilanir\//)
      }
      if (project.demo) {
        expect(project.demo).toMatch(/^https:\/\//)
      }
    }
  })

  it('excludes WeatherWise and classifies flagship client repos as client origin', () => {
    expect(PROJECTS.find((p) => p.id === 'weather-wise')).toBeUndefined()
    expect(PROJECTS.find((p) => p.id === 'double-hub')?.origin).toBe('client')
    expect(PROJECTS.find((p) => p.id === 'olimpiadas-ibb')?.origin).toBe('client')
    expect(PROJECTS.find((p) => p.id === 'log-tecnologia-copa')?.origin).toBe('training')
    expect(PROJECTS.find((p) => p.id === 'vilanir-os')?.origin).toBe('personal')
    expect(PROJECTS.find((p) => p.id === 'salesapple')?.origin).toBe('personal')
    expect(PROJECTS.find((p) => p.id === 'salesapple')?.purpose).toBe('landing')
  })
})

describe('project filter helpers', () => {
  it('filters by origin, purpose, stack, and combined criteria', () => {
    const clientProjects = filterProjects(PROJECTS, {
      origin: 'client',
      purpose: 'all',
      stack: 'all',
    })
    expect(clientProjects).toHaveLength(7)
    expect(clientProjects.every((p) => p.origin === 'client')).toBe(true)

    const clientLandings = filterProjects(PROJECTS, {
      origin: 'client',
      purpose: 'landing',
      stack: 'Next.js',
    })
    expect(clientLandings).toHaveLength(4)

    const csharpTraining = filterProjects(PROJECTS, {
      origin: 'training',
      purpose: 'labs',
      stack: 'C#',
    })
    expect(csharpTraining).toHaveLength(2)

    const impossible = filterProjects(PROJECTS, {
      origin: 'client',
      purpose: 'mobile',
      stack: 'C#',
    })
    expect(impossible).toHaveLength(0)
  })

  it('computes origin and purpose counts summing to total projects', () => {
    const originCounts = getOriginCounts(PROJECTS)
    expect(originCounts.all).toBe(PROJECTS.length)
    const originSum = PROJECT_ORIGINS.reduce((acc, o) => acc + originCounts[o.id], 0)
    expect(originSum).toBe(PROJECTS.length)

    const purposeCounts = getPurposeCounts(PROJECTS)
    expect(purposeCounts.all).toBe(PROJECTS.length)
    const purposeSum = PROJECT_PURPOSES.reduce((acc, p) => acc + purposeCounts[p.id], 0)
    expect(purposeSum).toBe(PROJECTS.length)
  })

  it('sorts available stacks by descending frequency then alphabetically', () => {
    const stacks = getAvailableStacks(PROJECTS)
    expect(stacks.length).toBeGreaterThan(0)
    for (let i = 1; i < stacks.length; i++) {
      const prev = stacks[i - 1]
      const curr = stacks[i]
      expect(
        prev.count > curr.count ||
          (prev.count === curr.count && prev.name.localeCompare(curr.name) <= 0),
      ).toBe(true)
    }
  })

  it('returns only projects with demo URLs from getDeployedProjects', () => {
    const deployed = getDeployedProjects(PROJECTS)
    expect(deployed.length).toBe(14)
    expect(deployed.every((p) => Boolean(p.demo))).toBe(true)
  })
})
