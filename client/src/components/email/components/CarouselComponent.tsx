interface CarouselComponentProps {
  images?: Array<{ src: string; alt: string; caption?: string }>;
}

export function CarouselComponent({ 
  images = [
    { src: 'https://via.placeholder.com/400x200', alt: 'Image 1', caption: 'First slide' },
    { src: 'https://via.placeholder.com/400x200', alt: 'Image 2', caption: 'Second slide' },
    { src: 'https://via.placeholder.com/400x200', alt: 'Image 3', caption: 'Third slide' }
  ]
}: CarouselComponentProps) {
  return (
    <div className="p-4" data-testid="carousel-component">
      <div className="relative bg-slate-100 rounded overflow-hidden">
        <div className="aspect-video flex items-center justify-center">
          <div className="text-center">
            <i className="fas fa-images text-4xl text-slate-400 mb-2"></i>
            <p className="text-slate-600">Image Carousel</p>
            <p className="text-sm text-slate-500">{images.length} images</p>
          </div>
        </div>
        
        {/* Carousel Controls */}
        <button className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 rounded-full p-2 shadow">
          <i className="fas fa-chevron-left text-slate-600"></i>
        </button>
        <button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 rounded-full p-2 shadow">
          <i className="fas fa-chevron-right text-slate-600"></i>
        </button>
        
        {/* Dots Indicator */}
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-1">
          {images.map((_, index) => (
            <div 
              key={index}
              className={`w-2 h-2 rounded-full ${index === 0 ? 'bg-white' : 'bg-white bg-opacity-50'}`}
            />
          ))}
        </div>
      </div>
      <div className="mt-2 text-xs text-amber-600 flex items-center">
        <i className="fas fa-bolt mr-1"></i>
        AMP Carousel Component
      </div>
    </div>
  );
}
