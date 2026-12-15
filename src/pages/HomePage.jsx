import Button from '../components/Button';
import { useAuth } from '../context/AuthContext';

export default function HomePage() {
  const { user } = useAuth();
  return (
    <section className="hero">
      <h1>나만의 메모장</h1>
      <p>React + Supabase로 만든 메모 CRUD 서비스입니다.</p>
      <p>{user ? `${user.email} 님, 환영합니다!` : '로그인하면 메모를 작성할 수 있어요.'}</p>
      <div className="actions">
        <Button to="/notes">메모 보러 가기</Button>
        {!user && <Button to="/login" variant="secondary">로그인</Button>}
      </div>
    </section>
  );
}
