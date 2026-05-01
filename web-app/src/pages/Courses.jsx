import { Link } from 'react-router-dom';
import { CourseForm } from '../components/CourseForm.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { useCourses } from '../hooks/useCourses.js';

export function Courses() {
  const { user } = useAuth();
  const { filteredCourses, filters, categories, loading, error, dispatch, createCourse, deleteCourse } = useCourses();

  async function handleCreate(payload) {
    await createCourse({ ...payload, teacherId: user.id });
  }

  return (
    <section>
      <div className="page-title">
        <h1>Хичээлийн удирдлага</h1>
        <p>Хайлт, ангилал, статусын шүүлттэй CRUD жагсаалт.</p>
      </div>
      <div className="toolbar">
        <input
          placeholder="Хичээл хайх..."
          value={filters.query}
          onChange={(event) => dispatch({ type: 'set_query', value: event.target.value })}
        />
        <select value={filters.category} onChange={(event) => dispatch({ type: 'set_category', value: event.target.value })}>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category === 'all' ? 'Бүх ангилал' : category}
            </option>
          ))}
        </select>
        <select value={filters.status} onChange={(event) => dispatch({ type: 'set_status', value: event.target.value })}>
          <option value="all">Бүх статус</option>
          <option value="active">Active</option>
          <option value="archived">Archived</option>
        </select>
      </div>
      {user.role === 'TEACHER' && <CourseForm onSubmit={handleCreate} />}
      {loading && <div className="panel">Уншиж байна...</div>}
      {error && <div className="alert">{error}</div>}
      <div className="course-grid">
        {filteredCourses.map((course) => (
          <article className="course-card" key={course.id}>
            <div>
              <span className="badge">{course.category}</span>
              <h2>{course.title}</h2>
              <p>{course.description}</p>
            </div>
            <div className="actions">
              <Link className="button" to={`/courses/${course.id}`}>
                Дэлгэрэнгүй
              </Link>
              {user.role === 'TEACHER' && user.id === course.teacherId && (
                <button className="danger" type="button" onClick={() => deleteCourse(course.id)}>
                  Устгах
                </button>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
