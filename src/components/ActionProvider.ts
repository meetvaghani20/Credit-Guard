interface ChatBotMessage {
  createChatBotMessage: (message: string) => { type: string; payload: string };
  setState: (stateUpdater: (prevState: Record<string, unknown>) => Record<string, unknown>) => void;
  createClientMessage: (message: string) => { type: string; payload: string };
  stateRef: { current: Record<string, unknown> };
  createCustomMessage: (message: string, payload?: unknown) => { type: string; payload: unknown };
}

class ActionProvider {
  createChatBotMessage: (message: string) => { type: string; payload: string };
  setState: (stateUpdater: (prevState: Record<string, unknown>) => Record<string, unknown>) => void;
  createClientMessage: (message: string) => { type: string; payload: string };
  stateRef: { current: Record<string, unknown> };
  createCustomMessage: (message: string, payload?: unknown) => { type: string; payload: unknown };

  constructor(
    createChatBotMessage: (message: string) => { type: string; payload: string },
    setStateFunc: (stateUpdater: (prevState: Record<string, unknown>) => Record<string, unknown>) => void,
    createClientMessage: (message: string) => { type: string; payload: string },
    stateRef: { current: Record<string, unknown> },
    createCustomMessage: (message: string, payload?: unknown) => { type: string; payload: unknown }
  ) {
    this.createChatBotMessage = createChatBotMessage;
    this.setState = setStateFunc;
    this.createClientMessage = createClientMessage;
    this.stateRef = stateRef;
    this.createCustomMessage = createCustomMessage;
  }

  handleHello() {
    const message = this.createChatBotMessage(
      "👋 Hello! Welcome to Loan Insight AI!\n\n" +
      "I'm here to help you with:\n" +
      "• Loan default predictions using AI/ML\n" +
      "• Information about loan types & interest rates\n" +
      "• Navigation through our platform features\n" +
      "• Understanding topic modeling (LDA) and analytics\n\n" +
      "What would you like to know? You can ask about predictions, loan types, interest rates, or how to use our features!"
    );
    this.setState((prev: Record<string, unknown>) => ({
      ...prev,
      messages: [...(prev.messages as unknown[]), message],
    }));
  }

  handleLoanPrediction() {
    const message = this.createChatBotMessage(
      "🔮 Loan Default Prediction:\n\n" +
      "Our platform uses advanced machine learning algorithms to predict loan defaults. Here's how:\n\n" +
      "1️⃣ **Upload Data**: Go to the Upload page and upload CSV files with loan application data\n" +
      "2️⃣ **Predict**: Navigate to the Predict page to analyze individual or batch loan applications\n" +
      "3️⃣ **View Results**: Get instant default risk assessments with probability scores\n\n" +
      "The system analyzes factors like:\n" +
      "• Borrower information & financial history\n" +
      "• Loan terms & amounts\n" +
      "• Credit scores & repayment capacity\n" +
      "• Historical patterns from similar cases\n\n" +
      "Visit /predict to start making predictions!"
    );
    this.setState((prev: Record<string, unknown>) => ({
      ...prev,
      messages: [...(prev.messages as unknown[]), message],
    }));
  }

  handleUpload() {
    const message = this.createChatBotMessage(
      "📤 Uploading Data:\n\n" +
      "To upload loan data for analysis:\n\n" +
      "1️⃣ Navigate to the **Upload** page (/upload)\n" +
      "2️⃣ Select CSV files containing loan application data\n" +
      "3️⃣ Ensure your CSV includes relevant columns like:\n" +
      "   • Borrower details (age, income, employment)\n" +
      "   • Loan information (amount, term, type)\n" +
      "   • Financial history & credit scores\n\n" +
      "After uploading, you can:\n" +
      "• View analytics on the Dashboard\n" +
      "• Make predictions on the Predict page\n" +
      "• Analyze topic patterns\n\n" +
      "Ready to upload? Go to /upload now!"
    );
    this.setState((prev: Record<string, unknown>) => ({
      ...prev,
      messages: [...(prev.messages as unknown[]), message],
    }));
  }

  handleDashboard() {
    const message = this.createChatBotMessage(
      "📊 Dashboard Features:\n\n" +
      "The Dashboard (/dashboard) provides comprehensive analytics:\n\n" +
      "📈 **Visualizations**:\n" +
      "• Interactive charts & graphs\n" +
      "• 3D data visualizations\n" +
      "• Risk distribution analysis\n\n" +
      "📉 **Statistics**:\n" +
      "• Total loans analyzed\n" +
      "• Default risk percentages\n" +
      "• Portfolio overview\n" +
      "• Trend analysis\n\n" +
      "🎯 **Insights**:\n" +
      "• Risk patterns identification\n" +
      "• Topic modeling results\n" +
      "• Performance metrics\n\n" +
      "Visit /dashboard to explore your loan data analytics!"
    );
    this.setState((prev: Record<string, unknown>) => ({
      ...prev,
      messages: [...(prev.messages as unknown[]), message],
    }));
  }

