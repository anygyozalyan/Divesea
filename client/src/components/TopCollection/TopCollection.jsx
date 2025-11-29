import styles from './TopCollection.module.css'
import { Link, useLocation } from 'react-router-dom'
import { collectionsData } from './tableData'
import Table from './Table'
import { FiArrowRight } from "react-icons/fi"
import { useState } from 'react'

const TopCollection = ({ limit }) => {
    const location = useLocation()
    const isHome = location.pathname === '/'

    const initialLimit = isHome ? 4 : (limit || 6)

    const [visibleCount, setVisibleCount] = useState(initialLimit)
    const [isLoading, setIsLoading] = useState(false)

    const visibleData = collectionsData.slice(0, visibleCount)

    const handleShowMore = () => {
        setIsLoading(true)

        setTimeout(() => {
            setVisibleCount(prev => prev + 6)
            setIsLoading(false)
        }, 1000)
    }

    const isAllVisible = visibleCount >= collectionsData.length

    return (
        <div className={styles.topCollection_container}>
            <h3 className={styles.topCollection_title}>Top Collection</h3>

            <div className={styles.fade_wrapper}>
                <Table data={visibleData} />
            </div>

            {isHome && (
                <div className={styles.explore_wrapper}>
                    <Link to="/discover" className={styles.explore_btn}>
                        Explore All <FiArrowRight />
                    </Link>
                </div>
            )}

            {!isHome && !isAllVisible && (
                <div className={styles.showMore_wrapper}>
                    {isLoading ? (
                        <div className={styles.spinner}></div>
                    ) : (
                        <button
                            className={styles.showMore_btn}
                            onClick={handleShowMore}
                        >
                            Show More
                        </button>
                    )}
                </div>
            )}
        </div>
    )
}

export default TopCollection