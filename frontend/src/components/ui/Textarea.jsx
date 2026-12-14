const Textarea = ({ label, error, id, className = '', ...rest }) => {
  return (
    <div className={className}>
      {label && (
        <label htmlFor={id} className="label">
          {label}
        </label>
      )}
      <textarea id={id} className="input-field resize-none" {...rest} />
      {error && <p className="mt-1.5 text-xs text-rose-400">{error}</p>}
    </div>
  );
};

export default Textarea;
