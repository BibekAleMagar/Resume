import React from "react";
import { useEffect, useRef, useState } from "react";
import { Command } from "./Command";

export const TerminalPortfolio = () => {
const [input, setInput] = useState("")
const inputRef = useRef(null);
const terminalRef = useRef(null)

useEffect(()=> {
 if(inputRef.current) inputRef.current.focus()
})

    return(
        <>
        <div className="border-b-2 h-full border-green-500 flex  bg-black">
            <div className="hidden lg:block w-1/2">

            </div>
            <div className="w-full lg:w-1/2 lg:border-l-2 border-green-500 p-4">
                <div>
                    <p className="text-green-500 hidden md:block">
                        help | aboout | projects | skills | experience | contact | education | certifications | sudo | clear
                    </p>
                </div>
            </div>
        </div>
        
        </>
    )
}