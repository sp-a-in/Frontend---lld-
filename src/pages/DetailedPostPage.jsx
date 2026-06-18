import { CommentCard } from "../components/CommentCard"


export function DetailedPostPage() {

    let comments = [
        {
            userId: 1, 
            comment: "This is a great post! I really enjoyed reading it.",
            replies: [
                {
                    userId: 2,
                    comment: "I agree! The author did a fantastic job explaining the topic.",
                    replies: [
                        {
                            userId: 9,
                            comment: "I agree! The author did a fantastic job explaining the topic.",
                            replies:[]
                        },
                        {
                            userId: 77,
                            comment: "I agree! The author did a fantastic job explaining the topic.",
                            replies:[]
                        }
                    ]
                },
                {
                    userId: 3,
                    comment: "I found this post very informative. Thanks for sharing!",
                    replies: [
                        {
                            userId: 4,
                            comment: "I found this post very informative. Thanks for sharing!",
                            replies:[]
                        },
                        {
                            userId: 5,
                            comment: "I found this post very informative. Thanks for sharing!",
                            replies:[]
                        }       
                    ]
                }
            ]               
        },
        {
            userId: 99, 
            comment: "This is a great post! I really enjoyed reading it.",
            replies: [
                {
                    userId: 98,
                    comment: "I agree! The author did a fantastic job explaining the topic.",
                    replies: [],
                },
                {
                    userId: 1,
                    comment: "I found this post very informative. Thanks for sharing!",
                    replies: [],

                }
            ]               
        },
        {
            userId: 94, 
            comment: "This is a great post! I really enjoyed reading it.",
            replies: [
                {
                    userId: 88,
                    comment: "I agree! The author did a fantastic job explaining the topic.",
                    replies: [],
                },
                {
                    userId: 2,
                    comment: "I found this post very informative. Thanks for sharing!",
                    replies: [],
                }
            ]               
        }
    ]

    return (
        <div className="space-y-4">
            <h1 className="text-2xl font-bold text-gray-900">Detailed Post</h1>
            image tag with some random image from picsum.photos, for example:

            <img src={`https://imgs.search.brave.com/72UIiq_j9zDY0GikKB1ytl1KVFWWCIh1jmMD0kai500/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTUx/NzQ4MjEyMy9waG90/by9ydW5uaW5nLXRo/cm91Z2gtbWV0YXZl/cnNlLXBvcnRhbC5q/cGc_cz02MTJ4NjEy/Jnc9MCZrPTIwJmM9/bVAzTXYyOFZKWk9S/OUJhak1TbkRsRkhV/V1NGaFJNR1V1MjN2/T3NvQkZNcz0`} alt="Random" className="w-full h-auto rounded-md" />
            <p className="text-gray-600">This is the unique body content of the detailed post page.</p>

            <h2 className="text-xl font-semibold text-gray-800">Comments</h2>
            {
            comments.map((comment, index) => {
                // Use the uniquely named component here as well
                return <CommentCard key={index} comment={comment}/>
            })
            }
        </div>
    )
}