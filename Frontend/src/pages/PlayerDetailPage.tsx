import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { PlayerDetail } from '../types'

function PlayerDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [player, setPlayer] = useState<PlayerDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPlayerDetail = async () => {
      if (!id){
        return;
      } 
      setLoading(true);
      try {
        const response = await fetch(`/api/players/${id}`);
        if (!response.ok) {
          throw new Error('Failed to fetch player details');
        }

        const data = await response.json();
        setPlayer(data);
      } catch (err) {
        setPlayer(null);
      } finally {
        setLoading(false);
      }
    }
    fetchPlayerDetail();
  }, [id])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center py-12">
            <div className="inline-block w-12 h-12 border-4 border-black border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-4 text-gray-600">Loading player details...</p>
          </div>
        </div>
      </div>
    )
  }

  if (!player) {
    return (
      <div className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => navigate('/')}
            className="mb-6 px-4 py-2 border-2 border-black bg-white rounded-md hover:bg-gray-100 transition-colors"
          >
            Back
          </button>
          <div className="border-2 border-black rounded-lg p-8 bg-white shadow-lg text-center">
            <p className="text-red-600">Player not found</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => navigate('/')}
          className="mb-6 px-4 py-2 border-2 border-black bg-white rounded-md hover:bg-gray-100 transition-colors shadow-md hover:shadow-lg"
        >
          Back
        </button>

        <div className="border-2 border-black rounded-lg p-8 bg-white shadow-lg">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="flex-shrink-0">
              {player.imageUrl ? (
                <img 
                  src={player.imageUrl} 
                  alt={player.name || 'Player'} 
                  className="w-64 h-64 object-cover border-2 border-black rounded-lg"
                />
              ) : (
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  width="256" 
                  height="256" 
                  viewBox="0 0 128 128"
                  className="border-2 border-black rounded-lg"
                >
                  <rect width="128" height="128" fill="white"/>
                  <path d="M64 58c8.837 0 16-7.163 16-16s-7.163-16-16-16-16 7.163-16 16 7.163 16 16 16zm0 8c-10.667 0-32 5.333-32 16v6h64v-6c0-10.667-21.333-16-32-16z" fill="black"/>
                </svg>
              )}
            </div>

            <div className="flex-1">
              <h1 className="text-3xl font-bold mb-6">{player.name || 'Unknown Player'}</h1>

              <div className="space-y-3 mb-6">
                {player.country && (
                  <div className="flex">
                    <span className="font-medium w-32">Country:</span>
                    <span>{player.country}</span>
                  </div>
                )}
                
                {player.position && (
                  <div className="flex">
                    <span className="font-medium w-32">Position:</span>
                    <span>{player.position}</span>
                  </div>
                )}
                
                {!player.isAlive ? (
                  <>
                    <div className="flex">
                      <span className="font-medium w-32">Status:</span>
                      <span>Died</span>
                    </div>
                    {player.dateOfDeath && (
                      <div className="flex">
                        <span className="font-medium w-32">Date of Death:</span>
                        <span>{new Date(player.dateOfDeath).toLocaleDateString()}</span>
                      </div>
                    )}
                    {player.age !== null && player.age !== undefined && (
                      <div className="flex">
                        <span className="font-medium w-32">Age at Death:</span>
                        <span>{player.age} years</span>
                      </div>
                    )}
                  </>
                ) : (
                  player.age !== null && player.age !== undefined && (
                    <div className="flex">
                      <span className="font-medium w-32">Age:</span>
                      <span>{player.age} years</span>
                    </div>
                  )
                )}
                
                {player.dateOfBirth && (
                  <div className="flex">
                    <span className="font-medium w-32">Date of Birth:</span>
                    <span>{new Date(player.dateOfBirth).toLocaleDateString()}</span>
                  </div>
                )}

                {player.placeOfBirth && (
                  <div className="flex">
                    <span className="font-medium w-32">Place of Birth:</span>
                    <span>{player.placeOfBirth}</span>
                  </div>
                )}

                {player.height && (
                  <div className="flex">
                    <span className="font-medium w-32">Height:</span>
                    <span>{player.height} cm</span>
                  </div>
                )}
              </div>

              <div className="flex gap-4 pt-4 border-t border-gray-300">
                {player.wikidataUrl && (
                  <a 
                    href={player.wikidataUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 border-2 border-black bg-white rounded-md hover:bg-gray-100 transition-colors text-sm"
                  >
                    View on Wikidata
                  </a>
                )}
                {player.transfermarktUrl && (
                  <a 
                    href={player.transfermarktUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 border-2 border-black bg-white rounded-md hover:bg-gray-100 transition-colors text-sm"
                  >
                    View on Transfermarkt
                  </a>
                )}
              </div>
            </div>
          </div>

          {player.clubHistory && player.clubHistory.length > 0 && (
            <div className="mt-8 pt-8 border-t-2 border-black">
              <h2 className="text-2xl font-bold mb-4">Team History</h2>
              <div className="space-y-3">
                {player.clubHistory.map((club, index) => (
                  <div 
                    key={index}
                    className="flex justify-between items-center p-4 border-2 border-black rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div>
                      <p className="font-medium text-lg">{club.clubName}</p>
                      <p className="text-sm text-gray-600">{club.period}</p>
                    </div>
                    {club.wikidataUrl && (
                      <a 
                        href={club.wikidataUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1 text-sm border border-black rounded-md hover:bg-gray-100 transition-colors"
                      >
                        Details
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default PlayerDetailPage;
