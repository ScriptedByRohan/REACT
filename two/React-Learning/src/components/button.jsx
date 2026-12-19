import {memo} from "react";
function Button({onClick , children}){
    console.log("child button rendered");
    return(
        <button onClick={onClick}>
            {children}
        </button>
    );
}
export default memo(Button);

//here memo is used to tell react that if there is no change in prop skip rendering button 
//here memo is a higher order component that can skip rendering when props remain unchanged