import Layout from "@/admin/components1/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/admin/components1/ui/card";
import { Button } from "@/admin/components1/ui/button";
import { Input } from "@/admin/components1/ui/input";
import { Label } from "@/admin/components1/ui/label";
import { Switch } from "@/admin/components1/ui/switch";
import { Settings as SettingsIcon, Save, MessageSquare } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";
import Feedback from "@/admin/components1/Feedback";
import KeyboardShortcuts from "@/admin/components1/KeyboardShortcuts";
import GestureDemo from "@/admin/components1/GestureDemo";
import { Dialog, DialogContent, DialogTrigger } from "@/admin/components1/ui/dialog";

export default function Settings() {
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);
  const handleSave = () => {
    toast.success("Settings saved successfully!");
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Settings</h1>
          <p className="text-muted-foreground">Configure model parameters and application settings</p>
        </div>

        <div className="space-y-6">
          {/* Model Configuration */}
          <Card>
            <CardHeader>
              <div className="flex items-center space-x-2">
                <SettingsIcon className="w-5 h-5 text-primary" />
                <CardTitle>Model Configuration</CardTitle>
              </div>
              <CardDescription>
                Adjust LDA topic modeling parameters
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="topics">Number of Topics</Label>
                <Input
                  id="topics"
                  type="number"
                  defaultValue={5}
                  min={2}
                  max={20}
                  className="max-w-xs"
                />
                <p className="text-sm text-muted-foreground">
                  Number of topics to extract from loan applications (2-20)
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="iterations">Training Iterations</Label>
                <Input
                  id="iterations"
                  type="number"
                  defaultValue={100}
                  min={50}
                  max={500}
                  className="max-w-xs"
                />
                <p className="text-sm text-muted-foreground">
                  Number of iterations for model training
                </p>
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Auto-retrain Model</Label>
                  <p className="text-sm text-muted-foreground">
                    Automatically retrain when new data is uploaded
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
            </CardContent>
          </Card>

          {/* Preprocessing Options */}
          <Card>
            <CardHeader>
              <CardTitle>Text Preprocessing</CardTitle>
              <CardDescription>
                Configure text cleaning and preparation options
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Remove Stop Words</Label>
                  <p className="text-sm text-muted-foreground">
                    Remove common words like "the", "is", "at"
                  </p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Lemmatization</Label>
                  <p className="text-sm text-muted-foreground">
                    Convert words to their base form
                  </p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Remove Numbers</Label>
                  <p className="text-sm text-muted-foreground">
                    Remove numeric values from text
                  </p>
                </div>
                <Switch />
              </div>
            </CardContent>
          </Card>

          {/* Risk Thresholds */}
          <Card>
            <CardHeader>
              <CardTitle>Risk Thresholds</CardTitle>
              <CardDescription>
                Define risk classification boundaries
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="low-risk">Low Risk Threshold</Label>
                <Input
                  id="low-risk"
                  type="number"
                  defaultValue={33}
                  min={0}
                  max={100}
                  className="max-w-xs"
                />
                <p className="text-sm text-muted-foreground">
                  Scores below this value are considered low risk
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="high-risk">High Risk Threshold</Label>
                <Input
                  id="high-risk"
                  type="number"
                  defaultValue={67}
                  min={0}
                  max={100}
                  className="max-w-xs"
                />
                <p className="text-sm text-muted-foreground">
                  Scores above this value are considered high risk
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Keyboard Shortcuts */}
          <Card>
            <CardHeader>
              <CardTitle>Keyboard Shortcuts</CardTitle>
              <CardDescription>
                View and manage keyboard shortcuts for power users
              </CardDescription>
            </CardHeader>
            <CardContent>
              <KeyboardShortcuts />
            </CardContent>
          </Card>

          {/* Gesture Support */}
          <Card>
            <CardHeader>
              <CardTitle>Gesture Support</CardTitle>
              <CardDescription>
                Test and configure touch and mouse gesture support
              </CardDescription>
            </CardHeader>
            <CardContent>
              <GestureDemo />
            </CardContent>
          </Card>

          {/* Feedback Section */}
          <Card>
            <CardHeader>
              <div className="flex items-center space-x-2">
                <MessageSquare className="w-5 h-5 text-primary" />
                <CardTitle>Feedback & Support</CardTitle>
              </div>
              <CardDescription>
                Help us improve by sharing your thoughts and suggestions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Dialog open={isFeedbackOpen} onOpenChange={setIsFeedbackOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline" className="w-full sm:w-auto">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Share Feedback
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                  <Feedback onClose={() => setIsFeedbackOpen(false)} />
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>

          {/* Save Button */}
          <div className="flex justify-end">
            <Button onClick={handleSave} size="lg">
              <Save className="w-5 h-5 mr-2" />
              Save Settings
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  );
}



