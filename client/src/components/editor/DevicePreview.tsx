import { Button } from '@/components/ui/button';
import { useEmailEditor } from '@/hooks/use-email-editor';

interface DevicePreviewProps {
  emailEditor: ReturnType<typeof useEmailEditor>;
}

export function DevicePreview({ emailEditor }: DevicePreviewProps) {
  const { currentDevice, devices, setCurrentDevice } = emailEditor;

  return (
    <div className="flex items-center bg-slate-100 rounded-lg p-1">
      {devices.map((device) => (
        <Button
          key={device.id}
          variant={currentDevice.id === device.id ? "default" : "ghost"}
          size="sm"
          className={`px-3 py-1.5 text-sm ${
            currentDevice.id === device.id 
              ? 'bg-white text-slate-700 shadow-sm' 
              : 'text-slate-600'
          }`}
          onClick={() => setCurrentDevice(device)}
          data-testid={`button-device-${device.id}`}
        >
          <i className={`${device.icon} mr-1`}></i>
          {device.name}
        </Button>
      ))}
    </div>
  );
}
