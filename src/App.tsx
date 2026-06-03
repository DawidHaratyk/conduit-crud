import { HashRouter as Router, Switch, Route } from "react-router-dom";

import ArticlePage from "./pages/ArticlePage";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import LogoutPage from "./pages/LogoutPage";
import ProfilePage from "./pages/ProfilePage";
import UnavailablePage from "./pages/UnavailablePage";

function App() {
  return (
    <Router>
      <Switch>
        <Route path="/editor" exact render={() => <UnavailablePage title="Editor" />} />
        <Route path="/editor/:slug" exact render={() => <UnavailablePage title="Editor" />} />
        <Route path="/login" exact component={LoginPage} />
        <Route path="/logout" exact component={LogoutPage} />
        <Route path="/profile/:username" exact component={ProfilePage} />
        <Route path="/profile/:username/favorites" exact component={ProfilePage} />
        <Route path="/register" exact component={LoginPage} />
        <Route path="/settings" exact render={() => <UnavailablePage title="Settings" />} />
        <Route path="/:slug" exact component={ArticlePage} />
        <Route path="/" component={HomePage} />
      </Switch>
    </Router>
  );
}

export default App;
