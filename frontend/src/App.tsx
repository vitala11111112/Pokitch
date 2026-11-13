import { useState, useEffect, useRef } from 'react';


declare const functionPlot: any;

function App() {
  const [inputValue, setInputValue] = useState('x^2');
  const [currentFunc, setCurrentFunc] = useState('x^2');
  const graphRef = useRef<HTMLDivElement>(null);

  const handleDraw = () => {
    setCurrentFunc(inputValue);
  };

  useEffect(() => {
    if (graphRef.current) {
      graphRef.current.innerHTML = '';
      
      
      if (typeof functionPlot !== 'undefined') {
        try {
          functionPlot({
            target: graphRef.current,
            width: 600,
            height: 400,
            grid: true,
            data: [{ fn: currentFunc }],
          });
        } catch (error) {
          console.error("Ошибка графика:", error);
        }
      } else {
        console.error("Библиотека functionPlot не загружена!");
      }
    }
  }, [currentFunc]);

  return (
    <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'sans-serif' }}>
      <h1>Pokitch - Прототип</h1>
      
      <div>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Введите функцию"
          style={{ padding: '10px', fontSize: '16px', width: '300px', marginRight: '10px' }}
        />
        <button 
          onClick={handleDraw}
          style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer', backgroundColor: '#4a3aff', color: 'white', border: 'none', borderRadius: '5px' }}
        >
          Построить
        </button>
      </div>

      {/* Контейнер для графика */}
      <div 
        ref={graphRef} 
        style={{ display: 'inline-block', marginTop: '20px', border: '1px solid #ccc', minHeight: '400px' }}
      ></div>
    </div>
  );
}

export default App;