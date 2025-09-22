import React, { useState, useEffect, useRef } from 'react';
import { Bot, User, Send } from 'lucide-react';

const NexiChat = () => {
  const [chatMessages, setChatMessages] = useState([
    { type: 'bot', message: "Hi! I'm Nexi, your AI assistant. Ask me anything about Faith Onwuemeri - her skills, projects, experience, or how to get in touch!" }
  ]);
  const [userInput, setUserInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  const nexiResponses = {
    ggreeting: [
                "Hello! I'm here to tell you all about Faith Onwuemeri, an amazing full-stack developer. What would you like to know?",
                "Hi there! Ready to learn about one of the most talented developers I know? Ask away!",
                "Hey! I'm Nexi, and I'm excited to share insights about Faith's incredible work with you!"
            ],
            skills: [
                "Faith is a full-stack powerhouse! She's expert in React/Next.js (95%), React Native (90%), Node.js (88%), Python (85%), and TypeScript (92%). She also excels in cloud technologies like AWS, databases like MongoDB and PostgreSQL, and has strong skills in WordPress, PHP, and modern frameworks like Ionic and Angular.",
                "Her technical arsenal is impressive - she masters both frontend and backend development. From creating beautiful user interfaces with React and modern CSS frameworks like Tailwind, to building robust APIs with Node.js and Python. She's also skilled in mobile development with React Native and Flutter.",
                "Faith stays current with the latest technologies. She's proficient in version control (Git/GitHub/GitLab at 99%!), database management (MySQL at 96%), and mobile frameworks. She combines technical expertise with great UI/UX design sense."
            ],
            experience: [
                "Faith currently works as a Senior Full-Stack Developer at ValueGate Consulting since June 2025, where she leads a team of 15 developers. Previously, she was a Mobile & Web App Developer at Bincom Dev Center (Dec 2023 - Nov 2024) and has been freelancing since July 2021.",
                "She has extensive experience across multiple industries. At ValueGate, she built scalable e-commerce platforms and implemented microservices architecture that improved performance by 40%. At Bincom, she developed cross-platform apps that increased user engagement by 25%.",
                "Faith has been coding professionally for over 3 years, with 30+ completed projects and 10+ happy clients. She's worked on everything from simple websites to complex SaaS applications, always delivering quality results."
            ],
            projects: [
                "Faith's portfolio includes impressive projects like Refurnish NG (React Native e-commerce with payment integration), HussleWise (business management with data visualization), TwinRally (SaaS for twins), Fast Queues (digital queue system), and a Citizen Reporting App for community safety.",
                "She's built diverse applications: Ladiva Logistics (WordPress/PHP website), blockchain wallets, IoT dashboards, and mobile apps using various tech stacks. Each project showcases her versatility and ability to choose the right technology for the problem.",
                "Her projects demonstrate expertise in payment integration (Stripe), real-time features (Firebase/WebSocket), cloud deployment (AWS), and modern frameworks. She's particularly skilled at creating user-friendly interfaces and scalable backend systems."
            ],
            contact: [
                "You can reach Faith at faithonwuemeri2008@gmail.com or call +234 (814) 019-0985. She's also active on LinkedIn and GitHub. She typically responds within 24 hours and is available for projects worldwide.",
                "Faith is open to freelance projects, full-time opportunities, and consulting work. Check out her GitHub at github.com/2Faithy or connect on LinkedIn. She loves discussing new projects and collaboration opportunities!",
                "The best way to get in touch is through email or the contact form on this portfolio. Faith is always excited to hear about new challenges and opportunities to create amazing digital solutions."
            ],
            portfolio: [
                "Faith's GitHub showcases 30+ projects ranging from web applications to mobile apps. Her featured projects include e-commerce platforms, business management tools, logistics websites, and community safety apps. Each project demonstrates different aspects of her full-stack expertise.",
                "Her portfolio spans multiple domains - fintech (TwinRally), logistics (Ladiva), queue management (Fast Queues), and civic tech (Citizen Reporting App). She's particularly proud of projects that solve real-world problems and improve people's lives.",
                "What makes Faith's portfolio special is the diversity and quality. From React Native apps with payment integration to WordPress sites, IoT dashboards to mobile-first PWAs, she adapts her approach to meet each project's unique requirements."
            ],
            background: [
                "Faith is a passionate developer who combines technical expertise with creative problem-solving. She believes in writing clean, maintainable code and creating user experiences that truly matter to people.",
                "Beyond coding, Faith contributes to open-source projects and shares knowledge with the developer community. She stays updated with the latest technologies and best practices, always looking for ways to improve her craft.",
                "Faith's approach is collaborative and client-focused. She doesn't just build what's requested - she understands business needs and suggests solutions that add real value. Her goal is creating digital experiences that users love and businesses depend on."
            ],
            technologies: [
                "Faith works with a comprehensive tech stack: Frontend (React, Next.js, Vue.js, Angular, HTML5, CSS3, Tailwind), Backend (Node.js, Python, PHP), Mobile (React Native, Flutter, Ionic), Databases (MongoDB, PostgreSQL, MySQL), Cloud (AWS, Firebase), and DevOps (Git, Docker).",
                "She's particularly strong in modern JavaScript/TypeScript development, with expertise in both traditional and JAMstack architectures. Her database skills cover both SQL and NoSQL solutions, and she's experienced with various deployment strategies.",
                "Faith chooses technologies based on project needs rather than personal preferences. She's equally comfortable building a WordPress site for a small business or architecting a microservices solution for an enterprise client."
            ],
            default: [
                "That's a great question! Faith is passionate about creating innovative solutions that make a real difference. She combines technical excellence with creative problem-solving. What specific aspect would you like to know more about?",
                "I'd love to help you learn more! Faith is known for her attention to detail and ability to deliver projects ahead of schedule. Would you like to know about her skills, projects, experience, or how to get in touch?",
                "Interesting question! Faith brings both technical expertise and business understanding to every project. She's worked across many industries and loves tackling new challenges. What would you like to explore about her work?"
            ]
  };

  const getRandomResponse = (category) => {
    const responses = nexiResponses[category] || nexiResponses.default;
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const handleNexiChat = async (message) => {
    const newUserMessage = { type: 'user', message };
    setChatMessages(prev => [...prev, newUserMessage]);
    setIsTyping(true);

    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));

    let responseCategory = 'default';
    const lowerMessage = message.toLowerCase();

    if (lowerMessage.includes('skill') || lowerMessage.includes('technology') || lowerMessage.includes('tech')) {
      responseCategory = 'skills';
    } else if (lowerMessage.includes('experience') || lowerMessage.includes('work') || lowerMessage.includes('background')) {
      responseCategory = 'experience';
    } else if (lowerMessage.includes('project') || lowerMessage.includes('portfolio') || lowerMessage.includes('built')) {
      responseCategory = 'projects';
    } else if (lowerMessage.includes('contact') || lowerMessage.includes('hire') || lowerMessage.includes('reach')) {
      responseCategory = 'contact';
    } else if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
      responseCategory = 'greeting';
    }

    const response = getRandomResponse(responseCategory);
    const botMessage = { type: 'bot', message: response };
    
    setIsTyping(false);
    setChatMessages(prev => [...prev, botMessage]);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const sendMessage = () => {
    if (userInput.trim()) {
      handleNexiChat(userInput);
      setUserInput('');
    }
  };

  return (
    <div className="nexi-chat floating">
      <div className="chat-header">
        <Bot size={24} />
        <h3>Ask Nexi About Me</h3>
      </div>
      <div className="chat-messages">
        {chatMessages.map((msg, index) => (
          <div key={index} className={`message ${msg.type}`}>
            {msg.type === 'bot' && <Bot size={20} />}
            <div className="message-content">{msg.message}</div>
            {msg.type === 'user' && <User size={20} />}
          </div>
        ))}
        {isTyping && (
          <div className="message bot">
            <Bot size={20} />
            <div className="typing">Nexi is typing...</div>
          </div>
        )}
        <div ref={chatEndRef}></div>
      </div>
      <div className="chat-input">
        <input
          type="text"
          placeholder="Ask me anything about this developer..."
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
        />
        <button onClick={sendMessage}>
          <Send size={20} />
        </button>
      </div>
    </div>
  );
};

export default NexiChat;