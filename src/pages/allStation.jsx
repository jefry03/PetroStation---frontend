import React, { useEffect, useState } from 'react'
import { getAllStations } from "../services/allStationService"
import { Link } from 'react-router'

function AllStation() {
  const [stations, setStations] = useState([])
  const [search, setSearch] = useState('')

  useEffect(() => {
    async function loadStations() {
      try {
        console.log('test')
        const stationResponse = await getAllStations()
        setStations(stationResponse)
      } catch (err) {
        console.error(err)
      }
    }

    loadStations()
  }, [])
const filteredStations = stations.filter((station) =>
  station.name.toLowerCase().includes(search.toLowerCase())
)
  return (
    <div>
      <h1>all station</h1>
      <input
  type="text"
  placeholder="Search station..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
/>
      {filteredStations.map((oneStation) => (
        <div key={oneStation.id}>
          <p>Name: {oneStation.name}</p>
          <Link to={`/stations/${oneStation._id}`}>Details</Link>
        </div>
      ))}
    </div>
  )
}

export default AllStation

