import { useAppSelector } from '@/app/hooks';
import { useLocation, useNavigate } from 'react-router-dom';
import { PATHS } from '@/routes/paths';
import styles from '../styles/login-page.module.scss';
import LoginPage from './LoginPage';
import RegisterPage from './RegisterPage';

export default function AuthPage() {
  const navigate = useNavigate();
  const loading = useAppSelector((state) => state.auth.status === 'loading');
  const registering = useLocation().pathname.replace(/\/$/, '').toLowerCase() === PATHS.register;

  return (
    <main className={`page__transition ${styles.container}`}>
      <div className={styles.title__wrapper}>
        <h1 className={styles.login__title}>InvestIQ</h1>
        <p className={styles.login__subtitle}>Smart Finance</p>
      </div>
      <div className={styles.formStage}>
        <section className={styles.loginPanel} inert={registering} aria-label="Вхід">
          <LoginPage />
        </section>
        <section className={styles.registerPanel} inert={!registering} aria-label="Реєстрація">
          <RegisterPage />
        </section>
        <div className={styles.actions} data-registering={registering}>
          <button type="submit" form="login-form" className={styles.login__btn}
            inert={registering} disabled={loading || registering}>
            {loading && !registering ? 'Вхід...' : 'Увійти'}
          </button>
          <button type={registering ? 'submit' : 'button'} form="register-form"
            className={registering ? styles.login__btn : styles.reg__btn}
            disabled={loading}
            onClick={(event) => {
              if (!registering) {
                event.preventDefault();
                navigate(PATHS.register);
              }
            }}>
            {loading && registering ? 'Реєстрація...' : 'Реєстрація'}
          </button>
          <button type="button" className={styles.reg__btn}
            inert={!registering} disabled={loading || !registering}
            onClick={() => navigate(PATHS.login, { replace: true })}>
            Скасувати
          </button>
        </div>
      </div>
    </main>
  );
}
