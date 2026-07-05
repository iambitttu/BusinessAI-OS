"use client";

import React, { useState, useEffect, useRef } from "react";
import { 
  Sparkles, 
  Plus, 
  Search, 
  Bell, 
  Gift, 
  ChevronDown,
  LayoutDashboard, 
  Users, 
  GitFork, 
  FolderOpen, 
  Layers, 
  LineChart, 
  ShoppingBag, 
  Settings, 
  Shield, 
  X, 
  Play, 
  ArrowRight, 
  Activity, 
  DollarSign, 
  Cpu, 
  CheckCircle2, 
  Calendar, 
  User, 
  PlusCircle, 
  FileText, 
  Workflow, 
  Share2, 
  Database, 
  MessageSquare,
  UploadCloud,
  Terminal,
  Check,
  ToggleLeft,
  Key,
  CreditCard
} from "lucide-react";

export default function DashboardPage() {
  const [activeNav, setActiveNav] = useState("Dashboard");
  const [showBanner, setShowBanner] = useState(true);

  // Unified State for Fleet & Marketplace installation
  const [fleet, setFleet] = useState([
    { id: "1", name: "CEO Agent", role: "CEO", tasks: 142, success: 98.6, interactions: "2,431", cost: "$18.42", color: "indigo", model: "GPT-4o", provider: "OpenAI", department: "Executive", prompt: "You are the CEO Agent. Coordinate workflows and synthesize executive reports." },
    { id: "2", name: "Sales Agent", role: "SALES", tasks: 312, success: 97.1, interactions: "6,521", cost: "$52.18", color: "emerald", model: "GPT-4o-mini", provider: "OpenAI", department: "Sales", prompt: "You are the Sales Agent. Manage lead generation and outbound pipeline drafts." },
    { id: "3", name: "Marketing Agent", role: "MARKETING", tasks: 276, success: 96.3, interactions: "5,812", cost: "$41.32", color: "orange", model: "Claude 3.5 Sonnet", provider: "Anthropic", department: "Marketing", prompt: "You are the Marketing Agent. Generate content assets, SEO blueprints, and campaign scripts." },
    { id: "4", name: "Customer Support Agent", role: "SUPPORT", tasks: 365, success: 94.8, interactions: "7,245", cost: "$61.09", color: "sky", model: "Gemini 1.5 Flash", provider: "Google", department: "Customer Support", prompt: "You are the Customer Support Agent. Answer FAQs using document RAG sources." },
    { id: "5", name: "HR Agent", role: "HR", tasks: 153, success: 97.8, interactions: "2,876", cost: "$23.11", color: "pink", model: "Claude 3.5 Sonnet", provider: "Anthropic", department: "Human Resources", prompt: "You are the HR Agent. Assist in screening resumes, scheduling interviews, and Q&A on policies." }
  ]);

  // Sidebar Items
  const navItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Agents", icon: Users },
    { name: "Workflows", icon: GitFork },
    { name: "Knowledge Base", icon: FolderOpen },
    { name: "Integrations", icon: Layers },
    { name: "Analytics", icon: LineChart },
    { name: "Marketplace", icon: ShoppingBag },
    { name: "Settings", icon: Settings }
  ];

  // -------------------------------------------------------------
  // TAB 1: DASHBOARD COMPONENT
  // -------------------------------------------------------------
  const renderDashboard = () => {
    // Recent Activity data
    const activities = [
      { agent: "Marketing Agent", action: "completed a task", target: "Q3 Campaign Strategy", time: "2m ago", type: "success" },
      { agent: "Sales Agent", action: "added 15 new leads", target: "Imported from HubSpot", time: "15m ago", type: "add" },
      { agent: "CEO Agent", action: "generated report", target: "Executive Summary - July", time: "1h ago", type: "report" },
      { agent: "Customer Support Agent", action: "resolved ticket", target: "Ticket #1245", time: "2h ago", type: "support" },
      { agent: "Workflow \"Product Launch\"", action: "executed", target: "7 steps completed", time: "3h ago", type: "workflow" }
    ];

    return (
      <div className="space-y-6 animate-fadeIn">
        {/* Date Selector Row */}
        <div className="flex justify-end">
          <button className="bg-white border border-slate-200/80 rounded-lg px-3 py-1.5 text-[11px] font-semibold text-slate-700 flex items-center space-x-1.5 shadow-sm hover:bg-slate-50 transition-all">
            <Calendar className="h-3.5 w-3.5 text-slate-400" />
            <span>Jun 28 – Jul 5, 2025</span>
            <ChevronDown className="h-3 w-3 text-slate-400" />
          </button>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Card 1: Total Agents */}
          <div className="bg-white border border-slate-200/60 rounded-2xl p-5 shadow-sm flex flex-col justify-between h-36">
            <div className="flex justify-between items-start">
              <div className="text-left space-y-1">
                <p className="text-xs text-slate-500 font-semibold">Total Agents</p>
                <p className="text-2xl font-bold font-outfit text-slate-900">{fleet.length}</p>
                <p className="text-[10px] text-indigo-600 font-bold">+2 this week</p>
              </div>
              <div className="h-8 w-8 bg-indigo-50 border border-indigo-100 rounded-lg flex items-center justify-center text-indigo-600">
                <Users className="h-4.5 w-4.5" />
              </div>
            </div>
            <div className="w-full h-8 mt-2">
              <svg className="w-full h-full" viewBox="0 0 100 20" preserveAspectRatio="none">
                <path d="M 0 15 Q 15 5 30 15 T 60 5 T 90 15 T 100 10" fill="none" stroke="#6366F1" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
          </div>

          {/* Card 2: Tasks Completed */}
          <div className="bg-white border border-slate-200/60 rounded-2xl p-5 shadow-sm flex flex-col justify-between h-36">
            <div className="flex justify-between items-start">
              <div className="text-left space-y-1">
                <p className="text-xs text-slate-500 font-semibold">Tasks Completed</p>
                <p className="text-2xl font-bold font-outfit text-slate-900">1,248</p>
                <p className="text-[10px] text-emerald-600 font-bold">+18.6% vs last week</p>
              </div>
              <div className="h-8 w-8 bg-emerald-50 border border-emerald-100 rounded-lg flex items-center justify-center text-emerald-600">
                <CheckCircle2 className="h-4.5 w-4.5" />
              </div>
            </div>
            <div className="w-full h-8 mt-2">
              <svg className="w-full h-full" viewBox="0 0 100 20" preserveAspectRatio="none">
                <path d="M 0 15 Q 20 18 40 8 T 80 12 T 100 5" fill="none" stroke="#10B981" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
          </div>

          {/* Card 3: Total Interactions */}
          <div className="bg-white border border-slate-200/60 rounded-2xl p-5 shadow-sm flex flex-col justify-between h-36">
            <div className="flex justify-between items-start">
              <div className="text-left space-y-1">
                <p className="text-xs text-slate-500 font-semibold">Total Interactions</p>
                <p className="text-2xl font-bold font-outfit text-slate-900">24,532</p>
                <p className="text-[10px] text-blue-600 font-bold">+24.1% vs last week</p>
              </div>
              <div className="h-8 w-8 bg-blue-50 border border-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                <Activity className="h-4.5 w-4.5" />
              </div>
            </div>
            <div className="w-full h-8 mt-2">
              <svg className="w-full h-full" viewBox="0 0 100 20" preserveAspectRatio="none">
                <path d="M 0 15 Q 10 10 30 18 T 70 8 T 100 12" fill="none" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
          </div>

          {/* Card 4: Total Cost */}
          <div className="bg-white border border-slate-200/60 rounded-2xl p-5 shadow-sm flex flex-col justify-between h-36">
            <div className="flex justify-between items-start">
              <div className="text-left space-y-1">
                <p className="text-xs text-slate-500 font-semibold">Total Cost (USD)</p>
                <p className="text-2xl font-bold font-outfit text-slate-900">$432.16</p>
                <p className="text-[10px] text-emerald-600 font-bold">-6.3% vs last week</p>
              </div>
              <div className="h-8 w-8 bg-orange-50 border border-orange-100 rounded-lg flex items-center justify-center text-orange-600">
                <span className="font-bold text-xs">$</span>
              </div>
            </div>
            <div className="w-full h-8 mt-2">
              <svg className="w-full h-full" viewBox="0 0 100 20" preserveAspectRatio="none">
                <path d="M 0 15 Q 25 2 50 15 T 100 5" fill="none" stroke="#F97316" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
          </div>
        </div>

        {/* Dashboard Performance Table & Activity Log */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white border border-slate-200/60 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-sm font-bold text-slate-900 font-outfit">Agent Performance</h3>
              <button className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 text-[10px] font-bold text-slate-600 flex items-center space-x-1">
                <span>Last 7 days</span>
                <ChevronDown className="h-3 w-3 text-slate-400" />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 text-[10px] text-slate-400 uppercase font-semibold">
                    <th className="pb-3 pl-1">Agent</th>
                    <th className="pb-3 text-right">Tasks</th>
                    <th className="pb-3 px-6 text-center">Success Rate</th>
                    <th className="pb-3 text-right">Interactions</th>
                    <th className="pb-3 text-right pr-1">Cost</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {fleet.map((agent, index) => (
                    <tr key={index} className="hover:bg-slate-50/50 transition-colors">
                      <td className="py-3.5 pl-1 flex items-center space-x-3">
                        <div className={`h-7 w-7 rounded-lg flex items-center justify-center text-[10px] font-bold bg-${agent.color}-50 text-${agent.color}-600`}>
                          {agent.name.substring(0, 1)}
                        </div>
                        <div>
                          <p className="font-bold text-slate-950">{agent.name}</p>
                          <p className="text-[10px] text-slate-400 mt-0.5">{agent.role}</p>
                        </div>
                      </td>
                      <td className="py-3.5 text-right font-medium text-slate-700">{agent.tasks}</td>
                      <td className="py-3.5 px-6">
                        <div className="flex items-center justify-center space-x-3">
                          <div className="w-20 bg-slate-100 rounded-full h-1.5">
                            <div className="bg-indigo-600 h-1.5 rounded-full" style={{ width: `${agent.success}%` }}></div>
                          </div>
                          <span className="font-bold text-emerald-600 text-[10px] shrink-0">{agent.success}%</span>
                        </div>
                      </td>
                      <td className="py-3.5 text-right font-medium text-slate-700">{agent.interactions}</td>
                      <td className="py-3.5 text-right font-bold text-slate-900 pr-1">{agent.cost}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-4 pt-2 text-center border-t border-slate-50">
              <button 
                onClick={() => setActiveNav("Agents")}
                className="text-[10px] font-bold text-slate-600 bg-slate-50 hover:bg-slate-100 border border-slate-200/80 px-4 py-1.5 rounded-lg transition-all"
              >
                View All Agents
              </button>
            </div>
          </div>

          {/* Activity Log */}
          <div className="bg-white border border-slate-200/60 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-sm font-bold text-slate-900 font-outfit">Recent Activity</h3>
                <span className="text-[9px] bg-slate-50 border border-slate-200 text-slate-500 px-2 py-0.5 rounded font-mono">Live</span>
              </div>
              <div className="space-y-4">
                {activities.map((act, index) => (
                  <div key={index} className="flex items-start space-x-3.5 text-[11px] leading-relaxed">
                    <div className={`h-6.5 w-6.5 rounded-full flex items-center justify-center shrink-0 border mt-0.5 ${
                      act.type === "success" ? "bg-emerald-50 text-emerald-600 border-emerald-100" :
                      act.type === "add" ? "bg-indigo-50 text-indigo-600 border-indigo-100" :
                      act.type === "report" ? "bg-purple-50 text-purple-600 border-purple-100" :
                      act.type === "support" ? "bg-blue-50 text-blue-600 border-blue-100" :
                      "bg-orange-50 text-orange-600 border-orange-100"
                    }`}>
                      <span className="font-bold text-[9px]">{act.agent.substring(0, 1)}</span>
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-slate-800">
                        <strong className="font-bold text-slate-950">{act.agent}</strong> {act.action}
                      </p>
                      <p className="text-[10px] text-slate-400 mt-0.5">{act.target}</p>
                    </div>
                    <span className="text-[9px] text-slate-400 shrink-0 font-mono">{act.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Interactions Graph & Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white border border-slate-200/60 rounded-2xl p-6 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 font-outfit mb-5">Interactions Overview</h3>
            <div className="relative w-full h-48 mt-4">
              <div className="absolute left-[54%] top-[12%] bg-slate-900 text-white text-[10px] px-2 py-1 rounded-md shadow-lg pointer-events-none transform -translate-x-1/2">
                <p className="font-semibold">Jul 2, 2025</p>
                <p className="font-bold text-indigo-400">6,521 Interactions</p>
              </div>
              <svg className="w-full h-full" viewBox="0 0 100 40" preserveAspectRatio="none">
                <line x1="0" y1="10" x2="100" y2="10" stroke="#F1F5F9" strokeWidth="0.5" />
                <line x1="0" y1="20" x2="100" y2="20" stroke="#F1F5F9" strokeWidth="0.5" />
                <line x1="0" y1="30" x2="100" y2="30" stroke="#F1F5F9" strokeWidth="0.5" />
                <line x1="0" y1="40" x2="100" y2="40" stroke="#E2E8F0" strokeWidth="0.5" />
                <defs>
                  <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366F1" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#6366F1" stopOpacity="0.00" />
                  </linearGradient>
                </defs>
                <path d="M 0 40 Q 15 30 30 22 T 60 14 T 90 20 T 100 24 L 100 40 L 0 40 Z" fill="url(#chartGradient)" />
                <path d="M 0 30 Q 15 22 30 18 T 60 12 T 90 18 T 100 20" fill="none" stroke="#6366F1" strokeWidth="1.5" strokeLinecap="round" />
                <circle cx="56" cy="13.5" r="1.5" fill="#6366F1" stroke="#FFFFFF" strokeWidth="0.5" />
              </svg>
              <div className="flex justify-between text-[9px] text-slate-400 font-semibold font-mono pt-3 px-1">
                <span>Jun 28</span>
                <span>Jun 29</span>
                <span>Jun 30</span>
                <span>Jul 1</span>
                <span>Jul 2</span>
                <span>Jul 3</span>
                <span>Jul 4</span>
                <span>Jul 5</span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white border border-slate-200/60 rounded-2xl p-6 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 font-outfit mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-3">
              <button onClick={() => setActiveNav("Agents")} className="p-3 bg-indigo-50/50 border border-indigo-100 hover:border-indigo-200 rounded-xl transition-all text-left flex flex-col justify-between h-20 group">
                <PlusCircle className="h-4.5 w-4.5 text-indigo-600" />
                <div>
                  <p className="text-[10px] font-bold text-slate-900 group-hover:text-indigo-600">Create New Agent</p>
                  <p className="text-[8px] text-slate-400 mt-0.5">Build a custom AI agent</p>
                </div>
              </button>
              <button onClick={() => setActiveNav("Workflows")} className="p-3 bg-emerald-50/50 border border-emerald-100 hover:border-emerald-200 rounded-xl transition-all text-left flex flex-col justify-between h-20 group">
                <Workflow className="h-4.5 w-4.5 text-emerald-600" />
                <div>
                  <p className="text-[10px] font-bold text-slate-900 group-hover:text-emerald-600">Create Workflow</p>
                  <p className="text-[8px] text-slate-400 mt-0.5">Automate business process</p>
                </div>
              </button>
              <button onClick={() => setActiveNav("Knowledge Base")} className="p-3 bg-blue-50/50 border border-blue-100 hover:border-blue-200 rounded-xl transition-all text-left flex flex-col justify-between h-20 group">
                <FileText className="h-4.5 w-4.5 text-blue-600" />
                <div>
                  <p className="text-[10px] font-bold text-slate-900 group-hover:text-blue-600">Upload Knowledge</p>
                  <p className="text-[8px] text-slate-400 mt-0.5">Add documents to AI</p>
                </div>
              </button>
              <button onClick={() => setActiveNav("Integrations")} className="p-3 bg-orange-50/50 border border-orange-100 hover:border-orange-200 rounded-xl transition-all text-left flex flex-col justify-between h-20 group">
                <Share2 className="h-4.5 w-4.5 text-orange-600" />
                <div>
                  <p className="text-[10px] font-bold text-slate-900 group-hover:text-orange-600">Connect Integration</p>
                  <p className="text-[8px] text-slate-400 mt-0.5">Connect your tools</p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // -------------------------------------------------------------
  // TAB 2: AGENTS MANAGEMENT COMPONENT
  // -------------------------------------------------------------
  const [selectedAgentId, setSelectedAgentId] = useState("1");
  const [newAgentName, setNewAgentName] = useState("");
  const [newAgentRole, setNewAgentRole] = useState("CEO");
  const [newAgentPrompt, setNewAgentPrompt] = useState("");
  const [newAgentModel, setNewAgentModel] = useState("GPT-4o");

  const selectedAgent = fleet.find(a => a.id === selectedAgentId) || fleet[0];

  const handleAddAgent = () => {
    if (!newAgentName.trim() || !newAgentPrompt.trim()) return;

    const colors = ["indigo", "emerald", "orange", "sky", "pink", "purple"];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    const newAgent = {
      id: `${fleet.length + 1}`,
      name: newAgentName,
      role: newAgentRole,
      tasks: 0,
      success: 100.0,
      interactions: "0",
      cost: "$0.00",
      color: randomColor,
      model: newAgentModel,
      provider: newAgentModel.startsWith("GPT") ? "OpenAI" : newAgentModel.startsWith("Claude") ? "Anthropic" : "Google",
      department: newAgentRole + " Team",
      prompt: newAgentPrompt
    };

    setFleet([...fleet, newAgent]);
    setNewAgentName("");
    setNewAgentPrompt("");
  };

  const renderAgents = () => {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-left animate-fadeIn">
        
        {/* Left Side: Fleet List & Creator Form */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* List Deployed Fleet */}
          <div className="bg-white border border-slate-200/60 rounded-2xl p-6 shadow-sm">
            <h3 className="text-sm font-bold font-outfit text-slate-900 mb-4">Deployed Agents</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {fleet.map((agent) => (
                <div 
                  key={agent.id}
                  onClick={() => setSelectedAgentId(agent.id)}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    selectedAgentId === agent.id 
                      ? "border-indigo-500 bg-indigo-50/10 shadow-sm" 
                      : "border-slate-100 hover:border-slate-200 bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`h-8 w-8 rounded-lg flex items-center justify-center text-xs font-bold bg-${agent.color}-50 text-${agent.color}-600`}>
                        {agent.role.substring(0, 3)}
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-slate-900">{agent.name}</h4>
                        <p className="text-[10px] text-slate-400">{agent.department}</p>
                      </div>
                    </div>
                    <span className="text-[9px] bg-slate-50 border border-slate-100 text-slate-400 px-2 py-0.5 rounded font-mono">
                      {agent.model}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Create Custom Agent Form */}
          <div className="bg-white border border-slate-200/60 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="text-sm font-bold font-outfit text-slate-900">Create Custom Agent</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Agent Name</label>
                <input 
                  type="text" 
                  value={newAgentName}
                  onChange={(e) => setNewAgentName(e.target.value)}
                  placeholder="e.g. Outreach Specialist" 
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Role Type</label>
                <select 
                  value={newAgentRole}
                  onChange={(e) => setNewAgentRole(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs focus:outline-none focus:border-indigo-500"
                >
                  <option value="CEO">CEO</option>
                  <option value="SALES">Sales</option>
                  <option value="MARKETING">Marketing</option>
                  <option value="SUPPORT">Customer Support</option>
                  <option value="HR">HR</option>
                  <option value="FINANCE">Finance</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Model Node</label>
                <select 
                  value={newAgentModel}
                  onChange={(e) => setNewAgentModel(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs focus:outline-none focus:border-indigo-500"
                >
                  <option value="GPT-4o">GPT-4o (OpenAI)</option>
                  <option value="GPT-4o-mini">GPT-4o-mini (OpenAI)</option>
                  <option value="Claude 3.5 Sonnet">Claude 3.5 Sonnet (Anthropic)</option>
                  <option value="Gemini 1.5 Flash">Gemini 1.5 Flash (Google)</option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">System Prompt Blueprint</label>
              <textarea 
                rows={3}
                value={newAgentPrompt}
                onChange={(e) => setNewAgentPrompt(e.target.value)}
                placeholder="Give your agent detailed guidelines..." 
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs focus:outline-none focus:border-indigo-500 font-mono"
              />
            </div>

            <button 
              onClick={handleAddAgent}
              className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2 px-4 rounded-lg text-xs transition-all shadow-md shadow-indigo-600/10 flex items-center space-x-1.5"
            >
              <PlusCircle className="h-4 w-4" />
              <span>Deploy to Fleet</span>
            </button>

          </div>

        </div>

        {/* Right Side: Selected Agent Details Inspector */}
        <div className="bg-white border border-slate-200/60 rounded-2xl p-6 shadow-sm space-y-5 h-fit">
          <div className="flex flex-col items-center border-b border-slate-100 pb-4">
            <div className={`h-12 w-12 rounded-xl flex items-center justify-center font-extrabold text-sm text-white bg-gradient-to-tr from-indigo-500 to-purple-600 mb-2 shadow-md shadow-indigo-500/10`}>
              {selectedAgent.role.substring(0, 3)}
            </div>
            <h4 className="text-sm font-extrabold text-slate-900">{selectedAgent.name}</h4>
            <span className="text-[9px] bg-slate-50 border border-slate-100 text-slate-400 px-2.5 py-0.5 rounded font-mono mt-1">
              {selectedAgent.model}
            </span>
          </div>

          <div className="space-y-2">
            <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Active System Prompt</p>
            <div className="bg-slate-50 border border-slate-100 rounded-lg p-3 text-[10px] text-slate-600 leading-relaxed max-h-36 overflow-y-auto font-mono">
              {selectedAgent.prompt}
            </div>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between py-2 border-b border-slate-100">
              <span className="text-slate-400">Department Pool</span>
              <span className="text-slate-800 font-semibold">{selectedAgent.department}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-slate-100">
              <span className="text-slate-400">Total Run Latency</span>
              <span className="text-slate-800 font-mono font-semibold">{selectedAgent.latency}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-slate-100">
              <span className="text-slate-400">Accrued Tokens</span>
              <span className="text-slate-800 font-mono font-semibold">{selectedAgent.interactions}</span>
            </div>
          </div>
        </div>

      </div>
    );
  };

  // -------------------------------------------------------------
  // TAB 3: WORKFLOWS ORCHESTRATION COMPONENT
  // -------------------------------------------------------------
  const [simStatus, setSimStatus] = useState("idle"); // idle, running, completed
  const [simStep, setSimStep] = useState(0);
  const [consoleLogs, setConsoleLogs] = useState<string[]>([
    "Workflow coordinator active. DB RLS validation connected.",
    "System check completed. Next-DAG compiling engine online."
  ]);

  const runWorkflowSimulation = () => {
    if (simStatus === "running") return;
    setSimStatus("running");
    setSimStep(0);
    setConsoleLogs(prev => [
      ...prev,
      `[${new Date().toLocaleTimeString()}] 🚀 Triggering Product Launch Workflow Run...`,
      `[${new Date().toLocaleTimeString()}] [CEO] Commencing strategic assessment step...`
    ]);

    setTimeout(() => {
      setSimStep(1);
      setConsoleLogs(prev => [
        ...prev,
        `[${new Date().toLocaleTimeString()}] [CEO] ✔ Done. Strategic details saved to shared state.`,
        `[${new Date().toLocaleTimeString()}] [RESEARCH] Fetching competitor vector models in Qdrant...`
      ]);
    }, 1500);

    setTimeout(() => {
      setSimStep(2);
      setConsoleLogs(prev => [
        ...prev,
        `[${new Date().toLocaleTimeString()}] [RESEARCH] ✔ Done. Scanned competitor index files.`,
        `[${new Date().toLocaleTimeString()}] [MARKETING] Spawning copy draft layouts...`
      ]);
    }, 3000);

    setTimeout(() => {
      setSimStep(3);
      setSimStatus("completed");
      setConsoleLogs(prev => [
        ...prev,
        `[${new Date().toLocaleTimeString()}] [MARKETING] ✔ Done. Generated copywriting assets.`,
        `[${new Date().toLocaleTimeString()}] ⚙ Completed execution run successfully. Output merged.`
      ]);
    }, 4500);
  };

  const renderWorkflows = () => {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-left animate-fadeIn">
        
        {/* Left Side: Pipeline visual layout */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white border border-slate-200/60 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-bold font-outfit text-slate-900">Workflow Blueprint Executor</h3>
                <p className="text-xs text-slate-500">Trace model routing flow in "Product Launch Pipeline"</p>
              </div>
              <button 
                onClick={runWorkflowSimulation}
                disabled={simStatus === "running"}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center space-x-1.5 transition-all ${
                  simStatus === "running"
                    ? "bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200"
                    : "bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm"
                }`}
              >
                <Play className="h-3.5 w-3.5" />
                <span>{simStatus === "running" ? "Running flow..." : "Run Pipeline"}</span>
              </button>
            </div>

            {/* Visual Node Diagram */}
            <div className="p-5 bg-slate-50 border border-slate-100 rounded-xl mb-4">
              <div className="flex items-center space-x-2 overflow-x-auto py-2.5">
                
                {/* Node 1 */}
                <div className={`px-3 py-1.5 rounded-lg border text-xs font-mono flex items-center space-x-1.5 ${
                  simStep >= 1 ? "bg-indigo-50 border-indigo-200 text-indigo-600" :
                  simStep === 0 && simStatus === "running" ? "bg-purple-50 border-purple-200 text-purple-600 animate-pulse font-bold" :
                  "bg-white border-slate-200 text-slate-400"
                }`}>
                  {simStep >= 1 ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : null}
                  <span>CEO Agent</span>
                </div>
                
                <ChevronRight className="h-4 w-4 text-slate-300" />

                {/* Node 2 */}
                <div className={`px-3 py-1.5 rounded-lg border text-xs font-mono flex items-center space-x-1.5 ${
                  simStep >= 2 ? "bg-indigo-50 border-indigo-200 text-indigo-600" :
                  simStep === 1 && simStatus === "running" ? "bg-purple-50 border-purple-200 text-purple-600 animate-pulse font-bold" :
                  "bg-white border-slate-200 text-slate-400"
                }`}>
                  {simStep >= 2 ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : null}
                  <span>Research</span>
                </div>

                <ChevronRight className="h-4 w-4 text-slate-300" />

                {/* Node 3 */}
                <div className={`px-3 py-1.5 rounded-lg border text-xs font-mono flex items-center space-x-1.5 ${
                  simStep >= 3 ? "bg-indigo-50 border-indigo-200 text-indigo-600" :
                  simStep === 2 && simStatus === "running" ? "bg-purple-50 border-purple-200 text-purple-600 animate-pulse font-bold" :
                  "bg-white border-slate-200 text-slate-400"
                }`}>
                  {simStep >= 3 ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : null}
                  <span>Marketing</span>
                </div>

              </div>
            </div>

            {/* Simulated Shell Logger Output */}
            <div className="bg-[#0A0E17] rounded-xl border border-slate-900 p-4 font-mono text-[10px] text-indigo-300 space-y-2 h-44 overflow-y-auto">
              <div className="flex items-center space-x-2 border-b border-slate-800 pb-2 text-slate-500 font-bold mb-2">
                <Terminal className="h-3.5 w-3.5 text-indigo-500" />
                <span>DAG PROCESS MONITOR</span>
              </div>
              {consoleLogs.map((log, idx) => (
                <p key={idx}>
                  <span className="text-slate-600 mr-2">&gt;</span>
                  {log}
                </p>
              ))}
            </div>

          </div>
        </div>

        {/* Right Side: Available Workflows List */}
        <div className="bg-white border border-slate-200/60 rounded-2xl p-6 shadow-sm space-y-4 h-fit">
          <h3 className="text-sm font-bold font-outfit text-slate-900">Workflows Library</h3>
          
          <div className="space-y-3">
            <div className="p-3 bg-indigo-50/30 border border-indigo-100 rounded-xl">
              <p className="text-xs font-bold text-slate-900">Product Launch Strategy</p>
              <p className="text-[10px] text-slate-500 mt-0.5">CEO → Research → Marketing</p>
            </div>
            <div className="p-3 bg-white border border-slate-100 rounded-xl">
              <p className="text-xs font-bold text-slate-950">Support Ticket Escalation</p>
              <p className="text-[10px] text-slate-400 mt-0.5">Support → Ops → Slack Alert</p>
            </div>
            <div className="p-3 bg-white border border-slate-100 rounded-xl">
              <p className="text-xs font-bold text-slate-955">Lead Outbound Process</p>
              <p className="text-[10px] text-slate-400 mt-0.5">Sales → Custom RAG search → Email</p>
            </div>
          </div>
        </div>

      </div>
    );
  };

  // -------------------------------------------------------------
  // TAB 4: KNOWLEDGE BASE COMPONENT (RAG)
  // -------------------------------------------------------------
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [uploadProgress, setUploadProgress] = useState(-1);
  const [docs, setDocs] = useState([
    { name: "Handbook_2026.pdf", chunks: 142, date: "2 hours ago" },
    { name: "Finance_Sheet.xlsx", chunks: 540, date: "5 hours ago" }
  ]);

  const handleUploadSimulation = () => {
    if (uploadProgress !== -1) return;
    setUploadProgress(0);
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setDocs([
              ...docs,
              { name: "Security_Guidelines.pdf", chunks: 85, date: "Just now" }
            ]);
            setUploadProgress(-1);
            setConsoleLogs(prevLogs => [
              ...prevLogs,
              `[${new Date().toLocaleTimeString()}] 📂 Vector indexed 'Security_Guidelines.pdf' successfully. Created 85 text chunks.`
            ]);
          }, 500);
          return 100;
        }
        return prev + 25;
      });
    }, 200);
  };

  const handleSearch = () => {
    if (!searchQuery.trim()) return;
    
    // Simulate RAG retrieval chunks
    setTimeout(() => {
      setSearchResults([
        {
          score: 0.892,
          text: "All employees must use multi-factor authentication (MFA) for accessing core systems...",
          source: "Security_Policy.pdf",
          chunk: 4
        },
        {
          score: 0.841,
          text: "MFA setups require Microsoft Authenticator or Google Authenticator apps linked to verified emails...",
          source: "Handbook_2026.pdf",
          chunk: 12
        }
      ]);
    }, 300);
  };

  const renderKnowledgeBase = () => {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-left animate-fadeIn">
        
        {/* Left Side: Drag/Drop Upload and List */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Uploader Box */}
          <div 
            onClick={handleUploadSimulation}
            className="border-2 border-dashed border-slate-200 hover:border-indigo-500 hover:bg-indigo-50/5 rounded-2xl p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-all"
          >
            <UploadCloud className="h-8 w-8 text-indigo-600 mb-2 animate-bounce" />
            {uploadProgress !== -1 ? (
              <div className="w-full max-w-xs space-y-2">
                <p className="text-xs text-slate-600 font-bold">Uploading & Splitting chunks...</p>
                <div className="w-full bg-slate-100 rounded-full h-1.5">
                  <div className="bg-indigo-600 h-1.5 rounded-full transition-all" style={{ width: `${uploadProgress}%` }}></div>
                </div>
              </div>
            ) : (
              <div>
                <p className="text-xs font-bold text-slate-800">Upload internal manuals, PDFs or Excel sheets</p>
                <p className="text-[10px] text-slate-400 mt-1">Files are automatically parsed, split, and vector indexed in Qdrant.</p>
              </div>
            )}
          </div>

          {/* List of Files */}
          <div className="bg-white border border-slate-200/60 rounded-2xl p-6 shadow-sm">
            <h3 className="text-sm font-bold font-outfit text-slate-900 mb-4">Indexed Documents</h3>
            <div className="space-y-3">
              {docs.map((doc, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 border border-slate-100 rounded-xl">
                  <div className="flex items-center space-x-3">
                    <FileText className="h-4.5 w-4.5 text-indigo-500" />
                    <div>
                      <p className="text-xs font-bold text-slate-900">{doc.name}</p>
                      <p className="text-[9px] text-slate-400 font-mono">{doc.chunks} vector chunks</p>
                    </div>
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono">{doc.date}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Side: Semantic Search Tester */}
        <div className="bg-white border border-slate-200/60 rounded-2xl p-6 shadow-sm space-y-5 h-fit">
          <div className="space-y-1">
            <h3 className="text-sm font-bold font-outfit text-slate-900">Semantic Search Tool</h3>
            <p className="text-[10px] text-slate-400">Directly query organization's vector space.</p>
          </div>

          <div className="flex space-x-2">
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="e.g. MFA policy"
              className="flex-1 bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs focus:outline-none focus:border-indigo-500"
            />
            <button 
              onClick={handleSearch}
              className="bg-indigo-600 hover:bg-indigo-500 text-white p-2 rounded-lg"
            >
              <Search className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Search Result Chunks */}
          <div className="space-y-3">
            {searchResults.map((res, idx) => (
              <div key={idx} className="p-3 bg-slate-50 border border-slate-100 rounded-lg space-y-2 text-left">
                <div className="flex items-center justify-between text-[9px] text-slate-400 border-b border-slate-100 pb-1">
                  <span>Source: <strong className="text-slate-600">{res.source} (Chunk {res.chunk})</strong></span>
                  <span className="text-emerald-600 font-mono font-bold">score: {res.score}</span>
                </div>
                <p className="text-[10px] text-slate-600 leading-relaxed italic">
                  "{res.text}"
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    );
  };

  // -------------------------------------------------------------
  // TAB 5: INTEGRATIONS HUB COMPONENT
  // -------------------------------------------------------------
  const [connections, setConnections] = useState<any>({
    Slack: true,
    Salesforce: false,
    GitHub: false,
    Notion: true,
    GoogleDrive: false
  });

  const toggleConnection = (name: string) => {
    setConnections({
      ...connections,
      [name]: !connections[name]
    });
  };

  const renderIntegrations = () => {
    const apps = [
      { name: "Slack", desc: "Push run updates and approval prompts.", category: "Communication", color: "purple" },
      { name: "Salesforce", desc: "Update sales pipeline prospects automatically.", category: "CRM", color: "sky" },
      { name: "GitHub", desc: "Orchestrate PR reviews and auto-fix code changes.", category: "Developer", color: "indigo" },
      { name: "Notion", desc: "Read and write templates to project folders.", category: "Productivity", color: "dark" },
      { name: "GoogleDrive", desc: "Index PDF documents for semantic RAG lookup.", category: "Storage", color: "emerald" }
    ];

    return (
      <div className="bg-white border border-slate-200/60 rounded-2xl p-6 shadow-sm text-left animate-fadeIn">
        <div className="mb-5">
          <h3 className="text-sm font-bold font-outfit text-slate-900">Third-Party Connectors</h3>
          <p className="text-xs text-slate-400 mt-0.5">Toggle status switches to connect your enterprise workflows.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {apps.map((app) => (
            <div key={app.name} className="p-4 border border-slate-100 hover:border-slate-200 rounded-xl bg-white flex items-center justify-between shadow-sm">
              <div className="flex items-center space-x-3.5">
                <div className="h-9 w-9 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center font-bold text-xs text-slate-700">
                  {app.name.substring(0, 2)}
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <h4 className="text-xs font-bold text-slate-900">{app.name}</h4>
                    <span className="text-[8px] bg-slate-50 border border-slate-100 text-slate-400 px-1.5 py-0.2 rounded font-mono">
                      {app.category}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1 leading-normal max-w-xs">{app.desc}</p>
                </div>
              </div>

              {/* Toggle Switch */}
              <button 
                onClick={() => toggleConnection(app.name)}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all border ${
                  connections[app.name]
                    ? "bg-emerald-50 text-emerald-600 border-emerald-100"
                    : "bg-slate-50 text-slate-400 border-slate-200"
                }`}
              >
                {connections[app.name] ? "Connected" : "Disconnect"}
              </button>

            </div>
          ))}
        </div>
      </div>
    );
  };

  // -------------------------------------------------------------
  // TAB 6: ANALYTICS GRAPHS COMPONENT
  // -------------------------------------------------------------
  const renderAnalytics = () => {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-left animate-fadeIn">
        
        {/* Token allocation chart */}
        <div className="bg-white border border-slate-200/60 rounded-2xl p-6 shadow-sm">
          <h3 className="text-xs font-bold font-outfit text-slate-900 mb-4 uppercase tracking-wider text-slate-400">Tokens by Agent</h3>
          <div className="space-y-4">
            <div className="space-y-1">
              <div className="flex justify-between text-[11px] font-bold">
                <span>CEO Agent</span>
                <span>450k tokens (37%)</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2">
                <div className="bg-indigo-600 h-2 rounded-full" style={{ width: "37%" }}></div>
              </div>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-[11px] font-bold">
                <span>Sales Agent</span>
                <span>320k tokens (26%)</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2">
                <div className="bg-emerald-600 h-2 rounded-full" style={{ width: "26%" }}></div>
              </div>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-[11px] font-bold">
                <span>Marketing Agent</span>
                <span>210k tokens (17%)</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2">
                <div className="bg-orange-500 h-2 rounded-full" style={{ width: "17%" }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Latency statistics */}
        <div className="bg-white border border-slate-200/60 rounded-2xl p-6 shadow-sm">
          <h3 className="text-xs font-bold font-outfit text-slate-900 mb-4 uppercase tracking-wider text-slate-400">Latency distribution (ms)</h3>
          <div className="h-40 flex items-end justify-between space-x-2 pt-4 px-2">
            <div className="flex-1 flex flex-col items-center space-y-2">
              <div className="w-full bg-indigo-150 rounded-t bg-indigo-100 h-16"></div>
              <span className="text-[9px] text-slate-400 font-mono">CEO</span>
            </div>
            <div className="flex-1 flex flex-col items-center space-y-2">
              <div className="w-full bg-indigo-500 rounded-t h-28"></div>
              <span className="text-[9px] text-slate-400 font-mono">Research</span>
            </div>
            <div className="flex-1 flex flex-col items-center space-y-2">
              <div className="w-full bg-indigo-400 rounded-t h-24"></div>
              <span className="text-[9px] text-slate-400 font-mono">Marketing</span>
            </div>
            <div className="flex-1 flex flex-col items-center space-y-2">
              <div className="w-full bg-indigo-200 rounded-t h-12"></div>
              <span className="text-[9px] text-slate-400 font-mono">Sales</span>
            </div>
            <div className="flex-1 flex flex-col items-center space-y-2">
              <div className="w-full bg-indigo-100 rounded-t h-6"></div>
              <span className="text-[9px] text-slate-400 font-mono">Support</span>
            </div>
          </div>
        </div>

      </div>
    );
  };

  // -------------------------------------------------------------
  // TAB 7: AGENT MARKETPLACE COMPONENT
  // -------------------------------------------------------------
  const marketplaceTemplates = [
    { name: "Cold Email Outbound Expert", role: "SALES", desc: "Drafts hyper-personalized cold outreach sequences based on prospect websites.", model: "Claude 3.5 Sonnet", cost: "Usage-based", installed: false },
    { name: "Legal Document Auditor", role: "LEGAL", desc: "Audits privacy policies, NDAs, and licensing agreements against standard checklists.", model: "GPT-4o", cost: "Usage-based", installed: false },
    { name: "Financial Forecaster Llama", role: "FINANCE", desc: "Processes ledger CSV spreadsheets and compiles quarterly expense budget models.", model: "GPT-4o", cost: "Usage-based", installed: false },
    { name: "Cold Lead Researcher", role: "RESEARCH", desc: "Performs background target company checks and exports pipeline drafts directly to HubSpot.", model: "Gemini 1.5 Pro", cost: "Usage-based", installed: false }
  ];

  const [templates, setTemplates] = useState(marketplaceTemplates);

  const handleInstallTemplate = (index: number) => {
    const t = templates[index];
    if (t.installed) return;

    // 1. Mark installed in state
    const updated = [...templates];
    updated[index].installed = true;
    setTemplates(updated);

    // 2. Add to fleet state
    const colors = ["indigo", "purple", "emerald", "orange", "sky"];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    
    const newAgent = {
      id: `${fleet.length + 1}`,
      name: t.name,
      role: t.role,
      tasks: 0,
      success: 100.0,
      interactions: "0",
      cost: "$0.00",
      color: randomColor,
      model: t.model,
      provider: t.model.startsWith("GPT") ? "OpenAI" : "Anthropic",
      department: t.role + " Marketplace Team",
      prompt: t.desc
    };

    setFleet([...fleet, newAgent]);
    
    setConsoleLogs(prev => [
      ...prev,
      `[${new Date().toLocaleTimeString()}] 🚀 Installed marketplace agent template: '${t.name}' into fleet.`
    ]);
  };

  const renderMarketplace = () => {
    return (
      <div className="bg-white border border-slate-200/60 rounded-2xl p-6 shadow-sm text-left animate-fadeIn">
        <div className="mb-5">
          <h3 className="text-sm font-bold font-outfit text-slate-900">Agent Template Marketplace</h3>
          <p className="text-xs text-slate-400 mt-0.5">Install ready-made, fine-tuned agent templates directly to your team.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {templates.map((tpl, idx) => (
            <div key={idx} className="p-4 border border-slate-100 rounded-xl bg-white flex flex-col justify-between h-40 shadow-sm hover:border-slate-200 transition-all">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[8px] bg-indigo-50 text-indigo-600 border border-indigo-100 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                    {tpl.role}
                  </span>
                  <span className="text-[9px] text-slate-400 font-mono">{tpl.model}</span>
                </div>
                <h4 className="text-xs font-bold text-slate-900 leading-tight">{tpl.name}</h4>
                <p className="text-[10px] text-slate-400 leading-relaxed line-clamp-2">{tpl.desc}</p>
              </div>

              <div className="flex justify-between items-center border-t border-slate-50 pt-2.5 mt-2">
                <span className="text-[10px] text-slate-500 font-medium">Cost: <strong className="text-slate-800">{tpl.cost}</strong></span>
                <button 
                  onClick={() => handleInstallTemplate(idx)}
                  disabled={tpl.installed}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all ${
                    tpl.installed
                      ? "bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed"
                      : "bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm"
                  }`}
                >
                  {tpl.installed ? "Installed" : "Install Template"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // -------------------------------------------------------------
  // TAB 8: SETTINGS & BILLING COMPONENT
  // -------------------------------------------------------------
  const renderSettings = () => {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-left animate-fadeIn">
        
        {/* User profile details */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white border border-slate-200/60 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="text-sm font-bold font-outfit text-slate-900 flex items-center space-x-1.5">
              <User className="h-4 w-4 text-indigo-650" />
              <span>User Settings</span>
            </h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Full Name</p>
                <input 
                  type="text" 
                  defaultValue="John Doe" 
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Email Address</p>
                <input 
                  type="text" 
                  defaultValue="john@acme.com" 
                  disabled
                  className="w-full bg-slate-100 border border-slate-200 rounded-lg p-2 text-xs text-slate-500 cursor-not-allowed"
                />
              </div>
            </div>
          </div>

          {/* API keys panel */}
          <div className="bg-white border border-slate-200/60 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="text-sm font-bold font-outfit text-slate-900 flex items-center space-x-1.5">
              <Key className="h-4 w-4 text-indigo-650" />
              <span>API Credentials</span>
            </h3>
            <p className="text-xs text-slate-400 leading-normal">
              Enter your own model provider API keys to utilize local budgets.
            </p>
            <div className="space-y-3">
              <div className="space-y-1">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">OpenAI API Key</p>
                <input 
                  type="password" 
                  placeholder="sk-........................" 
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Anthropic API Key</p>
                <input 
                  type="password" 
                  placeholder="sk-ant-...................." 
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Subscription Plan details */}
        <div className="bg-white border border-slate-200/60 rounded-2xl p-6 shadow-sm space-y-4 h-fit">
          <h3 className="text-sm font-bold font-outfit text-slate-900 flex items-center space-x-1.5">
            <CreditCard className="h-4 w-4 text-indigo-650" />
            <span>Subscription Plan</span>
          </h3>

          <div className="p-3 bg-indigo-50/50 border border-indigo-100 rounded-xl flex items-center justify-between">
            <div>
              <p className="text-xs font-extrabold text-indigo-650">Professional Plan</p>
              <p className="text-[9px] text-slate-500 mt-0.5">$199.00 / month</p>
            </div>
            <span className="text-[9px] bg-indigo-600 text-white px-2 py-0.5 rounded font-bold">Active</span>
          </div>

          <div className="space-y-2.5 text-xs border-t border-slate-50 pt-3">
            <div className="flex justify-between py-1 text-[11px]">
              <span className="text-slate-400">Monthly message tokens</span>
              <span className="text-slate-800 font-mono font-bold">500k limit</span>
            </div>
            <div className="flex justify-between py-1 text-[11px]">
              <span className="text-slate-400">Total active agents</span>
              <span className="text-slate-800 font-mono font-bold">Up to 30</span>
            </div>
          </div>
        </div>

      </div>
    );
  };

  // Switch navigation tabs
  const renderContent = () => {
    switch (activeNav) {
      case "Dashboard":
        return renderDashboard();
      case "Agents":
        return renderAgents();
      case "Workflows":
        return renderWorkflows();
      case "Knowledge Base":
        return renderKnowledgeBase();
      case "Integrations":
        return renderIntegrations();
      case "Analytics":
        return renderAnalytics();
      case "Marketplace":
        return renderMarketplace();
      case "Settings":
        return renderSettings();
      default:
        return renderDashboard();
    }
  };

  return (
    <div className="flex h-screen bg-[#F8FAFC] text-slate-900 font-sans antialiased overflow-hidden">
      
      {/* 1. Left Sidebar Navigation Container */}
      <aside className="w-64 bg-[#0A0D14] flex flex-col justify-between shrink-0 z-10 text-slate-300">
        <div className="flex flex-col h-full min-h-0">
          
          {/* Logo Frame */}
          <div className="p-6 flex items-center space-x-2.5">
            <div className="h-7 w-7 rounded-lg bg-indigo-600 flex items-center justify-center">
              <Sparkles className="h-4 w-4 text-white animate-pulse" />
            </div>
            <div className="text-left">
              <span className="font-outfit font-extrabold text-base text-white tracking-wide">
                BusinessAI OS
              </span>
              <span className="block text-[8px] text-slate-400 font-medium tracking-wider">AI Workforce for Your Business</span>
            </div>
          </div>

          {/* New Chat Button */}
          <div className="px-4 mb-4">
            <button className="w-full flex items-center justify-center space-x-2 bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-2.5 rounded-lg text-xs font-bold transition-all shadow-md shadow-indigo-600/10">
              <Plus className="h-4 w-4" />
              <span>New Chat</span>
            </button>
          </div>

          {/* Sidebar Navigation */}
          <nav className="flex-1 overflow-y-auto px-3 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeNav === item.name;
              return (
                <button
                  key={item.name}
                  onClick={() => setActiveNav(item.name)}
                  className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-xs font-semibold transition-all ${
                    isActive 
                      ? "bg-slate-800/80 text-white" 
                      : "text-slate-400 hover:bg-slate-900 hover:text-white"
                  }`}
                >
                  <Icon className={`h-4 w-4 ${isActive ? "text-indigo-400" : "text-slate-500"}`} />
                  <span>{item.name}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Upgrade Card & Profiles */}
        <div className="p-4 space-y-4 border-t border-slate-900 bg-slate-950/40">
          
          {/* Upgrade Banner */}
          <div className="bg-gradient-to-br from-[#1E1B4B] to-[#0F172A] border border-indigo-950 rounded-xl p-4 text-left relative overflow-hidden shadow-inner">
            <p className="text-xs font-bold text-white">Upgrade to Business</p>
            <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">
              Unlock advanced features, more agents and higher limits.
            </p>
            <button className="mt-3 w-full bg-indigo-600 hover:bg-indigo-500 text-white py-2 rounded-lg text-[10px] font-bold transition-all">
              Upgrade Now
            </button>
          </div>

          {/* Acme Corp dropdown selector */}
          <div className="flex items-center justify-between bg-slate-900/60 rounded-lg p-2 border border-slate-850">
            <div className="flex items-center space-x-2.5">
              <div className="h-6 w-6 rounded bg-slate-800 flex items-center justify-center">
                <Shield className="h-3.5 w-3.5 text-indigo-400" />
              </div>
              <div className="text-left">
                <p className="text-[10px] font-bold text-white">Acme Corporation</p>
                <p className="text-[8px] text-slate-400">Business Plan</p>
              </div>
            </div>
            <ChevronDown className="h-3.5 w-3.5 text-slate-500" />
          </div>

          {/* Profile card */}
          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center space-x-2.5">
              <div className="h-8 w-8 rounded-full overflow-hidden bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-bold text-white">
                JD
              </div>
              <div className="text-left">
                <p className="text-[10px] font-bold text-white">John Doe</p>
                <p className="text-[8px] text-slate-400">john@acme.com</p>
              </div>
            </div>
            <ChevronDown className="h-3.5 w-3.5 text-slate-500" />
          </div>

        </div>
      </aside>

      {/* 2. Main Content Dashboard Container */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto bg-[#F8FAFC]">
        
        {/* Top Header Section */}
        <header className="px-8 py-5 flex items-center justify-between shrink-0 bg-white border-b border-slate-100">
          <div className="text-left">
            <h1 className="text-xl font-outfit font-extrabold text-slate-900">{activeNav}</h1>
            <p className="text-xs text-slate-500 mt-0.5">
              {activeNav === "Dashboard" ? "Welcome back, John! Here's what's happening with your AI workforce." :
               activeNav === "Agents" ? "Provision, monitor, and fine-tune your fleet of automated business assistants." :
               activeNav === "Workflows" ? "Design visual automation blueprints and watch agent team execution runs." :
               activeNav === "Knowledge Base" ? "Index files and check semantic retrieval contexts from Qdrant vectors." :
               activeNav === "Integrations" ? "Link database schemas, Slack webhooks, and third-party SaaS connectors." :
               activeNav === "Analytics" ? "Analyze cost budgets, token usage allocation, and agent response latencies." :
               activeNav === "Marketplace" ? "Install template blue-prints to accelerate workforce deployment." :
               "Adjust workspace credentials, profiles, and billing tiers settings."}
            </p>
          </div>

          {/* Search bar & notification triggers */}
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search anything..." 
                className="bg-[#F1F5F9] border border-transparent rounded-lg py-1.5 pl-9 pr-4 text-xs focus:outline-none focus:bg-white focus:border-slate-200 w-64 transition-all text-slate-700"
              />
            </div>
            
            <button className="p-2 text-slate-400 hover:text-slate-600 bg-slate-50 rounded-lg border border-slate-100">
              <Gift className="h-4 w-4" />
            </button>
            <button className="p-2 text-slate-400 hover:text-slate-600 bg-slate-50 rounded-lg border border-slate-100 relative">
              <Bell className="h-4 w-4" />
              <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 bg-indigo-600 rounded-full"></span>
            </button>

            <span className="h-6 w-[1px] bg-slate-200"></span>

            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded-full overflow-hidden bg-slate-100 border border-slate-200 flex items-center justify-center font-bold text-xs">
                JD
              </div>
              <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
            </div>
          </div>
        </header>

        {/* Content body space */}
        <div className="p-8 space-y-6">
          
          {/* Dynamic Switch render tab content */}
          {renderContent()}

          {/* 6. Bottom Banner CTA */}
          {showBanner && (
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-5 flex items-center justify-between shadow-lg shadow-indigo-600/10 text-white relative text-left">
              <div className="flex items-center space-x-3">
                <Sparkles className="h-5 w-5 animate-pulse text-white" />
                <div>
                  <p className="text-xs font-bold">Build Your Dream AI Team</p>
                  <p className="text-[10px] text-indigo-100 mt-0.5">
                    Create custom agents, connect your tools, and automate your business with AI.
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3 shrink-0">
                <button 
                  onClick={() => setActiveNav("Agents")}
                  className="bg-white hover:bg-slate-100 text-indigo-600 px-4 py-2 rounded-lg text-[10px] font-bold transition-all shadow-sm"
                >
                  Get Started
                </button>
                <button 
                  onClick={() => setShowBanner(false)}
                  className="text-indigo-200 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}
