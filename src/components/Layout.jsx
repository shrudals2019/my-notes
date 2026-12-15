import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// 공통 레이아웃: 헤더 + 네비게이션 + 페이지 내용(Outlet)
export default function Layout() {
  const { user, signOut } = useAuth();
  return (
    <>
      <header className="header">
        <NavLink to="/" className="logo">📝 메모장</NavLink>
        <nav>
          <NavLink to="/notes">메모 목록</NavLink>
          <NavLink to="/notes/new">새 메모</NavLink>
          {user ? (
            <button className="link-btn" onClick={signOut}>로그아웃</button>
          ) : (
            <NavLink to="/login">로그인</NavLink>
          )}
        </nav>
      </header>
      <main className="container">
        <Outlet />
      </main>
    </>
  );
}
