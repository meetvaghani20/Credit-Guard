import { createChatBotMessage } from 'react-chatbot-kit';

const config = {
  botName: "Loan Insight AI",
  initialMessages: [
    createChatBotMessage(
      "👋 Hello! I'm your Loan Insight AI assistant. I'm here to help you with:\n\n" +
      "• Loan default predictions & analysis\n" +
      "• Information about loan types & interest rates\n" +
      "• Navigation help for our platform\n" +
      "• Understanding our features\n\n" +
      "💡 Try asking:\n" +
      "• \"What loan types do you support?\"\n" +
      "• \"How do I predict defaults?\"\n" +
      "• \"Tell me about interest rates\"\n" +
      "• \"What features do you offer?\"\n\n" +
      "What would you like to know?",
      {}
    ),
  ],
  customStyles: {
    botMessageBox: {
      backgroundColor: 'hsl(var(--primary))',
      color: 'hsl(var(--primary-foreground))',
    },
    chatButton: {
      backgroundColor: 'hsl(var(--primary))',
    },
  },
};

export default config;