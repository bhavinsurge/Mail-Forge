import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface TeamMember {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'owner' | 'editor' | 'viewer' | 'commenter';
  status: 'online' | 'offline' | 'away';
  lastActive: Date;
}

interface Comment {
  id: string;
  author: TeamMember;
  content: string;
  timestamp: Date;
  componentId?: string;
  resolved: boolean;
  replies: Comment[];
}

interface TeamCollaborationProps {
  onClose: () => void;
}

const SAMPLE_TEAM_MEMBERS: TeamMember[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@company.com',
    role: 'owner',
    status: 'online',
    lastActive: new Date()
  },
  {
    id: '2',
    name: 'Sarah Smith',
    email: 'sarah@company.com',
    role: 'editor',
    status: 'online',
    lastActive: new Date(Date.now() - 5 * 60 * 1000)
  },
  {
    id: '3',
    name: 'Mike Johnson',
    email: 'mike@company.com',
    role: 'viewer',
    status: 'away',
    lastActive: new Date(Date.now() - 30 * 60 * 1000)
  }
];

const SAMPLE_COMMENTS: Comment[] = [
  {
    id: '1',
    author: SAMPLE_TEAM_MEMBERS[1],
    content: 'The heading text needs to be more prominent. Can we increase the font size?',
    timestamp: new Date(Date.now() - 10 * 60 * 1000),
    componentId: 'text-component-1',
    resolved: false,
    replies: [
      {
        id: '1-1',
        author: SAMPLE_TEAM_MEMBERS[0],
        content: 'Good point! I\'ll update it to 24px.',
        timestamp: new Date(Date.now() - 5 * 60 * 1000),
        resolved: false,
        replies: []
      }
    ]
  },
  {
    id: '2',
    author: SAMPLE_TEAM_MEMBERS[2],
    content: 'Love the color scheme! This looks great.',
    timestamp: new Date(Date.now() - 20 * 60 * 1000),
    resolved: true,
    replies: []
  }
];

