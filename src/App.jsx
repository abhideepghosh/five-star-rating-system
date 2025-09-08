import './App.css'
import StarComponent from './starComponent'
function App() {

  return (
    <>
      <div>
        <h1>
          5 Star Rating System
        </h1>
      </div>
      <div>
        <StarComponent starCount = {5}/>
      </div>
    </>
  )
}

export default App
