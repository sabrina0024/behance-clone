import {productData} from "../../staticData";
import ProductCard from "../ProductCard";

const FirstCardGrid = () => {
    return (
            <div className="container mx-auto">
                <div className="grid grid-cols-4 gap-5">
                    {productData?.map((product) => <ProductCard key={product.id} product={product}/>)}
                </div>
            </div>
    );
};

export default FirstCardGrid;