import { useDispatch } from "react-redux";
import { close_menu, open_menu } from "./state_management/stateSlice";
const Button = () => {
    const dispatch = useDispatch();
    return (
        <>
            <button onClick={() => dispatch(close_menu())}>Close Menu</button>
            <br />
            <button onClick={() => dispatch(open_menu())}>Open Menu</button>
            <br />
        </>
    )
}


export default Button;