import { useState } from 'react'
import PlayerSearch from '../components/PlayerSearch'
import PlayerList from '../components/PlayerList'
import { Player, PlayerFilter } from '../types'

function HomePage() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (filters: PlayerFilter) => {
    setLoading(true);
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
      const response = await fetch(`/api/players?${params.toString()}`)
      if (!response.ok) {
        throw new Error('Failed to fetch players')
      }
      const data: Player[] = await response.json();
      setPlayers(data);
    } catch (error) {
      setPlayers([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <header className="mb-12">
          <h1 className="text-4xl font-bold text-black mb-2">Football Player Scout</h1>
        </header>
        <PlayerSearch onSearch={handleSearch} loading={loading} />
        <PlayerList players={players} loading={loading} />
      </div>
    </div>
  )
}

export default HomePage;
