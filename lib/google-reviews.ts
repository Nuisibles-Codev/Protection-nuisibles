/**
 * Avis Google de la fiche, via l'API Google Places (New) — Place Details.
 *
 * Variables d'environnement (serveur uniquement, jamais exposées au navigateur) :
 * - GOOGLE_PLACES_API_KEY : clé Google Cloud limitée à « Places API (New) »
 * - GOOGLE_PLACE_ID       : identifiant de la fiche (ex. ChIJ…)
 *
 * Réponse mise en cache 24 h (ISR) : environ une requête par jour, couverte par le quota gratuit.
 * Google ne renvoie que 5 avis au maximum, choisis par Google (les « plus pertinents »).
 */

export type GoogleReview = {
  author: string
  authorUrl?: string
  authorPhoto?: string
  rating: number
  text: string
  relativeTime: string
  publishTime?: string
}

export type GooglePlaceReviews = {
  rating: number
  count: number
  mapsUrl?: string
  reviews: GoogleReview[]
}

type PlacesResponse = {
  rating?: number
  userRatingCount?: number
  googleMapsUri?: string
  reviews?: Array<{
    rating?: number
    relativePublishTimeDescription?: string
    publishTime?: string
    text?: { text?: string }
    originalText?: { text?: string }
    authorAttribution?: { displayName?: string; uri?: string; photoUri?: string }
  }>
}

export async function getGooglePlaceReviews(): Promise<GooglePlaceReviews | null> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY?.trim()
  const placeId = process.env.GOOGLE_PLACE_ID?.trim()
  if (!apiKey || !placeId || !/^[A-Za-z0-9_-]{10,}$/.test(placeId)) return null

  try {
    const res = await fetch(`https://places.googleapis.com/v1/places/${placeId}?languageCode=fr&regionCode=FR`, {
      headers: {
        'X-Goog-Api-Key': apiKey,
        'X-Goog-FieldMask': 'rating,userRatingCount,googleMapsUri,reviews',
      },
      next: { revalidate: 86400 },
    })
    if (!res.ok) {
      console.error('Google Places : réponse', res.status)
      return null
    }
    const data = (await res.json()) as PlacesResponse
    if (typeof data.rating !== 'number' || !data.userRatingCount) return null

    const reviews: GoogleReview[] = (data.reviews ?? [])
      .map((r) => ({
        author: r.authorAttribution?.displayName?.trim() || 'Client Google',
        authorUrl: r.authorAttribution?.uri,
        authorPhoto: r.authorAttribution?.photoUri,
        rating: Math.max(0, Math.min(5, Math.round(r.rating ?? 0))),
        text: (r.originalText?.text || r.text?.text || '').trim(),
        relativeTime: r.relativePublishTimeDescription ?? '',
        publishTime: r.publishTime,
      }))
      .filter((r) => r.text.length > 0)

    return {
      rating: Math.round(data.rating * 10) / 10,
      count: data.userRatingCount,
      mapsUrl: data.googleMapsUri,
      reviews,
    }
  } catch (error) {
    console.error('Google Places : erreur', error)
    return null
  }
}
