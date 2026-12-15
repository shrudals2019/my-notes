import { memo } from 'react';
import { Link } from 'react-router-dom';

// [보너스] React.memo: note가 그대로면 다시 그리지 않음
function NoteCard({ note }) {
  return (
    <Link to={`/notes/${note.id}`} className="card">
      <h3>{note.title}</h3>
      <p>{note.content.length > 60 ? `${note.content.slice(0, 60)}...` : note.content}</p>
      <small>{new Date(note.created_at).toLocaleDateString('ko-KR')}</small>
    </Link>
  );
}

export default memo(NoteCard);
