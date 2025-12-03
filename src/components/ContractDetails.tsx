import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Textarea } from './ui/textarea';
import { Separator } from './ui/separator';
import { ScrollArea } from './ui/scroll-area';
import { toast } from 'sonner';
import { 
  ArrowLeft, 
  Download, 
  Edit, 
  MessageSquare, 
  History, 
  AlertTriangle,
  CheckCircle,
  Eye,
  ThumbsUp,
  ThumbsDown,
  Lightbulb,
  Clock,
  User,
  Building
} from 'lucide-react';

const mockContract = {
  id: 1,
  name: "Employment Agreement - Sarah Chen",
  type: "Employment",
  risk: "low",
  status: "Active",
  uploadedOn: "2024-01-15",
  parties: ["TechCorp Inc.", "Sarah Chen"],
  expiryDate: "2025-01-15",
  value: "$120,000",
  content: `EMPLOYMENT AGREEMENT

This Employment Agreement ("Agreement") is entered into on January 15, 2024, between TechCorp Inc. ("Company") and Sarah Chen ("Employee").

1. POSITION AND DUTIES
Employee shall serve as Senior Software Developer and shall perform all duties and responsibilities assigned by the Company.

2. COMPENSATION
Employee shall receive an annual salary of $120,000, payable in accordance with Company's standard payroll practices.

3. BENEFITS
Employee shall be entitled to participate in all benefit programs generally available to employees of similar position and tenure.

4. TERM
This Agreement shall commence on January 15, 2024, and shall continue for a period of twelve (12) months, unless terminated earlier.

5. CONFIDENTIALITY
Employee acknowledges that they may have access to confidential information and agrees to maintain strict confidentiality.

6. NON-COMPETE
Employee agrees not to engage in any business that directly competes with the Company during employment and for 6 months after termination.

7. TERMINATION
Either party may terminate this Agreement with thirty (30) days written notice.

8. GOVERNING LAW
This Agreement shall be governed by the laws of the State of California.`
};

const extractedClauses = [
  {
    id: 1,
    title: "Compensation Clause",
    content: "Employee shall receive an annual salary of $120,000, payable in accordance with Company's standard payroll practices.",
    risk: "low",
    explanation: "Standard compensation clause with clearly defined salary amount.",
    suggestion: "Consider adding performance-based bonuses for better alignment."
  },
  {
    id: 2,
    title: "Non-Compete Clause",
    content: "Employee agrees not to engage in any business that directly competes with the Company during employment and for 6 months after termination.",
    risk: "medium",
    explanation: "Non-compete duration may be enforceable but should be reviewed for reasonableness.",
    suggestion: "Consider reducing the non-compete period to 3 months to ensure enforceability."
  },
  {
    id: 3,
    title: "Termination Clause",
    content: "Either party may terminate this Agreement with thirty (30) days written notice.",
    risk: "low",
    explanation: "Reasonable notice period for termination by either party.",
    suggestion: "Consider adding specific termination procedures and severance terms."
  },
  {
    id: 4,
    title: "Confidentiality Clause",
    content: "Employee acknowledges that they may have access to confidential information and agrees to maintain strict confidentiality.",
    risk: "medium",
    explanation: "Confidentiality clause lacks specific definition of confidential information.",
    suggestion: "Add detailed definition of what constitutes confidential information."
  }
];

const versionHistory = [
  {
    id: 1,
    version: "1.0",
    date: "2024-01-15",
    author: "Legal Team",
    changes: "Initial contract creation",
    status: "current"
  },
  {
    id: 2,
    version: "0.9",
    date: "2024-01-10",
    author: "HR Department",
    changes: "Updated compensation and benefits section",
    status: "archived"
  },
  {
    id: 3,
    version: "0.8",
    date: "2024-01-05",
    author: "Legal Team",
    changes: "Added confidentiality and non-compete clauses",
    status: "archived"
  }
];

