import React from 'react';
import { Link } from "react-router";

const Nav = () => {
    return (
        <div className=' bg-green-600  '>
            <div className=' max-w-11/12 mx-auto flex py-2 justify-between items-center '>
                <div className='text-3xl font-medium text-white'>
                    <h1>toytopia</h1>
                </div>
                <div className=' flex items-center'>
                    <ul className=' flex items-center'>
                        <li><Link className='text-xl  text-white'>Home</Link></li>
                        <li><Link className='text-xl ml-3 text-white'>My Profile</Link></li>
                    </ul>

                    <div className="w-10 h-10 rounded-full overflow-hidden ml-12">
                        <img
                            src="https://img.daisyui.com/images/profile/demo/yellingcat@192.webp"
                            alt="User Avatar"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Nav;