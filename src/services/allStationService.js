import api from "./api";

export async function createStation(StationBody){
 const response = await api.post('/stations' , StationBody )
 return response.data
}

export async function getAllStations(){
    const response  = await api.get ('/stations')
    return response.data
}

export async function getStationById(StationId){
    const response = await api.get(`/stations/${StationId}`)
    return response.data
}


export async function updateStation(StationId, StationBody) {
    const response = await api.put(`/stations/${StationId}`, StationBody);
    return response.data;
}

export async function deleteStation(StationId) {
    const response = await api.delete(`/stations/${StationId}`);
    return response.data;
}


export async function getServicesByStation(StationId) {
  const response = await api.get(`/service/${StationId}`);
  return response.data;
}

export async function getFuelTypesByStation(StationId) {
  const response = await api.get(`/FuelTypes/${StationId}`);
  return response.data;
}

export async function getReviewsByStation(StationId) {
    const response = await api.get(`/review/station/${StationId}`);
    return response.data;
}