const comments = [
  {
    id: 1,
    author: "Legal Counsel",
    avatar: "LC",
    content: "The non-compete clause duration should be reviewed. 6 months might be excessive for this role.",
    timestamp: "2 hours ago",
    type: "concern"
  },
  {
    id: 2,
    author: "HR Manager",
    avatar: "HM",
    content: "Salary amount has been approved by the compensation committee.",
    timestamp: "1 day ago",
    type: "approval"
  },
  {
    id: 3,
    author: "Department Head",
    avatar: "DH",
    content: "Please ensure the start date aligns with the project timeline.",
    timestamp: "2 days ago",
    type: "note"
  }
];

const getRiskColor = (risk) => {
  switch (risk) {
    case 'low': return 'bg-green-100 text-green-800 border-green-200';
    case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    case 'high': return 'bg-orange-100 text-orange-800 border-orange-200';
    case 'critical': return 'bg-red-100 text-red-800 border-red-200';
    default: return 'bg-gray-100 text-gray-800 border-gray-200';
  }
};

const getRiskIcon = (risk) => {
  switch (risk) {
    case 'low': return <CheckCircle className="h-4 w-4" />;
    case 'medium': return <AlertTriangle className="h-4 w-4" />;
    case 'high': return <AlertTriangle className="h-4 w-4" />;
    case 'critical': return <AlertTriangle className="h-4 w-4" />;
    default: return <Eye className="h-4 w-4" />;
  }
};

