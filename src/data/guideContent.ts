import type { Language } from './privacyContent';

export interface GuideTool {
  id: string;
  name: string;
  role: string;
  accountLabel: string;
  url: string;
  domain: string;
}

export interface TestingStep {
  id: string;
  text: string;
  prompt?: string;
}

export interface TroubleshootingRow {
  issue: string;
  solution: string;
}

export interface SecurityItem {
  id: string;
  text: string;
}

export interface AppGuideContent {
  docLabel: string;
  pageTitle: string;
  subtitle: string;
  previewNumber: string;
  previewHeading: string;
  previewCaption: string;
  previewExpandLabel: string;
  previewCloseLabel: string;
  previewAlt: string;
  toolsHeading: string;
  toolsNumber: string;
  toolHeaders: {
    tool: string;
    role: string;
    action: string;
  };
  accountsHeading: string;
  accountsNumber: string;
  accountsIntro: string;
  checklistProgressLabel: (done: number, total: number) => string;
  markCompleteLabel: string;
  completedLabel: string;
  resetChecklistLabel: string;
  freePlanNote: string;
  testingNumber: string;
  testingHeading: string;
  testingIntro: string;
  testingProgressLabel: (done: number, total: number) => string;
  testingNote: string;
  copyPromptLabel: string;
  promptCopiedLabel: string;
  testingSteps: TestingStep[];
  troubleshootingNumber: string;
  troubleshootingHeading: string;
  troubleshootingHeaders: {
    issue: string;
    solution: string;
  };
  troubleshootingRows: TroubleshootingRow[];
  securityNumber: string;
  securityHeading: string;
  securityProgressLabel: (done: number, total: number) => string;
  securityItems: SecurityItem[];
  adviceNumber: string;
  adviceHeading: string;
  adviceBody: string;
  adviceListIntro: string;
  adviceFeatures: string[];
  tools: GuideTool[];
}

export const GUIDE_DESIGN_IMAGE = '/assets/aistudio/1798347354183_48a0e86c.jpg';

