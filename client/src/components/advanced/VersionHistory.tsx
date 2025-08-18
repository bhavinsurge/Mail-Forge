import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useEmailEditor } from '@/hooks/use-email-editor';
import { EmailTemplate } from '@/types/email';

interface VersionHistoryProps {
  onClose: () => void;
}

interface VersionEntry {
  id: string;
  version: number;
  timestamp: Date;
  author: string;
  changes: string[];
  template: EmailTemplate;
  type: 'auto' | 'manual';
}

const SAMPLE_VERSIONS: VersionEntry[] = [
  {
    id: 'v1',
    version: 1,
    timestamp: new Date(Date.now() - 5 * 60 * 1000), // 5 minutes ago
    author: 'Demo User',
    changes: ['Added welcome text component', 'Inserted company logo'],
    template: {
      name: 'Current Template',
      subject: 'Welcome!',
      preheader: 'Welcome to our platform',
      content: [],
      isAMP: false
    },
    type: 'auto'
  },
  {
    id: 'v2',
    version: 2,
    timestamp: new Date(Date.now() - 15 * 60 * 1000), // 15 minutes ago
    author: 'Demo User',
    changes: ['Updated button styling', 'Changed color scheme'],
    template: {
      name: 'Current Template',
      subject: 'Welcome!',
      preheader: 'Welcome to our platform',
      content: [],
      isAMP: false
    },
    type: 'manual'
  },
  {
    id: 'v3',
    version: 3,
    timestamp: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
    author: 'Demo User',
    changes: ['Added footer with social links', 'Inserted promotional banner'],
    template: {
      name: 'Current Template',
      subject: 'Welcome!',
      preheader: 'Welcome to our platform',
      content: [],
      isAMP: false
    },
    type: 'auto'
  },
  {
    id: 'v4',
    version: 4,
    timestamp: new Date(Date.now() - 60 * 60 * 1000), // 1 hour ago
    author: 'Demo User',
    changes: ['Initial template creation'],
    template: {
      name: 'Current Template',
      subject: 'Welcome!',
      preheader: 'Welcome to our platform',
      content: [],
      isAMP: false
    },
    type: 'manual'
  }
];

export function VersionHistory({ onClose }: VersionHistoryProps) {
  const [versions] = useState<VersionEntry[]>(SAMPLE_VERSIONS);
  const [selectedVersion, setSelectedVersion] = useState<VersionEntry | null>(null);
  const { setCurrentTemplate } = useEmailEditor();

  const formatTimestamp = (timestamp: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - timestamp.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} minutes ago`;
    if (diffHours < 24) return `${diffHours} hours ago`;
    return `${diffDays} days ago`;
  };

  const handleRestoreVersion = (version: VersionEntry) => {
    setCurrentTemplate(version.template);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-full max-w-4xl h-[80vh] flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-slate-200">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-slate-800">Version History</h2>
              <p className="text-slate-600">View and restore previous versions of your template</p>
            </div>
            <Button variant="ghost" onClick={onClose} data-testid="button-close-version-history">
              <i className="fas fa-times"></i>
            </Button>
          </div>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* Versions List */}
          <div className="w-1/3 border-r border-slate-200">
            <ScrollArea className="h-full">
              <div className="p-4 space-y-3">
                {versions.map((version, index) => (
                  <Card 
                    key={version.id}
                    className={`cursor-pointer transition-colors ${
                      selectedVersion?.id === version.id ? 'ring-2 ring-blue-500' : 'hover:bg-slate-50'
                    }`}
                    onClick={() => setSelectedVersion(version)}
                  >
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-sm">
                          Version {versions.length - index}
                          {index === 0 && (
                            <Badge className="ml-2" variant="default">Current</Badge>
                          )}
                        </CardTitle>
                        <Badge variant={version.type === 'auto' ? 'secondary' : 'outline'}>
                          {version.type === 'auto' ? 'Auto-save' : 'Manual'}
                        </Badge>
                      </div>
                      <CardDescription className="text-xs">
                        {formatTimestamp(version.timestamp)} • by {version.author}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="space-y-1">
                        {version.changes.slice(0, 2).map((change, changeIndex) => (
                          <p key={changeIndex} className="text-xs text-slate-600">
                            • {change}
                          </p>
                        ))}
                        {version.changes.length > 2 && (
                          <p className="text-xs text-slate-400">
                            +{version.changes.length - 2} more changes
                          </p>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </ScrollArea>
          </div>

          {/* Version Details */}
          <div className="flex-1 flex flex-col">
            {selectedVersion ? (
              <>
                <div className="p-6 border-b border-slate-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold">
                        Version {versions.length - versions.indexOf(selectedVersion)}
                      </h3>
                      <p className="text-sm text-slate-600">
                        {formatTimestamp(selectedVersion.timestamp)} • by {selectedVersion.author}
                      </p>
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">
                        <i className="fas fa-eye mr-1"></i>
                        Preview
                      </Button>
                      <Button 
                        size="sm"
                        onClick={() => handleRestoreVersion(selectedVersion)}
                        data-testid="button-restore-version"
                      >
                        <i className="fas fa-undo mr-1"></i>
                        Restore
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="flex-1 p-6">
                  <div className="mb-6">
                    <h4 className="font-medium mb-3">Changes in this version:</h4>
                    <div className="space-y-2">
                      {selectedVersion.changes.map((change, index) => (
                        <div key={index} className="flex items-start space-x-2">
                          <i className="fas fa-edit text-green-500 mt-1 text-xs"></i>
                          <span className="text-sm text-slate-700">{change}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Separator className="my-6" />

                  <div>
                    <h4 className="font-medium mb-3">Template Properties:</h4>
                    <div className="space-y-3">
                      <div>
                        <label className="text-sm font-medium text-slate-600">Subject:</label>
                        <p className="text-sm text-slate-800">{selectedVersion.template.subject}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-slate-600">Preheader:</label>
                        <p className="text-sm text-slate-800">{selectedVersion.template.preheader}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-slate-600">Components:</label>
                        <p className="text-sm text-slate-800">
                          {selectedVersion.template.content.length} components
                        </p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-slate-600">Type:</label>
                        <p className="text-sm text-slate-800">
                          {selectedVersion.template.isAMP ? 'AMP Email' : 'Standard HTML'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center">
                <div className="text-center">
                  <i className="fas fa-history text-4xl text-slate-300 mb-4"></i>
                  <p className="text-slate-500">Select a version to view details</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}