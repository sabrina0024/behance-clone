import SecondaryButton from "./SecondaryButton";
import Search from "./Search";

const SecondaryMenu = () => {
    return (
        <section className="mt-6.5 pb-6">
            <div className="container mx-auto">
            <div className="grid grid-cols-[1fr_auto]">
                <Search />
                <div className="flex gap-2 px-4.5 py-2  bg-[#F9F9F9] border border-[#CCCCCC] rounded-r-full">
                    <SecondaryButton active>Projects</SecondaryButton>
                    <SecondaryButton>Images</SecondaryButton>
                    <SecondaryButton>Prototypes</SecondaryButton>
                    <SecondaryButton>Streams</SecondaryButton>
                    <SecondaryButton>People</SecondaryButton>
                    <SecondaryButton>Moodboards</SecondaryButton>
                </div>
            </div>
        </div>
        </section>
    );
};

export default SecondaryMenu;