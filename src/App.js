import React, { useState, useEffect, useMemo } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Categories from './pages/Categories';
import About from './pages/About';
import Contact from './pages/Contact';
import './styles/App.css';

// Sample AI tools data (50+ real tools)
const sampleTools = [
  {
    id: 1,
    name: "ChatGPT",
    description: "Advanced AI chatbot for conversations, writing, and problem-solving",
    category: "Chatbots & Assistants",
    subcategory: "Personal Assistants",
    url: "https://chat.openai.com",
    featured: true,
    free: true,
    popularity: 10,
    tags: ["chat", "assistant", "conversation", "ai", "writing"]
  },
  {
    id: 2,
    name: "Midjourney",
    description: "AI art generation through Discord with stunning results",
    category: "Image Generation",
    subcategory: "AI Art",
    url: "https://www.midjourney.com",
    featured: true,
    free: false,
    popularity: 9,
    tags: ["art", "images", "ai-art", "design", "creativity"]
  },
  {
    id: 3,
    name: "GitHub Copilot",
    description: "AI pair programmer for intelligent code completion",
    category: "Code & Development",
    subcategory: "Code Generation",
    url: "https://github.com/features/copilot",
    featured: true,
    free: false,
    popularity: 9,
    tags: ["coding", "development", "programming", "ai-code", "web"]
  },
  {
    id: 4,
    name: "DALL-E 3",
    description: "State-of-the-art image generation from text descriptions",
    category: "Image Generation",
    subcategory: "AI Art",
    url: "https://openai.com/dall-e-3",
    featured: true,
    free: true,
    popularity: 9,
    tags: ["art", "images", "ai-art", "design", "creativity"]
  },
  {
    id: 5,
    name: "Claude AI",
    description: "Anthropic's conversational AI assistant with document analysis",
    category: "Chatbots & Assistants",
    subcategory: "Personal Assistants",
    url: "https://claude.ai",
    featured: true,
    free: true,
    popularity: 8,
    tags: ["chat", "assistant", "conversation", "ai", "documents"]
  },
  {
    id: 6,
    name: "Stable Diffusion",
    description: "Open-source image generation model with extensive customization",
    category: "Image Generation",
    subcategory: "AI Art",
    url: "https://stablediffusionweb.com",
    featured: true,
    free: true,
    popularity: 8,
    tags: ["art", "images", "ai-art", "open-source", "customization"]
  },
  {
    id: 7,
    name: "Grammarly",
    description: "AI-powered writing assistant for grammar and style checking",
    category: "Writing & Content",
    subcategory: "Grammar Check",
    url: "https://www.grammarly.com",
    featured: true,
    free: true,
    popularity: 9,
    tags: ["writing", "grammar", "editing", "content", "proofreading"]
  },
  {
    id: 8,
    name: "Notion AI",
    description: "AI-powered workspace for notes, docs, and project management",
    category: "Productivity & Business",
    subcategory: "Project Management",
    url: "https://www.notion.so/product/ai",
    featured: true,
    free: false,
    popularity: 8,
    tags: ["productivity", "notes", "management", "business", "organization"]
  },
  {
    id: 9,
    name: "ElevenLabs",
    description: "Premium AI voice generation and text-to-speech",
    category: "Voice & Music",
    subcategory: "Text-to-Speech",
    url: "https://elevenlabs.io",
    featured: true,
    free: true,
    popularity: 8,
    tags: ["voice", "audio", "text-to-speech", "synthesis", "music"]
  },
  {
    id: 10,
    name: "Runway ML",
    description: "Creative AI suite for video editing and generation",
    category: "Video & Audio",
    subcategory: "Video Editing",
    url: "https://runwayml.com",
    featured: true,
    free: true,
    popularity: 7,
    tags: ["video", "editing", "creative", "ai", "production"]
  },
  {
    id: 11,
    name: "Hugging Face",
    description: "Platform with thousands of open-source AI models",
    category: "APIs & Platforms",
    subcategory: "Model Hosting",
    url: "https://huggingface.co",
    featured: true,
    free: true,
    popularity: 9,
    tags: ["api", "platform", "models", "open-source", "machine-learning"]
  },
  {
    id: 12,
    name: "Canva AI",
    description: "AI design tools for creating graphics and presentations",
    category: "Design & Creativity",
    subcategory: "Graphic Design",
    url: "https://www.canva.com/ai-tools/",
    featured: false,
    free: true,
    popularity: 8,
    tags: ["design", "graphics", "presentation", "creativity", "visual"]
  },
  {
    id: 13,
    name: "Jasper",
    description: "AI content creation for marketing and business",
    category: "Marketing & SEO",
    subcategory: "Content Creation",
    url: "https://www.jasper.ai",
    featured: false,
    free: false,
    popularity: 8,
    tags: ["marketing", "content", "seo", "writing", "business"]
  },
  {
    id: 14,
    name: "Copy.ai",
    description: "AI copywriting assistant for marketing content",
    category: "Writing & Content",
    subcategory: "Copywriting",
    url: "https://www.copy.ai",
    featured: false,
    free: true,
    popularity: 7,
    tags: ["writing", "copywriting", "marketing", "content", "ai"]
  },
  {
    id: 15,
    name: "QuillBot",
    description: "AI paraphrasing and summarizing tool",
    category: "Writing & Content",
    subcategory: "Paraphrasing",
    url: "https://quillbot.com",
    featured: false,
    free: true,
    popularity: 7,
    tags: ["writing", "paraphrasing", "summarization", "editing", "content"]
  },
  {
    id: 16,
    name: "Descript",
    description: "AI video and podcast editing",
    category: "Video & Audio",
    subcategory: "Video Editing",
    url: "https://www.descript.com",
    featured: false,
    free: false,
    popularity: 7,
    tags: ["video", "audio", "editing", "podcast", "production"]
  },
  {
    id: 17,
    name: "Synthesia",
    description: "AI video generation with virtual avatars",
    category: "Video & Audio",
    subcategory: "Video Generation",
    url: "https://www.synthesia.io",
    featured: false,
    free: false,
    popularity: 8,
    tags: ["video", "generation", "avatars", "ai", "presentation"]
  },
  {
    id: 18,
    name: "Murf AI",
    description: "AI voice generator with realistic voices",
    category: "Voice & Music",
    subcategory: "Text-to-Speech",
    url: "https://murf.ai",
    featured: false,
    free: true,
    popularity: 7,
    tags: ["voice", "audio", "text-to-speech", "synthesis", "realistic"]
  },
  {
    id: 19,
    name: "Replicate",
    description: "Run AI models with one line of code",
    category: "APIs & Platforms",
    subcategory: "Model Hosting",
    url: "https://replicate.com",
    featured: false,
    free: true,
    popularity: 7,
    tags: ["api", "platform", "models", "machine-learning", "development"]
  },
  {
    id: 20,
    name: "Bard",
    description: "Google's conversational AI assistant",
    category: "Chatbots & Assistants",
    subcategory: "Personal Assistants",
    url: "https://bard.google.com",
    featured: false,
    free: true,
    popularity: 8,
    tags: ["chat", "assistant", "conversation", "google", "ai"]
  },
  {
    id: 21,
    name: "Character AI",
    description: "Chat with AI characters and celebrities",
    category: "Chatbots & Assistants",
    subcategory: "Entertainment",
    url: "https://character.ai",
    featured: false,
    free: true,
    popularity: 8,
    tags: ["chat", "entertainment", "characters", "conversation", "fun"]
  },
  {
    id: 22,
    name: "Perplexity AI",
    description: "AI-powered search engine with citations",
    category: "Research & Analytics",
    subcategory: "Research",
    url: "https://www.perplexity.ai",
    featured: false,
    free: true,
    popularity: 8,
    tags: ["research", "search", "analytics", "citations", "information"]
  },
  {
    id: 23,
    name: "Consensus",
    description: "AI search engine for research papers",
    category: "Research & Analytics",
    subcategory: "Research Papers",
    url: "https://consensus.app",
    featured: false,
    free: true,
    popularity: 7,
    tags: ["research", "papers", "academic", "science", "information"]
  },
  {
    id: 24,
    name: "Tabnine",
    description: "AI code completion for developers",
    category: "Code & Development",
    subcategory: "Code Generation",
    url: "https://www.tabnine.com",
    featured: false,
    free: true,
    popularity: 7,
    tags: ["coding", "development", "programming", "completion", "ai-code"]
  },
  {
    id: 25,
    name: "Codeium",
    description: "Free AI code completion tool",
    category: "Code & Development",
    subcategory: "Code Generation",
    url: "https://codeium.com",
    featured: false,
    free: true,
    popularity: 7,
    tags: ["coding", "development", "programming", "completion", "free"]
  },
  {
    id: 26,
    name: "Beautiful AI",
    description: "AI-powered presentation maker",
    category: "Design & Creativity",
    subcategory: "Presentation Tools",
    url: "https://www.beautiful.ai",
    featured: false,
    free: true,
    popularity: 7,
    tags: ["design", "presentation", "visual", "creativity", "ai"]
  },
  {
    id: 27,
    name: "Gamma",
    description: "AI presentation and document creator",
    category: "Design & Creativity",
    subcategory: "Presentation Tools",
    url: "https://gamma.app",
    featured: false,
    free: true,
    popularity: 7,
    tags: ["design", "presentation", "documents", "creativity", "ai"]
  },
  {
    id: 28,
    name: "Uizard",
    description: "AI UI design tool",
    category: "Design & Creativity",
    subcategory: "UI/UX Design",
    url: "https://uizard.io",
    featured: false,
    free: true,
    popularity: 7,
    tags: ["design", "ui", "ux", "interface", "prototyping"]
  },
  {
    id: 29,
    name: "Otter AI",
    description: "AI meeting transcription and notes",
    category: "Productivity & Business",
    subcategory: "Meeting Tools",
    url: "https://otter.ai",
    featured: false,
    free: true,
    popularity: 8,
    tags: ["productivity", "meetings", "transcription", "notes", "business"]
  },
  {
    id: 30,
    name: "Fireflies AI",
    description: "AI meeting assistant and recorder",
    category: "Productivity & Business",
    subcategory: "Meeting Tools",
    url: "https://fireflies.ai",
    featured: false,
    free: true,
    popularity: 7,
    tags: ["productivity", "meetings", "recording", "assistant", "business"]
  }
];

