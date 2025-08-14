interface CarouselComponentProps {
  images?: Array<{ src: string; alt: string; caption?: string }>;
  autoplay?: boolean;
  margin?: string;
  isSelected?: boolean;
  onClick?: () => void;
}

export function CarouselComponent({ 
  images = [
    { src: 'https://via.placeholder.com/400x200', alt: 'Image 1', caption: 'First slide' },
    { src: 'https://via.placeholder.com/400x200', alt: 'Image 2', caption: 'Second slide' }
  ],
  autoplay = false,
  margin = '10px 0',
  isSelected = false,
  onClick
}: CarouselComponentProps) {
  return (
    <div 
      className={`cursor-pointer transition-all duration-200 hover:bg-blue-50 ${
        isSelected ? 'ring-2 ring-blue-500 bg-blue-50' : ''
      }`}
      style={{ margin, padding: '8px' }}
      onClick={onClick}
      data-testid="carousel-component"
    >
      <div className="relative bg-slate-100 rounded overflow-hidden">
        {images.length > 0 && images[0].src ? (
          <div className="relative">
            <img 
              src={images[0].src} 
              alt={images[0].alt}
              className="w-full h-48 object-cover"
            />
            {images[0].caption && (
              <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white p-2 text-sm">
                {images[0].caption}
              </div>
            )}
          </div>
        ) : (
          <div className="aspect-video flex items-center justify-center">
            <div className="text-center">
              <i className="fas fa-images text-4xl text-slate-400 mb-2"></i>
              <p className="text-slate-600">Image Carousel</p>
              <p className="text-sm text-slate-500">{images.length} images</p>
            </div>
          </div>
        )}
        
        {/* Carousel Controls */}
        <button className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 rounded-full p-2 shadow hover:bg-opacity-100">
          <i className="fas fa-chevron-left text-slate-600"></i>
        </button>
        <button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 rounded-full p-2 shadow hover:bg-opacity-100">
          <i className="fas fa-chevron-right text-slate-600"></i>
        </button>
        
        {/* Dots Indicator */}
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-1">
          {images.map((_, index) => (
            <div 
              key={index}
              className={`w-2 h-2 rounded-full cursor-pointer ${
                index === 0 ? 'bg-white' : 'bg-white bg-opacity-50'
              }`}
            />
          ))}
        </div>
        
        {autoplay && (
          <div className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded">
            Auto
          </div>
        )}
      </div>
      <div className="mt-2 text-xs text-amber-600 flex items-center">
        <i className="fas fa-bolt mr-1"></i>
        AMP Carousel Component
      </div>
    </div>
  );
}
