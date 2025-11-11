import styles from './TopNFT.module.css';
import TopNFTslider from './TopNFTslider';

const TopNFT = () => {

    return (
        <section className={styles.topNFT_section}>
            <h2 className={styles.topNFT_title}>Weekly - Top NFT</h2>
            <TopNFTslider />
        </section>
    );
};

export default TopNFT;