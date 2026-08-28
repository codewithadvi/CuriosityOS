// Central place every optional external API reads its key from.
// The connected-topics APIs (ConceptNet, Wikipedia, Wikidata, Free
// Dictionary, Datamuse, Open Library, arXiv) are free and keyless —
// only YouTube and Unsplash need one.

export const YOUTUBE_API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY ?? ''
export const UNSPLASH_ACCESS_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY ?? ''

export const hasYouTubeKey = Boolean(YOUTUBE_API_KEY)
export const hasUnsplashKey = Boolean(UNSPLASH_ACCESS_KEY)