export const GUIDE_CONTENT: Record<Language, AppGuideContent> = {
  hi: {
    docLabel: 'आरुसी (Aarushi) · ऐप निर्माण गाइड',
    pageTitle: 'ऐप बनाने के लिए जरूरी टूल व अकाउंट',
    subtitle: 'आरुसी जैसे AI वॉइस असिस्टेंट ऐप के डिजाइन, AI ब्रेन, वॉइस और पूरे निर्माण के लिए आवश्यक सेवाएँ।',
    previewNumber: '01',
    previewHeading: 'इंटरफ़ेस डिज़ाइन प्रीव्यू',
    previewCaption:
      'चित्र 1 — JARVIS / आरुसी स्मार्ट वॉइस असिस्टेंट स्क्रीन डिज़ाइन संदर्भ (डार्क नेवी HUD, केंद्रीय आर्क रिएक्टर, ट्रांसक्रिप्ट और इनपुट बार)।',
    previewExpandLabel: 'बड़ा करके देखें',
    previewCloseLabel: 'बंद करें',
    previewAlt: 'JARVIS स्मार्ट वॉइस असिस्टेंट HUD इंटरफ़ेस डिज़ाइन प्रीव्यू',
    toolsHeading: 'ऐप बनाने के लिए जरूरी टूल',
    toolsNumber: '02',
    toolHeaders: {
      tool: 'टूल',
      role: 'काम',
      action: 'वेबसाइट',
    },
    accountsHeading: 'अकाउंट बनाना',
    accountsNumber: '03',
    accountsIntro: 'इन वेबसाइटों पर अकाउंट बनाना होगा:',
    checklistProgressLabel: (done: number, total: number) =>
      `${done} / ${total} अकाउंट तैयार`,
    markCompleteLabel: 'पूरा चिह्नित करें',
    completedLabel: 'तैयार',
    resetChecklistLabel: 'रीसेट करें',
    freePlanNote:
      'गाइड के अनुसार कुछ सेवाओं में फ्री प्लान हैं, लेकिन उनकी सीमाएँ और क्रेडिट अलग-अलग हो सकते हैं।',
    testingNumber: '10',
    testingHeading: 'ऐप की टेस्टिंग',
    testingIntro: 'ऐप तैयार होने के बाद ये टेस्ट करें:',
    testingProgressLabel: (done: number, total: number) =>
      `${done} / ${total} टेस्ट पूरे`,
    testingNote: 'अगर Memory सही काम करती है, तो ऐप पसंदीदा रंग याद रखेगा।',
    copyPromptLabel: 'कॉपी करें',
    promptCopiedLabel: 'कॉपी हो गया',
    testingSteps: [
      {
        id: 'test-hello',
        text: 'बोलें: Hello Jarvis, who are you?',
        prompt: 'Hello Jarvis, who are you?',
      },
      {
        id: 'test-text-reply',
        text: 'देखें कि टेक्स्ट जवाब आता है या नहीं।',
      },
      {
        id: 'test-mic-press',
        text: 'माइक्रोफोन दबाकर सवाल पूछें।',
      },
      {
        id: 'test-mic-permission',
        text: 'माइक्रोफोन की अनुमति दें।',
      },
      {
        id: 'test-remember-color',
        text: 'बोलें: Remember that my favourite colour is blue.',
        prompt: 'Remember that my favourite colour is blue.',
      },
      {
        id: 'test-recall-color',
        text: 'बाद में पूछें: What is my favourite colour?',
        prompt: 'What is my favourite colour?',
      },
    ],
    troubleshootingNumber: '12',
    troubleshootingHeading: 'सामान्य समस्याएँ और समाधान',
    troubleshootingHeaders: {
      issue: 'समस्या',
      solution: 'समाधान',
    },
    troubleshootingRows: [
      {
        issue: 'Mic काम नहीं करता',
        solution: 'Browser में Mic Permission दें',
      },
      {
        issue: 'API Key दिखाई देती है',
        solution: 'उसे Server पर रखें और Key बदलें',
      },
      {
        issue: 'स्क्रीन अलग दिखती है',
        solution: 'डिजाइन इमेज फिर से Attach करें',
      },
    ],
    securityNumber: '13',
    securityHeading: 'सुरक्षा और खर्च की चेकलिस्ट',
    securityProgressLabel: (done: number, total: number) =>
      `${done} / ${total} बिंदु जाँचे गए`,
    securityItems: [
      { id: 'sec-safe', text: 'API Keys सुरक्षित जगह रखें।' },
      { id: 'sec-no-share', text: 'किसी सार्वजनिक चैट में Key शेयर न करें।' },
      {
        id: 'sec-free-limits',
        text: 'Groq, ElevenLabs और Manus के फ्री प्लान की सीमाएँ जाँचें।',
      },
      { id: 'sec-credits', text: 'लंबा Build शुरू करने से पहले Credits देखें।' },
      {
        id: 'sec-rotate',
        text: 'Key लीक हो जाए तो पुरानी Key हटाकर नई बनाएँ।',
      },
      {
        id: 'sec-trusted-link',
        text: 'ऐप का लिंक केवल भरोसेमंद लोगों के साथ शेयर करें।',
      },
    ],
    adviceNumber: '14',
    adviceHeading: 'अब आपके ऐप के लिए मेरी सलाह',
    adviceBody:
      'आप पहले से अपना आरुशी (AARUSHI) Voice Assistant बना चुके हैं। इस गाइड के आधार पर आप आरुशी को JARVIS जैसा नया रूप दे सकते हैं।',
    adviceListIntro: 'मेरी सलाह है कि आप अपने नए ऐप में ये सुविधाएँ रखें:',
    adviceFeatures: [
      'JARVIS जैसा नीला Glowing Interface।',
      'हिंदी और अंग्रेजी में बातचीत।',
      'पुरुष और महिला AI Voice।',
      'बोलकर सवाल-जवाब।',
      'Memory System।',
      'Daily Reminder।',
      'AI Brain के लिए Groq।',
      'Voice के लिए ElevenLabs।',
      'सुरक्षित API सिस्टम।',
      'Android मोबाइल पर चलने वाला ऐप।',
    ],
    tools: [
      {
        id: 'chatgpt',
        name: 'ChatGPT',
        role: 'ऐप का डिजाइन और Master Prompt',
        accountLabel: 'Open ChatGPT',
        url: 'https://chatgpt.com',
        domain: 'chatgpt.com',
      },
      {
        id: 'groq',
        name: 'Groq',
        role: 'AI Brain यानी जवाब देना',
        accountLabel: 'Open Groq',
        url: 'https://console.groq.com',
        domain: 'console.groq.com',
      },
      {
        id: 'elevenlabs',
        name: 'ElevenLabs',
        role: 'AI Voice बनाना',
        accountLabel: 'Open ElevenLabs',
        url: 'https://elevenlabs.io',
        domain: 'elevenlabs.io',
      },
      {
        id: 'manus',
        name: 'Manus AI',
        role: 'पूरा ऐप तैयार करना',
        accountLabel: 'Open Manus AI',
        url: 'https://manus.im',
        domain: 'manus.im',
      },
    ],
  },
  en: {
    docLabel: 'Aarushi (आरुसी) · App Build Guide',
    pageTitle: 'Required Tools & Account Setup',
    subtitle: 'Essential services for designing, powering, voicing, and building a smart AI voice assistant app.',
    previewNumber: '01',
    previewHeading: 'Interface Design Preview',
    previewCaption:
      'Fig. 1 — JARVIS / Aarushi smart voice assistant screen reference (dark navy HUD, central arc reactor, transcript panel, and input bar).',
    previewExpandLabel: 'View full size',
    previewCloseLabel: 'Close',
    previewAlt: 'JARVIS smart voice assistant HUD interface design preview',
    toolsHeading: 'Required Tools for Building the App',
    toolsNumber: '02',
    toolHeaders: {
      tool: 'Tool',
      role: 'Purpose',
      action: 'Website',
    },
    accountsHeading: 'Create Accounts',
    accountsNumber: '03',
    accountsIntro: 'You will need to create accounts on these websites:',
    checklistProgressLabel: (done: number, total: number) =>
      `${done} / ${total} accounts ready`,
    markCompleteLabel: 'Mark ready',
    completedLabel: 'Ready',
    resetChecklistLabel: 'Reset',
    freePlanNote:
      'According to the guide, some services offer free plans, though their usage limits and credits may vary.',
    testingNumber: '10',
    testingHeading: 'App Testing',
    testingIntro: 'After the app is ready, run these checks:',
    testingProgressLabel: (done: number, total: number) =>
      `${done} / ${total} checks done`,
    testingNote: 'If Memory works properly, the app will remember your favourite colour.',
    copyPromptLabel: 'Copy',
    promptCopiedLabel: 'Copied',
    testingSteps: [
      {
        id: 'test-hello',
        text: 'Say: Hello Jarvis, who are you?',
        prompt: 'Hello Jarvis, who are you?',
      },
      {
        id: 'test-text-reply',
        text: 'Check whether a text reply appears.',
      },
      {
        id: 'test-mic-press',
        text: 'Press the microphone button and ask a question.',
      },
      {
        id: 'test-mic-permission',
        text: 'Grant microphone permission when prompted.',
      },
      {
        id: 'test-remember-color',
        text: 'Say: Remember that my favourite colour is blue.',
        prompt: 'Remember that my favourite colour is blue.',
      },
      {
        id: 'test-recall-color',
        text: 'Later ask: What is my favourite colour?',
        prompt: 'What is my favourite colour?',
      },
    ],
    troubleshootingNumber: '12',
    troubleshootingHeading: 'Troubleshooting',
    troubleshootingHeaders: {
      issue: 'Issue',
      solution: 'Fix',
    },
    troubleshootingRows: [
      {
        issue: 'Mic is not working',
        solution: 'Grant Mic Permission in your browser',
      },
      {
        issue: 'API Key is visible',
        solution: 'Move it to the server and rotate the key',
      },
      {
        issue: 'Screen looks different',
        solution: 'Re-attach the design image to your prompt',
      },
    ],
    securityNumber: '13',
    securityHeading: 'Security & Cost Checklist',
    securityProgressLabel: (done: number, total: number) =>
      `${done} / ${total} items checked`,
    securityItems: [
      { id: 'sec-safe', text: 'Keep API keys in a secure location.' },
      { id: 'sec-no-share', text: 'Never share keys in any public chat.' },
      {
        id: 'sec-free-limits',
        text: 'Check the free plan limits for Groq, ElevenLabs, and Manus.',
      },
      { id: 'sec-credits', text: 'Check available credits before starting a long build.' },
      {
        id: 'sec-rotate',
        text: 'If a key leaks, delete the old key and create a new one.',
      },
      {
        id: 'sec-trusted-link',
        text: 'Share the app link only with trusted people.',
      },
    ],
    adviceNumber: '14',
    adviceHeading: 'Recommendation for Your App',
    adviceBody:
      'You have already built your Aarushi (आरुसी) Voice Assistant. Using this guide, you can give Aarushi a fresh JARVIS-style redesign.',
    adviceListIntro: 'Recommended features to include in your new app:',
    adviceFeatures: [
      'JARVIS-style glowing blue interface.',
      'Conversations in Hindi and English.',
      'Male and female AI voice options.',
      'Spoken voice Q&A.',
      'Memory system.',
      'Daily reminders.',
      'Groq as the AI brain.',
      'ElevenLabs for natural voice output.',
      'Secure server-side API architecture.',
      'Runs smoothly on Android mobile devices.',
    ],
    tools: [
      {
        id: 'chatgpt',
        name: 'ChatGPT',
        role: 'App design and Master Prompt',
        accountLabel: 'Open ChatGPT',
        url: 'https://chatgpt.com',
        domain: 'chatgpt.com',
      },
      {
        id: 'groq',
        name: 'Groq',
        role: 'AI Brain (generating responses)',
        accountLabel: 'Open Groq',
        url: 'https://console.groq.com',
        domain: 'console.groq.com',
      },
      {
        id: 'elevenlabs',
        name: 'ElevenLabs',
        role: 'Creating AI Voice',
        accountLabel: 'Open ElevenLabs',
        url: 'https://elevenlabs.io',
        domain: 'elevenlabs.io',
      },
      {
        id: 'manus',
        name: 'Manus AI',
        role: 'Building the complete app',
        accountLabel: 'Open Manus AI',
        url: 'https://manus.im',
        domain: 'manus.im',
      },
    ],
  },
};
