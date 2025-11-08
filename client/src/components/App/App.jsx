import React from 'react'
import styles from './App.module.css'

import AppRoutes from '../../AppRoutes'
import Navbar from '../Navbar/Navbar'


const App = () => {
  return (
    <div>
      <Navbar />

      <div className={styles.container}>
        <AppRoutes />
      </div>

    </div>
  )
}

export default App
