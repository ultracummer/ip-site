import { headers } from "next/headers";

export default async function Page() {
  const headersList = await headers();

  const ip =
    headersList.get("x-vercel-forwarded-for") ||
    headersList.get("x-forwarded-for") ||
    headersList.get("x-real-ip") ||
    "Unknown";

  return (
    <main
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        background: "linear-gradient(135deg, #667eea, #764ba2)",
        color: "#fff",
        fontFamily: "'Inter', sans-serif",
        textAlign: "center",
        padding: "2rem",
      }}
    >
      <div
        style={{
          background: "rgba(0,0,0,0.4)",
          padding: "3rem 5rem",
          borderRadius: "1rem",
          boxShadow: "0 8px 30px rgba(0,0,0,0.3)",
          backdropFilter: "blur(10px)",
        }}
      >
        <h1 style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>
          🌐 Your IP Address
        </h1>
        <p style={{ fontSize: "1.8rem", fontWeight: "bold" }}>{ip}</p>
      </div>
    </main>
  );
}