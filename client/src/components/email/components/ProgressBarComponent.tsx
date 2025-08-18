import { EmailComponent } from '../EmailComponent';

interface ProgressBarProps {
  progress: number;
  label: string;
  showPercentage: boolean;
  backgroundColor: string;
  fillColor: string;
  height: number;
  borderRadius: number;
  textColor: string;
  fontSize: number;
  fontFamily: string;
  animated: boolean;
  striped: boolean;
}

export function ProgressBarComponent({
  progress = 75,
  label = 'Campaign Progress',
  showPercentage = true,
  backgroundColor = '#e5e7eb',
  fillColor = '#3b82f6',
  height = 24,
  borderRadius = 12,
  textColor = '#1f2937',
  fontSize = 14,
  fontFamily = 'Arial, sans-serif',
  animated = false,
  striped = false
}: Partial<ProgressBarProps>) {

  // Ensure progress is between 0 and 100
  const normalizedProgress = Math.max(0, Math.min(100, progress));

  const containerStyle = {
    width: '100%',
    fontFamily,
    margin: '10px 0'
  };

  const labelStyle = {
    fontSize: `${fontSize}px`,
    color: textColor,
    marginBottom: '8px',
    fontWeight: '500'
  };

  const progressContainerStyle = {
    width: '100%',
    height: `${height}px`,
    backgroundColor,
    borderRadius: `${borderRadius}px`,
    overflow: 'hidden',
    position: 'relative' as const,
    border: '1px solid rgba(0,0,0,0.1)'
  };

  const progressFillStyle = {
    width: `${normalizedProgress}%`,
    height: '100%',
    backgroundColor: fillColor,
    borderRadius: `${borderRadius}px`,
    transition: animated ? 'width 1s ease-in-out' : 'none',
    background: striped 
      ? `repeating-linear-gradient(45deg, ${fillColor}, ${fillColor} 10px, rgba(255,255,255,0.2) 10px, rgba(255,255,255,0.2) 20px)`
      : fillColor,
    animation: animated && striped ? 'progressStripes 1s linear infinite' : 'none'
  };

  const percentageStyle = {
    position: 'absolute' as const,
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    fontSize: `${fontSize - 2}px`,
    fontWeight: 'bold',
    color: normalizedProgress > 50 ? 'white' : textColor,
    textShadow: normalizedProgress > 50 ? '1px 1px 2px rgba(0,0,0,0.3)' : 'none'
  };

  const milestoneStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: '8px',
    fontSize: `${fontSize - 2}px`,
    color: '#6b7280'
  };

  return (
    <div style={containerStyle}>
        {label && (
          <div style={labelStyle}>
            {label}
          </div>
        )}
        
        <div style={progressContainerStyle}>
          <div style={progressFillStyle}></div>
          {showPercentage && (
            <div style={percentageStyle}>
              {normalizedProgress}%
            </div>
          )}
        </div>
        
        <div style={milestoneStyle}>
          <span>0%</span>
          <span>50%</span>
          <span>100%</span>
        </div>
        
        <style>
          {`
            @keyframes progressStripes {
              0% { background-position: 0 0; }
              100% { background-position: 40px 0; }
            }
          `}
        </style>
      </div>
  );
}