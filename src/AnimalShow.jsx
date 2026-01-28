import { useState } from 'react'
import './AnimalShow.css'

// Import ảnh động vật
import horse from './imge/horse.svg'
import bird from './imge/bird.svg'
import dog from './imge/dog.svg'
import cat from './imge/cat.svg'
import cow from './imge/cow.svg'
import gator from './imge/gator.svg'
import heart from './imge/heart.svg'

// Map tên con vật với ảnh
const animalImages = {
  horse,
  bird,
  dog,
  cat,
  cow,
  gator
}

function AnimalShow({ type }) {
  // State để theo dõi số lần click (kích thước trái tim)
  const [clicks, setClicks] = useState(0)

  // Hàm xử lý khi click vào con vật
  const handleClick = () => {
    setClicks(clicks + 1)
  }

  return (
    <div className="animal-card" onClick={handleClick}>
      <img 
        className="animal-image" 
        src={animalImages[type]} 
        alt={type} 
      />
      <img 
        className="heart-image" 
        src={heart} 
        alt="heart"
        style={{ width: 10 + clicks * 10 + 'px' }}
      />
    </div>
  )
}

export default AnimalShow
