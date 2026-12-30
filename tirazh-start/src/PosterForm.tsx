import { useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router';
import { categories, covers, type Category, type NewPoster } from './types';
import { Back, Icon } from './Ui';

type Props = { onAdd: (poster: NewPoster) => void };

export function PosterForm({ onAdd }: Props) {
  // CHECKED
  // TODO 6. Добавьте состояние четырёх полей. Замените константу image на состояние.
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(categories[0]);
  const [price, setPrice] = useState(0);
  const [image, setImage] = useState(covers[0]);

  const [titleError, setTitleError] = useState('');
  const [priceError, setPriceError] = useState('');

  // !!!
  // TODO 7. Ссылки на два поля, флаг отправки и проверки.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // CHECKED
    // TODO 7. Ошибки и фокус или вызов onAdd.

    if (title.trim().length <= 2)
    {
      setTitleError("Название обязательно должно быть больше двух символов!");
      return;
    }

    if (title.length > 16)
    {
      setTitleError("Название должно быть меньше 16 символов!");
      return;
    }

    if (price === 0)
    {
      setPriceError("Цена неправильная!");
      return;
    }

    setTitleError('');
    onAdd({image,title,category, price});
  }

  return (
    <>
      <Back />
      <div className="split">
        <div className="stage"><img src={image} alt="Предпросмотр постера" /></div>
        <form noValidate onSubmit={handleSubmit}>
          <h1>Новый постер</h1>
          <label>Название
            <input placeholder="Например, Восход" value={title} onChange={(e) => {setTitle(e.target.value)}} />
            <small role='alert'>{titleError}</small>
          </label>
          <div className="fields">
            <label>Категория
              <select>
                {categories.map(item => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label>Цена, ₼
              <input type="number" step="any" placeholder="35" value={price} onChange={(e) => {setPrice(Number(e.target.value))}}/>
              <small role='alert'>{priceError}</small>
            </label>
          </div>
          <fieldset>
            <legend>Иллюстрация</legend>
            <div className="covers">
              {covers.map((cover, index) => (
                <button key={cover} type="button" aria-pressed={image === cover}
                  aria-label={'Иллюстрация ' + (index + 1)} onClick={() => setImage(cover)}>
                  <img src={cover} alt="" />
                </button>
              ))}
            </div>
          </fieldset>
          <div className="actions">
            <button className="button" type="submit"><Icon name="plus" />Добавить постер</button>
            <Link to="/">Отмена</Link>
          </div>
        </form>
      </div>
    </>
  );
}
