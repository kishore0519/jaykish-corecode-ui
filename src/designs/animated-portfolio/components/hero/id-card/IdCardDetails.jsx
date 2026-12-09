export default function IdCardDetails({ profile }) {
  return (
    <div className="ap-id-details">
      <div className="ap-id-detail">
        <span>SPECIALTY</span>
        <strong>{profile?.role || '—'}</strong>
      </div>
      <div className="ap-id-detail">
        <span>LOCATION</span>
        <strong>{profile?.location || '—'}</strong>
      </div>
      <div className="ap-id-detail">
        <span>EXPERIENCE</span>
        <strong>{profile?.yearsOfExperience || '—'}</strong>
      </div>
      <div className="ap-id-detail">
        <span>EMAIL</span>
        <strong>{profile?.email || '—'}</strong>
      </div>
    </div>
  );
}
