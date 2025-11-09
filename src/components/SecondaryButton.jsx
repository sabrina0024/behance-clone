
const SecondaryButton = ({ Tag="button", active, children }) => {
  return (
    <Tag
      className={`px-3 py-2 rounded-full font-bold ${active ? "bg-black text-white" : "bg-none text-black"}`}
    >
      {children}
    </Tag>
  );
};

export default SecondaryButton;