import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useForm } from 'react-hook-form';
import { setPlayerData } from '../store/gameSlice';
import '../App.css';

function HomePage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: {
      playerName: '',
      playerAge: '',
      difficulty: 'normal'
    },
    mode: 'onBlur'
  });

  const onSubmit = (data) => {
    dispatch(setPlayerData(data));
    navigate('/game');
  };

  return (
    <div className="app">
      <h1>Онлайн-кросворд</h1>

      <div className="page-card start-card">
        <h2>Дані гравця</h2>

        <form className="player-form" onSubmit={handleSubmit(onSubmit)}>
          <label>
            Імʼя гравця
            <input
              type="text"
              placeholder="Наприклад, Юля"
              {...register('playerName', {
                required: 'Введіть імʼя гравця',
                minLength: {
                  value: 2,
                  message: 'Імʼя має містити мінімум 2 символи'
                },
                maxLength: {
                  value: 20,
                  message: 'Імʼя має містити не більше 20 символів'
                }
              })}
            />
          </label>
          {errors.playerName && (
            <p className="form-error">{errors.playerName.message}</p>
          )}

          <label>
            Вік
            <input
              type="number"
              placeholder="Наприклад, 20"
              {...register('playerAge', {
                required: 'Введіть вік',
                min: {
                  value: 6,
                  message: 'Мінімальний вік — 6 років'
                },
                max: {
                  value: 99,
                  message: 'Максимальний вік — 99 років'
                }
              })}
            />
          </label>
          {errors.playerAge && (
            <p className="form-error">{errors.playerAge.message}</p>
          )}

          <label>
            Рівень складності
            <select {...register('difficulty')}>
              <option value="easy">Легкий</option>
              <option value="normal">Середній</option>
              <option value="hard">Складний</option>
            </select>
          </label>

          <button className="form-submit" type="submit">
            Почати гру
          </button>
        </form>
      </div>

      <div className="menu">
        <Link to="/rules">Правила гри</Link>
        <Link to="/results">Результати</Link>
      </div>
    </div>
  );
}

export default HomePage;
