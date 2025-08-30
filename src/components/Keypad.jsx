import React from 'react'

const keys = [
    "AC", "C", "/", "*",
    "7", "8", "9", "-",
    "4", "5", "6", "+",
    "1", "2", "3","%", 
    "0", ".", ",", "=", 
];

// "7", "8", "9", "/", "C",
//   "4", "5", "6", "*", "←",
//   "1", "2", "3", "-", "(",
//   "0", ".", "=", "+", ")",


const Keypad = ({ keysClick }) => {
    return (
        <div className="grid grid-cols-4 gap-2 w-auto">
            {keys.map((key, i) => (
                <button
                    key={i}
                    className={`p-4 rounded-xl font-semibold text-xl transition
                    ${key === "=" ? " bg-indigo-500 text-white hover:bg-indigo-600" : "bg-gray-200 hover:bg-gray-300"}`}
                    onClick={() => keysClick(key)}
                >
                    {key}
                </button>
            ))}
        </div>

        // <div className='grid grid-cols-4 gap-2 w-auto'>
        //     {
        //         keys.map((num, index) => (
        //             <button className='bg-gray-200 hover:bg-gray-300 p-3 rounded-lg text-xl font-semibold'
        //                 key={index}
        //                 onClick={() => keysClick(num)}
        //             >{num}</button>
        //         ))
        //     }
        // </div>
    )
}

export default Keypad
