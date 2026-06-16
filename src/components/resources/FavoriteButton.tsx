'use client'

import { useState } from 'react'
import { Heart } from 'lucide-react'

interface FavoriteButtonProps {
  resourceId: string
  initialFavorited?: boolean
}

export default function FavoriteButton({ resourceId, initialFavorited = false }: FavoriteButtonProps) {
  const [isFavorited, setIsFavorited] = useState(initialFavorited)
  const [isLoading, setIsLoading] = useState(false)

  async function handleToggleFavorite() {
    try {
      setIsLoading(true)

      const response = await fetch(`/api/resources/${resourceId}/favorite`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: isFavorited ? 'remove' : 'add'
        })
      })

      if (!response.ok) {
        throw new Error('操作失败')
      }

      setIsFavorited(!isFavorited)
    } catch (error) {
      console.error('Favorite error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <button
      onClick={handleToggleFavorite}
      disabled={isLoading}
      className="text-gray-400 hover:text-red-500 transition disabled:opacity-50"
      title={isFavorited ? '取消收藏' : '收藏'}
    >
      <Heart
        size={24}
        className={isFavorited ? 'fill-red-500 text-red-500' : ''}
      />
    </button>
  )
}
