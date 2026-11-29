import {
  ArrowRight,
  BookOpen,
  BrainCircuit,
  CheckCircle2,
  GraduationCap,
  Headphones,
  Menu,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
  Zap,
} from "lucide-react";

const exams = [
  {
    name: "JAMB / UTME",
    description: "Prepare for your university entrance examination.",
    icon: GraduationCap,
    color: "#6D28D9",
    background: "#F1EAFE",
    label: "CBT PRACTICE",
  },
  {
    name: "WAEC",
    description: "Build confidence for your West African examinations.",
    icon: BookOpen,
    color: "#087F5B",
    background: "#E4F7EF",
    label: "OBJECTIVE & THEORY",
  },
  {
    name: "NECO",
    description: "Master your subjects and prepare for success.",
    icon: ShieldCheck,
    color: "#D97706",
    background: "#FFF3DC",
    label: "EXAM PREPARATION",
  },
];

const pathways = [
  {
    name: "Science",
    subjects: "Physics, Chemistry, Biology, Mathematics",
    icon: "🔬",
  },
  {
    name: "Arts",
    subjects: "Literature, Government, History, CRS",
    icon: "📚",
  },
  {
    name: "Commercial",
    subjects: "Economics, Commerce, Accounting, Government",
    icon: "📊",
  },
];

const features = [
  {
    icon: BrainCircuit,
    title: "EXAMHUB AI Coach",
    description:
      "Understand difficult topics, get explanations and practise with AI-powered questions.",
  },
  {
    icon: Target,
    title: "Real CBT Experience",
    description:
      "Practise with timed examinations, answer navigation and automatic scoring.",
  },
  {
    icon: Trophy,
    title: "Track Your Progress",
    description:
      "Discover your strengths, identify weak subjects and monitor improvement.",
  },
  {
    icon: Zap,
    title: "Daily Challenges",
    description:
      "Build a consistent study habit with daily questions, streaks and rewards.",
  },
];

