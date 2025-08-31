import React, { useState, useEffect } from 'react';
import { 
  Brain, 
  Clock, 
  Trophy, 
  Star, 
  CheckCircle, 
  XCircle, 
  RotateCcw,
  Play,
  Pause,
  Target,
  Award,
  TrendingUp,
  BookOpen
} from 'lucide-react';

const InteractiveQuiz = ({ user }) => {
  const [currentQuiz, setCurrentQuiz] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [quizHistory, setQuizHistory] = useState([]);
  const [availableQuizzes, setAvailableQuizzes] = useState([]);

  useEffect(() => {
    const mockQuizzes = [
      {
        id: 1,
        title: "Machine Learning Fundamentals",
        category: "Computer Science",
        difficulty: "Intermediate",
        questions: 10,
        timeLimit: 600,
        description: "Test your knowledge of basic ML concepts and algorithms",
        topics: ["Supervised Learning", "Neural Networks", "Data Preprocessing"],
        rating: 4.8,
        attempts: 1247
      },
      {
        id: 2,
        title: "Sustainable Development Goals Quiz",
        category: "Sustainability",
        difficulty: "Beginner",
        questions: 15,
        timeLimit: 450,
        description: "Learn about the 17 SDGs and their implementation",
        topics: ["SDG Goals", "Global Development", "Education"],
        rating: 4.9,
        attempts: 2156
      },
      {
        id: 3,
        title: "Python Programming Challenge",
        category: "Programming",
        difficulty: "Advanced",
        questions: 12,
        timeLimit: 900,
        description: "Advanced Python concepts and problem-solving",
        topics: ["OOP", "Data Structures", "Algorithms"],
        rating: 4.7,
        attempts: 892
      }
    ];

    const mockHistory = [
      {
        id: 1,
        title: "Machine Learning Fundamentals",
        score: 85,
        totalQuestions: 10,
        date: "2024-03-15",
        timeSpent: "8m 32s"
      },
      {
        id: 2,
        title: "Python Programming Challenge",
        score: 92,
        totalQuestions: 12,
        date: "2024-03-14",
        timeSpent: "12m 45s"
      }
    ];

    setAvailableQuizzes(mockQuizzes);
    setQuizHistory(mockHistory);
  }, []);

  useEffect(() => {
    let interval = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(timeLeft => timeLeft - 1);
      }, 1000);
    } else if (timeLeft === 0 && isActive) {
      handleQuizComplete();
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const startQuiz = (quiz) => {
    const mockQuestions = [
      {
        id: 1,
        question: "What is the primary goal of supervised learning?",
        options: [
          "To find hidden patterns in data",
          "To predict outcomes based on labeled training data",
          "To reduce data dimensionality",
          "To cluster similar data points"
        ],
        correct: 1,
        explanation: "Supervised learning uses labeled training data to learn a mapping from inputs to outputs, enabling predictions on new data."
      },
      {
        id: 2,
        question: "Which of the following is NOT one of the 17 Sustainable Development Goals?",
        options: [
          "Quality Education",
          "Clean Water and Sanitation",
          "Space Exploration",
          "Climate Action"
        ],
        correct: 2,
        explanation: "Space Exploration is not one of the 17 UN Sustainable Development Goals. The SDGs focus on earthly challenges like poverty, education, and climate."
      },
      {
        id: 3,
        question: "What is the time complexity of binary search?",
        options: [
          "O(n)",
          "O(log n)",
          "O(n²)",
          "O(1)"
        ],
        correct: 1,
        explanation: "Binary search has O(log n) time complexity because it eliminates half of the search space in each iteration."
      }
    ];

    setCurrentQuiz({
      ...quiz,
      questions: mockQuestions
    });
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setTimeLeft(quiz.timeLimit);
    setIsActive(true);
  };

  const handleAnswerSelect = (answerIndex) => {
    setSelectedAnswer(answerIndex);
  };

  const handleNextQuestion = () => {
    if (selectedAnswer === currentQuiz.questions[currentQuestion].correct) {
      setScore(score + 1);
    }

    if (currentQuestion + 1 < currentQuiz.questions.length) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
    } else {
      handleQuizComplete();
    }
  };

  const handleQuizComplete = () => {
    setIsActive(false);
    setShowResult(true);
    
    const newResult = {
      id: Date.now(),
      title: currentQuiz.title,
      score: Math.round((score / currentQuiz.questions.length) * 100),
      totalQuestions: currentQuiz.questions.length,
      date: new Date().toISOString().split('T')[0],
      timeSpent: formatTime(currentQuiz.timeLimit - timeLeft)
    };
    
    setQuizHistory([newResult, ...quizHistory]);
  };

  const resetQuiz = () => {
    setCurrentQuiz(null);
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setTimeLeft(0);
    setIsActive(false);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  const QuizCard = ({ quiz }) => (
    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow border border-gray-100">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <span className="text-sm text-blue-600 font-medium">{quiz.category}</span>
            <span className={`px-2 py-1 rounded text-xs font-medium ${
              quiz.difficulty === 'Beginner' ? 'bg-green-100 text-green-800' :
              quiz.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-800' :
              'bg-red-100 text-red-800'
            }`}>
              {quiz.difficulty}
            </span>
          </div>
          
          <h3 className="text-xl font-bold text-gray-900 mb-2">{quiz.title}</h3>
          <p className="text-gray-600 mb-3">{quiz.description}</p>
          
          <div className="flex flex-wrap gap-1 mb-4">
            {quiz.topics.slice(0, 3).map((topic, index) => (
              <span key={index} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                {topic}
              </span>
            ))}
          </div>
          
          <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
            <div className="flex items-center space-x-1">
              <BookOpen className="h-4 w-4" />
              <span>{quiz.questions} questions</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="h-4 w-4" />
              <span>{Math.floor(quiz.timeLimit / 60)} min</span>
            </div>
            <div className="flex items-center space-x-1">
              <Star className="h-4 w-4 text-yellow-500 fill-current" />
              <span>{quiz.rating}</span>
            </div>
            <span>{quiz.attempts} attempts</span>
          </div>
        </div>
      </div>
      
      <button
        onClick={() => startQuiz(quiz)}
        className="w-full bg-gradient-to-r from-blue-500 to-green-500 text-white py-3 px-4 rounded-lg hover:from-blue-600 hover:to-green-600 transition-all transform hover:scale-105 flex items-center justify-center space-x-2"
      >
        <Play className="h-5 w-5" />
        <span>Start Quiz</span>
      </button>
    </div>
  );

  if (currentQuiz && !showResult) {
    const question = currentQuiz.questions[currentQuestion];
    const progress = ((currentQuestion + 1) / currentQuiz.questions.length) * 100;

    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{currentQuiz.title}</h1>
              <p className="text-gray-600">Question {currentQuestion + 1} of {currentQuiz.questions.length}</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 bg-red-50 px-4 py-2 rounded-lg">
                <Clock className="h-5 w-5 text-red-600" />
                <span className="font-mono text-lg text-red-600">{formatTime(timeLeft)}</span>
              </div>
              <button
                onClick={resetQuiz}
                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <XCircle className="h-5 w-5" />
              </button>
            </div>
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
            <div 
              className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6">{question.question}</h2>
          
          <div className="space-y-3">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                  selectedAnswer === index
                    ? 'border-blue-500 bg-blue-50 text-blue-900'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    selectedAnswer === index
                      ? 'border-blue-500 bg-blue-500 text-white'
                      : 'border-gray-300'
                  }`}>
                    {selectedAnswer === index && <CheckCircle className="h-4 w-4" />}
                  </div>
                  <span className="text-lg">{option}</span>
                </div>
              </button>
            ))}
          </div>
          
          <div className="flex justify-end mt-8">
            <button
              onClick={handleNextQuestion}
              disabled={selectedAnswer === null}
              className={`px-8 py-3 rounded-lg font-medium transition-all ${
                selectedAnswer !== null
                  ? 'bg-blue-500 text-white hover:bg-blue-600 transform hover:scale-105'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              {currentQuestion + 1 === currentQuiz.questions.length ? 'Finish Quiz' : 'Next Question'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (showResult) {
    const percentage = Math.round((score / currentQuiz.questions.length) * 100);
    
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
          <div className="mb-6">
            <Trophy className="h-16 w-16 text-yellow-500 mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Quiz Complete!</h1>
            <p className="text-gray-600">{currentQuiz.title}</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-blue-50 p-6 rounded-xl">
              <Target className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <p className="text-3xl font-bold text-blue-600">{percentage}%</p>
              <p className="text-blue-800">Final Score</p>
            </div>
            <div className="bg-green-50 p-6 rounded-xl">
              <CheckCircle className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <p className="text-3xl font-bold text-green-600">{score}/{currentQuiz.questions.length}</p>
              <p className="text-green-800">Correct Answers</p>
            </div>
            <div className="bg-purple-50 p-6 rounded-xl">
              <Clock className="h-8 w-8 text-purple-600 mx-auto mb-2" />
              <p className="text-3xl font-bold text-purple-600">{formatTime(currentQuiz.timeLimit - timeLeft)}</p>
              <p className="text-purple-800">Time Taken</p>
            </div>
          </div>
          
          <div className="flex justify-center space-x-4">
            <button
              onClick={resetQuiz}
              className="px-6 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
            >
              Back to Quizzes
            </button>
            <button
              onClick={() => startQuiz(currentQuiz)}
              className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center space-x-2"
            >
              <RotateCcw className="h-5 w-5" />
              <span>Retake Quiz</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-2xl shadow-xl p-8">
        <div className="flex items-center space-x-4 mb-4">
          <div className="bg-white bg-opacity-20 p-3 rounded-full">
            <Brain className="h-8 w-8" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Interactive Quizzes</h1>
            <p className="text-purple-100 text-lg">Test your knowledge and track your learning progress</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <div className="bg-white bg-opacity-10 p-4 rounded-lg">
            <Trophy className="h-6 w-6 mb-2" />
            <h3 className="font-semibold">Gamified Learning</h3>
            <p className="text-sm text-purple-100">Earn points and achievements</p>
          </div>
          <div className="bg-white bg-opacity-10 p-4 rounded-lg">
            <TrendingUp className="h-6 w-6 mb-2" />
            <h3 className="font-semibold">Progress Tracking</h3>
            <p className="text-sm text-purple-100">Monitor your improvement</p>
          </div>
          <div className="bg-white bg-opacity-10 p-4 rounded-lg">
            <Award className="h-6 w-6 mb-2" />
            <h3 className="font-semibold">Instant Feedback</h3>
            <p className="text-sm text-purple-100">Learn from explanations</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Available Quizzes</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {availableQuizzes.map(quiz => (
            <QuizCard key={quiz.id} quiz={quiz} />
          ))}
        </div>
      </div>

      {quizHistory.length > 0 && (
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Quiz History</h2>
          <div className="space-y-4">
            {quizHistory.map(result => (
              <div key={result.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <h3 className="font-semibold text-gray-900">{result.title}</h3>
                  <p className="text-sm text-gray-600">{result.date} • {result.timeSpent}</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-blue-600">{result.score}%</p>
                  <p className="text-sm text-gray-600">{Math.round(result.score * result.totalQuestions / 100)}/{result.totalQuestions}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default InteractiveQuiz;