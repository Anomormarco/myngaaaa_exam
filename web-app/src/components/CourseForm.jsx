import { useCallback, useEffect, useRef, useState } from 'react';

const labels = {
  name: '\u041d\u044d\u0440',
  category: '\u0410\u043d\u0433\u0438\u043b\u0430\u043b',
  description: '\u0422\u0430\u0439\u043b\u0431\u0430\u0440',
  save: '\u0425\u0430\u0434\u0433\u0430\u043b\u0430\u0445',
  create: '\u04ae\u04af\u0441\u0433\u044d\u0445',
  cancel: '\u0411\u043e\u043b\u0438\u0445'
};

const schoolCategories = [
  '\u041c\u0430\u0442\u0435\u043c\u0430\u0442\u0438\u043a',
  '\u0415\u0411\u0421 - \u0425\u044d\u043b',
  '\u0415\u0411\u0421 - \u0411\u0430\u0439\u0433\u0430\u043b\u0438\u0439\u043d \u0443\u0445\u0430\u0430\u043d',
  '\u0411\u0438\u0435\u0438\u0439\u043d \u0442\u0430\u043c\u0438\u0440',
  '\u0415\u0411\u0421 - \u041d\u0438\u0439\u0433\u043c\u0438\u0439\u043d \u0443\u0445\u0430\u0430\u043d',
  '\u0415\u0411\u0421 - \u0423\u0440\u043b\u0430\u0433'
];

export function CourseForm({ initialCourse, onSubmit, onCancel }) {
  const titleRef = useRef(null);
  const [form, setForm] = useState({
    title: initialCourse?.title || '',
    description: initialCourse?.description || '',
    category: initialCourse?.category || schoolCategories[0]
  });

  useEffect(() => {
    titleRef.current?.focus();
  }, [initialCourse?.id]);

  const handleChange = useCallback((event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }, []);

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit(form);
    setForm({ title: '', description: '', category: schoolCategories[0] });
  }

  return (
    <form className="panel form-grid" onSubmit={handleSubmit}>
      <label>
        {labels.name}
        <input ref={titleRef} name="title" value={form.title} onChange={handleChange} required />
      </label>
      <label>
        {labels.category}
        <select name="category" value={form.category} onChange={handleChange}>
          {schoolCategories.map((category) => (
            <option key={category}>{category}</option>
          ))}
        </select>
      </label>
      <label className="wide">
        {labels.description}
        <textarea name="description" value={form.description} onChange={handleChange} required />
      </label>
      <div className="actions wide">
        <button type="submit">{initialCourse ? labels.save : labels.create}</button>
        {onCancel && (
          <button className="ghost" type="button" onClick={onCancel}>
            {labels.cancel}
          </button>
        )}
      </div>
    </form>
  );
}
