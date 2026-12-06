import React, { useState } from "react";
import styles from "../styles/login-page.module.scss";
import googleImg from "../assets/loginimg/google.svg";
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { login } from '@/features/auth/authSlice';

const LoginPage = () => {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const dispatch = useAppDispatch();
  const { error } = useAppSelector((state) => state.auth);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      await dispatch(login({ email, password })).unwrap();

    } catch {
  //state
    }
  };

  return (
      <div className={styles.login__container}>
        <p className={styles.login__explaining__text}>
          Ви можете авторизуватися за допомогою акаунта Google
        </p>
        <button type="button" className={styles.login__google__btn} onClick={() => alert("Oops")}>
          <img src={googleImg} alt="Google" /> Google
        </button>

        <p className={styles.login__explaining__text}>
          Або увійти за допомогою ел. пошти та паролю після реєстрації
        </p>

        <form id="login-form" onSubmit={handleSubmit} className={styles.form}>
          <p className={styles.form__text}>Електронна пошта:</p>
          <input
            type="email"
            required
            value={email}
            placeholder="your@email.com"
            className={styles.login__input}
            onChange={(e) => setEmail(e.target.value)}
          />

          <p className={styles.form__text}>Пароль:</p>
          <input
            type="password"
            required
            value={password}
            placeholder="••••••••"
            className={styles.login__input}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && <p className={styles.login__error}>{error}</p>}
        </form>
      </div>
  );
};

export default LoginPage;
