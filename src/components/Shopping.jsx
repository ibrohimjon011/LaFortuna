import React, { useState } from "react";
import { Button } from "antd";
import { ShoppingCartOutlined } from "@ant-design/icons";


function Shopping() {
 
  const products = Array.from({ length: 200 }, (_, i) => ({
    img: `https://picsum.photos/seed/product${i}/300/200`,
    title: `Mahsulot ${i + 1}`,
    price: `$${(Math.random() * 100 + 10).toFixed(2)}`,
  }));

 
  const [visibleCount, setVisibleCount] = useState(20);

 
  const loadMore = () => {
    setVisibleCount((prev) => prev + 10);
  };

  return (
    <>
    <h1 className="h1">Welcome to La Fortuna club is shopping center. </h1>
    <div style={{ padding: "20px" }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: "20px",
        }}
      >
        {products.slice(0, visibleCount).map((product, index) => (
          <div
            key={index}
            style={{
              border: "1px solid #ddd",
              borderRadius: "12px",
              padding: "12px",
              textAlign: "center",
              boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
              background: "#fff",
            }}
          >
            <img
              src={product.img}
              alt={product.title}
              style={{
                width: "100%",
                height: "150px",
                objectFit: "cover",
                borderRadius: "8px",
              }}
            />
            <h3 style={{ marginTop: "10px" }}>{product.title}</h3>
            <p style={{ fontWeight: "bold", color: "#333" }}>{product.price}</p>

           
              <Button 
                type="primary"
                icon={<ShoppingCartOutlined />}
                style={{ marginTop: "8px", borderRadius: "6px" }}
              >
                Savatchaga qo‘shish
              </Button>
           
          </div>
        ))}
      </div>

      {visibleCount < products.length && (
        <div style={{ textAlign: "center", marginTop: "20px" }}>
          <Button type="default" onClick={loadMore}>
            Yana ko'rish
          </Button>
        </div>
      )}
    </div>
    </>
  );
}

export default Shopping;