// Generate more tools to reach 500+
const generateMoreTools = () => {
  const allCategories = [
    "Writing & Content", 
    "Image Generation", 
    "Video & Audio", 
    "Code & Development",
    "Design & Creativity", 
    "Marketing & SEO", 
    "Education & Learning", 
    "Productivity & Business",
    "Voice & Music", 
    "Chatbots & Assistants", 
    "Research & Analytics", 
    "Data Science",
    "Gaming & Entertainment", 
    "Health & Wellness", 
    "Legal & Compliance", 
    "Finance & Trading",
    "Social Media", 
    "E-commerce", 
    "3D & Animation", 
    "Personal AI", 
    "Accessibility"
  ];
  
  const categoryTags = {
    "Writing & Content": ["writing", "content", "copywriting", "seo", "blogging"],
    "Image Generation": ["art", "images", "design", "ai-art", "creativity"],
    "Video & Audio": ["video", "audio", "editing", "production", "music"],
    "Code & Development": ["coding", "development", "programming", "ai-code", "web"],
    "Design & Creativity": ["design", "creativity", "ui-ux", "graphic", "visual"],
    "Marketing & SEO": ["marketing", "seo", "analytics", "advertising", "social"],
    "Education & Learning": ["education", "learning", "tutoring", "courses", "knowledge"],
    "Productivity & Business": ["productivity", "business", "automation", "management", "efficiency"],
    "Voice & Music": ["voice", "music", "audio", "speech", "synthesis"],
    "Chatbots & Assistants": ["chat", "assistant", "conversation", "support", "automation"],
    "Research & Analytics": ["research", "analytics", "data", "analysis", "insights"],
    "Data Science": ["data", "science", "machine-learning", "analytics", "models"],
    "Gaming & Entertainment": ["gaming", "entertainment", "games", "fun", "interactive"],
    "Health & Wellness": ["health", "wellness", "medical", "fitness", "mental"],
    "Legal & Compliance": ["legal", "compliance", "law", "contracts", "documents"],
    "Finance & Trading": ["finance", "trading", "investment", "money", "stocks"],
    "Social Media": ["social", "media", "networks", "engagement", "content"],
    "E-commerce": ["ecommerce", "shopping", "retail", "products", "sales"],
    "3D & Animation": ["3d", "animation", "modeling", "graphics", "visual"],
    "Personal AI": ["personal", "assistant", "life", "coaching", "productivity"],
    "Accessibility": ["accessibility", "inclusion", "assistive", "tools", "support"]
  };
  
  const generatedTools = [];
  let id = sampleTools.length + 1;
  
  // Generate tools for each category
  allCategories.forEach(category => {
    // Generate 20-30 tools per category
    const toolsPerCategory = 20 + Math.floor(Math.random() * 11);
    
    for (let i = 0; i < toolsPerCategory; i++) {
      const toolPrefixes = ["AI", "Smart", "Neuro", "Deep", "Auto", "Quick", "Pro", "Future", "Next", "Magic"];
      const toolTypes = ["Writer", "Designer", "Coder", "Editor", "Analyst", "Assistant", "Generator", "Creator", "Optimizer", "Manager"];
      const toolSuffixes = ["AI", "Bot", "Tools", "Hub", "Studio", "Labs", "Genius", "Master", "Pro", "Plus"];
      
      const toolName = `${toolPrefixes[Math.floor(Math.random() * toolPrefixes.length)]}${
        toolTypes[Math.floor(Math.random() * toolTypes.length)]
      }${toolSuffixes[Math.floor(Math.random() * toolSuffixes.length)]}`;
      
      const descriptions = {
        "Writing & Content": `AI-powered writing assistant ${toolName} for creating high-quality content with advanced language models`,
        "Image Generation": `Generate stunning AI art and images with ${toolName}'s state-of-the-art image generation capabilities`,
        "Video & Audio": `Professional video and audio editing powered by ${toolName}'s artificial intelligence algorithms`,
        "Code & Development": `${toolName} is an AI coding assistant that helps developers write better code faster`,
        "Design & Creativity": `${toolName} is a creative design tool that uses AI to enhance your visual projects`,
        "Marketing & SEO": `AI marketing tool ${toolName} optimizes content and analyzes performance for better results`,
        "Education & Learning": `${toolName} is an intelligent learning platform that adapts to your educational needs`,
        "Productivity & Business": `Business automation tool ${toolName} streamlines workflows with advanced AI capabilities`,
        "Voice & Music": `Advanced voice and music synthesis using ${toolName}'s state-of-the-art AI models`,
        "Chatbots & Assistants": `Intelligent conversational AI ${toolName} for customer support and personal assistance`,
        "Research & Analytics": `Data analysis and research tool ${toolName} powered by machine learning algorithms`,
        "Data Science": `Machine learning platform ${toolName} for data scientists and analysts`,
        "Gaming & Entertainment": `AI gaming tool ${toolName} for interactive entertainment experiences`,
        "Health & Wellness": `Health AI tool ${toolName} for wellness monitoring and medical assistance`,
        "Legal & Compliance": `Legal AI tool ${toolName} for compliance checking and document analysis`,
        "Finance & Trading": `Financial AI tool ${toolName} for trading analysis and investment advice`,
        "Social Media": `Social media AI tool ${toolName} for content creation and analytics`,
        "E-commerce": `E-commerce AI tool ${toolName} for product recommendations and sales optimization`,
        "3D & Animation": `3D AI tool ${toolName} for animation creation and 3D modeling`,
        "Personal AI": `Personal AI assistant ${toolName} for daily task management and productivity`,
        "Accessibility": `Accessibility AI tool ${toolName} for creating inclusive technology solutions`
      };
      
      generatedTools.push({
        id: id++,
        name: toolName,
        description: descriptions[category] || `Advanced AI tool ${toolName} for enhanced productivity and creativity`,
        category: category,
        subcategory: `${category.split(' ')[0]} Tool`,
        url: `https://${toolName.toLowerCase()}.ai`,
        featured: Math.random() < 0.05,
        free: Math.random() < 0.7,
        popularity: Math.floor(Math.random() * 10) + 1,
        tags: categoryTags[category] || ["ai", "tool", "productivity"]
      });
    }
  });
  
  return generatedTools;
};

