import React, { useState } from 'react';
import circle from '../../assets/Ellipse 22.png';
import cal from '../../assets/Vector (1).png';

const Card = ({ card, inProgress, setInProgress }) => {
  const [isClicked, setIsClicked] = useState(false);
    return (
        <div>
            <div className="card bg-base-100  shadow-sm h-40 " onClick={()=>{
              if(isClicked===false){
                setInProgress([...inProgress, card])
                setIsClicked(true)
              }else{
                return
              }
              }}>
  <div className="card-body">
    <div className='flex justify-between items-center'>
    <h2 className="card-title">{card.title}</h2>
    {
      card.status === 'OPEN' ? <div className='flex gap-1 items-center bg-[#B9F8CF] px-5 rounded-3xl'>
        <img src={circle} alt="Circle" />
        <h1 className='text-[#0B5E06] font-medium text-lg'>{card.status}</h1>
    </div> : <div className='flex gap-1 items-center bg-[#F8F3B9] px-5 rounded-3xl'><img src={circle} alt="Circle" />
        <h1 className='text-[#9C7700] font-medium text-lg'>{card.status}</h1>
    </div>
    }
    </div>
    <p>{card.description}</p>
   
   <div className='flex justify-between'><div className='flex gap-2 items-center'>
    <div>
         <h1>{card.ticketNumber}</h1>
    </div>
    <div>
         <h1 className={card.priority === 'HIGH PRIORITY' ? 'text-[#FF0000]' : card.priority === 'MEDIUM PRIORITY' ? 'text-[#FFA500]' : 'text-[#02A53B]'}>{card.priority}</h1>
    </div>
   </div>
   <div className='flex gap-2 items-center'>
   <h1>{card.customerName}</h1>
   <div className='flex gap-2 items-center'>
    <img src={cal} alt="" />
    <h1>{card.date}</h1>
  </div>
</div>
</div>
</div>
</div>
</div>
    );
};

export default Card;