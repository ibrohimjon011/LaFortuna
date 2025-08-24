import React from "react";
import { Button } from "antd";


function Home() {
  
  return (
    <div className="home-container" style={{ fontFamily: "sans-serif" }}>
      <div
        className="hero-section"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1515378791036-0648a3ef77b2')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: "white",
          textAlign: "center",
          padding: "100px 20px",
        }}
      >
        <h1 style={{ fontSize: "3rem", fontWeight: "bold" }}>
          Welcome to La Fortuna
        </h1>
        <p style={{ fontSize: "1.3rem", maxWidth: "700px", margin: "20px auto" }}>
          A lifestyle platform where fitness, shopping, and dining come together
          in one place. Explore, discover, and enjoy—all completely free.
        </p>
       
      </div>

      <div className="sections" style={{ padding: "50px 20px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "20px",
          }}
        >
          <div
            style={{
              background: "#fff",
              borderRadius: "12px",
              overflow: "hidden",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            }}
          >
            <img
              src="public/photo_2025-08-19_18-21-12.jpg"
              alt="Fitness"
              style={{ width: "100%", height: "200px", objectFit: "cover" }}
            />
            <div style={{ padding: "20px" }}>
              <h2>Fitness Zone</h2>
              <p>
                Stay active and motivated with guides, routines, and resources
                for all levels—from beginners to advanced athletes.
              </p>
            </div>
          </div>

          <div
            style={{
              background: "#fff",
              borderRadius: "12px",
              overflow: "hidden",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            }}
          >
            <img
              src="public/photo_2025-08-19_18-21-23.jpg"
              alt="Shopping"
              style={{ width: "100%", height: "200px", objectFit: "cover" }}
            />
            <div style={{ padding: "20px" }}>
              <h2>Shopping Mall</h2>
              <p>
                Browse a wide range of products with trust and convenience.
                Discover fashion, electronics, and more in one place.
              </p>
            </div>
          </div>

          <div
            style={{
              background: "#fff",
              borderRadius: "12px",
              overflow: "hidden",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            }}
          >
            <img
              src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe"
              alt="Restaurant"
              style={{ width: "100%", height: "200px", objectFit: "cover" }}
            />
            <div style={{ padding: "20px" }}>
              <h2>Restaurant Guide</h2>
              <p>
                Discover dining experiences from local favorites to fine dining.
                Explore cuisines and enjoy food that brings people together.
              </p>
            </div>
          </div>
        </div>
      </div>

      <footer
        style={{
          background: "#111",
          color: "white",
          padding: "40px 20px",
          marginTop: "50px",
          textAlign: "center",
        }}
      >
        <h3>La Fortuna</h3>
        <p style={{ maxWidth: "600px", margin: "10px auto" }}>
          This platform was founded with dedication, vision, and the belief that
          a better life should be within everyone’s reach.
        </p>
        <p style={{ marginTop: "20px", fontWeight: "bold" }}>
          © 2025 La Fortuna — Founded by Ibrohimjon
        </p>
      </footer>
    </div>
  );
}

export default Home;
