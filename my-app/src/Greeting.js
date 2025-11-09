import React from "react";
function Greeting(props) {
    return (
        <div>
            <h1>Functional component</h1>
            <h2>Hello {props.name}</h2>  
        </div>
    );
}
export default Greeting;