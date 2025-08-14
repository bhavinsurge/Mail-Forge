interface SocialComponentProps {
  platforms?: string[];
  size?: string;
  spacing?: string;
}

export function SocialComponent({ 
  platforms = ['facebook', 'twitter', 'instagram'], 
  size = '40px',
  spacing = '10px'
}: SocialComponentProps) {
  const socialIcons = {
    facebook: { icon: 'fab fa-facebook-f', color: '#1877F2' },
    twitter: { icon: 'fab fa-twitter', color: '#1DA1F2' },
    instagram: { icon: 'fab fa-instagram', color: '#E4405F' },
    linkedin: { icon: 'fab fa-linkedin-in', color: '#0A66C2' },
    youtube: { icon: 'fab fa-youtube', color: '#FF0000' },
  };

  return (
    <div className="p-4 text-center">
      <div 
        className="flex justify-center items-center"
        style={{ gap: spacing }}
        data-testid="social-component"
      >
        {platforms.map((platform) => {
          const social = socialIcons[platform as keyof typeof socialIcons];
          if (!social) return null;
          
          return (
            <a
              key={platform}
              href="#"
              style={{ 
                width: size, 
                height: size,
                backgroundColor: social.color,
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                textDecoration: 'none'
              }}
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
