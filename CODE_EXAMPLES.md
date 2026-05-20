# React Code Examples & Mini-Tutorials

## 🎓 Learning by Example

This document provides copyable, working examples that demonstrate core React concepts used in the Task Manager app.

---

## Example 1: useState Basics

### The Concept
`useState` lets you add state to functional components. State is data that changes over time.

### Simple Counter
```javascript
import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  // count = current value
  // setCount = function to update count
  // 0 = initial value

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
      <button onClick={() => setCount(count - 1)}>
        Decrement
      </button>
      <button onClick={() => setCount(0)}>
        Reset
      </button>
    </div>
  );
}

export default Counter;
```

### Form Input State
```javascript
import React, { useState } from 'react';

function Form() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  return (
    <div>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Name"
      />
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
      />
      <p>Hello {name}! Your email is {email}</p>
    </div>
  );
}

export default Form;
```

### Object State (Multiple values)
```javascript
import React, { useState } from 'react';

function UserProfile() {
  // Instead of multiple useState calls, group related data
  const [user, setUser] = useState({
    name: '',
    age: '',
    city: '',
  });

  const handleChange = (field, value) => {
    setUser({
      ...user,           // Keep old values
      [field]: value     // Override just one field
    });
  };

  return (
    <div>
      <input
        value={user.name}
        onChange={(e) => handleChange('name', e.target.value)}
        placeholder="Name"
      />
      <input
        value={user.age}
        onChange={(e) => handleChange('age', e.target.value)}
        placeholder="Age"
        type="number"
      />
      <input
        value={user.city}
        onChange={(e) => handleChange('city', e.target.value)}
        placeholder="City"
      />
      <pre>{JSON.stringify(user, null, 2)}</pre>
    </div>
  );
}

export default UserProfile;
```

---

## Example 2: useEffect Basics

### The Concept
`useEffect` runs side effects (like fetching data or updating the document).

### Dependency Arrays Explained
```javascript
import React, { useState, useEffect } from 'react';

function EffectExamples() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');

  // 1. Runs EVERY render (avoid this!)
  useEffect(() => {
    console.log('This runs every render - AVOID!');
  });

  // 2. Runs ONCE on mount (good for initialization)
  useEffect(() => {
    console.log('This runs once when component mounts');
    return () => {
      console.log('Cleanup: runs when component unmounts');
    };
  }, []);

  // 3. Runs when dependencies change
  useEffect(() => {
    console.log('Count changed to:', count);
  }, [count]);

  // 4. Multiple dependencies
  useEffect(() => {
    console.log('Count or name changed:', { count, name });
  }, [count, name]);

  return (
    <div>
      <p>Count: {count}</p>
      <p>Name: {name}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setName('Alice')}>Set Name</button>
    </div>
  );
}

export default EffectExamples;
```

### Fetching Data
```javascript
import React, { useState, useEffect } from 'react';

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Mark loading as true
    setLoading(true);

    // Fetch data
    fetch('https://api.example.com/users')
      .then(res => res.json())
      .then(data => {
        setUsers(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []); // Only run once on mount

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}

export default UserList;
```

### localStorage Example
```javascript
import React, { useState, useEffect } from 'react';

function NoteApp() {
  const [notes, setNotes] = useState([]);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('myNotes');
    if (saved) {
      try {
        setNotes(JSON.parse(saved));
      } catch (err) {
        console.error('Failed to load notes:', err);
      }
    }
  }, []); // Empty array = run once on mount

  // Save to localStorage whenever notes change
  useEffect(() => {
    localStorage.setItem('myNotes', JSON.stringify(notes));
  }, [notes]); // Run whenever notes changes

  const addNote = (text) => {
    setNotes([...notes, { id: Date.now(), text }]);
  };

  return (
    <div>
      <button onClick={() => addNote('New note')}>Add Note</button>
      <ul>
        {notes.map(note => (
          <li key={note.id}>{note.text}</li>
        ))}
      </ul>
    </div>
  );
}

export default NoteApp;
```

---

## Example 3: CRUD Operations in Detail

