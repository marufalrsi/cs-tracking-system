import  'react';

const Navbar = () => {
    return (
        <div>
            <div className="navbar bg-base-100 shadow-sm">
  <div className="navbar-start">
    <a className="btn btn-ghost text-xl">CS — Ticket System</a>
  </div>
    <div className="hidden md:flex lg:navbar-end gap-6">
    <h1>Home</h1>
    <h1>FAQ</h1>
    <h1>Changelog</h1>
    <h1>Blog</h1>
    <h1>Download</h1>
    <h1>Contact</h1>
    <a className="btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white">+ New Ticket</a>

    </div>
  </div>
</div>
    );
};

export default Navbar;