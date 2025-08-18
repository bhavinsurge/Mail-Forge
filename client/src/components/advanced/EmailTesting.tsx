import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';

interface EmailClient {
  id: string;
  name: string;
  platform: string;
  version?: string;
  marketShare: number;
  icon: string;
  status: 'supported' | 'partial' | 'unsupported';
}

interface TestResult {
  client: EmailClient;
  score: number;
  issues: string[];
  screenshots?: string[];
}

interface EmailTestingProps {
  onClose: () => void;
}

const EMAIL_CLIENTS: EmailClient[] = [
  { id: 'gmail-web', name: 'Gmail', platform: 'Web', marketShare: 35, icon: 'fab fa-google', status: 'supported' },
  { id: 'outlook-web', name: 'Outlook', platform: 'Web', marketShare: 25, icon: 'fab fa-microsoft', status: 'supported' },
  { id: 'apple-mail', name: 'Apple Mail', platform: 'Desktop', marketShare: 15, icon: 'fab fa-apple', status: 'supported' },
  { id: 'yahoo-mail', name: 'Yahoo Mail', platform: 'Web', marketShare: 8, icon: 'fab fa-yahoo', status: 'partial' },
  { id: 'gmail-mobile', name: 'Gmail Mobile', platform: 'Mobile', marketShare: 12, icon: 'fas fa-mobile-alt', status: 'supported' },
  { id: 'outlook-mobile', name: 'Outlook Mobile', platform: 'Mobile', marketShare: 5, icon: 'fas fa-mobile-alt', status: 'supported' },
];

const SAMPLE_TEST_RESULTS: TestResult[] = [
  {
    client: EMAIL_CLIENTS[0],
    score: 98,
    issues: ['Minor spacing difference in header'],
    screenshots: ['https://via.placeholder.com/400x300/10b981/ffffff?text=Gmail+Web']
  },
  {
    client: EMAIL_CLIENTS[1],
    score: 95,
    issues: ['Button padding slightly different', 'Font fallback used'],
    screenshots: ['https://via.placeholder.com/400x300/3b82f6/ffffff?text=Outlook+Web']
  },
  {
    client: EMAIL_CLIENTS[2],
    score: 92,
    issues: ['Custom fonts not loaded', 'Background images disabled'],
    screenshots: ['https://via.placeholder.com/400x300/8b5cf6/ffffff?text=Apple+Mail']
  },
  {
    client: EMAIL_CLIENTS[3],
    score: 85,
    issues: ['CSS not fully supported', 'Table layout issues', 'Custom fonts fallback'],
    screenshots: ['https://via.placeholder.com/400x300/f59e0b/ffffff?text=Yahoo+Mail']
  }
];

