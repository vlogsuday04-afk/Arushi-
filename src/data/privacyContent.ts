export type Language = 'hi' | 'en';

export interface PolicyFeature {
  title: string;
  description: string;
}

export interface PolicySection {
  id: string;
  number: string;
  title: string;
  shortLabel: string;
  paragraphs: string[];
  bullets?: string[];
  features?: PolicyFeature[];
  footerNote?: string;
}

export interface PermissionSummaryRow {
  permission: string;
  purpose: string;
  control: string;
}

export interface PolicyDocument {
  brandWordmark: string;
  navLinks: {
    intro: string;
    features: string;
    permissions: string;
    contact: string;
  };
  printLabel: string;
  copyLinkLabel: string;
  copiedLabel: string;
  copyEmailLabel: string;
  emailCopiedLabel: string;
  searchPlaceholder: string;
  clearSearchLabel: string;
  noResultsTitle: string;
  noResultsBody: string;
  tocHeading: string;
  summaryHeading: string;
  docLabel: string;
  pageTitle: string;
  appSubtitle: string;
  metaUpdatedLabel: string;
  metaUpdatedValue: string;
  metaDeveloperLabel: string;
  metaDeveloperValue: string;
  metaPlatformLabel: string;
  metaPlatformValue: string;
  permissionSummaryTitle: string;
  permissionHeaders: {
    permission: string;
    purpose: string;
    control: string;
  };
  permissionRows: PermissionSummaryRow[];
  externalNoticeLabel: string;
  externalApps: string[];
  sections: PolicySection[];
  contact: {
    appNameLabel: string;
    appNameValue: string;
    developerLabel: string;
    developerValue: string;
    emailLabel: string;
    emailValue: string;
    phoneLabel: string;
    phoneValue: string;
    whatsappLabel: string;
    whatsappButtonLabel: string;
    whatsappUrl: string;
    supportNote: string;
  };
  closing: {
    heading: string;
    body: string;
    tagline: string;
    copyright: string;
  };
  backToTopLabel: string;
  resultsCountLabel: (count: number) => string;
}

export const WHATSAPP_SUPPORT_URL = 'https://chat.whatsapp.com/FXaxl5Bw0FS7KOUVfAQIdz';
export const DEVELOPER_EMAIL = 'ashishpatelvnd@gmail.com';

