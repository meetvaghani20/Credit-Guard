interface ActionProvider {
  handleHello: () => void;
  handleLoanPrediction: () => void;
  handleUpload: () => void;
  handleDashboard: () => void;
  handleLoanTypes: () => void;
  handleInterestRates: () => void;
  handleBanks: () => void;
  handleFeatures: () => void;
  handleFAQ: () => void;
  handleTopicModeling: () => void;
  handleSecurity: () => void;
  handleOptions: (option: string) => void;
  handleDefault: () => void;
}

class MessageParser {
  actionProvider: ActionProvider;
  state: Record<string, unknown>;

  constructor(actionProvider: ActionProvider, state: Record<string, unknown>) {
    this.actionProvider = actionProvider;
    this.state = state;
  }

  parse(message: string) {
    const lowerCaseMessage = message.toLowerCase().trim();

    // Greetings
    if (
      lowerCaseMessage.match(/^(hi|hello|hey|greetings|good morning|good afternoon|good evening)/) ||
      lowerCaseMessage.includes("hello") ||
      lowerCaseMessage.includes("hi there")
    ) {
      this.actionProvider.handleHello();
    }
    // Loan prediction queries
    else if (
      lowerCaseMessage.includes("predict") ||
      lowerCaseMessage.includes("prediction") ||
      lowerCaseMessage.includes("default") ||
      lowerCaseMessage.includes("risk") ||
      lowerCaseMessage.includes("analyze") ||
      lowerCaseMessage.includes("assessment")
    ) {
      this.actionProvider.handleLoanPrediction();
    }
    // Upload queries
    else if (
      lowerCaseMessage.includes("upload") ||
      lowerCaseMessage.includes("data") ||
      lowerCaseMessage.includes("file") ||
      lowerCaseMessage.includes("csv") ||
      lowerCaseMessage.includes("import")
    ) {
      this.actionProvider.handleUpload();
    }
    // Dashboard queries
    else if (
      lowerCaseMessage.includes("dashboard") ||
      lowerCaseMessage.includes("analytics") ||
          lowerCaseMessage.includes("statistics") ||
          lowerCaseMessage.includes("visualization") ||
          lowerCaseMessage.includes("chart")
    ) {
      this.actionProvider.handleDashboard();
    }
    // Loan types queries
    else if (
      lowerCaseMessage.includes("loan type") ||
      lowerCaseMessage.includes("types of loan") ||
      lowerCaseMessage.includes("what loans") ||
      lowerCaseMessage.includes("available loans") ||
      lowerCaseMessage.includes("home loan") ||
      lowerCaseMessage.includes("personal loan") ||
      lowerCaseMessage.includes("car loan") ||
      lowerCaseMessage.includes("education loan") ||
      lowerCaseMessage.includes("business loan") ||
      lowerCaseMessage.includes("gold loan")
    ) {
      this.actionProvider.handleLoanTypes();
    }
    // Interest rates queries
    else if (
      lowerCaseMessage.includes("interest rate") ||
      lowerCaseMessage.includes("rate") ||
      lowerCaseMessage.includes("percentage") ||
      lowerCaseMessage.includes("apr") ||
      lowerCaseMessage.includes("emi") ||
      lowerCaseMessage.includes("cost")
    ) {
      this.actionProvider.handleInterestRates();
    }
    // Banks queries
    else if (
      lowerCaseMessage.includes("bank") ||
      lowerCaseMessage.includes("hdfc") ||
      lowerCaseMessage.includes("icici") ||
      lowerCaseMessage.includes("sbi") ||
      lowerCaseMessage.includes("axis") ||
      lowerCaseMessage.includes("kotak")
    ) {
      this.actionProvider.handleBanks();
    }
    // Features queries
    else if (
      lowerCaseMessage.includes("feature") ||
      lowerCaseMessage.includes("what can") ||
      lowerCaseMessage.includes("capabilities") ||
      lowerCaseMessage.includes("what does") ||
      lowerCaseMessage.includes("how does it work")
    ) {
      this.actionProvider.handleFeatures();
    }
    // Topic modeling queries
    else if (
      lowerCaseMessage.includes("topic modeling") ||
      lowerCaseMessage.includes("lda") ||
      lowerCaseMessage.includes("topic") ||
      lowerCaseMessage.includes("pattern")
    ) {
      this.actionProvider.handleTopicModeling();
    }
    // Security queries
    else if (
      lowerCaseMessage.includes("security") ||
      lowerCaseMessage.includes("privacy") ||
      lowerCaseMessage.includes("safe") ||
      lowerCaseMessage.includes("secure") ||
      lowerCaseMessage.includes("data protection")
    ) {
      this.actionProvider.handleSecurity();
    }
    // FAQ queries
    else if (
      lowerCaseMessage.includes("faq") ||
      lowerCaseMessage.includes("question") ||
      lowerCaseMessage.includes("help") ||
      lowerCaseMessage.includes("support") ||
      lowerCaseMessage.includes("how")
    ) {
      this.actionProvider.handleFAQ();
    }
    // Default fallback
    else {
      this.actionProvider.handleDefault();
    }
  }
}

export default MessageParser;