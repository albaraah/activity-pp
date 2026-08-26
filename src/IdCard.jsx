import "./App.css";
function IdCard(props) {
    let img_src="";
    if(props.gender=='male'){
        img_src="https://randomuser.me/api/portraits/men/44.jpg"
    }else{
        img_src="https://randomuser.me/api/portraits/women/44.jpg"
    }
    return <div className="id-card">
    <div className="img-div"><img className="img-class" src={img_src} alt="This is an image" /></div>
    <div className="text-div"><p><b>First name</b>: {props.firstName}</p>
    <p><b>Last name</b>: {props.lastName}</p>
    <p><b>Gender</b>: {props.gender}</p>
    <p><b>Height</b>: {props.height/100.0}m</p>
    <p><b>Birth</b>: {props.birth.toDateString()}</p></div>
    </div>
}

export default IdCard;