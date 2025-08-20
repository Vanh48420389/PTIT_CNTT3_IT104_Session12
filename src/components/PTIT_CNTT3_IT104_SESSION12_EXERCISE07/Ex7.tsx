import React from "react";

export default function Ex7() {
  function Header() {
    return (
      <div
        style={{
          backgroundColor: "#9ca3af",
          padding: "15px",
          textAlign: "center",
          fontSize: "18px",
          fontWeight: "bold",
        }}
      >
        Header
      </div>
    );
  }

  function Navbar() {
    return (
      <div
        style={{
          backgroundColor: "#e5e7eb",
          padding: "10px",
          textAlign: "center",
          fontSize: "16px",
          fontWeight: "500",
        }}
      >
        Navigation
      </div>
    );
  }

  function Menu() {
    return (
      <div
        style={{
          backgroundColor: "#22c55e",
          width: "150px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          fontWeight: "bold",
        }}
      >
        Menu
      </div>
    );
  }

  function Article() {
    return (
      <div
        style={{
          backgroundColor: "#93c5fd",
          width: "180px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: "bold",
        }}
      >
        Article
      </div>
    );
  }

  function Cart() {
    return (
      <div
        style={{
          backgroundColor: "#ffffff",
          padding: "20px",
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          textAlign: "center",
          fontWeight: "500",
        }}
      >
        Cart
      </div>
    );
  }

  function Main() {
    const carts = Array.from({ length: 12 }); 
    return (
      <div
        style={{
          flex: 1,
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "15px",
          padding: "20px",
          backgroundColor: "#ffe4e6", 
        }}
      >
        {carts.map((_, index) => (
          <Cart key={index} />
        ))}
      </div>
    );
  }

  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column" }}>
      <Header />

      <Navbar />

      <div style={{ flex: 1, display: "flex" }}>
        <Menu />
        <Main />
        <Article />
      </div>
    </div>
  );
}