export function TeamCollaboration({ onClose }: TeamCollaborationProps) {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(SAMPLE_TEAM_MEMBERS);
  const [comments, setComments] = useState<Comment[]>(SAMPLE_COMMENTS);
  const [newMemberEmail, setNewMemberEmail] = useState('');
  const [newMemberRole, setNewMemberRole] = useState<TeamMember['role']>('viewer');
  const [newComment, setNewComment] = useState('');

  const handleInviteMember = () => {
    if (!newMemberEmail.trim()) return;

    const newMember: TeamMember = {
      id: Date.now().toString(),
      name: newMemberEmail.split('@')[0],
      email: newMemberEmail,
      role: newMemberRole,
      status: 'offline',
      lastActive: new Date()
    };

    setTeamMembers(prev => [...prev, newMember]);
    setNewMemberEmail('');
    setNewMemberRole('viewer');
  };

  const handleAddComment = () => {
    if (!newComment.trim()) return;

    const comment: Comment = {
      id: Date.now().toString(),
      author: SAMPLE_TEAM_MEMBERS[0], // Current user
      content: newComment,
      timestamp: new Date(),
      resolved: false,
      replies: []
    };

    setComments(prev => [comment, ...prev]);
    setNewComment('');
  };

  const getRoleColor = (role: TeamMember['role']) => {
    switch (role) {
      case 'owner': return 'bg-red-100 text-red-800';
      case 'editor': return 'bg-blue-100 text-blue-800';
      case 'commenter': return 'bg-green-100 text-green-800';
      case 'viewer': return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIndicator = (status: TeamMember['status']) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'away': return 'bg-yellow-500';
      case 'offline': return 'bg-gray-400';
    }
  };

  const formatTimestamp = (timestamp: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - timestamp.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    return `${Math.floor(diffMins / 60)}h ago`;
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-full max-w-4xl h-[80vh] flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-slate-200">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-slate-800">Team Collaboration</h2>
              <p className="text-slate-600">Manage team members and collaborate in real-time</p>
            </div>
            <Button variant="ghost" onClick={onClose} data-testid="button-close-collaboration">
              <i className="fas fa-times"></i>
            </Button>
          </div>
        </div>

        <Tabs defaultValue="members" className="flex-1 flex flex-col">
          <TabsList className="mx-6 mt-4">
            <TabsTrigger value="members">Team Members</TabsTrigger>
            <TabsTrigger value="comments">Comments & Feedback</TabsTrigger>
            <TabsTrigger value="activity">Activity Log</TabsTrigger>
          </TabsList>

          <TabsContent value="members" className="flex-1 overflow-hidden">
            <div className="p-6 h-full overflow-y-auto space-y-6">
              {/* Invite New Member */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Invite Team Member</CardTitle>
                  <CardDescription>Add new team members to collaborate on this template</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex space-x-4">
                    <div className="flex-1">
                      <Label htmlFor="member-email">Email Address</Label>
                      <Input
                        id="member-email"
                        type="email"
                        placeholder="teammate@company.com"
                        value={newMemberEmail}
                        onChange={(e) => setNewMemberEmail(e.target.value)}
                        data-testid="input-member-email"
                      />
                    </div>
                    <div className="w-32">
                      <Label>Role</Label>
                      <Select value={newMemberRole} onValueChange={(value) => setNewMemberRole(value as TeamMember['role'])}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="viewer">Viewer</SelectItem>
                          <SelectItem value="commenter">Commenter</SelectItem>
                          <SelectItem value="editor">Editor</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex items-end">
                      <Button onClick={handleInviteMember} data-testid="button-invite-member">
                        <i className="fas fa-plus mr-1"></i>
                        Invite
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Team Members List */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Current Team Members</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {teamMembers.map((member) => (
                      <div key={member.id} className="flex items-center justify-between p-3 border border-slate-200 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="relative">
                            <Avatar className="h-10 w-10">
                              <AvatarImage src={member.avatar} />
                              <AvatarFallback>{member.name.charAt(0).toUpperCase()}</AvatarFallback>
                            </Avatar>
                            <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${getStatusIndicator(member.status)}`}></div>
                          </div>
                          <div>
                            <p className="font-medium">{member.name}</p>
                            <p className="text-sm text-slate-600">{member.email}</p>
                            <p className="text-xs text-slate-400">Last active: {formatTimestamp(member.lastActive)}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className={getRoleColor(member.role)}>
                            {member.role}
                          </Badge>
                          {member.role !== 'owner' && (
                            <Button variant="ghost" size="sm">
                              <i className="fas fa-ellipsis-v"></i>
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="comments" className="flex-1 overflow-hidden">
            <div className="p-6 h-full overflow-y-auto space-y-6">
              {/* Add New Comment */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Add Comment</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Textarea
                    placeholder="Leave feedback or suggestions..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    rows={3}
                    data-testid="textarea-new-comment"
                  />
                  <Button onClick={handleAddComment} data-testid="button-add-comment">
                    <i className="fas fa-comment mr-1"></i>
                    Add Comment
                  </Button>
                </CardContent>
              </Card>

              {/* Comments List */}
              <div className="space-y-4">
                {comments.map((comment) => (
                  <Card key={comment.id} className={comment.resolved ? 'bg-green-50' : ''}>
                    <CardContent className="p-4">
                      <div className="flex items-start space-x-3">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={comment.author.avatar} />
                          <AvatarFallback>{comment.author.name.charAt(0).toUpperCase()}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <span className="font-medium text-sm">{comment.author.name}</span>
                            <span className="text-xs text-slate-500">{formatTimestamp(comment.timestamp)}</span>
                            {comment.resolved && (
                              <Badge variant="secondary" className="text-xs">Resolved</Badge>
                            )}
                          </div>
                          <p className="text-sm text-slate-700 mb-2">{comment.content}</p>
                          <div className="flex items-center space-x-2">
                            <Button variant="ghost" size="sm" className="text-xs">
                              <i className="fas fa-reply mr-1"></i>
                              Reply
                            </Button>
                            {!comment.resolved && (
                              <Button variant="ghost" size="sm" className="text-xs">
                                <i className="fas fa-check mr-1"></i>
                                Resolve
                              </Button>
                            )}
                          </div>
                          
                          {/* Replies */}
                          {comment.replies.length > 0 && (
                            <div className="mt-3 ml-4 space-y-2">
                              {comment.replies.map((reply) => (
                                <div key={reply.id} className="flex items-start space-x-2">
                                  <Avatar className="h-6 w-6">
                                    <AvatarImage src={reply.author.avatar} />
                                    <AvatarFallback className="text-xs">{reply.author.name.charAt(0).toUpperCase()}</AvatarFallback>
                                  </Avatar>
                                  <div>
                                    <div className="flex items-center space-x-2">
                                      <span className="font-medium text-xs">{reply.author.name}</span>
                                      <span className="text-xs text-slate-500">{formatTimestamp(reply.timestamp)}</span>
                                    </div>
                                    <p className="text-xs text-slate-600">{reply.content}</p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="activity" className="flex-1 overflow-hidden">
            <div className="p-6 h-full overflow-y-auto">
              <div className="space-y-4">
                <div className="flex items-center space-x-3 p-3 border-l-4 border-blue-500 bg-blue-50">
                  <i className="fas fa-edit text-blue-500"></i>
                  <div>
                    <p className="text-sm"><strong>Sarah Smith</strong> updated the header text</p>
                    <p className="text-xs text-slate-500">5 minutes ago</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 border-l-4 border-green-500 bg-green-50">
                  <i className="fas fa-comment text-green-500"></i>
                  <div>
                    <p className="text-sm"><strong>Mike Johnson</strong> added a comment</p>
                    <p className="text-xs text-slate-500">10 minutes ago</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 border-l-4 border-purple-500 bg-purple-50">
                  <i className="fas fa-user-plus text-purple-500"></i>
                  <div>
                    <p className="text-sm"><strong>John Doe</strong> invited Mike Johnson to collaborate</p>
                    <p className="text-xs text-slate-500">1 hour ago</p>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}