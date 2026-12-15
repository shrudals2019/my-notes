import { useState } from 'react';
import Input from './Input';
import Button from './Button';
import Notice from './Notice';

// 등록/수정 공용 폼. onSubmit은 async 함수 (실패하면 throw)
export default function NoteForm({ initialValues = { title: '', content: '' }, onSubmit, submitText = '저장' }) {
  // controlled input: 입력값을 state로 관리
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const validate = ({ title, content }) => {
    const result = {};
    if (!title.trim()) result.title = '제목을 입력하세요.';
    else if (title.length > 50) result.title = '제목은 50자 이하로 입력하세요.';
    if (!content.trim()) result.content = '내용을 입력하세요.';
    return result;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' })); // 입력하면 해당 에러 지움
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    setSubmitError('');
    try {
      await onSubmit(values);
    } catch (error) {
      setSubmitError(`저장에 실패했습니다: ${error.message}`);
      setSubmitting(false);
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <Notice type="error" message={submitError} />
      <Input id="title" name="title" label={`제목 (${values.title.length}/50)`}
        value={values.title} onChange={handleChange} error={errors.title} />
      <Input id="content" name="content" label="내용" multiline rows={8}
        value={values.content} onChange={handleChange} error={errors.content} />
      <Button type="submit" disabled={submitting}>
        {submitting ? '저장 중...' : submitText}
      </Button>
    </form>
  );
}
