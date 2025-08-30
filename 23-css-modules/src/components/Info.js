import './Info.css'
import styles from './Info.module.css'

console.log(styles)

function Info() {
  return (
    <div className={styles.info}>
      <h1> Helloooooo</h1>
      <button className="my-button">Click Me</button>
    </div>
  )
}
export default Info
