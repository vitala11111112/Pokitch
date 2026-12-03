import { useState, useEffect, useRef } from 'react';
// Убедись, что в файле Math.ts написано: export function findIntersections(...)
import {parsePolynomial, findIntersections } from './Math';

declare const functionPlot: any;

function App() {
  const [inputValue, setInputValue] = useState('x + 2');
  const [currentFunc, setCurrentFunc] = useState('x + 2');
  const [points, setPoints] = useState<{x: number, y: number}[]>([]);
  const graphRef = useRef<HTMLDivElement>(null);

  const handleDraw = () => {
    console.log("Парсер выдал:", parsePolynomial(inputValue));
    if (!inputValue.trim()) return;

    // Обновляем функцию и сразу считаем точки
    setCurrentFunc(inputValue);

    try {
      const foundPoints = findIntersections(inputValue);
      setPoints(foundPoints);
    } catch (e) {
      console.error("Ошибка при расчете точек:", e);
      setPoints([]);
    }
  };

  useEffect(() => {
    if (graphRef.current) {
      graphRef.current.innerHTML = '';

      if (typeof functionPlot !== 'undefined') {
        try {
          const dataToPlot: any[] = [
            { fn: currentFunc, color: 'blue' }, // Твоя функция
            { fn: 'x^2', color: 'red' },        // Функция для сравнения
          ];

          // Если точки найдены, рисуем их зелеными кружочками
          if (points.length > 0) {
            dataToPlot.push({
              points: points.map(p => [p.x, p.y]),
              fnType: 'points',
              graphType: 'scatter',
              color: 'green',
              attr: { r: 6 } // Размер точек
            });
          }

          functionPlot({
            target: graphRef.current,
            width: 600,
            height: 400,
            grid: true,
            data: dataToPlot,
          });
        } catch (error) {
          console.error("Ошибка отрисовки графика:", error);
        }
      }
    }
  }, [currentFunc, points]);

  return (
    <div style={{ textAlign: 'center', marginTop: '40px', fontFamily: 'sans-serif' }}>
      <h1>Pokitch</h1>

      {/* Поле ввода и кнопка */}
      <div>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Введите функцию"
          style={{ padding: '10px', fontSize: '16px', width: '250px', marginRight: '10px' }}
        />
        <button
          onClick={handleDraw}
          style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer', backgroundColor: '#4a3aff', color: 'white', border: 'none', borderRadius: '5px' }}
        >
          Найти пересечения
        </button>
      </div>

      {/* График */}
      <div
          ref={graphRef}
        style={{ display: 'inline-block', marginTop: '20px', border: '1px solid #ccc', minHeight: '400px' }}
      ></div>

      {/* Текстовый вывод точек */}
      <div style={{ marginTop: '20px' }}>
        <h3>Точки пересечения с y = x²:</h3>
        {points.length === 0 ? (
          <p>Точек пересечения нет.</p>
        ) : (
          <ul style={{ listStyleType: 'none', padding: 0 }}>
            {points.map((p, index) => (
              <li key={index} style={{ fontSize: '18px' }}>
                x = {p.x}, y = {p.y}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;