  handleLoanTypes() {
    const message = this.createChatBotMessage(
      "🏦 Available Loan Types:\n\n" +
      "We support analysis for various loan types:\n\n" +
      "1️⃣ **Home Loan** - 7.8% - 9.5% interest\n" +
      "2️⃣ **Personal Loan** - 10% - 24% interest\n" +
      "3️⃣ **Car/Auto Loan** - 8.5% - 12.5% interest\n" +
      "4️⃣ **Education Loan** - 8% - 13.5% interest\n" +
      "5️⃣ **Business Loan** - 10% - 22% interest\n" +
      "6️⃣ **Gold Loan** - 8% - 15% interest\n" +
      "7️⃣ **Credit Card Loan** - 24% - 42% APR\n" +
      "8️⃣ **Loan Against Property** - 8.5% - 13.5% interest\n" +
      "9️⃣ **Two-Wheeler Loan** - 9% - 18% interest\n" +
      "🔟 **Agriculture Loan** - 7% - 13% interest\n\n" +
      "💡 Visit /topics or /Banks pages for detailed information about each loan type and bank-specific rates!"
    );
    this.setState((prev: Record<string, unknown>) => ({
      ...prev,
      messages: [...(prev.messages as unknown[]), message],
    }));
  }

  handleInterestRates() {
    const message = this.createChatBotMessage(
      "💰 Interest Rates Overview:\n\n" +
      "Interest rates vary by loan type and bank:\n\n" +
      "**Lowest Rates:**\n" +
      "• Agriculture Loan: 7% - 13%\n" +
      "• Home Loan: 7.8% - 9.5%\n\n" +
      "**Moderate Rates:**\n" +
      "• Car Loan: 8.5% - 12.5%\n" +
      "• Education Loan: 8% - 13.5%\n" +
      "• Gold Loan: 8% - 15%\n\n" +
      "**Higher Rates:**\n" +
      "• Personal Loan: 10% - 24%\n" +
      "• Business Loan: 10% - 22%\n" +
      "• Credit Card: 24% - 42% APR\n\n" +
      "📌 **Note**: Rates vary based on:\n" +
      "• Credit score & eligibility\n" +
      "• Loan amount & tenure\n" +
      "• Bank policies\n\n" +
      "Check /Banks page for bank-specific rates!"
    );
    this.setState((prev: Record<string, unknown>) => ({
      ...prev,
      messages: [...(prev.messages as unknown[]), message],
    }));
  }

  handleBanks() {
    const message = this.createChatBotMessage(
      "🏛️ Supported Banks:\n\n" +
      "We provide information for major Indian banks:\n\n" +
      "• HDFC Bank\n" +
      "• ICICI Bank\n" +
      "• State Bank of India (SBI)\n" +
      "• Kotak Mahindra Bank\n" +
      "• Axis Bank\n" +
      "• Bank of Baroda\n" +
      "• Punjab National Bank (PNB)\n" +
      "• Union Bank of India\n" +
      "• IndusInd Bank\n" +
      "• Indian Overseas Bank\n\n" +
      "📊 Each bank offers different interest rates for various loan types.\n\n" +
      "Visit /Banks page to:\n" +
      "• Compare rates across banks\n" +
      "• Filter by loan type\n" +
      "• View detailed rate tables\n\n" +
      "Go to /Banks to explore bank-specific loan options!"
    );
    this.setState((prev: Record<string, unknown>) => ({
      ...prev,
      messages: [...(prev.messages as unknown[]), message],
    }));
  }

  handleFeatures() {
    const message = this.createChatBotMessage(
      "✨ Key Features of Loan Insight AI:\n\n" +
      "🤖 **Advanced Topic Modeling (LDA)**:\n" +
      "Discover hidden patterns in loan applications and identify risk factors using Latent Dirichlet Allocation.\n\n" +
      "⚡ **Real-time Predictions**:\n" +
      "Get instant default risk assessments for new loan applications with AI-powered analysis.\n\n" +
      "📊 **Comprehensive Analytics**:\n" +
      "Visualize trends, patterns, and insights through interactive dashboards and 3D charts.\n\n" +
      "🔒 **Secure & Compliant**:\n" +
      "Bank-grade security ensuring your sensitive financial data remains protected.\n\n" +
      "🎯 **What You Can Do**:\n" +
      "• Upload loan data (CSV files)\n" +
      "• Predict default risks\n" +
      "• View analytics dashboard\n" +
      "• Analyze topic patterns\n" +
      "• Compare loan types & rates\n\n" +
      "Explore our platform to see these features in action!"
    );
    this.setState((prev: Record<string, unknown>) => ({
      ...prev,
      messages: [...(prev.messages as unknown[]), message],
    }));
  }

