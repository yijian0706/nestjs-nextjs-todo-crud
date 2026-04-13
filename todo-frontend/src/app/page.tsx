"use client";
import { useState } from "react";
import { gql } from "@apollo/client";
import { useQuery, useMutation, ApolloProvider } from "@apollo/client/react";
import { client } from "./lib/apollo-client";

// --- GraphQL Operations ---

const GET_TODOS = gql`
  query GetTodos {
    todos {
      id
      title
      completed
    }
  }
`;

const ADD_TODO = gql`
  mutation CreateTodo($title: String!) {
    createTodo(input: { title: $title }) {
      id
      title
      completed
    }
  }
`;

const UPDATE_TODO = gql`
  mutation UpdateTodo($id: Int!, $completed: Boolean!) {
    updateTodo(input: { id: $id, completed: $completed }) {
      id
      completed
    }
  }
`;

const DELETE_TODO = gql`
  mutation RemoveTodo($id: Int!) {
    removeTodo(id: $id) {
      id
    }
  }
`;

// --- Type Interfaces ---

interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

interface GetTodosData {
  todos: Todo[];
}

interface CreateTodoData {
  createTodo: Todo;
}

// --- Main Component ---

function TodoApp() {
  // Use generics <GetTodosData> so TS knows data.todos exists
  const { data, loading } = useQuery<GetTodosData>(GET_TODOS);
  
  // Use generic <CreateTodoData> so TS knows createTodo exists in update function
  const [addTodo] = useMutation<CreateTodoData>(ADD_TODO);
  const [updateTodo] = useMutation(UPDATE_TODO);
  const [removeTodo] = useMutation(DELETE_TODO);
  
  const [title, setTitle] = useState("");

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    await addTodo({
      variables: { title },
      // This 'update' function modifies the cache directly to avoid page flickering
      update(cache, { data: mutationResult }) {
        if (!mutationResult?.createTodo) return;

        const existing = cache.readQuery<GetTodosData>({ query: GET_TODOS });
        if (existing) {
          cache.writeQuery({
            query: GET_TODOS,
            data: {
              todos: [...existing.todos, mutationResult.createTodo],
            },
          });
        }
      },
    });
    setTitle("");
  };

  const handleToggle = async (id: number, completed: boolean) => {
    // Apollo matches the ID automatically in the cache for simple updates
    await updateTodo({ 
      variables: { id, completed: !completed } 
    });
  };

  const handleDelete = async (id: number) => {
    await removeTodo({
      variables: { id },
      update(cache) {
        const existing = cache.readQuery<GetTodosData>({ query: GET_TODOS });
        if (existing) {
          cache.writeQuery({
            query: GET_TODOS,
            data: {
              todos: existing.todos.filter((t) => t.id !== id),
            },
          });
        }
      },
    });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen text-gray-500 font-medium">
        Loading tasks...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-md mx-auto bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-8 text-center">My Tasks</h1>

        <form onSubmit={handleAdd} className="flex gap-2 mb-8">
          <input
            type="text"
            className="flex-1 border border-gray-300 rounded-xl px-4 py-2 text-black focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
            placeholder="Add a new task..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button
            type="submit"
            className="bg-blue-600 text-white px-5 py-2 rounded-xl font-semibold hover:bg-blue-700 transition active:scale-95"
          >
            Add
          </button>
        </form>

        <ul className="space-y-4">
          {data?.todos.map((todo) => (
            <li
              key={todo.id}
              className="flex items-center justify-between p-4 bg-white border border-gray-100 rounded-xl hover:shadow-sm transition group"
            >
              <div className="flex items-center gap-4">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => handleToggle(todo.id, todo.completed)}
                  className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                />
                <span
                  className={`text-lg transition ${
                    todo.completed ? "line-through text-gray-400" : "text-gray-700 font-medium"
                  }`}
                >
                  {todo.title}
                </span>
              </div>
              <button
                onClick={() => handleDelete(todo.id)}
                className="text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </button>
            </li>
          ))}
          {(data?.todos.length ?? 0) === 0 && !loading && (
            <p className="text-center text-gray-400 py-4">No tasks yet!</p>
          )}
        </ul>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <ApolloProvider client={client}>
      <TodoApp />
    </ApolloProvider>
  );
}