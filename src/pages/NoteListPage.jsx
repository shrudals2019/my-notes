import { useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useNotes } from '../hooks/useNotes';
import Loading from '../components/Loading';
import ErrorState from '../components/ErrorState';
import EmptyState from '../components/EmptyState';
import NoteList from '../components/NoteList';
import Input from '../components/Input';
import Button from '../components/Button';
import Notice from '../components/Notice';

export default function NoteListPage() {
  const { notes, status, error, reload } = useNotes();
  const [keyword, setKeyword] = useState('');
  const location = useLocation();

  // [보너스] useMemo: notes나 keyword가 바뀔 때만 다시 필터링
  const filtered = useMemo(
    () => notes.filter((note) => note.title.toLowerCase().includes(keyword.toLowerCase())),
    [notes, keyword],
  );

  const renderContent = () => {
    if (status === 'loading') return <Loading />;
    if (status === 'error') return <ErrorState message={`요청에 실패했습니다. 다시 시도하세요. (${error})`} onRetry={reload} />;
    if (notes.length === 0) return <EmptyState><Button to="/notes/new">첫 메모 쓰기</Button></EmptyState>;
    if (filtered.length === 0) return <EmptyState message="검색 결과가 없습니다." />;
    return <NoteList notes={filtered} />;
  };

  return (
    <section>
      <div className="page-head">
        <h1>메모 목록</h1>
        <Button to="/notes/new">+ 새 메모</Button>
      </div>
      <Notice message={location.state?.message} />
      <Input id="search" label="제목 검색" placeholder="검색어를 입력하세요"
        value={keyword} onChange={(e) => setKeyword(e.target.value)} />
      {renderContent()}
    </section>
  );
}
