import {adData} from "../../staticData";
import AdvertisementCard from "./AdvertisementCard";
 
const AdvertisementCardGrid = ()=> {
    return(
        <div className="grid grid-cols-4 gap-4">
            {adData?.map((items)=> <AdvertisementCard items={items} key={items.id}/>)}
        </div>
    );
};

export default AdvertisementCardGrid;