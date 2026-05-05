import 'react';
import vector from '../../assets/Vector1.png'

const Hero = ({inProgress, resolved}) => {
    return (
        <div className='sm:block lg:grid grid-cols-2 gap-10 my-10'>
         <div className='h-62.5 bg-gradient-to-r from-[#632EE3] to-[#9F62F2] items-center flex justify-center rounded-xl'>
            <div className='text-center absolute'>
                <h1 className='text-white text-2xl'>In-Progress</h1>
            <h1 className='text-white text-6xl'>{inProgress.length}</h1>
            </div>
             <div className='flex gap-3'>
                <img  src={vector} alt="Vector" />
                <img className="scale-x-[-1]" src={vector} alt="Vector" />
            </div>
            
         </div>
         <div className='h-62.5 bg-gradient-to-r from-[#54CF68] to-[#00827A] items-center flex justify-center rounded-xl'>
            <div className='text-center absolute'>
            <h1 className='text-white text-2xl'>Resolved</h1>
            <h1 className='text-white text-6xl'>{resolved.length}</h1>
            </div>
            <div className='flex gap-3'>
                <img src={vector} alt="Vector" />
                <img className="invert scale-x-[-1]" src={vector} alt="Vector" />
            </div>
         </div>
        </div>
        
    );
};

export default Hero;