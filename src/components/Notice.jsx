// 성공/실패 알림. type: 'success' | 'error'
export default function Notice({ message, type = 'success' }) {
  if (!message) return null;
  return <p className={`notice notice-${type}`}>{message}</p>;
}