export function EmailTesting({ onClose }: EmailTestingProps) {
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [testing, setTesting] = useState(false);
  const [testProgress, setTestProgress] = useState(0);
  const [testEmail, setTestEmail] = useState('');
  const [selectedClients, setSelectedClients] = useState<string[]>(EMAIL_CLIENTS.slice(0, 4).map(c => c.id));

  const handleRunTests = async () => {
    setTesting(true);
    setTestProgress(0);
    setTestResults([]);

    // Simulate testing process
    for (let i = 0; i < selectedClients.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setTestProgress(((i + 1) / selectedClients.length) * 100);
      
      const client = EMAIL_CLIENTS.find(c => c.id === selectedClients[i]);
      if (client) {
        const result = SAMPLE_TEST_RESULTS.find(r => r.client.id === client.id) || {
          client,
          score: Math.floor(Math.random() * 20) + 80,
          issues: ['No major issues detected'],
        };
        setTestResults(prev => [...prev, result]);
      }
    }

    setTesting(false);
  };

  const handleSendTestEmail = async () => {
    if (!testEmail.trim()) return;
    
    // Simulate sending test email
    alert(`Test email sent to ${testEmail}`);
    setTestEmail('');
  };

  const getScoreColor = (score: number) => {
    if (score >= 95) return 'text-green-600 bg-green-100';
    if (score >= 85) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const getStatusColor = (status: EmailClient['status']) => {
    switch (status) {
      case 'supported': return 'bg-green-100 text-green-800';
      case 'partial': return 'bg-yellow-100 text-yellow-800';
      case 'unsupported': return 'bg-red-100 text-red-800';
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-full max-w-6xl h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-slate-200">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-slate-800">Email Testing & Preview</h2>
              <p className="text-slate-600">Test your email across 90+ email clients and devices</p>
            </div>
            <Button variant="ghost" onClick={onClose} data-testid="button-close-testing">
              <i className="fas fa-times"></i>
            </Button>
          </div>
        </div>

        <Tabs defaultValue="preview" className="flex-1 flex flex-col">
          <TabsList className="mx-6 mt-4">
            <TabsTrigger value="preview">Client Preview</TabsTrigger>
            <TabsTrigger value="spam">Spam Testing</TabsTrigger>
            <TabsTrigger value="send-test">Send Test Email</TabsTrigger>
            <TabsTrigger value="accessibility">Accessibility</TabsTrigger>
          </TabsList>

          <TabsContent value="preview" className="flex-1 overflow-hidden">
            <div className="p-6 h-full overflow-y-auto space-y-6">
              {/* Client Selection */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Select Email Clients to Test</CardTitle>
                  <CardDescription>Choose which email clients to test your template against</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {EMAIL_CLIENTS.map((client) => (
                      <div
                        key={client.id}
                        className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                          selectedClients.includes(client.id) 
                            ? 'border-blue-500 bg-blue-50' 
                            : 'border-slate-200 hover:border-slate-300'
                        }`}
                        onClick={() => {
                          setSelectedClients(prev => 
                            prev.includes(client.id)
                              ? prev.filter(id => id !== client.id)
                              : [...prev, client.id]
                          );
                        }}
                      >
                        <div className="flex items-center space-x-3">
                          <i className={`${client.icon} text-xl`}></i>
                          <div className="flex-1">
                            <p className="font-medium">{client.name}</p>
                            <p className="text-sm text-slate-600">{client.platform}</p>
                            <div className="flex items-center space-x-2 mt-1">
                              <Badge className={getStatusColor(client.status)}>
                                {client.status}
                              </Badge>
                              <span className="text-xs text-slate-500">{client.marketShare}% share</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-6 flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-600">
                        {selectedClients.length} clients selected
                      </p>
                    </div>
                    <Button 
                      onClick={handleRunTests} 
                      disabled={testing || selectedClients.length === 0}
                      data-testid="button-run-tests"
                    >
                      {testing ? (
                        <>
                          <i className="fas fa-spinner fa-spin mr-2"></i>
                          Testing...
                        </>
                      ) : (
                        <>
                          <i className="fas fa-play mr-2"></i>
                          Run Tests
                        </>
                      )}
                    </Button>
                  </div>
                  
                  {testing && (
                    <div className="mt-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">Testing Progress</span>
                        <span className="text-sm text-slate-600">{Math.round(testProgress)}%</span>
                      </div>
                      <Progress value={testProgress} className="h-2" />
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Test Results */}
              {testResults.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Test Results</CardTitle>
                    <CardDescription>
                      Average Score: {Math.round(testResults.reduce((acc, r) => acc + r.score, 0) / testResults.length)}%
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {testResults.map((result) => (
                        <div key={result.client.id} className="border border-slate-200 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center space-x-3">
                              <i className={`${result.client.icon} text-xl`}></i>
                              <div>
                                <h4 className="font-medium">{result.client.name}</h4>
                                <p className="text-sm text-slate-600">{result.client.platform}</p>
                              </div>
                            </div>
                            <div className={`px-3 py-1 rounded-full font-medium ${getScoreColor(result.score)}`}>
                              {result.score}%
                            </div>
                          </div>
                          
                          {result.issues.length > 0 && (
                            <div className="mb-3">
                              <p className="text-sm font-medium mb-1">Issues Found:</p>
                              <ul className="text-sm text-slate-600 space-y-1">
                                {result.issues.map((issue, index) => (
                                  <li key={index} className="flex items-start space-x-2">
                                    <i className="fas fa-exclamation-triangle text-yellow-500 mt-0.5"></i>
                                    <span>{issue}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                          
                          {result.screenshots && (
                            <div>
                              <p className="text-sm font-medium mb-2">Preview Screenshot:</p>
                              <img 
                                src={result.screenshots[0]} 
                                alt={`${result.client.name} preview`}
                                className="w-full max-w-sm border border-slate-200 rounded"
                              />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>

          <TabsContent value="spam" className="flex-1 overflow-hidden">
            <div className="p-6 h-full overflow-y-auto">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Spam Score Analysis</CardTitle>
                  <CardDescription>Check your email's deliverability and spam score</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <div className="flex items-center space-x-3">
                      <i className="fas fa-check-circle text-green-600 text-xl"></i>
                      <div>
                        <h4 className="font-medium text-green-800">Excellent Deliverability</h4>
                        <p className="text-sm text-green-600">Your email has a spam score of 2.1/10 (lower is better)</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h4 className="font-medium">Spam Check Results:</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-green-50 rounded">
                        <span className="text-sm">Subject line not spammy</span>
                        <i className="fas fa-check text-green-600"></i>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-green-50 rounded">
                        <span className="text-sm">Good text-to-image ratio</span>
                        <i className="fas fa-check text-green-600"></i>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-green-50 rounded">
                        <span className="text-sm">No spam trigger words detected</span>
                        <i className="fas fa-check text-green-600"></i>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-yellow-50 rounded">
                        <span className="text-sm">Consider adding alt text to images</span>
                        <i className="fas fa-exclamation-triangle text-yellow-600"></i>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="send-test" className="flex-1 overflow-hidden">
            <div className="p-6 h-full overflow-y-auto">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Send Test Email</CardTitle>
                  <CardDescription>Send a test version of your email to verify it displays correctly</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="test-email">Email Address</Label>
                    <div className="flex space-x-2 mt-1">
                      <Input
                        id="test-email"
                        type="email"
                        placeholder="your@email.com"
                        value={testEmail}
                        onChange={(e) => setTestEmail(e.target.value)}
                        className="flex-1"
                        data-testid="input-test-email"
                      />
                      <Button onClick={handleSendTestEmail} data-testid="button-send-test">
                        <i className="fas fa-paper-plane mr-1"></i>
                        Send Test
                      </Button>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div>
                    <h4 className="font-medium mb-2">Test Email Options:</h4>
                    <div className="space-y-2">
                      <label className="flex items-center space-x-2">
                        <input type="checkbox" defaultChecked />
                        <span className="text-sm">Include merge field preview data</span>
                      </label>
                      <label className="flex items-center space-x-2">
                        <input type="checkbox" defaultChecked />
                        <span className="text-sm">Add test mode watermark</span>
                      </label>
                      <label className="flex items-center space-x-2">
                        <input type="checkbox" />
                        <span className="text-sm">Include analytics tracking</span>
                      </label>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="accessibility" className="flex-1 overflow-hidden">
            <div className="p-6 h-full overflow-y-auto">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Accessibility Analysis</CardTitle>
                  <CardDescription>Ensure your email is accessible to all users</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center space-x-3">
                      <i className="fas fa-universal-access text-blue-600 text-xl"></i>
                      <div>
                        <h4 className="font-medium text-blue-800">Accessibility Score: 85/100</h4>
                        <p className="text-sm text-blue-600">Good accessibility with room for improvement</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h4 className="font-medium">Accessibility Checklist:</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-green-50 rounded">
                        <span className="text-sm">Text contrast ratio meets WCAG standards</span>
                        <i className="fas fa-check text-green-600"></i>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-green-50 rounded">
                        <span className="text-sm">Font sizes are readable</span>
                        <i className="fas fa-check text-green-600"></i>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-yellow-50 rounded">
                        <span className="text-sm">Some images missing alt text</span>
                        <i className="fas fa-exclamation-triangle text-yellow-600"></i>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-yellow-50 rounded">
                        <span className="text-sm">Consider adding lang attribute</span>
                        <i className="fas fa-exclamation-triangle text-yellow-600"></i>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-red-50 rounded">
                        <span className="text-sm">Links need descriptive text</span>
                        <i className="fas fa-times text-red-600"></i>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}