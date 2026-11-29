import Image from "next/image";

import {
  ArrowRight,
  ArrowRight,
  BookOpen,
  BrainCircuit,
  CheckCircle2,
  ChevronRight,
  GraduationCap,
  Menu,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
  Zap,
  Clock,
  Atom,
  Calculator,
  Languages,
  BarChart3,
} from "lucide-react";

const exams = [
  {
    name: "JAMB / UTME",
    tag: "UNIVERSITY ENTRANCE",
    description: "Prepare for your next academic destination with realistic CBT practice.",
    icon: GraduationCap,
    color: "#8B5CF6",
    bg: "#F1EAFE",
  },
  {
    name: "WAEC",
    tag: "WEST AFRICAN EXAMINATION",
    description: "Strengthen your knowledge with objective and theory preparation.",
    icon: BookOpen,
    color: "#059669",
    bg: "#E5F8EF",
  },
  {
    name: "NECO",
    tag: "NATIONAL EXAMINATION",
    description: "Practise important topics and build confidence for your examinations.",
    icon: ShieldCheck,
    color: "#D97706",
    bg: "#FFF3DC",
  },
];

const pathways = [
  {
    name: "Science",
    description: "Physics, Chemistry, Biology and Mathematics.",
    icon: Atom,
    color: "#7C3AED",
  },
  {
    name: "Arts",
    description: "Literature, Government, History and related subjects.",
    icon: Languages,
    color: "#DB2777",
  },
  {
    name: "Commercial",
    description: "Economics, Commerce, Accounting and related subjects.",
    icon: BarChart3,
    color: "#059669",
  },
];

const features = [
  {
    icon: BrainCircuit,
    title: "EXAMHUB AI Coach",
    description: "Get explanations, understand difficult topics and practise with original AI-generated questions.",
  },
  {
    icon: Target,
    title: "Realistic CBT Practice",
    description: "Experience timed tests, question navigation, automatic submission and detailed results.",
  },
  {
    icon: Trophy,
    title: "Progress & Achievements",
    description: "Monitor your performance, discover weak areas and celebrate your learning milestones.",
  },
  {
    icon: Zap,
    title: "Daily Challenges",
    description: "Stay consistent with daily questions, learning streaks and academic challenges.",
  },
];

