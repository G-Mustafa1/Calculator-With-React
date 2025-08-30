import React, { useEffect, useState } from 'react'

const Display = ({ expression, result }) => {


    return (
        <>
            <div className="mb-4 p-3 bg-gray-100 rounded-xl h-[80px] text-right shadow-inner">
                <input type="text"
                    disabled
                    value={expression || 0}
                    className="text-gray-500 text-lg break-words text-right w-full"
                />
                <input type="text"
                value={result}
                disabled
                className=" text-2xl font-bold text-gray-900 w-full text-right "
                />
            </div>
        </>
    )
}

export default Display