### Create (Add)
```javascript
function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');

  const handleAdd = () => {
    if (input.trim() === '') return; // Validation

    const newTodo = {
      id: Date.now(), // Simple unique ID
      text: input,
      completed: false,
    };

    setTodos([...todos, newTodo]); // Add to array
    setInput(''); // Clear input
  };

  return (
    <div>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="What needs to be done?"
      />
      <button onClick={handleAdd}>Add Todo</button>
    </div>
  );
}
```

### Read (Display)
```javascript
function TodoList({ todos }) {
  if (todos.length === 0) {
    return <p>No todos yet!</p>;
  }

  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id}>
          <span style={{
            textDecoration: todo.completed ? 'line-through' : 'none'
          }}>
            {todo.text}
          </span>
        </li>
      ))}
    </ul>
  );
}
```

### Update (Edit)
```javascript
function TodoApp() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React', completed: false },
    { id: 2, text: 'Build an app', completed: false },
  ]);

  // Toggle completion status
  const handleToggle = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id
        ? { ...todo, completed: !todo.completed }
        : todo
    ));
  };

  // Update text
  const handleUpdate = (id, newText) => {
    setTodos(todos.map(todo =>
      todo.id === id
        ? { ...todo, text: newText }
        : todo
    ));
  };

  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id}>
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => handleToggle(todo.id)}
          />
          <input
            value={todo.text}
            onChange={(e) => handleUpdate(todo.id, e.target.value)}
          />
        </li>
      ))}
    </ul>
  );
}
```

### Delete (Remove)
```javascript
function TodoApp() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React' },
    { id: 2, text: 'Build an app' },
  ]);

  const handleDelete = (id) => {
    // Filter out the todo with matching id
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id}>
          {todo.text}
          <button onClick={() => handleDelete(todo.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}
```

---

## Example 4: Form Validation

### Simple Email Validation
```javascript
import React, { useState } from 'react';

function SignupForm() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email) {
      setError('Email is required');
      return;
    }

    if (!validateEmail(email)) {
      setError('Invalid email format');
      return;
    }

    setError('');
    console.log('Form submitted:', email);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter email"
      />
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <button type="submit">Sign Up</button>
    </form>
  );
}

export default SignupForm;
```

### Multiple Field Validation
```javascript
import React, { useState } from 'react';

function RegistrationForm() {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    confirmPassword: '',
    age: '',
  });

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!formData.username) {
      newErrors.username = 'Username is required';
    } else if (formData.username.length < 3) {
      newErrors.username = 'Username must be at least 3 characters';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!formData.age) {
      newErrors.age = 'Age is required';
    } else if (parseInt(formData.age) < 18) {
      newErrors.age = 'You must be at least 18 years old';
    }

    return newErrors;
  };

  const handleChange = (field, value) => {
    setFormData({
      ...formData,
      [field]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = validateForm();
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      console.log('Form is valid! Submit:', formData);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Username:</label>
        <input
          value={formData.username}
          onChange={(e) => handleChange('username', e.target.value)}
        />
        {errors.username && <p style={{ color: 'red' }}>{errors.username}</p>}
      </div>

      <div>
        <label>Password:</label>
        <input
          type="password"
          value={formData.password}
          onChange={(e) => handleChange('password', e.target.value)}
        />
        {errors.password && <p style={{ color: 'red' }}>{errors.password}</p>}
      </div>

      <div>
        <label>Confirm Password:</label>
        <input
          type="password"
          value={formData.confirmPassword}
          onChange={(e) => handleChange('confirmPassword', e.target.value)}
        />
        {errors.confirmPassword && (
          <p style={{ color: 'red' }}>{errors.confirmPassword}</p>
        )}
      </div>

      <div>
        <label>Age:</label>
        <input
          type="number"
          value={formData.age}
          onChange={(e) => handleChange('age', e.target.value)}
        />
        {errors.age && <p style={{ color: 'red' }}>{errors.age}</p>}
      </div>

      <button type="submit">Register</button>
    </form>
  );
}

export default RegistrationForm;
```

---

## Example 5: Conditional Rendering

### If-Else Style
```javascript
import React, { useState } from 'react';

function Message({ isLoggedIn }) {
  if (isLoggedIn) {
    return <h1>Welcome back!</h1>;
  } else {
    return <h1>Please log in</h1>;
  }
}
```

