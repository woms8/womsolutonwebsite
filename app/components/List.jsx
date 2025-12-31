export default function List({ items }) {
  return (
   <ul className="space-y-4 max-w-md mx-auto">
  <li className="flex items-start gap-3">
    <span className="mt-1 text-blue-500">
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
        <path
          fillRule="evenodd"
          d="M16.707 5.293a1 1 0 010 1.414L9 14.414l-3.707-3.707a1 1 0 011.414-1.414L9 11.586l6.293-6.293a1 1 0 011.414 0z"
          clipRule="evenodd"
        />
      </svg>
    </span>
    <span className="text-gray-700">
      High-quality, responsive design that looks great on all devices.
    </span>
  </li>

  <li className="flex items-start gap-3">
    <span className="mt-1 text-blue-500">
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
        <path
          fillRule="evenodd"
          d="M16.707 5.293a1 1 0 010 1.414L9 14.414l-3.707-3.707a1 1 0 011.414-1.414L9 11.586l6.293-6.293a1 1 0 011.414 0z"
          clipRule="evenodd"
        />
      </svg>
    </span>
    <span className="text-gray-700">
      Easily customizable components using Tailwind CSS and React.
    </span>
  </li>

  <li className="flex items-start gap-3">
    <span className="mt-1 text-blue-500">
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
        <path
          fillRule="evenodd"
          d="M16.707 5.293a1 1 0 010 1.414L9 14.414l-3.707-3.707a1 1 0 011.414-1.414L9 11.586l6.293-6.293a1 1 0 011.414 0z"
          clipRule="evenodd"
        />
      </svg>
    </span>
    <span className="text-gray-700">
      Clean, readable layout with spacing and icons for clarity.
    </span>
  </li>
</ul>

  );
}