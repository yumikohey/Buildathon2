import React from 'react'
import CreateView from './components/CreateView'
import './styles/create.css'

function App() {
  return (
    <div className="spotify-app">
      <div className="spotify-main" style={{ marginLeft: 0 }}>
        <CreateView />
      </div>
    </div>
  )
}

export default App
