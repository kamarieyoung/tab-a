'use client';
import { useState } from 'react';
const TabA = () => {
    const [count, setCount] = useState(0);

    const handleClick = () => {
        setCount(count + 1);
    };

    return <div>
        <button onClick={handleClick}>Click me</button>
        <p>Count: {count}</p>
    </div>;
};

export default TabA;