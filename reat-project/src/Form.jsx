import { useState } from "react"
export default function Form({addComment}){
    let [formData,setFormData]=useState({fullname:"",username:"",password:""})
    

    function handelUsername(event){
       let fieldname=event.target.name 
       console.log(fieldname)
       let res= event.target.value
        setFormData((formData)=>{
            formData[fieldname]=res
            return {...formData,[fieldname]:res}
        })
        
    }
    function handleSubmit(event){
        console.log(formData)
        addComment(formData)
        event.preventDefault()
        setFormData({
            fullname:"",
            username:"",
            password:""
        })
    }

    return(
        <form>
            <label htmlFor="fullname"> Full Name</label>
            <input onChange={handelUsername} value={formData.fullname} id="fullname" placeholder="enter your full name" name="fullname" ></input>
            
            <br></br>
            <label htmlFor="username"> Usename</label>
            <input onChange={handelUsername} value={formData.username} id="username" placeholder="enter your full name" name="username"></input>
            <br></br>
             <label htmlFor="username"> Password</label>
            <input  onChange={handelUsername} value={formData.password} id="password" placeholder="enter password" name="password"></input>
            <br></br>
            <button onClick={handleSubmit} >submit</button>
        </form>
    )
}