
import React, { useState, useRef, useEffect } from 'react';
import { 
  Upload, Download, Crop, Circle, ArrowLeft, ArrowRight, Image as ImageIcon, 
  Check, Minimize2, IdCard, RefreshCcw, Linkedin, Youtube, 
  Sparkles, Facebook, Twitter, Instagram, ChevronRight, PenTool, QrCode, Eraser, Link,
  Stamp, Palette, Video, Loader2, Monitor, Smartphone, Wand2, Scan, FileText, Award, Copy,
  Calculator, BookOpenCheck, FileScan, FileQuestion, Code2, Languages,
  GraduationCap, Briefcase, FileSpreadsheet, Binary, Pen, Mic, PieChart,
  Search, GitBranch, Terminal, Layers, Speaker, Globe, BrainCircuit, Lightbulb,
  FileCheck, UserCheck, LayoutTemplate, MessageSquare, Mail, BarChart3, Database,
  Sigma, ScrollText, Library, FileCode, Presentation, MousePointer2, Scissors, 
  Type, Move, Table, Quote, Camera, BookOpen, Info, X, FlaskConical, CalendarClock,
  UserCog, Hash, Percent, Feather, Microscope, FileDiff, Split, Merge, FileInput, 
  Pilcrow, Grid, Layout, HelpCircle, ShieldCheck, Workflow
} from 'lucide-react';
import { generateVeoVideo, analyzeImage, chatWithAgent } from '../services/geminiService';
import { ToastType } from './Toast';
import jsPDF from 'jspdf';

// --- Types & Config ---

type ToolCategory = 'Academic' | 'Career' | 'Document' | 'Research' | 'Coding' | 'Design' | 'Lecturer' | 'Daily Life';

interface ToolConfig {
  id: string;
  name: string;
  icon: React.ElementType;
  desc: string;
  category: ToolCategory;
  type: 'vision' | 'text' | 'canvas' | 'custom' | 'redirect';
  prompt?: string; // System prompt for AI tools
  color: string;
  iconColor: string;
  sop: string[]; // Standard Operating Procedure steps
}

interface ExtraToolsProps {
  onShowToast?: (message: string, type: ToastType) => void;
}

// Custom Icons
const ListCheckIcon = ({className}:{className?:string}) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M11 12H3"/><path d="M16 6H3"/><path d="M16 18H3"/><path d="M21 12h-6"/><path d="M21 6h-6"/><path d="M21 18h-6"/></svg>;

const SOCIAL_PRESETS: Record<string, { w: number; h: number; icon: React.ElementType; label: string }> = {
  'insta_story': { w: 1080, h: 1920, icon: Instagram, label: 'Insta Story' },
  'insta_post': { w: 1080, h: 1080, icon: Instagram, label: 'Insta Post' },
  'linkedin_banner': { w: 1584, h: 396, icon: Linkedin, label: 'LinkedIn Cover' },
  'linkedin_post': { w: 1200, h: 627, icon: Linkedin, label: 'LinkedIn Post' },
  'twitter_header': { w: 1500, h: 500, icon: Twitter, label: 'X Header' },
  'fb_cover': { w: 820, h: 312, icon: Facebook, label: 'FB Cover' },
  'yt_thumb': { w: 1280, h: 720, icon: Youtube, label: 'YT Thumb' },
};

