import { useNavigate, useParams } from 'react-router-dom';
import { useNote } from '../hooks/useNotes';
import { updateNote } from '../lib/notesApi';
import { useAuth } from '../context/AuthContext';
import NoteForm from '../components/NoteForm';
import Loading from '../components/Loading';
import ErrorState from '../components/ErrorState';
import EmptyState from '../components/EmptyState';

export default function NoteEditPage() {
  const { id } = useParams();
  const { note, status, error, reload } = useNote(id);
  const { user } = useAuth();
  const navigate = useNavigate();

  if (status === 'loading') return <Loading />;
  if (status === 'error') return <ErrorState message={`요청에 실패했습니다. 다시 시도하세요. (${error})`} onRetry={reload} />;
  if (!note) return <EmptyState message="존재하지 않는 메모입니다." />;
  if (note.user_id !== user.id) return <ErrorState message="내가 쓴 메모만 수정할 수 있습니다." />;

  const handleSubmit = async (values) => {
    await updateNote(id, values);
    navigate(`/notes/${id}`, { state: { message: '메모가 수정되었습니다.' } });
  };

  return (
    <section>
      <h1>메모 수정</h1>
      <NoteForm initialValues={{ title: note.title, content: note.content }} onSubmit={handleSubmit} submitText="수정 완료" />
    </section>
  );
}
