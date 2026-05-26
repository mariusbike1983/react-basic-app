import { useState } from 'react'
import styles from './Clicker.module.css'

export default function Clicker({text, initialCount = 0, increment = 1}) {
  const [count, setCount] = useState(initialCount)

  return (
    <button
      type="button"
      className={styles.counter}
      onClick={() => setCount((count) => count + increment)}
    >
      {text} {">>"} {count}
    </button>
  )
}