const ALL_TOOLS: ToolConfig[] = [
  // --- ACADEMIC INTELLIGENCE (NLP Learning) ---
  { id: 'quiz_gen', name: 'Quiz Generator', icon: FileQuestion, desc: 'Auto-generate 20 MCQs.', category: 'Academic', type: 'vision', prompt: 'Analyze the educational content in this image. Create 20 multiple-choice questions (MCQs) based on the key concepts. Format: Question, Options A/B/C/D, Correct Answer.', color: 'from-orange-500 to-red-500', iconColor: 'text-orange-400', sop: ["Upload textbook page.", "AI generates 20 MCQs.", "Test your knowledge.", "Exam prep ready."] },
  { id: 'math_solver', name: 'Math & Logic Solver', icon: Calculator, desc: 'Step-by-step methodology.', category: 'Academic', type: 'vision', prompt: 'Analyze the mathematical problem or logic puzzle in this image. Solve it step-by-step and provide the final answer clearly. Explain the methodology.', color: 'from-violet-500 to-purple-600', iconColor: 'text-violet-400', sop: ["Upload equation photo.", "Get step-by-step logic.", "Learn methodology.", "Verify answers."] },
  { id: 'summarizer', name: 'Note Summarizer', icon: BookOpenCheck, desc: 'Condense notes fast.', category: 'Academic', type: 'vision', prompt: 'Analyze the text in this image (handwritten or printed). Provide a clear, concise summary of the key points in bullet format.', color: 'from-emerald-500 to-green-600', iconColor: 'text-emerald-400', sop: ["Upload class notes.", "Get concise summary.", "Last-minute revision.", "Identify key points."] },
  { id: 'lecture_scribe', name: 'Lecture Scribe', icon: Mic, desc: 'Structure raw transcripts.', category: 'Academic', type: 'text', prompt: 'Take the following raw lecture transcript/notes and organize them into structured text with main topics, sub-points, and key takeaways.', color: 'from-blue-400 to-cyan-500', iconColor: 'text-blue-500', sop: ["Paste raw transcript.", "AI structures content.", "Extracts key topics.", "Readable format."] },
  { id: 'concept_map', name: 'Concept Map Maker', icon: BrainCircuit, desc: 'Visualize definitions.', category: 'Academic', type: 'text', prompt: 'Create a text-based concept map or Mermaid.js code to visualize the following complex definition or topic. Break it down into connected nodes.', color: 'from-pink-500 to-rose-500', iconColor: 'text-pink-500', sop: ["Enter complex topic.", "Get visual structure.", "Better memory retention.", "Understand connections."] },
  { id: 'flashcard_ai', name: 'Flashcard AI', icon: Layers, desc: 'Spaced repetition tools.', category: 'Academic', type: 'text', prompt: 'Create a set of 10 Flashcards (Front/Back) based on the following text content for spaced repetition learning.', color: 'from-yellow-500 to-amber-600', iconColor: 'text-yellow-500', sop: ["Paste study text.", "Get Front/Back cards.", "Memorize faster.", "Active recall."] },
  { id: 'syllabus_tracker', name: 'Syllabus Tracker', icon: CalendarClock, desc: 'Map progress.', category: 'Academic', type: 'text', prompt: 'Compare the following "Topics Completed" list against this "Official Syllabus" list. Identify gaps and percentage completed.', color: 'from-teal-500 to-emerald-500', iconColor: 'text-teal-500', sop: ["Paste syllabus.", "Paste completed topics.", "See progress map.", "Identify gaps."] },
  { id: 'doubt_buster', name: 'Doubt Buster', icon: HelpCircle, desc: 'Textbook-trained bot.', category: 'Academic', type: 'text', prompt: 'Answer the following student doubt strictly using academic context. Avoid hallucinations. Explain simply.', color: 'from-indigo-500 to-blue-600', iconColor: 'text-indigo-400', sop: ["Ask specific doubt.", "Get accurate answer.", "No hallucinations.", "Contextual help."] },

  // --- CAREER & IDENTITY ---
  { id: 'headshot_redirect', name: 'AI Headshot Studio', icon: Camera, desc: 'Pro corporate photos.', category: 'Career', type: 'redirect', color: 'from-blue-600 to-indigo-600', iconColor: 'text-blue-400', sop: ["Go to Home Tab.", "Upload Selfie.", "Select Style.", "Generate Headshot."] },
  { id: 'resume_ats', name: 'Resume Builder ATS', icon: FileText, desc: 'ATS-optimized CV.', category: 'Career', type: 'text', prompt: 'Rewrite the following resume content to be ATS-friendly. Use strong action verbs, quantify achievements, and format for clarity.', color: 'from-slate-600 to-slate-800', iconColor: 'text-slate-300', sop: ["Paste resume content.", "AI optimizes keywords.", "Strong action verbs.", "Pass ATS filters."] },
  { id: 'id_badge', name: 'ID Card Creator', icon: IdCard, desc: 'Standardized ID cards.', category: 'Career', type: 'custom', color: 'from-indigo-500 to-blue-500', iconColor: 'text-indigo-400', sop: ["Upload photo.", "Enter details.", "Select color.", "Download ID Card."] },
  { id: 'cover_letter', name: 'Cover Letter Drafter', icon: Mail, desc: 'Tailored applications.', category: 'Career', type: 'text', prompt: 'Draft a professional cover letter for the following Job Description and my Resume details. Keep it engaging and concise.', color: 'from-emerald-500 to-teal-500', iconColor: 'text-emerald-400', sop: ["Paste Job Description.", "Paste experience.", "Get tailored letter.", "Ready to send."] },
  { id: 'mock_interview', name: 'Mock Interview Coach', icon: UserCheck, desc: 'Simulator & feedback.', category: 'Career', type: 'text', prompt: 'Act as a strict interviewer for this Job Role. Ask me a question, wait for my answer, then critique it and suggest improvements.', color: 'from-orange-500 to-red-500', iconColor: 'text-orange-500', sop: ["Enter Job Role.", "AI asks question.", "Type your answer.", "Get critique."] },
  { id: 'linkedin_bio', name: 'LinkedIn Bio Gen', icon: Linkedin, desc: 'Networking profiles.', category: 'Career', type: 'text', prompt: 'Write 3 variations (Professional, Creative, Viral) of a LinkedIn Headline and Summary based on my profile details.', color: 'from-blue-700 to-blue-900', iconColor: 'text-blue-400', sop: ["Enter skills/role.", "Get 3 bio options.", "Attract recruiters.", "Viral headline."] },
  { id: 'portfolio_builder', name: 'Portfolio Builder', icon: LayoutTemplate, desc: 'Showcase projects.', category: 'Career', type: 'text', prompt: 'Generate HTML/CSS code for a simple, modern portfolio website showcasing these projects and skills.', color: 'from-pink-500 to-purple-600', iconColor: 'text-pink-400', sop: ["List projects.", "AI writes code.", "Copy to HTML.", "Instant site."] },
  { id: 'email_polish', name: 'Email Polisher', icon: MessageSquare, desc: 'Formal communication.', category: 'Career', type: 'text', prompt: 'Rewrite the following email draft to be professional, polite, and concise. Fix grammar and tone.', color: 'from-blue-400 to-indigo-500', iconColor: 'text-blue-500', sop: ["Paste rough draft.", "AI polishes tone.", "Fixes grammar.", "Ready to send."] },
  { id: 'skill_gap', name: 'Skill Gap Analyzer', icon: BarChart3, desc: 'Match job requirements.', category: 'Career', type: 'text', prompt: 'Compare my skills against this target Job Description. List the missing skills I need to learn to be eligible.', color: 'from-cyan-600 to-blue-700', iconColor: 'text-cyan-400', sop: ["Paste your skills.", "Paste Job Desc.", "See missing skills.", "Learning path."] },

  // --- DOCUMENT MANAGEMENT ---
  { id: 'scanner', name: 'DocuScan Pro', icon: FileScan, desc: 'Remove shadows/warp.', category: 'Document', type: 'custom', color: 'from-slate-500 to-gray-600', iconColor: 'text-slate-300', sop: ["Upload document photo.", "Enhance contrast.", "Remove shadows.", "Download crisp image."] },
  { id: 'ocr', name: 'Smart OCR', icon: Scan, desc: 'Extract editable text.', category: 'Document', type: 'vision', prompt: 'Extract all text from this image exactly as it appears. Maintain formatting. Support English/Marathi.', color: 'from-blue-600 to-indigo-600', iconColor: 'text-blue-400', sop: ["Upload image.", "AI extracts text.", "Copy to clipboard.", "Digitize notes."] },
  { id: 'img_to_pdf', name: 'PDF Suite', icon: FileText, desc: 'Merge/Convert images.', category: 'Document', type: 'custom', color: 'from-red-500 to-orange-500', iconColor: 'text-red-400', sop: ["Upload images.", "Arrange order.", "Download PDF.", "Easy submission."] },
  { id: 'handwriting_text', name: 'Handwriting to Text', icon: Pen, desc: 'Digitize assignments.', category: 'Document', type: 'vision', prompt: 'Transcribe this handwritten document into a digital text format. Correct minor spelling errors.', color: 'from-amber-600 to-orange-700', iconColor: 'text-amber-500', sop: ["Upload handwritten pg.", "AI transcribes it.", "Edit in Word.", "Save time."] },
  { id: 'form_filler', name: 'Form Filler AI', icon: FileInput, desc: 'Auto-fill forms.', category: 'Document', type: 'text', prompt: 'Extract the fields from this form text and suggest values based on this user profile data.', color: 'from-teal-500 to-emerald-600', iconColor: 'text-teal-400', sop: ["Paste form fields.", "Paste profile data.", "AI maps values.", "Quick fill."] },
  { id: 'citation_gen', name: 'Citation Generator', icon: Quote, desc: 'APA/MLA citations.', category: 'Document', type: 'text', prompt: 'Generate citations for the following source details in APA 7, MLA 9, and Chicago styles.', color: 'from-orange-400 to-amber-500', iconColor: 'text-orange-500', sop: ["Paste URL/Title.", "Get formatted cite.", "Copy to paper.", "Avoid plagiarism."] },
  { id: 'plagiarism_check', name: 'Integrity Check', icon: ShieldCheck, desc: 'Academic integrity.', category: 'Document', type: 'text', prompt: 'Analyze this text for generic AI patterns or repetitive phrasing that might flag plagiarism detectors. Suggest rewrites.', color: 'from-red-600 to-rose-700', iconColor: 'text-red-500', sop: ["Paste essay text.", "Check patterns.", "Get suggestions.", "Ensure originality."] },
  { id: 'spreadsheet_wiz', name: 'Spreadsheet Wizard', icon: Table, desc: 'Photos to Excel.', category: 'Document', type: 'vision', prompt: 'Convert the data table in this image into a CSV format text.', color: 'from-green-600 to-emerald-700', iconColor: 'text-green-500', sop: ["Upload data table.", "Get CSV output.", "Paste in Excel.", "No manual typing."] },
  { id: 'compressor', name: 'File Compressor', icon: Minimize2, desc: 'Optimize uploads.', category: 'Document', type: 'custom', color: 'from-amber-500 to-orange-500', iconColor: 'text-amber-400', sop: ["Upload large image.", "Auto-compress.", "Download smaller file.", "Portal ready."] },

  // --- RESEARCH & DATA ---
  { id: 'lit_review', name: 'Lit Review Assist', icon: Library, desc: 'Summarize papers.', category: 'Research', type: 'text', prompt: 'Summarize these research paper abstracts into common themes and gaps for a literature review.', color: 'from-violet-500 to-fuchsia-600', iconColor: 'text-violet-400', sop: ["Paste abstracts.", "Get thematic summary.", "Find gaps.", "Write review."] },
  { id: 'data_cleaner', name: 'Data Cleaner', icon: Eraser, desc: 'Fix CSV errors.', category: 'Research', type: 'text', prompt: 'Analyze this CSV data snippet. Identify missing values or formatting errors and suggest corrections.', color: 'from-slate-500 to-slate-700', iconColor: 'text-slate-400', sop: ["Paste CSV data.", "AI finds errors.", "Suggests fixes.", "Clean dataset."] },
  { id: 'survey_analyzer', name: 'Survey Analyzer', icon: PieChart, desc: 'Sentiment analysis.', category: 'Research', type: 'text', prompt: 'Perform sentiment analysis on these text survey responses. Categorize as Positive, Neutral, Negative with key themes.', color: 'from-pink-500 to-rose-500', iconColor: 'text-pink-400', sop: ["Paste responses.", "Get sentiment report.", "Key themes.", "Visualize data."] },
  { id: 'hypothesis_gen', name: 'Hypothesis Gen', icon: Lightbulb, desc: 'Research gaps.', category: 'Research', type: 'text', prompt: 'Based on these topic keywords, suggest 3 potential research hypotheses and identify gaps.', color: 'from-yellow-400 to-orange-500', iconColor: 'text-yellow-500', sop: ["Enter keywords.", "Get hypotheses.", "Find gaps.", "Start research."] },
  { id: 'graph_plotter', name: 'Graph Plotter', icon: BarChart3, desc: 'Raw numbers to chart.', category: 'Research', type: 'text', prompt: 'Generate Python Matplotlib code to plot this data. Choose the best chart type.', color: 'from-blue-500 to-indigo-600', iconColor: 'text-blue-400', sop: ["Paste data.", "Get Python code.", "Run to plot.", "Publication ready."] },
  { id: 'equation_editor', name: 'Equation Editor', icon: Sigma, desc: 'Photo to LaTeX.', category: 'Research', type: 'vision', prompt: 'Convert the mathematical formula in this image into LaTeX code.', color: 'from-cyan-500 to-blue-500', iconColor: 'text-cyan-400', sop: ["Upload formula.", "Get LaTeX code.", "Paste in paper.", "Perfect math."] },
  { id: 'abstract_writer', name: 'Abstract Writer', icon: ScrollText, desc: 'Concise summaries.', category: 'Research', type: 'text', prompt: 'Write a concise academic abstract (250 words) based on these project details and conclusions.', color: 'from-emerald-500 to-teal-600', iconColor: 'text-emerald-400', sop: ["Paste project details.", "AI writes abstract.", "Concise & formal.", "Ready for journal."] },
  { id: 'journal_finder', name: 'Journal Finder', icon: Search, desc: 'Match publications.', category: 'Research', type: 'text', prompt: 'Suggest 5 relevant academic journals for a paper with this abstract and keywords.', color: 'from-indigo-600 to-violet-600', iconColor: 'text-indigo-400', sop: ["Paste abstract.", "Get journal list.", "Target submission.", "Increase acceptance."] },

  // --- CODING & TECH ---
  { id: 'code_snap', name: 'Code Snap', icon: Code2, desc: 'Debug from photo.', category: 'Coding', type: 'vision', prompt: 'Extract code from image. Fix syntax errors. Explain logic.', color: 'from-slate-700 to-slate-900', iconColor: 'text-slate-300', sop: ["Upload screenshot.", "Get clean code.", "Fix bugs.", "Understand logic."] },
  { id: 'code_converter', name: 'Code Converter', icon: FileDiff, desc: 'Language translation.', category: 'Coding', type: 'text', prompt: 'Convert this code snippet to the target language (e.g., Python to C++). Optimize if possible.', color: 'from-blue-600 to-cyan-600', iconColor: 'text-blue-400', sop: ["Paste code.", "Specify language.", "Get conversion.", "Cross-platform."] },
  { id: 'regex_gen', name: 'Regex Generator', icon: Binary, desc: 'English to Regex.', category: 'Coding', type: 'text', prompt: 'Create a Regular Expression (Regex) to match the following pattern description. Explain how it works.', color: 'from-green-500 to-emerald-600', iconColor: 'text-green-400', sop: ["Describe pattern.", "Get Regex string.", "Validation made easy.", "Copy and paste."] },
  { id: 'sql_builder', name: 'SQL Builder', icon: Database, desc: 'Text to SQL.', category: 'Coding', type: 'text', prompt: 'Write a SQL query to fetch the following data. Assume standard table naming.', color: 'from-orange-500 to-red-500', iconColor: 'text-orange-400', sop: ["Describe data.", "Get SQL Query.", "Run in DB.", "No syntax errors."] },
  { id: 'git_helper', name: 'Git Helper', icon: GitBranch, desc: 'Version control.', category: 'Coding', type: 'text', prompt: 'Provide the correct Git commands for this scenario.', color: 'from-red-600 to-orange-600', iconColor: 'text-red-500', sop: ["Describe scenario.", "Get Git commands.", "Manage repo.", "No merge conflicts."] },
  { id: 'algo_visual', name: 'Algo Visualizer', icon: Workflow, desc: 'Visual logic.', category: 'Coding', type: 'text', prompt: 'Explain this algorithm using a step-by-step text visualization or ASCII art representation.', color: 'from-purple-600 to-indigo-600', iconColor: 'text-purple-400', sop: ["Enter algorithm.", "Get visualization.", "Understand flow.", "Master logic."] },
  { id: 'bug_explainer', name: 'Bug Explainer', icon:  Microscope, desc: 'Simple error fix.', category: 'Coding', type: 'text', prompt: 'Explain this error message in simple terms and suggest a fix.', color: 'from-rose-500 to-red-600', iconColor: 'text-rose-400', sop: ["Paste error.", "Get explanation.", "Fix bug.", "Learn why."] },
  { id: 'readme_gen', name: 'Readme Gen', icon: FileCode, desc: 'Auto-documentation.', category: 'Coding', type: 'text', prompt: 'Generate a professional README.md file for a project with these features and tech stack.', color: 'from-slate-600 to-gray-700', iconColor: 'text-slate-300', sop: ["List features.", "AI writes README.", "Professional docs.", "GitHub ready."] },

  // --- DESIGN & MEDIA ---
  { id: 'visual_trans', name: 'Visual Translator', icon: Globe, desc: 'Foreign text tool.', category: 'Design', type: 'vision', prompt: 'Translate the foreign text in this image to English.', color: 'from-blue-500 to-sky-500', iconColor: 'text-blue-400', sop: ["Upload image.", "AI translates.", "Understand context.", "Global content."] },
  { id: 'smart_resizer', name: 'Smart Resizer', icon: Crop, desc: 'Crop for forms.', category: 'Design', type: 'custom', color: 'from-indigo-500 to-purple-500', iconColor: 'text-indigo-400', sop: ["Upload photo.", "Select aspect.", "Crop perfectly.", "Govt form ready."] },
  { id: 'ppt_maker', name: 'PPT Maker', icon: Presentation, desc: 'Slide structures.', category: 'Design', type: 'text', prompt: 'Create a 10-slide PowerPoint outline for this topic. Include Title, Bullet Points, and Image ideas.', color: 'from-orange-500 to-yellow-500', iconColor: 'text-orange-400', sop: ["Enter topic.", "Get slide outline.", "Content ready.", "Build PPT fast."] },
  { id: 'poster_designer', name: 'Poster Designer', icon: Layout, desc: 'Conference templates.', category: 'Design', type: 'text', prompt: 'Suggest a layout and content structure for an academic conference poster on this topic.', color: 'from-pink-500 to-rose-500', iconColor: 'text-pink-400', sop: ["Enter topic.", "Get layout ideas.", "Design poster.", "Present well."] },
  { id: 'grammar_guru', name: 'Grammar Guru', icon:  Check, desc: 'Vernacular support.', category: 'Design', type: 'text', prompt: 'Check this text for grammar errors. Explain corrections simply for a non-native speaker.', color: 'from-green-500 to-emerald-600', iconColor: 'text-green-400', sop: ["Paste text.", "Fix grammar.", "Learn rules.", "Perfect English."] },
  { id: 'vocab_builder', name: 'Vocab Builder', icon: BookOpen, desc: 'Academic synonyms.', category: 'Design', type: 'text', prompt: 'Suggest academic synonyms and improvements for this text to make it sound more scholarly.', color: 'from-violet-500 to-purple-600', iconColor: 'text-violet-400', sop: ["Paste essay.", "Get synonyms.", "Improve tone.", "Score higher."] },
  { id: 'speech_coach', name: 'Speech Coach', icon: Speaker, desc: 'Presentation prep.', category: 'Design', type: 'text', prompt: 'Analyze this speech script. Identify filler words, check pacing flow, and suggest improvements for impact.', color: 'from-cyan-500 to-blue-600', iconColor: 'text-cyan-400', sop: ["Paste script.", "Get feedback.", "Remove fillers.", "Speak confident."] },
  { id: 'logo_maker', name: 'Logo Maker', icon: Feather, desc: 'Startup branding.', category: 'Design', type: 'text', prompt: 'Suggest 3 creative logo concepts and prompts for a startup with this description.', color: 'from-fuchsia-500 to-pink-600', iconColor: 'text-fuchsia-400', sop: ["Describe startup.", "Get logo ideas.", "Visual concepts.", "Start branding."] },
  
  // --- DAILY LIFE (Existing) ---
  { id: 'gpa_calc', name: 'GPA Calculator', icon: Calculator, desc: 'Calculate Semester GPA.', category: 'Daily Life', type: 'custom', color: 'from-green-500 to-emerald-600', iconColor: 'text-green-500', sop: ["Enter Course Name, Grade (O/A+/A...), and Credits.", "Add as many rows as needed.", "Click Calculate.", "See your SGPA/CGPA instantly."] },
  { id: 'timetable', name: 'Timetable Organizer', icon: CalendarClock, desc: 'Organize class schedule.', category: 'Daily Life', type: 'text', prompt: 'Create a structured weekly timetable based on this raw schedule list. Format it as a clean Markdown table with Days and Time slots.', color: 'from-blue-500 to-sky-500', iconColor: 'text-blue-500', sop: ["Paste your raw class list (e.g., 'Maths Mon 10am').", "The AI organizes it into a neat table.", "Download or Copy the schedule.", "Stay organized!"] },
  { id: 'signature', name: 'Signature Maker', icon: PenTool, desc: 'Create e-signatures.', category: 'Daily Life', type: 'custom', color: 'from-slate-600 to-slate-800', iconColor: 'text-slate-600', sop: ["Draw your signature on the pad.", "Customize color and stroke thickness.", "Click 'Download' to get a transparent PNG.", "Use for official documents."] },
];

