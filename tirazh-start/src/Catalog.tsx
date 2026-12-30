import { categories, type Filter, type Poster } from './types';
import { Icon, Back } from './Ui';
import { PosterCard } from './PosterCard';

type Props = {
  posters: Poster[];
  favorites: number[];
  toggleFavorite: (id: number) => void;
  onlyFavorites: boolean;
  query: string;
  setQuery: (value: string) => void;
  category: Filter;
  setCategory: (value: Filter) => void;
};

const filters: Filter[] = ['Все', ...categories];

export function Catalog(props: Props) {
  const { posters, favorites, toggleFavorite, onlyFavorites } = props;
  const { query, setQuery, category, setCategory } = props;

  const validQuery = query.trim().toLowerCase();

  // CHECKED
  // TODO 3. Вычислите visible по поиску и категории. В шаге 4 учтите onlyFavorites.
  let visible = posters.filter((poster)=>{
    const matchesTitle = poster.title.toLowerCase().includes(validQuery);
    const matchesCategory = category == "Все" || poster.category == category;

    return matchesTitle && matchesCategory;
  });

  if (onlyFavorites)
    visible = visible.filter((p) => favorites.includes(p.id));

  function resetFilters() {
    // CHECKED
    // TODO 3. Сбросьте запрос и категорию.
    setQuery('');
    setCategory('Все');
  }

  return (
    <>
      <h1>{onlyFavorites ? 'Избранное' : 'Каталог постеров'}
        <sup aria-live="polite">{visible.length}</sup>
      </h1>
      <div className="tools">
        {
        // CHECKED
        /* TODO 3. Подключите кнопки категорий, поле и крестик. */}
        <div className="filters">
          {filters.map(item => (
            <button key={item} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>
          ))}
        </div>
        <div className="search">
          <Icon name="search" />

          <input 
            aria-label="Поиск по названию"
            placeholder="Поиск по названию"
            value={query}
            onChange={e => setQuery(e.target.value)} />

          {query && <button aria-label="Очистить поиск" onClick={() => setQuery('')}><Icon name="clear" /></button>}
        </div>
      </div>

      {
      // CHECKED
      /* TODO 3–4. Различайте пустое избранное и отсутствие совпадений. */
       onlyFavorites && visible.length === 0 ?  
       <section className='message'>
        <p>Еще нету постов в избранном..</p>
        <Back></Back>
       </section>
       :
       !onlyFavorites && visible.length === 0 ?           
       <section className='message'>
        <p>Не было найдено постеров по вашему запросу</p>
        <button className="button" onClick={resetFilters}>Сбросить фильтры</button>
      </section> 
      : 
      <div className="grid">
      {
        // CHECKED  
        /* TODO 2. Вместо подсказки верните через map карточки с key, poster, liked, onToggle. */}
        {
        visible.map((p) => (
          <PosterCard 
            key={p.id}
            poster={p} 
            liked={(favorites.find( id => id == p.id)) ? true : false}
            onToggle={toggleFavorite}
          >
        </PosterCard>))
      }
      </div>
      }
    </>
  );
}
