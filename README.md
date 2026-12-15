# 📝 메모장 (React + Supabase)

메모를 등록·조회·수정·삭제하는 React SPA입니다.

- 배포 URL: DEPLOY_URL
- 저장소: https://github.com/shrudals2019/my-notes

## 기술 스택
- React 19 (Vite), React Router 7
- Supabase (Database + Auth)
- 순수 CSS
- 배포: Vercel

## 실행 방법
```bash
git clone https://github.com/shrudals2019/my-notes.git
cd my-notes
npm install
```
프로젝트 루트에 `.env` 파일을 만들고 Supabase 값을 넣습니다. (`.env`는 `.gitignore`에 포함되어 GitHub에 올라가지 않음)
```
VITE_SUPABASE_URL=https://프로젝트ID.supabase.co
VITE_SUPABASE_ANON_KEY=Supabase의 anon(publishable) 키
```
```bash
npm run dev      # 개발 서버 http://localhost:5173
npm run build    # 배포용 빌드
```
배포 시에는 Vercel 대시보드 → Settings → Environment Variables에 같은 두 값을 등록합니다.

### Supabase 테이블
```sql
create table notes (
  id bigint generated always as identity primary key,
  title text not null,
  content text not null,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table notes enable row level security;
create policy "누구나 조회" on notes for select using (true);
create policy "본인만 등록" on notes for insert to authenticated with check (auth.uid() = user_id);
create policy "본인만 수정" on notes for update to authenticated using (auth.uid() = user_id);
create policy "본인만 삭제" on notes for delete to authenticated using (auth.uid() = user_id);
grant select on notes to anon, authenticated;
grant insert, update, delete on notes to authenticated;
```

## 라우트 (7개)
| 경로 | 페이지 | 설명 |
|---|---|---|
| `/` | HomePage | 소개 |
| `/login` | LoginPage | 로그인 / 회원가입 |
| `/notes` | NoteListPage | 목록 + 제목 검색 |
| `/notes/new` | NoteNewPage | 등록 (로그인 필요) |
| `/notes/:id` | NoteDetailPage | 상세 + 삭제 |
| `/notes/:id/edit` | NoteEditPage | 수정 (로그인 + 작성자만) |
| `*` | NotFoundPage | 잘못된 주소 |

## 폴더 구조
```
src/
├─ pages/        라우트 단위 화면 (7개)
├─ components/   재사용 UI 컴포넌트 (11개)
├─ hooks/        커스텀 훅 (useNotes, useNote)
├─ lib/          Supabase 클라이언트, 등록/수정/삭제 함수
├─ context/      AuthContext (로그인 전역 상태)
├─ App.jsx       라우트 정의
└─ main.jsx      시작점 (Router, AuthProvider)
```

## 재사용 컴포넌트 (11개, 모두 props로 표시/동작이 바뀜)
| 컴포넌트 | 주요 props | 역할 |
|---|---|---|
| Button | `variant`, `to`, `disabled` | 색상 종류, `to`가 있으면 링크로 동작 |
| Input | `label`, `error`, `multiline` | 라벨 + 입력칸 + 에러 문구, textarea 겸용 |
| Loading | `text` | 스피너 (모든 로딩 화면 공통) |
| ErrorState | `message`, `onRetry` | 에러 문구 + 다시 시도 버튼 (모든 에러 화면 공통) |
| EmptyState | `message`, `children` | 빈 데이터 안내 (목록·상세·404 공통) |
| Notice | `message`, `type` | 성공/실패 알림 |
| NoteCard | `note` | 메모 카드 (React.memo) |
| NoteList | `notes` | 카드 그리드 |
| NoteForm | `initialValues`, `onSubmit`, `submitText` | 등록·수정 공용 폼 |
| Layout | (Outlet) | 공통 헤더 + 네비게이션 |
| ProtectedRoute | `children` | 로그인 안 했으면 /login 으로 이동 |