### Ternary Operator (Most Common)
```javascript
function Message({ isLoggedIn }) {
  return (
    <h1>
      {isLoggedIn ? 'Welcome back!' : 'Please log in'}
    </h1>
  );
}
```

### Logical && (When hiding is OK)
```javascript
function UserWelcome({ user }) {
  return (
    <div>
      {user && <h1>Welcome, {user.name}!</h1>}
    </div>
  );
}
```

### Switch Statement (Multiple conditions)
```javascript
function StatusBadge({ status }) {
  switch (status) {
    case 'active':
      return <span style={{ color: 'green' }}>Active</span>;
    case 'pending':
      return <span style={{ color: 'orange' }}>Pending</span>;
    case 'completed':
      return <span style={{ color: 'blue' }}>Completed</span>;
    default:
      return <span>Unknown</span>;
  }
}
```

### Complex Conditional Rendering
```javascript
import React, { useState, useEffect } from 'react';

function DataDisplay() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('/api/data')
      .then(res => res.json())
      .then(d => {
        setData(d);
        setLoading(false);
      })
      .catch(e => {
        setError(e.message);
        setLoading(false);
      });
  }, []);

  // Show loading state
  if (loading) {
    return <div>Loading...</div>;
  }

  // Show error state
  if (error) {
    return <div>Error: {error}</div>;
  }

  // Show empty state
  if (!data || data.length === 0) {
    return <div>No data available</div>;
  }

  // Show data
  return (
    <ul>
      {data.map(item => (
        <li key={item.id}>{item.name}</li>
      ))}
    </ul>
  );
}

export default DataDisplay;
```

---

## Example 6: Lists and Keys

### Rendering Lists
```javascript
function FruitList() {
  const fruits = ['Apple', 'Banana', 'Orange', 'Mango'];

  return (
    <ul>
      {fruits.map((fruit, index) => (
        <li key={index}>{fruit}</li>
      ))}
    </ul>
  );
}
```

### Lists with Objects (BETTER with unique IDs)
```javascript
function UserList() {
  const users = [
    { id: 1, name: 'Alice', email: 'alice@example.com' },
    { id: 2, name: 'Bob', email: 'bob@example.com' },
    { id: 3, name: 'Charlie', email: 'charlie@example.com' },
  ];

  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>
          <h3>{user.name}</h3>
          <p>{user.email}</p>
        </li>
      ))}
    </ul>
  );
}
```

### Key Importance Example
```javascript
// ❌ BAD - Index as key (causes issues with reordering)
{items.map((item, index) => (
  <div key={index}>{item.name}</div>
))}

// ✅ GOOD - Unique ID as key
{items.map(item => (
  <div key={item.id}>{item.name}</div>
))}
```

---

## Example 7: Component Communication

### Parent to Child (Props)
```javascript
function Parent() {
  return (
    <div>
      <Child name="Alice" age={25} />
      <Child name="Bob" age={30} />
    </div>
  );
}

function Child({ name, age }) {
  return <p>{name} is {age} years old</p>;
}
```

### Child to Parent (Callbacks)
```javascript
function Parent() {
  const [clicked, setClicked] = useState(false);

  const handleClick = () => {
    setClicked(true);
  };

  return (
    <div>
      <Child onButtonClick={handleClick} />
      {clicked && <p>Button was clicked!</p>}
    </div>
  );
}

function Child({ onButtonClick }) {
  return (
    <button onClick={onButtonClick}>
      Click me
    </button>
  );
}
```

### Lifting State Up
```javascript
function App() {
  const [sharedValue, setSharedValue] = useState('');

  return (
    <div>
      <InputComponent value={sharedValue} onChange={setSharedValue} />
      <DisplayComponent value={sharedValue} />
    </div>
  );
}

function InputComponent({ value, onChange }) {
  return (
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Type something..."
    />
  );
}

function DisplayComponent({ value }) {
  return <p>You typed: {value}</p>;
}
```

---

## Example 8: Real-World Task Manager (Mini Version)

This is a simplified version of the full Task Manager to show the complete flow:

