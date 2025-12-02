import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Plus } from 'lucide-react';
import { Checklist } from '../counselor-dashboard.types';

interface MilestoneChecklistsProps {
  checklists: Checklist[];
}

export function MilestoneChecklists({ checklists }: MilestoneChecklistsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Milestone Checklists</CardTitle>
        <CardDescription>Template checklists to assign to students</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="seniors" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="seniors">Senior Year</TabsTrigger>
            <TabsTrigger value="juniors">Junior Year</TabsTrigger>
            <TabsTrigger value="testing">Testing</TabsTrigger>
          </TabsList>

          {checklists.map((checklist) => (
            <TabsContent
              key={checklist.id}
              value={
                checklist.title.includes('Senior')
                  ? 'seniors'
                  : checklist.title.includes('Junior')
                    ? 'juniors'
                    : 'testing'
              }
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-lg">{checklist.title}</h3>
                    <p className="text-sm text-gray-600">{checklist.description}</p>
                    <p className="text-sm text-gray-500 mt-1">
                      {checklist.assignedStudents} students assigned
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  {checklist.items.map((item) => (
                    <div
                      key={item.id}
                      className={`flex items-start gap-3 p-3 rounded-lg border ${
                        item.completed ? 'bg-green-50 border-green-200' : 'bg-white'
                      }`}
                    >
                      <CheckCircle2
                        className={`h-5 w-5 mt-0.5 ${
                          item.completed ? 'text-green-600' : 'text-gray-300'
                        }`}
                      />
                      <div className="flex-1">
                        <h4
                          className={`font-medium ${
                            item.completed ? 'text-gray-700' : 'text-gray-900'
                          }`}
                        >
                          {item.title}
                        </h4>
                        <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <Button variant="outline" className="w-full">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Task
                </Button>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
    </Card>
  );
}
