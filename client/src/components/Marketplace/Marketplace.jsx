import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import styles from './Marketplace.module.css'
import list from '../../assets/icons/List.png'
import voice from '../../assets/icons/Voice.png'
import { marketplaceData, ethereumIcon } from './marketplaceData'
import { FiArrowRight } from "react-icons/fi"


const Marketplace = () => {
    const [activeFiler, setActiveFilter] = useState(false)
    const [windowWidth, setWindowWidth] = useState(window.innerWidth)

    useEffect(() => {
        const handleResize = () => setWindowWidth(window.innerWidth)
        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])

    const location = useLocation()
    const isHome = location.pathname === '/'

    let visibleData

    if (isHome) {
        if (windowWidth <= 530) {
            visibleData = marketplaceData.slice(0, 4)
        } else {
            visibleData = marketplaceData.slice(0, 8)
        }
    } else {
        visibleData = marketplaceData
    }

    const handleActiveFilter = (filter) => {
        setActiveFilter(filter)
    }

    const filters = [
        { name: 'All', icon: null },
        { name: 'Category', icon: list },
        { name: 'Collection', icon: voice },
    ]

    return (
        <div className={styles.marketplace_container}>
            <h3 className={styles.marketplace_title}>Explore Marketplace</h3>

            <div className={styles.filter_container}>
                {filters.map(({ name, icon }) => (
                    <button onClick={() => handleActiveFilter(name)} key={name}
                        className={`${styles.filter} ${activeFiler === name ? styles.active : ''}`} >
                        {icon && (
                            <img src={icon} alt={`${name} icon`} />
                        )}
                        <p>{name}</p>
                    </button>
                ))}
            </div>

            <div className={styles.nft_container}>
                {visibleData.map(({ id, img, name, currentBid }) => (
                    <div key={id} className={styles.nft_block}>
                        <img className={styles.nft_image} src={img} alt={name} />
                        <p className={styles.nft_name}>{name}</p>
                        <div className={styles.footer_block}>
                            <div className={styles.bid}>
                                <span className={styles.current_bid}>Current bid</span>
                                <div className={styles.bid_value}>
                                    <img src={ethereumIcon} alt="eth" />
                                    <span className={styles.bid_number}>{currentBid}</span>
                                </div>
                            </div>
                            <button className={styles.placeBid_btn}>
                                place bid
                            </button>
                        </div>
                    </div>
                ))}
            </div>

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

export default Marketplace