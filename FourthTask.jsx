import { useState, useEffect } from 'react'

function FourthTask()
{
    const [items, setItems] = useState([])

    useEffect(() =>{
        getInfos()

    }, [])

    async function getInfos()
    {
        const response = await fetch("http://127.1.1.1:3000/fourth")
        const result = await response.json()
        console.log(result.data.list)
    
        setItems(result.data.list)
    }

    return <>   
        <ol>
            {items.map((item, index) => {
                <li key={index}>{item}</li>
            })}
        </ol>
    </>
}

export default FourthTask