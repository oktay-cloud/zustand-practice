import { useState, useEffect } from "react";
import { useCounterStore } from "./useCounterStore";
import { useTodoStore } from "./useTodoStore";
import { useUserStore } from "./useUserStore";


function App() {
  const [text, setText] = useState('');

// 1. Counter Store (Selector üsulu ilə - yalnız lazım olanı çəkirik)
 const count = useCounterStore((state) => state.count); 
 const darkMode = useCounterStore((state) => state.darkMode);
 const increment = useCounterStore((state) => state.increment);
 const decrement = useCounterStore((state) => state.decrement);
 const toggleTheme = useCounterStore((state) => state.toggleTheme);

// 2. Todo Store (Persist ilə)
 const { todos, addTodo, toggleTodo, deleteTodo } = useTodoStore();

 // 3. User Store (Async API ilə)
 const { users, loading, error, fetchUsers, toggleSelectUser } = useUserStore();

 useEffect(() => {
  fetchUsers();
 }, [fetchUsers]);
  

 const handleAdd = (e: any) => {
  e.preventDefault();
  if (!text.trim()) return;
  addTodo(text);
  setText('');
 }

  return (
    <div
      style={{
        minHeight: '100vh',
        padding: '40px',
        backgroundColor: darkMode ? '#1e1e2e' : '#f4f4f9',
        color:  darkMode ?  '#ffffff' : '#111111',
        transition: '0.3s',
        fontFamily: 'sans-serif',
      }}
    >
       
      {/* Yuxarı Panel: Tema + Counter */} 
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
      <h1>Zustand Tam Praktika 🚀</h1>
       <div style={{ display: 'flex', gap: '10px', alignItems: 'center'  }}>
        <span>SayğacI <strong>{count}</strong></span>
        <button onClick={increment}>+1</button>
        <button onClick={decrement}>-1</button>
        <button onClick={toggleTheme}>{darkMode ? '🌞' : '🌙'}</button>
       </div>
      </div>

      <hr />

      {/* 2 Hissəli Bölmə: Sol tərəf Todo, Sağ tərəf Async API Users */}
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginTop: '20px' }}>

     {/* SOL: Todo + LocalStorage Persist */}
     <div>   
       <h2>1. Todo Siyahsı (Persist)</h2>
       <form onSubmit={handleAdd} style={{ display: 'flex', gap: '10px', margin: '20px 0' }}>
        <input 
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Yeni tapşırıq yaz..."
          style={{ padding: '10px', width: '300px', fontSize: '16px' }}
          />
          <button type="submit" style={{ padding: '10px 20px', cursor: 'pointer' }}>
            Əlavə et
          </button>
        </form>

          {/* Tapşırıqların siyahısı */}
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {todos.map((todo) => (
              <li
                key={todo.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '8px',
                  marginBottom: '6px',
                  backgroundColor: darkMode ? '#2b2b3d' : '#ffffff',
                  borderRadius: '5px',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                }}
                >
                  <span
                    onClick={() => toggleTodo(todo.id)}
                    style={{
                      textDecoration: todo.completed ? 'line-through' : 'none', cursor: 
                      'pointer',
                    }}
                    >
                      {todo.completed ? '✅ ' : '⬜ '} {todo.text}
                    </span>
                    <button
                      onClick={() => deleteTodo(todo.id)}style={{ color: 'red' }}> Sil</button>
                </li>
            ))}
          </ul>
        </div> 

        {/* SAĞ: Async API Sorğusu + Seçim */}
        <div>
          <h2>2. İstifadəçilər (Async API)</h2>
            {loading && <p>Yüklənir...</p>}
            {error && <p style={{ color: 'red' }}>Xəta: {error}</p>}
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {users.slice(0, 5).map((user) => (
                <li
                  key={user.id}
                  onClick={() => toggleSelectUser(user.id)}
                  style={{
                    padding: '8px',
                    marginBottom: '6px',
                    backgroundColor: user.selected
                    ? '#1677ff'
                    : darkMode
                    ? '#2b2b3d'
                    : '#ffffff',
                    color: user.selected ? '#ffffff' : 'inherit',
                    borderRadius: '5px',
                    cursor: 'pointer',
                    transition: '0.2s',
                  }}
                  >
                    {user.selected ? '⭐ ' : '👤 '}
                    <strong>{user.name}</strong> - <small>{user.email}</small>
                  </li>
              ))}
            </ul>
        </div>

    </div>
    </div>
  );
}

export default App
