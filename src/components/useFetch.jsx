import { useState } from "react"
import { useEffect } from "react"

const useFetch = (url) => {
    const [data, setData] = useState(null);
    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try{
                const response = await fetch (url);
                
                if(!response.ok){
                    throw new Error('Error getting cards')
                }
                const fetchedData = await response.json();
                setData(fetchedData);
            }catch(error){
                setError(error);
            }finally{
                setIsLoading(false);
            }    
        }

        fetchData();
    }, [url])
    
  return {data, error, isLoading}
}

export {useFetch}