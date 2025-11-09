import IconButtonFilter from "./IconButtonFilter";
import Dropdown from "./Dropdown";

const FilterBar = () => {
    return (
        <section className="border-b border-b-[#ECECEC] pb-6">
            <div className="container mx-auto">
                <div className="flex gap-3 justify-between">
                    <div className="flex items-center gap-4">
                        <IconButtonFilter>
                            <img src="./icon1.svg" alt="icon1" />
                            <span>Creative Fields</span>
                            <span>
                                <img src="./chevron-down.svg" alt="" />
                            </span>
                        </IconButtonFilter>

                        <IconButtonFilter>
                            <img src="./icon2.png" alt="icon1" />
                            <span>Tools</span>
                            <span>
                                <img src="./chevron-down.svg" alt="" />
                            </span>
                        </IconButtonFilter>

                        <IconButtonFilter>
                            <img src="./icon3.png" alt="icon1" />
                            <span>Color</span>
                            <span>
                                <img src="./chevron-down.svg" alt="" />
                            </span>
                        </IconButtonFilter>

                        <IconButtonFilter>
                            <img src="./icon4.png" alt="icon1" />
                            <span>Location</span>
                            <span>
                                <img src="./chevron-down.svg" alt="" />
                            </span>
                        </IconButtonFilter>

                        <IconButtonFilter>
                            <img src="./icon5.png" alt="icon1" />
                            <span>Schools</span>
                            <span>
                                <img src="./chevron-down.svg" alt="" />
                            </span>
                        </IconButtonFilter>

                        <IconButtonFilter>
                            <img src="./icon6.png" alt="icon1" />
                            <span>Assets</span>
                            <span>
                                <img src="./chevron-down.svg" alt="" />
                            </span>
                        </IconButtonFilter>

                        <IconButtonFilter>
                            <img src="./icon7.png" alt="icon1" />
                            <span>Subscriptions</span>
                            <span>
                                <img src="./chevron-down.svg" alt="" />
                            </span>
                        </IconButtonFilter>
                    </div>

                    <Dropdown>
                        <span className="text-[#696969]">Sort</span>
                        <span className="flex">
                            <span className="mr-1.5">Recommended</span>
                            <img src="./chevron-down.svg" alt="chevron" />
                        </span>
                    </Dropdown>
                </div>
            </div>
        </section>
    );
};

export default FilterBar;