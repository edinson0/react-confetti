import { useState } from 'react';
import Confetti from 'react-confetti'
import {useWindowSize} from 'react-use'
export default function App() {
  const { width, height } = useWindowSize();
  const [showConfetti, setShowConfetti] = useState(false);
  
  return (
    <div style={{display: 'flex', alignItems: 'center', flexDirection: 'column', justifyContent: 'center', height: '95vh'}}>
      {showConfetti && <Confetti width={width} height={height} numberOfPieces={100} initialVelocityX={10} />}
      <button onClick={() => {
        setShowConfetti(!showConfetti)
      }}>
        {showConfetti ? 'Ocultar Confetti' : 'Congratulations! 🎉'}
      </button>
    </div>
  )
}
