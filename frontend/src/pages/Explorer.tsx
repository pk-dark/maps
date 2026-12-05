import React from 'react'
import MapView from '../components/map/MapView'
import waterbodies from '../mock/waterbodies.json'

export default function Explorer(){
  return (
    <div className="max-w-7xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Waterbody Explorer</h2>
      <div className="glass p-4 rounded-md">
        <MapView geojson={waterbodies} />
      </div>
    </div>
  )
}
