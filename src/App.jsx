
import './App.css'
import Navbar from './Component/Navbar/Navbar'
import Hero from './Component/Hero/Hero'
import Footer from './Component/Footer/Footer'
import Cards from './Component/Cards/Cards'
import Rsb from './Component/rightSideBar/rightSideBar'
import { Suspense, useState } from 'react';
 import { ToastContainer } from 'react-toastify';

const Dataloading = async() => { const res = await fetch('data.json');
return res.json();
}
 const cardsData = Dataloading();

function App() {
    const [inProgress, setInProgress] = useState([])
    const [resolved, setResolved] = useState([])
    const [removecards, setRemovecards] = useState([])
  
  return (
    <>
      <ToastContainer />
       <div className='max-w-7xl m-auto'>
        <Navbar></Navbar>
        <Hero inProgress={inProgress} resolved={resolved} ></Hero>
        <div className='sm:block md:grid grid-cols-4 gap-4'>
          <div className="col-span-3">
            <Suspense fallback="Loading...">
              <Cards cardsData={cardsData} removecards={removecards}inProgress={inProgress} setInProgress={setInProgress} ></Cards>
            </Suspense>
          </div>
        <div className="col-span-1">
          <Rsb removecards={removecards} setRemovecards={setRemovecards} inProgress={inProgress} setInProgress={setInProgress} resolved={resolved} setResolved={setResolved}></Rsb>
        </div>
        </div>
        <div className='pt-20'>
        <Footer ></Footer>
        </div>
      </div>

    </>
  )
}

export default App
