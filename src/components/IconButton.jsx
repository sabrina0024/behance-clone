const IconButton = ({ Tag = "button", border, children }) => {
    return (
        <Tag className={`flex items-center outline-0 gap-2 py-2 px-5 rounded-full ${border ? 'border border-[#E8E8E8]':'border border-transparent'}`}
        >
            {children}
        </Tag>
    );
};

export default IconButton;