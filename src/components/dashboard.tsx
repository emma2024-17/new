'use client'

import { useState, useEffect } from 'react'
import { 
  BookText, 
  Youtube, 
  Globe, 
  Users, 
  FileStack, 
  Timer, 
  BarChart, 
  Sparkles, 
  CheckSquare, 
  Music,
  CalendarCog,
  BotMessageSquare,
  Search,
  Link as LinkIcon,
} from 'lucide-react'
import FeatureCard from '@/components/feature-card'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import DashboardModalContent from '@/components/dashboard-modal-content'
import { Input } from '@/components/ui/input'
import { Button } from './ui/button'
import type { EditableItem } from './editable-list'
import { ThemeToggle } from './theme-toggle'

const features = [
  { id: 'notes', title: 'Notes', icon: BookText, content: "Quick access to your subject notes..." },
  { id: 'lectures', title: 'Lectures', icon: Youtube, content: "Links to helpful lecture channels." },
  { id: 'websites', title: 'Websites', icon: Globe, content: "Useful websites for study and reference." },
  { id: 'others', title: 'Others', icon: Users, content: "Connect and study with others." },
  { id: 'resources', title: 'Resources', icon: FileStack, content: "Extra tools and resources." },
  { id: 'pomodoro', title: 'Pomodoro Timer', icon: Timer, content: "Manage your study sessions." },
  { id: 'stats', title: 'Stats', icon: BarChart, content: "Track your study performance.", children: <p>Weekly Focus Chart (Placeholder)</p> },
  { id: 'studybuddy', title: 'StudyBuddy', icon: Sparkles, content: "Overview of your study tools.", children: <div><p>To-Do</p><p>Timer</p><p>Stats</p></div> },
  { id: 'todo', title: 'To-Do', icon: CheckSquare, content: "Keep track of your tasks." },
  { id: 'music', title: 'Music', icon: Music, content: "Study music links." },
  { id: 'ai-schedule', title: 'AI Study Plan', icon: CalendarCog, content: 'Generate an AI-powered study schedule.' },
  { id: 'ai-summarizer', title: 'AI Summarizer', icon: BotMessageSquare, content: 'Summarize text or web pages with AI.' },
]

