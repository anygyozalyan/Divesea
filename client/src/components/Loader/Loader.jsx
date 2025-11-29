import React from 'react';
import Lottie from 'lottie-react';
import animation from '../../assets/loader.json';
import styles from './Loader.module.css';

const Loader = () => {
    return (
        <div className={styles.loader_wrapper}>
            <Lottie
                animationData={animation}
                loop={true}
                style={{ width: 200, height: 200 }}
            />
        </div>
    );
}

export default Loader;