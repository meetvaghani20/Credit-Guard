import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

interface PowerBIIframeProps {
  embedUrl?: string;
  height?: string;
  className?: string;
}

/**
 * Simple iframe-based Power BI embed component
 * This is easier to set up than the SDK-based component
 * Just provide the embed URL from Power BI Service
 */
export default function PowerBIIframe({
  embedUrl,
  height = "900px",
  className = "",
}: PowerBIIframeProps) {
  // Get embed URL from environment variable if not provided as prop
  const finalEmbedUrl = embedUrl || import.meta.env.VITE_POWERBI_EMBED_URL;

  // If no embed URL is configured, show setup instructions
  if (!finalEmbedUrl) {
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
              <p className="mb-2 font-semibold">
                Power BI dashboard connect કરવા માટે:
              </p>
              <ol className="list-decimal list-inside space-y-2 text-sm">
                <li>
                  <strong>Power BI Desktop</strong> માં તમારું <code className="bg-muted px-1 rounded">bank loan dashboard.pbix</code> file open કરો
                </li>
                <li>
                  <strong>Publish</strong> button click કરો અને Power BI Service માં upload કરો
                </li>
                <li>
                  <strong>Power BI Service</strong> (app.powerbi.com) માં જાઓ
                </li>
                <li>
                  તમારા dashboard પર <strong>...</strong> (three dots) click કરો
                </li>
                <li>
                  <strong>Embed</strong> → <strong>Website or portal</strong> select કરો
                </li>
                <li>
                  <strong>Embed URL</strong> copy કરો
                </li>
                <li>
                  Project root માં <code className="bg-muted px-1 rounded">.env</code> file બનાવો અને add કરો:
                  <pre className="mt-2 p-2 bg-muted rounded text-xs overflow-x-auto">
{`VITE_POWERBI_EMBED_URL=your_embed_url_here`}
                  </pre>
                </li>
                <li>
                  Development server restart કરો: <code className="bg-muted px-1 rounded">npm run dev</code>
                </li>
              </ol>
              <p className="mt-3 text-xs text-muted-foreground">
                Detailed instructions: <code className="bg-muted px-1 rounded">POWERBI_SETUP.md</code> file માં જુઓ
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
      <CardContent className="p-0">
        <iframe
          src={finalEmbedUrl}
          width="100%"
          height={height}
          frameBorder="0"
          allowFullScreen
          allow="clipboard-read; clipboard-write"
          style={{
            border: "none",
            borderRadius: "var(--radius)",
            minHeight: "600px",
          }}
          title="Power BI Bank Loan Dashboard"
          loading="lazy"
        />
      </CardContent>
    </Card>
  );
}