export default function ContractDetails() {
  const { id } = useParams();
  const [newComment, setNewComment] = useState('');
  const [selectedClause, setSelectedClause] = useState(null);

  const handleAddComment = () => {
    if (newComment.trim()) {
      toast.success('Comment added successfully');
      setNewComment('');
    }
  };

  const handleClauseAction = (action, clauseId) => {
    toast.success(`${action} applied to clause`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="outline" size="sm" asChild>
            <Link to="/contracts">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Contracts
            </Link>
          </Button>
          <div>
            <h1>{mockContract.name}</h1>
            <div className="flex items-center space-x-2 mt-1">
              <Badge variant="outline">{mockContract.type}</Badge>
              <Badge className={getRiskColor(mockContract.risk)}>
                {mockContract.risk} risk
              </Badge>
              <Badge variant="secondary">{mockContract.status}</Badge>
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Download
          </Button>
          <Button variant="outline" size="sm">
            <Edit className="h-4 w-4 mr-2" />
            Edit
          </Button>
        </div>
      </div>

      {/* Contract Info */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Parties</p>
              <div className="space-y-1">
                {mockContract.parties.map((party, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <Building className="h-3 w-3 text-muted-foreground" />
                    <span className="text-sm">{party}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Contract Value</p>
              <p className="font-medium">{mockContract.value}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Uploaded On</p>
              <p className="font-medium">{new Date(mockContract.uploadedOn).toLocaleDateString()}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Expiry Date</p>
              <p className="font-medium">{new Date(mockContract.expiryDate).toLocaleDateString()}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Contract Content & Analysis */}
        <div className="lg:col-span-2 space-y-6">
          <Tabs defaultValue="content" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="content">Contract Text</TabsTrigger>
              <TabsTrigger value="clauses">AI Analysis</TabsTrigger>
              <TabsTrigger value="history">Version History</TabsTrigger>
            </TabsList>

            <TabsContent value="content" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Original Contract Text</CardTitle>
                  <CardDescription>
                    Full text of the uploaded contract document
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ScrollArea className="h-96 w-full">
                    <div className="whitespace-pre-line text-sm leading-relaxed">
                      {mockContract.content}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="clauses" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Extracted Clauses</CardTitle>
                  <CardDescription>
                    AI-identified contract clauses with risk assessment and suggestions
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {extractedClauses.map((clause) => (
                      <motion.div
                        key={clause.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                        className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                          selectedClause === clause.id ? 'bg-muted/50 border-primary' : 'hover:bg-muted/20'
                        }`}
                        onClick={() => setSelectedClause(selectedClause === clause.id ? null : clause.id)}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-2">
                              <Badge className={getRiskColor(clause.risk)}>
                                {getRiskIcon(clause.risk)}
                                <span className="ml-1">{clause.risk} risk</span>
                              </Badge>
                              <h4 className="font-medium">{clause.title}</h4>
                            </div>
                            <p className="text-sm text-muted-foreground italic mb-2">
                              "{clause.content}"
                            </p>
                            {selectedClause === clause.id && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                transition={{ duration: 0.2 }}
                                className="space-y-3"
                              >
                                <div className="bg-blue-50 p-3 rounded">
                                  <div className="flex items-start space-x-2">
                                    <Eye className="h-4 w-4 text-blue-600 mt-0.5" />
                                    <div>
                                      <p className="text-sm font-medium text-blue-800">Analysis</p>
                                      <p className="text-sm text-blue-700">{clause.explanation}</p>
                                    </div>
                                  </div>
                                </div>
                                <div className="bg-green-50 p-3 rounded">
                                  <div className="flex items-start space-x-2">
                                    <Lightbulb className="h-4 w-4 text-green-600 mt-0.5" />
                                    <div>
                                      <p className="text-sm font-medium text-green-800">AI Suggestion</p>
                                      <p className="text-sm text-green-700">{clause.suggestion}</p>
                                    </div>
                                  </div>
                                </div>
                                <div className="flex space-x-2">
                                  <Button 
                                    size="sm" 
                                    variant="outline"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleClauseAction('Accept suggestion', clause.id);
                                    }}
                                  >
                                    <ThumbsUp className="h-3 w-3 mr-1" />
                                    Accept
                                  </Button>
                                  <Button 
                                    size="sm" 
                                    variant="outline"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleClauseAction('Reject suggestion', clause.id);
                                    }}
                                  >
                                    <ThumbsDown className="h-3 w-3 mr-1" />
                                    Reject
                                  </Button>
                                </div>
                              </motion.div>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="history" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Version History</CardTitle>
                  <CardDescription>
                    Track changes and revisions to this contract
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {versionHistory.map((version, index) => (
                      <div key={version.id} className="flex items-start space-x-4">
                        <div className="flex flex-col items-center">
                          <div className={`w-3 h-3 rounded-full ${
                            version.status === 'current' ? 'bg-green-500' : 'bg-gray-300'
                          }`}></div>
                          {index < versionHistory.length - 1 && (
                            <div className="w-px h-8 bg-gray-300 mt-2"></div>
                          )}
                        </div>
                        <div className="flex-1 pb-4">
                          <div className="flex items-center space-x-2">
                            <span className="font-medium">Version {version.version}</span>
                            {version.status === 'current' && (
                              <Badge variant="secondary">Current</Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">{version.changes}</p>
                          <div className="flex items-center space-x-4 text-xs text-muted-foreground mt-1">
                            <span className="flex items-center space-x-1">
                              <User className="h-3 w-3" />
                              <span>{version.author}</span>
                            </span>
                            <span className="flex items-center space-x-1">
                              <Clock className="h-3 w-3" />
                              <span>{new Date(version.date).toLocaleDateString()}</span>
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Comments & Notes */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Comments & Notes</CardTitle>
              <CardDescription>
                Collaborate with your team on contract review
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                {comments.map((comment) => (
                  <div key={comment.id} className="flex space-x-3">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-xs font-medium">
                      {comment.avatar}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <span className="font-medium text-sm">{comment.author}</span>
                        <span className="text-xs text-muted-foreground">{comment.timestamp}</span>
                      </div>
                      <p className="text-sm mt-1">{comment.content}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <Separator />
              
              <div className="space-y-2">
                <Textarea
                  placeholder="Add a comment or note..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  rows={3}
                />
                <Button size="sm" onClick={handleAddComment}>
                  <MessageSquare className="h-3 w-3 mr-1" />
                  Add Comment
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

