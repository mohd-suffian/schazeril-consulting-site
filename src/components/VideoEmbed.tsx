import { youtubeId } from '@/collections/Podcasts'

// Privacy-enhanced YouTube embed (no cookies until the visitor plays the video).
export function VideoEmbed({ url, title }: { url: string; title: string }) {
  const id = youtubeId(url)
  if (!id) return null
  return (
    <div className="video">
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?rel=0`}
        title={title}
        loading="lazy"
        allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      ></iframe>
    </div>
  )
}
