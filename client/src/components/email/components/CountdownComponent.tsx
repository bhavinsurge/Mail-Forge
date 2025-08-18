import { EmailComponent } from '../EmailComponent';

interface CountdownProps {
  targetDate: string;
  timezone: string;
  layout: 'horizontal' | 'vertical' | 'circular';
  showDays: boolean;
  showHours: boolean;
  showMinutes: boolean;
  showSeconds: boolean;
  backgroundColor: string;
  textColor: string;
  numberColor: string;
  borderRadius: number;
  fontSize: number;
  fontFamily: string;
  borderColor: string;
  borderWidth: number;
  padding: number;
}

export function CountdownComponent({ 
  targetDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
  timezone = 'UTC',
  layout = 'horizontal',
  showDays = true,
  showHours = true,
  showMinutes = true,
  showSeconds = true,
  backgroundColor = '#ffffff',
  textColor = '#333333',
  numberColor = '#3b82f6',
  borderRadius = 8,
  fontSize = 16,
  fontFamily = 'Arial, sans-serif',
  borderColor = '#e5e7eb',
  borderWidth = 1,
  padding = 20
}: Partial<CountdownProps>) {
  
  const calculateTimeLeft = () => {
    const difference = new Date(targetDate).getTime() - new Date().getTime();
    
    if (difference > 0) {
      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60)
      };
    }
    
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  };

  const timeLeft = calculateTimeLeft();

  const containerStyle = {
    backgroundColor,
    color: textColor,
    borderRadius: `${borderRadius}px`,
    border: `${borderWidth}px solid ${borderColor}`,
    padding: `${padding}px`,
    fontFamily,
    fontSize: `${fontSize}px`,
    textAlign: 'center' as const,
    maxWidth: '100%'
  };

  const timeUnitStyle = {
    display: layout === 'horizontal' ? 'inline-block' : 'block',
    margin: layout === 'horizontal' ? '0 10px' : '10px 0',
    textAlign: 'center' as const
  };

  const numberStyle = {
    display: 'block',
    fontSize: `${fontSize * 1.5}px`,
    fontWeight: 'bold',
    color: numberColor,
    lineHeight: '1.2'
  };

  const labelStyle = {
    display: 'block',
    fontSize: `${fontSize * 0.8}px`,
    color: textColor,
    marginTop: '5px',
    textTransform: 'uppercase' as const
  };

  return (
    <div style={containerStyle}>
        <div style={{ 
          display: layout === 'horizontal' ? 'flex' : 'block',
          justifyContent: 'center',
          alignItems: 'center',
          flexWrap: 'wrap'
        }}>
          {showDays && (
            <div style={timeUnitStyle}>
              <span style={numberStyle}>{timeLeft.days.toString().padStart(2, '0')}</span>
              <span style={labelStyle}>Days</span>
            </div>
          )}
          {showHours && (
            <div style={timeUnitStyle}>
              <span style={numberStyle}>{timeLeft.hours.toString().padStart(2, '0')}</span>
              <span style={labelStyle}>Hours</span>
            </div>
          )}
          {showMinutes && (
            <div style={timeUnitStyle}>
              <span style={numberStyle}>{timeLeft.minutes.toString().padStart(2, '0')}</span>
              <span style={labelStyle}>Minutes</span>
            </div>
          )}
          {showSeconds && (
            <div style={timeUnitStyle}>
              <span style={numberStyle}>{timeLeft.seconds.toString().padStart(2, '0')}</span>
              <span style={labelStyle}>Seconds</span>
            </div>
          )}
        </div>
        <div style={{ marginTop: '15px', fontSize: `${fontSize * 0.9}px` }}>
          ⚡ Limited Time Offer!
        </div>
      </div>
  );
}