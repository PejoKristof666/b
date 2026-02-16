import { useState, useEffect } from 'react'

function SecondTask()
{
    const [h2text, setH2text] = useState("EredetiH2")
    const [ptext, setPtext] = useState("EredetiP")
    const [buttontext, setButtontext] = useState("Press it")

    const [pressedButton, setPressedButton] = useState(false)

    async function Load()
    {
        const response = await fetch("http://127.1.1.1:3000/second")
        const result = await response.json()
        console.log(result.data)
    
        setH2text(result.data[0])
        setPtext(result.data[1])

        setPressedButton(true)
    }

    return <>
        <h2>{h2text}</h2>
        <p>{ptext}</p>
        {!pressedButton ? (<> <button onClick={Load}>{buttontext}</button> </>) : (<></>)}
        
    </>
}

export default SecondTask