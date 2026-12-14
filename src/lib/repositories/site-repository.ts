import { SiteSettings } from "@/types/site"
import { siteSettings as localSiteSettings } from "@/data/site-settings"
import { client } from "@/sanity/lib/client"
import { isSanityConfigured } from "@/sanity/env"

interface SanitySiteSettings {
  brandName?: string
  tagline?: string
  heroTitle?: string
  heroDescription?: string
  heroImage?: string
  contactPhones?: string[]
  whatsappNumber?: string
  instagramUrl?: string
}

export async function getSiteSettings(): Promise<SiteSettings> {
  if (isSanityConfigured && client) {
    const data = await client.fetch<SanitySiteSettings | null>(
      `*[_type == "siteSettings"][0]{
        brandName,
        tagline,
        heroTitle,
        heroDescription,
        "heroImage": heroImage.asset->url,
        contactPhones,
        whatsappNumber,
        instagramUrl
      }`,
      {},
      { next: { revalidate: 60 } }
    )

    if (data) {
      return {
        brandName: data.brandName || localSiteSettings.brandName,
        tagline: data.tagline || localSiteSettings.tagline,
        heroTitle: data.heroTitle || localSiteSettings.heroTitle,
        heroDescription: data.heroDescription || localSiteSettings.heroDescription,
        heroImage: data.heroImage || localSiteSettings.heroImage,
        contactPhones:
          data.contactPhones && data.contactPhones.length > 0
            ? data.contactPhones
            : localSiteSettings.contactPhones,
        whatsappNumber: data.whatsappNumber || localSiteSettings.whatsappNumber,
        socialLinks: {
          instagram:
            data.instagramUrl || localSiteSettings.socialLinks.instagram,
        },
      }
    }
  }

  return localSiteSettings
}
