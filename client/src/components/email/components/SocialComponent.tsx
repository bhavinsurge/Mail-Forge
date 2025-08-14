interface SocialComponentProps {
  platforms?: string[];
  size?: string;
  spacing?: string;
  margin?: string;
  isSelected?: boolean;
  onClick?: () => void;
}

export function SocialComponent({ 
  platforms = ['facebook', 'twitter', 'instagram'], 
  size = '40px',
  spacing = '10px',
  margin = '10px 0',
  isSelected = false,
  onClick
}: SocialComponentProps) {
  const socialIcons = {
    facebook: { icon: 'fab fa-facebook-f', color: '#1877F2', url: 'https://facebook.com' },
    twitter: { icon: 'fab fa-twitter', color: '#1DA1F2', url: 'https://twitter.com' },
    instagram: { icon: 'fab fa-instagram', color: '#E4405F', url: 'https://instagram.com' },
    linkedin: { icon: 'fab fa-linkedin-in', color: '#0A66C2', url: 'https://linkedin.com' },
    youtube: { icon: 'fab fa-youtube', color: '#FF0000', url: 'https://youtube.com' },
    tiktok: { icon: 'fab fa-tiktok', color: '#000000', url: 'https://tiktok.com' },
    pinterest: { icon: 'fab fa-pinterest', color: '#bd081c', url: 'https://pinterest.com' },
  };

  return (
    <div 
      className={`cursor-pointer transition-all duration-200 hover:bg-blue-50 text-center ${
        isSelected ? 'ring-2 ring-blue-500 bg-blue-50' : ''
      }`}
      style={{ margin, padding: '8px' }}
      onClick={onClick}
      data-testid="social-component"
    >
      <div 
        className="flex justify-center items-center flex-wrap"
        style={{ gap: spacing }}
      >
        {platforms.map((platform) => {
          const social = socialIcons[platform as keyof typeof socialIcons];
          if (!social) return null;
          
          return (
            <a
              key={platform}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{ 
                width: size, 
                height: size,
                backgroundColor: social.color,
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                textDecoration: 'none',
                transition: 'transform 0.2s',
                fontSize: `calc(${size} * 0.5)`
              }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
              data-testid={`social-link-${platform}`}
            >
              <i className={social.icon}></i>
            </a>
          );
        })}
      </div>
    </div>
  );
}