  handleTopicModeling() {
    const message = this.createChatBotMessage(
      "🔬 Topic Modeling (LDA):\n\n" +
      "**What is LDA?**\n" +
      "Latent Dirichlet Allocation (LDA) is a machine learning technique that discovers hidden patterns and themes in loan applications.\n\n" +
      "**How We Use It**:\n" +
      "• Identifies common risk factors\n" +
      "• Discovers borrower characteristics\n" +
      "• Finds loan attributes associated with defaults\n" +
      "• Reveals underlying patterns in data\n\n" +
      "**Benefits**:\n" +
      "✅ Understand WHY loans might default\n" +
      "✅ Identify risk patterns beyond simple scores\n" +
      "✅ Make data-driven lending decisions\n" +
      "✅ Discover hidden correlations\n\n" +
      "View topic modeling results on the Dashboard and Topics page!"
    );
    this.setState((prev: Record<string, unknown>) => ({
      ...prev,
      messages: [...(prev.messages as unknown[]), message],
    }));
  }

  handleSecurity() {
    const message = this.createChatBotMessage(
      "🔒 Security & Privacy:\n\n" +
      "**Data Protection**:\n" +
      "✅ Bank-grade encryption (in transit & at rest)\n" +
      "✅ Strict access controls\n" +
      "✅ Compliance with financial regulations\n" +
      "✅ Secure data storage\n\n" +
      "**Privacy**:\n" +
      "✅ Your data is never shared with third parties\n" +
      "✅ Strict confidentiality policies\n" +
      "✅ Regular security audits\n\n" +
      "**Best Practices**:\n" +
      "• All data is encrypted\n" +
      "• Access is logged and monitored\n" +
      "• Regular backups & disaster recovery\n\n" +
      "Your financial data security is our top priority! 🛡️"
    );
    this.setState((prev: Record<string, unknown>) => ({
      ...prev,
      messages: [...(prev.messages as unknown[]), message],
    }));
  }

  handleFAQ() {
    const message = this.createChatBotMessage(
      "❓ Frequently Asked Questions:\n\n" +
      "**Common Questions**:\n\n" +
      "Q: What is Loan Insight AI?\n" +
      "A: An AI platform using ML and LDA topic modeling to predict loan defaults and analyze risk patterns.\n\n" +
      "Q: How accurate are predictions?\n" +
      "A: Accuracy depends on data quality. Our models are continuously improved and validated.\n\n" +
      "Q: What file formats are supported?\n" +
      "A: CSV files with loan application data.\n\n" +
      "Q: Is my data secure?\n" +
      "A: Yes! Bank-grade encryption and strict privacy policies protect your data.\n\n" +
      "📚 **More Questions?**\n" +
      "Visit /faq for comprehensive answers to all your questions!\n\n" +
      "Or ask me about:\n" +
      "• Loan types & rates\n" +
      "• How to predict defaults\n" +
      "• Uploading data\n" +
      "• Dashboard features"
    );
    this.setState((prev: Record<string, unknown>) => ({
      ...prev,
      messages: [...(prev.messages as unknown[]), message],
    }));
  }

  handleOptions(option: string) {
    switch (option) {
      case "loan types":
        this.handleLoanTypes();
        break;
      case "predict":
        this.handleLoanPrediction();
        break;
      case "upload":
        this.handleUpload();
        break;
      case "dashboard":
        this.handleDashboard();
        break;
      default:
        this.handleDefault();
    }
  }

  handleDefault() {
    const message = this.createChatBotMessage(
      "🤔 I'm not entirely sure about that. Let me help you better!\n\n" +
      "I can assist with:\n\n" +
      "📋 **Loan Information**:\n" +
      "• Types of loans & interest rates\n" +
      "• Bank comparisons\n\n" +
      "🔮 **Predictions**:\n" +
      "• How to predict loan defaults\n" +
      "• Using the Predict feature\n\n" +
      "📤 **Data Management**:\n" +
      "• Uploading CSV files\n" +
      "• Data requirements\n\n" +
      "📊 **Features**:\n" +
      "• Dashboard analytics\n" +
      "• Topic modeling (LDA)\n" +
      "• Platform navigation\n\n" +
      "💡 Try asking:\n" +
      "• \"What loan types do you support?\"\n" +
      "• \"How do I predict defaults?\"\n" +
      "• \"Tell me about interest rates\"\n" +
      "• \"What features do you offer?\"\n\n" +
      "Or visit /faq for more detailed help!"
    );
    this.setState((prev: Record<string, unknown>) => ({
      ...prev,
      messages: [...(prev.messages as unknown[]), message],
    }));
  }
}

export default ActionProvider;