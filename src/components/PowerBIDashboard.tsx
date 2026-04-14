import { useEffect, useRef, useState } from "react";
import * as pbi from "powerbi-client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle, Loader2 } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

interface PowerBIDashboardProps {
  embedUrl?: string;
  accessToken?: string;
  embedType?: "report" | "dashboard" | "tile";
  height?: string;
  className?: string;
}

export default function PowerBIDashboard({
  embedUrl,
  accessToken,
  embedType = "report",
  height = "800px",
  className = "",
}: PowerBIDashboardProps) {
  const embedContainerRef = useRef<HTMLDivElement>(null);
  const powerbiRef = useRef<pbi.service.Service | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Get embed URL from environment variable if not provided as prop
    const finalEmbedUrl = embedUrl || import.meta.env.VITE_POWERBI_EMBED_URL;
    const finalAccessToken =
      accessToken || import.meta.env.VITE_POWERBI_ACCESS_TOKEN;

    // Check if embedUrl is provided
    if (!finalEmbedUrl) {
      setError(
        "Power BI embed URL is not configured. Please set VITE_POWERBI_EMBED_URL environment variable or provide embedUrl prop."
      );
      setLoading(false);
      return;
    }

    // Initialize Power BI service
    if (!powerbiRef.current) {
      powerbiRef.current = new pbi.service.Service(
        pbi.factories.hpmFactory,
        pbi.factories.wpmpFactory,
        pbi.factories.routerFactory
      );
    }

    const embedContainer = embedContainerRef.current;
    if (!embedContainer) return;

    // Configuration for embedding
    const config: pbi.IEmbedConfiguration = {
      type: embedType,
      tokenType: finalAccessToken
        ? pbi.models.TokenType.Embed
        : pbi.models.TokenType.Aad,
      embedUrl: finalEmbedUrl,
      accessToken: finalAccessToken || undefined,
      id: extractIdFromUrl(finalEmbedUrl) || "powerbi-dashboard",
      settings: {
        panes: {
          filters: { expanded: false, visible: true },
          pageNavigation: { visible: true },
        },
        background: pbi.models.BackgroundType.Transparent,
      },
    };

    // Embed the Power BI content
    try {
      const embedded = powerbiRef.current.embed(embedContainer, config);

      // Handle load event
      embedded.on("loaded", () => {
        setLoading(false);
        setError(null);
      });

      // Handle error event
      embedded.on("error", (event: any) => {
        console.error("Power BI embed error:", event);
        setError(
          event.detail?.message ||
            "Failed to load Power BI dashboard. Please check your configuration."
        );
        setLoading(false);
      });

      // Handle render event
      embedded.on("rendered", () => {
        setLoading(false);
        setError(null);
      });
    } catch (err) {
      console.error("Error embedding Power BI:", err);
      setError(
        err instanceof Error
          ? err.message
          : "An error occurred while embedding Power BI dashboard"
      );
      setLoading(false);
    }

    // Cleanup on unmount
    return () => {
      if (powerbiRef.current && embedContainer) {
        try {
          powerbiRef.current.reset(embedContainer);
        } catch (err) {
          console.warn("Error resetting Power BI embed:", err);
        }
      }
    };
  }, [embedUrl, accessToken, embedType, height]);

  // Extract ID from embed URL
  function extractIdFromUrl(url: string): string {
    try {
      const urlObj = new URL(url);
      const pathParts = urlObj.pathname.split("/");
      // Power BI URLs typically have format: /reports/{reportId} or /dashboards/{dashboardId}
      const idIndex = pathParts.findIndex(
        (part) => part === "reports" || part === "dashboards" || part === "tiles"
      );
      if (idIndex !== -1 && pathParts[idIndex + 1]) {
        return pathParts[idIndex + 1];
      }
      // Fallback: try to extract from query params or return a default
      return urlObj.searchParams.get("reportId") || "default-id";
    } catch {
      return "default-id";
    }
  }

  // If no embed URL is configured, show setup instructions
  if (!embedUrl && !import.meta.env.VITE_POWERBI_EMBED_URL) {
    return (
      <Card className={`bg-background/60 backdrop-blur-xl border-border/50 ${className}`}>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-warning" />
            Power BI Dashboard
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Alert>
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Power BI Dashboard Not Configured</AlertTitle>
            <AlertDescription className="mt-2">
              <p className="mb-2">
                To connect your Power BI dashboard, you need to:
              </p>
              <ol className="list-decimal list-inside space-y-1 text-sm">
                <li>
                  Publish your <code className="bg-muted px-1 rounded">bank loan dashboard.pbix</code> file to Power BI Service
                </li>
                <li>
                  Get the embed URL from Power BI Service (File → Embed → Website or portal)
                </li>
                <li>
                  Set the environment variable <code className="bg-muted px-1 rounded">VITE_POWERBI_EMBED_URL</code> in your <code className="bg-muted px-1 rounded">.env</code> file
                </li>
                <li>
                  (Optional) If using authentication, set <code className="bg-muted px-1 rounded">VITE_POWERBI_ACCESS_TOKEN</code>
                </li>
              </ol>
              <p className="mt-3 text-xs text-muted-foreground">
                For detailed instructions, see the README.md file.
              </p>
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={`bg-background/60 backdrop-blur-xl border-border/50 ${className}`}>
      <CardHeader>
        <CardTitle className="text-lg">Bank Loan Dashboard - Power BI</CardTitle>
      </CardHeader>
      <CardContent>
        {loading && (
          <div className="flex items-center justify-center" style={{ height }}>
            <div className="text-center">
              <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">Loading Power BI dashboard...</p>
            </div>
          </div>
        )}
        {error && (
          <Alert variant="destructive" className="mb-4">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        <div
          ref={embedContainerRef}
          className="powerbi-embed-container"
          style={{
            width: "100%",
            height: loading ? "0" : height,
            minHeight: loading ? "0" : "600px",
            border: "none",
            borderRadius: "var(--radius)",
            overflow: "hidden",
          }}
        />
      </CardContent>
    </Card>
  );
}

