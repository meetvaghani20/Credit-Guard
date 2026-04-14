import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Keyboard,
  Search,
  Settings,
  Navigation,
  Zap,
  Eye,
  Code,
  ChevronDown,
  ChevronUp
} from "lucide-react";
import { defaultShortcuts, shortcutUtils } from "@/hooks/useKeyboardShortcuts";

interface KeyboardShortcutsProps {
  compact?: boolean;
}

export default function KeyboardShortcuts({ compact = false }: KeyboardShortcutsProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set(["Navigation", "Features"]));
  const [shortcutsEnabled, setShortcutsEnabled] = useState(true);

  const categories = shortcutUtils.getShortcutsByCategory(defaultShortcuts);
  const categoryIcons = {
    Navigation: Navigation,
    Features: Zap,
    Accessibility: Eye,
    Development: Code,
  };

  const filteredShortcuts = Object.entries(categories).reduce((acc, [category, shortcuts]) => {
    if (selectedCategory !== "All" && category !== selectedCategory) return acc;

    const filtered = shortcuts.filter(shortcut =>
      shortcut.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      shortcutUtils.formatShortcut(shortcut).toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (filtered.length > 0) {
      acc[category] = filtered;
    }

    return acc;
  }, {} as Record<string, typeof shortcuts>);

  const toggleCategory = (category: string) => {
    const newExpanded = new Set(expandedCategories);
    if (newExpanded.has(category)) {
      newExpanded.delete(category);
    } else {
      newExpanded.add(category);
    }
    setExpandedCategories(newExpanded);
  };

  if (compact) {
    return (
      <div className="flex items-center gap-2">
        <Keyboard className="w-4 h-4 text-muted-foreground" />
        <span className="text-sm text-muted-foreground">
          {Object.keys(defaultShortcuts).length} shortcuts available
        </span>
        <Switch
          checked={shortcutsEnabled}
          onCheckedChange={setShortcutsEnabled}
          size="sm"
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <Keyboard className="w-5 h-5 text-blue-500" />
            Keyboard Shortcuts
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Badge variant="outline">
                {Object.keys(defaultShortcuts).length} shortcuts
              </Badge>
              <div className="flex items-center gap-2">
                <Label htmlFor="shortcuts-enabled" className="text-sm">Enable shortcuts:</Label>
                <Switch
                  id="shortcuts-enabled"
                  checked={shortcutsEnabled}
                  onCheckedChange={setShortcutsEnabled}
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Search and Filter */}
      <Card>
        <CardContent className="pt-6">
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search shortcuts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {["All", ...Object.keys(categories)].map((category) => (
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
        </CardContent>
      </Card>

      {/* Shortcuts List */}
      <div className="space-y-4">
        {Object.entries(filteredShortcuts).map(([category, shortcuts]) => {
          const IconComponent = categoryIcons[category as keyof typeof categoryIcons] || Settings;
          const isExpanded = expandedCategories.has(category);

          return (
            <Card key={category}>
              <CardHeader
                className="pb-3 cursor-pointer"
                onClick={() => toggleCategory(category)}
              >
                <CardTitle className="text-base flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <IconComponent className="w-4 h-4" />
                    {category}
                    <Badge variant="secondary" className="text-xs">
                      {shortcuts.length}
                    </Badge>
                  </div>
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-muted-foreground" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-muted-foreground" />
                  )}
                </CardTitle>
              </CardHeader>

              {isExpanded && (
                <CardContent className="pt-0">
                  <div className="space-y-3">
                    {shortcuts.map((shortcut, index) => (
                      <div
                        key={`${category}-${index}`}
                        className="flex items-center justify-between py-2 px-3 rounded-lg border bg-muted/50"
                      >
                        <div className="flex-1">
                          <div className="font-medium text-sm">{shortcut.description}</div>
                        </div>
                        <div className="flex items-center gap-2">
                          <kbd className="px-2 py-1 text-xs bg-background border rounded shadow-sm font-mono">
                            {shortcutUtils.formatShortcut(shortcut)}
                          </kbd>
                          {shortcutUtils.hasConflicts(shortcut) && (
                            <Badge variant="destructive" className="text-xs">
                              Conflict
                            </Badge>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              )}
            </Card>
          );
        })}
      </div>

      {Object.keys(filteredShortcuts).length === 0 && (
        <Card>
          <CardContent className="pt-6 text-center">
            <Keyboard className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No shortcuts found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search or filter criteria.
            </p>
          </CardContent>
        </Card>
      )}

      {/* Help Section */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">How to Use Shortcuts</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>• Shortcuts are disabled when typing in input fields</p>
            <p>• Some shortcuts may conflict with browser defaults</p>
            <p>• Use the toggle above to enable/disable all shortcuts</p>
            <p>• Shortcuts are categorized for easier navigation</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}