import { EmailComponent } from '../EmailComponent';

interface TestimonialProps {
  testimonialText: string;
  authorName: string;
  authorTitle: string;
  authorCompany: string;
  authorImage: string;
  backgroundColor: string;
  textColor: string;
  authorColor: string;
  quoteColor: string;
  borderRadius: number;
  padding: number;
  fontSize: number;
  fontFamily: string;
  showQuotes: boolean;
  layout: 'left' | 'center' | 'right';
  showRating: boolean;
  rating: number;
}

export function TestimonialComponent({
  testimonialText = "This product has completely transformed our workflow. The results speak for themselves!",
  authorName = "John Smith",
  authorTitle = "CEO",
  authorCompany = "Tech Solutions Inc.",
  authorImage = "https://via.placeholder.com/60x60/3b82f6/ffffff?text=JS",
  backgroundColor = '#f8fafc',
  textColor = '#1f2937',
  authorColor = '#6b7280',
  quoteColor = '#3b82f6',
  borderRadius = 12,
  padding = 24,
  fontSize = 16,
  fontFamily = 'Arial, sans-serif',
  showQuotes = true,
  layout = 'center',
  showRating = true,
  rating = 5
}: Partial<TestimonialProps>) {

  const containerStyle = {
    backgroundColor,
    borderRadius: `${borderRadius}px`,
    padding: `${padding}px`,
    maxWidth: '600px',
    margin: '0 auto',
    fontFamily,
    textAlign: layout,
    border: '1px solid #e5e7eb'
  };

  const quoteStyle = {
    fontSize: `${fontSize * 3}px`,
    color: quoteColor,
    lineHeight: '1',
    opacity: 0.3
  };

  const testimonialStyle = {
    fontSize: `${fontSize}px`,
    color: textColor,
    lineHeight: '1.6',
    margin: showQuotes ? '10px 0 20px 0' : '0 0 20px 0',
    fontStyle: 'italic'
  };

  const authorContainerStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: layout === 'center' ? 'center' : layout === 'right' ? 'flex-end' : 'flex-start',
    gap: '12px',
    marginTop: '20px'
  };

  const authorImageStyle = {
    width: '60px',
    height: '60px',
    borderRadius: '50%',
    objectFit: 'cover' as const
  };

  const authorInfoStyle = {
    textAlign: 'left' as const
  };

  const authorNameStyle = {
    fontSize: `${fontSize}px`,
    fontWeight: 'bold',
    color: textColor,
    margin: '0 0 4px 0'
  };

  const authorDetailsStyle = {
    fontSize: `${fontSize * 0.9}px`,
    color: authorColor,
    margin: '0'
  };

  const ratingStyle = {
    color: '#fbbf24',
    fontSize: `${fontSize}px`,
    marginBottom: '10px'
  };

  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(i < rating ? '★' : '☆');
    }
    return stars.join('');
  };

  return (
    <div style={containerStyle}>
        {showQuotes && (
          <div style={quoteStyle}>
            "
          </div>
        )}
        
        {showRating && (
          <div style={ratingStyle}>
            {renderStars(rating)}
          </div>
        )}
        
        <div style={testimonialStyle}>
          {testimonialText}
        </div>
        
        <div style={authorContainerStyle}>
          <img src={authorImage} alt={authorName} style={authorImageStyle} />
          <div style={authorInfoStyle}>
            <div style={authorNameStyle}>
              {authorName}
            </div>
            <div style={authorDetailsStyle}>
              {authorTitle}
              {authorCompany && ` at ${authorCompany}`}
            </div>
          </div>
        </div>
      </div>
  );
}