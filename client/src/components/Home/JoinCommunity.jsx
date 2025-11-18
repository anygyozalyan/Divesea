import styles from './Home.module.css'
import universeImage from '../../assets/images/Community.png'

const JoinCommunity = () => {
    return (
        <div className={styles.community_container}>

            <div className={styles.community_block}>
                <img src={universeImage} alt="universe image" />
                <div className={styles.community_content}>
                    <div className={styles.community_titleBlock}>
                        <span>Join the</span>
                        <span className={styles.grey_text}>Community</span>
                    </div>
                    <p className={styles.community_text}>
                        Our vibrant community is full of collectors, artists,
                        and enthusiasts who share a passion for one-of-a-kind digital.
                    </p>
                    <button className={styles.join_button}>Join Our Community</button>
                </div>
            </div>

        </div>
    )
}

export default JoinCommunity
