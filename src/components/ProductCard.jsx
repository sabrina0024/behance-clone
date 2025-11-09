import like from "../assets/images/like.svg"
import eye from "../assets/images/eye.svg"

const ProductCard = ({ product }) => {
    const {image, title, studio, likes, views } = product;

    return (
        <section className="py-8">
            <div className="container mx-auto cursor-pointer">
                {/* image */}
                <div className="overflow-hidden">
                    <img src={image} alt={title} className="bg-cover bg-no-repeat bg-center w-full h-full" />
                </div>
                {/* image-content */}
                <div className="mt-2 flex justify-between">
                    <div className="">
                        {/* title */}
                        <h3 className="font-bold text-black19 text-sm/[18px]">
                            {title}
                        </h3>
                        {/* studio */}
                        <p className="text-xs text-black19 pt-1">
                            {studio}
                        </p>
                    </div>

                    {/* likes and views */}
                    <div className="flex items-center gap-3.5 ">
                        <div className="flex items-center gap-1">
                                    <img src={like} alt={likes} />
                            <span className="font-bold text-black19">{likes}</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <img src={eye} alt={views} />
                            <span className="font-bold text-black19">{views}</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProductCard;