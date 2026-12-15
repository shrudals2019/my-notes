import { useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useNote } from '../hooks/useNotes';
import { deleteNote } from '../lib/notesApi';
import { useAuth } from '../context/AuthContext';
import Loading from '../components/Loading';
import ErrorState from '../components/ErrorState';
import EmptyState from '../components/EmptyState';
import Button from '../components/Button';
import Notice from '../components/Notice';

export default function NoteDetailPage() {
  const { id } = useParams(); // URL의 :id
  const { note, status, error, reload } = useNote(id);
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  if (status === 'loading') return <Loading />;
  if (status === 'error') return <ErrorState message={`요청에 실패했습니다. 다시 시도하세요. (${error})`} onRetry={reload} />;
  if (!note) return <EmptyState message="존재하지 않는 메모입니다."><Button to="/notes">목록으로</Button></EmptyState>;

  const isOwner = user?.id === note.user_id;

  const handleDelete = async () => {
    setDeleting(true);
    setDeleteError('');
    try {
      await deleteNote(id);
      navigate('/notes', { state: { message: '메모가 삭제되었습니다.' } });
    } catch (err) {
      setDeleteError(`삭제에 실패했습니다: ${err.message}`);
      setDeleting(false);
    }
  };

  return (
    <article className="detail">
      <Notice message={location.state?.message} />
      <Notice type="error" message={deleteError} />
      <h1>{note.title}</h1>
      <small>{new Date(note.created_at).toLocaleString('ko-KR')}</small>
      <p className="content">{note.content}</p>

      <div className="actions">
        <Button to="/notes" variant="secondary">목록</Button>
        {isOwner && !confirming && (
          <>
            <Button to={`/notes/${id}/edit`}>수정</Button>
            <Button variant="danger" onClick={() => setConfirming(true)}>삭제</Button>
          </>
        )}
        {isOwner && confirming && (
          <>
            <span>정말 삭제할까요?</span>
            <Button variant="danger" onClick={handleDelete} disabled={deleting}>
              {deleting ? '삭제 중...' : '삭제 확인'}
            </Button>
            <Button variant="secondary" onClick={() => setConfirming(false)} disabled={deleting}>취소</Button>
          </>
        )}
      </div>
      {!user && <p className="hint">로그인하면 내가 쓴 메모를 수정·삭제할 수 있어요.</p>}
    </article>
  );
}
