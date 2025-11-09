const Dropdown = ({Tag = "button", children})=> {
    return(
        <Tag className={`flex flex-col items-start`}>
            {children}
        </Tag>
    );
};

export default Dropdown;