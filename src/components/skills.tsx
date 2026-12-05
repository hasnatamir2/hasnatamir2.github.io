'use client'

import { useState } from 'react'
import { motion, stagger, useReducedMotion } from 'motion/react'
import type { Skill } from '../types/content'
import { cn } from '../lib/utils'
import { Badge } from './ui/badge'
import { ToggleGroup, ToggleGroupItem } from './ui/toggle-group'

type SkillCategoryLabel =
  'All' | 'Frontend' | 'Backend' | 'Tools & DevOps' | 'Testing'

enum SkillCategory {
  ALL = 'all',
  FRONTEND = 'frontend',
  BACKEND = 'backend',
  TOOLS_DEVOPS = 'devops',
  TESTING = 'testing',
}

export default function Skills({ skills }: { skills: Skill[] }) {
  const reduceMotion = useReducedMotion()
  const [activeFilter, setActiveFilter] = useState<SkillCategory>(
    SkillCategory.ALL
  )

  const filters: { label: SkillCategoryLabel; value: SkillCategory }[] = [
    { label: 'All', value: SkillCategory.ALL },
    { label: 'Frontend', value: SkillCategory.FRONTEND },
    { label: 'Backend', value: SkillCategory.BACKEND },
    { label: 'Tools & DevOps', value: SkillCategory.TOOLS_DEVOPS },
    { label: 'Testing', value: SkillCategory.TESTING },
  ]

  const getSkillsByCategory = () => {
    if (activeFilter === SkillCategory.ALL) {
      return skills
    }

    return skills.filter((skill) => skill.category === activeFilter)
  }

  const displayedSkills = getSkillsByCategory()
  const staggerInterval = reduceMotion
    ? 0
    : Math.min(0.03, 0.6 / Math.max(displayedSkills.length - 1, 1))

  const getSkillColor = (skill: string) => {
    switch (skill) {
      case 'frontend':
        return 'bg-blue-600/10 dark:bg-blue-400/10 text-blue-600 dark:text-blue-400 border-blue-600/20 dark:border-blue-400/20'
      case 'backend':
        return 'bg-green-600/10 dark:bg-green-400/10 text-green-600 dark:text-green-400 border-green-600/20 dark:border-green-400/20'
      case 'devops':
        return 'bg-purple-600/10 dark:bg-purple-400/10 text-purple-600 dark:text-purple-400 border-purple-600/20 dark:border-purple-400/20'
      case 'testing':
        return 'bg-amber-600/10 dark:bg-amber-400/10 text-amber-700 dark:text-amber-400 border-amber-600/20 dark:border-amber-400/20'
      default:
        return 'bg-primary/10 text-primary border-primary/20'
    }
  }

  return (
    <section
      id='skills'
      className='section-fade visible min-h-screen px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24'
    >
      <div className='max-w-5xl'>
        <div className='mb-12 sm:mb-16'>
          <p className='text-xs font-light uppercase tracking-wider text-blue-600 dark:text-blue-400 sm:text-sm'>
            TECHNICAL EXPERTISE
          </p>
          <h2 className='mb-3 mt-3 text-3xl font-light sm:mb-4 sm:mt-4 sm:text-4xl'>
            Skills
          </h2>
          <p className='text-sm font-light text-muted-foreground sm:text-base'>
            Technologies and tools I use to build exceptional products
          </p>
        </div>

        <ToggleGroup
          aria-label='Filter skills'
          value={[activeFilter]}
          onValueChange={(value) => setActiveFilter(value[0] as SkillCategory)}
          deselectable={false}
          className='mb-6 w-full flex-wrap rounded-none sm:mb-8'
        >
          {filters.map((filter) => (
            <ToggleGroupItem
              key={filter.value}
              value={filter.value}
              className='h-auto cursor-pointer rounded-none border border-border px-3 py-2 text-xs font-normal text-muted-foreground hover:border-primary hover:bg-transparent hover:text-primary aria-pressed:border-blue-600 aria-pressed:bg-blue-600/10 aria-pressed:text-blue-600 sm:px-4 sm:text-sm dark:aria-pressed:border-blue-400 dark:aria-pressed:bg-blue-400/10 dark:aria-pressed:text-blue-400'
            >
              {filter.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>

        {/* Skills Grid */}
        <motion.div
          key={activeFilter}
          className='flex flex-wrap gap-2 sm:gap-3'
          initial={reduceMotion ? false : 'hidden'}
          whileInView='visible'
          viewport={{ once: true, margin: '0px 0px -24px 0px' }}
          variants={{
            hidden: {},
            visible: {
              transition: { delayChildren: stagger(staggerInterval) },
            },
          }}
        >
          {displayedSkills.map((skill) => (
            <motion.div
              key={skill._id ?? skill.name}
              className='flex'
              variants={{
                hidden: { opacity: 0, y: 18, scale: 0.96 },
                visible: { opacity: 1, y: 0, scale: 1 },
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.24,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Badge
                className={cn(
                  'group relative cursor-pointer border px-3 py-2 text-center text-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-softGlow motion-reduce:transform-none motion-reduce:transition-none sm:px-4 sm:py-3 sm:text-base',
                  getSkillColor(skill.category)
                )}
              >
                {skill.name}
              </Badge>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
