import { useEffect, useState } from 'react';
import { VARIANT } from '../config.js';

// ЛР4, частина 2: коментарі з JSONPlaceholder, номер поста = варіант
function Reviews() {
  const [comments, setComments] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;
    fetch(`https://jsonplaceholder.typicode.com/posts/${VARIANT}/comments`)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((data) => {
        if (!ignore) setComments(data);
      })
      .catch((e) => {
        if (!ignore) setError(`Не вдалося завантажити відгуки (${e.message})`);
      });
    return () => {
      ignore = true;
    };
  }, []);

  return (
    <section id="reviews" className="rounded-xl border border-gray-300 bg-white p-4 shadow-lg dark:border-gray-700 dark:bg-gray-800 md:col-span-2">
      <h2 className="mb-3 text-xl font-semibold">Відгуки</h2>
      {error && <p className="text-red-600">{error}</p>}
      <div className="grid gap-3 md:grid-cols-2">
        {comments.map((c) => (
          <article key={c.id} className="rounded-lg border border-gray-200 p-3 dark:border-gray-600">
            <h3 className="font-medium">{c.name}</h3>
            <p className="text-sm text-gray-500">{c.email}</p>
            <p className="mt-1">{c.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Reviews;
