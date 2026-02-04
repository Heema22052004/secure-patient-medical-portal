import { encryptedRecords } from "../data/encryptedRecords";
import RecordCard from "./RecordCard";

export default function MedicalTimeline() {
  return (
    <div>
      <h2>📜 Medical History Timeline</h2>

      {encryptedRecords.map((record) => (
        <RecordCard key={record.id} record={record} />
      ))}
    </div>
  );
}