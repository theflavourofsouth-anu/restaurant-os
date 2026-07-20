export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#f5f5f5",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "40px",
          borderRadius: "20px",
          width: "420px",
          textAlign: "center",
          boxShadow: "0 10px 25px rgba(0,0,0,.15)",
        }}
      >
        <h1 style={{ color: "#ff5722" }}>
          🍽 Restaurant QR Ordering
        </h1>

        <p>
          Welcome to our Digital Restaurant
        </p>

        <img
          src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=Restaurant"
          width="200"
        />

        <br />
        <br />

        <button
          style={{
            background: "#ff5722",
            color: "white",
            padding: "12px 30px",
            border: "none",
            borderRadius: "8px",
            fontSize: "18px",
            cursor: "pointer",
          }}
        >
          View Menu
        </button>
      </div>
    </main>
  );
}