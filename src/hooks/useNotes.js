import { useCallback, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

// 목록 조회 훅: status = 'loading' | 'success' | 'error'
export function useNotes() {
  const [notes, setNotes] = useState([]);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setStatus('loading');
    const { data, error } = await supabase
      .from('notes')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) {
      setError(error.message);
      setStatus('error');
      return;
    }
    setNotes(data);
    setStatus('success');
  }, []);

  // 처음 화면에 나타날 때 1번 실행 (의존성: load → 바뀌지 않음)
  useEffect(() => {
    load();
  }, [load]);

  return { notes, status, error, reload: load };
}

// 상세 조회 훅: id가 바뀌면 다시 요청
export function useNote(id) {
  const [note, setNote] = useState(null);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setStatus('loading');
    const { data, error } = await supabase.from('notes').select('*').eq('id', id).maybeSingle();
    if (error) {
      setError(error.message);
      setStatus('error');
      return;
    }
    setNote(data); // 없으면 null → 빈 상태
    setStatus('success');
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  return { note, status, error, reload: load };
}
