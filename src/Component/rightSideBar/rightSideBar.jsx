import React from 'react';
 import { toast } from 'react-toastify';

const rightSideBar = ({removecards,setRemovecards,inProgress,setInProgress, resolved, setResolved}) => {
    return (
        <div>
            <div className='h-150 overflow-y-auto'>
            <h1 className='font-semibold text-2xl'>Task Status</h1>
            {
                inProgress.length === 0?<h1 className=' text-gray-400 font-normal text-sm'>Select a ticket to add to Task Status</h1> :inProgress.map((task) => (
                <div key={task.id} className='bg-white p-4 rounded-lg shadow-md mt-2'>
                    <h2 className='font-medium text-lg'>{task.title}</h2>
                    <div className='bg-[#02A53B] mt-5 rounded-lg' onClick={()=>{
                        setResolved([...resolved,task])
                        setInProgress(inProgress.filter(t => t.id !== task.id))
                        setRemovecards([...removecards,task])
                        toast.success('Task marked as completed!');
                    }}>
                        <h1 className='text-white font-semibold text-[16px] py-3 text-center'>Completed</h1>
                    </div>
                </div>
            ))
            }
            </div>
          <div className='h-150 overflow-y-auto mt-10'>
            <h1 className='font-semibold text-2xl'>Resolved Task</h1>
            {
                resolved.length === 0?<h1 className=' text-gray-400 font-normal text-sm'>No Resolved Task yet</h1> :resolved.map((task) => (
                    <div key={task.id} className='bg-[#00193140] p-4 rounded-lg shadow-md mt-2'>
                        <h2 className='font-medium text-lg'>{task.title}</h2>
                    </div>
                
            ))
            }
          </div>
        </div>
    );
};

export default rightSideBar;