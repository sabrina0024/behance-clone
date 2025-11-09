const Footer = () => {
    return (
        <footer className="border-t border-t-[#ECECEC] py-4">
            <div className="container mx-auto">
                <div className="flex justify-between">
                    <div className="flex gap-5">
                        <div className="flex gap-8">
                            <button className="flex gap-2">
                                <span className="text-[#696969] font-semibold">More Behance</span>
                                <img src="./chevron-down.svg" alt="" />
                                <span className='h-5 w-0.5 bg-gray-300 my-1 ml-4'></span>
                            </button>
                            <button className="flex gap-2">
                                <span className="text-[#696969] font-semibold">English</span>
                                <img src="./chevron-down.svg" alt="" />
                                <span className='h-5 w-0.5 bg-gray-300 my-1 ml-4'></span>
                            </button>
                        </div>
                        <div className="flex gap-4">
                            <a href="#" className="text-[#696969] font-semibold">TOU</a>
                            <a href="#" className="text-[#696969] font-semibold">Privacy</a>
                            <a href="#" className="text-[#696969] font-semibold">Community</a>
                            <a href="#" className="text-[#696969] font-semibold">Help</a>
                            <a href="#" className="text-[#696969] font-semibold">Cookie preferences</a>
                            <a href="#" className="text-[#696969] font-semibold">Do not sell or share my personal information</a>
                        </div>
                    </div>
                    {/* adobe logo */}
                    <div className="flex items-center">
                        <img src="./adb.png" alt="" />
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;