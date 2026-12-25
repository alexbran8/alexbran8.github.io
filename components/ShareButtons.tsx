'use client'

import { useState } from 'react'

interface ShareButtonsProps {
  url: string
}

export default function ShareButtons({ url }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false)

  const copyLink = async () => {
    await navigator.clipboard.writeText(url)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2000)
  }

  const shareUrl = (platform: string) => {
    const encodedUrl = encodeURIComponent(url)
    const destinations: Record<string, string> = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      whatsapp: `https://wa.me/?text=${encodedUrl}`,
      // Instagram and TikTok do not provide web URL-share endpoints. Opening
      // the app/site alongside Copy link gives users a usable share flow.
      instagram: 'https://www.instagram.com/',
      tiktok: 'https://www.tiktok.com/',
    }
    return destinations[platform]
  }

  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <span className="mr-1">Share:</span>
      {(['facebook', 'instagram', 'tiktok', 'whatsapp'] as const).map((platform) => (
        <a
          key={platform}
          href={shareUrl(platform)}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-md border border-gray-300 px-3 py-1.5 capitalize transition hover:border-primary-500 hover:text-primary-500 dark:border-gray-600"
        >
          {platform}
        </a>
      ))}
      <button
        type="button"
        onClick={copyLink}
        className="rounded-md border border-gray-300 px-3 py-1.5 transition hover:border-primary-500 hover:text-primary-500 dark:border-gray-600"
      >
        {copied ? 'Copied!' : 'Copy link'}
      </button>
    </div>
  )
}
