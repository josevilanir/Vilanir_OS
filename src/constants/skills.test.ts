import { describe, it, expect } from 'vitest'
import { EXPERIENCES } from '@/constants/experience'
import { PROJECTS } from '@/constants/projects'
import {
  SKILL_CATEGORIES,
  getExperiencesForSkill,
  getProjectsForSkill,
  type SkillDefinition,
} from '@/constants/skills'

describe('SKILL_CATEGORIES integrity & project/experience linking', () => {
  const allSkills = SKILL_CATEGORIES.flatMap((category) => category.skills)
  const validProjectIds = new Set(PROJECTS.map((p) => p.id))
  const validStacks = new Set(PROJECTS.flatMap((p) => p.stack))
  const validExperienceIds = new Set(EXPERIENCES.map((e) => e.id))

  function requireSkill(id: string): SkillDefinition {
    const found = allSkills.find((s) => s.id === id)
    if (!found) {
      throw new Error(`Expected skill "${id}" to exist in SKILL_CATEGORIES`)
    }
    return found
  }

  it('has unique category ids, skill ids, and skill names across all 5 categories', () => {
    expect(SKILL_CATEGORIES).toHaveLength(5)
    expect(new Set(SKILL_CATEGORIES.map((c) => c.id)).size).toBe(SKILL_CATEGORIES.length)
    expect(new Set(allSkills.map((s) => s.id)).size).toBe(allSkills.length)
    expect(new Set(allSkills.map((s) => s.name)).size).toBe(allSkills.length)
  })

  it('ensures every skill references valid aliases, projects, and experiences without resolving empty', () => {
    for (const skill of allSkills) {
      for (const alias of skill.stackAliases ?? []) {
        expect(validStacks.has(alias)).toBe(true)
      }
      for (const projectId of skill.projectIds ?? []) {
        expect(validProjectIds.has(projectId)).toBe(true)
      }
      if (skill.projectsFilterStack) {
        expect(validStacks.has(skill.projectsFilterStack)).toBe(true)
      }
      for (const expId of skill.experienceIds ?? []) {
        expect(validExperienceIds.has(expId)).toBe(true)
      }

      const matchedProjects = getProjectsForSkill(skill)
      const matchedExperiences = getExperiencesForSkill(skill)
      expect(matchedProjects.length + matchedExperiences.length).toBeGreaterThan(0)
      expect(new Set(matchedProjects.map((p) => p.id)).size).toBe(matchedProjects.length)
    }
  })

  it('resolves aliased stack names against PROJECTS without duplicates', () => {
    const tailwind = requireSkill('tailwind')
    const tailwindProjects = getProjectsForSkill(tailwind)
    expect(tailwindProjects.length).toBeGreaterThanOrEqual(6)
    expect(new Set(tailwindProjects.map((p) => p.id)).size).toBe(tailwindProjects.length)

    const csharp = requireSkill('csharp-dotnet')
    const csharpProjects = getProjectsForSkill(csharp)
    expect(csharpProjects.map((p) => p.id)).toEqual(
      expect.arrayContaining(['log-tecnologia-copa', 'log-tecnologia-api']),
    )
    expect(getExperiencesForSkill(csharp).map((e) => e.id)).toEqual(['log-tecnologia'])

    const prisma = requireSkill('prisma')
    expect(getProjectsForSkill(prisma).length).toBeGreaterThanOrEqual(5)
  })

  it('links Data Lake skills directly to the DATAPREV experience', () => {
    for (const skillId of ['oracle-sql', 'apache-spark', 'hadoop', 'apache-hive', 'etl']) {
      const skill = requireSkill(skillId)
      expect(getProjectsForSkill(skill)).toEqual([])
      expect(getExperiencesForSkill(skill).map((e) => e.id)).toEqual(['dataprev'])
    }
  })
})
