import { useState } from 'react'
import PlayerSearch from '../components/PlayerSearch'
import PlayerList from '../components/PlayerList'
import { Player, PlayerFilter } from '../types'

function HomePage() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [currentFilters, setCurrentFilters] = useState<PlayerFilter>({});
  const [hasMore, setHasMore] = useState(true);
  const LIMIT = 100;

  const fetchPlayers = async (filters: PlayerFilter, append: boolean = false) => {
    if (append) {
      setLoadingMore(true);
    } else {
      setLoading(true);
    }

    try {
      const params = new URLSearchParams()
      if (filters.country){
        params.append('country', filters.country);
      } 
      if (filters.position){
        params.append('position', filters.position);
      }
      if (filters.minAge){
        params.append('minAge', filters.minAge.toString());
      }
      if (filters.maxAge){
        params.append('maxAge', filters.maxAge.toString());
      }
      if (filters.offset !== undefined){
        params.append('offset', filters.offset.toString());
      }
      if (filters.limit !== undefined){
        params.append('limit', filters.limit.toString());
      }
      
      const response = await fetch(`/api/players?${params.toString()}`)
      if (!response.ok) {
        throw new Error('Failed to fetch players')
      }
      const data: Player[] = await response.json();
      
      if (append) {
        setPlayers(prev => [...prev, ...data]);
      } else {
        setPlayers(data);
      }
      
      setHasMore(data.length === LIMIT);
    } catch (error) {
      if (!append) {
        setPlayers([]);
      }
      setHasMore(false);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }

  const handleSearch = async (filters: PlayerFilter) => {
    const newFilters = { ...filters, offset: 0, limit: LIMIT };
    setCurrentFilters(newFilters);
    await fetchPlayers(newFilters, false);
  }

  const handleLoadMore = async () => {
    const newOffset = players.length;
    const newFilters = { ...currentFilters, offset: newOffset, limit: LIMIT };
    setCurrentFilters(newFilters);
    await fetchPlayers(newFilters, true);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <header className="mb-12">
          <h1 className="text-4xl font-bold text-black mb-2">Football Player Scout</h1>
        </header>
        <PlayerSearch onSearch={handleSearch} loading={loading} />
        <PlayerList players={players} loading={loading} />
        
        {!loading && players.length > 0 && hasMore && (
          <div className="mt-8 text-center">
            <button
              onClick={handleLoadMore}
              disabled={loadingMore}
              className="px-8 py-3 bg-black text-white font-medium rounded-md hover:bg-gray-800 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors shadow-md hover:shadow-lg"
            >
              Load more
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default HomePage;