export default function Dashboard() {
  const [modalOpen, setModalOpen] = useState(false)
  const [activeTile, setActiveTile] = useState<string | null>(null)
  
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  
  const [todoItems, setTodoItems] = useState([
    { id: 1, text: 'PYQ', completed: true },
    { id: 2, text: 'DPP 5', completed: false },
    { id: 3, text: 'Revise Organic', completed: false },
  ]);

  const [notesItems, setNotesItems] = useState<EditableItem[]>([
      { id: 1, text: 'Maths' },
      { id: 2, text: 'Physics' },
      { id: 3, text: 'Chemistry' },
      { id: 4, text: 'CS' },
      { id: 5, text: 'English' },
  ]);
  const [lecturesItems, setLecturesItems] = useState<EditableItem[]>([
      { id: 1, text: 'PhysicsWallah', url: 'https://www.youtube.com/@PhysicsWallah' },
      { id: 2, text: 'PhysicsGalaxy', url: 'https://www.youtube.com/@physicsgalaxyworld' },
      { id: 3, text: 'Mathsmerizing', url: 'https://www.youtube.com/@Mathsmerizing' },
  ]);
  const [websitesItems, setWebsitesItems] = useState<EditableItem[]>([
      { id: 1, text: 'Allen', url: 'https://www.allen.ac.in/' },
      { id: 2, text: 'Desmos', url: 'https://www.desmos.com/calculator' },
      { id: 3, text: 'Cambridge Dictionary', url: 'https://dictionary.cambridge.org/' },
  ]);
  const [othersItems, setOthersItems] = useState<EditableItem[]>([
      { id: 1, text: 'Discord Study VC' },
  ]);
  const [musicItems, setMusicItems] = useState<EditableItem[]>([
      { id: 1, text: 'Lofi Girl (YouTube)', url: 'https://www.youtube.com/watch?v=jfKfPfyJRdk' },
      { id: 2, text: 'Spotify', url: 'https://open.spotify.com' },
      { id: 3, text: 'YouTube Music', url: 'https://music.youtube.com/' },
  ]);

  const [searchQuery, setSearchQuery] = useState('');


  const handleCardClick = (id: string) => {
    setActiveTile(id)
    setModalOpen(true)
  }

  const listItemsMap: { [key: string]: EditableItem[] } = {
    notes: notesItems,
    lectures: lecturesItems,
    websites: websitesItems,
    others: othersItems,
    music: musicItems,
  };

  const handleSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!searchQuery) return;

    let url = searchQuery;
    const isUrl = searchQuery.includes('.') || searchQuery.startsWith('http://') || searchQuery.startsWith('https://');

    if (isUrl) {
      if (!searchQuery.startsWith('http://') && !searchQuery.startsWith('https://')) {
        url = `https://${searchQuery}`;
      }
    } else {
      url = `https://www.google.com/search?q=${encodeURIComponent(searchQuery)}`;
    }
    
    window.open(url, '_blank', 'noopener,noreferrer');
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen bg-background text-foreground p-4 sm:p-6 md:p-8 font-body">
      <header className="mb-8 p-4 bg-card rounded-xl shadow-md flex items-center justify-between gap-4 sticky top-4 z-20">
        <h1 className="font-headline text-2xl md:text-3xl font-bold text-primary">Revati</h1>
        <form onSubmit={handleSearchSubmit} className="relative flex-grow max-w-lg">
          <Input 
            placeholder="Search or enter website name..." 
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        </form>
        <div className="flex items-center gap-4">
          <p className="hidden md:block font-headline text-lg">Let's Study!</p>
          <ThemeToggle />
        </div>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {features.map((feature, index) => (
          <FeatureCard
            key={feature.id}
            title={feature.title}
            icon={feature.icon}
            onClick={() => handleCardClick(feature.id)}
            className={`animate-scale-in-item`}
            style={{ animationDelay: `${index * 50}ms` }}
          >
             {feature.id === 'pomodoro' && (
              <div className="text-center">
                <div className="text-4xl font-bold font-code text-primary my-2">
                  {`${String(Math.floor(timeLeft / 60)).padStart(2, '0')}:${String(timeLeft % 60).padStart(2, '0')}`}
                </div>
                <p className="text-muted-foreground">Stay focused!</p>
              </div>
            )}
            {feature.id === 'todo' && (
              <ul className="space-y-2 mt-2">
                {todoItems.slice(0, 3).map(item => (
                  <li key={item.id} className={`flex items-center gap-2 text-sm ${item.completed ? 'text-muted-foreground line-through' : ''}`}>
                    <CheckSquare className="w-4 h-4 text-primary"/>
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            )}
            {listItemsMap[feature.id] && (
               <ul className="space-y-2 mt-2">
                {listItemsMap[feature.id].slice(0, 3).map(item => (
                  <li key={item.id} className="flex items-center gap-2 text-sm truncate">
                    {item.url ? <LinkIcon className="w-4 h-4 text-primary shrink-0"/> : <feature.icon className="w-4 h-4 text-primary shrink-0"/>}
                    <span className="truncate">{item.text}</span>
                  </li>
                ))}
              </ul>
            )}
             {feature.id !== 'pomodoro' && feature.id !== 'todo' && !listItemsMap[feature.id] && (
              <div className="text-muted-foreground text-sm">{feature.content}</div>
            )}
          </FeatureCard>
        ))}
      </div>

      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-headline text-2xl text-primary">{activeTile && features.find(f => f.id === activeTile)?.title}</DialogTitle>
          </DialogHeader>
          <DashboardModalContent 
            tileId={activeTile}
            pomodoroState={{ timeLeft, setTimeLeft, isTimerRunning, setIsTimerRunning }}
            todoState={{ todoItems, setTodoItems }}
            notesState={{ items: notesItems, setItems: setNotesItems }}
            lecturesState={{ items: lecturesItems, setItems: setLecturesItems }}
            websitesState={{ items: websitesItems, setItems: setWebsitesItems }}
            othersState={{ items: othersItems, setItems: setOthersItems }}
            musicState={{ items: musicItems, setItems: setMusicItems }}
           />
        </DialogContent>
      </Dialog>
      <style jsx>{`
        @keyframes scale-in-item {
          from {
            opacity: 0;
            transform: scale(0.95) translateY(20px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
        .animate-scale-in-item {
          animation: scale-in-item 0.4s ease-out forwards;
        }
      `}</style>
    </div>
  )
}
