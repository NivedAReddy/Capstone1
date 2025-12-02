import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { FileText, Download, Plus } from 'lucide-react';
import { Document } from '../counselor-dashboard.types';

interface DocumentLibraryProps {
  documents: Document[];
}

export function DocumentLibrary({ documents }: DocumentLibraryProps) {
  // Helper function for category colors
  const getCategoryColor = (category: Document['category']) => {
    switch (category) {
      case 'Essays':
        return 'bg-purple-100 text-purple-800';
      case 'Testing':
        return 'bg-blue-100 text-blue-800';
      case 'Financial Aid':
        return 'bg-green-100 text-green-800';
      case 'General':
        return 'bg-orange-100 text-orange-800';
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Document Library & Resources</CardTitle>
            <CardDescription>Shared resources for students and families</CardDescription>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Upload Document
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="all" className="w-full">
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="essays">Essays</TabsTrigger>
            <TabsTrigger value="testing">Testing</TabsTrigger>
            <TabsTrigger value="financial">Financial Aid</TabsTrigger>
            <TabsTrigger value="general">General</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="mt-4">
            <div className="space-y-3">
              {documents.map((doc) => (
                <div
                  key={doc.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-3 flex-1">
                    <FileText className="h-8 w-8 text-gray-400" />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-gray-900 truncate">{doc.title}</h4>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="secondary" className={getCategoryColor(doc.category)}>
                          {doc.category}
                        </Badge>
                        <span className="text-sm text-gray-500">
                          {doc.fileType} • {doc.size}
                        </span>
                      </div>
                    </div>
                  </div>
                  <Button size="sm" variant="ghost">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </TabsContent>

          {['essays', 'testing', 'financial', 'general'].map((category) => (
            <TabsContent key={category} value={category} className="mt-4">
              <div className="space-y-3">
                {documents
                  .filter((doc) => doc.category.toLowerCase().replace(' ', '') === category.replace('financial', 'financialaid'))
                  .map((doc) => (
                    <div
                      key={doc.id}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center gap-3 flex-1">
                        <FileText className="h-8 w-8 text-gray-400" />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-gray-900 truncate">{doc.title}</h4>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-sm text-gray-500">
                              {doc.fileType} • {doc.size}
                            </span>
                          </div>
                        </div>
                      </div>
                      <Button size="sm" variant="ghost">
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
    </Card>
  );
}