const UNIQUE_TOOLS = Array.from(new Map(ALL_TOOLS.map(item => [item.id, item])).values());

// GPA Calculator Types
interface CourseRow {
  id: number;
  name: string;
  grade: string;
  credits: number;
}

const GRADE_POINTS: Record<string, number> = {
  'O': 10, 'A+': 9, 'A': 8, 'B+': 7, 'B': 6, 'C': 5, 'P': 4, 'F': 0
};

export const ExtraTools: React.FC<ExtraToolsProps> = ({ onShowToast }) => {
  const [activeTool, setActiveTool] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<ToolCategory>('Academic');
  
  // Info Modal State
  const [showInfoModal, setShowInfoModal] = useState(false);
  const [activeInfoTool, setActiveInfoTool] = useState<ToolConfig | null>(null);

  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  
  // Generic AI State
  const [inputText, setInputText] = useState('');
  const [aiOutput, setAiOutput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  // --- Tool Specific States ---
  const [resizeMode, setResizeMode] = useState<'aspect' | 'custom'>('aspect');
  const [cropPreset, setCropPreset] = useState<string>('insta_post');
  const [customW, setCustomW] = useState(1080);
  const [customH, setCustomH] = useState(1080);
  const [compressionQuality, setCompressionQuality] = useState(0.8);
  const [originalSizeStr, setOriginalSizeStr] = useState<string>('0 KB');
  const [compressedSizeStr, setCompressedSizeStr] = useState<string>('0 KB');
  
  // ID Card
  const [idName, setIdName] = useState('Dr. Krishna Karoo');
  const [idRole, setIdRole] = useState('Founder & CEO');
  const [idNumber, setIdNumber] = useState('KL-8291');
  const [idCompany, setIdCompany] = useState('KrishnaLense.AI');
  const [idColor, setIdColor] = useState('#1e293b');
  
  const [targetFormat, setTargetFormat] = useState<'png' | 'jpeg' | 'webp'>('png');
  
  // Signature
  const [sigColor, setSigColor] = useState('#000000');
  const [sigWidth, setSigWidth] = useState(3);
  const isDrawing = useRef(false);
  
  // QR
  const [qrData, setQrData] = useState('https://krishnalense.ai');
  const [qrColor, setQrColor] = useState('#000000');
  const [qrBg, setQrBg] = useState('#ffffff');
  
  // Watermark
  const [wmText, setWmText] = useState('© KrishnaLense.AI');
  const [wmOpacity, setWmOpacity] = useState(0.5);
  const [wmColor, setWmColor] = useState('#ffffff');
  const [wmSize, setWmSize] = useState(40);
  
  const [paletteColors, setPaletteColors] = useState<string[]>([]);
  const [videoPrompt, setVideoPrompt] = useState('');
  const [videoAspectRatio, setVideoAspectRatio] = useState<'9:16' | '16:9'>('9:16');
  const [generatedVideoUrl, setGeneratedVideoUrl] = useState<string | null>(null);
  
  // Certificate
  const [certName, setCertName] = useState('Student Name');
  const [certAward, setCertAward] = useState('Certificate of Achievement');
  const [certDate, setCertDate] = useState(new Date().toLocaleDateString());
  const [certSign, setCertSign] = useState('Dr. Krishna Karoo');
  const [scanFilter, setScanFilter] = useState<'original' | 'bw' | 'magic' | 'grayscale'>('magic');

  // GPA Calculator State
  const [courses, setCourses] = useState<CourseRow[]>([
    { id: 1, name: 'Subject 1', grade: 'A+', credits: 4 },
    { id: 2, name: 'Subject 2', grade: 'A', credits: 4 },
    { id: 3, name: 'Subject 3', grade: 'B+', credits: 3 },
  ]);
  const [gpaResult, setGpaResult] = useState<number | null>(null);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const currentToolConfig = UNIQUE_TOOLS.find(t => t.id === activeTool);
  const requiresImage = ['vision', 'custom'].includes(currentToolConfig?.type || '') && !['certificate', 'qr', 'signature', 'gpa_calc'].includes(activeTool || '');

  const handleReset = () => {
    setSelectedImage(null);
    setSelectedFile(null);
    setInputText('');
    setAiOutput('');
    setIsProcessing(false);
    setGeneratedVideoUrl(null);
    setOriginalSizeStr('0 KB');
    setCompressedSizeStr('0 KB');
    setPaletteColors([]);
    setGpaResult(null);
    if (activeTool === 'signature') clearSignature();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      const url = URL.createObjectURL(file);
      setSelectedImage(url);
      setOriginalSizeStr(formatBytes(file.size));
      setAiOutput(''); // Reset previous analysis
    }
  };

  // --- INFO MODAL HANDLER ---
  const handleOpenInfo = (e: React.MouseEvent, tool: ToolConfig) => {
    e.stopPropagation(); // Prevent card click
    setActiveInfoTool(tool);
    setShowInfoModal(true);
  };

  // --- AI HANDLERS ---

  const handleVisionAnalysis = async () => {
    if (!selectedFile || !currentToolConfig?.prompt) return;
    setIsProcessing(true);
    setAiOutput('');
    try {
        const result = await analyzeImage(selectedFile, currentToolConfig.prompt);
        setAiOutput(result);
        onShowToast?.("Analysis Complete", 'success');
    } catch (e) {
        setAiOutput("Error processing image.");
        onShowToast?.("Analysis Failed", 'error');
    } finally {
        setIsProcessing(false);
    }
  };

  const handleTextGeneration = async () => {
    if (!inputText.trim() || !currentToolConfig?.prompt) return;
    setIsProcessing(true);
    setAiOutput('');
    try {
        const prompt = `${currentToolConfig.prompt}\n\nINPUT:\n${inputText}`;
        const result = await chatWithAgent([], prompt);
        setAiOutput(result);
        onShowToast?.("Generated!", 'success');
    } catch (e) {
        setAiOutput("Error generating text.");
    } finally {
        setIsProcessing(false);
    }
  };

  const handleVeoGeneration = async () => {
    if (!selectedFile) {
        onShowToast?.("Please upload an image first.", 'error');
        return;
    }
    setIsProcessing(true);
    setGeneratedVideoUrl(null);
    onShowToast?.("Sending to Veo AI... This may take a minute.", 'info');
    try {
      const prompt = videoPrompt.trim() || "Cinematic movement, 4k, photorealistic";
      const url = await generateVeoVideo(prompt, selectedFile, videoAspectRatio);
      setGeneratedVideoUrl(url);
      onShowToast?.("Video generated successfully!", 'success');
    } catch (err: any) {
      onShowToast?.(err.message || "Failed to generate video", 'error');
    } finally {
      setIsProcessing(false);
    }
  };

  // --- GPA Logic ---
  const handleAddCourse = () => {
    setCourses([...courses, { id: Date.now(), name: `Subject ${courses.length + 1}`, grade: 'A', credits: 4 }]);
  };

  const handleRemoveCourse = (id: number) => {
    setCourses(courses.filter(c => c.id !== id));
  };

  const handleCourseChange = (id: number, field: keyof CourseRow, value: string | number) => {
    setCourses(courses.map(c => c.id === id ? { ...c, [field]: value } : c));
  };

  const calculateGPA = () => {
    let totalPoints = 0;
    let totalCredits = 0;
    courses.forEach(c => {
      const points = GRADE_POINTS[c.grade] || 0;
      totalPoints += points * c.credits;
      totalCredits += Number(c.credits);
    });
    const gpa = totalCredits > 0 ? totalPoints / totalCredits : 0;
    setGpaResult(parseFloat(gpa.toFixed(2)));
    onShowToast?.("GPA Calculated!", 'success');
  };

  // --- Utilities ---
  const formatBytes = (bytes: number, decimals = 2) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
  };

  const clearSignature = () => {
      const canvas = canvasRef.current;
      if (canvas && activeTool === 'signature') {
          const ctx = canvas.getContext('2d');
          if (ctx) {
              ctx.clearRect(0, 0, canvas.width, canvas.height);
          }
      }
  };

  const handleDownload = () => {
    // 1. Text Output Download
    if (currentToolConfig?.type === 'text' || (currentToolConfig?.type === 'vision' && aiOutput)) {
        const blob = new Blob([aiOutput], { type: 'text/plain' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `KL_${activeTool}_Result.txt`;
        link.click();
        return;
    }

    // 2. Video Download
    if (activeTool === 'video_gen' && generatedVideoUrl) {
        const link = document.createElement('a');
        link.href = generatedVideoUrl;
        link.download = `KL_Veo_Video_${Date.now()}.mp4`;
        link.click();
        return;
    }

    // 3. Canvas Download
    if (canvasRef.current) {
        const link = document.createElement('a');
        let mime = 'image/png';
        let ext = 'png';
        if (activeTool === 'compressor' || activeTool === 'scanner') {
            mime = 'image/jpeg';
            ext = 'jpg';
        } else if (activeTool === 'converter') {
            mime = `image/${targetFormat}`;
            ext = targetFormat;
        } else if (activeTool === 'img_to_pdf') {
            const canvas = canvasRef.current;
            const imgData = canvas.toDataURL('image/jpeg', 1.0);
            const pdf = new jsPDF({
                orientation: canvas.width > canvas.height ? 'l' : 'p',
                unit: 'px',
                format: [canvas.width, canvas.height]
            });
            pdf.addImage(imgData, 'JPEG', 0, 0, canvas.width, canvas.height);
            pdf.save(`KL_PDF_${Date.now()}.pdf`);
            onShowToast?.("PDF Downloaded!", 'success');
            return;
        }

        link.href = canvasRef.current.toDataURL(mime, compressionQuality);
        link.download = `KL_${activeTool}_${Date.now()}.${ext}`;
        link.click();
        onShowToast?.("Image Downloaded!", 'success');
    }
  };

  // --- Effects for Canvas Tools ---
  useEffect(() => {
    // Skip if not a canvas-based tool or no image selected (unless it's a generator tool like Cert/QR/Sig)
    if (!['custom', 'vision', 'canvas'].includes(currentToolConfig?.type || '') || !canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (activeTool === 'certificate') {
        const w = 1200;
        const h = 850;
        canvas.width = w; canvas.height = h;
        ctx.fillStyle = "#fffbf0"; ctx.fillRect(0,0,w,h);
        ctx.strokeStyle = "#b45309"; ctx.lineWidth = 20; ctx.strokeRect(40,40,w-80,h-80);
        ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 5; ctx.strokeRect(60,60,w-120,h-120);
        ctx.textAlign = "center";
        ctx.fillStyle = "#b45309"; ctx.font = "bold 60px serif"; ctx.fillText(certAward, w/2, 200);
        ctx.fillStyle = "#1f2937"; ctx.font = "italic 30px serif"; ctx.fillText("This certificate is proudly presented to", w/2, 300);
        ctx.fillStyle = "#b45309"; ctx.font = "bold italic 70px serif"; ctx.fillText(certName, w/2, 450);
        ctx.fillStyle = "#1f2937"; ctx.font = "30px serif"; ctx.fillText("For outstanding performance and dedication.", w/2, 550);
        const dateX = w * 0.25; const signX = w * 0.75; const lineY = 700;
        ctx.beginPath(); ctx.moveTo(dateX - 100, lineY); ctx.lineTo(dateX + 100, lineY);
        ctx.moveTo(signX - 100, lineY); ctx.lineTo(signX + 100, lineY);
        ctx.strokeStyle = "#1f2937"; ctx.lineWidth = 2; ctx.stroke();
        ctx.font = "20px sans-serif"; ctx.fillText(certDate, dateX, lineY - 10); ctx.fillText("Date", dateX, lineY + 30);
        ctx.font = "italic bold 24px serif"; ctx.fillText(certSign, signX, lineY - 10);
        ctx.font = "20px sans-serif"; ctx.fillText("Signature", signX, lineY + 30);
        return;
    }

    // Image-based Canvas Tools
    if (selectedImage) {
        const img = new Image();
        img.src = selectedImage;
        img.crossOrigin = "anonymous";
        img.onload = () => {
           if (activeTool === 'smart_resizer') {
               let targetW = customW, targetH = customH;
               if (resizeMode === 'aspect') { const p = SOCIAL_PRESETS[cropPreset]; if(p){targetW=p.w; targetH=p.h;} }
               const r = img.width/img.height, tr = targetW/targetH;
               let sx, sy, sw, sh;
               if(r > tr) { sh=img.height; sw=sh*tr; sx=(img.width-sw)/2; sy=0; }
               else { sw=img.width; sh=sw/tr; sx=0; sy=(img.height-sh)/2; }
               canvas.width=targetW; canvas.height=targetH;
               ctx.drawImage(img, sx, sy, sw, sh, 0, 0, targetW, targetH);
           } else if (activeTool === 'compressor' || activeTool === 'converter' || activeTool === 'img_to_pdf' || activeTool === 'scanner') {
               const maxW = 2048;
               let w = img.width, h = img.height;
               if (w > maxW) { h=h*(maxW/w); w=maxW; }
               canvas.width = w; canvas.height = h;
               ctx.drawImage(img, 0, 0, w, h);
               if (activeTool === 'scanner') {
                   const idata = ctx.getImageData(0,0,w,h);
                   const d = idata.data;
                   for(let i=0; i<d.length; i+=4) {
                       const r=d[i], g=d[i+1], b=d[i+2];
                       if(scanFilter==='bw'||scanFilter==='grayscale'){
                           const v=0.299*r+0.587*g+0.114*b;
                           d[i]=d[i+1]=d[i+2] = scanFilter==='bw' ? (v>128?255:0) : v;
                       } else if(scanFilter==='magic'){
                           d[i]=((r-128)*1.2)+128; d[i+1]=((g-128)*1.2)+128; d[i+2]=((b-128)*1.2)+128;
                       }
                   }
                   ctx.putImageData(idata, 0, 0);
               }
               if (activeTool === 'compressor') {
                   const du = canvas.toDataURL('image/jpeg', compressionQuality);
                   setCompressedSizeStr(formatBytes(Math.round((du.length - 22)*3/4)));
               }
           } else if (activeTool === 'id_badge') {
               const cw=638, ch=1012; canvas.width=cw; canvas.height=ch;
               ctx.fillStyle="#fff"; ctx.fillRect(0,0,cw,ch);
               ctx.fillStyle=idColor; ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(cw,0); ctx.lineTo(cw,350); ctx.bezierCurveTo(cw,350,cw/2,420,0,350); ctx.fill();
               ctx.textAlign="center"; ctx.fillStyle="rgba(255,255,255,0.9)"; ctx.font="bold 32px Inter"; ctx.fillText(idCompany.toUpperCase(), cw/2, 60);
               const ps=300, py=180;
               ctx.save(); ctx.beginPath(); ctx.arc(cw/2, py+ps/2, ps/2, 0, Math.PI*2); ctx.lineWidth=10; ctx.strokeStyle="#fff"; ctx.stroke(); ctx.clip();
               const md = Math.min(img.width, img.height);
               ctx.drawImage(img, (img.width-md)/2, (img.height-md)/2, md, md, cw/2-ps/2, py, ps, ps);
               ctx.restore();
               const ts=550; ctx.fillStyle="#1e293b"; ctx.font="bold 42px Inter"; ctx.fillText(idName, cw/2, ts);
               ctx.fillStyle=idColor; ctx.font="bold 24px Inter"; ctx.fillText(idRole.toUpperCase(), cw/2, ts+40);
               ctx.fillStyle="#64748b"; ctx.font="24px Inter"; ctx.fillText(`ID: ${idNumber}`, cw/2, ts+80);
               const qs=150, qy=ts+140; ctx.fillStyle="#fff"; ctx.fillRect(cw/2-qs/2-10, qy-10, qs+20, qs+20);
               const qi = new Image(); qi.crossOrigin="anonymous"; qi.src=`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=ID:${idNumber}`;
               qi.onload = () => ctx.drawImage(qi, cw/2-qs/2, qy, qs, qs);
               ctx.fillStyle=idColor; ctx.fillRect(0, ch-40, cw, 40);
           } else if (activeTool === 'watermark') {
               canvas.width=img.width; canvas.height=img.height; ctx.drawImage(img,0,0);
               ctx.save(); ctx.globalAlpha=wmOpacity; ctx.fillStyle=wmColor; ctx.font=`bold ${wmSize}px Inter`; ctx.textAlign='right'; ctx.textBaseline='bottom';
               ctx.shadowColor='rgba(0,0,0,0.5)'; ctx.shadowBlur=4; ctx.fillText(wmText, img.width-(img.width*0.03), img.height-(img.width*0.03)); ctx.restore();
           } else if (activeTool === 'palette') {
               const ph = Math.max(100, img.height*0.15); canvas.width=img.width; canvas.height=img.height+ph;
               ctx.drawImage(img,0,0); ctx.fillStyle='#0f172a'; ctx.fillRect(0,img.height,img.width,ph);
               if(paletteColors.length===0){
                   const sc=document.createElement('canvas'); sc.width=50; sc.height=50;
                   const sctx=sc.getContext('2d'); if(sctx){
                       sctx.drawImage(img,0,0,50,50); const d=sctx.getImageData(0,0,50,50).data;
                       const c:Record<string,number>={};
                       for(let i=0;i<d.length;i+=4){ const hex=`#${((1<<24)+(Math.round(d[i]/20)*20<<16)+(Math.round(d[i+1]/20)*20<<8)+Math.round(d[i+2]/20)*20).toString(16).slice(1)}`; c[hex]=(c[hex]||0)+1; }
                       setPaletteColors(Object.entries(c).sort((a,b)=>b[1]-a[1]).slice(0,5).map(x=>x[0]));
                   }
               }
               if(paletteColors.length>0){
                   const sw=img.width/paletteColors.length;
                   paletteColors.forEach((c,i)=>{
                       const x=i*sw; ctx.fillStyle=c; ctx.fillRect(x+10,img.height+20,sw-20,ph-60);
                       ctx.fillStyle='#fff'; ctx.font=`bold ${Math.max(16,ph*0.15)}px monospace`; ctx.textAlign='center'; ctx.fillText(c.toUpperCase(),x+sw/2,img.height+ph-15);
                   });
               }
           }
        };
    }
  }, [selectedImage, activeTool, cropPreset, resizeMode, customW, customH, scanFilter, compressionQuality, idName, idRole, idNumber, idCompany, idColor, wmText, wmColor, wmOpacity, wmSize, paletteColors, certName, certAward, certDate, certSign]);

  // --- Signature Logic (Persistent) ---
  useEffect(() => {
      if (activeTool !== 'signature' || !canvasRef.current) return;
      const canvas = canvasRef.current;
      
      // Ensure canvas has size (important for drawing)
      if (canvas.width === 0 || canvas.width === 300) { // Default browser size
          canvas.width = 800;
          canvas.height = 400;
      }
      
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      
      // Only set these when they change to avoid resetting context
      ctx.strokeStyle = sigColor;
      ctx.lineWidth = sigWidth;
      
      const getPos = (e: any) => { 
          const r = canvas.getBoundingClientRect(); 
          // Handle both mouse and touch
          const clientX = e.touches ? e.touches[0].clientX : e.clientX;
          const clientY = e.touches ? e.touches[0].clientY : e.clientY;
          return { 
              x: (clientX - r.left) * (canvas.width / r.width), // Scale to canvas size
              y: (clientY - r.top) * (canvas.height / r.height)
          }; 
      };
      
      const start = (e: any) => { 
          isDrawing.current = true; 
          const {x,y} = getPos(e); 
          ctx.beginPath(); 
          ctx.moveTo(x,y); 
          // Need to set styles again inside start to ensure latest state is used
          ctx.strokeStyle = sigColor;
          ctx.lineWidth = sigWidth;
      };
      
      const move = (e: any) => { 
          if(!isDrawing.current) return; 
          e.preventDefault(); // Prevent scrolling on touch
          const {x,y} = getPos(e); 
          ctx.lineTo(x,y); 
          ctx.stroke(); 
      };
      
      const stop = () => { 
          isDrawing.current = false; 
          ctx.closePath(); 
      };
      
      canvas.onmousedown=start; canvas.onmousemove=move; canvas.onmouseup=stop; canvas.onmouseout=stop;
      canvas.ontouchstart=start; canvas.ontouchmove=move; canvas.ontouchend=stop;
      
      // Clean up optional if we want to remove listeners, but React handles component unmount
  }, [activeTool, sigColor, sigWidth]);

  // --- QR Logic ---
  useEffect(() => {
      if (activeTool !== 'qr' || !canvasRef.current) return;
      const canvas = canvasRef.current; canvas.width=500; canvas.height=500;
      const ctx = canvas.getContext('2d'); if(!ctx)return;
      ctx.fillStyle=qrBg; ctx.fillRect(0,0,500,500);
      const img = new Image(); img.crossOrigin='anonymous';
      img.src = `https://api.qrserver.com/v1/create-qr-code/?size=400x400&data=${encodeURIComponent(qrData)}&color=${qrColor.replace('#','')}&bgcolor=${qrBg.replace('#','')}&margin=10`;
      img.onload = () => ctx.drawImage(img,50,50,400,400);
  }, [activeTool, qrData, qrColor, qrBg]);


  // --- VIEW SELECTION ---

  if (!activeTool) {
    const categories: ToolCategory[] = ['Academic', 'Career', 'Document', 'Research', 'Coding', 'Design', 'Daily Life'];
    
    return (
      <div className="max-w-7xl mx-auto py-12 px-4 animate-fade-in relative">
        <div className="text-center mb-10">
           <h2 className="text-5xl font-black text-white mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 animate-text-shimmer bg-[length:200%_auto]">
              Student & Pro Utilities
           </h2>
           <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Comprehensive AI Toolkit for University Students & Professionals.
           </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
            {categories.map(cat => (
                <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-5 py-2.5 rounded-full font-bold text-sm transition-all border ${
                        activeCategory === cat 
                        ? 'bg-white text-slate-900 border-white shadow-lg scale-105' 
                        : 'bg-slate-800 text-slate-400 border-slate-700 hover:bg-slate-700 hover:text-white'
                    }`}
                >
                    {cat}
                </button>
            ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
           {UNIQUE_TOOLS.filter(t => t.category === activeCategory).map(tool => {
               const Icon = tool.icon;
               return (
                   <button 
                      key={tool.id}
                      onClick={() => {
                          if (tool.type === 'redirect') {
                              window.location.reload(); 
                          } else {
                              setActiveTool(tool.id);
                          }
                      }}
                      className="bg-slate-800/50 border border-slate-700/50 rounded-3xl p-6 hover:bg-slate-800 hover:border-slate-600 transition-all hover:-translate-y-1 group text-left relative overflow-hidden"
                   >
                      <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${tool.color} blur-[50px] opacity-0 group-hover:opacity-20 transition-opacity duration-500`}></div>
                      
                      <div className="flex justify-between items-start mb-4 relative z-10">
                        <div className={`w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center shadow-inner ring-1 ring-white/5 group-hover:scale-110 transition-transform duration-300`}>
                            <Icon className={`w-6 h-6 ${tool.iconColor}`} />
                        </div>
                        <div className="flex gap-2">
                            {tool.type === 'vision' && <div className="px-2 py-1 bg-blue-500/10 rounded text-[10px] text-blue-400 font-bold border border-blue-500/20">VISION</div>}
                            {tool.type === 'text' && <div className="px-2 py-1 bg-purple-500/10 rounded text-[10px] text-purple-400 font-bold border border-purple-500/20">LLM</div>}
                            {/* Info Button on Grid Card */}
                            <div 
                                onClick={(e) => handleOpenInfo(e, tool)}
                                className="w-6 h-6 rounded-full bg-slate-700 hover:bg-slate-600 flex items-center justify-center text-slate-300 hover:text-white transition-colors cursor-help border border-slate-600"
                                title="How to use"
                            >
                                <Info className="w-3 h-3" />
                            </div>
                        </div>
                      </div>
                      
                      <h3 className="text-lg font-bold text-white mb-2 line-clamp-1 relative z-10">{tool.name}</h3>
                      <p className="text-slate-400 text-xs leading-relaxed mb-4 min-h-[40px] line-clamp-2 relative z-10">{tool.desc}</p>
                      
                      <span className={`flex items-center gap-2 ${tool.iconColor} font-bold text-xs group-hover:gap-3 transition-all relative z-10`}>
                         Open Tool <ChevronRight className="w-3 h-3"/>
                      </span>
                   </button>
               )
           })}
        </div>

        {/* INFO MODAL OVERLAY */}
        {showInfoModal && activeInfoTool && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md animate-fade-in" onClick={() => setShowInfoModal(false)}>
                <div className="bg-slate-800 border border-slate-700 rounded-2xl w-full max-w-md shadow-2xl relative overflow-hidden" onClick={e => e.stopPropagation()}>
                    <div className={`absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r ${activeInfoTool.color}`}></div>
                    
                    <div className="p-6">
                        <div className="flex justify-between items-start mb-6">
                            <div className="flex items-center gap-4">
                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-slate-900 border border-slate-700 ${activeInfoTool.iconColor}`}>
                                    {React.createElement(activeInfoTool.icon, { className: "w-6 h-6" })}
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white">{activeInfoTool.name}</h3>
                                    <span className="text-xs text-slate-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-700">{activeInfoTool.category} Tool</span>
                                </div>
                            </div>
                            <button onClick={() => setShowInfoModal(false)} className="p-2 hover:bg-slate-700 rounded-full text-slate-400 hover:text-white transition-colors">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <p className="text-sm text-slate-300 mb-6 leading-relaxed bg-slate-900/50 p-3 rounded-lg border border-slate-700/50">
                            {activeInfoTool.desc}
                        </p>

                        <div className="space-y-3">
                            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                                <ListCheckIcon className="w-4 h-4" /> How to Use
                            </h4>
                            <div className="space-y-2">
                                {activeInfoTool.sop.map((step, idx) => (
                                    <div key={idx} className="flex gap-3 items-start text-sm text-slate-300">
                                        <span className="flex-shrink-0 w-5 h-5 rounded-full bg-slate-700 text-slate-400 flex items-center justify-center text-[10px] font-bold mt-0.5 border border-slate-600">
                                            {idx + 1}
                                        </span>
                                        <span>{step}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <button 
                            onClick={() => {
                                setActiveTool(activeInfoTool.id);
                                setShowInfoModal(false);
                            }}
                            className={`w-full mt-8 py-3 rounded-xl font-bold text-white shadow-lg flex items-center justify-center gap-2 transition-all hover:scale-[1.02] bg-gradient-to-r ${activeInfoTool.color}`}
                        >
                            Open Tool <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>
        )}
      </div>
    );
  }

  // --- SPECIFIC TOOL INTERFACE ---

  return (
    <div className="h-[calc(100dvh-80px)] flex flex-col bg-slate-950 animate-fade-in">
       {/* Header */}
       <div className="h-16 border-b border-slate-800 flex items-center justify-between px-6 bg-slate-900/50 backdrop-blur-md sticky top-0 z-20">
          <div className="flex items-center gap-4">
             <button onClick={() => { setActiveTool(null); handleReset(); }} className="p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white transition-colors border border-slate-700 hover:border-slate-500">
                <ArrowLeft className="w-5 h-5" />
             </button>
             <div className="flex items-center gap-2">
                {currentToolConfig && React.createElement(currentToolConfig.icon, { className: `w-5 h-5 ${currentToolConfig.iconColor}` })}
                <span className="font-bold text-white text-lg hidden md:inline">{currentToolConfig?.name}</span>
             </div>
          </div>
          <div className="flex items-center gap-3">
             <button onClick={handleReset} className="px-4 py-2 text-xs font-bold text-slate-400 hover:text-white transition-colors">Reset</button>
             {['custom', 'canvas'].includes(currentToolConfig?.type || '') && activeTool !== 'gpa_calc' && (
                 <button onClick={handleDownload} className="px-5 py-2 bg-white text-slate-900 rounded-lg font-bold text-sm hover:bg-blue-50 transition-colors shadow-lg flex items-center gap-2">
                    <Download className="w-4 h-4" /> Download
                 </button>
             )}
          </div>
       </div>

       <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
          
          {/* CONTROL PANEL */}
          <div className="w-full md:w-96 bg-slate-900 border-r border-slate-800 flex flex-col h-1/2 md:h-full overflow-hidden order-2 md:order-1">
             
             {/* Upload Section for Vision/Custom Tools */}
             {['vision', 'custom'].includes(currentToolConfig?.type || '') && !['certificate', 'qr', 'signature', 'gpa_calc'].includes(activeTool || '') && (
                 <div className="p-6 border-b border-slate-800 bg-slate-900/50">
                    {!selectedImage ? (
                        <div onClick={() => fileInputRef.current?.click()} className="border-2 border-dashed border-slate-700 rounded-2xl p-8 text-center cursor-pointer hover:bg-slate-800/50 hover:border-blue-500 transition-all group">
                            <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />
                            <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-500/20 transition-colors">
                                <Upload className="w-6 h-6 text-slate-400 group-hover:text-blue-400" />
                            </div>
                            <p className="text-white font-medium text-sm">Upload Source Image</p>
                        </div>
                    ) : (
                        <div className="relative group hidden md:block">
                            <img src={selectedImage} alt="Source" className="w-full h-32 object-cover rounded-xl opacity-50 group-hover:opacity-100 transition-opacity border border-slate-700" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <button onClick={handleReset} className="bg-slate-900/80 text-white px-3 py-1.5 rounded-lg text-xs font-bold backdrop-blur border border-white/10 hover:bg-blue-600 transition-colors">Change</button>
                            </div>
                        </div>
                    )}
                 </div>
             )}

             <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-6">
                
                {/* --- GENERATOR (TEXT) TOOLS UI --- */}
                {currentToolConfig?.type === 'text' && (
                    <div className="space-y-6">
                        <div>
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">Input Details</label>
                            <textarea 
                                value={inputText}
                                onChange={(e) => setInputText(e.target.value)}
                                className="w-full h-40 bg-slate-800 border border-slate-700 rounded-xl p-3 text-white text-sm focus:border-blue-500 outline-none resize-none"
                                placeholder={`Enter text or details for ${currentToolConfig.name}...`}
                            />
                        </div>
                        <button 
                            onClick={handleTextGeneration}
                            disabled={isProcessing || !inputText}
                            className={`w-full py-4 text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 transition-all bg-gradient-to-r ${currentToolConfig.color}`}
                        >
                            {isProcessing ? <><Loader2 className="w-5 h-5 animate-spin" /> Processing...</> : <><Sparkles className="w-5 h-5" /> Generate</>}
                        </button>
                    </div>
                )}

                {/* --- VISION TOOLS UI --- */}
                {currentToolConfig?.type === 'vision' && selectedImage && (
                    <div className="space-y-6">
                        <div className="p-4 bg-blue-900/20 border border-blue-500/30 rounded-xl text-xs text-blue-200">
                            {currentToolConfig.desc}
                        </div>
                        <button 
                            onClick={handleVisionAnalysis}
                            disabled={isProcessing}
                            className={`w-full py-4 text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 transition-all bg-gradient-to-r ${currentToolConfig.color}`}
                        >
                            {isProcessing ? <><Loader2 className="w-5 h-5 animate-spin" /> Analyzing...</> : <><Scan className="w-5 h-5" /> Analyze Image</>}
                        </button>
                    </div>
                )}

                {/* --- SPECIALTY UI: VIDEO GEN --- */}
                {activeTool === 'video_gen' && selectedImage && (
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Prompt</label>
                            <textarea value={videoPrompt} onChange={(e) => setVideoPrompt(e.target.value)} rows={3} placeholder="Describe movement..." className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white text-sm focus:border-pink-500 outline-none resize-none" />
                        </div>
                        <button onClick={handleVeoGeneration} disabled={isProcessing} className="w-full py-4 bg-gradient-to-r from-pink-600 to-rose-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 transition-all">
                            {isProcessing ? <><Loader2 className="w-5 h-5 animate-spin" /> Generating...</> : <><Wand2 className="w-5 h-5" /> Generate Video</>}
                        </button>
                    </div>
                )}

                {/* --- SPECIALTY UI: CERTIFICATE --- */}
                {activeTool === 'certificate' && (
                    <div className="space-y-4">
                        <input type="text" value={certAward} onChange={(e) => setCertAward(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm" placeholder="Award Title" />
                        <input type="text" value={certName} onChange={(e) => setCertName(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm" placeholder="Recipient Name" />
                        <input type="text" value={certSign} onChange={(e) => setCertSign(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm" placeholder="Signatory" />
                    </div>
                )}

                {/* --- SPECIALTY UI: ID CARD --- */}
                {activeTool === 'id_badge' && (
                    <div className="space-y-4">
                        <input type="text" value={idName} onChange={(e) => setIdName(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm" placeholder="Full Name" />
                        <input type="text" value={idRole} onChange={(e) => setIdRole(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm" placeholder="Role" />
                        <input type="text" value={idCompany} onChange={(e) => setIdCompany(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm" placeholder="Company" />
                        <div className="flex items-center gap-3"><input type="color" value={idColor} onChange={(e) => setIdColor(e.target.value)} className="w-10 h-10 rounded bg-transparent border-0 cursor-pointer" /><span className="text-xs text-slate-400">Brand Color</span></div>
                    </div>
                )}

                {/* --- SPECIALTY UI: QR CODE --- */}
                {activeTool === 'qr' && (
                    <div className="space-y-4">
                        <input type="text" value={qrData} onChange={(e) => setQrData(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm" placeholder="URL or Text" />
                        <div className="flex gap-4">
                            <div><label className="text-xs text-slate-500 block">Color</label><input type="color" value={qrColor} onChange={(e) => setQrColor(e.target.value)} className="w-8 h-8 rounded border-0 bg-transparent" /></div>
                            <div><label className="text-xs text-slate-500 block">Bg</label><input type="color" value={qrBg} onChange={(e) => setQrBg(e.target.value)} className="w-8 h-8 rounded border-0 bg-transparent" /></div>
                        </div>
                    </div>
                )}

                {/* --- SPECIALTY UI: SMART RESIZER --- */}
                {activeTool === 'smart_resizer' && (
                    <div className="space-y-4">
                        <label className="text-xs font-bold text-slate-400 uppercase">Crop Preset</label>
                        <select value={cropPreset} onChange={(e) => setCropPreset(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm">
                            {Object.entries(SOCIAL_PRESETS).map(([key, val]) => (
                                <option key={key} value={key}>{val.label}</option>
                            ))}
                        </select>
                    </div>
                )}

                {/* --- SPECIALTY UI: SIGNATURE --- */}
                {activeTool === 'signature' && (
                    <div className="space-y-6">
                        <div className="p-3 bg-slate-800 rounded-xl border border-slate-700">
                            <label className="text-xs text-slate-400 uppercase font-bold mb-2 block">Pen Color</label>
                            <div className="flex gap-2">
                                {['#000000', '#1e40af', '#dc2626', '#166534'].map(c => (
                                    <button 
                                        key={c}
                                        onClick={() => setSigColor(c)}
                                        className={`w-8 h-8 rounded-full border-2 ${sigColor === c ? 'border-white scale-110' : 'border-transparent'}`}
                                        style={{ backgroundColor: c }}
                                    />
                                ))}
                                <input type="color" value={sigColor} onChange={(e) => setSigColor(e.target.value)} className="w-8 h-8 rounded-full border-0 bg-transparent cursor-pointer" />
                            </div>
                        </div>
                        <div>
                            <label className="text-xs text-slate-400 uppercase font-bold mb-2 block flex justify-between">
                                <span>Stroke Width</span>
                                <span>{sigWidth}px</span>
                            </label>
                            <input 
                                type="range" min="1" max="10" step="1" 
                                value={sigWidth} 
                                onChange={(e) => setSigWidth(Number(e.target.value))}
                                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-slate-400"
                            />
                        </div>
                        <button onClick={clearSignature} className="w-full py-3 bg-slate-800 text-white rounded-xl font-bold border border-slate-700 hover:bg-slate-700 transition-all flex items-center justify-center gap-2">
                            <Eraser className="w-4 h-4" /> Clear Canvas
                        </button>
                    </div>
                )}

                {/* --- SPECIALTY UI: GPA CALCULATOR --- */}
                {activeTool === 'gpa_calc' && (
                    <div className="space-y-4">
                        <div className="p-4 bg-green-900/20 border border-green-500/30 rounded-xl text-center">
                            <p className="text-xs text-green-400 uppercase font-bold">Your GPA</p>
                            <p className="text-4xl font-black text-white mt-1">{gpaResult !== null ? gpaResult : '--'}</p>
                        </div>
                        
                        <div className="space-y-2 max-h-[300px] overflow-y-auto custom-scrollbar">
                            {courses.map((course, idx) => (
                                <div key={course.id} className="bg-slate-800 p-3 rounded-lg border border-slate-700 flex gap-2 items-center">
                                    <span className="text-xs font-mono text-slate-500 w-4">{idx + 1}.</span>
                                    <div className="flex-1 space-y-2">
                                        <input 
                                            type="text" 
                                            placeholder="Subject" 
                                            value={course.name}
                                            onChange={(e) => handleCourseChange(course.id, 'name', e.target.value)}
                                            className="w-full bg-slate-900 border border-slate-600 rounded px-2 py-1 text-xs text-white"
                                        />
                                        <div className="flex gap-2">
                                            <select 
                                                value={course.grade} 
                                                onChange={(e) => handleCourseChange(course.id, 'grade', e.target.value)}
                                                className="bg-slate-900 border border-slate-600 rounded px-2 py-1 text-xs text-white flex-1"
                                            >
                                                {Object.keys(GRADE_POINTS).map(g => <option key={g} value={g}>{g}</option>)}
                                            </select>
                                            <input 
                                                type="number" 
                                                placeholder="Credits" 
                                                value={course.credits}
                                                onChange={(e) => handleCourseChange(course.id, 'credits', e.target.value)}
                                                className="bg-slate-900 border border-slate-600 rounded px-2 py-1 text-xs text-white w-16"
                                            />
                                        </div>
                                    </div>
                                    <button onClick={() => handleRemoveCourse(course.id)} className="text-red-400 hover:text-red-300 p-1"><X className="w-4 h-4"/></button>
                                </div>
                            ))}
                        </div>
                        
                        <div className="flex gap-2">
                            <button onClick={handleAddCourse} className="flex-1 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-bold border border-slate-600 transition-colors">
                                + Add Subject
                            </button>
                            <button onClick={calculateGPA} className="flex-1 py-2 bg-green-600 hover:bg-green-500 text-white rounded-lg text-xs font-bold shadow-lg transition-colors">
                                Calculate
                            </button>
                        </div>
                    </div>
                )}

             </div>
          </div>

          {/* RIGHT PANEL: PREVIEW / OUTPUT */}
          <div className="flex-1 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-slate-950 flex items-center justify-center p-8 relative overflow-hidden order-1 md:order-2 h-1/2 md:h-full">
             <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'linear-gradient(45deg, #333 25%, transparent 25%), linear-gradient(-45deg, #333 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #333 75%), linear-gradient(-45deg, transparent 75%, #333 75%)', backgroundSize: '20px 20px', backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px' }}></div>
             
             {/* Text Output View */}
             {(currentToolConfig?.type === 'text' || currentToolConfig?.type === 'vision') && activeTool !== 'timetable' && (
                 <div className="w-full h-full max-w-3xl flex flex-col">
                     {aiOutput ? (
                         <div className="bg-slate-800/80 backdrop-blur border border-slate-700 rounded-2xl p-6 shadow-2xl flex flex-col h-full animate-fade-in-up">
                             <div className="flex justify-between items-center mb-4">
                                 <h3 className="text-lg font-bold text-white flex items-center gap-2"><Sparkles className="w-4 h-4 text-yellow-400" /> Result</h3>
                                 <button onClick={() => {navigator.clipboard.writeText(aiOutput); onShowToast?.("Copied!", 'success')}} className="text-xs text-blue-400 hover:text-white flex items-center gap-1"><Copy className="w-3 h-3"/> Copy</button>
                             </div>
                             <textarea value={aiOutput} readOnly className="flex-1 w-full bg-slate-900/50 border border-slate-700/50 rounded-xl p-4 text-slate-200 text-sm font-mono resize-none focus:outline-none custom-scrollbar leading-relaxed" />
                         </div>
                     ) : (
                         <div className="flex flex-col items-center justify-center h-full text-slate-600">
                             <div className="w-20 h-20 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center mb-4">
                                 {React.createElement(currentToolConfig.icon, { className: "w-8 h-8 opacity-50" })}
                             </div>
                             <p className="font-medium">Ready to Process</p>
                             <p className="text-sm opacity-60">Enter details on the left to start.</p>
                         </div>
                     )}
                 </div>
             )}

             {/* GPA Calc View - Show nothing in preview area as results are in left panel */}
             {activeTool === 'gpa_calc' && (
                 <div className="flex flex-col items-center justify-center h-full text-slate-500">
                     <div className="w-32 h-32 bg-green-500/10 rounded-full flex items-center justify-center mb-6 border border-green-500/20">
                         <Calculator className="w-16 h-16 text-green-500/50" />
                     </div>
                     <h3 className="text-xl font-bold text-white mb-2">GPA Calculator</h3>
                     <p className="text-sm max-w-xs text-center">Add your subjects and grades on the left panel to calculate your Semester GPA instantly.</p>
                 </div>
             )}

             {/* Canvas / Video View */}
             {(['custom', 'canvas'].includes(currentToolConfig?.type || '') || activeTool === 'video_gen') && activeTool !== 'gpa_calc' && (
                 <div className="relative shadow-2xl shadow-black/50 transition-all duration-300 max-w-full max-h-full flex items-center justify-center">
                     {activeTool === 'video_gen' ? (
                         generatedVideoUrl ? <video src={generatedVideoUrl} controls autoPlay loop className="max-h-[80vh] rounded-xl border border-slate-700" /> : <div className="text-slate-600 text-center"><Video className="w-12 h-12 mx-auto mb-2 opacity-50"/>Waiting for generation...</div>
                     ) : (
                         requiresImage && !selectedImage && activeTool !== 'certificate' && activeTool !== 'qr' && activeTool !== 'signature' ? (
                             <div className="text-slate-600 text-center"><ImageIcon className="w-12 h-12 mx-auto mb-2 opacity-50"/>No Image Selected</div>
                         ) : (
                             <canvas ref={canvasRef} className={`max-w-full max-h-[80vh] rounded-sm border border-slate-700/50 block ${activeTool === 'signature' || activeTool === 'certificate' ? 'bg-white' : 'bg-slate-900'}`} />
                         )
                     )}
                 </div>
             )}
          </div>
       </div>
    </div>
  );
};