# Сургалтын Менежмент Систем

React + Vite ашигласан LMS demo. Backend нь JSON Server бөгөөд `users`, `courses`, `assignments`, `grades` endpoint-уудтай.

## Ажиллуулах

```bash
npm install
npm run start
```

Vite frontend: `http://localhost:5173`

JSON Server: `http://localhost:3001`

## Demo хэрэглэгч

- `admin@lms.mn` / `123456`
- `teacher@lms.mn` / `123456`
- `student@lms.mn` / `123456`

## Архитектур

- `src/state/AuthContext.jsx`: login, register, logout, localStorage session.
- `src/components/ProtectedRoute.jsx`: protected route болон role guard.
- `src/hooks/useFetch.js`: API fetch хийх reusable custom hook.
- `src/hooks/useCourses.js`: хичээлийн state, reducer, filter, CRUD логик.
- `src/pages`: route бүрийн page component.
- `db.json`: JSON Server-ийн seed өгөгдөл.

## 8 hook-ийн хэрэглээ

- `useState`: form, search, edit state.
- `useEffect`: API fetch, localStorage sync, input focus.
- `useContext`: AuthContext-оос хэрэглэгчийн session авах.
- `useReducer`: course filter state-г удирдах.
- `useCallback`: login/register/refetch/form handler-уудыг тогтвортой байлгах.
- `useMemo`: filtered courses, visible grades, dashboard stats тооцоолох.
- `useRef`: login болон course form input дээр focus хийх.
- Custom hooks: `useAuth`, `useFetch`, `useCourses`.

## Role эрх

- `TEACHER`: хичээл үүсгэх, засах, устгах; даалгавар нэмэх; дүн оруулах.
- `STUDENT`: хичээл харах, бүртгүүлэх; даалгавар илгээх; өөрийн дүн харах.
- `ADMIN`: хэрэглэгч харах, role/status өөрчлөх, устгах; хичээл ба дүнг read-only харах.
