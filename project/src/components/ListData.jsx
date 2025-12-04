import React, { useEffect, useState } from 'react';


function ListData() {
  const [cards,setCards] = useState([]);
  const [visibleCards,setVisibleCards] = useState([]);
  const [index,setIndex] = useState(0);
  const [loading,setLoading] = useState(true); 

  useEffect(()=>{
    const fetchData = async() =>{
      try{
      const res = await fetch("https://jsonplaceholder.typicode.com/posts")
      const data = await res.json();
      setCards(data);
      setVisibleCards(data.slice(0,6));
      setLoading(false);
    }catch(error){
     console.error("Error fetching",error)
    }
    }
   setTimeout(fetchData,5000)
  },[])


  const handleRemove = (id) =>{
    const updated = cards.filter(card => card.id !=id);
    setCards(updated);
    const newIndex =0;
    setIndex(newIndex);
    setVisibleCards(updated.slice(newIndex,newIndex+6))
  };

  const handlePrev = () =>{
    const newIndex = index-6;
    if(newIndex>=0){
      setIndex(newIndex);
      setVisibleCards(cards.slice(newIndex,newIndex+6))
    }
  }

  const handleNext = () =>{
    const newIndex = index+6;
    if(newIndex>=0){
      setIndex(newIndex);
      setVisibleCards(cards.slice(newIndex,newIndex+6))
    }
  }


  return (
    
      <div className='p-6 font-sans'>
        {loading ?(
          <div className='text-center text-xl font-semibold'>Loading....</div>
):(
  <>
  <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4'>{visibleCards.map(card =>(
    <div key={card.id} className='border rounded p-4 '>
      <h2 className='mt-2 text-lg font-semibold'>ID: {card.id}</h2>
      <h3 className='mt-2 text-lg font-semibold'>{card.title}</h3>
      <p className='mt-2 text-sm font-semibold'>{card.body}</p>
      <button onClick={() => handleRemove(card.id)} className='text-red-500 mt-2'>Remove</button>
      </div>
  ))}
  </div>
  <div className='flex justify-between mt-6'>
    <button onClick={handlePrev} className='px-4 py-2 bg-blue-500 text-white rounded disabled:opacity-50' disabled={index === 0}>Previous</button>
    
    <button onClick={handleNext} className='px-4 py-2 bg-blue-500 text-white rounded disabled:opacity-50' 
    disabled={index+6 >= cards.length}>Next</button>
  </div>  
    </>
  )
}
</div>
)
};

export default ListData;
