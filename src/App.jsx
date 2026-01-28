import { useState } from 'react'
import './App.css'
import AnimalShow from './AnimalShow'

// Danh sách các loại con vật
const animalTypes = ['horse', 'bird', 'dog', 'cat', 'cow', 'gator']

// Hàm lấy ngẫu nhiên một loại con vật
function getRandomAnimal() {
  const randomIndex = Math.floor(Math.random() * animalTypes.length)
  return animalTypes[randomIndex]
}

function App() {
  // State lưu danh sách các con vật đã thêm
  const [animals, setAnimals] = useState([])

  // Hàm thêm con vật ngẫu nhiên
  const handleClick = () => {
    setAnimals([...animals, getRandomAnimal()])
  }

  // Render danh sách các con vật
  const renderedAnimals = animals.map((animal, index) => {
    return <AnimalShow type={animal} key={index} />
  })

  return (
    <div className="app-container">
      <div className="button-container">
        <button className="add-button" onClick={handleClick}>
          Add Animal
        </button>
      </div>

      <div className="animals-container">
        {renderedAnimals}
      </div>
    </div>
  )
}

export default App
