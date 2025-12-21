export default function ApiDocs() {
  return (
    <div className="bg-gray-900 min-h-screen text-white pt-24 px-4 pb-12">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center">API Documentation</h1>

        <div className="bg-gray-800 rounded-lg p-8 shadow-lg">
          {/* Overview */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-4 text-blue-600">Overview</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              This project uses the RAWG Video Games Database API to fetch game data. The API documentation below describes the endpoints used, their parameters, and response formats.
            </p>

            <div className="bg-gray-700 rounded-lg p-4 mb-6">
              <h3 className="text-lg font-semibold mb-2">Base Configuration</h3>
              <pre className="bg-gray-600 p-4 rounded text-green-400 overflow-x-auto">
                <code>{`const BASE_URL = "https://api.rawg.io/api";
const API_KEY = "507b8d956272471a8c1b027cb43aad17";`}</code>
              </pre>
            </div>
          </section>

          {/* API Endpoints */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6 text-blue-600">API Endpoints</h2>

            {/* Fetch Games List */}
            <div className="mb-8 border border-gray-600 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-3 text-green-400">1. Fetch Games List</h3>
              <p className="text-gray-300 mb-2"><strong>Endpoint:</strong> <code className="bg-gray-600 px-2 py-1 rounded">GET /games</code></p>
              <p className="text-gray-300 mb-2"><strong>Function:</strong> <code className="bg-gray-600 px-2 py-1 rounded">fetchGames(&#123; page, page_size, search, genres, platforms, ordering &#125;)</code></p>

              <h4 className="text-lg font-semibold mb-2">Parameters:</h4>
              <ul className="text-gray-300 mb-4 space-y-1">
                <li><code className="bg-gray-600 px-2 py-1 rounded">page</code> (number, optional): Page number for pagination (default: 1)</li>
                <li><code className="bg-gray-600 px-2 py-1 rounded">page_size</code> (number, optional): Number of results per page (default: 20)</li>
                <li><code className="bg-gray-600 px-2 py-1 rounded">search</code> (string, optional): Search query string</li>
                <li><code className="bg-gray-600 px-2 py-1 rounded">genres</code> (string, optional): Genre filter (comma-separated IDs)</li>
                <li><code className="bg-gray-600 px-2 py-1 rounded">platforms</code> (string, optional): Platform filter (comma-separated IDs)</li>
                <li><code className="bg-gray-600 px-2 py-1 rounded">ordering</code> (string, optional): Sort ordering (e.g., "-added", "-rating", "-metacritic")</li>
              </ul>

              <h4 className="text-lg font-semibold mb-2">Usage:</h4>
              <pre className="bg-gray-600 p-4 rounded text-green-400 overflow-x-auto mb-4">
                <code>{`const games = await fetchGames({
  page: 1,
  page_size: 20,
  search: "zelda",
  genres: "4,51",
  platforms: "1,2",
  ordering: "-added",
});`}</code>
              </pre>

              <h4 className="text-lg font-semibold mb-2">Response Format:</h4>
              <pre className="bg-gray-600 p-4 rounded text-yellow-400 overflow-x-auto">
                <code>{`{
  count: number,
  next: string | null,
  previous: string | null,
  results: [
    {
      id: number,
      name: string,
      background_image: string,
      rating: number,
      released: string,
      metacritic: number,
      genres: [
        {
          id: number,
          name: string,
          slug: string
        }
      ],
      platforms: [
        {
          platform: {
            id: number,
            name: string,
            slug: string
          }
        }
      ]
    }
  ]
}`}</code>
              </pre>
            </div>

            {/* Fetch Game Detail */}
            <div className="mb-8 border border-gray-600 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-3 text-green-400">2. Fetch Game Detail</h3>
              <p className="text-gray-300 mb-2"><strong>Endpoint:</strong> <code className="bg-gray-600 px-2 py-1 rounded">GET /games/&#123;id&#125;</code></p>
              <p className="text-gray-300 mb-2"><strong>Function:</strong> <code className="bg-gray-600 px-2 py-1 rounded">fetchGameDetail(id)</code></p>

              <h4 className="text-lg font-semibold mb-2">Parameters:</h4>
              <ul className="text-gray-300 mb-4">
                <li><code className="bg-gray-600 px-2 py-1 rounded">id</code> (number, required): Game ID</li>
              </ul>

              <h4 className="text-lg font-semibold mb-2">Usage:</h4>
              <pre className="bg-gray-600 p-4 rounded text-green-400 overflow-x-auto mb-4">
                <code>const gameDetail = await fetchGameDetail(12345);</code>
              </pre>

              <h4 className="text-lg font-semibold mb-2">Response Format:</h4>
              <pre className="bg-gray-600 p-4 rounded text-yellow-400 overflow-x-auto">
                <code>{`{
  id: number,
  name: string,
  background_image: string,
  rating: number,
  released: string,
  metacritic: number,
  description: string,
  developers: [
    {
      id: number,
      name: string
    }
  ],
  genres: [...],
  platforms: [...]
}`}</code>
              </pre>
            </div>

            {/* Fetch Game Screenshots */}
            <div className="mb-8 border border-gray-600 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-3 text-green-400">3. Fetch Game Screenshots</h3>
              <p className="text-gray-300 mb-2"><strong>Endpoint:</strong> <code className="bg-gray-600 px-2 py-1 rounded">GET /games/&#123;id&#125;/screenshots</code></p>
              <p className="text-gray-300 mb-2"><strong>Function:</strong> <code className="bg-gray-600 px-2 py-1 rounded">fetchGameScreenshots(id)</code></p>

              <h4 className="text-lg font-semibold mb-2">Parameters:</h4>
              <ul className="text-gray-300 mb-4">
                <li><code className="bg-gray-600 px-2 py-1 rounded">id</code> (number, required): Game ID</li>
              </ul>

              <h4 className="text-lg font-semibold mb-2">Usage:</h4>
              <pre className="bg-gray-600 p-4 rounded text-green-400 overflow-x-auto mb-4">
                <code>const screenshots = await fetchGameScreenshots(12345);</code>
              </pre>

              <h4 className="text-lg font-semibold mb-2">Response Format:</h4>
              <pre className="bg-gray-600 p-4 rounded text-yellow-400 overflow-x-auto">
                <code>{`{
  count: number,
  next: string | null,
  previous: string | null,
  results: [
    {
      id: number,
      image: string,
      width: number,
      height: number
    }
  ]
}`}</code>
              </pre>
            </div>

            {/* Fetch Genres */}
            <div className="mb-8 border border-gray-600 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-3 text-green-400">4. Fetch Genres List</h3>
              <p className="text-gray-300 mb-2"><strong>Endpoint:</strong> <code className="bg-gray-600 px-2 py-1 rounded">GET /genres</code></p>
              <p className="text-gray-300 mb-2"><strong>Function:</strong> <code className="bg-gray-600 px-2 py-1 rounded">fetchGenres()</code></p>

              <h4 className="text-lg font-semibold mb-2">Usage:</h4>
              <pre className="bg-gray-600 p-4 rounded text-green-400 overflow-x-auto mb-4">
                <code>const genres = await fetchGenres();</code>
              </pre>

              <h4 className="text-lg font-semibold mb-2">Response Format:</h4>
              <pre className="bg-gray-600 p-4 rounded text-yellow-400 overflow-x-auto">
                <code>{`{
  count: number,
  next: string | null,
  previous: string | null,
  results: [
    {
      id: number,
      name: string,
      slug: string,
      games_count: number,
      image_background: string
    }
  ]
}`}</code>
              </pre>
            </div>

            {/* Fetch Platforms */}
            <div className="mb-8 border border-gray-600 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-3 text-green-400">5. Fetch Platforms List</h3>
              <p className="text-gray-300 mb-2"><strong>Endpoint:</strong> <code className="bg-gray-600 px-2 py-1 rounded">GET /platforms</code></p>
              <p className="text-gray-300 mb-2"><strong>Function:</strong> <code className="bg-gray-600 px-2 py-1 rounded">fetchPlatforms()</code></p>

              <h4 className="text-lg font-semibold mb-2">Usage:</h4>
              <pre className="bg-gray-600 p-4 rounded text-green-400 overflow-x-auto mb-4">
                <code>const platforms = await fetchPlatforms();</code>
              </pre>

              <h4 className="text-lg font-semibold mb-2">Response Format:</h4>
              <pre className="bg-gray-600 p-4 rounded text-yellow-400 overflow-x-auto">
                <code>{`{
  count: number,
  next: string | null,
  previous: string | null,
  results: [
    {
      id: number,
      name: string,
      slug: string,
      games_count: number,
      image_background: string,
      year_end: number | null,
      year_start: number | null
    }
  ]
}`}</code>
              </pre>
            </div>
          </section>

          {/* Additional Info */}
          <section className="mb-8">
            <h2 className="text-3xl font-bold mb-4 text-blue-600">Additional Information</h2>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gray-700 rounded-lg p-4">
                <h3 className="text-lg font-semibold mb-2">Error Handling</h3>
                <p className="text-gray-300 text-sm">
                  All API functions use try-catch blocks and will throw errors if network request fails, API returns non-200 status, or invalid parameters provided.
                </p>
              </div>

              <div className="bg-gray-700 rounded-lg p-4">
                <h3 className="text-lg font-semibold mb-2">Rate Limiting</h3>
                <p className="text-gray-300 text-sm">
                  RAWG API has rate limits. Current implementation uses 10-second timeout per request. Be mindful of API usage limits.
                </p>
              </div>

              <div className="bg-gray-700 rounded-lg p-4">
                <h3 className="text-lg font-semibold mb-2">Authentication</h3>
                <p className="text-gray-300 text-sm">
                  All requests include API key as query parameter (<code className="bg-gray-600 px-1 rounded">key=507b8d956272471a8c1b027cb43aad17</code>).
                </p>
              </div>

              <div className="bg-gray-700 rounded-lg p-4">
                <h3 className="text-lg font-semibold mb-2">Dependencies</h3>
                <ul className="text-gray-300 text-sm">
                  <li>• axios: HTTP client</li>
                  <li>• react-router-dom: URL handling</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Notes */}
          <section>
            <h2 className="text-3xl font-bold mb-4 text-blue-600">Important Notes</h2>
            <div className="bg-yellow-900 border border-yellow-600 text-yellow-200 p-4 rounded-lg">
              <ul className="space-y-2">
                <li>• All image URLs are provided by RAWG and may have CORS restrictions</li>
                <li>• Game descriptions contain HTML markup</li>
                <li>• Ratings are on a scale of 0-5</li>
                <li>• Metacritic scores are 0-100</li>
                <li>• Platform availability may vary by region</li>
              </ul>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
