const Button = ({ Tag = "button", primary = true, secondary, children }) => {
    return (
        <Tag className={`py-2.5 px-5 rounded-full  ${secondary? 'text-primary':'text-white'} 
        ${secondary ? 'bg-secondary  border border-[#DEE8FF]':'bg-primary border border-primary'}`}
        >
            {children}
        </Tag>
    );
};

export default Button;