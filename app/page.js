"use client";
 import  {useState} from 'react';
import Body from './body';

export default function Main(){

  const metaData=[
    {
      "pfcolor":"black",
      "usrname":"Tiger Woods",
      "imgurl":"/images/tiger.jpg" 
    },
    {
      "pfcolor":"black",
      "usrname":"Bolt",
      "imgurl":"/images/uss.jpeg" 
    },{
      "pfcolor":"black",
      "usrname":"Supreme Leader",
      "imgurl":"/images/supreme.jpeg" 
    },{
      "pfcolor":"black",
      "usrname":"MaiSamayHu",
      "imgurl":"/images/samay.jpeg" 
    },{
      "pfcolor":"black",
      "usrname":"Putin",
      "imgurl":"/images/putin.jpeg" 
    },{
      "pfcolor":"black",
      "usrname":"MSD",
      "imgurl":"/images/mahi.jpeg" 
    },{
      "pfcolor":"black",
      "usrname":"HomeLander",
      "imgurl":"/images/homelander.jpeg" 
    },{
      "pfcolor":"black",
      "usrname":"Kholi",
      "imgurl":"/images/kholi.jpeg" 
    },{
      "pfcolor":"black",
      "usrname":"Dexter",
      "imgurl":"/images/dexter.jpeg" 
    },{
      "pfcolor":"black",
      "usrname":"Charizod",
      "imgurl":"/images/char.jpeg" 
    }
  ]

const [data,getData]=useState(metaData);
return (<div>
     <div> <center>
        <h1>
          INSTAGRAM
        </h1>
      </center>
</div>
<Body metaData={metaData}/>
</div>

)

}
