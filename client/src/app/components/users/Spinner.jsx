export default function Spinner({ size = 100, color = "#2563eb", text = "" }) {

  return (

    <div className="fixed inset-0 z-[9999] flex items-center justify-center backdrop-grayscale p-4">

      <div className="flex flex-col items-center justify-center gap-3">
        <div
          className="animate-spin rounded-full"
          style={{ width: size, height: size,  boxShadow: `inset -5px 5px 3px -1px ${color}`,}}
          role="status"
          aria-label="Loading"
        />
        {text && <p className="text-sm text-gray-500">{text}</p>}
      </div>
      
    </div>

  );
}