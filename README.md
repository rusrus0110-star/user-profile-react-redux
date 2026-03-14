User Profile Manager

Simple React application for viewing and updating a user profile using Redux for state management.

Features

Display current user name and status

Edit user information through a form

Validate user input (name must contain at least 2 characters)

Update global state using Redux

Dynamic status styling

Modular CSS styling

Technologies

React

Redux

React-Redux

CSS Modules

How it works

The current user data (name, status) is stored in the Redux store.

The User component reads the data from the store and displays the profile.

The UserForm component allows editing the data.

After submitting the form, a Redux action updates the store.

The UI automatically re-renders with the updated data.
