import { useState } from 'react'
import styles from './Discover.module.css'
import Marketplace from '../Marketplace/Marketplace'
import { marketplaceData } from '../Marketplace/marketplaceData'

const Discover = () => {
    const INITIAL_COUNT = 8
    const LOAD_COUNT = 6

    const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT)
    const [loading, setLoading] = useState(false)
    const [lastLoadedCount, setLastLoadedCount] = useState(INITIAL_COUNT)

    const handleSeeMore = () => {
        setLoading(true)

        setTimeout(() => {
            const newCount = Math.min(visibleCount + LOAD_COUNT, marketplaceData.length)
            setLastLoadedCount(visibleCount)
            setVisibleCount(newCount)
            setLoading(false)
        }, 1000)
    }

    return (
        <section className={styles.discover_section}>
            <Marketplace
                showAll={true}
                visibleCount={visibleCount}
                lastLoadedCount={lastLoadedCount}
            />

            {visibleCount < marketplaceData.length && (
                <div className={styles.seeMore_wrapper}>
                    {loading ? (
                        <div className={styles.spinner}></div>
                    ) : (
                        <button className={styles.seeMore_btn} onClick={handleSeeMore}>
                            See More
                        </button>
                    )}
                </div>
            )}
        </section>
    )
}

export default Discover