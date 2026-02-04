import MedicalTimeline from "./MedicalTimeline";
import EmergencyAccess from "./EmergencyAccess";

export default function Dashboard() {
  return (
    <div>
      <h1>🩺 Secure Patient Medical Record Portal</h1>
      <p>
        This portal allows patients to securely manage and control access
        to their encrypted medical records.
      </p>

      <MedicalTimeline />
      <EmergencyAccess />
    </div>
  );
}