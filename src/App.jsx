import React, { useState, useCallback, useEffect, useRef } from 'react';
import './App.css';
import './style.css';
function App() {
  const [length, setLength] = useState(12);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(false);
  const [password, setPassword] = useState('');

  const passwordRef = useRef(null); 

  
  const generatePassword = useCallback(() => {
    const letters = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numbers = '0123456789';
    const symbols = '!@#$%^&*()_+[]{}|;:,.<>?';

    let chars = letters;
    if (includeNumbers) chars += numbers;
    if (includeSymbols) chars += symbols;

    let newPassword = '';
    for (let i = 0; i < length; i++) {
      const randIndex = Math.floor(Math.random() * chars.length);
      newPassword += chars[randIndex];
    }

    setPassword(newPassword);
  }, [length, includeNumbers, includeSymbols]);

  
  useEffect(() => {
    generatePassword();
  }, [generatePassword]);

  
  const copyToClipboard = useCallback(() => {
    if (passwordRef.current) {
      passwordRef.current.select(); 
      navigator.clipboard.writeText(passwordRef.current.value).then(() => {
        alert('Password copied to clipboard');
      });
    }
  }, [password]);

  return (
    <div className="container">
  <h1>Password Generator</h1>
<div style={{maxWidth: '400px', margin:'0', color: 'blue'}}></div>
  <div>
    <input
      type="text"
      ref={passwordRef}
      value={password}
      readOnly
    />
    <button onClick={copyToClipboard}>Copy</button>
  </div>

  <div className="range-group">
    <label>
      Length: {length}
      <input
        type="range"
        min="6"
        max="32"
        value={length}
        onChange={(e) => setLength(Number(e.target.value))}
      />
    </label>
  </div>

  <div className="checkbox-group">
    <label>
      <input
        type="checkbox"
        checked={includeNumbers}
        onChange={() => setIncludeNumbers(!includeNumbers)}
      />
      Include Numbers
    </label>

    <label>
      <input
        type="checkbox"
        checked={includeSymbols}
        onChange={() => setIncludeSymbols(!includeSymbols)}
      />
      Include Symbols
    </label>
  </div>

  <button onClick={generatePassword}>Generate Password</button>
</div>
  )
}
export default App;