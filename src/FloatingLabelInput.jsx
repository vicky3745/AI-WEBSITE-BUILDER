import React from 'react';

const FloatingLabelInput = ({ label, ...props }) => {
  const [isFocused, setIsFocused] = React.useState(false);
  const { value } = props;

  const labelClass = `absolute left-3 transition-all duration-300 pointer-events-none ${
    isFocused || value ? 'top-2 text-xs text-gray-500' : 'top-1/2 -translate-y-1/2 text-gray-500'
  }`;

  return (
    <div className="relative">
      <input
        {...props}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        className="w-full px-3 py-4 border border-gray-300 rounded-lg text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-gray-800 focus:border-gray-800"
      />
      <label htmlFor={props.id} className={labelClass}>
        {label}
      </label>
    </div>
  );
};

export default FloatingLabelInput;