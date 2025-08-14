interface ImageComponentProps {
  src?: string;
  alt?: string;
  width?: string;
  height?: string;
}

export function ImageComponent({ 
  src = '', 
  alt = 'Image', 
  width = '100%', 
  height = 'auto' 
}: ImageComponentProps) {
  if (!src) {
    return (
      <div 
        className="bg-slate-100 border-2 border-dashed border-slate-300 flex items-center justify-center text-slate-500"
        style={{ width, height: height === 'auto' ? '200px' : height }}
        data-testid="image-component-placeholder"
      >
        <div className="text-center">
          <i className="fas fa-image text-3xl mb-2"></i>
          <p>Click to add image</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4">
      <img 
        src={src} 
        alt={alt} 
        style={{ width, height }}
        className="max-w-full"
        data-testid="image-component"
      />
    </div>
  );
}