export default function Home() {
  return (
    <main className="overflow-hidden">

      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-purple-100/70 bg-white/85 backdrop-blur-xl">
        <div className="container flex h-[76px] items-center justify-between">

          <a href="#" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 to-violet-900 text-white shadow-lg shadow-purple-300/40">
              <BookOpen size={24} />
            </div>
            <div>
              <p className="text-xl font-black tracking-tight">
                EXAM<span className="text-purple-700">HUB</span>
              </p>
              <p className="text-[9px] font-bold tracking-[2px] text-gray-400">
                YOUR FUTURE STARTS HERE
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-bold text-gray-600 md:flex">
            <a href="#exams" className="transition hover:text-purple-700">Examinations</a>
            <a href="#pathways" className="transition hover:text-purple-700">Subjects</a>
            <a href="#features" className="transition hover:text-purple-700">Features</a>
            <a href="#about" className="transition hover:text-purple-700">About</a>
          </nav>

          <a href="#exams" className="primary-button text-sm">
            Get Started <ArrowRight size={16} />
          </a>

        </div>
      </header>

      {/* HERO */}
      <section className="hero-glow relative overflow-hidden">

        <div className="hero-grid pointer-events-none absolute inset-0" />

        <div className="hero-orb pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-purple-300/30 blur-[100px]" />

        <div className="hero-orb pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-violet-300/25 blur-[100px]" />

        <div className="container relative grid min-h-[650px] items-center gap-12 py-16 md:grid-cols-2 md:py-20">

          {/* HERO TEXT */}
          <div className="reveal relative z-10">

            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white/80 px-4 py-2 text-xs font-black tracking-wide text-purple-700 shadow-sm">
              <Sparkles size={15} />
              THE SMARTER WAY TO PREPARE
              <span className="pulse-dot ml-1 h-2 w-2 rounded-full bg-green-500" />
            </div>

            <h1 className="max-w-xl text-[45px] font-black leading-[1.08] tracking-[-2.5px] text-[#171329] sm:text-6xl lg:text-[70px]">
              Your Exam.
              <br />
              Your Future.
              <br />
              <span className="gradient-text">Your Success.</span>
            </h1>

            <p className="mt-7 max-w-lg text-base leading-8 text-gray-600 sm:text-lg">
              Your journey to academic excellence begins here.
              Prepare for JAMB, WAEC and NECO with intelligent
              practice, personalised learning and a smarter way
              to understand every subject.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#exams" className="primary-button shine">
                Start Preparing <ArrowRight size={18} />
              </a>
              <a href="#features" className="secondary-button">
                Discover EXAMHUB
              </a>
            </div>

            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-xs font-semibold text-gray-500">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-green-600" />
                Student-focused learning
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-green-600" />
                Intelligent practice
              </span>
            </div>

          </div>

                    {/* INTEGRATED STUDENT HERO IMAGE */}
          <div className="reveal reveal-delay-2 relative mx-auto min-h-[430px] w-full max-w-[590px] self-stretch sm:min-h-[520px] md:min-h-[590px]">

            <div className="absolute inset-8 rounded-full bg-purple-300/40 blur-[90px]" />

            <div className="absolute inset-0 overflow-hidden">
              <Image
                src="/images/examhub-student-hero.webp"
                alt="Student preparing confidently with EXAMHUB"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-contain object-center sm:object-cover sm:object-[43%_center]"
                style={{
                  WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 7%, black 88%, transparent 100%)",
                  maskImage: "linear-gradient(to bottom, transparent 0%, black 7%, black 88%, transparent 100%)",
                }}
              />

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#fbfaff] via-[#fbfaff]/15 to-transparent" />

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#fbfaff]/75 via-transparent to-transparent" />
            </div>

            <div className="float-card absolute left-1 top-16 z-10 hidden items-center gap-3 rounded-2xl border border-white/70 bg-white/90 p-4 shadow-xl backdrop-blur sm:flex">
              <div className="rounded-xl bg-green-100 p-2 text-green-700">
                <CheckCircle2 size={22} />
              </div>

              <div>
                <p className="text-xs font-black text-gray-800">
                  Study with confidence
                </p>
                <p className="text-[10px] text-gray-500">
                  Your goals are within reach
                </p>
              </div>
            </div>

            <div className="float-card-delay absolute bottom-16 right-1 z-10 hidden items-center gap-3 rounded-2xl border border-white/70 bg-white/90 p-4 shadow-xl backdrop-blur sm:flex">
              <div className="rounded-xl bg-purple-100 p-2 text-purple-700">
                <GraduationCap size={22} />
              </div>

              <div>
                <p className="text-xs font-black text-gray-800">
                  Your future starts here
                </p>
                <p className="text-[10px] text-gray-500">
                  Prepare. Practise. Progress.
                </p>
              </div>
            </div>

          </div>
            </div>

            {/* FLOATING BADGES */}
            <div className="float-card absolute -left-5 top-24 hidden items-center gap-3 rounded-2xl border border-white bg-white p-4 shadow-xl sm:flex">
              <div className="rounded-xl bg-green-100 p-2 text-green-700">
                <CheckCircle2 size={22} />
              </div>
              <div>
                <p className="text-xs font-black text-gray-800">Stay Prepared</p>
                <p className="text-[10px] text-gray-500">One question at a time</p>
              </div>
            </div>

            <div className="float-card-delay absolute -right-4 bottom-24 hidden items-center gap-3 rounded-2xl border border-white bg-white p-4 shadow-xl sm:flex">
              <div className="rounded-xl bg-orange-100 p-2 text-orange-600">
                <Trophy size={22} />
              </div>
              <div>
                <p className="text-xs font-black text-gray-800">Keep Improving</p>
                <p className="text-[10px] text-gray-500">Your future matters</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* EXAMINATIONS */}
      <section id="exams" className="relative py-24">

        <div className="container">

          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-black tracking-[3px] text-purple-600">
              YOUR EXAMINATION. YOUR DESTINATION.
            </p>
            <h2 className="section-heading mt-4">
              One platform. Three major examinations.
            </h2>
            <p className="section-description">
              Access focused preparation for the examinations
              that shape your academic journey.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">

            {exams.map((exam) => {
              const Icon = exam.icon;

              return (
                <div
                  key={exam.name}
                  className="exam-tile card group p-7"
                >
                  <div className="flex items-center justify-between">
                    <div
                      className="flex h-16 w-16 items-center justify-center rounded-2xl"
                      style={{ background: exam.bg, color: exam.color }}
                    >
                      <Icon size={32} />
                    </div>
                    <ArrowRight
                      className="text-gray-300 transition group-hover:translate-x-1 group-hover:text-purple-600"
                      size={23}
                    />
                  </div>

                  <p
                    className="mt-7 text-[10px] font-black tracking-[2px]"
                    style={{ color: exam.color }}
                  >
                    {exam.tag}
                  </p>

                  <h3 className="mt-3 text-2xl font-black">
                    {exam.name}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-500">
                    {exam.description}
                  </p>

                  <a
                    href="#pathways"
                    className="mt-7 inline-flex items-center gap-2 text-sm font-black"
                    style={{ color: exam.color }}
                  >
                    Explore preparation <ChevronRight size={17} />
                  </a>
                </div>
              );
            })}

          </div>
        </div>
      </section>
  
      {/* CBT PREPARATION — INTEGRATED PHOTOGRAPH */}
