import { supabase } from './supabase';

// 등록 / 수정 / 삭제 요청 (실패하면 throw → 화면에서 catch 해서 에러 표시)

export async function createNote({ title, content }) {
  const { data, error } = await supabase.from('notes').insert({ title, content }).select().single();
  if (error) throw error;
  return data;
}

export async function updateNote(id, { title, content }) {
  const { data, error } = await supabase.from('notes').update({ title, content }).eq('id', id).select();
  if (error) throw error;
  if (data.length === 0) throw new Error('수정 권한이 없거나 존재하지 않는 메모입니다.');
  return data[0];
}

export async function deleteNote(id) {
  const { data, error } = await supabase.from('notes').delete().eq('id', id).select();
  if (error) throw error;
  if (data.length === 0) throw new Error('삭제 권한이 없거나 존재하지 않는 메모입니다.');
}
