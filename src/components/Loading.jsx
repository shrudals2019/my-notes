export default function Loading({ text = '불러오는 중...' }) {
  return (
    <div className="state">
      <div className="spinner" />
      <p>{text}</p>
    </div>
  );
}
