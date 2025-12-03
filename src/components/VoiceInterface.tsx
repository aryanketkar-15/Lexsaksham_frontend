import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import { ScrollArea } from './ui/scroll-area';
import { Separator } from './ui/separator';
import { toast } from 'sonner';
import { 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  Play, 
  Pause, 
  RotateCcw,
  Languages,
  Settings,
  MessageSquare,
  Waveform,
  FileText,
  Search,
  Clock,
  User,
  Bot
} from 'lucide-react';

const voiceCommands = [
  { command: "Search for employment contracts", category: "Search", example: true },
  { command: "Show high risk contracts", category: "Filter", example: true },
  { command: "Upload new contract", category: "Action", example: true },
  { command: "Analyze contract risk", category: "Analysis", example: true },
  { command: "Generate contract summary", category: "Summary", example: true },
  { command: "Export contract list", category: "Export", example: true },
  { command: "What are the compliance issues?", category: "Query", example: true },
  { command: "Schedule contract review", category: "Schedule", example: true }
];

const conversationHistory = [
  {
    id: 1,
    type: 'user',
    content: 'Show me all high-risk contracts from the last month',
    timestamp: '2 minutes ago',
    language: 'en'
  },
  {
    id: 2,
    type: 'assistant',
    content: 'I found 7 high-risk contracts uploaded in the last month. Here are the details: Employment Agreement with excessive termination clauses, Vendor Agreement with unclear liability terms, and 5 others. Would you like me to prioritize them by risk level?',
    timestamp: '2 minutes ago',
    language: 'en',
    actions: ['View Contracts', 'Export List', 'Analyze Further']
  },
  {
    id: 3,
    type: 'user',
    content: 'Yes, prioritize by risk level',
    timestamp: '1 minute ago',
    language: 'en'
  },
  {
    id: 4,
    type: 'assistant',
    content: 'I\'ve sorted the contracts by risk level. The highest priority is the Partnership Agreement with StartupXYZ (Critical Risk) due to unclear termination clauses and excessive penalty terms. Shall I open this contract for detailed analysis?',
    timestamp: '1 minute ago',
    language: 'en',
    actions: ['Open Contract', 'View Analysis', 'Next Contract']
  }
];

