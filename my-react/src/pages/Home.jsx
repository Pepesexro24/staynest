import { useState, useEffect } from "react";
import Navbar from "../components/navbar";

function Home() {
  const images = [
    "/apartments/apartment1.jpg",
    "/apartments/apartment2.jpg",
    "/apartments/apartment3.jpg",
    "/apartments/apartment4.jpg",
  ];

  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((previous) => (previous + 1) % images.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <>
      <Navbar />

      <section
        className="hero"
        style={{
          backgroundImage: `url(${images[currentImage]})`,
        }}
      >
        <div className="hero-content">
          <h1>Find a Place You'll Love to Call Home.</h1>

          <p>Discover beautiful apartments for short and long-term stays.</p>

          <div className="search-box">
            <input type="text" placeholder="Enter city or location" />

            <button>Search Apartments</button>
          </div>

          <a href="/explore" className="explore-btn">
            Explore Properties
          </a>
        </div>
      </section>
    </>
  );
}

export default Home;
