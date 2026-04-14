import Layout from "@/admin/components1/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/admin/components1/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/admin/components1/ui/accordion";
import { Input } from "@/admin/components1/ui/input";
import { Button } from "@/admin/components1/ui/button";
import { Badge } from "@/admin/components1/ui/badge";
import { HelpCircle, Search, MessageSquare, ThumbsUp, ThumbsDown } from "lucide-react";
import { useState, useMemo } from "react";

const faqData = [
  {
    id: 1,
    question: "What is Loan Matrix?",
    answer:
      "Loan Matrix is an advanced platform that uses machine learning and topic modeling (LDA) to analyze loan applications and predict default risks. It helps financial institutions make data-driven lending decisions by identifying patterns, risk factors, and potential defaults in loan portfolios.",
    category: "general",
    helpful: 45,
    notHelpful: 2
  },
  {
    id: 2,
    question: "How does the loan default prediction work?",
    answer:
      "Our platform uses advanced machine learning algorithms trained on historical loan data. When you upload loan application data, the system analyzes various factors including borrower information, loan terms, financial history, and other relevant features to calculate a default risk probability. The predictions are based on patterns learned from similar historical cases.",
    category: "technical",
    helpful: 38,
    notHelpful: 1
  },
  {
    id: 3,
    question: "What is Topic Modeling and how is it used?",
    answer:
      "Topic Modeling, specifically Latent Dirichlet Allocation (LDA), is used to discover hidden patterns and themes in loan applications. It helps identify common risk factors, borrower characteristics, and loan attributes that are associated with defaults. This allows you to understand not just whether a loan might default, but also why it might default based on underlying patterns in the data.",
    category: "technical",
    helpful: 29,
    notHelpful: 3
  },
  {
    id: 4,
    question: "How accurate are the predictions?",
    answer:
      "Prediction accuracy depends on several factors including the quality and completeness of your input data, the size of your training dataset, and the specific characteristics of your loan portfolio. Our models are continuously improved and validated. You can view model performance metrics in the Dashboard to understand the accuracy for your specific use case.",
    category: "accuracy",
    helpful: 52,
    notHelpful: 4
  },
  {
    id: 5,
    question: "How do I interpret the prediction results?",
    answer:
      "Each loan application receives a default risk score or probability. Higher scores indicate a greater likelihood of default. The Dashboard provides visualizations and detailed analytics to help you understand the predictions. You can also view topic modeling results to see which factors contribute most to the risk assessment for each loan.",
    category: "usage",
    helpful: 41,
    notHelpful: 2
  },
  {
    id: 6,
    question: "Is my data secure and private?",
    answer:
      "Yes, security and privacy are our top priorities. We use bank-grade encryption to protect your data both in transit and at rest. All data is stored securely and access is strictly controlled. We comply with financial data protection regulations and never share your data with third parties without your explicit consent.",
    category: "security",
    helpful: 67,
    notHelpful: 1
  },
  {
    id: 7,
    question: "Can I use this for different types of loans?",
    answer:
      "Yes, the platform is designed to work with various types of loans including personal loans, auto loans, mortgages, and business loans. However, the accuracy may vary depending on how well your loan type matches the training data. For best results, ensure your uploaded data includes relevant features for your specific loan type.",
    category: "usage",
    helpful: 33,
    notHelpful: 5
  },
  {
    id: 8,
    question: "What is the difference between Dashboard and Predict pages?",
    answer:
      "The Dashboard provides an overview of your entire loan portfolio with analytics, trends, and visualizations. It shows aggregate statistics, risk distributions, and historical patterns. The Predict page is used for making predictions on new individual loan applications or batches of loans that you want to analyze for default risk.",
    category: "usage",
    helpful: 28,
    notHelpful: 6
  }
];

const userQuestions = [
  {
    id: 1,
    question: "How do I export my prediction results?",
    askedBy: "Anonymous User",
    askedDate: "2024-12-10",
    status: "answered",
    answer: "You can export your prediction results from the Dashboard by clicking the 'Export' button. Available formats include CSV, Excel, and PDF."
  },
  {
    id: 2,
    question: "Can I integrate Loan Matrix with my existing CRM system?",
    askedBy: "Anonymous User",
    askedDate: "2024-12-09",
    status: "pending",
    answer: null
  }
];

