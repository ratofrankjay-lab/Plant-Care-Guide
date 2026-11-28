export default function InfoCard({ title, description, tag }) {
  return (
    <div className="card">
      {tag && <span className="tag">{tag}</span>}
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}