import { FileText } from 'lucide-react';

export function ContextView() {
  return (
    <div className="p-6">
      <div className="max-w-3xl mx-auto">
        <h3 className="text-lg font-semibold mb-4">Patient Context</h3>
        <div className="space-y-4">
          <div className="border border-border rounded-lg p-4">
            <div className="flex items-start gap-3">
              <FileText className="h-5 w-5 text-muted-foreground mt-0.5" />
              <div>
                <h4 className="font-medium mb-1">Previous Visits</h4>
                <p className="text-sm text-muted-foreground">
                  Patient history and previous consultation notes will appear here.
                </p>
              </div>
            </div>
          </div>

          <div className="border border-border rounded-lg p-4">
            <div className="flex items-start gap-3">
              <FileText className="h-5 w-5 text-muted-foreground mt-0.5" />
              <div>
                <h4 className="font-medium mb-1">Medical History</h4>
                <p className="text-sm text-muted-foreground">
                  Relevant medical history and conditions will be displayed here.
                </p>
              </div>
            </div>
          </div>

          <div className="border border-border rounded-lg p-4">
            <div className="flex items-start gap-3">
              <FileText className="h-5 w-5 text-muted-foreground mt-0.5" />
              <div>
                <h4 className="font-medium mb-1">Patient Preferences</h4>
                <p className="text-sm text-muted-foreground">
                  Communication preferences and special notes about the patient.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

