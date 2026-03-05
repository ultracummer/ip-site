import { headers } from "next/headers";

export default async function Page() {
  const headersList = await headers();

  const ip =
    headersList.get("x-vercel-forwarded-for") ||
    headersList.get("x-forwarded-for") ||
    headersList.get("x-real-ip") ||
    "Unknown";

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Arial",
        fontSize: "40px",
        fontWeight: "bold",
      }}
    >
      THIS IS YOUR IP: {ip}
    </div>
  );
}