# Todo List Application

## Description

This is a simple Todo List application built with TypeScript. It allows users to add, remove, and display todo items. The application demonstrates core TypeScript concepts including interfaces, type annotations, and function definitions.

## Features

- Add new todo items
- Remove todo items by ID
- Display all todo items
- Type-safe implementation using TypeScript interfaces

## Prerequisites

- Node.js and npm installed on your system
- TypeScript compiler (tsc) installed globally or as a project dependency

## Installation

1. Clone or download this repository
2. Install TypeScript (if not already installed):
   ```bash
   npm install -g typescript
   ```

## Running the Application

### Option 1: Console Mode (Node.js)

1. Compile the TypeScript file to JavaScript:
   ```bash
   tsc todo.ts
   ```

2. Run the compiled JavaScript file in Node.js:
   ```bash
   node dist/todo.js
   ```

3. You can also use the functions in the Node.js console:
   ```javascript
   const { addTodo, removeTodo, displayTodos } = require('./dist/todo.js');
   
   addTodo("Complete homework");
   addTodo("Buy groceries");
   displayTodos();
   removeTodo(1);
   displayTodos();
   ```

### Option 2: Browser Mode

1. Compile the TypeScript file:
   ```bash
   tsc
   ```

2. Open `index.html` in your web browser

3. Use the web interface to add, remove, and display todo items

## Project Structure

```
ts-todo-list/
├── todo.ts          # TypeScript source file
├── tsconfig.json    # TypeScript configuration
├── index.html       # HTML page for browser testing
├── dist/            # Compiled JavaScript files (generated)
│   └── todo.js
└── README.md        # This file
```

## Screenshots

### Main Application Page

![alt text](image.png)
The home page of the application
![alt text](image-1.png)
Writing a task to create a task.
![alt text](image-2.png)
Task successfully added
![alt text](image-3.png)
Removed task to by using the remove button.



## Code Overview

The application consists of:

- **TodoItem Interface**: Defines the structure of a todo item with `id`, `task`, and `completed` properties
- **addTodo()**: Function to add a new todo item to the list
- **removeTodo()**: Function to remove a todo item by its ID
- **displayTodos()**: Function to display all todo items in the console

## Testing

To test the application:

1. Open the browser console (F12) or Node.js console
2. Add some tasks using `addTodo("Your task here")`
3. Display tasks using `displayTodos()`
4. Remove tasks using `removeTodo(id)`

## License

This project is open source and available for educational purposes.

