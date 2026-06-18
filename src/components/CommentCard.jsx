// // Changed from Comment to CommentCard
// export const CommentCard = ({ comment }) => {
//   return (
//     <div className="border p-4 rounded-md shadow-sm bg-white mt-2">
//         <p className="text-gray-800 font-semibold">User {comment.userId}</p> 
//         <p className="text-gray-600 text-sm">{comment.comment}</p>
        
//         {comment.replies && comment.replies.length > 0 && (
//             <div className="ml-4 mt-2 border-l pl-2">
//                 {comment.replies.map((reply, index) => (    
//                     /* Recursively call the renamed component */
//                     <CommentCard key={index} comment={reply}/>
//                 ))}
//             </div>
//         )}
//     </div>
//   );
// }


// export function CommentCard({comment}) {
//     return (
//         <>
//             <div className="border p-4 rounded-md shadow-sm bg-white mt-2">
//                 <p className="text-gray-800 font-semibold">User {comment.userId}</p> 
//                 <p className="text-gray-600 text-sm">{comment.comment}</p>  
//             </div>
//             {
//                 comment.replies && comment.replies.length > 0 && (
//                     <div className="ml-4 mt-2 border-l pl-2">
//                         {comment.replies.map((reply, index) => (
//                             <CommentCard key={index} comment={reply}/>
//                         ))}
//                     </div>
//                 )
//             }
//         </>
//     )
// }



export function CommentCard({comment}) {

    return (
        <>
            <div className="border p-4 rounded-md shadow-sm bg-white mt-2">
                <p>User {comment.userId}</p>
                <p>{comment.comment}</p>
            </div>

            {
                comment.replies && comment.replies.length > 0 && (
                    <div className="ml-4 mt-2 border-l pl-2">
                    {comment.replies.map((comment)=> {
                        return <CommentCard comment={comment}/>
                    })}
                    </div>
                )
            }
        </>
    )

}