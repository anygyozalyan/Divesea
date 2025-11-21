import { useState, useRef } from "react";
import { AiFillPlusCircle } from "react-icons/ai";
import styles from "./Accordion.module.css";

const data = [
    {
        question: "What is an NFT?",
        answer: "An NFT (Non-Fungible Token) is a unique digital asset stored on a blockchain. It verifies ownership and authenticity of items such as digital art, music, collectibles, or in-game assets."
    },
    {
        question: "What can I use NFTs for?",
        answer: "NFTs can be used for digital art, gaming assets, real-world ownership verification, membership passes, event tickets, music royalties, and more."
    },
    {
        question: "What is the difference between an NFT and cryptocurrency?",
        answer: "Cryptocurrencies like BTC or ETH are fungible — one token is equal to another. NFTs are non-fungible — each token is unique and cannot be replaced with another."
    },
    {
        question: "How much is an NFT worth?",
        answer: "The value of an NFT depends on rarity, demand, creator reputation, utility, and market trends. Prices vary from a few dollars to millions."
    },
    {
        question: "How do I purchase an NFT on your platform?",
        answer: "Create an account, connect your crypto wallet, deposit funds, choose an NFT you like, and complete the purchase through the secure checkout."
    }
];

const Accordion = () => {
    const [active, setActive] = useState(null);
    const contentRefs = useRef([]);

    const toggle = (i) => setActive(prev => (prev === i ? null : i));

    const getHeight = (index) => {
        if (!contentRefs.current[index]) return "0px";
        return active === index
            ? `${contentRefs.current[index].scrollHeight}px`
            : "0px";
    };

    return (
        <section className={styles.accordion_section}>

            <div className={styles.title_block}>
                <span className={styles.main_title}>Frequently Asked</span>
                <span className={styles.sub_title}>Questions</span>
            </div>

            <div className={styles.accordion_block}>
                {data.map((item, index) => (
                    <div key={index} className={styles.accordion_item}>
                        <button className={styles.accordion_header} onClick={() => toggle(index)}>
                            <span className={styles.question}>{item.question}</span>
                            <AiFillPlusCircle
                                className={`${styles.icon} ${active === index ? styles.rotate : ""}`}
                            />
                        </button>

                        <div
                            ref={el => (contentRefs.current[index] = el)}
                            className={styles.accordion_content}
                            style={{ height: getHeight(index) }}
                        >
                            <p className={styles.answer}>{item.answer}</p>
                        </div>
                    </div>
                ))}
            </div>

        </section>
    );
};

export default Accordion;