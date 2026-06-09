export const knowledgeBase = [
  {
    keywords: ["react", "what is", "definition"],
    question: "What is React?",
    answer: "React is a JavaScript library for building user interfaces, particularly web applications with rich, interactive UIs. It was developed by Facebook and allows developers to create reusable UI components and manage application state efficiently."
  },
  {
    keywords: ["component", "functional", "create"],
    question: "How to create a stateless functional component in React?",
    answer: "To create a stateless functional component in React:\n\n```javascript\nfunction MyComponent(props) {\n  return <div>Hello {props.name}</div>;\n}\n\n// Or using arrow function\nconst MyComponent = (props) => {\n  return <div>Hello {props.name}</div>;\n};\n```\n\nKey points:\n- It's just a JavaScript function that returns JSX\n- It receives props as parameters\n- No state or lifecycle methods\n- Simple and easy to test"
  },
  {
    keywords: ["state", "update", "setstate", "usestate"],
    question: "How to update state in a React component?",
    answer: "In React, you should never update state directly. Use the appropriate state update method:\n\n**Functional Components (useState):**\n```javascript\nconst [count, setCount] = useState(0);\n\n// Update with new value\nsetCount(count + 1);\n\n// Update with function (recommended)\nsetCount(prevCount => prevCount + 1);\n```\n\n**Class Components:**\n```javascript\nthis.setState({ count: this.state.count + 1 });\n\n// Or with function\nthis.setState(prevState => ({ count: prevState.count + 1 }));\n```\n\nImportant: State updates are asynchronous and may be batched for performance."
  },
  {
    keywords: ["props", "pass", "parent", "child"],
    question: "How to pass props from parent to child component?",
    answer: "To pass props from parent to child in React:\n\n**Parent Component:**\n```javascript\nfunction Parent() {\n  const userData = { name: 'John', age: 25 };\n  return <Child user={userData} message=\"Hello!\" />;\n}\n```\n\n**Child Component:**\n```javascript\nfunction Child(props) {\n  return (\n    <div>\n      <p>{props.message}</p>\n      <p>Name: {props.user.name}</p>\n      <p>Age: {props.user.age}</p>\n    </div>\n  );\n}\n\n// Or using destructuring\nfunction Child({ user, message }) {\n  return (\n    <div>\n      <p>{message}</p>\n      <p>Name: {user.name}</p>\n      <p>Age: {user.age}</p>\n    </div>\n  );\n}\n```\n\nProps are read-only and flow downward from parent to child."
  },
  {
    keywords: ["hooks", "useeffect", "usestate", "what are"],
    question: "What are React hooks?",
    answer: "React Hooks are functions that let you use state and other React features in functional components. They were introduced in React 16.8.\n\n**Common Hooks:**\n\n1. **useState** - Manages state in functional components\n2. **useEffect** - Handles side effects (API calls, subscriptions)\n3. **useContext** - Accesses React context without nesting\n4. **useReducer** - Alternative to useState for complex state logic\n5. **useCallback** - Memoizes functions to prevent re-renders\n6. **useMemo** - Memoizes expensive calculations\n7. **useRef** - Accesses DOM elements or persists values\n\n**Benefits:**\n- No need for class components\n- Reusable stateful logic\n- Cleaner code organization\n- Better composition patterns"
  },
  {
    keywords: ["lifecycle", "useeffect", "componentdidmount"],
    question: "What is the useEffect hook and how does it differ from componentDidMount?",
    answer: "**useEffect Hook:**\n```javascript\nuseEffect(() => {\n  // Side effect logic (API calls, subscriptions)\n  console.log('Component mounted or updated');\n  \n  return () => {\n    // Cleanup function\n    console.log('Component will unmount');\n  };\n}, [dependencies]); // Dependency array\n```\n\n**Key Differences from componentDidMount:**\n\n1. **Runs after every render** by default, not just mount\n2. **Can be controlled** with dependency array:\n   - `[]` - Runs only once (like componentDidMount)\n   - `[prop]` - Runs when prop changes\n   - No array - Runs after every render\n\n3. **Includes cleanup** in return function\n4. **Combines multiple lifecycle methods**:\n   - componentDidMount + componentDidUpdate + componentWillUnmount\n\n**Examples:**\n```javascript\n// Only on mount\nuseEffect(() => {\n  fetchData();\n}, []);\n\n// On mount and when userId changes\nuseEffect(() => {\n  fetchUser(userId);\n}, [userId]);\n```"
  },
  {
    keywords: ["redux", "state", "management", "what is"],
    question: "What is Redux and how does it fit into a React app?",
    answer: "**Redux** is a predictable state management library for JavaScript applications, commonly used with React.\n\n**Core Concepts:**\n1. **Store** - Single source of truth for application state\n2. **Actions** - Plain objects describing what happened\n3. **Reducers** - Pure functions that update state based on actions\n4. **Dispatch** - Function to send actions to the store\n\n**How it fits with React:**\n```javascript\n// Store setup\nimport { createStore } from 'redux';\nimport { Provider } from 'react-redux';\n\n// Wrap app with Provider\n<Provider store={store}>\n  <App />\n</Provider>\n\n// Connect components\nimport { useSelector, useDispatch } from 'react-redux';\n\nfunction MyComponent() {\n  const data = useSelector(state => state.data);\n  const dispatch = useDispatch();\n  \n  const handleClick = () => {\n    dispatch({ type: 'UPDATE_DATA', payload: newData });\n  };\n}\n```\n\n**Benefits:**\n- Predictable state updates\n- Easy debugging with Redux DevTools\n- Time-travel debugging\n- Centralized state management\n- Better testability"
  },
  {
    keywords: ["usecontext", "context", "api"],
    question: "How to use React Context API for state management?",
    answer: "**React Context API** allows you to share data between components without prop drilling.\n\n**1. Create Context:**\n```javascript\nimport { createContext } from 'react';\n\nconst UserContext = createContext();\n```\n\n**2. Create Provider:**\n```javascript\nfunction UserProvider({ children }) {\n  const [user, setUser] = useState(null);\n  \n  const value = { user, setUser };\n  \n  return (\n    <UserContext.Provider value={value}>\n      {children}\n    </UserContext.Provider>\n  );\n}\n```\n\n**3. Use Context in Components:**\n```javascript\nimport { useContext } from 'react';\n\nfunction UserProfile() {\n  const { user, setUser } = useContext(UserContext);\n  \n  return <div>Welcome, {user.name}!</div>;\n}\n```\n\n**4. Wrap App:**\n```javascript\nfunction App() {\n  return (\n    <UserProvider>\n      <UserProfile />\n    </UserProvider>\n  );\n}\n```\n\n**Use Cases:**\n- Theme management (dark/light mode)\n- User authentication\n- Language preferences\n- Global settings"
  },
  {
    keywords: ["error", "boundary", "handling"],
    question: "What is the error boundary concept in React?",
    answer: "**Error Boundaries** are React components that catch JavaScript errors in their child component tree, log errors, and display a fallback UI.\n\n**Creating an Error Boundary:**\n```javascript\nclass ErrorBoundary extends React.Component {\n  constructor(props) {\n    super(props);\n    this.state = { hasError: false };\n  }\n\n  static getDerivedStateFromError(error) {\n    return { hasError: true };\n  }\n\n  componentDidCatch(error, errorInfo) {\n    console.error('Error caught by boundary:', error, errorInfo);\n  }\n\n  render() {\n    if (this.state.hasError) {\n      return <h1>Something went wrong.</h1>;\n    }\n\n    return this.props.children;\n  }\n}\n```\n\n**Using Error Boundary:**\n```javascript\nfunction App() {\n  return (\n    <ErrorBoundary>\n      <MyComponent />\n    </ErrorBoundary>\n  );\n}\n```\n\n**Important Notes:**\n- Only works for class components\n- Catches errors during rendering, lifecycle methods, and constructors\n- Doesn't catch errors in event handlers, async code, or server-side rendering\n- Can be nested to catch errors at different levels"
  },
  {
    keywords: ["controlled", "component", "form"],
    question: "What is a controlled component in React?",
    answer: "**Controlled Components** are form elements whose values are controlled by React state.\n\n**Example - Controlled Input:**\n```javascript\nfunction ControlledForm() {\n  const [inputValue, setInputValue] = useState('');\n  const [textareaValue, setTextareaValue] = useState('');\n  const [selectValue, setSelectValue] = useState('apple');\n\n  const handleSubmit = (e) => {\n    e.preventDefault();\n    console.log('Form submitted:', { inputValue, textareaValue, selectValue });\n  };\n\n  return (\n    <form onSubmit={handleSubmit}>\n      <input\n        type=\"text\"\n        value={inputValue}\n        onChange={(e) => setInputValue(e.target.value)}\n        placeholder=\"Controlled input\"\n      />\n      \n      <textarea\n        value={textareaValue}\n        onChange={(e) => setTextareaValue(e.target.value)}\n        placeholder=\"Controlled textarea\"\n      />\n      \n      <select\n        value={selectValue}\n        onChange={(e) => setSelectValue(e.target.value)}\n      >\n        <option value=\"apple\">Apple</option>\n        <option value=\"banana\">Banana</option>\n        <option value=\"orange\">Orange</option>\n      </select>\n      \n      <button type=\"submit\">Submit</button>\n    </form>\n  );\n}\n```\n\n**Benefits:**\n- React controls the form data\n- Immediate validation possible\n- Consistent state management\n- Better user experience"
  }
];

// Function to find matching answer based on user input
export const findAnswer = (userMessage, kb = knowledgeBase) => {
  const normalizedMessage = userMessage.toLowerCase().trim();
  
  // Try to find exact keyword matches first
  for (const item of kb) {
    const matchScore = item.keywords.reduce((score, keyword) => {
      if (normalizedMessage.includes(keyword.toLowerCase())) {
        return score + 1;
      }
      return score;
    }, 0);
    
    // If we have a good match (at least 2 keywords or very specific match)
    if (matchScore >= 2 || (matchScore === 1 && item.keywords.length === 1)) {
      return item.answer;
    }
  }
  
  return null; // No match found
};
