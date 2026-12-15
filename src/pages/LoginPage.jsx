import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Input from '../components/Input';
import Button from '../components/Button';
import Notice from '../components/Notice';

export default function LoginPage() {
  const { user, signIn, signUp } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (user) return <Navigate to={location.state?.from || '/notes'} replace />;

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!email.includes('@')) return setError('이메일 형식이 올바르지 않습니다.');
    if (password.length < 6) return setError('비밀번호는 6자 이상이어야 합니다.');

    setSubmitting(true);
    setError('');
    const { error } = mode === 'login' ? await signIn(email, password) : await signUp(email, password);
    setSubmitting(false);
    if (error) return setError(error.message);
    navigate(location.state?.from || '/notes', { replace: true });
  };

  return (
    <section>
      <h1>{mode === 'login' ? '로그인' : '회원가입'}</h1>
      <form className="form" onSubmit={handleSubmit} noValidate>
        <Notice type="error" message={error} />
        <Input id="email" label="이메일" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <Input id="password" label="비밀번호 (6자 이상)" type="password" value={password}
          onChange={(e) => setPassword(e.target.value)} />
        <Button type="submit" disabled={submitting}>
          {submitting ? '처리 중...' : mode === 'login' ? '로그인' : '가입하기'}
        </Button>
      </form>
      <button className="link-btn" onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setError(''); }}>
        {mode === 'login' ? '계정이 없나요? 회원가입' : '이미 계정이 있나요? 로그인'}
      </button>
    </section>
  );
}
