export function Joystick() {
  return (
    <div
      aria-label="Movement joystick"
      className="absolute bottom-4 left-4 md:bottom-8 md:left-8 w-28 h-28 md:w-32 md:h-32 bg-black/40 rounded-full flex items-center justify-center backdrop-blur-sm ring-2 ring-primary/50 z-20"
    >
      <div className="w-14 h-14 md:w-16 md:h-16 bg-primary rounded-full shadow-lg"></div>
    </div>
  );
}
