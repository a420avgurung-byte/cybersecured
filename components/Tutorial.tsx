
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../src/AuthContext';
import { 
  Shield, 
  Lock, 
  Mail, 
  Wifi, 
  CheckCircle2, 
  AlertTriangle, 
  ChevronRight, 
  ChevronLeft,
  Terminal,
  Search,
  Eye,
  EyeOff,
  Trophy,
  Award,
  Star,
  Users,
  TrendingUp,
  Loader2,
  LogIn
} from 'lucide-react';

interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

interface Badge {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

const BADGES: Record<string, Badge> = {
  phishing_master: {
    id: 'phishing_master',
    name: 'Phishing Detector',
    description: 'Mastered the art of spotting fraudulent emails.',
    icon: <Search size={16} />,
    color: 'bg-blue-500'
  },
  password_pro: {
    id: 'password_pro',
    name: 'Vault Guardian',
    description: 'Created an unbreakable password.',
    icon: <Lock size={16} />,
    color: 'bg-orange-500'
  },
  network_ninja: {
    id: 'network_ninja',
    name: 'Network Ninja',
    description: 'Secured your digital perimeter.',
    icon: <Wifi size={16} />,
    color: 'bg-green-500'
  },
  course_grad: {
    id: 'course_grad',
    name: 'Cyber Sentinel',
    description: 'Completed the entire CyberSecured course.',
    icon: <Shield size={16} />,
    color: 'bg-nobel-gold'
  }
};

const MOCK_LEADERBOARD = [
  { name: 'Alex S.', points: 2450, avatar: 'AS' },
  { name: 'Jordan M.', points: 2100, avatar: 'JM' },
  { name: 'Casey D.', points: 1850, avatar: 'CD' },
  { name: 'Sam R.', points: 1600, avatar: 'SR' },
];

interface Lesson {
  id: string;
  title: string;
  icon: React.ReactNode;
  content: string[];
  quiz: QuizQuestion[];
  exercise?: {
    type: 'phishing' | 'password' | 'terminal';
    data: any;
  };
}

const lessons: Lesson[] = [
  {
    id: 'phishing',
    title: 'Phishing & Social Engineering',
    icon: <Mail className="text-blue-500" />,
    content: [
      "Phishing is a type of social engineering where an attacker sends a fraudulent message designed to trick a person into revealing sensitive information.",
      "Attackers often impersonate trusted entities like banks, government agencies, or even your own company's IT department.",
      "Common red flags include urgent language, generic greetings, suspicious links, and mismatched sender addresses."
    ],
    quiz: [
      {
        question: "Which of the following is a common sign of a phishing email?",
        options: [
          "A personalized greeting with your full name",
          "An urgent request to verify your account details immediately",
          "A link that points to the official company website",
          "The email was sent during business hours"
        ],
        correctIndex: 1,
        explanation: "Sense of urgency is a classic phishing tactic used to make you act without thinking."
      }
    ],
    exercise: {
      type: 'phishing',
      data: {
        emails: [
          {
            id: 1,
            sender: "security@paypaI-support.com",
            subject: "Urgent: Your account has been locked",
            body: "Dear customer, we noticed suspicious activity. Click here to unlock your account: http://bit.ly/secure-login-123",
            isPhishing: true,
            reason: "Suspicious sender domain (paypaI with an 'I' instead of 'l') and a shortened bit.ly link.",
            highlights: ["paypaI-support.com", "http://bit.ly/secure-login-123", "Urgent"]
          },
          {
            id: 2,
            sender: "hr@yourcompany.com",
            subject: "New Benefits Enrollment Period",
            body: "Hi Team, the new benefits enrollment period starts next week. Please review the attached PDF for details. No action is required if you wish to keep your current plan.",
            isPhishing: false,
            reason: "Legitimate internal communication with no urgent calls to action or suspicious links.",
            highlights: []
          }
        ]
      }
    }
  },
  {
    id: 'passwords',
    title: 'Password Security & MFA',
    icon: <Lock className="text-orange-500" />,
    content: [
      "Strong passwords are the first line of defense. A good password should be long, complex, and unique for every account.",
      "Multi-Factor Authentication (MFA) adds an extra layer of security by requiring two or more pieces of evidence to verify your identity.",
      "Password managers are highly recommended to store and generate complex passwords securely."
    ],
    quiz: [
      {
        question: "What is the most effective way to secure multiple online accounts?",
        options: [
          "Use the same strong password for all of them",
          "Change your passwords every 30 days",
          "Use a unique, long password for each account and enable MFA",
          "Write your passwords in a notebook kept in your desk"
        ],
        correctIndex: 2,
        explanation: "Unique passwords prevent 'credential stuffing' attacks, and MFA provides a backup if a password is stolen."
      }
    ],
    exercise: {
      type: 'password',
      data: {
        targetStrength: 80
      }
    }
  },
  {
    id: 'network',
    title: 'Network & Wi-Fi Security',
    icon: <Wifi className="text-green-500" />,
    content: [
      "Public Wi-Fi networks are often unencrypted, meaning attackers can intercept your data.",
      "Always use a Virtual Private Network (VPN) when connecting to public networks to encrypt your traffic.",
      "Ensure your home Wi-Fi uses WPA3 (or at least WPA2) encryption and has a strong, unique password."
    ],
    quiz: [
      {
        question: "Why is it risky to use public Wi-Fi without a VPN?",
        options: [
          "It's slower than home Wi-Fi",
          "Other people on the network could potentially see your unencrypted data",
          "You might have to pay for the connection",
          "Public Wi-Fi only works on mobile devices"
        ],
        correctIndex: 1,
        explanation: "Unencrypted public Wi-Fi allows for 'Man-in-the-Middle' attacks where data can be intercepted."
      }
    ]
  }
];

const PhishingExercise = ({ data, onComplete }: { data: any, onComplete: () => void }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [feedback, setFeedback] = useState<{ correct: boolean; message: string } | null>(null);
  const [score, setScore] = useState(0);
  const [isShaking, setIsShaking] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [scanPerformed, setScanPerformed] = useState(false);

  const email = data.emails[currentIndex];

  const validateEmail = () => {
    setIsScanning(true);
    // Simulate a scan delay
    setTimeout(() => {
      setIsScanning(false);
      setScanPerformed(true);
    }, 1200);
  };

  const getSenderStatus = () => {
    if (!scanPerformed) return null;
    const suspiciousDomains = ['paypaI', 'support-', '-login', 'secure-'];
    const isSuspicious = suspiciousDomains.some(d => email.sender.toLowerCase().includes(d.toLowerCase()));
    return isSuspicious ? 'suspicious' : 'legitimate';
  };

  const getLinksStatus = () => {
    if (!scanPerformed) return null;
    const suspiciousPatterns = ['bit.ly', 'tinyurl', 'http://', '.net', '.xyz'];
    const isSuspicious = suspiciousPatterns.some(p => email.body.toLowerCase().includes(p.toLowerCase()));
    return isSuspicious ? 'suspicious' : 'legitimate';
  };

  const handleIdentify = (isPhishing: boolean) => {
    const correct = isPhishing === email.isPhishing;
    
    if (correct) {
      setScore(s => s + 1);
    } else {
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 500);
    }

    const detailedMessage = correct 
      ? `Correct! ${email.reason}`
      : `Not quite. This was actually ${email.isPhishing ? 'a Phishing attempt' : 'a Legitimate email'}. ${email.reason}`;

    setFeedback({
      correct,
      message: detailedMessage
    });
  };