<section className="relative overflow-hidden bg-[#F5F1FF] py-20 sm:py-24">
<div className="hero-orb pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-purple-300/40 blur-[100px]" />

    <div className="container relative grid items-center gap-10 md:grid-cols-2 md:gap-14">

      {/* CBT STUDENT PHOTOGRAPH */}
      <div className="relative order-2 min-h-[340px] sm:min-h-[440px] md:order-1">

        <div className="absolute inset-8 rounded-full bg-purple-400/30 blur-[85px]" />

        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="/images/examhub-cbt-student.webp"
            alt="Student practising a computer-based examination in a modern CBT centre"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-[58%_center]"
            style={{
              WebkitMaskImage: "radial-gradient(ellipse 78% 78% at 52% 50%, black 55%, transparent 100%)",
              maskImage: "radial-gradient(ellipse 78% 78% at 52% 50%, black 55%, transparent 100%)",
            }}
          />

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F5F1FF]/65 via-transparent to-[#F5F1FF]/20" />

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#F5F1FF]/45 via-transparent to-transparent" />
        </div>

        <div className="float-card absolute bottom-5 left-2 z-10 rounded-2xl border border-white/80 bg-white/90 px-4 py-3 shadow-xl backdrop-blur">
          <p className="text-xs font-black text-purple-800">
            Practise with purpose
          </p>
          <p className="mt-1 text-[10px] text-gray-500">
            Build confidence one test at a time
          </p>
        </div>
      </div>

      {/* CBT TEXT */}
      <div className="order-1 relative z-10 md:order-2">

        <p className="text-xs font-black tracking-[3px] text-purple-700">
          A MORE CONFIDENT EXAM DAY
        </p>

        <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-[#21143D] sm:text-5xl">
          Get comfortable with the
          <span className="block gradient-text">
            CBT experience.
          </span>
        </h2>

        <p className="mt-6 max-w-xl text-sm leading-8 text-gray-600 sm:text-base">
          Prepare in a focused digital environment. Practise answering questions,
          moving between questions and managing your time before the real examination.
        </p>

        <div className="mt-7 space-y-4">
          {[
            "Build familiarity with computer-based tests",
            "Practise time management and question navigation",
            "Review your answers and learn from mistakes",
          ].map((item) => (
            <div key={item} className="flex items-start gap-3 text-sm font-semibold text-gray-700">
              <CheckCircle2 size={19} className="mt-0.5 shrink-0 text-green-600" />
              <span>{item}</span>
            </div>
          ))}
        </div>

        <a href="#exams" className="primary-button mt-9 inline-flex">
          Explore exam practice <ArrowRight size={17} />
        </a>

      </div>
    </div>
  </section>
      {/* STUDENT PATHWAYS */}
      <section id="pathways" className="relative bg-white py-24">

        <div className="container">

          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-black tracking-[3px] text-purple-600">
              BUILT FOR EVERY STUDENT
            </p>
            <h2 className="section-heading mt-4">
              Your subjects. Your learning journey.
            </h2>
            <p className="section-description">
              Explore preparation across Science, Arts and
              Commercial subjects. Your study pathway should
              match your academic goals.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">

            {pathways.map((pathway) => {
              const Icon = pathway.icon;

              return (
                <div
                  key={pathway.name}
                  className="exam-tile card relative overflow-hidden p-7"
                >
                  <div
                    className="absolute -right-12 -top-12 h-36 w-36 rounded-full opacity-10 blur-2xl"
                    style={{ background: pathway.color }}
                  />

                  <div
                    className="flex h-16 w-16 items-center justify-center rounded-2xl"
                    style={{
                      background: `${pathway.color}15`,
                      color: pathway.color,
                    }}
                  >
                    <Icon size={31} />
                  </div>

                  <h3 className="mt-7 text-2xl font-black">
                    {pathway.name}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-500">
                    {pathway.description}
                  </p>

                  <div className="mt-7 flex items-center gap-2 text-sm font-bold text-purple-700">
                    Personalised subject practice
                    <ArrowRight size={16} />
                  </div>
                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* AI COACH */}
      <section className="relative overflow-hidden bg-[#1D103D] py-24 text-white">

        <div className="hero-orb absolute -right-20 top-0 h-80 w-80 rounded-full bg-purple-500/30 blur-[100px]" />
        <div className="hero-orb absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-blue-500/20 blur-[100px]" />

        <div className="container relative grid items-center gap-14 md:grid-cols-2">

          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-purple-300/20 bg-white/10 px-4 py-2 text-xs font-bold text-purple-200">
              <Sparkles size={15} />
              INTELLIGENT LEARNING
            </div>

            <h2 className="mt-7 text-4xl font-black leading-tight sm:text-5xl">
              Meet your personal
              <span className="block text-purple-300">
                AI Exam Coach.
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-sm leading-8 text-purple-100/75">
              Difficult topic? Confusing explanation? Need more
              practice? EXAMHUB AI Coach is designed to help you
              understand concepts, generate practice questions
              and improve your examination preparation.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Understand difficult topics",
                "Generate original practice questions",
                "Get step-by-step explanations",
                "Identify topics that need more attention",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 text-sm font-semibold text-purple-100">
                  <CheckCircle2 size={18} className="text-green-400" />
                  {item}
                </div>
              ))}
            </div>

            <a href="#features" className="mt-9 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-4 text-sm font-black text-purple-800 transition hover:-translate-y-1 hover:bg-purple-100">
              Discover AI Learning <ArrowRight size={17} />
            </a>
          </div>

          <div className="float-card relative mx-auto w-full max-w-md">

            <div className="rounded-[30px] border border-white/15 bg-white/10 p-6 shadow-2xl backdrop-blur-xl">

              <div className="flex items-center gap-4 border-b border-white/10 pb-5">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-400 to-pink-500">
                  <BrainCircuit size={30} />
                </div>
                <div>
                  <p className="text-lg font-black">EXAMHUB AI</p>
                  <p className="text-xs text-purple-200">Your learning companion</p>
                </div>
                <span className="ml-auto h-2.5 w-2.5 rounded-full bg-green-400" />
              </div>

              <div className="mt-6 rounded-2xl bg-white/10 p-4">
                <p className="text-xs font-bold text-purple-200">
                  STUDENT QUESTION</p>
                <p className="mt-2 text-sm leading-7">
                  Can you help me understand photosynthesis?
                </p>
              </div>

              <div className="mt-4 rounded-2xl bg-purple-500/20 p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-purple-200">
                  <Sparkles size={15} /> AI EXAM COACH
                </div>
                <p className="mt-3 text-sm leading-7 text-white/90">
                  Absolutely! Photosynthesis is the process through which
                  green plants use sunlight, water and carbon dioxide
                  to produce food.
                </p>
                <div className="mt-4 rounded-xl bg-white/10 p-3 text-xs text-purple-100">
                  Learn the concept, explore examples and practise with questions.
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between text-xs text-purple-200">
                <span>Understand more. Achieve more.</span>
                <Sparkles size={18} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-24">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-black tracking-[3px] text-purple-600">
              THE EXAMHUB EXPERIENCE
            </p>
            <h2 className="section-heading mt-4">
              Everything you need to prepare smarter.
            </h2>
            <p className="section-description">
              Build knowledge, develop confidence and track your improvement.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="exam-tile card flex gap-5 p-7">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-purple-100 text-purple-700">
                    <Icon size={27} />
                  </div>
                  <div>
                    <h3 className="text-lg font-black">{feature.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-gray-500">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section id="about" className="px-4 pb-24">
        <div className="container relative overflow-hidden rounded-[35px] bg-gradient-to-br from-[#251247] via-[#4C238C] to-[#7045C2] px-7 py-16 text-center text-white sm:px-14">
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/10" />
          <div className="absolute -bottom-20 -left-16 h-64 w-64 rounded-full border border-white/10" />
          <div className="relative">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10">
              <GraduationCap size={32} />
            </div>
            <h2 className="mx-auto mt-7 max-w-2xl text-3xl font-black leading-tight sm:text-5xl">
              Your future deserves your best preparation.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-purple-100">
              Start building the knowledge, confidence and discipline
              that will take you closer to your academic goals.
            </p>
            <a href="#exams" className="mt-9 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-4 text-sm font-black text-purple-800 transition hover:-translate-y-1 hover:bg-purple-100">
              Begin Your Journey <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-purple-100 bg-white py-10">
        <div className="container flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
          <div>
            <p className="text-xl font-black">
              EXAM<span className="text-purple-700">HUB</span>
            </p>
            <p className="mt-1 text-xs text-gray-500">
              Your Exam. Your Future. Your Success.
            </p>
          </div>
          <p className="text-xs text-gray-500">
            © 2026 EXAMHUB. All rights reserved.
          </p>
          <p className="text-xs font-bold text-gray-600">
            Created by Ayanfe Innovation Labs Limited.
          </p>
        </div>
      </footer>

    </main>
  );
}
