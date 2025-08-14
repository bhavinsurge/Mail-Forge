interface ImageComponentProps {
  src?: string;
  alt?: string;
  width?: string;
  height?: string;
  margin?: string;
  isSelected?: boolean;
  onClick?: () => void;
}

export function ImageComponent({ 
  src = '', 
  alt = 'Image', 
  width = '100%', 
  height = 'auto',
  margin = '10px 0',
  isSelected = false,
  onClick
}: ImageComponentProps) {
  return (
    <div 
      className={`cursor-pointer transition-all duration-200 hover:bg-blue-50 ${
        isSelected ? 'ring-2 ring-blue-500 bg-blue-50' : ''
      }`}
      style={{ margin, padding: '8px' }}
      onClick={onClick}
      data-testid="image-component"
    >
      {src ? (
        <img 
          src={src} 
          alt={alt} 
          style={{ width, height }}
          className="max-w-full block"
        />
      ) : (
        <div 
          className="bg-slate-100 border-2 border-dashed border-slate-300 flex items-center justify-center text-slate-500"
          style={{ width, height: height === 'auto' ? '200px' : height }}
        >
          <div className="text-center">
            <i className="fas fa-image text-3xl mb-2"></i>
            <p>Click to add image</p>
          </div>
        </div>
      )}
    </div>
  );
}
