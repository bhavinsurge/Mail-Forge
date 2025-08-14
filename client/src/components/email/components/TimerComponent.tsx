interface TimerComponentProps {
  endDate?: string;
  title?: string;
  backgroundColor?: string;
  textColor?: string;
  margin?: string;
  isSelected?: boolean;
  onClick?: () => void;
}

export function TimerComponent({ 
  endDate = '2024-12-31T23:59:59',
  title = 'Limited Time Offer!',
  backgroundColor = '#1f2937',
  textColor = '#ffffff',
  margin = '10px 0',
  isSelected = false,
  onClick
}: TimerComponentProps) {
  // Calculate remaining time (mock calculation for display)
  const timeLeft = {
    days: '05',
    hours: '14',
    minutes: '30',
    seconds: '45'
  };

  return (
    <div 
      className={`cursor-pointer transition-all duration-200 hover:bg-blue-50 text-center ${
        isSelected ? 'ring-2 ring-blue-500 bg-blue-50' : ''
      }`}
      style={{ margin, padding: '8px' }}
      onClick={onClick}
      data-testid="timer-component"
    >
      <div 
        className="rounded-lg p-6"
        style={{ backgroundColor, color: textColor }}
      >
        <h3 className="text-lg font-semibold mb-4">{title}</h3>
        <div className="flex justify-center space-x-2 sm:space-x-4">
          <div className="bg-black bg-opacity-20 rounded p-2 sm:p-3 min-w-12 sm:min-w-16">
            <div className="text-xl sm:text-2xl font-bold">{timeLeft.days}</div>
            <div className="text-xs">DAYS</div>
          </div>
          <div className="bg-black bg-opacity-20 rounded p-2 sm:p-3 min-w-12 sm:min-w-16">
            <div className="text-xl sm:text-2xl font-bold">{timeLeft.hours}</div>
            <div className="text-xs">HOURS</div>
          </div>
          <div className="bg-black bg-opacity-20 rounded p-2 sm:p-3 min-w-12 sm:min-w-16">
            <div className="text-xl sm:text-2xl font-bold">{timeLeft.minutes}</div>
            <div className="text-xs">MINS</div>
          </div>
          <div className="bg-black bg-opacity-20 rounded p-2 sm:p-3 min-w-12 sm:min-w-16">
            <div className="text-xl sm:text-2xl font-bold">{timeLeft.seconds}</div>
            <div className="text-xs">SECS</div>
          </div>
        </div>
      </div>
      <div className="mt-2 text-xs text-amber-600 flex items-center justify-center">
        <i className="fas fa-bolt mr-1"></i>
        AMP Timer Component
      </div>
    </div>
  );
}
