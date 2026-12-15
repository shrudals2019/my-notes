import { useNavigate } from 'react-router-dom';
import { createNote } from '../lib/notesApi';
import NoteForm from '../components/NoteForm';

export default function NoteNewPage() {
  const navigate = useNavigate();

  // 저장 성공 → 상세 페이지로 이동 + 알림
  const handleSubmit = async (values) => {
    const note = await createNote(values);
    navigate(`/notes/${note.id}`, { state: { message: '메모가 등록되었습니다.' } });
  };

  return (
    <section>
      <h1>새 메모</h1>
      <NoteForm onSubmit={handleSubmit} submitText="등록" />
    </section>
  );
}
