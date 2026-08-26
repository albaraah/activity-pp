function Random(props){
    let generated_number;
    generated_number=props.min+Math.random()*(props.max-props.min)
    generated_number=Math.floor(generated_number)
    return <div className="id-card">
        <p>Random value between {props.min} and  {props.max} ={'>'} {generated_number} </p>
    </div>
}

export default Random;


