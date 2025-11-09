import {postData} from "../../staticData";
import PostCard from "./PostCard";

const PostCardGrid = () => {
    return (
            <div className="container mx-auto">
                <div className="grid grid-cols-4 gap-5">
                    {postData?.map((product) => <PostCard key={product.id} product={product}/>)}
                </div>
            </div>
    );
};

export default PostCardGrid;