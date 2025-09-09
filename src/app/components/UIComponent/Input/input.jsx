'use client';
export default function Input({ label, name, type = "text", placeholder, value, onChange, onBlur, error, touched, maxLength }) { 
  return (
    <div className="mb-4">
      <label className="block text-sm text-gray-700 font-medium mb-1">
        {label}
      </label>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        value={value ?? ""}
        onChange={onChange}
        onBlur={onBlur}
        maxLength={maxLength}
        className={`w-full border px-4 h-[46px] py-2 rounded-md focus:outline-none focus:ring bg-white ${
          error && touched ? 'border-red-500' : 'border-gray-300'
        }`}
      />
      {error && touched && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
}
