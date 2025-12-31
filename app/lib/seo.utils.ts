import { Metadata } from "next";
import { SeoProps } from "../lib/seo.type";



export function generateSeoMetadata(seo: SeoProps): Metadata {
  return {
    title: seo.tittleTemplate
      ? { default: seo.title!, template: seo.tittleTemplate }
      : seo.title,

    description: seo.description,
    keywords: seo.keywords,
    authors: seo.auhors,
    creator: seo.creator,
    publisher: seo.publisher,
    robots: seo.robots,
    viewport: seo.viewport,
    themeColor: seo.themeColor,
    manifest: seo.manifest,

    alternates: seo.canonical
      ? { canonical: seo.canonical }
      : undefined,

    openGraph: seo.openGraph
      ? {
          title: seo.openGraph.title,
          description: seo.openGraph.description,
          url: seo.openGraph.url,
          siteName: seo.openGraph.siteName,
          images: seo.openGraph.images,
          locale: seo.openGraph.locale,
          type: seo.openGraph.type as "website" | "article" | "book" | "profile" | "music.song" | "music.album" | "music.playlist" | "music.radio_station" | "video.movie" | "video.episode" | "video.tv_show" | "video.other" | undefined,
          publishedTime: seo.openGraph.publisheTime,
          authors: seo.openGraph.authors,
        }
      : undefined,

    twitter: seo.twitter
      ? {
          card: seo.twitter.card,
          title: seo.twitter.title,
          description: seo.twitter.description,
          images: seo.twitter.images,
          creator: seo.twitter.creator,
          site: seo.twitter.site,
        }
      : undefined,
  };
}
