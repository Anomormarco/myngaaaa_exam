import { useMemo, useReducer } from 'react';
import { api } from '../api/client.js';
import { useFetch } from './useFetch.js';

function coursesReducer(state, action) {
  switch (action.type) {
    case 'set_query':
      return { ...state, query: action.value };
    case 'set_category':
      return { ...state, category: action.value };
    case 'set_status':
      return { ...state, status: action.value };
    default:
      return state;
  }
}

export function useCourses() {
  const { data: courses, setData: setCourses, loading, error, refetch } = useFetch('/courses');
  const [filters, dispatch] = useReducer(coursesReducer, {
    query: '',
    category: 'all',
    status: 'all'
  });

  const categories = useMemo(
    () => ['all', ...new Set(courses.map((course) => course.category).filter(Boolean))],
    [courses]
  );

  const filteredCourses = useMemo(() => {
    const query = filters.query.trim().toLowerCase();
    return courses.filter((course) => {
      const matchesText = !query || `${course.title} ${course.description}`.toLowerCase().includes(query);
      const matchesCategory = filters.category === 'all' || course.category === filters.category;
      const matchesStatus = filters.status === 'all' || course.status === filters.status;
      return matchesText && matchesCategory && matchesStatus;
    });
  }, [courses, filters.category, filters.query, filters.status]);

  async function createCourse(payload) {
    const created = await api('/courses', {
      method: 'POST',
      body: JSON.stringify({ ...payload, id: crypto.randomUUID(), studentIds: [], status: 'active' })
    });
    setCourses((current) => [...current, created]);
  }

  async function updateCourse(id, payload) {
    const current = courses.find((course) => course.id === id);
    const updated = await api(`/courses/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ ...current, ...payload })
    });
    setCourses((items) => items.map((item) => (item.id === id ? updated : item)));
  }

  async function deleteCourse(id) {
    await api(`/courses/${id}`, { method: 'DELETE' });
    setCourses((items) => items.filter((item) => item.id !== id));
  }

  

  return {
    courses,
    filteredCourses,
    filters,
    categories,
    loading,
    error,
    dispatch,
    createCourse,
    updateCourse,
    deleteCourse,
    refetch
  };
}
