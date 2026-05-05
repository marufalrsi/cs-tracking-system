
import './App.css'
import Navbar from './Component/Navbar/Navbar'
import Hero from './Component/Hero/Hero'
import Footer from './Component/Footer/Footer'
import Cards from './Component/Cards/Cards'
import Rsb from './Component/rightSideBar/rightSideBar'
import { Suspense, useState } from 'react';

const Dataloading = async() => { const res = await fetch('data.json');
return res.json();
}
 const cardsData = Dataloading();

function App() {
    const [inProgress, setInProgress] = useState([])
    const [resolved, setResolved] = useState([])
    console.log(inProgress);
  return (
    <>
       <div className='max-w-7xl m-auto'>
        <Navbar></Navbar>
        <Hero inProgress={inProgress} resolved={resolved} ></Hero>
        <div className='grid grid-cols-4 gap-4'>
          <div className="col-span-3">
            <Suspense fallback="Loading...">
              <Cards cardsData={cardsData} inProgress={inProgress} setInProgress={setInProgress} ></Cards>
            </Suspense>
          </div>
        <div className="col-span-1">
          <Rsb inProgress={inProgress} setInProgress={setInProgress} resolved={resolved} setResolved={setResolved}></Rsb>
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
