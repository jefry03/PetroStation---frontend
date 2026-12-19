import React, { useEffect, useState } from 'react'
import { getAllStations } from "../services/allStationService"
import { Link } from 'react-router'
import { getServicesByStation } from "../services/allServicesService"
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
    <div>
      <h1>all station</h1>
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
        <button onClick={() => setSelectedFilter('ATM')}>
          ATM
        </button>

        <button onClick={() => setSelectedFilter('Repair Workshop')}>
          Repair Workshop
        </button>

        <button onClick={() => setSelectedFilter('Commercial Shops')}>
          Commercial Shops
        </button>

        <button onClick={() => setSelectedFilter('all')}>
          Show All
        </button>
      </div>
      {filteredStations.map((oneStation) => (
        <div key={oneStation._id}>
           {oneStation.image && (
      <img
        src={`http://localhost:3000${oneStation.image}`}
        alt={oneStation.name}
        width="300"
        height="200"
      />
    )}
          <p>Name: {oneStation.name}</p>
          <Link to={`/stations/${oneStation._id}`}>Details</Link>
        </div>
      ))}
    </div>
  )
}

export default AllStation

