import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext=createContext()
export function ThemeProvider({children}){
    const [theme,setTheme]=useState("light")
    useEffect(()=>{
        const savedTheme=localStorage.getItem("theme")
        if(savedTheme){
            document.documentElement.classList.toggle("dark",savedTheme==="dark")
        }
        else{
            const sysytemPrefersDark=window.matchMedia("(prefers-color-scheme:dark)").matches
            setTheme(sysytemPrefersDark?"dark":"light")
            document.documentElement.classList.toggle("dark",sysytemPrefersDark)
        }
    },[])
    const toggleTheme=()=>{
        const newTheme=theme==="light"?"dark":"light"
        setTheme(newTheme)
        document.documentElement.classList.toggle("dark",newTheme==="dark")
        localStorage.setItem("theme",newTheme)
    }
    return(
        <ThemeContext.Provider value={{theme,toggleTheme}}>
            {children}
        </ThemeContext.Provider>
    )
}
export function useTheme(){
    return useContext(ThemeContext)
}