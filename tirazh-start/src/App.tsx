import { useEffect, useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router';
import { Header, Missing } from './Ui';
import { Catalog } from './Catalog';
import { Details } from './Details';
import { PosterForm } from './PosterForm';
import type { Poster, NewPoster, Filter } from './types';

export function App() {
  const [posters, setPosters] = useState<Poster[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<Filter>('Все');
  const navigate = useNavigate();

  // CHECKED
  // TODO 1. Замените заглушку на useEffect с fetch('/posters.json').
  // После ответа или ошибки завершите загрузку. Повтор запускается при изменении attempt.
  useEffect(() => {
    setLoading(true);
    fetch('/posters.json').then(async (r) => 
    {
      if (!r.ok)
        throw new Error("Posters could not be fetched successfully, status: " + r.status);

      return r.json();
    })
    .then((parsed) =>
    {
      setPosters(parsed);
    })
    .catch((err) =>{
      console.log(`ERROR: ${err.message}`);
    })
    .finally(() => setLoading(false));
  }, [attempt]);

  function toggleFavorite(id: number) {
    // CHECKED
    // TODO 4. Добавьте или удалите id без изменения исходного массива.
    if (favorites.includes(id))
      setFavorites(favorites.filter((favPosterId) => favPosterId !== id));
    else
      setFavorites([...favorites, id]);
  }

  function addPoster(data: NewPoster) {
    // CHECKED
    // TODO 7. Новый id, вставка в начало, сброс обоих фильтров и navigate('/').
    const id = posters.length > 0
    ? Math.max(...posters.map(p => p.id)) + 1
    : 1;

    setPosters([{id, ...data}, ...posters])
    setQuery('');
    setCategory("Все");
    navigate('/');
  }

  const shared = { posters, favorites, toggleFavorite };
  const filters = { query, setQuery, category, setCategory };

  if (loading) return <p className="message" role="status">Загружаем постеры…</p>;
  if (error) return (
    <section className="message" role="alert">
      <h2>Не удалось загрузить постеры</h2>
      <button className="button" onClick={() => setAttempt(attempt + 1)}>Повторить</button>
    </section>
  );

  return (
    <>
      <Header count={favorites.length} />
      <main className="wrap">
        <Routes>
          <Route path="/" element={<Catalog {...shared} {...filters} onlyFavorites={false} />} />
          <Route path="/favorites" element={<Catalog {...shared} {...filters} onlyFavorites />} />
          <Route path="/poster/:id" element={<Details {...shared} />} />
          <Route path="/new" element={<PosterForm onAdd={addPoster} />} />
          <Route path="*" element={<Missing />} />
        </Routes>
      </main>
    </>
  );
}
