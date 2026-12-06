import React, { useState } from "react";
import styles from "../styles/login-page.module.scss";
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { register } from '@/features/auth/authSlice';

const RegisterPage = () => {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [userName, setUserName] = useState<string>("");
  const dispatch = useAppDispatch();
  const { error } = useAppSelector((state) => state.auth);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email.includes("@") || password.length < 8 || userName.trim().length === 0) {
      alert("Check your email and password")
      return;
    }

    try {
      await dispatch(register({ name: userName.trim(), email, password })).unwrap();
    } catch {
//no catch
    }
  };

  return (
      <div className={styles.login__container}>
        <p className={styles.login__explaining__text}>
          Або реєстрація за допомогою ел. пошти та паролю
        </p>
        <form id="register-form" onSubmit={handleSubmit} className={styles.form}>
          <p className={styles.form__text}>Ім'я:</p>
          <input
            type="text"
            required
            value={userName}
            placeholder="name"
            className={styles.login__input}
            onChange={(e) => setUserName(e.target.value)}
          />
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
            minLength={8}
            className={styles.login__input}
            value={password}
            placeholder="••••••••"
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && <p className={styles.login__error}>{error}</p>}
        </form>
      </div>
  );
};

export default RegisterPage;
