import { useState, FormEvent, ChangeEvent } from 'react'
import { PlayerFilter } from '../types'

interface PlayerSearchProps {
  onSearch: (filters: PlayerFilter) => void;
  loading: boolean;
}

function PlayerSearch({ onSearch, loading }: PlayerSearchProps) {
  const [filters, setFilters] = useState<PlayerFilter>({
    country: '',
    position: '',
    minAge: undefined,
    maxAge: undefined
  })

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSearch(filters);
  }

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value === '' ? undefined : (name === 'minAge' || name === 'maxAge' ? Number(value) : value)
    }))
  }

  const handleClear = () => {
    setFilters({
      country: '',
      position: '',
      minAge: undefined,
      maxAge: undefined
    })
  }

  return (
    <form onSubmit={handleSubmit} className="border-2 border-black rounded-lg p-6 bg-white shadow-lg">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <label htmlFor="country" className="block text-sm font-medium mb-2">
            Country
          </label>
          <input
            type="text"
            id="country"
            name="country"
            value={filters.country}
            onChange={handleChange}
            placeholder="e.g., Brazil, France"
            className="w-full px-3 py-2 border-2 border-black rounded-md focus:outline-none focus:ring-2 focus:ring-black"
          />
        </div>
        <div>
          <label htmlFor="position" className="block text-sm font-medium mb-2">
            Position
          </label>
          <input
            type="text"
            id="position"
            name="position"
            value={filters.position}
            onChange={handleChange}
            placeholder="e.g., midfielder, forward"
            className="w-full px-3 py-2 border-2 border-black rounded-md focus:outline-none focus:ring-2 focus:ring-black"
          />
        </div>
        <div>
          <label htmlFor="minAge" className="block text-sm font-medium mb-2">
            Min Age
          </label>
          <input
            type="number"
            id="minAge"
            name="minAge"
            value={filters.minAge ?? ''}
            onChange={handleChange}
            placeholder="e.g., 18"
            min="0"
            max="99"
            className="w-full px-3 py-2 border-2 border-black rounded-md focus:outline-none focus:ring-2 focus:ring-black"
          />
        </div>
        <div>
          <label htmlFor="maxAge" className="block text-sm font-medium mb-2">
            Max Age
          </label>
          <input
            type="number"
            id="maxAge"
            name="maxAge"
            value={filters.maxAge ?? ''}
            onChange={handleChange}
            placeholder="e.g., 35"
            min="0"
            max="99"
            className="w-full px-3 py-2 border-2 border-black rounded-md focus:outline-none focus:ring-2 focus:ring-black"
          />
        </div>
      </div>
      <div className="flex gap-4">
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-2 bg-black text-white font-medium rounded-md hover:bg-gray-800 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors shadow-md hover:shadow-lg"
        >
          Search
        </button>
        <button
          type="button"
          onClick={handleClear}
          className="px-6 py-2 border-2 border-black bg-white text-black font-medium rounded-md hover:bg-gray-100 transition-colors shadow-md hover:shadow-lg"
        >
          Clear
        </button>
      </div>
    </form>
  )
}

export default PlayerSearch;
