interface VideoComponentProps {
  url?: string;
  poster?: string;
  width?: string;
  height?: string;
  margin?: string;
  isSelected?: boolean;
  onClick?: () => void;
}

export function VideoComponent({ 
  url = '',
  poster = '',
  width = '100%',
  height = '315px',
  margin = '10px 0',
  isSelected = false,
  onClick
}: VideoComponentProps) {
  const getVideoId = (url: string) => {
    const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/);
    return match ? match[1] : null;
  };

  const videoId = getVideoId(url);

  return (
    <div 
      className={`cursor-pointer transition-all duration-200 hover:bg-blue-50 ${
        isSelected ? 'ring-2 ring-blue-500 bg-blue-50' : ''
      }`}
      style={{ margin, padding: '8px' }}
      onClick={onClick}
      data-testid="video-component"
    >
      {url && videoId ? (
        <div style={{ width, height, position: 'relative' }}>
          <iframe
            width="100%"
            height="100%"
            src={`https://www.youtube.com/embed/${videoId}`}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{ borderRadius: '6px' }}
          />
        </div>
      ) : (
        <div 
          className="border-2 border-dashed border-gray-300 flex items-center justify-center bg-gray-50"
          style={{ width, height, borderRadius: '6px' }}
        >
          <div className="text-center text-gray-500">
            <i className="fas fa-play-circle text-4xl mb-2"></i>
            <p className="text-sm">Add YouTube video URL</p>
            <p className="text-xs text-gray-400">Supports YouTube links</p>
          </div>
        </div>
      )}
    </div>
  );
}