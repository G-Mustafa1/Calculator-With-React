import React from 'react'
import { useState, useEffect } from 'react';
import Display from './Display';
import Keypad from './Keypad';
import History from './History';

const Calculator = () => {

    const [expression, setExpression] = useState("");
    const [result, setResult] = useState("");
    const [history, setHistory] = useState([]);
    const [showHistory, setShowHistory] = useState(false);

    useEffect(() => {
      const saveData = localStorage.getItem("expression")
      const saveHistory = localStorage.getItem('history') || []
      if (saveData) setExpression(saveData);
      if (saveHistory) setHistory(JSON.parse(saveHistory));
    }, [])

    useEffect(() => {
      localStorage.setItem("expression", expression)
      localStorage.setItem("history", JSON.stringify(history))
    }, [expression, history])

    const keyClick = (value) => {
        if (value === "AC") {
            setExpression("");
            setResult("");
        }
        else if (value === "C") {
            setExpression(expression.slice(0, -1));
            if (expression.length <= 1) {
                setResult("");
            }
        }
        else if (value === "=") {
            try {
                const res = eval(expression).toString();
                setResult(res);
                setHistory([{ expression, result: res }, ...history]);
            } catch (error) {
                setResult("Error");
            }
        }
        else {
            setExpression(expression + value)
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 to-purple-600 p-4">
            <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-sm sm:max-w-md">
                {/* Display */}
                <Display expression={expression} result={result} />

                {/* Keypad */}
                <Keypad keysClick={keyClick} />

                {/* History Button */}
                <button
                    className="mt-4 w-full bg-indigo-500 hover:bg-indigo-600 text-white py-2 rounded-xl font-semibold transition"
                    onClick={() => setShowHistory(true)}
                >
                    View History
                </button>
            </div>

            {/* History Modal */}
            {
                showHistory && (
                    <History
                    history={history}
                    onClose={() => setShowHistory(false)}
                     />
                )
            }
        </div>
    )
}

export default Calculator
