export function MapSection() {
  return (
    <section className="h-[500px] w-full relative">
      <iframe 
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3648.438258212133!2d90.3892433153634!3d23.87405098452877!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c410650f0001%3A0x6d9e0e0e0e0e0e0e!2sUttara%2C%20Dhaka!5e0!3m2!1sen!2sbd!4v1620000000000!5m2!1sen!2sbd" 
        width="100%" 
        height="100%" 
        style={{ border: 0 }} 
        allowFullScreen={true} 
        loading="lazy"
        title="RS Attires Sourcing Location"
      />
      <div className="absolute top-10 left-10 bg-white p-6 shadow-xl rounded-lg hidden md:block max-w-xs">
        <h3 className="font-bold text-lg mb-2">RS Attires Sourcing Ltd</h3>
        <p className="text-sm text-gray-600">
          House no 47, Flat no A4, Road no 14, Sector 13, Uttara, Dhaka-1230, Bangladesh.
        </p>
        <div className="mt-4 text-blue-600 font-bold text-sm cursor-pointer hover:underline">
          View larger map
        </div>
      </div>
    </section>
  );
}
