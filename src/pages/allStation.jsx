import React, { useEffect, useState } from 'react'
import { getAllStations } from "../services/allStationService"

function AllStation() {
  const [stations, setStations] = useState([])

  useEffect(() => {
    async function loadStations() {
      try {
        const stationResponse = await getAllStations()
        setStations(stationResponse)
      } catch (err) {
        console.error(err)
      }
    }

    loadStations()
  }, [])

  return (
    <div>
      <h1>all station</h1>
      {stations.map((oneStation) => (
        <div key={oneStation.id}>
          <p>Name: {oneStation.name}</p>
        </div>
      ))}
    </div>
  )
}

export default AllStation

