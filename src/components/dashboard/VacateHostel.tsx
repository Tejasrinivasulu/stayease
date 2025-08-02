
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  Upload, 
  FileText, 
  Download,
  User,
  Calendar,
  Phone,
  Mail,
  Home
} from 'lucide-react';

interface VacateDocument {
  name: string;
  type: string;
  required: boolean;
  uploaded: boolean;
  file?: File;
}

export const VacateHostel: React.FC = () => {
  const [currentYear] = useState(2); // Mock current year - 2nd year student
  const [hasActiveRequest, setHasActiveRequest] = useState(false);
  const [reason, setReason] = useState('');
  const [parentPhone, setParentPhone] = useState('');
  const [parentEmail, setParentEmail] = useState('');
  const [homeAddress, setHomeAddress] = useState('');
  const [documents, setDocuments] = useState<VacateDocument[]>([
    { name: 'No Due Certificate', type: 'pdf', required: true, uploaded: false },
    { name: 'Parent Consent Letter', type: 'pdf', required: true, uploaded: false },
    { name: 'Medical Certificate', type: 'pdf', required: false, uploaded: false },
    { name: 'Academic Completion Letter', type: 'pdf', required: true, uploaded: false }
  ]);
  const [showUploadDialog, setShowUploadDialog] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState<VacateDocument | null>(null);
  const { toast } = useToast();

  const vacateRequest = {
    id: 'VAC001',
    submittedDate: '2024-12-10',
    reason: 'Completing 2nd year and moving back home for family reasons',
    status: 'pending',
    approvedBy: null,
    expectedVacateDate: '2024-12-30',
    documentsSubmitted: 3,
    totalDocuments: 4
  };

  const canSubmitRequest = currentYear >= 2;
  const allRequiredDocsUploaded = documents.filter(d => d.required).every(d => d.uploaded);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && selectedDocument) {
      const updatedDocs = documents.map(doc =>
        doc.name === selectedDocument.name
          ? { ...doc, uploaded: true, file }
          : doc
      );
      setDocuments(updatedDocs);
      
      toast({
        title: "Document Uploaded",
        description: `${selectedDocument.name} has been uploaded successfully.`,
      });
      
      setShowUploadDialog(false);
      setSelectedDocument(null);
    }
  };

  const handleSubmitRequest = () => {
    if (!reason.trim() || !parentPhone.trim() || !parentEmail.trim() || !homeAddress.trim()) {
      toast({
        title: "Incomplete Form",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    if (!allRequiredDocsUploaded) {
      toast({
        title: "Documents Required",
        description: "Please upload all required documents before submitting.",
        variant: "destructive"
      });
      return;
    }

    setHasActiveRequest(true);
    toast({
      title: "Vacate Request Submitted",
      description: "Your request has been submitted to the warden and admin for approval.",
    });
  };

  const handleDownloadApproval = () => {
    toast({
      title: "Downloading Approval",
      description: "Your approved vacate letter is being downloaded as PDF.",
    });
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'pending': return <Clock className="w-5 h-5 text-yellow-600" />;
      default: return <AlertTriangle className="w-5 h-5 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-2">Vacate Hostel</h1>
        <p className="text-gray-600">Request to vacate your hostel accommodation (2nd year students only)</p>
      </div>

      {/* Eligibility Check */}
      <Card>
        <CardHeader>
          <CardTitle>Eligibility Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-4">
            <div className={`w-4 h-4 rounded-full ${canSubmitRequest ? 'bg-green-500' : 'bg-red-500'}`}></div>
            <div>
              <p className="font-medium">
                Current Year: {currentYear === 1 ? '1st' : '2nd'} Year Student
              </p>
              <p className="text-sm text-gray-600">
                {canSubmitRequest 
                  ? 'You are eligible to submit a vacate request' 
                  : 'Only 2nd year students can submit vacate requests'
                }
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {!canSubmitRequest && (
        <Alert>
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            Vacate requests are only available for 2nd year students who have completed their academic requirements. 
            Current students in their 1st year are not eligible for hostel vacation.
          </AlertDescription>
        </Alert>
      )}

      {/* Current Vacate Request Status */}
      {hasActiveRequest && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              {getStatusIcon(vacateRequest.status)}
              <span>Current Vacate Request</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Request ID:</span>
                  <span className="font-medium">#{vacateRequest.id}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Submitted Date:</span>
                  <span className="font-medium">{vacateRequest.submittedDate}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Expected Vacate Date:</span>
                  <span className="font-medium">{vacateRequest.expectedVacateDate}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Status:</span>
                  <Badge className={getStatusColor(vacateRequest.status)}>
                    {vacateRequest.status}
                  </Badge>
                </div>
              </div>
              
              <div>
                <span className="text-sm text-gray-600 block mb-2">Reason:</span>
                <p className="bg-gray-50 p-3 rounded-lg">{vacateRequest.reason}</p>
              </div>

              <div>
                <span className="text-sm text-gray-600 block mb-2">Document Status:</span>
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <span>Documents Submitted</span>
                  <Badge variant="outline">
                    {vacateRequest.documentsSubmitted}/{vacateRequest.totalDocuments}
                  </Badge>
                </div>
              </div>
              
              {vacateRequest.status === 'pending' && (
                <Alert>
                  <Clock className="h-4 w-4" />
                  <AlertDescription>
                    Your vacate request is under review by the warden and administration. 
                    You will be notified once it's processed and approved.
                  </AlertDescription>
                </Alert>
              )}

              {vacateRequest.status === 'approved' && (
                <div className="pt-4 border-t">
                  <Button onClick={handleDownloadApproval} className="w-full">
                    <Download className="w-4 h-4 mr-2" />
                    Download Approved Vacate Letter (PDF)
                  </Button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Document Upload Section */}
      {canSubmitRequest && !hasActiveRequest && (
        <Card>
          <CardHeader>
            <CardTitle>Required Documents</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {documents.map((doc, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-blue-600" />
                    <div>
                      <p className="font-medium">{doc.name}</p>
                      <p className="text-sm text-gray-600">
                        {doc.required ? 'Required' : 'Optional'} • {doc.type.toUpperCase()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {doc.uploaded ? (
                      <Badge className="bg-green-100 text-green-800">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Uploaded
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="text-gray-600">
                        Pending
                      </Badge>
                    )}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setSelectedDocument(doc);
                        setShowUploadDialog(true);
                      }}
                    >
                      <Upload className="w-4 h-4 mr-1" />
                      {doc.uploaded ? 'Replace' : 'Upload'}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-4 p-3 bg-yellow-50 rounded-lg">
              <p className="text-sm text-yellow-800">
                <strong>Important:</strong> All required documents must be uploaded before submitting your vacate request. 
                Documents will be verified by the administration before approval.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* New Vacate Request Form */}
      {canSubmitRequest && !hasActiveRequest && (
        <Card>
          <CardHeader>
            <CardTitle>Submit Vacate Request</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Alert>
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                Please note that vacate requests are irreversible once approved. 
                Ensure you have completed all formalities and uploaded required documents.
              </AlertDescription>
            </Alert>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">
                  Parent/Guardian Phone <span className="text-red-500">*</span>
                </label>
                <Input
                  placeholder="+91 XXXXXXXXXX"
                  value={parentPhone}
                  onChange={(e) => setParentPhone(e.target.value)}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">
                  Parent/Guardian Email <span className="text-red-500">*</span>
                </label>
                <Input
                  type="email"
                  placeholder="parent@example.com"
                  value={parentEmail}
                  onChange={(e) => setParentEmail(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">
                Home Address <span className="text-red-500">*</span>
              </label>
              <Textarea
                placeholder="Complete home address where you'll be residing after vacating..."
                value={homeAddress}
                onChange={(e) => setHomeAddress(e.target.value)}
                rows={3}
              />
            </div>
            
            <div>
              <label className="text-sm font-medium mb-2 block">
                Reason for Vacating <span className="text-red-500">*</span>
              </label>
              <Textarea 
                placeholder="Please provide a detailed reason for your vacate request..."
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                rows={4}
              />
            </div>
            
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-medium text-blue-800 mb-2">Before submitting, ensure you have:</h4>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• Uploaded all required documents (No Due Certificate, Parent Consent, etc.)</li>
                <li>• Cleared all pending dues (room rent, mess fees, fines)</li>
                <li>• Returned all hostel property (keys, furniture, etc.)</li>
                <li>• Completed 2nd year academic requirements</li>
                <li>• Obtained parent/guardian consent</li>
              </ul>
            </div>
            
            <div className="flex space-x-4">
              <Button 
                onClick={handleSubmitRequest}
                disabled={!allRequiredDocsUploaded}
              >
                Submit Vacate Request
              </Button>
              <Button variant="outline">
                Save as Draft
              </Button>
            </div>

            {!allRequiredDocsUploaded && (
              <p className="text-sm text-red-600">
                Please upload all required documents before submitting your request.
              </p>
            )}
          </CardContent>
        </Card>
      )}

      {/* Vacate Process Information */}
      <Card>
        <CardHeader>
          <CardTitle>Vacate Process Timeline</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-sm font-medium">1</div>
              <div>
                <h4 className="font-medium">Document Upload & Request Submission</h4>
                <p className="text-sm text-gray-600">Upload required documents and submit your vacate request</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-sm font-medium">2</div>
              <div>
                <h4 className="font-medium">Warden Review (3-5 days)</h4>
                <p className="text-sm text-gray-600">Warden reviews documents and academic completion status</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-sm font-medium">3</div>
              <div>
                <h4 className="font-medium">Admin Panel Verification (5-7 days)</h4>
                <p className="text-sm text-gray-600">Administration verifies no due certificates and clearances</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center text-green-600 text-sm font-medium">4</div>
              <div>
                <h4 className="font-medium">Final Approval & PDF Generation</h4>
                <p className="text-sm text-gray-600">Receive approval letter in PDF format for download</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* File Upload Dialog */}
      <Dialog open={showUploadDialog} onOpenChange={setShowUploadDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Upload {selectedDocument?.name}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <input
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={handleFileUpload}
                className="w-full"
              />
              <p className="text-sm text-gray-600 mt-2">
                Upload PDF, JPG, or PNG files (Max 5MB)
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};
