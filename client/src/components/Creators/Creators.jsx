import styles from './Creators.module.css'
import verify from '../../assets/icons/Verify.svg'
import creators from './CreatorsData.js'

const Creators = () => {
    return (
        <section className={styles.creators_section}>
            <h3 className={styles.creators_title}>Meet Our Great Creators</h3>

            <div className={styles.creators_grid}>

                {creators.map((creator, index) => (
                    <div key={index} className={styles.creator_card}>
                        <div
                            className={styles.creator_bg}
                            style={{ backgroundImage: `url(${creator.bg})` }}
                        />

                        <div className={styles.profile_section}>
                            <div className={styles.avatar_container}>
                                <img
                                    src={creator.avatar}
                                    alt={creator.name}
                                    className={styles.avatar}
                                />
                                <img
                                    src={verify}
                                    alt="Verified"
                                    className={styles.verify_badge}
                                />
                            </div>

                            <div className={styles.creator_info}>
                                <h4 className={styles.creator_name}>{creator.name}</h4>
                                <div className={styles.stats_grid}>
                                    <div className={styles.stat_item}>
                                        <span className={styles.stat_value}>{creator.stats.items}</span>
                                        <span className={styles.stat_label}>Items</span>
                                    </div>
                                    <div className={styles.stat_item}>
                                        <span className={styles.stat_value}>{creator.stats.total}</span>
                                        <span className={styles.stat_label}>Total</span>
                                    </div>
                                    <div className={styles.stat_item}>
                                        <span className={styles.stat_value}>{creator.stats.floor}</span>
                                        <span className={styles.stat_label}>Floor</span>
                                    </div>
                                    <div className={styles.stat_item}>
                                        <span className={styles.stat_value}>{creator.stats.traded}</span>
                                        <span className={styles.stat_label}>Traded</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className={styles.gallery_section}>
                            {creator.gallery.map((nft, nftIndex) => (
                                <div key={nftIndex} className={styles.gallery_item}>
                                    {nftIndex === 2 && (
                                        <div className={styles.more_overlay}>
                                            <span className={styles.more_text}>More</span>
                                            <span className={styles.more_count}>+{creator.more}</span>
                                        </div>
                                    )}
                                    <img
                                        src={nft}
                                        alt={`NFT ${nftIndex + 1}`}
                                        className={`${styles.nft_image} ${nftIndex === 2 ? styles.darkened : ''}`}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Creators