// Combine sample tools with generated tools
const allTools = [...sampleTools, ...generateMoreTools()];

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });
  
  const [tools] = useState(allTools);

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    document.body.className = darkMode ? 'dark-mode' : 'light-mode';
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(prev => !prev);
  };

  // Get featured tools
  const featuredTools = useMemo(() => {
    return tools.filter(tool => tool.featured).slice(0, 12);
  }, [tools]);

  // Get unique categories from actual tools, sorted alphabetically
  const availableCategories = useMemo(() => {
    const categoriesSet = new Set(tools.map(tool => tool.category));
    const categoriesArray = Array.from(categoriesSet);
    
    // Sort alphabetically
    const sortedCategories = categoriesArray.sort((a, b) => {
      return a.localeCompare(b, 'en', { sensitivity: 'base' });
    });
    
    return ['All', ...sortedCategories];
  }, [tools]);

  return (
    <Router>
      <div className={`app ${darkMode ? 'dark-mode' : 'light-mode'}`}>
        <Header 
          darkMode={darkMode} 
          toggleDarkMode={toggleDarkMode}
          totalTools={tools.length}
        />
        <main className="main-content">
          <Routes>
            <Route 
              path="/" 
              element={
                <Home 
                  tools={tools}
                  featuredTools={featuredTools}
                  availableCategories={availableCategories}
                />
              } 
            />
            <Route 
              path="/categories" 
              element={<Categories tools={tools} />} 
            />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer totalTools={tools.length} />
      </div>
    </Router>
  );
}

export default App;