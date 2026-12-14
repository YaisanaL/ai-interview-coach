const Card = ({ children, className = '', ...rest }) => {
  return (
    <div className={`glass-card p-6 ${className}`} {...rest}>
      {children}
    </div>
  );
};

export default Card;
