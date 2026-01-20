export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#0B1320' }}>
      <div className="text-center">
        <div className="inline-block">
          <div 
            className="w-8 h-8 border-2 border-[#C9A24D] border-t-transparent rounded-full animate-spin"
          ></div>
        </div>
      </div>
    </div>
  );
}
