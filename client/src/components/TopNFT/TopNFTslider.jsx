import { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Mousewheel, FreeMode } from 'swiper/modules';
import { HiArrowNarrowLeft, HiArrowNarrowRight } from 'react-icons/hi';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/free-mode';

import styles from './TopNFT.module.css';
import ethereum from '../../assets/nft/ethereum.png';


import nft1 from '../../assets/nft/nft_1.png';
import nft2 from '../../assets/nft/nft_2.png';
import nft3 from '../../assets/nft/nft_3.png';
import nft4 from '../../assets/nft/nft_4.png';

const SLIDES = [
    { id: 1, name: 'Sun-Glass', img: nft1, price: '1.75' },
    { id: 2, name: 'Crypto-Punk', img: nft2, price: '2.45' },
    { id: 3, name: 'Meta-Ape', img: nft3, price: '0.89' },
    { id: 4, name: 'Digital-Art', img: nft4, price: '3.21' },
    { id: 5, name: 'Neon-Cat', img: nft2, price: '1.33' },
    { id: 6, name: 'Space-Robot', img: nft1, price: '4.67' },
    { id: 7, name: 'Cyber-Dragon', img: nft3, price: '2.99' },
];

const TopNFTSlider = () => {
    const swiperRef = useRef(null);

    const handleSlide = (direction) => {
        if (!swiperRef.current) return;
        direction === 'next'
            ? swiperRef.current.slideNext()
            : swiperRef.current.slidePrev();
    };

    return (
        <div className={styles.slider_container}>
            <Swiper
                modules={[Navigation, Mousewheel, FreeMode]}
                spaceBetween={20}
                slidesPerView="auto"
                freeMode
                mousewheel
                speed={600}
                onSwiper={(swiper) => (swiperRef.current = swiper)}
                className={styles.swiper_container}
                breakpoints={{
                    320: { spaceBetween: 15 },
                    768: { spaceBetween: 20 },
                    1024: { spaceBetween: 25 },
                }}
            >
                {SLIDES.map(({ id, name, img, price }) => (
                    <SwiperSlide key={id} className={styles.swiper_slide}>
                        <div className={styles.slide}>
                            <img src={img} alt={`NFT ${name}`} className={styles.slide_image} />
                            <div className={styles.slide_content}>
                                <p className={styles.slide_name}>{name}</p>

                                <div className={styles.cta_block}>
                                    <div className={styles.nft_block}>
                                        <img src={ethereum} alt="Ethereum" loading="lazy" />
                                        <span>{price}</span>
                                    </div>
                                    <button className={styles.nft_btn}>PLACE BID</button>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

            <div className={styles.navigation}>
                <button
                    className={styles.nav_button}
                    onClick={() => handleSlide('prev')}
                    aria-label="Previous slide"
                >
                    <HiArrowNarrowLeft />
                </button>

                <div className={styles.nav_divider} />

                <button
                    className={styles.nav_button}
                    onClick={() => handleSlide('next')}
                    aria-label="Next slide"
                >
                    <HiArrowNarrowRight />
                </button>
            </div>
        </div>
    );
};

export default TopNFTSlider;