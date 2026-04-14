import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Star, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface FeedbackProps {
  onClose?: () => void;
}

export default function Feedback({ onClose }: FeedbackProps) {
  const [rating, setRating] = useState<string>("");
  const [review, setReview] = useState("");
  const [suggestion, setSuggestion] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    toast({
      title: "Thank you for your feedback!",
      description: "Your feedback has been submitted successfully.",
    });

    // Reset form
    setRating("");
    setReview("");
    setSuggestion("");
    setIsSubmitting(false);
    onClose?.();
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Star className="w-5 h-5 text-primary" />
          Share Your Feedback
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-3">
            <Label htmlFor="rating" className="text-base font-medium">
              How would you rate your experience?
            </Label>
            <RadioGroup value={rating} onValueChange={setRating} className="flex gap-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <div key={star} className="flex items-center space-x-2">
                  <RadioGroupItem value={star.toString()} id={`rating-${star}`} />
                  <Label htmlFor={`rating-${star}`} className="flex items-center gap-1 cursor-pointer">
                    <Star className={`w-4 h-4 ${star <= parseInt(rating) ? 'fill-primary text-primary' : 'text-muted-foreground'}`} />
                    <span className="sr-only">{star} star{star > 1 ? 's' : ''}</span>
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          <div className="space-y-2">
            <Label htmlFor="review" className="text-base font-medium">
              Tell us about your experience
            </Label>
            <Textarea
              id="review"
              placeholder="What did you like or dislike about our platform?"
              value={review}
              onChange={(e) => setReview(e.target.value)}
              className="min-h-[100px]"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="suggestion" className="text-base font-medium">
              Any suggestions for improvement?
            </Label>
            <Textarea
              id="suggestion"
              placeholder="How can we make our platform better for you?"
              value={suggestion}
              onChange={(e) => setSuggestion(e.target.value)}
              className="min-h-[80px]"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="submit" disabled={isSubmitting || !rating || !review.trim()} className="flex-1">
              {isSubmitting ? (
                "Submitting..."
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  Submit Feedback
                </>
              )}
            </Button>
            {onClose && (
              <Button type="button" variant="outline" onClick={onClose}>
                Cancel
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}