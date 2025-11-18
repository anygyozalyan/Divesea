import styles from './TopCollection.module.css'
import { Link, useLocation } from 'react-router-dom'
import { collectionsData } from './tableData'
import Table from './Table'
import { FiArrowRight } from "react-icons/fi"

const TopCollection = () => {
    const location = useLocation()

    const isHome = location.pathname === '/'

    const visibleData = isHome ? collectionsData.slice(0, 4) : collectionsData

    return (
        <div className={styles.topCollection_container}>
            <h3 className={styles.topCollection_title}>Top Collection</h3>

            <Table data={visibleData} />

            {isHome && (
                <div className={styles.explore_wrapper}>
                    <Link to="/discover" className={styles.explore_btn}>
                        Explore All <FiArrowRight />
                    </Link>
                </div>
            )}
        </div>
    )
}

export default TopCollection