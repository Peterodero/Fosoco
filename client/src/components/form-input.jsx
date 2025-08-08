"use client"


export default function FormInput({
  type,
  name,
  placeholder,
  id,
  label,
  onChange,
  onBlur,
  value,
  error,
}) {
  return (
    <div className="mb-4">
      <label htmlFor={id} className="block text-sm font-medium text-gray-700">
        {label}
      </label>
      <div className="mt-1">
        <input
          type={type}
          name={name}
          id={id}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          className={`block w-full appearance-none rounded-md border px-3 py-2 shadow-sm focus:outline-none sm:text-sm ${
            error
              ? "border-red-300 focus:border-red-500 focus:ring-red-500"
              : "border-gray-300 focus:border-purple-500 focus:ring-purple-500"
          }`}
        />
        {error && typeof error === "string" && <p className="mt-1 text-sm text-red-600">{error}</p>}
      </div>
    </div>
  )
}
