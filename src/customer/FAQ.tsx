import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { HelpCircle, Search, MessageSquare, ThumbsUp, ThumbsDown } from "lucide-react";
import { useState, useMemo, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { useToast } from "@/hooks/use-toast";

interface FAQItem {
  id: number;
  question: string;
  answer: string;
  category: string;
  helpful_count: number;
  not_helpful_count: number;
}

interface UserQuestion {
  id: number;
  question: string;
  answer: string | null;
  status: string;
  asked_by: string;
  created_at: string;
}

export default function FAQ() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [userQuestion, setUserQuestion] = useState("");
  const [faqs, setFaqs] = useState<FAQItem[]>([]);
  const [userQuestions, setUserQuestions] = useState<UserQuestion[]>([]);
  const { toast } = useToast();

  const categories = ["all", "general", "technical", "accuracy", "usage", "security"];

  useEffect(() => {
    fetchFaqs();
    fetchUserQuestions();
  }, []);

  const fetchFaqs = async () => {
    const { data, error } = await supabase.from('faqs').select('*').order('id');
    if (data) setFaqs(data);
    if (error) console.error("Error fetching FAQs:", error);
  };

  const fetchUserQuestions = async () => {
    // Fetch answered questions or just recent ones
    const { data, error } = await supabase
      .from('user_questions')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(10);

    if (data) setUserQuestions(data);
    if (error) console.error("Error fetching user questions:", error);
  };

  const filteredFAQs = useMemo(() => {
    return faqs.filter(faq => {
      const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === "all" || faq.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory, faqs]);

  const submitUserQuestion = async () => {
    if (!userQuestion.trim()) return;

    try {
      const { error } = await supabase.from('user_questions').insert({
        question: userQuestion,
        asked_by: "Anonymous User", // Could be real user if logged in
        status: "pending"
      });

      if (error) throw error;

      toast({
        title: "Question Submitted",
        description: "Thank you for your question! We'll get back to you soon.",
      });
      setUserQuestion("");
      fetchUserQuestions(); // Refresh list
    } catch (error) {
      console.error("Error submitting question:", error);
      toast({
        title: "Error",
        description: "Failed to submit question. Please try again.",
        variant: "destructive"
      });
    }
  };

  const handleHelpfulVote = async (faqId: number, isHelpful: boolean) => {
    try {
      // Optimistic update
      setFaqs(prev => prev.map(f => {
        if (f.id === faqId) {
          return {
            ...f,
            helpful_count: isHelpful ? f.helpful_count + 1 : f.helpful_count,
            not_helpful_count: !isHelpful ? f.not_helpful_count + 1 : f.not_helpful_count
          };
        }
        return f;
      }));

      // RPC would be better for atomic increments, but we'll use simple update for now
      // This is a simplified approach; in production, use an RPC function like 'increment_helpful'
      const faq = faqs.find(f => f.id === faqId);
      if (!faq) return;

      const updateData = isHelpful
        ? { helpful_count: faq.helpful_count + 1 }
        : { not_helpful_count: faq.not_helpful_count + 1 };

      await supabase.from('faqs').update(updateData).eq('id', faqId);

    } catch (error) {
      console.error("Error voting:", error);
    }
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
                              {faq.helpful_count}
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleHelpfulVote(faq.id, false)}
                              className="h-8 px-2"
                            >
                              <ThumbsDown className="w-4 h-4 mr-1" />
                              {faq.not_helpful_count}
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
                {userQuestions.length === 0 ? (
                  <p className="text-muted-foreground text-sm">No questions yet. Be the first to ask!</p>
                ) : (
                  userQuestions.map((userQ) => (
                    <div key={userQ.id} className="border rounded-lg p-4">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-semibold text-foreground">{userQ.question}</h4>
                        <Badge variant={userQ.status === "answered" ? "default" : "secondary"}>
                          {userQ.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        Asked by {userQ.asked_by} on {new Date(userQ.created_at).toLocaleDateString()}
                      </p>
                      {userQ.answer ? (
                        <p className="text-sm bg-muted/50 p-3 rounded">{userQ.answer}</p>
                      ) : (
                        <p className="text-sm text-muted-foreground italic">Waiting for answer...</p>
                      )}
                    </div>
                  ))
                )}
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




