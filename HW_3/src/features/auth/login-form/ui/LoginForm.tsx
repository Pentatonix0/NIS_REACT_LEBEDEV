import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useLoginMutation } from '@/entities/user';
import { setCredentials } from '@/entities/user/model/authSlice';
import { useLoginForm } from '@/features/auth/login-form/model/useLoginForm';
import { getApiErrorCode } from '@/shared/lib/error';
import { useAppDispatch } from '@/shared/hooks/useAppDispatch';
import { Alert } from '@/shared/ui/alert';
import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { Spinner } from '@/shared/ui/spinner';
import './login-form.css';

export const LoginForm = (): JSX.Element => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [serverError, setServerError] = useState<string | null>(null);

  const { values, errors, submitted, isValid, updateField, markSubmitted } = useLoginForm();
  const [login, { isLoading }] = useLoginMutation();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    markSubmitted();
    setServerError(null);

    if (!isValid) {
      return;
    }

    try {
      const response = await login(values).unwrap();
      dispatch(setCredentials(response));
      navigate('/', { replace: true });
    } catch (error) {
      setServerError(getApiErrorCode(error));
    }
  };

  const usernameError = submitted && errors.username ? t(`auth.${errors.username}`) : undefined;
  const passwordError = submitted && errors.password ? t(`auth.${errors.password}`) : undefined;

  return (
    <form className="login-form" onSubmit={handleSubmit} noValidate>
      <Input
        label={t('auth.username')}
        value={values.username}
        onChange={(event) => updateField('username', event.target.value)}
        autoComplete="username"
        error={usernameError}
      />

      <Input
        type="password"
        label={t('auth.password')}
        value={values.password}
        onChange={(event) => updateField('password', event.target.value)}
        autoComplete="current-password"
        error={passwordError}
      />

      <p className="login-form__hint">{t('auth.helper')}</p>

      {serverError ? <Alert type="error">{t(`errors.${serverError}`)}</Alert> : null}

      <Button type="submit" fullWidth disabled={isLoading}>
        {isLoading ? <Spinner size="sm" /> : t('auth.submit')}
      </Button>

      <Link className="login-form__register-link" to="/register">
        {t('nav.register')}
      </Link>
    </form>
  );
};
