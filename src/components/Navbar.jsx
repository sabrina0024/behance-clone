import Button from "./Button.jsx";
import IconButton from "./IconButton.jsx";

const Navbar = ()=>{
    return(
        <nav className="py-3 border-b border-b-[#ECECEC]">
            <div className="container mx-auto">
                <div className="flex justify-between items-center gap-5">
                    <div>
                        <a href="#">
                            <img src="./logo.svg" alt="logo" />
                        </a>
                    </div>
                    <div className="flex-1">
                        <ul className="flex items-center gap-2">
                            <li><a href="#" className="font-[18px] font-bold text-black19">For You</a></li>
                            <li><a href="#" className="font-[18px] font-bold text-black19">Discover</a></li>
                            <li><a href="#" className="font-[18px] font-bold text-black19">Livestreams</a></li>
                            <li><a href="#" className="font-[18px] font-bold text-black19">Hire</a></li>
                            <li><a href="#" className="font-[18px] font-bold text-black19">Jobs</a></li>
                        </ul>
                    </div>
                    <div className="flex items-center gap-3">
                        <Button Tag="a" secondary>Log In</Button>
                        <Button Tag="a" >Sign Up</Button>

                        <span className='h-7 w-0.5 bg-gray-300'></span>

                        <IconButton border>
                            <img src="./cc.png" alt="" />
                        </IconButton>

                        <IconButton>
                            <img src="./adb.png" alt="" />
                        </IconButton>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;