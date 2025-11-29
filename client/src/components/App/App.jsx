import { useState, useEffect } from 'react'
import AppRoutes from '../../AppRoutes'
import ScrollToTop from '../ScrollToTop/ScrollToTop'
import Loader from '../Loader/Loader'

const App = () => {

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div>
      <ScrollToTop>
        {loading ? <Loader /> : <AppRoutes />}
      </ScrollToTop>
    </div>
  )
}

export default App
