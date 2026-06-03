import { FormEvent, useMemo, useState } from "react";
import { Link, Redirect, useHistory, useLocation } from "react-router-dom";

import ErrorMessage from "../components/ErrorMessage";
import Header from "../components/Header";
import { useAuth } from "../context/AuthContext";
import { useLogin } from "../mutations/useLogin";
import { getApiErrorMessage } from "../api/client";

export default function LoginPage() {
  const { isAuthenticated } = useAuth();
  const history = useHistory();
  const location = useLocation<{ from?: { pathname: string } }>();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { error, isPending, mutateAsync } = useLogin();

  const redirectPath = useMemo(() => location.state?.from?.pathname || "/", [location.state]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await mutateAsync({ email, password });
    history.push(redirectPath);
  }

  if (isAuthenticated) {
    return <Redirect to={redirectPath} />;
  }

  return (
    <>
      <Header />
      <div className="auth-page">
        <div className="container page">
          <div className="row">
            <div className="col-md-6 offset-md-3 col-xs-12">
              <h1 className="text-xs-center">Sign in</h1>
              <p className="text-xs-center">
                <Link to="/register">Need an account?</Link>
              </p>

              {error ? <ErrorMessage message={getApiErrorMessage(error)} /> : null}

              <form onSubmit={handleSubmit}>
                <fieldset className="form-group">
                  <input
                    className="form-control form-control-lg"
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={event => setEmail(event.target.value)}
                    disabled={isPending}
                  />
                </fieldset>
                <fieldset className="form-group">
                  <input
                    className="form-control form-control-lg"
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={event => setPassword(event.target.value)}
                    disabled={isPending}
                  />
                </fieldset>
                <button className="btn btn-lg btn-primary pull-xs-right" type="submit" disabled={isLoading}>
                  Sign in
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <footer>
        <div className="container">
          <a href="/#" className="logo-font">
            conduit
          </a>
          <span className="attribution">
            An interactive learning project from <a href="https://thinkster.io">Thinkster</a>. Code &amp; design
            licensed under MIT.
          </span>
        </div>
      </footer>
    </>
  );
}
