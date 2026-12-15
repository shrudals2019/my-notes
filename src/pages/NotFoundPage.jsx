import EmptyState from '../components/EmptyState';
import Button from '../components/Button';

export default function NotFoundPage() {
  return (
    <section>
      <h1>404</h1>
      <EmptyState message="페이지를 찾을 수 없습니다.">
        <Button to="/">홈으로</Button>
      </EmptyState>
    </section>
  );
}
