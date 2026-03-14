import React from "react";
import { Provider } from "react-redux";
import store from "./redux/store";
import User from "./components/user";
import UserForm from "./components/userForm";
import "./App.css";

function App() {
  return (
    <Provider store={store}>
      <div className="app">
        <header className="app-header">
          <h1>User Profile Management</h1>
          <p>View and edit your profile information</p>
        </header>

        <main className="app-main">
          <User />

          <UserForm />
        </main>

        <footer className="app-footer">
          <p>Built with React and Redux</p>
        </footer>
      </div>
    </Provider>
  );
}

export default App;
