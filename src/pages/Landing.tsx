import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Eye, 
  Search, 
  Brain, 
  Zap, 
  ShieldCheck,
  ChevronRight,
  Clock,
  CheckCircle2,
  AlertTriangle,
  PlayCircle,
  History,
  Users,
  Building2,
  ArrowRight
} from 'lucide-react';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.5, ease: "easeOut" }
};

const staggerContainer = {
  initial: {},
  whileInView: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Landing() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* 1. NAVBAR */}
      <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 h-16 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-blue-200 shadow-lg">
              <Zap className="w-5 h-5 text-white fill-current" />
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-900">AutoFlow AI</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#problem" className="hover:text-blue-600 transition-colors">The Problem</a>
            <a href="#how-it-works" className="hover:text-blue-600 transition-colors">How it Works</a>
            <a href="#agents" className="hover:text-blue-600 transition-colors">AI Agents</a>
          </div>

          <Link 
            to="/dashboard"
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-all hover:shadow-lg hover:shadow-blue-200 active:scale-95"
          >
            Open Dashboard
          </Link>
        </div>
      </nav>

      <main>
        {/* 2. HERO SECTION */}
        <section className="relative pt-20 pb-32 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="text-center space-y-8 max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
                </span>
                The Smart Office Assistant
              </motion.div>
              
              <motion.h1 
                className="text-5xl md:text-7xl font-extrabold leading-[1.1] text-slate-900 tracking-tight"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                Self-Healing <span className="text-blue-600">Workflows</span> That Fix Themselves
              </motion.h1>
              
              <motion.p 
                className="text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                Stop manually checking stuck tasks. AutoFlow AI automatically monitors, analyzes, and completes your company's processes without human intervention.
              </motion.p>
              
              <motion.div 
                className="flex flex-col sm:flex-row gap-4 justify-center pt-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Link 
                  to="/dashboard"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-xl shadow-blue-200 flex items-center justify-center gap-2 group hover:-translate-y-1"
                >
                  Start Automating Now
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <a 
                  href="#how-it-works"
                  className="bg-white border border-slate-200 hover:border-slate-300 text-slate-700 px-8 py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2 hover:bg-slate-50"
                >
                  View Workflow Flow
                </a>
              </motion.div>
            </div>
          </div>
          
          {/* Background Decoration */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-blue-50/50 rounded-full blur-3xl -z-0"></div>
        </section>

        {/* 3. THE PROBLEM SECTION */}
        <section id="problem" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <motion.div variants={fadeIn} initial="initial" whileInView="whileInView" className="space-y-8">
                <h2 className="text-4xl font-bold tracking-tight text-slate-900">
                  Why average workflows <br/><span className="text-red-600 underline decoration-red-200">always break down</span>
                </h2>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5 text-red-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800">Deadly Delays</h4>
                      <p className="text-slate-600 text-sm">Tasks sit idle for days because an approver forgot to check their email or a document wasn't uploaded.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center shrink-0">
                      <AlertTriangle className="w-5 h-5 text-red-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800">The "Stuck Task" Crisis</h4>
                      <p className="text-slate-600 text-sm">Processes stop indefinitely when a small error occurs, requiring manual human intervention just to move to the next step.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center shrink-0">
                      <Search className="w-5 h-5 text-red-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800">Zero Transparency</h4>
                      <p className="text-slate-600 text-sm">No one knows exactly where a process is stuck or why it failed until after the deadline has passed.</p>
                    </div>
                  </div>
                </div>
              </motion.div>
              
              <motion.div 
                className="relative rounded-3xl border border-slate-200 bg-slate-50 p-8 shadow-sm overflow-hidden"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-4 mb-6">
                    <div className="font-bold text-slate-900">Workflow Stalled</div>
                    <span className="px-2 py-1 bg-red-100 text-red-700 text-xs font-bold rounded">DELAYED 48H</span>
                  </div>
                  <div className="relative pl-8 space-y-8 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
                    <div className="relative">
                      <CheckCircle2 className="absolute -left-8 top-1 w-5.5 h-5.5 text-green-500 bg-slate-50 border-4 border-slate-50" />
                      <div className="text-sm font-semibold text-slate-800">Employee Added</div>
                    </div>
                    <div className="relative">
                      <AlertTriangle className="absolute -left-8 top-1 w-5.5 h-5.5 text-red-500 bg-slate-50 border-4 border-slate-50 animate-pulse" />
                      <div className="text-sm font-bold text-red-600">Document Upload Missing</div>
                      <div className="text-xs text-slate-500 mt-1">SLA Breach: Onboarding paused since Tuesday</div>
                    </div>
                    <div className="relative opacity-30">
                      <PlayCircle className="absolute -left-8 top-1 w-5.5 h-5.5 text-slate-400 bg-slate-50 border-4 border-slate-50" />
                      <div className="text-sm font-medium text-slate-500">IT Account Setup</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 4. THE 5 AGENTS SECTION */}
        <section id="agents" className="py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <h2 className="text-4xl font-bold tracking-tight text-slate-900">Meet Your AI Managers</h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                AutoFlow uses 5 distinct AI specializations to ensure your company runs like clockwork.
              </p>
            </div>

            <motion.div 
              className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6"
              variants={staggerContainer}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true }}
            >
              {[
                { name: 'Observer', icon: Eye, color: 'text-blue-600', bg: 'bg-blue-50', desc: 'Watches every step and monitors SLA deadlines 24/7.' },
                { name: 'Analyzer', icon: Search, color: 'text-indigo-600', bg: 'bg-indigo-50', desc: 'Pinpoints exactly why a process is stuck or in risk.' },
                { name: 'Decision', icon: Brain, color: 'text-violet-600', bg: 'bg-violet-50', desc: 'Determines the fastest way to fix the delay automatically.' },
                { name: 'Execution', icon: Zap, color: 'text-amber-600', bg: 'bg-amber-50', desc: 'Takes action: sends reminders or reassigns tasks.' },
                { name: 'Audit', icon: History, color: 'text-emerald-600', bg: 'bg-emerald-50', desc: 'Keeps an immutable record of every AI decision.' },
              ].map((agent, i) => (
                <motion.div 
                  key={i}
                  variants={fadeIn}
                  className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-xl hover:shadow-slate-200/50 transition-all group"
                >
                  <div className={`w-12 h-12 rounded-xl ${agent.bg} ${agent.color} flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform`}>
                    <agent.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{agent.name} Agent</h3>
                  <p className="text-xs text-slate-500 leading-relaxedfont-medium">
                    {agent.desc}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* 5. HOW IT WORKS - EXAMPLE WALKTHROUGH */}
        <section id="how-it-works" className="py-24 bg-white border-y border-slate-200">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col lg:flex-row gap-16 items-center">
              <div className="lg:w-1/2 space-y-8">
                <h2 className="text-4xl font-bold tracking-tight text-slate-900 leading-tight">
                  From Failure to Success: <br/><span className="text-blue-600">The Healing Loop</span>
                </h2>
                <div className="space-y-2">
                  {[
                    "AI detects a missing document in onboarding",
                    "Analyzer flags it as a 'Critical Delay'",
                    "Decision Agent triggers a direct reminder to employee",
                    "Still ignored? AI automatically reassigns to HR Lead",
                    "Process completes without a single manager check"
                  ].map((step, i) => (
                    <div key={i} className="flex items-center gap-4 py-3 border-b border-slate-100 italic font-medium last:border-0 hover:bg-slate-50 px-2 transition-colors rounded">
                      <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold shrink-0">{i+1}</span>
                      <span className="text-slate-700">{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:w-1/2 w-full">
                <div className="relative p-1 bg-slate-900 rounded-[2rem] shadow-2xl overflow-hidden group">
                  <div className="absolute inset-0 bg-blue-500 transition-opacity opacity-10 group-hover:opacity-20 blur-2xl"></div>
                   <div className="relative bg-white rounded-[1.8rem] border border-slate-800/10 overflow-hidden">
                     <div className="h-10 border-b border-slate-100 flex items-center px-4 gap-2 bg-slate-50/50">
                        <div className="flex gap-1.5">
                           <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
                           <div className="w-2.5 h-2.5 rounded-full bg-amber-400"></div>
                           <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
                        </div>
                        <div className="flex-1 text-center font-mono text-[10px] text-slate-400">autoflow-agent.log</div>
                     </div>
                     <div className="p-8 space-y-6">
                       <div className="font-mono text-xs space-y-2">
                         <div className="text-blue-600">[09:00] Observer: Scanning Onboarding Flow...</div>
                         <div className="text-red-500 font-bold">[09:02] ALERT: SLA Breach detected in Step 2.</div>
                         <div className="text-violet-600">[09:02] Analyzer: Missing document from J. Martinez</div>
                         <div className="text-amber-600">[09:03] Action: Auto-reminder sent to J. Martinez</div>
                         <div className="text-slate-400 italic mt-4">// Wait 2 hours //</div>
                         <div className="text-red-500 font-bold">[11:05] ALERT: Task still incomplete. Escalating.</div>
                         <div className="text-emerald-600 font-bold">[11:06] SUCCESS: Reassigned to Sarah Chen (Ops Lead)</div>
                       </div>
                       <div className="pt-4 border-t border-slate-100 flex justify-between items-center text-xs text-slate-500">
                         <span>AI Orchestration active</span>
                         <span className="flex items-center gap-1.5 text-green-600 font-bold">
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                            Auto-Recovering
                         </span>
                       </div>
                     </div>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. BENEFITS GRID */}
        <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
              <div className="space-y-4">
                <Zap className="w-8 h-8 text-blue-400" />
                <h3 className="text-xl font-bold">Saves Time</h3>
                <p className="text-slate-400 text-sm leading-relaxed">No more infinite email threads asking "Is this done yet?"</p>
              </div>
              <div className="space-y-4">
                <Clock className="w-8 h-8 text-blue-400" />
                <h3 className="text-xl font-bold">Reduces Delays</h3>
                <p className="text-slate-400 text-sm leading-relaxed">AI acts in milliseconds to detect a breach that humans might take days to notice.</p>
              </div>
              <div className="space-y-4">
                <ShieldCheck className="w-8 h-8 text-blue-400" />
                <h3 className="text-xl font-bold">Auto-Recovery</h3>
                <p className="text-slate-400 text-sm leading-relaxed">Problems are solved before you even know they existed.</p>
              </div>
              <div className="space-y-4">
                <History className="w-8 h-8 text-blue-400" />
                <h3 className="text-xl font-bold">Full Transparency</h3>
                <p className="text-slate-400 text-sm leading-relaxed">A complete, immutable log of every action the AI manager took.</p>
              </div>
            </div>
            
            <motion.div 
               className="mt-24 p-12 rounded-[2.5rem] bg-gradient-to-br from-blue-600 to-indigo-700 text-center space-y-8"
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
            >
               <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Ready for a smart office assistant?</h2>
               <p className="text-lg text-blue-100 max-w-xl mx-auto">
                 An AI system that not only monitors workflows but automatically fixes delays and completes tasks without human intervention.
               </p>
               <Link 
                 to="/dashboard"
                 className="inline-flex items-center gap-2 bg-white text-blue-700 px-10 py-5 rounded-2xl font-extrabold text-xl transition-all hover:shadow-2xl hover:bg-blue-50 active:scale-95 group"
               >
                 Launch Command Center <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
               </Link>
            </motion.div>
          </div>
          
          {/* Abstract background shapes */}
          <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"></div>
        </section>
      </main>

      {/* 7. FOOTER */}
      <footer className="bg-white pt-24 pb-12 px-6 border-t border-slate-200">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
          <div className="space-y-6 max-w-sm">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white fill-current" />
              </div>
              <span className="font-bold text-xl tracking-tight text-slate-900">AutoFlow AI</span>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed font-medium italic">
              "The self-healing workflow system that manages itself."
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-16">
            <div className="space-y-4">
              <h4 className="font-bold text-slate-900 text-xs uppercase tracking-widest">Platform</h4>
              <nav className="flex flex-col gap-3 text-sm font-semibold text-slate-500">
                <a href="#problem" className="hover:text-blue-600 transition-colors">How it works</a>
                <Link to="/dashboard" className="hover:text-blue-600 transition-colors">Dashboard</Link>
                <Link to="/monitor" className="hover:text-blue-600 transition-colors">Monitor</Link>
              </nav>
            </div>
            <div className="space-y-4">
              <h4 className="font-bold text-slate-900 text-xs uppercase tracking-widest">Company</h4>
              <nav className="flex flex-col gap-3 text-sm font-semibold text-slate-500">
                <span className="hover:text-blue-600 transition-colors cursor-pointer">About Us</span>
                <span className="hover:text-blue-600 transition-colors cursor-pointer">Security</span>
              </nav>
            </div>
            <div className="space-y-4">
              <h4 className="font-bold text-slate-900 text-xs uppercase tracking-widest">Legal</h4>
              <nav className="flex flex-col gap-3 text-sm font-semibold text-slate-500">
                <span className="hover:text-blue-600 transition-colors cursor-pointer">Privacy</span>
                <span className="hover:text-blue-600 transition-colors cursor-pointer">Terms</span>
              </nav>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-slate-400 font-bold uppercase tracking-wider">
          <p>© 2026 AutoFlow AI. All rights reserved.</p>
          <div className="flex gap-8">
             <span>Human-Centric Design</span>
             <span>AI Orchestration</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
