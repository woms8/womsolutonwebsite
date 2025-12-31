export default function Map() {
  return (
    <div className="w-full h-[400px] rounded-xl overflow-hidden shadow-lg">
      <iframe
        title="map"
        src="https://www.google.com/maps?q=Delhi,India&output=embed"
        className="w-full h-full border-0"
        loading="lazy"
      ></iframe>
    </div>
  );
}
