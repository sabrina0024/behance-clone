import AdvertisementCardGrid from "./AdvertisementCardGrid"

const AdvertisementSection = () => {
    return (
        <section className="py-9 bg-[#F2F2F2]">
            <div className="container mx-auto">
                <div className="flex gap-12.5">
                    {/* Left Grid */}
                    <div className="">
                        <h2 className="pb-4 font-bold text-[20px] text-black19">Create with Creative Cloud</h2>
                        <p className="pb-10 font-semibold text-[14px] text-black19 pr-9">
                            Whatever you want to create, Adobe Creative Cloud has what you need to make it <span>amazing.</span>
                        </p>
                        <div>
                            <button className="bg-primary text-white font-bold text-sm px-5 py-2.5 rounded-full">See all plans</button>
                        </div>
                    </div>
                    {/* Right Grid */}
                    <div>
                        <AdvertisementCardGrid />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AdvertisementSection;