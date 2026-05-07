# Todo List App With Javascript

## Overview

- This project is a basic Todo List application using HTML, CSS, and Javascript. The purpose of this project was to practice DOM manipulation, event handling, state management, and local Storage in Javascript while creating an interactive web application.

### The app allows users to:

- Add new todos
- Mark todos as complete
- delete todos
- checkoff todos
- validate user input
- Dynamically update the UI

## Add Todo Code

```
const newTodo = {
  id: Date.now().toString(),
  text: text,
  completed: false,
  createdAt: new Date().toISOString()
};
```

## Validation Code

###### validating if the users input is valid using conditional statements and if more than three characters. there is a showError function and eventually have a clearError function at the end.

```
function validateInput(text) {
  if (text === '') {
    showError('Todo cannot be empty');
    return false;
  }

  if (text.length < 3) {
    showError('Todo must be at least 3 characters');
    return false;
  }

  clearError();
  return true;
}
```

## DOM manipulation

This project heavily uses DOM manipulation to dynamically update the webpage without reloading.

- querySelector()
- createElement()
- getItem()
- setItem()
- appenChild()

## Event Hnadling

Events that were used submit, click, change, DOMContentLoaded. As well as preventDefault() to prevent page refresh.

## LocalStorage

```
localStorage.setItem("todos", JSON.stringify(todos));
```
