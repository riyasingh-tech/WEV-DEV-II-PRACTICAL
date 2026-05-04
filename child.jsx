// Question-1 

function child(props) {
    return (
        <div>
            <h2>Name: {props.Name}</h2>
            <h2>Age: {props.Age}</h2>
            <h2>Hobbies:</h2>
            <ul>
                {props.hobby.map((h, index) => (
                    <li> {key , index}</li>
                

                    
            </ul> 


        </div>
    )
}