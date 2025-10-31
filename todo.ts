// Interface for a to-do item
interface TodoItem {
  id: number;
  task: string;
  completed: boolean;
}

// Array to store to-do items
let todoList: TodoItem[] = [];
let nextId: number = 1;

// Function to add a to-do item
function addTodo(task: string): void {
  if (task.trim() === "") {
    console.log("Error: Task cannot be empty.");
    return;
  }
  
  const newTodo: TodoItem = {
    id: nextId++,
    task: task.trim(),
    completed: false
  };
  
  todoList.push(newTodo);
  console.log(`Added: "${newTodo.task}" (ID: ${newTodo.id})`);
}

// Function to remove a to-do item
function removeTodo(id: number): void {
  const index = todoList.findIndex(todo => todo.id === id);
  
  if (index === -1) {
    console.log(`Error: Todo item with ID ${id} not found.`);
    return;
  }
  
  const removed = todoList.splice(index, 1)[0];
  console.log(`Removed: "${removed.task}" (ID: ${removed.id})`);
}

// Function to display all to-do items
function displayTodos(): void {
  if (todoList.length === 0) {
    console.log("No todo items found.");
    return;
  }
  
  console.log("\n--- Todo List ---");
  todoList.forEach(todo => {
    const status = todo.completed ? "[✓]" : "[ ]";
    console.log(`${status} ${todo.id}. ${todo.task}`);
  });
  console.log("--- End of List ---\n");
}

// Export functions for use in other files (if needed)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    addTodo,
    removeTodo,
    displayTodos,
    todoList
  };
}
