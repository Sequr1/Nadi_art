import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';

export const sanityConfig = {
  projectId: 'wombesw7',
  dataset: 'production',
  apiVersion: '2024-01-01',
  useCdn: true,
};

export const sanityClient = createClient(sanityConfig);

const builder = imageUrlBuilder(sanityClient);

export function urlFor(source: any) {
  if (!source) return null;

  if (typeof source === 'string' && (source.startsWith('http') || source.startsWith('/'))) {
    return {
      url: () => source,
      width: () => ({ url: () => source, height: () => ({ url: () => source }) }),
      fit: () => ({ url: () => source }),
    } as any;
  }

  try {
    if (typeof source === 'object' && (source.asset || source._ref)) {
      return builder.image(source);
    }
    return null;
  } catch {
    return null;
  }
}

const contentProjection = `
  content[]{
    ...,
    _type,
    _type == "imageBlock" => {
      ...,
      "imageUrl": image.asset->url,
      caption
    },
    _type == "videoBlock" => {
      ...,
      "videoUrl": videoFile.asset->url,
      caption
    },
    _type == "galleryBlock" => {
      ...,
      "images": images[]{
        ...,
        "url": asset->url
      }
    },
    _type == "processBlock" => {
      ...,
      "steps": steps[]{
        ...,
        "imageUrl": image.asset->url
      }
    }
  }
`;

const artworkFields = `
  "id": _id,
  _id,
  "slug": slug.current,
  title,
  mainImage,
  "imageUrl": mainImage.asset->url,
  "detailImages": detailImages[]{
    ...,
    "url": asset->url,
    caption,
    kind
  },
  year,
  medium,
  dimensions,
  description,
  status,
  price,
  exhibitions,
  featured,
  order,
  series->{
    _id,
    title,
    "slug": slug.current,
    description
  },
  "seriesSlug": series->slug.current
`;

export const queries = {
  artistInfo: `*[_type == "artistInfo"][0]{
    name,
    heroQuote,
    portrait,
    "portraitUrl": portrait.asset->url,
    statement,
    cv[]{ year, event },
    "cvPdfUrl": cvPdf.asset->url,
    contactEmail,
    socialLinks
  }`,

  allArtworks: `*[_type == "artwork"] | order(order asc, year desc, title asc){
    ${artworkFields}
  }`,

  featuredArtworks: `*[_type == "artwork" && featured == true] | order(order asc)[0...6]{
    ${artworkFields}
  }`,

  artworkBySlug: (slug: string) => `
    *[_type == "artwork" && slug.current == "${slug}"][0]{
      ${artworkFields}
    }
  `,

  artworksBySeries: (seriesSlug: string) => `
    *[_type == "artwork" && series->slug.current == "${seriesSlug}"] | order(order asc, year desc){
      ${artworkFields}
    }
  `,

  allSeries: `*[_type == "series"] | order(order asc, title asc){
    _id,
    title,
    "slug": slug.current,
    description,
    coverImage,
    "imageUrl": coverImage.asset->url,
    featured,
    order
  }`,

  featuredSeries: `*[_type == "series" && featured == true] | order(order asc)[0...3]{
    _id,
    title,
    "slug": slug.current,
    description,
    coverImage,
    "imageUrl": coverImage.asset->url
  }`,

  allThoughts: `*[_type == "thought"] | order(publishedAt desc){
    _id,
    title,
    publishedAt,
    body,
    pinned,
    relatedArtwork->{
      _id,
      title,
      "slug": slug.current,
      "imageUrl": mainImage.asset->url
    }
  }`,

  pinnedThought: `*[_type == "thought" && pinned == true] | order(publishedAt desc)[0]{
    _id,
    title,
    publishedAt,
    body,
    relatedArtwork->{
      _id,
      title,
      "slug": slug.current,
      "imageUrl": mainImage.asset->url
    }
  }`,

  latestThought: `*[_type == "thought"] | order(publishedAt desc)[0]{
    _id,
    title,
    publishedAt,
    body,
    relatedArtwork->{
      _id,
      title,
      "slug": slug.current,
      "imageUrl": mainImage.asset->url
    }
  }`,

  allWorkshops: `*[_type == "workshop"] | order(order asc, title asc){
    _id,
    "slug": slug.current,
    title,
    heroImage,
    "imageUrl": heroImage.asset->url
  }`,

  workshopBySlug: (slug: string) => `
    *[_type == "workshop" && slug.current == "${slug}"][0]{
      _id,
      "slug": slug.current,
      title,
      heroImage,
      "imageUrl": heroImage.asset->url,
      ${contentProjection}
    }
  `,

  homeData: `{
    "artist": *[_type == "artistInfo"][0]{
      name,
      heroQuote,
      statement,
      contactEmail,
      socialLinks,
      "portraitUrl": portrait.asset->url
    },
    "heroArtwork": *[_type == "artwork" && featured == true] | order(order asc)[0]{
      ${artworkFields}
    },
    "fallbackArtwork": *[_type == "artwork"] | order(order asc, year desc)[0]{
      ${artworkFields}
    },
    "series": *[_type == "series" && featured == true] | order(order asc)[0...3]{
      _id,
      title,
      "slug": slug.current,
      description,
      "imageUrl": coverImage.asset->url
    },
    "thought": coalesce(
      *[_type == "thought" && pinned == true] | order(publishedAt desc)[0],
      *[_type == "thought"] | order(publishedAt desc)[0]
    ){
      _id,
      title,
      publishedAt,
      body,
      relatedArtwork->{
        _id,
        title,
        "slug": slug.current,
        "imageUrl": mainImage.asset->url
      }
    }
  }`,
};
