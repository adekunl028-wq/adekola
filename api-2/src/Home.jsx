import { useState, useEffect } from "react"
const Home = () => {
    const [data, setData] = useState([])
    const [newdata, setNewdata] = useState([])
    const fetchData = async () => {
        try {
            const mydata = await fetch("https://moviesdatabase.p.rapidapi.com/titles?year=2024",
                {
                    methods: "GET",
                    headers: {
                        'x-rapidapi-key': '57ba78cca3msh8c9b1902d87801bp1a8150jsn8866d5c8ff23',
                        'x-rapidapi-host': 'moviesdatabase.p.rapidapi.com'
                    }
                }
            )
            console.log(mydata)
            const result = await mydata.json()
            console.log(result.results)
            setData(result.results)  //whenever yiu change a state,react re-renders
        } catch (err) {
            console.log(err)
        }
    }
    useEffect(() => {
        // my code lives here
        fetchData()
    }, [])
    console.log(data)
    return (
        <div>
            <h3>Movies</h3>
            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                {data.map((each_value, index) => (
                    <div key={index}>
                        <img src={each_value?.primaryImage?.url} width="300" height="300" alt="" />
                      
                        <h4>{each_value.originalTitleText.text}</h4>
                    </div>
                ))}
            </div>
        </div>
    )
}
export default Home;