**컴포넌트를 나눈 기준**
- 페이지(`pages/`)는 "어떤 데이터를 가져와서 어떤 상태를 보여줄지"만 결정하고, 화면 조각은 `components/`에서 가져다 쓴다.
- 두 번 이상 쓰이는 UI(로딩/에러/빈 상태, 버튼, 입력칸, 폼)는 컴포넌트로 뺐다. 예: 등록과 수정은 같은 `NoteForm`에 `initialValues`와 `onSubmit`만 다르게 넘긴다.

## 상태 설계
| 상태 | 위치 | 이유 |
|---|---|---|
| 로그인 사용자 `user` | AuthContext (전역) | 헤더·홈·상세·보호 라우트 등 여러 곳에서 필요 |
| 목록/상세 데이터, 로딩·에러 | `useNotes()`, `useNote(id)` 훅 | 조회 로직을 페이지에서 분리해 재사용 |
| 검색어 `keyword` | NoteListPage | 목록 페이지에서만 사용 |
| 폼 입력값·에러·제출 중 | NoteForm | 폼 안에서만 사용 (controlled input) |
| 삭제 확인·삭제 중 | NoteDetailPage | 상세 페이지에서만 사용 |

- **props vs state:** state는 컴포넌트가 직접 바꾸는 값, props는 부모가 내려주는 값이다. 상태는 필요한 가장 가까운 부모에 두고 props로 내려준다(하향). 자식의 결과는 함수 props로 부모에 올린다(상향). 예: `NoteForm`은 입력값을 state로 갖고, 제출하면 부모가 준 `onSubmit(values)`를 호출해 결과를 위로 올린다.
- **useEffect:** `useNotes`는 컴포넌트가 처음 화면에 나타날 때 1번, `useNote(id)`는 `id`가 바뀔 때마다 Supabase에 요청한다. 의존성 배열에 `load`(내부에서 `id` 사용)를 넣어서 id가 바뀌면 다시 실행된다.
- **로딩/성공/실패/빈 상태:** 훅이 `status`('loading' | 'success' | 'error')를 돌려주고, 페이지는 `Loading` → `ErrorState`(다시 시도) → `EmptyState` → 목록 순서로 같은 패턴을 쓴다.

## 이벤트 → 상태 → 렌더링
| # | 이벤트 | 상태 변경 | 렌더링 변화 |
|---|---|---|---|
| 1 | 검색창 입력 | `keyword` | 목록이 제목 검색 결과로 바뀜 |
| 2 | 폼 제목 입력 | `values.title` | 글자 수 `(n/50)` 표시, 에러 문구 사라짐 |
| 3 | 폼 제출 | `errors` / `submitting` | 에러 문구 표시, 버튼이 "저장 중..."으로 비활성화 |
| 4 | 저장·삭제 성공 | 라우트 이동 + `location.state.message` | 상세/목록 화면에 성공 알림 |
| 5 | 삭제 버튼 클릭 | `confirming` | "정말 삭제할까요?" 확인 버튼으로 바뀜 |
| 6 | 로그인/로그아웃 | 전역 `user` | 헤더 메뉴, 수정·삭제 버튼 표시 여부 변경 |

**하나의 기능 흐름 (메모 등록)**
`/notes/new` 라우트 → `ProtectedRoute`가 로그인 확인 → `NoteNewPage` → `NoteForm`에 입력(state) → 제출 이벤트 → 검증 → `createNote()` 요청(`submitting` 표시) → 성공 시 `/notes/:id`로 이동 + 알림 / 실패 시 폼 위에 에러 표시

## 보너스
- **전역 상태:** `AuthContext`로 로그인 사용자 관리
- **성능 최적화:** `useMemo`(검색 필터링), `useCallback`(훅의 조회 함수), `React.memo`(NoteCard)
- **인증:** Supabase Auth 이메일 로그인/회원가입, `ProtectedRoute`로 `/notes/new`, `/notes/:id/edit` 보호, RLS로 작성자만 수정·삭제
