interface TimerComponentProps {
  endDate?: string;
  title?: string;
}

export function TimerComponent({ 
  endDate = '2024-12-31T23:59:59',
  title = 'Limited Time Offer!'
}: TimerComponentProps) {
  return (
    <div className="p-4 text-center" data-testid="timer-component">
      <h3 className="text-lg font-semibold text-slate-800 mb-4">{title}</h3>
      <div className="flex justify-center space-x-4">
        <div className="bg-slate-800 text-white rounded p-3 min-w-16">
          <div className="text-2xl font-bold">05</div>
          <div className="text-xs">DAYS</div>
        </div>
        <div className="bg-slate-800 text-white rounded p-3 min-w-16">
          <div className="text-2xl font-bold">14</div>
          <div className="text-xs">HOURS</div>
        </div>
        <div className="bg-slate-800 text-white rounded p-3 min-w-16">
          <div className="text-2xl font-bold">30</div>
          <div className="text-xs">MINS</div>
        </div>
        <div className="bg-slate-800 text-white rounded p-3 min-w-16">
          <div className="text-2xl font-bold">45</div>
          <div className="text-xs">SECS</div>
        </div>
      </div>
      <div className="mt-2 text-xs text-amber-600 flex items-center justify-center">
        <i className="fas fa-bolt mr-1"></i>
        AMP Timer Component
      </div>
    </div>
  );
}