export default function Home() {
  return (
    <main>
      <header className="sticky top-0 z-50 border-b border-[#eeeaf5] bg-white/95 backdrop-blur">
        <div className="container flex h-[76px] items-center justify-between">
          <a href="#" className="flex items-center gap-2">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#6D28D9] text-white">
              <BookOpen size={25} />
            </div>
            <div>
              <span className="block text-xl font-black tracking-tight">
                EXAM<span className="text-[#6D28D9]">HUB</span>
              </span>
              <span className="block text-[9px] font-bold tracking-[2px] text-gray-400">
                LEARN. PRACTISE. SUCCEED.
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-semibold text-gray-600 md:flex">
            <a href="#exams" className="hover:text-purple-700">
              Examinations
            </a>
            <a href="#pathways" className="hover:text-purple-700">
              Subjects
            </a>
            <a href="#features" className="hover:text-purple-700">
              Features
            </a>
            <a href="#about" className="hover:text-purple-700">
              About
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#exams"
              className="hidden text-sm font-bold text-gray-700 sm:block"
            >
              Explore
            </a>
            <a href="#exams" className="primary-button text-sm">
              Get Started <ArrowRight size={16} />
            </a>
            <button
              aria-label="Open navigation"
              className="rounded-lg p-2 text-gray-700 md:hidden"
            >
              <Menu size={23} />
            </button>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden bg-white">
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-purple-100/70 blur-3xl" />
        <div className="container relative grid items-center gap-12 py-20 md:grid-cols-2 md:py-28">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-purple-100 bg-purple-50 px-4 py-2 text-xs font-bold text-purple-700">
              <Sparkles size={15} />
              YOUR SMARTER WAY TO EXAM SUCCESS
            </div>

            <h1 className="text-5xl font-black leading-[1.12] tracking-tight text-[#171329] sm:text-6xl">
              Your Exam.
              <br />
              Your Future.
              <br />
              <span className="gradient-text">Your Success.</span>
            </h1>

            <p className="mt-7 max-w-lg text-base leading-8 text-gray-500 sm:text-lg">
              Prepare confidently for JAMB, WAEC and NECO. Practise smarter,
              understand every topic and build the confidence to achieve your
              academic goals.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#exams" className="primary-button">
                Start Preparing <ArrowRight size={18} />
              </a>
              <a href="#features" className="secondary-button">
                Explore Features
              </a>
            </div>

            <div className="mt-9 flex flex-wrap gap-5 text-sm text-gray-500">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-green-600" />
                Student focused
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-green-600" />
                AI-powered learning
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute inset-5 rounded-[40px] bg-purple-200 blur-3xl opacity-50" />

            <div className="card relative overflow-hidden p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-purple-600">
                    Your learning space
                  </p>
                  <h2 className="mt-2 text-2xl font-black">
                    Ready to succeed?
                  </h2>
                </div>
                <div className="rounded-2xl bg-purple-100 p-3 text-purple-700">
                  <GraduationCap size={30} />
                </div>
              </div>

              <div className="mt-8 rounded-2xl bg-[#F6F2FF] p-5">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-gray-700">
                    Your exam preparation
                  </span>
                  <Sparkles size={19} className="text-purple-600" />
                </div>
                <div className="mt-5 grid grid-cols-3 gap-3">
                  {["JAMB", "WAEC", "NECO"].map((exam) => (
                    <div
                      key={exam}
                      className="rounded-xl bg-white px-2 py-4 text-center shadow-sm"
                    >
                      <BookOpen
                        className="mx-auto text-purple-600"
                        size={23}
                      />
                      <p className="mt-2 text-xs font-black">{exam}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 rounded-2xl border border-gray-100 p-5">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-orange-100 p-3 text-orange-600">
                    <BrainCircuit size={25} />
                  </div>
                  <div>
                    <p className="font-black">Meet your AI Exam Coach</p>
                    <p className="mt-1 text-xs text-gray-500">
                      Learn, practise and improve.
                    </p>
                  </div>
                </div>
                <div className="mt-5 flex items-center gap-2 text-sm font-bold text-purple-700">
                  Smarter learning starts here
                  <ArrowRight size={16} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="exams" className="py-20">
        <div className="container">
          <div className="text-center">
            <p className="text-xs font-black tracking-[3px] text-purple-600">
              CHOOSE YOUR EXAMINATION
            </p>
            <h2 className="section-heading mt-3">
              Prepare for the exam that matters.
            </h2>
            <p className="section-description">
              One learning platform. Multiple examination pathways. Everything
              you need to prepare with confidence.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {exams.map((exam) => {
              const Icon = exam.icon;
              return (
                <div
                  key={exam.name}
                  className="card p-7 transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div
                    className="flex h-14 w-14 items-center justify-center rounded-2xl"
                    style={{
                      backgroundColor: exam.background,
                      color: exam.color,
                    }}
                  >
                    <Icon size={29} />
                  </div>
                  <p
                    className="mt-6 text-[10px] font-black tracking-[2px]"
                    style={{ color: exam.color }}
                  >
                    {exam.label}
                  </p>
                  <h3 className="mt-2 text-2xl font-black">{exam.name}</h3>
                  <p className="mt-3 min-h-12 text-sm leading-6 text-gray-500">
                    {exam.description}
                  </p>
                  <a
                    href="#pathways"
                    className="mt-7 flex items-center gap-2 text-sm font-black"
                    style={{ color: exam.color }}
                  >
                    Explore preparation <ArrowRight size={17} />
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="pathways" className="bg-white py-20">
        <div className="container">
          <div className="text-center">
            <p className="text-xs font-black tracking-[3px] text-purple-600">
              LEARN YOUR WAY
            </p>
            <h2 className="section-heading mt-3">
              Every student has a pathway.
            </h2>
            <p className="section-description">
              Whether you study Science, Arts or Commercial subjects, EXAMHUB
              helps you focus on what you need.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {pathways.map((pathway) => (
              <div
                key={pathway.name}
                className="card p-7 transition hover:-translate-y-1 hover:border-purple-300"
              >
                <span className="text-4xl">{pathway.icon}</span>
                <h3 className="mt-5 text-2xl font-black">
                  {pathway.name}
                </h3>
                <p className="mt-3 text-sm leading-7 text-gray-500">
                  {pathway.subjects}
                </p>
                <div className="mt-6 flex items-center gap-2 text-sm font-bold text-purple-700">
                  Personalised subject practice
                  <ArrowRight size={16} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="py-20">
        <div className="container">
          <div className="text-center">
            <p className="text-xs font-black tracking-[3px] text-purple-600">
              THE EXAMHUB ADVANTAGE
            </p>
            <h2 className="section-heading mt-3">
              More than just past questions.
            </h2>
            <p className="section-description">
              A complete learning experience designed to help students
              understand, practise and improve.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="card flex gap-5 p-7">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
                    <Icon size={25} />
                  </div>
                  <div>
                    <h3 className="text-lg font-black">{feature.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-gray-500">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="about" className="px-4 pb-20">
        <div className="container overflow-hidden rounded-[30px] bg-[#24134A] px-7 py-14 text-center text-white sm:px-12">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
            <Headphones size={28} />
          </div>
          <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-black sm:text-4xl">
            Your success story starts with preparation.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-purple-200">
            Build your knowledge, practise consistently and take the next step
            towards your academic future.
          </p>
          <a
            href="#exams"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-4 text-sm font-black text-purple-800 transition hover:bg-purple-100"
          >
            Begin Your Journey <ArrowRight size={17} />
          </a>
        </div>
      </section>

      <footer className="border-t border-[#ece9f3] bg-white py-9">
        <div className="container flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <div>
            <p className="text-lg font-black">
              EXAM<span className="text-purple-700">HUB</span>
            </p>
            <p className="mt-1 text-xs text-gray-500">
              Your Exam. Your Future. Your Success.
            </p>
          </div>
          <p className="text-xs text-gray-500">
            © 2026 EXAMHUB. All rights reserved.
          </p>
          <p className="text-xs font-semibold text-gray-600">
            Created by Ayanfe Innovation Labs Limited.
          </p>
        </div>
      </footer>
    </main>
  );
}
