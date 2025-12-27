import { use, useState } from "react";
import Comment from "./Comment";
export default function Show(){
    let [comments,setComment]=useState([{username:"ANJALI",remark:"GREAT!!",rating:"5"}])

    function addComment(comments){
        setComment((currcomment)=>(
             [...currcomment,comments]
        ))
    }
    return(
        <div>
            <div>
                <h1>ALL COMMENTS</h1>
            <ul>
                
                {comments.map((comment,idx)=>(
                    <li key={idx} ><span><b>Username= </b>{comment.username}</span>,
                    <span><b>Remark=</b>{comment.remark}</span>,<b>Rating=</b>{comment.rating} </li>
                ))}

            </ul>
               
            
            </div>
            <hr></hr>
            <Comment addComment={addComment} />
        </div>
    )
}