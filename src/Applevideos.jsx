import React,{useState,useEffect} from 'react';
import './style.css'

function AppleVideos(){
    const[Video,setVideos] = useState([])

    useEffect(()=>{
        fetch("https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=UCE_M8A5yxnLfW0KghEeajjw&maxResults=6&order=date&type=video&key=AIzaSyCl5Hcn5aIxyzMEiPKmGqcldoqHjz47yP8")	
        .then((response)=>response.json())
        .then((data)=>{
            setVideos(data.items);
            console.log(data)
        })
        .catch((err)=>{
            console.log("sorry error happened during data fetching!!!",err)
        })
    },[])


return(
    <div className='flex'>
        {Video?.map((singlevideo) =>(
            <div key = {singlevideo.id.videoId}>
                <iframe
                  className='videos'
                    src={`https://www.youtube.com/embed/${singlevideo.id.videoId}`}
                >      
                </iframe>
            </div>
        ) )}
    </div>
)
}

export default AppleVideos;

