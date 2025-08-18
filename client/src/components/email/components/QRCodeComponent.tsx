import { EmailComponent } from '../EmailComponent';

interface QRCodeProps {
  url: string;
  size: number;
  backgroundColor: string;
  foregroundColor: string;
  borderRadius: number;
  margin: number;
  showLabel: boolean;
  labelText: string;
  labelColor: string;
  labelSize: number;
  errorCorrectionLevel: 'L' | 'M' | 'Q' | 'H';
}

export function QRCodeComponent({
  url = 'https://example.com',
  size = 150,
  backgroundColor = '#ffffff',
  foregroundColor = '#000000',
  borderRadius = 8,
  margin = 10,
  showLabel = true,
  labelText = 'Scan to visit website',
  labelColor = '#6b7280',
  labelSize = 14,
  errorCorrectionLevel = 'M'
}: Partial<QRCodeProps>) {

  // Generate QR code URL using a service like qr-server.com
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(url)}&bgcolor=${backgroundColor.replace('#', '')}&color=${foregroundColor.replace('#', '')}&ecc=${errorCorrectionLevel}&margin=${margin}`;

  const containerStyle = {
    textAlign: 'center' as const,
    padding: '20px',
    fontFamily: 'Arial, sans-serif'
  };

  const qrImageStyle = {
    borderRadius: `${borderRadius}px`,
    border: '1px solid #e5e7eb',
    maxWidth: '100%',
    height: 'auto'
  };

  const labelStyle = {
    marginTop: '10px',
    fontSize: `${labelSize}px`,
    color: labelColor,
    fontWeight: '500'
  };

  const instructionStyle = {
    marginTop: '8px',
    fontSize: `${labelSize - 2}px`,
    color: '#9ca3af',
    fontStyle: 'italic'
  };

  return (
    <div style={containerStyle}>
        <img 
          src={qrCodeUrl} 
          alt={`QR Code for ${url}`}
          style={qrImageStyle}
          width={size}
          height={size}
        />
        
        {showLabel && (
          <div>
            <div style={labelStyle}>
              {labelText}
            </div>
            <div style={instructionStyle}>
              Point your camera at the QR code
            </div>
          </div>
        )}
      </div>
  );
}