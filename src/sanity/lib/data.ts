import { cacheLife, cacheTag } from 'next/cache'
import { client } from './client'
import { homePageQuery, projectImagesQuery, siteSettingsQuery } from './queries'

// The revalidate webhook expires these tags; the timer is the fallback.
const contentLife = { stale: 300, revalidate: 300, expire: 60 * 60 * 24 * 30 }

export async function getSiteSettings() {
  'use cache'
  cacheLife(contentLife)
  cacheTag('siteSettings')
  return client.fetch(siteSettingsQuery, {}, { stega: false })
}

export async function getProjectImages() {
  'use cache'
  cacheLife(contentLife)
  cacheTag('projects', 'homepage')
  return client.fetch(projectImagesQuery, {}, { stega: false })
}

export async function getHomePageData() {
  'use cache'
  cacheLife(contentLife)
  cacheTag('homepage')
  return client.fetch(homePageQuery)
}

export async function getCurrentYear() {
  'use cache'
  cacheLife('days')
  return new Date().getFullYear()
}
