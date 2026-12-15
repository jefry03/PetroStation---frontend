import api from "./api";

export async function createStation(StationBody){
 const response = await api.post('/station' , StationBody )
 return response.data
}

export async function getAllStations(){
    const response  = await api.get ('/station')
    return response.data
}

export async function getStationById(StationId){
    const response = await api.get(`/station/${StationId}`)
    return response.data
}


export async function updateStation(StationId , StationBody){
    const response = await api.put(`/station/${StationId}`,StationBody)
}


export async function deleteStation(StationId){
    const response = await api.delete(`/station/${StationId}`)
}