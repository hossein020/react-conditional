import { useState } from 'react';
import './Conditional.css';

function Conditional() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');

  const entrClickHandler = () => {
    if (username.trim() === '') return; // جلوگیری از ورود با اسم خالی
    setIsLoggedIn(true);
  };

  const exitClickHandler = () => {
    setIsLoggedIn(false);
    setUsername(''); // پاک کردن اسم بعد از خروج
  };

  return (
    <div className="conditional-container">
      {!isLoggedIn && (
        <>
          <input
            type="text"
            placeholder="enter your name please ..."
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <button onClick={entrClickHandler}>Enter</button>
          <button onClick={exitClickHandler}>Exit</button>
        </>
      )}

      {isLoggedIn && <p>خوش اومدی، {username} 🌹</p>}
    </div>
  );
}

export default Conditional;
