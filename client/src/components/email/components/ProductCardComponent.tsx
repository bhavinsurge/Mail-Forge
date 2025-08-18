import { EmailComponent } from '../EmailComponent';

interface ProductCardProps {
  productName: string;
  productImage: string;
  originalPrice: string;
  salePrice: string;
  currency: string;
  ctaText: string;
  ctaUrl: string;
  backgroundColor: string;
  borderRadius: number;
  showBadge: boolean;
  badgeText: string;
  badgeColor: string;
  showRating: boolean;
  rating: number;
  reviewCount: number;
  padding: number;
  imageHeight: number;
}

export function ProductCardComponent({
  productName = 'Premium Product',
  productImage = 'https://via.placeholder.com/300x200/3b82f6/ffffff?text=Product',
  originalPrice = '99.99',
  salePrice = '79.99',
  currency = '$',
  ctaText = 'Shop Now',
  ctaUrl = '#',
  backgroundColor = '#ffffff',
  borderRadius = 12,
  showBadge = true,
  badgeText = 'SALE',
  badgeColor = '#ef4444',
  showRating = true,
  rating = 4.5,
  reviewCount = 128,
  padding = 20,
  imageHeight = 200
}: Partial<ProductCardProps>) {

  const cardStyle = {
    backgroundColor,
    borderRadius: `${borderRadius}px`,
    padding: `${padding}px`,
    border: '1px solid #e5e7eb',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    maxWidth: '300px',
    margin: '0 auto',
    fontFamily: 'Arial, sans-serif'
  };

  const imageContainerStyle = {
    position: 'relative' as const,
    marginBottom: '15px'
  };

  const imageStyle = {
    width: '100%',
    height: `${imageHeight}px`,
    objectFit: 'cover' as const,
    borderRadius: `${borderRadius * 0.7}px`
  };

  const badgeStyle = {
    position: 'absolute' as const,
    top: '10px',
    right: '10px',
    backgroundColor: badgeColor,
    color: 'white',
    padding: '4px 8px',
    borderRadius: '4px',
    fontSize: '12px',
    fontWeight: 'bold'
  };

  const titleStyle = {
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: '10px',
    lineHeight: '1.3'
  };

  const priceContainerStyle = {
    marginBottom: '15px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  };

  const salePriceStyle = {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#059669'
  };

  const originalPriceStyle = {
    fontSize: '16px',
    color: '#6b7280',
    textDecoration: 'line-through'
  };

  const ratingStyle = {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '15px',
    fontSize: '14px',
    color: '#6b7280'
  };

  const ctaStyle = {
    backgroundColor: '#3b82f6',
    color: 'white',
    padding: '12px 24px',
    borderRadius: '6px',
    textDecoration: 'none',
    display: 'inline-block',
    width: '100%',
    textAlign: 'center' as const,
    fontWeight: 'bold',
    border: 'none',
    cursor: 'pointer'
  };

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push('★');
    }
    if (hasHalfStar) {
      stars.push('☆');
    }
    for (let i = stars.length; i < 5; i++) {
      stars.push('☆');
    }
    
    return stars.join('');
  };

  return (
    <div style={cardStyle}>
        <div style={imageContainerStyle}>
          <img src={productImage} alt={productName} style={imageStyle} />
          {showBadge && (
            <div style={badgeStyle}>
              {badgeText}
            </div>
          )}
        </div>
        
        <div style={titleStyle}>
          {productName}
        </div>
        
        {showRating && (
          <div style={ratingStyle}>
            <span style={{ color: '#fbbf24', marginRight: '5px' }}>
              {renderStars(rating)}
            </span>
            <span>{rating} ({reviewCount} reviews)</span>
          </div>
        )}
        
        <div style={priceContainerStyle}>
          <span style={salePriceStyle}>
            {currency}{salePrice}
          </span>
          {originalPrice !== salePrice && (
            <span style={originalPriceStyle}>
              {currency}{originalPrice}
            </span>
          )}
        </div>
        
        <a href={ctaUrl} style={ctaStyle}>
          {ctaText}
        </a>
      </div>
  );
}