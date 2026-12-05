import {
  getImageProps,
  type ImageLoaderProps,
  type ImageProps,
} from 'next/image'
import type { Project } from '../types/content'
import { sanityToNextImg } from './utils'

// Sanity's CDN already resizes, so skip the extra optimizer hop.
function sanityLoader({ src, width, quality }: ImageLoaderProps) {
  const url = new URL(src)
  url.searchParams.set('w', String(width))
  url.searchParams.set('q', String(quality ?? 85))
  return url.toString()
}

function projectImage(project: Project, width: number, sizes: string) {
  return {
    loader: sanityLoader,
    src: sanityToNextImg(project.image!, width),
    alt: project.imageAlt?.trim() || `${project.title} project preview`,
    fill: true,
    sizes,
    loading: 'eager',
    ...(project.imageBlur && {
      placeholder: 'blur',
      blurDataURL: project.imageBlur,
    }),
  } satisfies ImageProps
}

export const cardImage = (project: Project) =>
  projectImage(
    project,
    384,
    project.featured ? '(min-width: 768px) 192px, 128px' : '128px'
  )

export const detailImage = (project: Project) =>
  projectImage(project, 1280, '(min-width: 768px) 624px, calc(100vw - 32px)')

export function preloadDetailImage(project: Project) {
  const { props } = getImageProps(detailImage(project))
  const image = new window.Image()
  image.sizes = props.sizes ?? ''
  image.srcset = props.srcSet ?? ''
  image.src = props.src
}
