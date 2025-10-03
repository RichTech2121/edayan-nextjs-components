export default function ProfileCard() {
  return (
    <div style={{
      border: "1px solid #ccc",
      padding: "16px",
      borderRadius: "12px",
      boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
      maxWidth: "300px",
      margin: "20px auto",
      textAlign: "center"
    }}>
      <img 
        src="https://picsum.photos/200.jpg" 
        alt="Profile" 
        style={{ borderRadius: "50%", marginBottom: "12px" }}
      />
      <h3>Richard Edayan</h3>
      <p>Age: 19</p>
      <p>I am a passionate developer who loves coding in Next.js and React.</p>
    </div>
  );
}
