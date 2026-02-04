export default function RecordCard({ record }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", margin: "10px 0" }}>
      <h3>{record.type}</h3>
      <p><strong>Hospital:</strong> {record.hospital}</p>
      <p><strong>Date:</strong> {record.date}</p>
      <p>🔐 Data Status: Encrypted</p>
      <p>
        Access:
        {record.accessGranted ? " ✅ Granted" : " ❌ Not Granted"}
      </p>
    </div>
  );
}