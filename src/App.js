import React, { useState, useEffect, useRef } from 'react';
import CounterDisplay from './CounterDisplay';
import FormDisplay from './FormDisplay'; // New component for the form
import './App.css';

function App() {
  // Counter State with Persistence
  const [count, setCount] = useState(() => parseInt(localStorage.getItem('counter')) || 0);
  const [step, setStep] = useState(() => parseInt(localStorage.getItem('step')) || 1);
  const [minLimit, setMinLimit] = useState(0);
  const [maxLimit, setMaxLimit] = useState(100);
  const [history, setHistory] = useState(() => JSON.parse(localStorage.getItem('history')) || []);

  // Form State with Persistence
  const [formData, setFormData] = useState(() => JSON.parse(localStorage.getItem('formData')) || {
    name: '', email: '', age: '', message: ''
  });
  const [errors, setErrors] = useState({});
  const [submittedHistory, setSubmittedHistory] = useState(() => JSON.parse(localStorage.getItem('submittedHistory')) || []);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  // Refs for Canvas Background
  const canvasRef = useRef(null);

  // Persist Counter and Step
  useEffect(() => {
    localStorage.setItem('counter', count);
    localStorage.setItem('step', step);
  }, [count, step]);

  // Persist History
  useEffect(() => {
    localStorage.setItem('history', JSON.stringify(history.slice(-5))); // Keep last 5
  }, [history]);

  // Persist Form Data
  useEffect(() => {
    localStorage.setItem('formData', JSON.stringify(formData));
  }, [formData]);

  // Persist Submitted History
  useEffect(() => {
    localStorage.setItem('submittedHistory', JSON.stringify(submittedHistory.slice(-3))); // Keep last 3
  }, [submittedHistory]);

  // Counter Handlers
  const increment = () => {
    const newCount = Math.min(count + step, maxLimit);
    if (newCount === count) alert(`Max limit (${maxLimit}) reached!`);
    else {
      setCount(newCount);
      addToHistory(`Incremented by ${step} to ${newCount}`);
    }
  };

  const decrement = () => {
    const newCount = Math.max(count - step, minLimit);
    if (newCount === count) alert(`Min limit (${minLimit}) reached!`);
    else {
      setCount(newCount);
      addToHistory(`Decremented by ${step} to ${newCount}`);
    }
  };

  const reset = () => {
    if (window.confirm('Are you sure you want to reset the counter?')) {
      setCount(0);
      setHistory([]);
      addToHistory('Counter reset to 0');
    }
  };

  const addToHistory = (action) => {
    const timestamp = new Date().toLocaleTimeString();
    setHistory(prev => [...prev, `${timestamp}: ${action}`]);
  };

  // Canvas Background Animation (Logical Particles)
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        size: Math.random() * 3 + 1,
        color: `hsl(${Math.random() * 360}, 70%, 60%)`
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      });
      requestAnimationFrame(animate);
    };
    animate();

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  return (
    <div className="app-container">
      <canvas ref={canvasRef} className="background-canvas"></canvas>
      <h1>Professional React Counter & Form App</h1>
      
      {/* Flex Container for Side-by-Side Layout */}
      <div className="cards-container">
        {/* Counter Section */}
        <CounterDisplay 
          count={count} 
          step={step} 
          setStep={setStep} 
          minLimit={minLimit} 
          setMinLimit={setMinLimit} 
          maxLimit={maxLimit} 
          setMaxLimit={setMaxLimit} 
          increment={increment} 
          decrement={decrement} 
          reset={reset} 
          history={history} 
        />
        
        {/* Form Section */}
        <FormDisplay 
          formData={formData} 
          setFormData={setFormData} 
          errors={errors} 
          setErrors={setErrors} 
          submittedHistory={submittedHistory} 
          setSubmittedHistory={setSubmittedHistory} 
          isSubmitting={isSubmitting} 
          setIsSubmitting={setIsSubmitting} 
          successMessage={successMessage} 
          setSuccessMessage={setSuccessMessage} 
        />
      </div>
    </div>
  );
}

export default App;