```javascript
import React, { useState, useEffect } from 'react';

function MiniTaskManager() {
  // 1. STATE
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');
  const [errors, setErrors] = useState({});

  // 2. EFFECTS
  useEffect(() => {
    const saved = localStorage.getItem('miniTasks');
    if (saved) setTasks(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('miniTasks', JSON.stringify(tasks));
  }, [tasks]);

  // 3. VALIDATION
  const validateInput = () => {
    if (!input.trim()) {
      setErrors({ input: 'Task cannot be empty' });
      return false;
    }
    setErrors({});
    return true;
  };

  // 4. CRUD FUNCTIONS
  const handleAdd = (e) => {
    e.preventDefault();
    if (!validateInput()) return;

    const newTask = {
      id: Date.now(),
      text: input,
      completed: false,
    };
    setTasks([...tasks, newTask]);
    setInput('');
  };

  const handleToggle = (id) => {
    setTasks(tasks.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    ));
  };

  const handleDelete = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  // 5. RENDERING
  return (
    <div style={{ maxWidth: '500px', margin: '0 auto', padding: '20px' }}>
      <h1>📝 Mini Task Manager</h1>

      <form onSubmit={handleAdd} style={{ marginBottom: '20px' }}>
        <div>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Add a new task..."
            style={{
              width: '100%',
              padding: '10px',
              marginBottom: errors.input ? '5px' : '0',
            }}
          />
          {errors.input && (
            <p style={{ color: 'red', margin: '5px 0' }}>{errors.input}</p>
          )}
        </div>
        <button type="submit" style={{ width: '100%', padding: '10px' }}>
          Add Task
        </button>
      </form>

      {tasks.length === 0 ? (
        <p>No tasks yet. Add one to get started!</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {tasks.map(task => (
            <li
              key={task.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '10px',
                borderBottom: '1px solid #eee',
              }}
            >
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => handleToggle(task.id)}
              />
              <span
                style={{
                  flex: 1,
                  marginLeft: '10px',
                  textDecoration: task.completed ? 'line-through' : 'none',
                  color: task.completed ? '#999' : '#000',
                }}
              >
                {task.text}
              </span>
              <button
                onClick={() => handleDelete(task.id)}
                style={{ color: 'red', cursor: 'pointer' }}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}

      <p style={{ marginTop: '20px', color: '#666' }}>
        {tasks.filter(t => !t.completed).length} of {tasks.length} tasks remaining
      </p>
    </div>
  );
}

export default MiniTaskManager;
```

---

## 🎯 Practice Exercises

### Exercise 1: Shopping Cart
Build a component where users can:
- Add items with quantity
- Increase/decrease quantity
- Remove items
- Show total price
- Persist to localStorage

### Exercise 2: Todo Filters
Extend a todo app with:
- All / Active / Completed filter tabs
- Sort by priority
- Search by text
- Filter by category

### Exercise 3: User Feedback Form
Create a form that:
- Validates email, name, message
- Shows field-by-field errors
- Prevents submission if invalid
- Shows success message after submit
- Clears form on success

### Exercise 4: Product Listing
Build a component to:
- Display products from an array
- Filter by category
- Filter by price range
- Sort by price / name
- Add to favorites (use localStorage)

---

## 💡 Key Patterns to Remember

1. **Never mutate state directly**
   ```javascript
   // ❌ Wrong
   state.name = 'New Name';
   setState(state);

   // ✅ Right
   setState({ ...state, name: 'New Name' });
   ```

2. **Use dependency arrays correctly**
   ```javascript
   // Runs once on mount
   useEffect(() => { /* ... */ }, []);

   // Runs when dependencies change
   useEffect(() => { /* ... */ }, [dependency]);
   ```

3. **Filter then map**
   ```javascript
   array
     .filter(item => item.isActive)
     .map(item => <Item key={item.id} item={item} />)
   ```

4. **Use unique keys in lists**
   ```javascript
   array.map(item => <div key={item.id}>{item.name}</div>)
   ```

5. **Validate before submitting**
   ```javascript
   const handleSubmit = (e) => {
     e.preventDefault();
     if (!validate()) return;
     // Submit...
   };
   ```

---

**Now you're ready to build React apps! 🚀**
