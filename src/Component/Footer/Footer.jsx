import 'react';
import x from '../../assets/fi_5969020.png'
import ln from '../../assets/fi_145807.png'
import f from '../../assets/fi_5968764.png'
import  m from '../../assets/Frame 1171277691.png'



const Footer = () => {
    return (
        <div className="bg-black text-white h-auto md:h-[432px]">
            <div className='sm:block md:flex justify-between p-20'>
            <div>
                <h1 className='text-[24px] font-bold '>CS — Ticket System</h1>
                <h1 className='text-[#A1A1AA]'>Lorem Ipsum is simply dummy text of the <br />printing and typesetting industry. Lorem Ipsum <br/>has been the industry's standard <br />dummy text ever since the 1500s, <br />when an unknown printer took a galley of type and <br /> scrambled it to make a type specimen book.</h1>
            </div>
            <div>
                <h1 className='text-[24px] font-bold '>Company</h1>
                <h1 className='text-[#A1A1AA]'>About Us</h1>
                <h1 className='text-[#A1A1AA]'>Our Mission</h1>
                <h1 className='text-[#A1A1AA]'>Contact Sales</h1>
            </div>
            <div>
                <h1 className='text-[24px] font-bold '>Services</h1>
                <h1 className='text-[#A1A1AA]'>Products & Services</h1>
                <h1 className='text-[#A1A1AA]'>Customer Stories</h1>
                <h1 className='text-[#A1A1AA]'>Download Apps</h1>
            </div>
            <div>
                <h1 className='text-[24px] font-bold '>Information</h1>
                <h1 className='text-[#A1A1AA]'>Privacy Policy</h1>
                <h1 className='text-[#A1A1AA]'>Terms & Conditions</h1>
                <h1 className='text-[#A1A1AA]'>Join Us</h1>
            </div>
            <div>
                <h1 className='text-[24px] font-bold '>Social Links</h1>
                <h1 className='text-[#A1A1AA] flex items-center'><img src={x} alt="" />@CS — Ticket System</h1>
                <h1 className='text-[#A1A1AA] flex items-center'><img src={ln} alt="" />@CS — Ticket System</h1>
                <h1 className='text-[#A1A1AA] flex items-center'><img src={f} alt="" />@CS — Ticket System</h1>
                <h1 className='text-[#A1A1AA] flex items-center'><img src={m} alt="" />support@cst.com</h1>
            </div>
            </div>
            <div className='text-center'>
                © 2025 CS — Ticket System. All rights reserved.
            </div>
        </div>
    );
};

export default Footer;