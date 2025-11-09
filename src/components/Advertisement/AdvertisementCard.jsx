const AdvertisementCard = ({ items }) => {
    const {image, Title, description, appIcon } = items;
    return (
        <section>
            <div className="cursor-pointer">
                <div className="grid grid-cols-1 gap-7">
                    {/* image container */}
                    <div>
                        <img src={image} alt="image" className="bg-cover bg-no-repeat bg-center w-full h-full" />
                    </div>
                    {/* image content */}
                    <div className="grid grid-cols-[40px_1fr] gap-3">
                        {/* icon */}
                        <div className="w-9 h-9 overflow-hidden">
                            <img src={appIcon} alt="icon" />
                        </div>
                        {/* content */}
                        <div className="block gap-1.5">
                            <h3 className="font-bold text-[13px] text-black19">
                                {Title}
                                </h3>
                            <p className="font-normal text-[12px] text-[#696969] pr-10"> 
                                {description}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AdvertisementCard;