function SectionTitle({ eyebrow, title, detail }) {
  return (
    <div className="ap-section-title">
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      {detail && <p>{detail}</p>}
    </div>
  );
}
export default SectionTitle;