export default function VoiceInterface() {
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [currentTranscript, setCurrentTranscript] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const startListening = () => {
    if (!voiceEnabled) {
      toast.error('Voice interface is disabled');
      return;
    }
    
    setIsListening(true);
    setCurrentTranscript('');
    
    // Simulate voice recognition
    setTimeout(() => {
      setCurrentTranscript('Listening...');
    }, 500);
    
    setTimeout(() => {
      setCurrentTranscript('Show me contracts with high risk levels');
    }, 2000);
    
    setTimeout(() => {
      setIsListening(false);
      setIsProcessing(true);
      processVoiceCommand('Show me contracts with high risk levels');
    }, 3000);
  };

  const stopListening = () => {
    setIsListening(false);
    setCurrentTranscript('');
  };

  const processVoiceCommand = (command) => {
    setTimeout(() => {
      setIsProcessing(false);
      toast.success(`Processing command: "${command}"`);
      
      // Simulate AI response
      const response = generateAIResponse(command);
      speak(response);
    }, 1500);
  };

  const generateAIResponse = (command) => {
    const responses = {
      'show high risk': 'I found 7 high-risk contracts. The highest priority is the Partnership Agreement with critical risk level.',
      'upload contract': 'Opening the contract upload interface. Please drag and drop your contract file.',
      'search employment': 'I found 23 employment contracts in your system. Would you like me to filter by specific criteria?',
      'export list': 'Preparing contract export. Which format would you prefer - PDF or CSV?'
    };
    
    const key = Object.keys(responses).find(k => command.toLowerCase().includes(k));
    return responses[key] || 'I understand your request. Let me help you with that.';
  };

  const speak = (text) => {
    if (!voiceEnabled) return;
    
    setIsSpeaking(true);
    
    // Simulate text-to-speech
    setTimeout(() => {
      setIsSpeaking(false);
    }, 3000);
  };

  const executeAction = (action) => {
    toast.success(`Executing: ${action}`);
  };

  const getLanguageLabel = (code) => {
    const languages = {
      'en': 'English',
      'hi': 'à¤¹à¤¿à¤‚à¤¦à¥€ (Hindi)',
      'es': 'EspaÃ±ol',
      'fr': 'FranÃ§ais'
    };
    return languages[code] || code;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1>Voice Assistant</h1>
          <p className="text-muted-foreground">
            Interact with your contracts using natural language commands
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Label htmlFor="voice-enabled">Voice Enabled</Label>
          <Switch 
            id="voice-enabled"
            checked={voiceEnabled}
            onCheckedChange={setVoiceEnabled}
          />
        </div>
      </div>

      {/* Voice Control Panel */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Mic className="h-5 w-5" />
            <span>Voice Control</span>
          </CardTitle>
          <CardDescription>
            Click the microphone to start voice interaction or select a language
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center space-y-6">
            {/* Microphone Button */}
            <motion.div
              animate={{ 
                scale: isListening ? [1, 1.1, 1] : 1,
                boxShadow: isListening ? '0 0 20px rgba(59, 130, 246, 0.5)' : '0 0 0px rgba(59, 130, 246, 0)'
              }}
              transition={{ 
                repeat: isListening ? Infinity : 0,
                duration: 1.5
              }}
            >
              <Button
                size="lg"
                className={`w-20 h-20 rounded-full ${
                  isListening 
                    ? 'bg-red-500 hover:bg-red-600' 
                    : 'bg-primary hover:bg-primary/90'
                }`}
                onClick={isListening ? stopListening : startListening}
                disabled={!voiceEnabled || isProcessing}
              >
                {isListening ? <MicOff className="h-8 w-8" /> : <Mic className="h-8 w-8" />}
              </Button>
            </motion.div>

            {/* Status */}
            <div className="text-center space-y-2">
              {isListening && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center space-x-2 text-red-600"
                >
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                  <span className="font-medium">Listening...</span>
                </motion.div>
              )}
              
              {isProcessing && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center space-x-2 text-blue-600"
                >
                  <div className="animate-spin w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full"></div>
                  <span className="font-medium">Processing...</span>
                </motion.div>
              )}
              
              {isSpeaking && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center space-x-2 text-green-600"
                >
                  <Volume2 className="h-4 w-4" />
                  <span className="font-medium">Speaking...</span>
                </motion.div>
              )}
              
              {!isListening && !isProcessing && !isSpeaking && (
                <span className="text-muted-foreground">
                  {voiceEnabled ? 'Ready to listen' : 'Voice interface disabled'}
                </span>
              )}
            </div>

            {/* Current Transcript */}
            {currentTranscript && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-muted rounded-lg max-w-md text-center"
              >
                <p className="text-sm text-muted-foreground">You said:</p>
                <p className="font-medium">{currentTranscript}</p>
              </motion.div>
            )}

            {/* Language Selection */}
            <div className="flex items-center space-x-4">
              <Languages className="h-4 w-4 text-muted-foreground" />
              <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="hi">à¤¹à¤¿à¤‚à¤¦à¥€ (Hindi)</SelectItem>
                  <SelectItem value="es">EspaÃ±ol</SelectItem>
                  <SelectItem value="fr">FranÃ§ais</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Voice Commands & Conversation */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Available Commands */}
        <Card>
          <CardHeader>
            <CardTitle>Available Voice Commands</CardTitle>
            <CardDescription>
              Try these natural language commands to interact with your contracts
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {voiceCommands.map((cmd, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
                  onClick={() => processVoiceCommand(cmd.command)}
                >
                  <div>
                    <p className="font-medium text-sm">"{cmd.command}"</p>
                    <Badge variant="outline" className="text-xs mt-1">
                      {cmd.category}
                    </Badge>
                  </div>
                  <Button size="sm" variant="ghost">
                    Try
                  </Button>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Conversation History */}
        <Card>
          <CardHeader>
            <CardTitle>Conversation History</CardTitle>
            <CardDescription>
              Recent voice interactions and AI responses
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-96">
              <div className="space-y-4">
                {conversationHistory.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[80%] p-3 rounded-lg ${
                      message.type === 'user' 
                        ? 'bg-primary text-primary-foreground' 
                        : 'bg-muted'
                    }`}>
                      <div className="flex items-center space-x-2 mb-1">
                        {message.type === 'user' ? (
                          <User className="h-3 w-3" />
                        ) : (
                          <Bot className="h-3 w-3" />
                        )}
                        <span className="text-xs opacity-70">{message.timestamp}</span>
                      </div>
                      <p className="text-sm">{message.content}</p>
                      
                      {message.actions && (
                        <div className="flex flex-wrap gap-2 mt-3">
                          {message.actions.map((action, idx) => (
                            <Button
                              key={idx}
                              size="sm"
                              variant="outline"
                              className="text-xs"
                              onClick={() => executeAction(action)}
                            >
                              {action}
                            </Button>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>

      {/* Voice Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Voice Settings</CardTitle>
          <CardDescription>
            Configure voice recognition and text-to-speech preferences
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="space-y-2">
              <Label>Speech Speed</Label>
              <Select defaultValue="normal">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="slow">Slow</SelectItem>
                  <SelectItem value="normal">Normal</SelectItem>
                  <SelectItem value="fast">Fast</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>Voice</Label>
              <Select defaultValue="female">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="female">Female</SelectItem>
                  <SelectItem value="male">Male</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>Sensitivity</Label>
              <Select defaultValue="medium">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <Separator className="my-6" />
          
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Auto-play responses</p>
              <p className="text-sm text-muted-foreground">Automatically speak AI responses</p>
            </div>
            <Switch defaultChecked />
          </div>
        </CardContent>
      </Card>

      {/* TTS Playback Control */}
      {isSpeaking && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-6 right-6 bg-card border rounded-lg shadow-lg p-4 min-w-64"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Volume2 className="h-4 w-4 text-green-600" />
              <span className="text-sm font-medium">Speaking...</span>
            </div>
            <Button size="sm" variant="ghost" onClick={() => setIsSpeaking(false)}>
              <VolumeX className="h-3 w-3" />
            </Button>
          </div>
          <div className="mt-2">
            <div className="flex space-x-1">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  className="w-1 bg-green-500 rounded-full"
                  animate={{
                    height: [4, 12, 4],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 0.5,
                    delay: i * 0.1,
                  }}
                />
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}

