import { useState } from "react"

const ValidRole = [
    {
        name: "uname",
        validation: [
            { desc: "required", regx: /\S+/, errMsg: "الحقل مطلوب" },
            { desc: "length", regx: /^.{5,7}$/, errMsg: "عدد الحروف يجب ان يكون اكبر من 5" },
            { desc: "lowercase", regx: "", errMsg: "يجب استخدام حروف صغيرة" },
        ]
    },
    {
        name: "email",
        validation: [
            { desc: "required", regx: /\S+/, errMsg: "الحقل مطلوب" },
            { desc: "email", regx: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, errMsg: "بريد الكترني غير صالح" },
            { desc: "lowercase", regx: "", errMsg: "يجب استخدام حروف صغيرة" },
        ]
    },
]



const validationInputs = (inputsValue, validRoles = []) => {
    let checkStatus = []
    validRoles.forEach(element => {

        for (let i = 0; i < element.validation.length; i++) {
            const valid = element.validation[i];
            let checkInputValue = inputsValue[element.name].match(valid.regx);
            if (checkInputValue === null) {
                checkStatus.push({ field: element.name, errMsg: valid.errMsg })
                break;
            }
        }
    });

    return checkStatus

}





const MyForm = () => {
    const [myInputs, setMyInputs] = useState({ uname: "", email: "", phone: "" });
    const [errInputs, setErrInput] = useState([])
    const handleChangeValue = (e, name) => {
        setMyInputs(state => { return { ...state, [name]: e.target.value } })
    }
    const handleSubmit = () => {
        let validationState = validationInputs(myInputs, ValidRole);
        setErrInput(validationState);
    }
    return (
        <form>
            <label htmlFor="">User Name</label>
            <br />
            <input type="text" className={errInputs.filter(ele => ele.field === "uname").length > 0 ? "error" : ""} onChange={(e) => handleChangeValue(e, "uname")} value={myInputs.uname} />
            <br />
            <label htmlFor="">Email</label>
            <br />
            <input type="text" className={errInputs.filter(ele => ele.field === "email").length > 0 ? "error" : ""} onChange={(e) => handleChangeValue(e, "email")} value={myInputs.email} />
            <br />
            <label htmlFor="">Phone</label>
            <br />
            <input type="text" onChange={(e) => handleChangeValue(e, "phone")} value={myInputs.phone} />
            <br />

            <button type="button" onClick={handleSubmit}>Submit</button>
        </form>
    )
}

export default MyForm