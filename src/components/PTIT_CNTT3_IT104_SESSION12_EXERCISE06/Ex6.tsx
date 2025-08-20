import React from "react";

export default function Ex6() {
  function Header() {
    return (
      <div
        style={{
          backgroundColor: "#dcdcdc",
          height: 60,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 18,
          fontWeight: "bold",
        }}
      >
        Header
      </div>
    );
  }

  function Menu() {
    return (
      <div
        style={{
          backgroundColor: "#0d2b75",
          color: "white",
          width: 200,
          height: "100%", 
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        Menu
      </div>
    );
  }

  function Main() {
    return (
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 20,
        }}
      >
        Main
      </div>
    );
  }

  function Footer() {
    return (
      <div
        style={{
          backgroundColor: "#dcdcdc",
          height: 60,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 16,
          fontWeight: 500,
        }}
      >
        Footer
      </div>
    );
  }

  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column" }}>
      <Header />
      <div style={{ display: "flex", height: "calc(100vh - 60px)" }}>
        <Menu />
        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          <Main />
          <Footer />
        </div>
      </div>
    </div>
  );
}
