import React, { useEffect, useState } from 'react'
import { getAllStations } from "../services/allStationService"
import { Link } from 'react-router'
import { getServicesByStation } from "../services/allServicesService"
import { getReviewsByStation } from "../services/allStationService"
function getAverageRating(reviews) {
  if (reviews.length === 0) return "No ratings yet"

  const total = reviews.reduce((sum, review) => sum + Number(review.rating), 0)

  return (total / reviews.length).toFixed(1)
}
function AllStation() {
  const [stations, setStations] = useState([])
  const [search, setSearch] = useState('')
  const [selectedFilter, setSelectedFilter] = useState('all')
  const [selectedGovernorate, setSelectedGovernorate] = useState('')

  useEffect(() => {
    async function loadStations() {
      try {
        console.log('test')
        const stationResponse = await getAllStations()
        for (let station of stationResponse) {
          station.services = await getServicesByStation(station._id)
          station.reviews = await getReviewsByStation(station._id)
        }
        setStations(stationResponse)
      } catch (err) {
        console.error(err)
      }
    }

    loadStations()
  }, [])
  let filteredStations = stations.filter((station) =>
    station.name.toLowerCase().includes(search.toLowerCase())
  )
  if (selectedGovernorate !== '') {
    filteredStations = filteredStations.filter(
      (station) => station.Governorate === selectedGovernorate
    )
  }
  if (selectedFilter !== 'all') {
    filteredStations = filteredStations.filter((station) =>
      station.services?.some(
        (service) =>
          service.name === selectedFilter && service.available
      )
    )
  }
  return (
    <div className="all-stations-page">
      <h1>all stations</h1>
      <input
        type="text"
        placeholder="Search station..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div>
        <select
          value={selectedGovernorate}
          onChange={(e) => setSelectedGovernorate(e.target.value)}
        >
          <option value="">all Governorate</option>
          <option value="Capital">Capital</option>
          <option value="Northern">Northern</option>
          <option value="Southern">Southern</option>
          <option value="Muharraq">Muharraq</option>
        </select>
        <button className={selectedFilter === 'ATM' ? 'active' : ''} onClick={() => setSelectedFilter('ATM')}>
          ATM
        </button>

        <button  className={selectedFilter === 'Repair Workshop' ? 'active' : ''}onClick={() => setSelectedFilter('Repair Workshop')}>
          Repair Workshop
        </button>

        <button className={selectedFilter === 'Commercial Shops' ? 'active' : ''} onClick={() => setSelectedFilter('Commercial Shops')}>
          Commercial Shops
        </button>

        <button className={selectedFilter === 'all' ? 'active' : ''} onClick={() => setSelectedFilter('all')}>
          Show All
        </button>
      </div>
      <div className="stations-container">
      {filteredStations.map((oneStation) => (
        <div className="station-card" key={oneStation._id}>
          {oneStation.image && (
            <img
              src={`http://localhost:3000${oneStation.image}`}
              alt={oneStation.name}
              className="station-image"
            />
          )}
          <div className="station-info">
          <h3>Name: {oneStation.name}</h3>
          <p>⭐ {getAverageRating(oneStation.reviews)}</p>
              {oneStation.openingHours === "24/24" && (
        <>
          <span className="open-24">Open 24/24</span>
          <span className="reviw">{oneStation.review}</span>
        </>
    )}
          <Link className="details-button"
            to={`/stations/${oneStation._id}`}>Details</Link>
          </div>
        </div>
      ))}
    </div>
    </div>
  )
}

export default AllStation

