import { useState } from "react";
export default function Comment({addComment}){
    let [formData,setFormData]=useState({
        username:"",
        remark:"",
        rating:""
    })

    function handleChange(event){
        let fieldname=event.target.name
        let res=event.target.value
        setFormData((formData)=>{
            formData[fieldname]=res
          
                return {...formData,[fieldname]:res}
        })
            
    }
    function handleData(event){
        console.log(formData)
        addComment(formData)
        event.preventDefault()
        setFormData({
            username:"",
            remark:""
            ,rating:""
        })
    }

    return(
        <div>
            <form>
            <label htmlFor="username" >Username</label>
            <input onChange={handleChange} name="username" placeholder="username" value={formData.username}></input>
            <br></br>
             <label htmlFor="remark" >Remark</label>
            <input onChange={handleChange} name="remark" placeholder="remark" value={formData.remark}></input>
            <br></br>
             <label htmlFor="rating" >Rating</label>
            <input type="number" min={1} max={5} onChange={handleChange} name="rating" placeholder="rating" value={formData.rating}></input>
            <br></br>
            <button onClick={handleData} >submit</button>
        </form>
        <div className="Comment">
            
        </div>
        </div>
        
    )
}