export const POLICY_CONTENT: Record<Language, PolicyDocument> = {
  hi: {
    brandWordmark: 'आरुसी',
    navLinks: {
      intro: 'परिचय',
      features: 'सुविधाएँ',
      permissions: 'अनुमतियाँ',
      contact: 'संपर्क',
    },
    printLabel: 'प्रिंट करें',
    copyLinkLabel: 'लिंक कॉपी करें',
    copiedLabel: 'लिंक कॉपी हो गया',
    copyEmailLabel: 'ईमेल कॉपी करें',
    emailCopiedLabel: 'कॉपी हो गया',
    searchPlaceholder: 'नीति में खोजें (जैसे: माइक्रोफोन, WhatsApp, कॉल)...',
    clearSearchLabel: 'खोज साफ़ करें',
    noResultsTitle: 'कोई अनुभाग नहीं मिला',
    noResultsBody: 'कृपया किसी अन्य शब्द से खोजें या खोज फ़िल्टर साफ़ करें।',
    tocHeading: 'अनुक्रमणिका',
    summaryHeading: 'संक्षिप्त विवरण',
    docLabel: 'आधिकारिक गोपनीयता नीति',
    pageTitle: 'गोपनीयता नीति',
    appSubtitle: 'आरुसी (AARUSHI) – Smart Voice Assistant Application',
    metaUpdatedLabel: 'अंतिम अपडेट',
    metaUpdatedValue: '12 दिसंबर 2026',
    metaDeveloperLabel: 'डेवलपर',
    metaDeveloperValue: 'आशिष पटेल (Ashish Patel)',
    metaPlatformLabel: 'प्लेटफ़ॉर्म',
    metaPlatformValue: 'Android एप्लीकेशन',
    permissionSummaryTitle: 'प्रमुख अनुमतियों का सारांश',
    permissionHeaders: {
      permission: 'अनुमति',
      purpose: 'उपयोग का उद्देश्य',
      control: 'आपका नियंत्रण',
    },
    permissionRows: [
      {
        permission: 'माइक्रोफोन (Microphone)',
        purpose: 'वॉइस कमांड सुनना, समझना और संबंधित कार्य करना।',
        control: 'डिवाइस सेटिंग से कभी भी बंद कर सकते हैं।',
      },
      {
        permission: 'बैकग्राउंड सेवा (Background Service)',
        purpose: 'अनुमति मिलने पर बैकग्राउंड में वॉइस असिस्टेंट सुविधाएँ उपलब्ध कराना।',
        control: 'ऐप या सिस्टम सेटिंग से बंद की जा सकती है।',
      },
      {
        permission: 'कॉल एवं मैसेज (Call & SMS)',
        purpose: 'उपयोगकर्ता के निर्देश पर फोन कॉल करना और मैसेज भेजने में सहायता।',
        control: 'निर्देश व सिस्टम अनुमति आवश्यक; कभी भी बदली जा सकती है।',
      },
    ],
    externalNoticeLabel: 'बाहरी समर्थित एप्लीकेशन',
    externalApps: ['WhatsApp', 'Instagram', 'Facebook', 'YouTube'],
    sections: [
      {
        id: 'section-1',
        number: '01',
        title: 'परिचय (Introduction)',
        shortLabel: 'परिचय',
        paragraphs: [
          'आरुसी (Aarushi) एक स्मार्ट वॉइस असिस्टेंट एप्लीकेशन है, जिसे उपयोगकर्ताओं की सुविधा के लिए बनाया गया है। इस एप्लीकेशन का उद्देश्य आवाज के माध्यम से मोबाइल फोन के विभिन्न कार्यों को आसान और तेज बनाना है।',
          'आरुसी ऐप उपयोगकर्ता के वॉइस कमांड के अनुसार मोबाइल में उपलब्ध और अनुमत सुविधाओं को नियंत्रित करने में सहायता करता है।',
        ],
      },
      {
        id: 'section-2',
        number: '02',
        title: 'आरुसी ऐप की मुख्य सुविधाएँ (Main Features)',
        shortLabel: 'मुख्य सुविधाएँ',
        paragraphs: ['आरुसी ऐप में निम्नलिखित सुविधाएँ उपलब्ध हो सकती हैं:'],
        features: [
          {
            title: 'Voice Command',
            description: 'बोलकर मोबाइल को कमांड देना।',
          },
          {
            title: 'Application Control',
            description: 'बोलने पर YouTube, Instagram, Facebook और अन्य ऐप खोलना।',
          },
          {
            title: 'Music Control',
            description: 'आवाज से गाना चलाना और बैकग्राउंड म्यूजिक का उपयोग करना।',
          },
          {
            title: 'Call Control',
            description: 'बोलकर किसी संपर्क को फोन कॉल करना।',
          },
          {
            title: 'Message Service',
            description: 'SMS और समर्थित मैसेजिंग ऐप के माध्यम से मैसेज भेजने में सहायता।',
          },
          {
            title: 'WhatsApp Support',
            description: 'WhatsApp खोलना और समर्थित कमांड के माध्यम से मैसेज करने में सहायता।',
          },
          {
            title: 'Torch Control',
            description: 'बोलकर मोबाइल की टॉर्च चालू और बंद करना।',
          },
          {
            title: 'Background Service',
            description: 'अनुमति मिलने पर बैकग्राउंड में वॉइस असिस्टेंट सेवा चलाना।',
          },
          {
            title: 'Help & Support',
            description: 'किसी समस्या के लिए Help Me सेक्शन से सहायता मांगना।',
          },
        ],
        footerNote:
          'इनमें से कुछ सुविधाएँ मोबाइल डिवाइस, Android सिस्टम और उपयोगकर्ता द्वारा दी गई अनुमतियों पर निर्भर करती हैं।',
      },
      {
        id: 'section-3',
        number: '03',
        title: 'माइक्रोफोन की अनुमति (Microphone Permission)',
        shortLabel: 'माइक्रोफोन अनुमति',
        paragraphs: [
          'आरुसी ऐप वॉइस कमांड सुनने और समझने के लिए माइक्रोफोन की अनुमति मांग सकता है।',
          'माइक्रोफोन का उपयोग उपयोगकर्ता के निर्देशों को समझने और संबंधित कार्य करने के लिए किया जाता है।',
        ],
      },
      {
        id: 'section-4',
        number: '04',
        title: 'बैकग्राउंड में काम करना (Background Activity)',
        shortLabel: 'बैकग्राउंड सेवा',
        paragraphs: [
          'आरुसी ऐप उपयोगकर्ता की अनुमति और डिवाइस की सेटिंग के अनुसार बैकग्राउंड में काम कर सकता है।',
          'इसका उद्देश्य वॉइस असिस्टेंट की सुविधाओं को उपलब्ध कराना है। बैकग्राउंड सेवा के दौरान बैटरी और सिस्टम संसाधनों का उपयोग हो सकता है।',
        ],
      },
      {
        id: 'section-5',
        number: '05',
        title: 'कॉल और मैसेज की अनुमति (Call & Message Permission)',
        shortLabel: 'कॉल और मैसेज',
        paragraphs: [
          'कॉल और मैसेज से संबंधित सुविधाओं के लिए आवश्यक Android अनुमतियाँ मांगी जा सकती हैं।',
          'कॉल करने या मैसेज भेजने से पहले उपयोगकर्ता के निर्देश और आवश्यक सिस्टम अनुमति का उपयोग किया जाएगा।',
          'उपयोगकर्ता अपने मोबाइल की सेटिंग में जाकर इन अनुमतियों को कभी भी बदल सकता है।',
        ],
      },
      {
        id: 'section-6',
        number: '06',
        title: 'WhatsApp, Instagram, Facebook और YouTube',
        shortLabel: 'बाहरी एप्लीकेशन',
        paragraphs: [
          'आरुसी ऐप उपयोगकर्ता के निर्देश पर समर्थित बाहरी एप्लीकेशन खोलने में सहायता करता है।',
          'इनमें WhatsApp, Instagram, Facebook और YouTube शामिल हो सकते हैं।',
          'ये सभी बाहरी एप्लीकेशन अपनी अलग-अलग Privacy Policy और Terms & Conditions के अनुसार काम करते हैं। आरुसी ऐप इन कंपनियों का आधिकारिक एप्लीकेशन नहीं है।',
        ],
      },
      {
        id: 'section-7',
        number: '07',
        title: 'व्यक्तिगत जानकारी की सुरक्षा (Data Security)',
        shortLabel: 'जानकारी की सुरक्षा',
        paragraphs: [
          'हम उपयोगकर्ताओं की गोपनीयता का सम्मान करते हैं।',
          'ऐप में उपयोग होने वाली जानकारी को केवल संबंधित सुविधाओं के संचालन के लिए उपयोग किया जाना चाहिए। यदि कोई जानकारी स्टोर या किसी सर्वर पर भेजी जाती है, तो उसका उपयोग और सुरक्षा संबंधित तरीके से किया जाएगा।',
          'हम बिना अनुमति किसी की निजी जानकारी सार्वजनिक करने का समर्थन नहीं करते।',
        ],
      },
      {
        id: 'section-8',
        number: '08',
        title: 'Help Me और सहायता सेवा (Help & Support)',
        shortLabel: 'सहायता सेवा',
        paragraphs: [
          'यदि उपयोगकर्ता को आरुसी ऐप चलाने में कोई परेशानी होती है, तो वह ऐप के Help Me सेक्शन में जाकर अपनी समस्या लिख सकता है।',
          'उपयोगकर्ता यहाँ से:',
        ],
        bullets: [
          'ऐप से संबंधित सवाल पूछ सकता है।',
          'तकनीकी समस्या की जानकारी दे सकता है।',
          'WhatsApp सहायता विकल्प का उपयोग कर सकता है।',
          'ऐप के उपयोग से संबंधित सहायता मांग सकता है।',
        ],
      },
      {
        id: 'section-9',
        number: '09',
        title: 'उपयोगकर्ता के अधिकार (User Rights)',
        shortLabel: 'उपयोगकर्ता के अधिकार',
        paragraphs: ['उपयोगकर्ता को निम्नलिखित अधिकार प्राप्त हैं:'],
        bullets: [
          'ऐप की अनुमतियों को नियंत्रित करना।',
          'माइक्रोफोन की अनुमति बंद करना।',
          'बैकग्राउंड सेवा बंद करना।',
          'आवश्यकतानुसार ऐप का उपयोग बंद करना।',
          'अपनी गोपनीयता से संबंधित सवाल पूछना।',
        ],
      },
      {
        id: 'section-10',
        number: '10',
        title: "बच्चों की गोपनीयता (Children's Privacy)",
        shortLabel: 'बच्चों की गोपनीयता',
        paragraphs: [
          'आरुसी ऐप उपयोगकर्ताओं की गोपनीयता का सम्मान करता है। बच्चों की व्यक्तिगत जानकारी का संग्रह या उपयोग लागू कानूनों और आवश्यक अभिभावकीय सहमति के अनुसार होना चाहिए।',
        ],
      },
      {
        id: 'section-11',
        number: '11',
        title: 'Privacy Policy में बदलाव (Policy Updates)',
        shortLabel: 'नीति में बदलाव',
        paragraphs: [
          'आरुसी ऐप की सुविधाओं और सुरक्षा में बदलाव होने पर इस Privacy Policy को अपडेट किया जा सकता है।',
          'अपडेट की गई पॉलिसी ऐप के Settings सेक्शन में उपलब्ध कराई जाएगी।',
        ],
      },
      {
        id: 'section-12',
        number: '12',
        title: 'संपर्क करें (Contact Us)',
        shortLabel: 'संपर्क करें',
        paragraphs: [
          'आरुसी ऐप से संबंधित किसी भी समस्या, सुझाव या गोपनीयता से जुड़े सवाल के लिए ऐप डेवलपर से संपर्क कर सकते हैं।',
        ],
      },
    ],
    contact: {
      appNameLabel: 'Application Name',
      appNameValue: 'आरुसी (Aarushi)',
      developerLabel: 'Application Developer',
      developerValue: 'आशिष पटेल (Ashish Patel)',
      emailLabel: 'Email Address',
      emailValue: DEVELOPER_EMAIL,
      phoneLabel: 'Contact Number',
      phoneValue: 'ऐप डेवलपर द्वारा उपलब्ध कराया जाने वाला संपर्क नंबर।',
      whatsappLabel: 'WhatsApp सहायता समूह',
      whatsappButtonLabel: 'WhatsApp सहायता खोलें',
      whatsappUrl: WHATSAPP_SUPPORT_URL,
      supportNote: 'सहायता, सुझाव या गोपनीयता से जुड़े प्रश्नों के लिए ईमेल या WhatsApp समूह का उपयोग करें।',
    },
    closing: {
      heading: 'धन्यवाद!',
      body: 'आरुसी (Aarushi) का उपयोग करने के लिए धन्यवाद। हमारा उद्देश्य आपकी आवाज के माध्यम से मोबाइल का उपयोग आसान, सुविधाजनक और बेहतर बनाना है।',
      tagline: 'आरुसी – आपकी आवाज, आपका स्मार्ट असिस्टेंट।',
      copyright: '© 2026 आरुसी (Aarushi) · डेवलपर: आशिष पटेल (Ashish Patel)',
    },
    backToTopLabel: 'शीर्ष पर जाएँ',
    resultsCountLabel: (count: number) => `${count} अनुभाग मिले`,
  },
  en: {
    brandWordmark: 'Aarushi',
    navLinks: {
      intro: 'Introduction',
      features: 'Features',
      permissions: 'Permissions',
      contact: 'Contact',
    },
    printLabel: 'Print',
    copyLinkLabel: 'Copy Link',
    copiedLabel: 'Link Copied',
    copyEmailLabel: 'Copy Email',
    emailCopiedLabel: 'Copied',
    searchPlaceholder: 'Search policy (e.g. microphone, WhatsApp, call)...',
    clearSearchLabel: 'Clear search',
    noResultsTitle: 'No matching sections found',
    noResultsBody: 'Try searching with a different keyword or clear the search filter.',
    tocHeading: 'Table of Contents',
    summaryHeading: 'At a Glance',
    docLabel: 'Official Privacy Policy',
    pageTitle: 'Privacy Policy',
    appSubtitle: 'Aarushi (आरुसी) – Smart Voice Assistant Application',
    metaUpdatedLabel: 'Last Updated',
    metaUpdatedValue: '12 December 2026',
    metaDeveloperLabel: 'Developer',
    metaDeveloperValue: 'Ashish Patel (आशिष पटेल)',
    metaPlatformLabel: 'Platform',
    metaPlatformValue: 'Android Application',
    permissionSummaryTitle: 'Key Permissions Summary',
    permissionHeaders: {
      permission: 'Permission',
      purpose: 'Purpose of Use',
      control: 'Your Control',
    },
    permissionRows: [
      {
        permission: 'Microphone',
        purpose: 'To listen to, understand, and act on your voice commands.',
        control: 'Can be revoked anytime from device settings.',
      },
      {
        permission: 'Background Service',
        purpose: 'To keep voice assistant features available in the background when permitted.',
        control: 'Can be turned off in app or system settings.',
      },
      {
        permission: 'Call & Message (SMS)',
        purpose: 'To assist with placing phone calls and sending messages on your command.',
        control: 'Requires user direction and system permission; changeable anytime.',
      },
    ],
    externalNoticeLabel: 'Supported External Applications',
    externalApps: ['WhatsApp', 'Instagram', 'Facebook', 'YouTube'],
    sections: [
      {
        id: 'section-1',
        number: '01',
        title: 'Introduction',
        shortLabel: 'Introduction',
        paragraphs: [
          'Aarushi (आरुसी) is a smart voice assistant application created for user convenience. The purpose of this application is to make everyday mobile phone tasks faster and easier through voice commands.',
          'The Aarushi app assists in controlling available and permitted features on your mobile device according to your voice instructions.',
        ],
      },
      {
        id: 'section-2',
        number: '02',
        title: 'Main Features',
        shortLabel: 'Main Features',
        paragraphs: ['The Aarushi app may offer the following features:'],
        features: [
          {
            title: 'Voice Command',
            description: 'Give commands to your mobile phone by speaking.',
          },
          {
            title: 'Application Control',
            description: 'Open YouTube, Instagram, Facebook, and other apps using voice.',
          },
          {
            title: 'Music Control',
            description: 'Play songs by voice and use background music playback.',
          },
          {
            title: 'Call Control',
            description: 'Place phone calls to contacts using voice commands.',
          },
          {
            title: 'Message Service',
            description: 'Assistance sending messages via SMS and supported messaging apps.',
          },
          {
            title: 'WhatsApp Support',
            description: 'Open WhatsApp and assist with messaging through supported commands.',
          },
          {
            title: 'Torch Control',
            description: 'Turn your mobile flashlight on and off by voice.',
          },
          {
            title: 'Background Service',
            description: 'Run voice assistant services in the background when permitted.',
          },
          {
            title: 'Help & Support',
            description: 'Request help for any issue through the Help Me section.',
          },
        ],
        footerNote:
          'Some of these features depend on your mobile device, Android system version, and the permissions granted by the user.',
      },
      {
        id: 'section-3',
        number: '03',
        title: 'Microphone Permission',
        shortLabel: 'Microphone',
        paragraphs: [
          'The Aarushi app may request microphone permission to listen to and understand voice commands.',
          'The microphone is used solely to recognize your spoken instructions and perform the requested actions.',
        ],
      },
      {
        id: 'section-4',
        number: '04',
        title: 'Background Activity',
        shortLabel: 'Background Service',
        paragraphs: [
          'The Aarushi app may operate in the background depending on user permission and device settings.',
          'This is intended to keep voice assistant capabilities available. Battery and system resources may be consumed during background service operation.',
        ],
      },
      {
        id: 'section-5',
        number: '05',
        title: 'Call & Message Permission',
        shortLabel: 'Call & Message',
        paragraphs: [
          'Necessary Android permissions may be requested for calling and messaging features.',
          'Before placing a call or sending a message, your explicit direction and required system permission are used.',
          'Users can modify or revoke these permissions at any time from their mobile device settings.',
        ],
      },
      {
        id: 'section-6',
        number: '06',
        title: 'WhatsApp, Instagram, Facebook & YouTube',
        shortLabel: 'External Apps',
        paragraphs: [
          'The Aarushi app helps open supported external applications upon user instruction.',
          'These may include WhatsApp, Instagram, Facebook, and YouTube.',
          'Each of these external applications operates under its own separate Privacy Policy and Terms & Conditions. Aarushi is not an official application of those companies.',
        ],
      },
      {
        id: 'section-7',
        number: '07',
        title: 'Data Security',
        shortLabel: 'Data Security',
        paragraphs: [
          'We respect the privacy of our users.',
          'Information used within the app should be used strictly to operate the relevant features. If any information is stored or transmitted to a server, it will be handled and protected appropriately.',
          'We do not support making anyone’s personal information public without permission.',
        ],
      },
      {
        id: 'section-8',
        number: '08',
        title: 'Help Me & Support',
        shortLabel: 'Help & Support',
        paragraphs: [
          'If a user encounters any issue while using the Aarushi app, they can describe the problem in the Help Me section of the app.',
          'From here, users can:',
        ],
        bullets: [
          'Ask questions related to the app.',
          'Report technical issues.',
          'Use the WhatsApp support option.',
          'Request assistance with using the app.',
        ],
      },
      {
        id: 'section-9',
        number: '09',
        title: 'User Rights',
        shortLabel: 'User Rights',
        paragraphs: ['Users have the following rights:'],
        bullets: [
          'Control app permissions.',
          'Turn off microphone permission.',
          'Stop the background service.',
          'Stop using the app whenever desired.',
          'Ask questions regarding their privacy.',
        ],
      },
      {
        id: 'section-10',
        number: '10',
        title: "Children's Privacy",
        shortLabel: "Children's Privacy",
        paragraphs: [
          'The Aarushi app respects user privacy. Any collection or use of children’s personal information must comply with applicable laws and required parental consent.',
        ],
      },
      {
        id: 'section-11',
        number: '11',
        title: 'Policy Updates',
        shortLabel: 'Policy Updates',
        paragraphs: [
          'This Privacy Policy may be updated as features and security measures of the Aarushi app evolve.',
          'The updated policy will be made available in the Settings section of the app.',
        ],
      },
      {
        id: 'section-12',
        number: '12',
        title: 'Contact Us',
        shortLabel: 'Contact Us',
        paragraphs: [
          'For any issue, suggestion, or privacy-related question regarding the Aarushi app, you may contact the app developer.',
        ],
      },
    ],
    contact: {
      appNameLabel: 'Application Name',
      appNameValue: 'Aarushi (आरुसी)',
      developerLabel: 'Application Developer',
      developerValue: 'Ashish Patel (आशिष पटेल)',
      emailLabel: 'Email Address',
      emailValue: DEVELOPER_EMAIL,
      phoneLabel: 'Contact Number',
      phoneValue: 'Contact number provided by the app developer.',
      whatsappLabel: 'WhatsApp Support Group',
      whatsappButtonLabel: 'Open WhatsApp Support',
      whatsappUrl: WHATSAPP_SUPPORT_URL,
      supportNote: 'Use the email address or WhatsApp community link for assistance, suggestions, or privacy inquiries.',
    },
    closing: {
      heading: 'Thank You!',
      body: 'Thank you for using Aarushi (आरुसी). Our mission is to make using your mobile phone easier, more convenient, and better through the power of your voice.',
      tagline: 'Aarushi – Your Voice, Your Smart Assistant.',
      copyright: '© 2026 Aarushi (आरुसी) · Developer: Ashish Patel (आशिष पटेल)',
    },
    backToTopLabel: 'Back to top',
    resultsCountLabel: (count: number) => `${count} ${count === 1 ? 'section' : 'sections'} found`,
  },
};
