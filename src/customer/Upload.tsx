import { useState, useCallback } from "react";
import Layout from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload as UploadIcon, FileText, CheckCircle, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

interface LoanData {
  loan_id: string;
  application_text: string;
  default_status: number;
  amount: number;
  date: string;
}

const parseCSVLine = (line: string): string[] => {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;
  
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        // Escaped quote
        current += '"';
        i++;
      } else {
        // Toggle quote state
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      // End of field
      result.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  
  // Add last field
  result.push(current.trim());
  return result;
};

const parseCSV = (csvText: string): LoanData[] => {
  const lines = csvText.split(/\r?\n/).filter(line => line.trim());
  if (lines.length === 0) return [];

  // Parse header to find column indices
  const header = parseCSVLine(lines[0]).map(h => h.replace(/^"|"$/g, '').trim().toLowerCase());
  const loanIdIndex = header.findIndex(h => h.includes('loan_id') || h.includes('loanid') || h === 'id');
  const textIndex = header.findIndex(h => h.includes('application_text') || h.includes('text') || h.includes('application') || h.includes('description'));
  const statusIndex = header.findIndex(h => h.includes('default_status') || h.includes('status') || h.includes('default'));
  const amountIndex = header.findIndex(h => h.includes('amount') || h.includes('loan_amount'));
  const dateIndex = header.findIndex(h => h.includes('date') || h.includes('loan_date'));

  // Validate required columns
  if (loanIdIndex === -1 || textIndex === -1 || statusIndex === -1 || amountIndex === -1) {
    throw new Error('CSV must contain columns: loan_id (or id), application_text (or text/application), default_status (or status), amount');
  }

  // Parse data rows
  const parsedData: LoanData[] = [];
  for (let i = 1; i < lines.length; i++) {
    const values = parseCSVLine(lines[i]).map(v => v.replace(/^"|"$/g, '').trim());
    
    if (values.length < Math.max(loanIdIndex, textIndex, statusIndex, amountIndex) + 1) {
      continue; // Skip invalid rows
    }

    const loanId = values[loanIdIndex] || `L${String(parsedData.length + 1).padStart(3, '0')}`;
    const applicationText = values[textIndex] || '';
    const defaultStatus = parseInt(values[statusIndex]) || 0;
    const amount = parseFloat(values[amountIndex].replace(/[^0-9.-]/g, '')) || 0;
    const date = dateIndex !== -1 && values[dateIndex] ? values[dateIndex] : new Date().toISOString().split('T')[0];

    if (loanId && applicationText) {
      parsedData.push({
        loan_id: loanId,
        application_text: applicationText,
        default_status: defaultStatus,
        amount: amount,
        date: date,
      });
    }
  }

  return parsedData;
};

const Upload = () => {
  const [file, setFile] = useState<File | null>(null);
  const [data, setData] = useState<LoanData[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const isValidCSVFile = (file: File): boolean => {
    const validTypes = ["text/csv", "application/vnd.ms-excel", "text/plain"];
    const validExtensions = [".csv"];
    const fileName = file.name.toLowerCase();
    
    return validTypes.includes(file.type) || 
           validExtensions.some(ext => fileName.endsWith(ext));
  };

  const processFile = useCallback(async (file: File) => {
    setIsProcessing(true);
    
    try {
      const fileContent = await file.text();
      const parsedData = parseCSV(fileContent);
      
      if (parsedData.length === 0) {
        throw new Error('No valid data found in CSV file. Please check the file format.');
      }
      
      setData(parsedData);
      setIsProcessing(false);
      toast({
        title: "File processed successfully",
        description: `${parsedData.length} loan application${parsedData.length > 1 ? 's' : ''} loaded`,
      });
    } catch (error) {
      setIsProcessing(false);
      setData([]);
      toast({
        title: "Error processing file",
        description: error instanceof Error ? error.message : "Failed to parse CSV file. Please ensure the file format is correct.",
        variant: "destructive",
      });
    }
  }, [toast]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && isValidCSVFile(droppedFile)) {
      setFile(droppedFile);
      processFile(droppedFile);
    } else {
      toast({
        title: "Invalid file",
        description: "Please upload a CSV file",
        variant: "destructive",
      });
    }
  }, [toast, processFile]);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (isValidCSVFile(selectedFile)) {
        setFile(selectedFile);
        processFile(selectedFile);
      } else {
        toast({
          title: "Invalid file",
          description: "Please upload a CSV file",
          variant: "destructive",
        });
      }
    }
  }, [toast, processFile]);

  const stats = {
    totalLoans: data.length,
    defaultRate: data.length > 0 ? ((data.filter(d => d.default_status === 1).length / data.length) * 100).toFixed(1) : 0,
    avgAmount: data.length > 0 ? (data.reduce((sum, d) => sum + d.amount, 0) / data.length).toFixed(0) : 0,
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Data Upload & Management</h1>
          <p className="text-muted-foreground">Upload loan application data for analysis</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <FileText className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Loans</p>
                <p className="text-2xl font-bold">{stats.totalLoans}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-destructive/10 rounded-lg">
                <AlertCircle className="w-6 h-6 text-destructive" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Default Rate</p>
                <p className="text-2xl font-bold">{stats.defaultRate}%</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-success/10 rounded-lg">
                <CheckCircle className="w-6 h-6 text-success" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Avg Amount</p>
                <p className="text-2xl font-bold">${stats.avgAmount}</p>
              </div>
            </div>
          </Card>
        </div>

        <Card className="p-8 mb-8">
          <div
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            className="border-2 border-dashed border-border rounded-lg p-12 text-center hover:border-primary transition-colors cursor-pointer"
          >
            <input
              type="file"
              id="file-upload"
              className="hidden"
              accept=".csv"
              onChange={handleFileInput}
            />
            <label htmlFor="file-upload" className="cursor-pointer">
              <UploadIcon className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-xl font-semibold mb-2">
                {file ? file.name : "Drop CSV file here or click to upload"}
              </h3>
              <p className="text-muted-foreground">
                Supported format: CSV with columns (loan_id, application_text, default_status, amount, date)
              </p>
              {isProcessing && (
                <div className="mt-4">
                  <div className="animate-pulse text-primary">Processing file...</div>
                </div>
              )}
            </label>
          </div>
        </Card>

        {data.length > 0 && (
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold">Uploaded Data Preview</h3>
              <Button variant="outline">Export Data</Button>
            </div>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Loan ID</TableHead>
                    <TableHead>Application Text</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.map((loan) => (
                    <TableRow key={loan.loan_id}>
                      <TableCell className="font-medium">{loan.loan_id}</TableCell>
                      <TableCell className="max-w-md truncate">{loan.application_text}</TableCell>
                      <TableCell>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          loan.default_status === 1 ? 'bg-destructive/10 text-destructive' : 'bg-success/10 text-success'
                        }`}>
                          {loan.default_status === 1 ? 'Default' : 'Paid'}
                        </span>
                      </TableCell>
                      <TableCell>${loan.amount.toLocaleString()}</TableCell>
                      <TableCell>{loan.date}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>
        )}
      </div>
    </Layout>
  );
};

export default Upload;


