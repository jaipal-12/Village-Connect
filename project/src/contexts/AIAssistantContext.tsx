import React, { createContext, useContext, useState } from 'react';
import { ChatMessage, AIAssistantContextType } from '../types/user';

const AIAssistantContext = createContext<AIAssistantContextType | undefined>(undefined);

export const useAIAssistant = () => {
  const context = useContext(AIAssistantContext);
  if (context === undefined) {
    throw new Error('useAIAssistant must be used within an AIAssistantProvider');
  }
  return context;
};

export const AIAssistantProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      type: 'assistant',
      content: 'Hello! I\'m your VillageConnect AI assistant. I\'m here to help you with education, healthcare, agriculture, travel, and daily living questions. How can I assist you today?',
      timestamp: new Date(),
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);

  // Predefined responses for different categories and common questions
  const responses = {
    education: [
      'For digital literacy, I recommend starting with our smartphone basics course. It covers essential skills like making calls, sending messages, and using basic apps.',
      'Adult education programs are flexible and designed for working people. Classes are held in the evenings and weekends to accommodate your schedule.',
      'Skill development workshops include tailoring, handicrafts, and small business management. These can help you start your own income-generating activities.',
    ],
    healthcare: [
      'Telemedicine services allow you to consult with doctors remotely using your phone or computer. This saves travel time and costs.',
      'Maternal health programs provide prenatal care, delivery assistance, and postnatal support for mothers and babies.',
      'Health insurance schemes can help cover medical expenses. Many government programs offer affordable coverage for rural families.',
    ],
    agriculture: [
      'Modern farming techniques can increase your crop yield by 30-50%. Soil testing is the first step to understand what your land needs.',
      'Organic fertilizers made from farm waste are cost-effective and improve soil health over time.',
      'Water conservation methods like drip irrigation can reduce water usage by 40% while maintaining crop quality.',
      'Agricultural loans are available at low interest rates. You\'ll need land documents and a farming plan to apply.',
    ],
    travel: [
      'Village transport networks connect rural areas to nearby towns and cities. Check the schedule for regular bus services.',
      'Emergency medical transport is available 24/7. Keep the emergency numbers saved in your phone.',
    ],
    living: [
      'Solar power systems can reduce electricity bills and provide reliable power. Government subsidies make them more affordable.',
      'Water purification systems ensure safe drinking water for your family. Regular maintenance is important for effectiveness.',
      'Financial literacy programs teach budgeting, saving, and investment basics to help manage your money better.',
    ],
    general: [
      'You can enroll in multiple services based on your needs. All services are designed to work together to improve your quality of life.',
      'Most services are free or heavily subsidized by government programs. Check the requirements for each service.',
      'Support is available in multiple languages. Contact your local coordinator if you need assistance in your native language.',
      'Mobile apps and SMS services are available for users who prefer phone-based access to information.',
    ]
  };

  const getRandomResponse = (category: string, userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    // Check for specific keywords and provide targeted responses
    if (lowerMessage.includes('video') || lowerMessage.includes('learn')) {
      return 'You can access learning videos after enrolling in education or agriculture services. Videos cover practical topics like smartphone usage, farming techniques, and skill development.';
    }
    
    if (lowerMessage.includes('enroll') || lowerMessage.includes('register')) {
      return 'To enroll in services, go to the Services page, select the service you\'re interested in, and click "Enroll Now". Make sure you meet the requirements listed for each service.';
    }
    
    if (lowerMessage.includes('cost') || lowerMessage.includes('price') || lowerMessage.includes('fee')) {
      return 'Most services on VillageConnect are free or available at very low cost through government subsidies. Check individual service details for specific pricing information.';
    }
    
    if (lowerMessage.includes('phone') || lowerMessage.includes('mobile')) {
      return 'Many services can be accessed through your smartphone. We also provide digital literacy training to help you use your phone more effectively for accessing services.';
    }
    
    if (lowerMessage.includes('doctor') || lowerMessage.includes('health')) {
      return 'Our telemedicine services connect you with qualified doctors remotely. You can also access health insurance information and maternal care programs through our healthcare services.';
    }
    
    if (lowerMessage.includes('farm') || lowerMessage.includes('crop')) {
      return 'Our agriculture services include modern farming techniques, organic fertilizer preparation, water conservation, and pest control methods. We also help with agricultural loans and crop insurance.';
    }
    
    // Default to category-specific responses
    const categoryResponses = responses[category as keyof typeof responses] || responses.general;
    return categoryResponses[Math.floor(Math.random() * categoryResponses.length)];
  };

  const sendMessage = async (message: string, category: string = 'general'): Promise<void> => {
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'user',
      content: message,
      timestamp: new Date(),
      category,
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    // Simulate AI processing time
    setTimeout(() => {
      const assistantResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: getRandomResponse(category, message),
        timestamp: new Date(),
        category,
      };

      setMessages(prev => [...prev, assistantResponse]);
      setIsLoading(false);
    }, 1000 + Math.random() * 2000); // Random delay between 1-3 seconds
  };

  const clearChat = () => {
    setMessages([
      {
        id: '1',
        type: 'assistant',
        content: 'Hello! I\'m your VillageConnect AI assistant. I\'m here to help you with education, healthcare, agriculture, travel, and daily living questions. How can I assist you today?',
        timestamp: new Date(),
      }
    ]);
  };

  const getSuggestions = (category: string): string[] => {
    const suggestions = {
      education: [
        'How do I start learning digital skills?',
        'What adult education programs are available?',
        'How can I learn new skills for income?',
      ],
      healthcare: [
        'How does telemedicine work?',
        'What health insurance options do I have?',
        'Where can I get maternal health support?',
      ],
      agriculture: [
        'How can I improve my crop yield?',
        'What are modern farming techniques?',
        'How do I apply for agricultural loans?',
      ],
      travel: [
        'What transport options are available?',
        'How do I access emergency medical transport?',
      ],
      living: [
        'How can solar power help me save money?',
        'What water purification options are available?',
        'How can I manage my finances better?',
      ],
      general: [
        'How do I enroll in services?',
        'What services are free?',
        'How can I access videos?',
        'What support is available?',
      ]
    };

    return suggestions[category as keyof typeof suggestions] || suggestions.general;
  };

  const value: AIAssistantContextType = {
    messages,
    isLoading,
    sendMessage,
    clearChat,
    getSuggestions,
  };

  return (
    <AIAssistantContext.Provider value={value}>
      {children}
    </AIAssistantContext.Provider>
  );
};