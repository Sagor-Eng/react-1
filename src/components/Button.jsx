const Button = ({ btnTxt, className }) => {
  return (
    <button
      className={`bg-pink-300 px-3 py-2 rounded-2xl hover:bg-purple-500 ${className}`}
    >
      {btnTxt}
    </button>
  );
};

export default Button;