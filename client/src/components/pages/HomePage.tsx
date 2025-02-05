import React from 'react'

export default function HomePage() {
  const fruits = ['apple', 'banana', 'cherry'];
  return (
    <div className="homePage">
        <h1>שלום משתמש!</h1>
        <div className="homePage__grid">
          <div>
            <h2>הזמנות פתוחות</h2>
            <ul>
              {fruits.map(fruit => (
                <ol key={fruit}>{fruit}</ol>
              ))}
            </ul>
          </div>
          <div>
            <h2>משימות</h2>
            <ul>
              <ol>לקנות חלב</ol>
              <ol>לקנות חלב</ol>
              <ol>לקנות חלב</ol>
            </ul>
          </div>
        </div>
    </div>
  )
}
