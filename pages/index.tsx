import { Geist, Geist_Mono } from "next/font/google";
import styles from "@/styles/Home.module.css";
import { useEffect, useState } from "react";
import { getRandomQuote } from "@/data/quotes";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"]
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"]
});

export default function Home() {
    const imageUrl = "https://picsum.photos/1920/1080";

    const [quote, setQuote] = useState<string>("");
    const [author, setAuthor] = useState<string>("");
    const [imageLoaded, setImageLoaded] = useState<boolean>(false);

    useEffect(() => {
        try {
            // fetch("https://api.quotable.io/random").then(
            //     (data) => data.json()
            // ).then(
            //   (dataJSON) => {
            //     setQuote(dataJSON.content);
            //     setAuthor(dataJSON.author);
            //   }
            // );
            const { quote, author } = getRandomQuote();
            setQuote(quote);
            setAuthor(author);

            const image = new Image();
            image.src = imageUrl;
            image.onload = () => setImageLoaded(true);
        } catch (error) {
            console.error(`Error fetching quote: ${error}`);
        }
    }, []);
    return (
        <>
            <div
                className={`${styles.page} ${geistSans.variable} ${geistMono.variable}`}
                style={{
                    position: "absolute",
                    inset: 0,
                    backgroundImage: `url('${imageUrl}')`,
                    backgroundPosition: "center",
                    backgroundSize: "cover",
                    filter: "blur(2px) brightness(0.5)",
                    opacity: imageLoaded ? 1 : 0,
                    transition: "opacity 0.5s ease-in-out",
                    zIndex: 0
                }}
            ></div>
            <main
                className={styles.main}
                style={{
                    position: "relative",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    height: "100vh",
                    opacity: imageLoaded ? 1 : 0,
                    transition: "opacity 0.5s ease-in-out",
                    zIndex: 1
                }}
            >
                <div style={{ display: "inline-block", maxWidth: "50%", opacity: 0.75 }}>
                    <h1 style={{ textAlign: "left" }}>{quote || "Hello"}</h1>
                    <h3 style={{ textAlign: "right" }}>
                        {" ~ " + author || ""}
                    </h3>
                </div>
            </main>
        </>
    );
}
