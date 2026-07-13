import React, { useState, useEffect } from 'react';
import { 
  BookOpen, Video, FileText, Award, CheckCircle, RefreshCw, 
  ArrowLeft, ChevronLeft, ChevronRight, Play, Download, Check, 
  X, HelpCircle, Trophy, BarChart2, Star, UserCheck, Printer, Target
} from 'lucide-react';

// Interfaces
interface Lesson {
  id: string;
  title: string;
  duration?: string;
  type: 'video' | 'text' | 'pdf' | 'exam';
  teacher?: string;
  description: string;
  content?: string;
  pdfUrl?: string;
  embedUrl?: string;
}

interface Subject {
  id: string;
  name: string;
  lessons: Lesson[];
  quizzes: QuizQuestion[];
}

interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

interface UserProgress {
  completedLessons: string[];
  quizScores: Record<string, number>; // key: subjectId, value: best score %
  studyTime: number; // minutes
  selectedGoal: string;
}

export default function EducationalPlatform() {
  const [stage, setStage] = useState<'primary' | 'preparatory' | 'secondary'>('secondary');
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('math');
  const [activeSubSection, setActiveSubSection] = useState<'lessons' | 'quiz' | 'tracker'>('lessons');
  
  // Lesson detail modal / preview
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  // Quiz State
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answersChecked, setAnswersChecked] = useState<boolean>(false);
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});
  const [quizScore, setQuizScore] = useState<number>(0);
  const [quizFinished, setQuizFinished] = useState(false);

  // User Goals & Progress State
  const [progress, setProgress] = useState<UserProgress>({
    completedLessons: ['math-l1', 'sci-l2'],
    quizScores: { 'math': 80 },
    studyTime: 120,
    selectedGoal: 'دراسة ٣ ساعات أسبوعياً والتفوق في الرياضيات'
  });
  const [newGoal, setNewGoal] = useState('');

  // Save progress to local storage
  useEffect(() => {
    const saved = localStorage.getItem('egy_moe_progress');
    if (saved) {
      setProgress(JSON.parse(saved));
    }
  }, []);

  const saveProgress = (newProgress: UserProgress) => {
    setProgress(newProgress);
    localStorage.setItem('egy_moe_progress', JSON.stringify(newProgress));
  };

  // Educational Data based on selection
  const subjectsData: Record<string, Record<string, Subject>> = {
    secondary: {
      math: {
        id: 'math',
        name: 'الرياضيات التطبيقية (الديناميكا والاستاتيكا)',
        lessons: [
          {
            id: 'math-l1',
            title: 'الوحدة الأولى: الاحتكاك على مستوى أفقي خشن',
            duration: '22 دقيقة',
            type: 'video',
            teacher: 'الأستاذ محمد كمال (كبير معلمي الوزارة)',
            description: 'شرح مبسط لقوى الاحتكاك السكوني والحركي ومعامل الاحتكاك على السطح الأفقي مع حل الأمثلة الوزارية الهامة.',
            embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
          },
          {
            id: 'math-l2',
            title: 'الوحدة الثانية: عزم قوة بالنسبة لنقطة في نظام ثنائي الأبعاد',
            duration: '18 دقيقة',
            type: 'video',
            teacher: 'الأستاذة رانيا الشاذلي',
            description: 'فيديو توضيحي تفاعلي يتناول مفهوم العزوم ونظرية فاريانون ومحصلة العزوم لعدة قوى.',
            embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
          },
          {
            id: 'math-l3',
            title: 'مذكرة القوانين والملخص الموحد لفرع الاستاتيكا',
            type: 'pdf',
            description: 'كتيب PDF شامل ملخص لجميع قوانين الاستاتيكا للثانوية العامة، مرتبة حسب الوحدات مع نماذج استرشادية محلولة.',
            pdfUrl: '#'
          },
          {
            id: 'math-l4',
            title: 'نموذج امتحان التفاضل والتكامل التجريبي ٢٠٢٥ مع الإجابة النموذجية',
            type: 'exam',
            description: 'النموذج التدريبي الرسمي الصادر عن الإدارة المركزية لتطوير المناهج مع التوزيع الرسمي للدرجات والخطوات بالتفصيل.',
            content: 'السؤال الأول: أوجد دص/دس للدالة ص = جا³(٥س) + جتا(٢س).\nالإجابة النموذجية:\nبما أن ص = (جا ٥س)³ + جتا(٢س)\nباستخدام قاعدة السلسلة ومشتقة الدوال المثلثية:\nدص/دس = ٣ (جا ٥س)² × مشتقة (جا ٥س) + (- جا ٢س) × مشتقة (٢س)\nدص/دس = ٣ جا² ٥س × (٥ جتا ٥س) - ٢ جا ٢س\nدص/دس = ١٥ جا² ٥س جتا ٥س - ٢ جا ٢س (درجة كاملة)'
          }
        ],
        quizzes: [
          {
            id: 'q1',
            question: 'إذا وضع جسم وزنه 40 نيوتن على مستوى أفقي خشن وكان معامل الاحتكاك السكوني بينهما 0.25، فإن القوة الأفقية الموازية للمستوى التي توشك أن تحرك الجسم تساوي كم نيوتن؟',
            options: ['5 نيوتن', '10 نيوتن', '15 نيوتن', '20 نيوتن'],
            correctIndex: 1,
            explanation: 'القوة التي تجعل الجسم على وشك الحركة هي قوة الاحتكاك السكوني النهائي (ح س). ح س = م س × ر = 0.25 × 40 = 10 نيوتن.'
          },
          {
            id: 'q2',
            question: 'إذا كان عزم القوة ق حول نقطة الأصل يساوي صفر، فماذا يعني ذلك هندسياً؟',
            options: ['خط عمل القوة يوازي محور السينات', 'خط عمل القوة يمر بنقطة الأصل', 'مقدار القوة يساوي صفر دائماً', 'المستوى سين ص عمودي على خط العمل'],
            correctIndex: 1,
            explanation: 'يكون عزم قوة ما حول نقطة مساوياً للصفر إذا وفقط إذا كان خط عمل هذه القوة يمر بتلك النقطة، حيث تنعدم ذراع العزم (العمود الساقط).'
          },
          {
            id: 'q3',
            question: 'جسم متزن تحت تأثير ثلاث قوى متلاقية في نقطة ومستوية، فما العلاقة الرياضية لتمثيل قاعدة لامي؟',
            options: [
              'كل قوة تتناسب مع جيب تمام الزاوية المحصورة بين القوتين الأخريين',
              'كل قوة تتناسب مع جيب الزاوية المحصورة بين القوتين الأخريين',
              'مجموع مربعات القوى يساوي ثابت',
              'حاصل ضرب القوة في جيب الزاوية يساوي مقدار ثابت'
            ],
            correctIndex: 1,
            explanation: 'قاعدة لامي تنص على: إذا اتزن جسم تحت تأثير ثلاث قوى مستوية ومتلاقية في نقطة، فإن مقدار كل قوة يتناسب طردياً مع جيب الزاوية المحصورة بين خطي عمل القوتين الأخريين (ق١ / جا ي١ = ق٢ / جا ي٢ = ق٣ / جا ي٣).'
          }
        ]
      },
      science: {
        id: 'science',
        name: 'الفيزياء والفيزياء الحديثة',
        lessons: [
          {
            id: 'phy-l1',
            title: 'الفصل الأول: قانون أوم وقانونا كيرشوف للتيار الكهربي',
            duration: '28 دقيقة',
            type: 'video',
            teacher: 'الدكتور عصام عز الدين',
            description: 'فهم عميق لقانون كيرشوف الأول (حفظ الشحنة) وقانون كيرشوف الثاني (حفظ الطاقة) وطريقة حل الدوائر المعقدة بذكاء.',
            embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
          },
          {
            id: 'phy-l2',
            title: 'ملخص الباب الأول في الفيزياء الكهربية (PDF)',
            type: 'pdf',
            description: 'ملخص شامل ومفصل يتضمن مقارنات بين التوصيل على التوالي والتوازي، مع حالات إلغاء المقاومة الكهربائية ورسومات توضيحية.',
            pdfUrl: '#'
          },
          {
            id: 'phy-l3',
            title: 'نموذج إجابة الامتحان الوطني الاسترشادي للفيزياء ٢٠٢٥',
            type: 'exam',
            description: 'النموذج الاسترشادي لوزارة التربية والتعليم لشهادة إتمام الثانوية العامة للعام الدراسي الحالي مع تفصيل الإجابة خطوة بخطوة.',
            content: 'السؤال: في ظاهرة كومتون، عند اصطدام فوتون أشعة غاما بإلكترون حر، ماذا يحدث لطاقة الفوتون والطول الموجي له؟\nالإجابة النموذجية:\n١. تقل طاقة الفوتون المشتت نتيجة لنقل جزء من طاقته إلى الإلكترون.\n٢. يزداد الطول الموجي للفوتون المشتت (علاقة عكسية مع الطاقة: ط = س ع / طم).\n٣. تزداد سرعة الإلكترون وحركته بينما تظل سرعة الفوتون ثابتة وتساوي سرعة الضوء (درجة كاملة).'
          }
        ],
        quizzes: [
          {
            id: 'qp1',
            question: 'في ظاهرة كومتون، عند اصطدام فوتون ذو تردد عالٍ بإلكترون حر، ماذا يحدث لسرعة الفوتون المشتت؟',
            options: ['تقل سرعته بمقدار النصف', 'تزداد سرعته بنسبة بسيطة', 'تظل سرعته ثابتة وتساوي سرعة الضوء', 'تنعدم سرعته تماماً ويتحول لكتلة سكونية'],
            correctIndex: 2,
            explanation: 'السرعة هي السمة الوحيدة الثابتة للفوتون وتساوي دائماً سرعة الضوء (ج = 3×10^8 م/ث) في الفراغ، بغض النظر عن انخفاض طاقته وتردده بعد الاصطدام.'
          },
          {
            id: 'qp2',
            question: 'موصلان من نفس المادة، طول الثاني ضعف طول الأول، ومساحة مقطع الثاني نصف مساحة الأول. ما هي النسبة بين مقاومة الموصل الثاني إلى مقاومة الموصل الأول (م٢ : م١)؟',
            options: ['1 : 4', '4 : 1', '2 : 1', '1 : 2'],
            correctIndex: 1,
            explanation: 'بما أن المقاومة م = ري × ل / س. ل٢ = 2 ل١، س٢ = 0.5 س١. م٢ = ري × (2 ل١) / (0.5 س١) = 4 [ ري × ل١ / س١ ] = 4 م١. النسبة م٢ / م١ = 4 / 1.'
          }
        ]
      },
      arabic: {
        id: 'arabic',
        name: 'اللغة العربية والآداب والحديث',
        lessons: [
          {
            id: 'ar-l1',
            title: 'شرح مدرسة الإحياء والبعث وجيل التطوير (مدرسة المحافظين)',
            duration: '15 دقيقة',
            type: 'video',
            teacher: 'الأستاذ أحمد البارودي',
            description: 'فيديو رائع لتلخيص سمات مدرسة الإحياء والبعث الرائدة بقيادة محمود سامي البارودي وأمير الشعراء أحمد شوقي.',
            embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
          },
          {
            id: 'ar-l2',
            title: 'ملخص النحو الشامل: المشتقات العاملة وعملها وطرق صياغتها',
            type: 'pdf',
            description: 'كتيب إلكتروني يحتوي على شرح واف لعمل اسم الفاعل وصيغ المبالغة واسم المفعول مع شروط العمل وإعراب المعمول بالتفصيل.',
            pdfUrl: '#'
          }
        ],
        quizzes: [
          {
            id: 'qa1',
            question: 'ما حكم تقديم الخبر على المبتدأ في الجملة الآتية: "في بيتنا رجلٌ"؟',
            options: ['جائز التقديم', 'ممتنع التقديم', 'واجب التقديم', 'مستحب التقديم'],
            correctIndex: 2,
            explanation: 'تقديم الخبر هنا واجب، لأن الخبر شبه جملة (في بيتنا) والمبتدأ نكرة محضة (رجلٌ) غير مضافة ولا موصوفة.'
          }
        ]
      }
    },
    preparatory: {
      math: {
        id: 'math',
        name: 'الجبر والإحصاء وهندسة المثلثات',
        lessons: [
          {
            id: 'math-prep-1',
            title: 'الجذور التربيعية والتكعيبية وحل المعادلات الحقيقية',
            duration: '16 دقيقة',
            type: 'video',
            teacher: 'الأستاذ وائل عيسى',
            description: 'شرح مبسط لقواعد الجذور ومفهوم الأعداد غير النسبية مع التطبيق العملي لمكعب الأعداد.',
            embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
          },
          {
            id: 'math-prep-2',
            title: 'كراسة التفوق الشاملة في تمارين الهندسة المستوية الصف الثالث الإعدادي',
            type: 'pdf',
            description: 'مجموعة متميزة من البراهين الهندسية المقررة لموضوع نظرية الدائرة وعلاقة الزوايا ببعضها.',
            pdfUrl: '#'
          }
        ],
        quizzes: [
          {
            id: 'qpr1',
            question: 'إذا كان طول نصف قطر الدائرة يساوي 5 سم، وكانت النقطة أ تبعد عن المركز مسافة 7 سم، فإن النقطة أ تقع:',
            options: ['داخل الدائرة', 'على الدائرة', 'خارج الدائرة', 'في مركز الدائرة'],
            correctIndex: 2,
            explanation: 'بما أن بعد النقطة عن المركز (7 سم) أكبر من نصف القطر (5 سم)، إذن النقطة تقع بالتأكيد خارج حدود الدائرة.'
          }
        ]
      }
    },
    primary: {
      math: {
        id: 'math',
        name: 'الرياضيات الممتعة ومهارات الحساب الأساسية',
        lessons: [
          {
            id: 'math-pri-1',
            title: 'مفهوم الكسور العشرية والقيمة المكانية للرقم الصف السادس',
            duration: '12 دقيقة',
            type: 'video',
            teacher: 'المعلمة شيماء عبد الرحيم',
            description: 'فيديو تعليمي تفاعلي برسومات كرتونية تفاعلية لتعليم مبادئ تحويل الكسور العادية إلى صور عشرية للطلاب.',
            embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
          }
        ],
        quizzes: [
          {
            id: 'qpia1',
            question: 'ما هي قيمة الرقم 5 في العدد العشري 12.58؟',
            options: ['خمسة أحاد', 'خمسة مئات', 'خمسة أجزاء من عشرة', 'خمسة أجزاء من مئة'],
            correctIndex: 2,
            explanation: 'الرقم 5 يقع مباشرة يمين العلامة العشرية، مما يعني أنه يمثل خانة الأجزاء من عشرة (0.5).'
          }
        ]
      }
    }
  };

  const getStageName = () => {
    switch (stage) {
      case 'primary': return 'المرحلة الابتدائية (التعليم الأساسي)';
      case 'preparatory': return 'المرحلة الإعدادية';
      case 'secondary': return 'المرحلة الثانوية العامة والفنية';
    }
  };

  // Safe fetch of current subjects
  const currentSubjects = subjectsData[stage] || {};
  const currentSubject = currentSubjects[selectedSubjectId] || Object.values(currentSubjects)[0] || { id: '', name: 'مادة غير متوفرة', lessons: [], quizzes: [] };

  const handleLessonComplete = (lessonId: string) => {
    if (!progress.completedLessons.includes(lessonId)) {
      const updated = [...progress.completedLessons, lessonId];
      saveProgress({
        ...progress,
        completedLessons: updated,
        studyTime: progress.studyTime + 15 // add virtual active time
      });
    }
  };

  // Start Quiz
  const handleStartQuiz = () => {
    if (!currentSubject.quizzes || currentSubject.quizzes.length === 0) {
      alert('لا توجد أسئلة اختبار مضافة لهذه المادة حالياً.');
      return;
    }
    setQuizStarted(true);
    setCurrentQuestionIdx(0);
    setSelectedAnswer(null);
    setAnswersChecked(false);
    setUserAnswers({});
    setQuizScore(0);
    setQuizFinished(false);
  };

  const handleSelectAnswer = (idx: number) => {
    if (answersChecked) return;
    setSelectedAnswer(idx);
  };

  const handleNextQuestion = () => {
    // Save current answer
    if (selectedAnswer === null) {
      alert('الرجاء اختيار إجابة للمتابعة.');
      return;
    }

    const currentQuiz = currentSubject.quizzes[currentQuestionIdx];
    const isCorrect = selectedAnswer === currentQuiz.correctIndex;
    
    const updatedAnswers = { ...userAnswers, [currentQuestionIdx]: selectedAnswer };
    setUserAnswers(updatedAnswers);

    let currentScore = quizScore;
    if (isCorrect) {
      currentScore += 1;
      setQuizScore(currentScore);
    }

    if (currentQuestionIdx < currentSubject.quizzes.length - 1) {
      setCurrentQuestionIdx(currentQuestionIdx + 1);
      setSelectedAnswer(null);
      setAnswersChecked(false);
    } else {
      // Finished Quiz
      const pct = Math.round((currentScore / currentSubject.quizzes.length) * 100);
      
      const newScores = { ...progress.quizScores, [currentSubject.id]: Math.max(progress.quizScores[currentSubject.id] || 0, pct) };
      saveProgress({
        ...progress,
        quizScores: newScores,
        studyTime: progress.studyTime + 20
      });

      setQuizFinished(true);
    }
  };

  const addGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (newGoal.trim()) {
      saveProgress({
        ...progress,
        selectedGoal: newGoal.trim()
      });
      setNewGoal('');
    }
  };

  // Progress metrics
  const completedCount = progress.completedLessons.filter(l => {
    // match lessons from current stage subjects
    return Object.values(currentSubjects).some(sub => sub.lessons.some(les => les.id === l));
  }).length;
  
  const totalLessonsInStage = Object.values(currentSubjects).reduce((sum, sub) => sum + sub.lessons.length, 0);
  const progressPercent = totalLessonsInStage > 0 ? Math.round((completedCount / totalLessonsInStage) * 100) : 0;

  const currentGradeBadge = () => {
    const scores = Object.values(progress.quizScores) as number[];
    const avgScore = scores.reduce((sum: number, s: number) => sum + s, 0) / (scores.length || 1);
    if (avgScore >= 85) return { name: 'المتفوق الذهبي', color: 'bg-amber-100 text-amber-800 border-amber-200' };
    if (avgScore >= 70) return { name: 'المثابر الفضي', color: 'bg-emerald-100 text-emerald-800 border-emerald-200' };
    return { name: 'طالب مجتهد', color: 'bg-blue-100 text-blue-800 border-blue-200' };
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-sans" dir="rtl">
      
      {/* Platform Title Banner (Bento style) */}
      <div className="bg-gradient-to-l from-emerald-950 to-emerald-850 text-white rounded-3xl p-6 sm:p-8 mb-6 relative overflow-hidden shadow-sm hover:shadow-md transition-all duration-300">
        <div className="absolute left-10 bottom-0 opacity-10 pointer-events-none">
          <BookOpen className="w-64 h-64 text-emerald-200" />
        </div>
        
        <div className="relative z-10 space-y-3">
          <div className="inline-flex items-center gap-2 bg-amber-400 text-emerald-950 font-bold px-3 py-1 rounded-full text-[10px] tracking-wide uppercase">
            مكتبة الطالب الرقمية التفاعلية
          </div>
          <h2 className="text-3xl font-black">أكاديمية المعرفة التفاعلية الموحدة</h2>
          <p className="text-xs sm:text-sm text-emerald-100 opacity-90 max-w-2xl leading-relaxed">
            منصة مخصصة لأبنائنا الطلاب، تتيح شروحات ميسرة للمناهج الدراسية، فيديوهات تفاعلية، مذكرات بصيغة PDF قابلة للتحميل، واختبارات قياس ذكية لتأهيل الطلاب لأفضل الدرجات.
          </p>
        </div>
      </div>

      {/* stage and subject selectors bento bar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-6">
        
        {/* Stage Selector Box (Col 4) */}
        <div className="lg:col-span-4 bg-white border border-emerald-100 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <span className="block text-[11px] text-gray-400 font-bold mb-2">تحديد المرحلة التعليمية للوصول للمنهج</span>
            <div className="grid grid-cols-3 gap-2">
              {(['primary', 'preparatory', 'secondary'] as const).map((stg) => (
                <button
                  key={stg}
                  onClick={() => {
                    setStage(stg);
                    setSelectedSubjectId('math'); // default to math
                    setActiveLesson(null);
                    setQuizStarted(false);
                  }}
                  className={`py-3.5 px-1.5 rounded-2xl text-[11px] font-black transition-all ${
                    stage === stg
                      ? 'bg-emerald-800 text-white shadow-md'
                      : 'bg-gray-50 text-gray-600 hover:bg-gray-100 hover:text-emerald-950'
                  }`}
                >
                  {stg === 'primary' ? 'الابتدائية' : stg === 'preparatory' ? 'الإعدادية' : 'الثانوية'}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-gray-50 mt-4 flex items-center justify-between text-xs text-emerald-800 font-bold">
            <span className="flex items-center gap-1.5">
              <UserCheck className="w-4 h-4 text-amber-500" />
              <span>المرحلة الحالية: {getStageName().replace(' (التعليم الأساسي)', '')}</span>
            </span>
          </div>
        </div>

        {/* Subject Selector & Sections (Col 8) */}
        <div className="lg:col-span-8 bg-white border border-emerald-100 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <span className="block text-[11px] text-gray-400 font-bold mb-3">اختر المادة الدراسية الحالية</span>
            <div className="flex flex-wrap gap-2">
              {Object.values(currentSubjects).map((sub) => (
                <button
                  key={sub.id}
                  onClick={() => {
                    setSelectedSubjectId(sub.id);
                    setActiveLesson(null);
                    setQuizStarted(false);
                  }}
                  className={`py-2 px-5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                    selectedSubjectId === sub.id
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-700/30'
                      : 'bg-gray-50 text-gray-600 border border-transparent hover:bg-gray-100'
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                  {sub.name.split(' (')[0]} {/* Short name */}
                </button>
              ))}
            </div>
          </div>

          {/* Sub Sections Selector inside subject */}
          <div className="flex border-t border-gray-100 pt-4 mt-4 gap-4">
            <button
              onClick={() => {
                setActiveSubSection('lessons');
                setQuizStarted(false);
              }}
              className={`pb-2 text-xs font-bold flex items-center gap-1.5 transition-all relative ${
                activeSubSection === 'lessons'
                  ? 'text-emerald-800 font-extrabold border-b-2 border-emerald-700'
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <Video className="w-4 h-4" />
              <span>المحتوى والشروحات ({currentSubject.lessons?.length || 0})</span>
            </button>

            <button
              onClick={() => {
                setActiveSubSection('quiz');
              }}
              className={`pb-2 text-xs font-bold flex items-center gap-1.5 transition-all relative ${
                activeSubSection === 'quiz'
                  ? 'text-emerald-800 font-extrabold border-b-2 border-emerald-700'
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <HelpCircle className="w-4 h-4" />
              <span>الاختبار التفاعلي القصير ({currentSubject.quizzes?.length || 0})</span>
            </button>

            <button
              onClick={() => {
                setActiveSubSection('tracker');
                setQuizStarted(false);
              }}
              className={`pb-2 text-xs font-bold flex items-center gap-1.5 transition-all relative ${
                activeSubSection === 'tracker'
                  ? 'text-emerald-800 font-extrabold border-b-2 border-emerald-700'
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <BarChart2 className="w-4 h-4" />
              <span>لوحة تقدّم الطالب</span>
            </button>
          </div>
        </div>

      </div>

      {/* Main Educational Workspace (Bento Grid split) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Core Content Area - Col 8 */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Section: Lessons */}
          {activeSubSection === 'lessons' && (
            <div className="space-y-6">
              
              {activeLesson ? (
                // Lesson Preview Workspace
                <div className="bg-white border border-emerald-100 rounded-3xl p-6 shadow-sm text-right space-y-6 animate-fade-in">
                  <div className="flex items-center justify-between border-b pb-4 border-gray-100">
                    <div>
                      <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full uppercase">
                        {activeLesson.type === 'video' ? 'درس مرئي تفاعلي' : activeLesson.type === 'pdf' ? 'ملخص ومذكرة' : 'نموذج امتحانات شهري'}
                      </span>
                      <h3 className="text-lg font-bold text-emerald-950 mt-1">{activeLesson.title}</h3>
                    </div>
                    <button 
                      onClick={() => {
                        setActiveLesson(null);
                        setIsVideoPlaying(false);
                      }}
                      className="p-2 hover:bg-gray-50 rounded-xl transition-all border text-gray-500 hover:text-emerald-900"
                    >
                      <ArrowLeft className="w-4 h-4 transform rotate-180" />
                    </button>
                  </div>

                  {activeLesson.type === 'video' && (
                    <div className="space-y-4">
                      {/* Simulated Video Player */}
                      <div className="relative aspect-video bg-emerald-950 rounded-2xl overflow-hidden border border-emerald-800 flex items-center justify-center">
                        {isVideoPlaying ? (
                          <iframe 
                            src={activeLesson.embedUrl} 
                            title={activeLesson.title}
                            className="absolute inset-0 w-full h-full"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          ></iframe>
                        ) : (
                          <>
                            {/* Dummy Thumbnail */}
                            <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 to-emerald-900 flex flex-col items-center justify-center text-center p-6 space-y-4">
                              <div className="w-16 h-16 bg-emerald-800 hover:bg-emerald-700 cursor-pointer rounded-full flex items-center justify-center text-white transition-all transform hover:scale-105 shadow-lg shadow-emerald-950/50" onClick={() => setIsVideoPlaying(true)}>
                                <Play className="w-8 h-8 fill-white translate-x-[-1px]" />
                              </div>
                              <div>
                                <span className="text-[11px] text-emerald-300 font-bold block mb-1">انقر لبدء تشغيل الدرس التوضيحي</span>
                                <strong className="text-sm font-semibold text-white block px-12">{activeLesson.title}</strong>
                                <span className="text-[10px] text-gray-400 mt-1 block">الأستاذ: {activeLesson.teacher} ({activeLesson.duration})</span>
                              </div>
                            </div>
                          </>
                        )}
                      </div>

                      <div className="p-4 bg-gray-50 rounded-2xl text-xs space-y-2">
                        <p className="font-bold text-emerald-950">تفاصيل الدرس:</p>
                        <p className="text-gray-500 leading-relaxed text-justify">{activeLesson.description}</p>
                        <div className="pt-2 border-t flex justify-between items-center text-[10px] text-gray-400">
                          <span>وزارة التربية والتعليم والتعليم الفني - إدارة تطوير المناهج الرقمية</span>
                          <button
                            onClick={() => handleLessonComplete(activeLesson.id)}
                            className={`flex items-center gap-1.5 font-bold px-3 py-1 rounded-lg transition-all ${
                              progress.completedLessons.includes(activeLesson.id)
                                ? 'bg-emerald-50 text-emerald-800'
                                : 'bg-emerald-800 text-white hover:bg-emerald-900'
                            }`}
                          >
                            <CheckCircle className="w-3.5 h-3.5" />
                            <span>{progress.completedLessons.includes(activeLesson.id) ? 'مكتمل بنجاح' : 'تثبيت كـ مكتمل'}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeLesson.type === 'pdf' && (
                    <div className="space-y-4 text-center py-6">
                      <div className="w-20 h-20 bg-amber-50 rounded-full flex items-center justify-center mx-auto text-amber-600 mb-3 border border-amber-200">
                        <FileText className="w-10 h-10" />
                      </div>
                      <div className="max-w-md mx-auto space-y-2">
                        <h4 className="font-extrabold text-emerald-950 text-base">{activeLesson.title}</h4>
                        <p className="text-xs text-gray-500 leading-normal">{activeLesson.description}</p>
                      </div>

                      <div className="pt-6 flex justify-center gap-4">
                        <button
                          onClick={() => {
                            handleLessonComplete(activeLesson.id);
                            alert('تمت محاكاة تحميل المذكرة والملخص بصيغة PDF بنجاح.');
                          }}
                          className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold px-6 py-3 rounded-xl text-xs flex items-center gap-2 shadow-md transition-all"
                        >
                          <Download className="w-4 h-4" />
                          <span>تحميل المذكرة الآن (PDF)</span>
                        </button>

                        <button
                          onClick={() => handleLessonComplete(activeLesson.id)}
                          className={`px-6 py-3 rounded-xl text-xs font-bold transition-all ${
                            progress.completedLessons.includes(activeLesson.id)
                              ? 'bg-emerald-50 text-emerald-800 border'
                              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                          }`}
                        >
                          {progress.completedLessons.includes(activeLesson.id) ? 'مكتملة ومحفوظة' : 'تعليم كمكتملة'}
                        </button>
                      </div>
                    </div>
                  )}

                  {activeLesson.type === 'exam' && (
                    <div className="space-y-4 text-right">
                      <p className="text-xs text-gray-500 leading-relaxed mb-4">{activeLesson.description}</p>
                      
                      <div className="bg-emerald-950/5 border border-emerald-800/10 rounded-2xl p-5 font-mono text-xs space-y-4">
                        <h4 className="font-extrabold text-emerald-950 border-b pb-2">📄 نموذج الشرح والحل التفصيلي:</h4>
                        <pre className="whitespace-pre-wrap leading-relaxed text-gray-700 text-justify font-sans">{activeLesson.content}</pre>
                      </div>

                      <div className="flex justify-between items-center pt-4 border-t">
                        <span className="text-[10px] text-gray-400">قسم التقييم الوطني والامتحانات الفورية</span>
                        <button
                          onClick={() => handleLessonComplete(activeLesson.id)}
                          className={`flex items-center gap-1 font-bold px-4 py-2 rounded-xl text-xs transition-all ${
                            progress.completedLessons.includes(activeLesson.id)
                              ? 'bg-emerald-50 text-emerald-800 border'
                              : 'bg-emerald-800 text-white hover:bg-emerald-900'
                          }`}
                        >
                          <CheckCircle className="w-4 h-4" />
                          <span>{progress.completedLessons.includes(activeLesson.id) ? 'تم الاطلاع على النموذج' : 'تأكيد الاطلاع وحفظ التقدم'}</span>
                        </button>
                      </div>
                    </div>
                  )}

                </div>
              ) : (
                // Lessons browser grid
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {currentSubject.lessons?.map((les) => (
                    <div
                      key={les.id}
                      className="bg-white border border-emerald-100 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex justify-between items-center mb-3">
                          <span className={`p-2 rounded-xl shrink-0 ${
                            les.type === 'video' ? 'bg-emerald-50 text-emerald-800' :
                            les.type === 'pdf' ? 'bg-amber-50 text-amber-700' :
                            'bg-blue-50 text-blue-800'
                          }`}>
                            {les.type === 'video' ? <Video className="w-5 h-5" /> :
                             les.type === 'pdf' ? <FileText className="w-5 h-5" /> :
                             <Award className="w-5 h-5" />}
                          </span>

                          <span className="text-[10px] font-bold text-gray-400">
                            {les.type === 'video' ? 'شرح فيديو' : les.type === 'pdf' ? 'مذكرة رقمية' : 'امتحان استرشادي'}
                          </span>
                        </div>

                        <h4 className="text-base font-bold text-emerald-950 mb-1.5 leading-snug line-clamp-2">{les.title}</h4>
                        <p className="text-xs text-gray-500 leading-relaxed mb-4 line-clamp-3">{les.description}</p>
                      </div>

                      <div className="pt-4 border-t border-gray-50 flex items-center justify-between">
                        {les.type === 'video' && (
                          <span className="text-[11px] text-gray-400 font-mono">{les.duration} • الأستاذ: {les.teacher?.split(' ')[1]}</span>
                        )}
                        {les.type !== 'video' && (
                          <span className="text-[11px] text-gray-400">متاح للعرض والتحميل</span>
                        )}

                        <button
                          onClick={() => setActiveLesson(les)}
                          className="text-xs font-bold text-emerald-800 hover:text-emerald-950 flex items-center gap-1 group"
                        >
                          <span>عرض الدرس</span>
                          <ChevronLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
                        </button>
                      </div>
                    </div>
                  ))}

                  {(!currentSubject.lessons || currentSubject.lessons.length === 0) && (
                    <div className="col-span-full bg-white rounded-3xl p-12 border text-center text-gray-400 italic">
                      جاري تحضير ورفع الشروحات والنماذج الرسمية الخاصة بهذه المادة حالياً لطلاب {getStageName()}.
                    </div>
                  )}
                </div>
              )}

            </div>
          )}

          {/* Section: Interactive Quiz */}
          {activeSubSection === 'quiz' && (
            <div className="bg-white border border-emerald-100 rounded-3xl p-6 sm:p-8 shadow-sm text-right">
              
              {!quizStarted ? (
                // Quiz Landing Intro
                <div className="text-center space-y-6 py-6 max-w-lg mx-auto">
                  <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto text-emerald-700 border border-emerald-100 relative">
                    <HelpCircle className="w-10 h-10" />
                    <div className="absolute inset-0 rounded-full border border-dashed border-amber-400 animate-spin-slow opacity-40"></div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-2xl font-extrabold text-emerald-950">مستعد لاختبار ذكائك وتتبع تقدمك؟</h3>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      اختبار تفاعلي سريع مخصص لـ مادة <strong className="text-emerald-800">{currentSubject.name.split(' (')[0]}</strong>. يتألف الاختبار من أسئلة اختيار من متعدد تعتمد الفهم، متبوعة بتفسير تربوي لكل إجابة لضمان التعلّم الفعّال.
                    </p>
                  </div>

                  <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl text-xs text-emerald-950 flex items-center justify-between">
                    <span className="font-bold">عدد الأسئلة: {currentSubject.quizzes?.length || 0} أسئلة</span>
                    <span className="font-bold">الزمن المتوقع: ٥ دقائق</span>
                    <span className="font-bold">أفضل درجة سابقة: {progress.quizScores[currentSubject.id] ? `${progress.quizScores[currentSubject.id]}٪` : 'لا توجد محاولة'}</span>
                  </div>

                  <button
                    onClick={handleStartQuiz}
                    className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-3.5 rounded-xl text-xs shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    <Trophy className="w-4 h-4 text-amber-400 animate-bounce" />
                    <span>ابدأ الاختبار الفوري الآن</span>
                  </button>
                </div>
              ) : quizFinished ? (
                // Quiz Summary Results
                <div className="text-center space-y-6 py-8 max-w-md mx-auto animate-fade-in">
                  <div className="w-24 h-24 bg-amber-50 rounded-full flex items-center justify-center mx-auto border-2 border-amber-400 shadow-md">
                    <Trophy className="w-12 h-12 text-amber-600" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-2xl font-black text-emerald-950">رائع! لقد أكملت الاختبار الفوري</h3>
                    <p className="text-xs text-gray-400">تم تسجيل النتيجة وتثبيت تقدمك ضمن ملفك الشخصي بالوزارة.</p>
                  </div>

                  <div className="bg-emerald-950/5 border border-emerald-800/10 rounded-2xl p-5 space-y-3">
                    <div className="flex justify-between items-center text-xs text-gray-600">
                      <span>عدد الأسئلة الكلي:</span>
                      <strong className="font-mono text-emerald-950">{currentSubject.quizzes.length}</strong>
                    </div>
                    <div className="flex justify-between items-center text-xs text-gray-600">
                      <span>الإجابات الصحيحة:</span>
                      <strong className="font-mono text-emerald-950">{quizScore} من {currentSubject.quizzes.length}</strong>
                    </div>
                    <div className="flex justify-between items-center text-sm font-bold border-t border-emerald-800/10 pt-2 text-emerald-950">
                      <span>النسبة المئوية المحققة:</span>
                      <strong className="font-mono text-amber-600 text-lg">{Math.round((quizScore / currentSubject.quizzes.length) * 100)}٪</strong>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <button
                      onClick={handleStartQuiz}
                      className="flex-1 bg-emerald-850 hover:bg-emerald-900 text-white font-bold py-3 rounded-xl text-xs transition-all shadow-sm flex items-center justify-center gap-1.5"
                    >
                      <RefreshCw className="w-4 h-4" />
                      <span>إعادة المحاولة لتعديل الدرجة</span>
                    </button>
                    <button
                      onClick={() => setQuizStarted(false)}
                      className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-3 rounded-xl text-xs transition-all"
                    >
                      مغادرة الاختبار
                    </button>
                  </div>
                </div>
              ) : (
                // Active Quiz Questions
                <div className="space-y-6 animate-fade-in">
                  
                  {/* Question Header Status */}
                  <div className="flex items-center justify-between border-b pb-4 border-gray-100">
                    <div>
                      <span className="text-[10px] text-gray-400 font-bold font-mono">سؤال {currentQuestionIdx + 1} من {currentSubject.quizzes.length}</span>
                      <h4 className="text-sm font-bold text-emerald-950 mt-1">المادة: {currentSubject.name.split(' (')[0]}</h4>
                    </div>
                    <span className="text-xs bg-amber-50 text-amber-800 font-bold px-3 py-1 rounded-lg border border-amber-100">ساري حالياً</span>
                  </div>

                  {/* Question body */}
                  <div className="space-y-4">
                    <div className="p-5 bg-emerald-950/5 border border-emerald-800/10 rounded-2xl">
                      <p className="text-sm font-bold text-emerald-950 leading-relaxed text-justify">
                        {currentSubject.quizzes[currentQuestionIdx].question}
                      </p>
                    </div>

                    {/* Answer choices */}
                    <div className="space-y-3">
                      {currentSubject.quizzes[currentQuestionIdx].options.map((option, idx) => {
                        const isSelected = selectedAnswer === idx;
                        let optionStyle = "border-gray-150 bg-gray-50 text-gray-700 hover:bg-gray-100";

                        if (answersChecked) {
                          const isCorrectChoice = idx === currentSubject.quizzes[currentQuestionIdx].correctIndex;
                          const isUserSelection = idx === selectedAnswer;

                          if (isCorrectChoice) {
                            optionStyle = "border-emerald-300 bg-emerald-50 text-emerald-950 font-bold";
                          } else if (isUserSelection) {
                            optionStyle = "border-red-300 bg-red-50 text-red-950";
                          } else {
                            optionStyle = "border-gray-100 bg-gray-50 text-gray-400 opacity-60";
                          }
                        } else if (isSelected) {
                          optionStyle = "border-emerald-700 bg-emerald-50 text-emerald-950 font-bold";
                        }

                        return (
                          <button
                            key={idx}
                            onClick={() => handleSelectAnswer(idx)}
                            disabled={answersChecked}
                            className={`w-full text-right p-3.5 rounded-xl border text-xs transition-all flex items-center justify-between ${optionStyle}`}
                          >
                            <span>{option}</span>
                            <div className="flex items-center gap-1.5 shrink-0">
                              {answersChecked && idx === currentSubject.quizzes[currentQuestionIdx].correctIndex && (
                                <Check className="w-4.5 h-4.5 text-emerald-700" />
                              )}
                              {answersChecked && idx === selectedAnswer && idx !== currentSubject.quizzes[currentQuestionIdx].correctIndex && (
                                <X className="w-4.5 h-4.5 text-red-700" />
                              )}
                              {!answersChecked && isSelected && (
                                <div className="w-3.5 h-3.5 bg-emerald-700 rounded-full"></div>
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Action/Explanation panel */}
                  <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex-1">
                      {answersChecked && (
                        <div className="bg-amber-50 text-amber-950 p-4 rounded-xl text-xs border border-amber-100 text-justify animate-fade-in leading-relaxed">
                          <strong className="block mb-1 text-amber-900 flex items-center gap-1">
                            <Star className="w-4 h-4 fill-amber-500 text-amber-500 shrink-0" />
                            شرح الحل والتعليل التربوي:
                          </strong>
                          {currentSubject.quizzes[currentQuestionIdx].explanation}
                        </div>
                      )}
                    </div>

                    <div className="flex gap-2 justify-end shrink-0">
                      {!answersChecked ? (
                        <button
                          onClick={() => {
                            if (selectedAnswer === null) {
                              alert('برجاء اختيار خيار واحد للتحقق.');
                              return;
                            }
                            setAnswersChecked(true);
                          }}
                          className="bg-emerald-850 hover:bg-emerald-900 text-white font-bold px-6 py-3 rounded-xl text-xs shadow-sm"
                        >
                          تحقق من الإجابة
                        </button>
                      ) : (
                        <button
                          onClick={handleNextQuestion}
                          className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold px-6 py-3 rounded-xl text-xs flex items-center gap-1 group"
                        >
                          <span>{currentQuestionIdx === currentSubject.quizzes.length - 1 ? 'عرض النتيجة النهائية' : 'السؤال التالي'}</span>
                          <ChevronLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
                        </button>
                      )}
                    </div>
                  </div>

                </div>
              )}

            </div>
          )}

          {/* Section: Student Tracker */}
          {activeSubSection === 'tracker' && (
            <div className="space-y-6">
              
              {/* Goal Setter bento panel */}
              <div className="bg-white border border-emerald-100 rounded-3xl p-6 shadow-sm">
                <h4 className="text-base font-bold text-emerald-950 mb-3 flex items-center gap-2">
                  <Target className="w-5 h-5 text-amber-500" />
                  <span>تحديد ومتابعة الهدف الدراسي الحالي</span>
                </h4>
                
                <form onSubmit={addGoal} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="مثال: إنهاء مراجعة الاستاتيكا وحل ٣ اختبارات بنهاية هذا الأسبوع"
                    value={newGoal}
                    onChange={(e) => setNewGoal(e.target.value)}
                    className="flex-1 bg-gray-50 border border-gray-200 focus:bg-white focus:border-emerald-700 rounded-xl p-3 text-xs focus:outline-none"
                    required
                  />
                  <button
                    type="submit"
                    className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold px-5 rounded-xl text-xs transition-all shrink-0"
                  >
                    تعديل الهدف
                  </button>
                </form>

                {progress.selectedGoal && (
                  <div className="mt-4 p-4 bg-emerald-50 text-emerald-950 rounded-xl text-xs border border-emerald-100/60 flex items-center justify-between">
                    <span><strong>الهدف الحالي المفعّل:</strong> {progress.selectedGoal}</span>
                    <button
                      onClick={() => saveProgress({ ...progress, selectedGoal: '' })}
                      className="text-red-600 hover:text-red-800 font-bold transition-all"
                    >
                      حذف الهدف
                    </button>
                  </div>
                )}
              </div>

              {/* Progress Summary Cards (bento-grid) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Stats Summary Bento Card */}
                <div className="bg-white border border-emerald-100 rounded-3xl p-6 shadow-sm flex flex-col justify-between space-y-4">
                  <h4 className="text-base font-bold text-emerald-950 flex items-center gap-2">
                    <BarChart2 className="w-5 h-5 text-emerald-600" />
                    <span>معدلات إنجاز المواد ({getStageName().split(' ')[0]})</span>
                  </h4>

                  <div className="space-y-3.5">
                    <div>
                      <div className="flex justify-between items-center text-xs text-gray-500 mb-1">
                        <span>معدل إنجاز دروس {getStageName().split(' ')[0]}</span>
                        <strong className="font-mono text-emerald-950">{progressPercent}%</strong>
                      </div>
                      <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
                        <div className="bg-emerald-600 h-full rounded-full transition-all duration-500" style={{ width: `${progressPercent}%` }}></div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-2">
                      <div className="p-3 bg-gray-50 rounded-xl text-center">
                        <span className="block text-[10px] text-gray-400 mb-0.5">مجموع ساعات الدراسة</span>
                        <strong className="block text-xl font-bold text-emerald-950 font-mono">{(progress.studyTime / 60).toFixed(1)} س</strong>
                      </div>
                      <div className="p-3 bg-gray-50 rounded-xl text-center">
                        <span className="block text-[10px] text-gray-400 mb-0.5">الدروس المكتملة</span>
                        <strong className="block text-xl font-bold text-emerald-950 font-mono">{completedCount} / {totalLessonsInStage}</strong>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Badges and Trophies Card */}
                <div className="bg-white border border-emerald-100 rounded-3xl p-6 shadow-sm flex flex-col justify-between space-y-4">
                  <h4 className="text-base font-bold text-emerald-950 flex items-center gap-2">
                    <Star className="w-5 h-5 text-amber-500" />
                    <span>الأوسمة ومستويات التقدم الدراسي</span>
                  </h4>

                  <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-2xl border">
                    <div className="w-12 h-12 bg-amber-50 border border-amber-300 rounded-full flex items-center justify-center text-amber-600 shrink-0 text-xl shadow-inner">
                      👑
                    </div>
                    <div>
                      <span className="block text-[10px] text-gray-400">لقب المستوى المعتمد</span>
                      <strong className={`inline-block px-3 py-1 rounded-full text-xs font-bold border mt-0.5 ${currentGradeBadge().color}`}>
                        {currentGradeBadge().name}
                      </strong>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <span className="block text-[11px] text-gray-400 font-bold mb-1">أعلى درجات مسجلة بالاختبارات:</span>
                    <div className="grid grid-cols-2 gap-2">
                      {Object.entries(progress.quizScores).map(([subId, score]) => (
                        <div key={subId} className="flex justify-between items-center p-2.5 bg-emerald-50/40 rounded-xl border border-emerald-100/50 text-[11px]">
                          <span className="font-bold text-emerald-900">{subId === 'math' ? 'الرياضيات' : subId === 'science' ? 'الفيزياء' : 'العربية'}</span>
                          <span className="font-mono font-black text-amber-700">{score}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

              </div>

              {/* Printable Completion Certificate (Bento decoration) */}
              {progressPercent >= 50 ? (
                <div className="bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-dashed border-amber-300 rounded-3xl p-6 text-center space-y-4 relative overflow-hidden" id="certificate">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-amber-400/5 rounded-full blur-xl pointer-events-none"></div>
                  
                  <div className="space-y-2">
                    <span className="text-2xl">🎓</span>
                    <h3 className="text-xl font-bold text-amber-950">شهادة إتمام وتفوق رقمية مؤقتة</h3>
                    <p className="text-xs text-gray-500 max-w-md mx-auto leading-relaxed">
                      تمنح هذه الإفادة للطالب لتقديمه وتفوقه في الاطلاع على دروس واختبارات المناهج التعليمية وتخطي معدل إنجاز أكثر من ٥٠٪ بنجاح متميز.
                    </p>
                  </div>

                  <div className="border-t border-amber-200/60 pt-4 max-w-sm mx-auto flex justify-between text-[11px] text-gray-400">
                    <span>التاريخ: {new Date().toISOString().split('T')[0]}</span>
                    <span className="text-emerald-800 font-bold">وزارة التربية والتعليم والتعليم الفني</span>
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={() => window.print()}
                      className="bg-amber-500 hover:bg-amber-600 text-emerald-950 font-bold px-6 py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 mx-auto shadow-sm transition-all"
                    >
                      <Printer className="w-4 h-4" />
                      <span>طباعة الشهادة الرسمية</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="bg-gray-50 border border-dashed rounded-3xl p-6 text-center text-gray-400 text-xs">
                  🔒 سوف تظهر <strong>شهادة إتمام وتفوق المنهج القابلة للطباعة</strong> فور تخطي نسبة إنجازك للمواد حاجز الـ ٥٠٪. (نسبتك الحالية هي {progressPercent}%). شد حيلك!
                </div>
              )}

            </div>
          )}

        </div>

        {/* Sidebar Support Panel - Col 4 */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Calendar & Study Schedule Bento */}
          <div className="bg-white border border-emerald-100 rounded-3xl p-6 shadow-sm space-y-4 text-right">
            <h4 className="text-base font-bold text-emerald-950 border-b pb-3 border-gray-100 flex items-center gap-2">
              <Star className="w-5 h-5 text-amber-500" />
              <span>مواعيد هامة وجدول المذاكرة</span>
            </h4>

            <div className="space-y-3.5">
              <div className="p-3 bg-emerald-50/40 rounded-2xl border border-emerald-100 text-xs space-y-1">
                <span className="block text-[10px] text-emerald-800 font-bold">٢٤ أكتوبر ٢٠٢٦</span>
                <strong className="block text-emerald-950">انطلاق اختبارات منتصف الفصل الأول (ميدترم)</strong>
                <p className="text-[10px] text-gray-400 leading-normal">تأكد من إكمال المراجعات وحل كافة الأسئلة التدريبية قبل هذا التاريخ لتثبيت تفوقك.</p>
              </div>

              <div className="p-3 bg-amber-50/40 rounded-2xl border border-amber-150 text-xs space-y-1">
                <span className="block text-[10px] text-amber-700 font-bold">أسبوعياً</span>
                <strong className="block text-amber-950">جلسات بث مباشر للمراجعة والتفاعل</strong>
                <p className="text-[10px] text-gray-400 leading-normal">تابع حصص البث التفاعلي على منصة حصص مصر الرقمية للحوار المباشر مع نخبة المعلمين.</p>
              </div>
            </div>
          </div>

          {/* Ministry Tips */}
          <div className="bg-gradient-to-br from-emerald-900 to-emerald-950 text-white rounded-3xl p-6 shadow-md relative overflow-hidden space-y-4 text-right">
            <div className="absolute top-0 left-0 w-24 h-24 bg-white/5 rounded-full blur-xl pointer-events-none"></div>
            
            <h4 className="text-base font-bold text-white flex items-center gap-2 relative z-10">
              👑
              <span>نصائح تفوق الوزارة</span>
            </h4>

            <ul className="space-y-3 text-xs text-emerald-200 leading-relaxed list-disc list-inside">
              <li>قسّم وقت المذاكرة إلى فترات مدتها ٢٥ دقيقة تليها ٥ دقائق استراحة (طريقة بومودورو المعتمدة).</li>
              <li>ابدأ بحل الاختبار القصير لقياس مدى استيعابك للمعلومات وفهم المفاهيم قبل الانتقال للوحدات المتقدمة.</li>
              <li>المذكرات والملخصات المعتمدة توفر عليك تشتيت القراءة وتدلك مباشرة على الهياكل الأساسية للامتحانات الرسمية.</li>
            </ul>
          </div>

        </div>

      </div>

    </div>
  );
}
