import { MetadataRoute } from 'next'
import siteMetadata from '@/data/siteMetadata'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: new URL('/sitemap_blog.xml', siteMetadata.siteUrl).toString(),
    host: siteMetadata.siteUrl,
  }
}
