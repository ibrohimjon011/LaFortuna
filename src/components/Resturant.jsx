import React from "react";
import { Card, Button } from "antd";

const { Meta } = Card;

function Restaurant() {
  const restaurants = [
    {
      name: "Milliy Taomlar",
      img: "public/milliy.jpg",
      desc: "Mazali o‘zbek taomlari: palov, somsa va boshqa milliy lazzatlar."
    },
    {
      name: "Italiya Oshxonasi",
      img: "public/italiya.jpg",
      desc: "Pizza, pasta va italyancha desertlar sizni kutmoqda."
    },
    {
      name: "Desertlar va Shirinliklar",
      img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587",
      desc: "Har xil shirinliklar, tortlar va sovuq desertlar mavjud."
    }
  ];

  return (
    <div style={{ padding: "50px", backgroundColor: "#a52a2a" }}>
      <h2 className="h1">
         Welcome to LaFortuna Restaurant
      </h2>
      <p style={{ textAlign: "center", color: "#f2f2f2", marginBottom: "40px" }}>
        This is the La Fortuna restaurant section
      </p>
      <div style={{ display: "flex", gap: "20px", justifyContent: "center", flexWrap: "wrap" }}>
        {restaurants.map((item, index) => (
          <Card
            key={index}
            hoverable
            style={{ width: 350, borderRadius: "10px" }}
            cover={<img alt={item.name} src={item.img} style={{ height: "230px", objectFit: "cover" }} />}
          >
            <Meta title={item.name} description={item.desc} />
            <Button type="primary" style={{ marginTop: "15px", width: "100%" }}>
              Buyurtma berish
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default Restaurant;