  const renderWithHighlights = (text: string, highlights: string[]) => {
    if (!feedback || !highlights || highlights.length === 0) return text;
    
    let parts: (string | React.ReactNode)[] = [text];
    
    highlights.forEach(highlight => {
      const newParts: (string | React.ReactNode)[] = [];
      parts.forEach(part => {
        if (typeof part !== 'string') {
          newParts.push(part);
          return;
        }
        
        const split = part.split(new RegExp(`(${highlight})`, 'gi'));
        split.forEach((s, i) => {
          if (s.toLowerCase() === highlight.toLowerCase()) {
            newParts.push(
              <motion.span 
                key={`${s}-${i}`}
                initial={{ backgroundColor: "rgba(250, 204, 21, 0)" }}
                animate={{ backgroundColor: "rgba(250, 204, 21, 0.3)" }}
                className="px-1 rounded border border-yellow-400/50 text-stone-900 font-bold"
              >
                {s}
              </motion.span>
            );
          } else if (s !== "") {
            newParts.push(s);
          }
        });
      });
      parts = newParts;
    });
    
    return parts;
  };

  const next = () => {
    if (currentIndex < data.emails.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setFeedback(null);
      setScanPerformed(false);
    } else {
      onComplete();
    }
  };

  return (
    <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
      <h4 className="font-serif text-lg mb-4 flex items-center gap-2">
        <Search size={18} className="text-stone-400" />
        Exercise: Spot the Phishing
      </h4>
      
      <motion.div 
        animate={isShaking ? { x: [-10, 10, -10, 10, 0] } : {}}
        transition={{ duration: 0.4 }}
        className={`bg-white border rounded-lg shadow-sm overflow-hidden mb-6 transition-colors duration-500 ${
          feedback 
            ? feedback.correct 
              ? 'border-green-200 ring-2 ring-green-100' 
              : 'border-red-200 ring-2 ring-red-100'
            : 'border-stone-200'
        }`}
      >
        <div className={`p-3 border-b text-xs font-mono transition-colors duration-500 ${
          feedback 
            ? feedback.correct ? 'bg-green-50 border-green-100' : 'bg-red-50 border-red-100'
            : 'bg-stone-100 border-stone-200'
        }`}>
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-stone-500">From:</span> 
                <span className="text-stone-800">{renderWithHighlights(email.sender, email.highlights || [])}</span>
                {scanPerformed && (
                  <span className={`flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold uppercase ${
                    getSenderStatus() === 'suspicious' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
                  }`}>
                    {getSenderStatus() === 'suspicious' ? <AlertTriangle size={10} /> : <CheckCircle2 size={10} />}
                    {getSenderStatus()}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-stone-500">Subject:</span> 
                <span className="text-stone-800">{renderWithHighlights(email.subject, email.highlights || [])}</span>
              </div>
            </div>
            {scanPerformed && (
              <div className={`p-2 rounded-lg border flex items-center gap-2 ${
                getLinksStatus() === 'suspicious' ? 'bg-orange-50 border-orange-200 text-orange-700' : 'bg-blue-50 border-blue-200 text-blue-700'
              }`}>
                <Terminal size={14} />
                <div className="text-[10px] font-bold">
                  LINKS: {getLinksStatus()?.toUpperCase()}
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="p-6 text-stone-700 leading-relaxed relative">
          {renderWithHighlights(email.body, email.highlights || [])}
          
          {isScanning && (
            <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center z-20">
              <div className="flex flex-col items-center gap-3">
                <Loader2 size={32} className="animate-spin text-nobel-gold" />
                <span className="text-xs font-bold text-stone-500 tracking-widest uppercase animate-pulse">Analyzing Email Structure...</span>
              </div>
            </div>
          )}
        </div>
      </motion.div>

      <div className="mb-6 flex justify-center">
        {!scanPerformed && !feedback && (
          <button 
            onClick={validateEmail}
            disabled={isScanning}
            className="flex items-center gap-2 px-4 py-2 bg-stone-100 text-stone-600 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-stone-200 transition-colors border border-stone-200 shadow-sm"
          >
            <Search size={14} />
            Run Security Scan
          </button>
        )}
      </div>

      <AnimatePresence mode="wait">
        {!feedback ? (
          <div className="flex gap-4">
            <button 
              onClick={() => handleIdentify(true)}
              className="flex-1 py-3 bg-red-50 text-red-700 border border-red-200 rounded-lg hover:bg-red-100 transition-colors font-medium"
            >
              Phishing
            </button>
            <button 
              onClick={() => handleIdentify(false)}
              className="flex-1 py-3 bg-green-50 text-green-700 border border-green-200 rounded-lg hover:bg-green-100 transition-colors font-medium"
            >
              Legitimate
            </button>
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`p-4 rounded-lg border ${feedback.correct ? 'bg-green-50 border-green-200 text-green-800' : 'bg-red-50 border-red-200 text-red-800'}`}
          >
            <div className="flex items-center gap-2 mb-2 font-bold">
              {feedback.correct ? <CheckCircle2 size={18} /> : <AlertTriangle size={18} />}
              {feedback.correct ? 'Correct!' : 'Not quite.'}
            </div>
            <p className="text-sm mb-4">{feedback.message}</p>
            <button 
              onClick={next}
              className="px-4 py-2 bg-stone-900 text-white rounded-md text-sm hover:bg-stone-800 transition-colors"
            >
              {currentIndex < data.emails.length - 1 ? 'Next Email' : 'Finish Exercise'}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const PasswordExercise = ({ onComplete }: { onComplete: () => void }) => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const calculateStrength = (p: string) => {
    let strength = 0;
    if (p.length > 8) strength += 25;
    if (p.length > 12) strength += 15;
    if (/[A-Z]/.test(p)) strength += 20;
    if (/[0-9]/.test(p)) strength += 20;
    if (/[^A-Za-z0-9]/.test(p)) strength += 20;
    return Math.min(100, strength);
  };

  const strength = calculateStrength(password);

  return (
    <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
      <h4 className="font-serif text-lg mb-4 flex items-center gap-2">
        <Lock size={18} className="text-stone-400" />
        Exercise: Password Strength
      </h4>
      <p className="text-sm text-stone-500 mb-4">Try to create a password with 100% strength.</p>
      
      <div className="relative mb-4">
        <input 
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter a password..."
          className="w-full p-4 bg-white border border-stone-300 rounded-lg focus:ring-2 focus:ring-nobel-gold focus:border-transparent outline-none transition-all pr-12"
        />
        <button 
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
        >
          {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
      </div>

      <div className="mb-6">
        <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">
          <span>Strength</span>
          <span>{strength}%</span>
        </div>
        <div className="h-2 bg-stone-200 rounded-full overflow-hidden">
          <motion.div 
            className={`h-full ${strength < 40 ? 'bg-red-500' : strength < 80 ? 'bg-orange-500' : 'bg-green-500'}`}
            initial={{ width: 0 }}
            animate={{ width: `${strength}%` }}
          />
        </div>
      </div>

      <ul className="space-y-2 mb-6">
        {[
          { label: 'At least 12 characters', met: password.length >= 12, hint: 'Longer passwords are exponentially harder to crack.' },
          { label: 'Uppercase letters', met: /[A-Z]/.test(password), hint: 'Mixing cases increases the character pool.' },
          { label: 'Numbers', met: /[0-9]/.test(password), hint: 'Adding digits prevents simple dictionary attacks.' },
          { label: 'Special characters', met: /[^A-Za-z0-9]/.test(password), hint: 'Symbols like @, #, $ add significant complexity.' },
        ].map((req, i) => (
          <li key={i} className="flex flex-col gap-1">
            <div className="flex items-center gap-2 text-sm">
              <div className={`w-4 h-4 rounded-full flex items-center justify-center ${req.met ? 'bg-green-100 text-green-600' : 'bg-stone-200 text-stone-400'}`}>
                {req.met && <CheckCircle2 size={12} />}
              </div>
              <span className={req.met ? 'text-stone-800 font-medium' : 'text-stone-400'}>{req.label}</span>
            </div>
            {!req.met && password.length > 0 && (
              <p className="ml-6 text-[10px] text-stone-400 italic leading-tight">
                {req.hint}
              </p>
            )}
          </li>
        ))}
      </ul>

      {password.length > 0 && strength < 100 && (
        <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl mb-6">
          <div className="flex items-center gap-2 text-blue-700 font-bold text-xs uppercase tracking-wider mb-1">
            <Search size={14} />
            Security Analysis
          </div>
          <p className="text-xs text-blue-600 leading-relaxed">
            {password.length < 8 ? "Your password is too short. Most attackers can crack short passwords in seconds." : 
             !/[^A-Za-z0-9]/.test(password) ? "Try adding a special character. It makes your password much more resilient to brute-force attacks." :
             "You're getting there! Keep adding complexity to reach 100% strength."}
          </p>
        </div>
      )}

      {strength === 100 && (
        <motion.button 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          onClick={onComplete}
          className="w-full py-3 bg-stone-900 text-white rounded-lg hover:bg-stone-800 transition-colors font-medium"
        >
          Complete Lesson
        </motion.button>
      )}
    </div>
  );
};

export const Tutorial: React.FC = () => {
  const { user, profile, login, updateProgress } = useAuth();
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);
  const [showExercise, setShowExercise] = useState(false);
  const [quizScore, setQuizScore] = useState<number | null>(null);
  const [showLeaderboard, setShowLeaderboard] = useState(false);

  const points = profile?.points || 0;
  const completedLessons = profile?.completedLessons || [];
  const earnedBadges = profile?.badges || [];

  const lesson = lessons[currentLessonIndex];

  const handleQuizSubmit = async (correct: boolean) => {
    if (quizScore === null && correct) {
      if (user) {
        await updateProgress(lesson.id, 100);
      }
    }
    setQuizScore(correct ? 1 : 0);
  };

  const handleLessonComplete = async () => {
    if (user) {
      let badgeId: string | undefined;
      if (lesson.id === 'phishing' && !earnedBadges.includes('phishing_master')) {
        badgeId = 'phishing_master';
      } else if (lesson.id === 'passwords' && !earnedBadges.includes('password_pro')) {
        badgeId = 'password_pro';
      } else if (lesson.id === 'network' && !earnedBadges.includes('network_ninja')) {
        badgeId = 'network_ninja';
      }

      if (currentLessonIndex === lessons.length - 1 && !earnedBadges.includes('course_grad')) {
        badgeId = 'course_grad';
      }

      await updateProgress(lesson.id, 250, badgeId);
    }

    if (currentLessonIndex < lessons.length - 1) {
      setCurrentLessonIndex(currentLessonIndex + 1);
      setShowQuiz(false);
      setShowExercise(false);
      setQuizScore(null);
    }
  };

  const userRank = MOCK_LEADERBOARD.filter(p => p.points > points).length + 1;

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      {/* Gamification Header */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-nobel-gold/10 rounded-xl flex items-center justify-center text-nobel-gold">
            <Star size={24} fill="currentColor" />
          </div>
          <div>
            <div className="text-xs font-bold text-stone-400 uppercase tracking-widest">Total Points</div>
            <div className="text-2xl font-serif text-stone-900">{points}</div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-500">
            <Trophy size={24} />
          </div>
          <div>
            <div className="text-xs font-bold text-stone-400 uppercase tracking-widest">Global Rank</div>
            <div className="text-2xl font-serif text-stone-900">#{userRank}</div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center text-purple-500">
            <Award size={24} />
          </div>
          <div>
            <div className="text-xs font-bold text-stone-400 uppercase tracking-widest">Badges Earned</div>
            <div className="text-2xl font-serif text-stone-900">{earnedBadges.length} / {Object.keys(BADGES).length}</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Sidebar */}
        <div className="lg:col-span-4 space-y-4">
          {/* Tabs */}
          <div className="flex p-1 bg-stone-100 rounded-xl mb-4">
            <button 
              onClick={() => setShowLeaderboard(false)}
              className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${!showLeaderboard ? 'bg-white shadow-sm text-stone-900' : 'text-stone-500 hover:text-stone-700'}`}
            >
              Lessons
            </button>
            <button 
              onClick={() => setShowLeaderboard(true)}
              className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${showLeaderboard ? 'bg-white shadow-sm text-stone-900' : 'text-stone-500 hover:text-stone-700'}`}
            >
              Leaderboard
            </button>
          </div>

          {!showLeaderboard ? (
            <>
              <div className="p-6 bg-white rounded-2xl border border-stone-200 shadow-sm">
                <h3 className="font-serif text-2xl mb-6 text-stone-900">Course Progress</h3>
                <div className="space-y-3">
                  {lessons.map((l, index) => (
                    <button
                      key={l.id}
                      onClick={() => {
                        setCurrentLessonIndex(index);
                        setShowQuiz(false);
                        setShowExercise(false);
                        setQuizScore(null);
                      }}
                      className={`w-full flex items-center gap-4 p-4 rounded-xl transition-all duration-300 border ${
                        currentLessonIndex === index 
                          ? 'bg-stone-900 border-stone-900 text-white shadow-md' 
                          : 'bg-white border-stone-100 text-stone-600 hover:border-stone-300'
                      }`}
                    >
                      <div className={`p-2 rounded-lg ${currentLessonIndex === index ? 'bg-white/20' : 'bg-stone-50'}`}>
                        {l.icon}
                      </div>
                      <div className="flex-1 text-left">
                        <div className="text-xs font-bold uppercase tracking-widest opacity-60">Lesson {index + 1}</div>
                        <div className="font-medium truncate">{l.title}</div>
                      </div>
                      {completedLessons.includes(l.id) && (
                        <CheckCircle2 size={18} className="text-green-500" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-6 bg-white rounded-2xl border border-stone-200 shadow-sm">
                <h3 className="font-serif text-xl mb-4 text-stone-900">My Badges</h3>
                <div className="flex flex-wrap gap-3">
                  {earnedBadges.length > 0 ? (
                    earnedBadges.map(badgeId => (
                      <div 
                        key={badgeId} 
                        className="group relative"
                        title={BADGES[badgeId].description}
                      >
                        <div className={`w-10 h-10 rounded-full ${BADGES[badgeId].color} text-white flex items-center justify-center shadow-sm hover:scale-110 transition-transform cursor-help`}>
                          {BADGES[badgeId].icon}
                        </div>
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-32 p-2 bg-stone-900 text-white text-[10px] rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 text-center">
                          <div className="font-bold mb-1">{BADGES[badgeId].name}</div>
                          {BADGES[badgeId].description}
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-sm text-stone-400 italic">Complete lessons to earn badges.</div>
                  )}
                </div>
              </div>
            </>
          ) : (
            <div className="p-6 bg-white rounded-2xl border border-stone-200 shadow-sm">
              <h3 className="font-serif text-2xl mb-6 text-stone-900 flex items-center gap-2">
                <Users size={20} className="text-nobel-gold" />
                Top Sentinels
              </h3>
              <div className="space-y-4">
                {MOCK_LEADERBOARD.map((p, i) => (
                  <div key={i} className="flex items-center gap-4 p-3 rounded-xl hover:bg-stone-50 transition-colors">
                    <div className="text-xs font-bold text-stone-400 w-4">{i + 1}</div>
                    <div className="w-10 h-10 rounded-full bg-stone-200 flex items-center justify-center text-xs font-bold text-stone-600">
                      {p.avatar}
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-bold text-stone-800">{p.name}</div>
                      <div className="text-xs text-stone-400">{p.points} pts</div>
                    </div>
                    {i === 0 && <Trophy size={16} className="text-yellow-500" />}
                  </div>
                ))}
                
                <div className="pt-4 border-t border-stone-100">
                  <div className="flex items-center gap-4 p-3 rounded-xl bg-nobel-gold/5 border border-nobel-gold/20">
                    <div className="text-xs font-bold text-nobel-gold w-4">{userRank}</div>
                    <div className="w-10 h-10 rounded-full bg-nobel-gold text-white flex items-center justify-center text-xs font-bold">
                      YOU
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-bold text-stone-800">Your Rank</div>
                      <div className="text-xs text-stone-400">{points} pts</div>
                    </div>
                    <TrendingUp size={16} className="text-nobel-gold" />
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="p-6 bg-nobel-gold/10 rounded-2xl border border-nobel-gold/20">
            <div className="flex items-center gap-3 mb-4">
              <Shield className="text-nobel-gold" />
              <h4 className="font-serif text-lg text-stone-800">Security Tip</h4>
            </div>
            <p className="text-sm text-stone-600 leading-relaxed italic">
              "The only truly secure system is one that is powered off, cast in a block of concrete and sealed in a lead-lined room with armed guards - and even then I have my doubts."
              <span className="block mt-2 font-bold not-italic">— Gene Spafford</span>
            </p>
          </div>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={lesson.id + (showQuiz ? '-quiz' : '') + (showExercise ? '-ex' : '')}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-white rounded-3xl border border-stone-200 shadow-xl overflow-hidden min-h-[600px] flex flex-col"
            >
              {/* Header */}
              <div className="p-8 border-b border-stone-100 bg-stone-50/50 flex justify-between items-center">
                <div>
                  <div className="text-xs font-bold uppercase tracking-[0.2em] text-nobel-gold mb-1">Cyber Academy</div>
                  <h2 className="font-serif text-3xl text-stone-900">{lesson.title}</h2>
                </div>
                <div className="w-12 h-12 bg-white rounded-full border border-stone-200 flex items-center justify-center shadow-sm">
                  {lesson.icon}
                </div>
              </div>

              {/* Body */}
              <div className="p-8 flex-1 relative">
                {!user && (
                  <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] z-30 flex items-center justify-center p-8 text-center">
                    <div className="max-w-sm bg-white p-8 rounded-3xl shadow-2xl border border-stone-200">
                      <div className="w-16 h-16 bg-nobel-gold/10 rounded-full flex items-center justify-center text-nobel-gold mx-auto mb-6">
                        <Lock size={32} />
                      </div>
                      <h3 className="font-serif text-2xl text-stone-900 mb-4">Save Your Progress</h3>
                      <p className="text-stone-600 text-sm mb-8 leading-relaxed">
                        Login to track your points, earn badges, and save your journey to becoming a Cyber Sentinel.
                      </p>
                      <button 
                        onClick={login}
                        className="w-full py-4 bg-stone-900 text-white rounded-2xl font-bold hover:bg-stone-800 transition-all shadow-lg flex items-center justify-center gap-2"
                      >
                        <LogIn size={20} /> Login with Google
                      </button>
                    </div>
                  </div>
                )}
                {!showQuiz && !showExercise ? (
                  <div className="space-y-8">
                    <div className="space-y-6">
                      {lesson.content.map((text, i) => (
                        <motion.p 
                          key={i}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.1 }}
                          className="text-lg text-stone-600 leading-relaxed"
                        >
                          {text}
                        </motion.p>
                      ))}
                    </div>
                    
                    <div className="pt-8 border-t border-stone-100 flex gap-4">
                      <button 
                        onClick={() => setShowQuiz(true)}
                        className="flex-1 py-4 bg-stone-900 text-white rounded-2xl font-bold hover:bg-stone-800 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                      >
                        Take Quiz <ChevronRight size={20} />
                      </button>
                      {lesson.exercise && (
                        <button 
                          onClick={() => setShowExercise(true)}
                          className="flex-1 py-4 bg-white text-stone-900 border-2 border-stone-900 rounded-2xl font-bold hover:bg-stone-50 transition-all flex items-center justify-center gap-2"
                        >
                          Hands-on Exercise
                        </button>
                      )}
                    </div>
                  </div>
                ) : showQuiz ? (
                  <div className="space-y-8">
                    <button 
                      onClick={() => setShowQuiz(false)}
                      className="flex items-center gap-2 text-sm text-stone-500 hover:text-stone-900 transition-colors"
                    >
                      <ChevronLeft size={16} /> Back to Lesson
                    </button>
                    
                    <div className="space-y-6">
                      <h3 className="text-xl font-serif text-stone-800">{lesson.quiz[0].question}</h3>
                      <div className="space-y-3">
                        {lesson.quiz[0].options.map((option, i) => (
                          <button
                            key={i}
                            onClick={() => handleQuizSubmit(i === lesson.quiz[0].correctIndex)}
                            className={`w-full p-5 text-left rounded-2xl border-2 transition-all ${
                              quizScore !== null 
                                ? i === lesson.quiz[0].correctIndex
                                  ? 'bg-green-50 border-green-500 text-green-800'
                                  : 'bg-stone-50 border-stone-200 text-stone-400 opacity-60'
                                : 'bg-white border-stone-100 hover:border-stone-300 text-stone-700'
                            }`}
                            disabled={quizScore !== null}
                          >
                            <div className="flex items-center gap-4">
                              <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold ${
                                quizScore !== null && i === lesson.quiz[0].correctIndex ? 'bg-green-500 border-green-500 text-white' : 'border-stone-200'
                              }`}>
                                {String.fromCharCode(65 + i)}
                              </div>
                              {option}
                            </div>
                          </button>
                        ))}
                      </div>

                      {quizScore !== null && (
                        <motion.div 
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={`p-6 rounded-2xl border ${quizScore === 1 ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}
                        >
                          <div className="flex items-center gap-2 mb-2 font-bold text-lg">
                            {quizScore === 1 ? <CheckCircle2 className="text-green-600" /> : <AlertTriangle className="text-red-600" />}
                            {quizScore === 1 ? 'Correct Answer!' : 'Incorrect'}
                          </div>
                          <p className="text-stone-600 mb-6">{lesson.quiz[0].explanation}</p>
                          <button 
                            onClick={handleLessonComplete}
                            className="w-full py-4 bg-stone-900 text-white rounded-xl font-bold hover:bg-stone-800 transition-all"
                          >
                            {currentLessonIndex < lessons.length - 1 ? 'Next Lesson' : 'Finish Course'}
                          </button>
                        </motion.div>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-8">
                    <button 
                      onClick={() => setShowExercise(false)}
                      className="flex items-center gap-2 text-sm text-stone-500 hover:text-stone-900 transition-colors"
                    >
                      <ChevronLeft size={16} /> Back to Lesson
                    </button>
                    
                    {lesson.exercise?.type === 'phishing' && (
                      <PhishingExercise data={lesson.exercise.data} onComplete={handleLessonComplete} />
                    )}
                    {lesson.exercise?.type === 'password' && (
                      <PasswordExercise onComplete={handleLessonComplete} />
                    )}
                  </div>
                )}
              </div>

              {/* Progress Bar */}
              <div className="h-2 bg-stone-100">
                <motion.div 
                  className="h-full bg-nobel-gold"
                  initial={{ width: 0 }}
                  animate={{ width: `${((currentLessonIndex + (completedLessons.includes(lesson.id) ? 1 : 0)) / lessons.length) * 100}%` }}
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
