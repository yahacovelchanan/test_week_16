import data from '../data/data.json'
import { useState } from 'react';

export default function SearchByName(){
    const [search, setSearch] = useState("");
    const [name,setbutoon]=useState({
            name:null,
            organization:null ,
            attacksCount:null , 
            status:null ,
            relationToIsraelSummary:null,
            relationToIsraelSummary:null})
     return(
        <div >
            Search Name 
        <input className="border h-10" type="text"/>
        <button type='submit' onClick={()=>{
               setbutoon({

               })
            }}
        className='border ml-5 bg-amber-500 h-10 w-25 rounded-2xl'>send</button><br></br><br></br>SearchStatus 
        <input className="border h-10" type="text"/>
        <button type='submit' onClick={()=>{
               setbutoon({})
            }} 
        className='border ml-5 bg-amber-500 h-10 w-25 rounded-2xl'>send</button>
        <p>
            {
            name.name,
            name.organization,
            name.attacksCount,
            name.status,
            name.relationToIsraelSummary,
            name.relationToIsraelSummary }
        </p>
          {
        data
        .filter(terorist => terorist.name.includes(search)||(terorist.status=="Active"))
         .map((terorist, i) => {
         return (
                    <section className='border-4 border-amber-500 bg-amber-200'
                    key={terorist.name}>
                       name : {terorist.name},
                      organization : {terorist.organization} ,
                      attacks Count : {terorist.attacksCount} , 
                      status : {terorist.status} ,
                      relation ToIsrael Summary : {terorist.relationToIsraelSummary} ,
                      image : <img src={terorist.imageUrl} alt="" />
                    </section>
                    
                       )
                     })
                 }       
        </div>
     )
}