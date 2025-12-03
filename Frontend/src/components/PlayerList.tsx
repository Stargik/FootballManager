import { Link } from 'react-router-dom'
import { Player } from '../types'

interface PlayerListProps {
  players: Player[];
  loading: boolean;
}

function PlayerList({ players, loading }: PlayerListProps) {
  if (loading) {
    return (
      <div className="mt-8 text-center py-12">
        <div className="inline-block w-12 h-12 border-4 border-black border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-gray-600">Loading players...</p>
      </div>
    )
  }

  if (players.length === 0) {
    return (
      <div className="mt-8 text-center py-12 border-2 border-black rounded-lg shadow-lg">
        <p className="text-gray-600">No players found.</p>
      </div>
    )
  }

  return (
    <div className="mt-8">
      <h2 className="text-2xl font-bold mb-6">Players</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {players.map((player, index) => (
          <div 
            key={index} 
            className="border-2 border-black rounded-lg p-4 bg-white hover:bg-gray-50 transition-all shadow-lg hover:shadow-xl"
          >
            <div className="mb-4 flex justify-center">
              {player.imageUrl ? (
                <img 
                  src={player.imageUrl} 
                  alt={player.name || 'Player'} 
                  className="w-32 h-32 object-cover border-2 border-black rounded-lg"
                />
              ) : (
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  width="128" 
                  height="128" 
                  viewBox="0 0 128 128"
                  className="border-2 border-black rounded-lg"
                >
                  <rect width="128" height="128" fill="white"/>
                  <path d="M64 58c8.837 0 16-7.163 16-16s-7.163-16-16-16-16 7.163-16 16 7.163 16 16 16zm0 8c-10.667 0-32 5.333-32 16v6h64v-6c0-10.667-21.333-16-32-16z" fill="black"/>
                </svg>
              )}
            </div>
            <h3 className="font-bold text-lg mb-2">{player.name}</h3>
            <div className="space-y-1 text-sm">
              {player.country && (
                <p className="flex justify-between">
                  <span className="font-medium">Country:</span>
                  <span>{player.country}</span>
                </p>
              )}
              {player.position && (
                <p className="flex justify-between">
                  <span className="font-medium">Position:</span>
                  <span>{player.position}</span>
                </p>
              )}
              {!player.isAlive ? (
                <>
                  <p className="flex justify-between">
                    <span className="font-medium">Status:</span>
                    <span>Died</span>
                  </p>
                  {player.dateOfDeath && (
                    <p className="flex justify-between">
                      <span className="font-medium">Date of Death:</span>
                      <span>{new Date(player.dateOfDeath).toLocaleDateString()}</span>
                    </p>
                  )}
                </>
              ) : (
                player.age !== null && player.age !== undefined && (
                  <p className="flex justify-between">
                    <span className="font-medium">Age:</span>
                    <span>{player.age}</span>
                  </p>
                )
              )}
              {player.dateOfBirth && (
                <p className="flex justify-between">
                  <span className="font-medium">Born:</span>
                  <span>{new Date(player.dateOfBirth).toLocaleDateString()}</span>
                </p>
              )}
              {player.wikidataId && (
                <div className="mt-4">
                  <Link 
                    to={`/player/${player.wikidataId}`}
                    className="block w-full px-4 py-2 bg-black text-white text-center font-medium rounded-md hover:bg-gray-800 transition-colors"
                  >
                    Read more
                  </Link>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default PlayerList;
