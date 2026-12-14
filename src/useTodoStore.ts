import { create } from "zustand";
import { persist } from "zustand/middleware";

// Hər bir tapşırığın strukturu
export interface Todo {
    id: number;
    text: string;
    completed: boolean;
}

// Store-un tipləri
interface TodoState {
    todos: Todo[];
    addTodo: (text: string) => void;
    toggleTodo: (id: number) => void;
    deleteTodo: (id: number) => void;
}

// create<TodoState>()(...) yazılışı TypeScript + persist üçün standart sintaksisdir
export const useTodoStore = create<TodoState>()(
  persist(
    (set) => ({
      todos: [],

      // Yeni tapşırıq əlavə etmək
      addTodo: (text: string) =>
        set((state: TodoState) => ({
          todos: [
            ...state.todos,
            { id: Date.now(), text, completed: false },
          ],
        })),

      // Tamamlandı / Tamamlanmadı işarələmək
      toggleTodo: (id: number) =>
        set((state: TodoState) => ({
          todos: state.todos.map((todo) =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
          ),
        })),

      // Tapşırığı silmək
      deleteTodo: (id: number) =>
        set((state: TodoState) => ({
          todos: state.todos.filter((todo) => todo.id !== id),
        })),
    }),
    {
      name: 'my-todos-storage', // localStorage-da bu adla yadda saxlanılacaq
    }
  )

);