export default function FAQ() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [userQuestion, setUserQuestion] = useState("");

  const categories = ["all", "general", "technical", "accuracy", "usage", "security"];

  const filteredFAQs = useMemo(() => {
    return faqData.filter(faq => {
      const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === "all" || faq.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  const submitUserQuestion = () => {
    if (userQuestion.trim()) {
      // In a real app, this would send to backend
      alert("Thank you for your question! We'll get back to you soon.");
      setUserQuestion("");
    }
  };

  const handleHelpfulVote = (faqId: number, isHelpful: boolean) => {
    // In a real app, this would update the database
    console.log(`FAQ ${faqId} marked as ${isHelpful ? 'helpful' : 'not helpful'}`);
  };
  return (
    <Layout>
      <div className="min-h-screen bg-background py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Section */}
          <div className="text-center mb-12">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-primary/10 rounded-2xl">
                <HelpCircle className="w-12 h-12 text-primary" />
              </div>
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl mb-4">
              Frequently Asked Questions
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Find answers to common questions about Loan Matrix, predictions,
              data uploads, and more. Search by keywords or browse by category.
            </p>
          </div>

          {/* Search and Filter */}
          <div className="mb-8 space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search FAQs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Badge
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  className="cursor-pointer capitalize"
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </Badge>
              ))}
            </div>
          </div>

          {/* FAQ Accordion */}
          <Card className="border-border shadow-lg mb-8">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-2">
                <HelpCircle className="w-5 h-5" />
                Frequently Asked Questions
                <Badge variant="secondary">{filteredFAQs.length} results</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {filteredFAQs.map((faq) => (
                  <AccordionItem key={faq.id} value={`item-${faq.id}`}>
                    <AccordionTrigger className="text-left font-semibold text-foreground hover:no-underline">
                      <div className="flex items-center justify-between w-full mr-4">
                        <span>{faq.question}</span>
                        <Badge variant="outline" className="ml-2 capitalize">
                          {faq.category}
                        </Badge>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed">
                      <div className="space-y-4">
                        <p>{faq.answer}</p>
                        <div className="flex items-center justify-between pt-4 border-t">
                          <span className="text-sm text-muted-foreground">
                            Was this helpful?
                          </span>
                          <div className="flex items-center gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleHelpfulVote(faq.id, true)}
                              className="h-8 px-2"
                            >
                              <ThumbsUp className="w-4 h-4 mr-1" />
                              {faq.helpful}
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleHelpfulVote(faq.id, false)}
                              className="h-8 px-2"
                            >
                              <ThumbsDown className="w-4 h-4 mr-1" />
                              {faq.notHelpful}
                            </Button>
                          </div>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>

          {/* User Questions Section */}
          <Card className="border-border shadow-lg mb-8">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-2">
                <MessageSquare className="w-5 h-5" />
                Community Questions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {userQuestions.map((userQ) => (
                  <div key={userQ.id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold text-foreground">{userQ.question}</h4>
                      <Badge variant={userQ.status === "answered" ? "default" : "secondary"}>
                        {userQ.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      Asked by {userQ.askedBy} on {userQ.askedDate}
                    </p>
                    {userQ.answer && (
                      <p className="text-sm bg-muted/50 p-3 rounded">{userQ.answer}</p>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Ask a Question */}
          <Card className="border-border shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl">Ask a Question</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-muted-foreground">
                  Can't find what you're looking for? Submit your question and our team will get back to you.
                </p>
                <div className="flex gap-2">
                  <Input
                    placeholder="Type your question here..."
                    value={userQuestion}
                    onChange={(e) => setUserQuestion(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && submitUserQuestion()}
                  />
                  <Button onClick={submitUserQuestion} disabled={!userQuestion.trim()}>
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Ask
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Additional Help Section */}
          <div className="mt-12 text-center">
            <Card className="bg-muted/50 border-border">
              <CardContent className="p-8">
                <h2 className="text-2xl font-semibold text-foreground mb-4">
                  Still need help?
                </h2>
                <p className="text-muted-foreground mb-6">
                  If you can't find the answer you're looking for, please visit the
                  Settings page for additional support options or contact our support team.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}




