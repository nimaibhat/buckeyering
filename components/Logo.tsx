export default function Logo({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <div className="absolute inset-0 rounded-full bg-scarlet" />      {/* Outer scarlet */}
      <div className="absolute inset-2 rounded-full bg-background" />   {/* White ring */}
      <div className="absolute inset-3 rounded-full bg-scarlet" />      {/* Inner scarlet */}
      <div className="absolute inset-[14px] rounded-full bg-background" /> {/* Center hole */}
    </div>
  );
}

