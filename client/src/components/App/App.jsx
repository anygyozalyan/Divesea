import styles from './App.module.css'

import AppRoutes from '../../AppRoutes'
import Navbar from '../Navbar/Navbar'
import Hero from '../Hero/Hero'
import TopNFT from '../TopNFT/TopNFT'


const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <TopNFT />

      <div className={styles.container}>
        <AppRoutes />
      </div>

    </div>
  )
}

export default App
