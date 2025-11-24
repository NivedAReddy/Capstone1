'use client';

import { useState } from 'react';
import { ResponsivePageLayout } from '@/components/responsive/ResponsivePageLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useNavigation } from '@/lib/navigation';
import {
  Users,
  GraduationCap,
  BookOpen,
  CheckCircle2,
  Clock,
  FileText,
  Download,
  Plus,
  Send,
} from 'lucide-react';
import {
  mockStudents,
  mockChecklists,
  mockDocuments,
  getDashboardStats,
  type Student,
  type Checklist,
  type Document,
} from '@/app/features/counselor/mockData';

export default function CounselorDashboard() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGrade, setSelectedGrade] = useState<'All' | 'Junior' | 'Senior'>('All');
  const navLinks = useNavigation();

  const stats = getDashboardStats();

  // Filter students based on search and grade
  const filteredStudents = mockStudents.filter((student) => {
    const matchesSearch = student.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGrade = selectedGrade === 'All' || student.grade === selectedGrade;
    return matchesSearch && matchesGrade;
  });

  // Helper function to get initials
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase();
  };

  // Helper function for status colors
  const getStatusColor = (status: Student['applicationStatus']) => {
    switch (status) {
      case 'Submitted':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'In Progress':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'Not Started':
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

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
    <ResponsivePageLayout
      pageTitle="Counselor Dashboard"
      navLinks={navLinks}
    >
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Counselor Dashboard</h1>
          <p className="text-gray-600 mt-2">
            Manage and track student progress through the college application process
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="border-l-4 border-l-blue-500">
            <CardHeader className="pb-2">
              <CardDescription>Total Students</CardDescription>
              <CardTitle className="text-3xl">{stats.totalStudents}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-sm text-gray-600">
                {stats.juniors} Juniors • {stats.seniors} Seniors
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-green-500">
            <CardHeader className="pb-2">
              <CardDescription>Application Status</CardDescription>
              <CardTitle className="text-3xl">{stats.submitted}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-sm text-gray-600">
                {stats.inProgress} In Progress • {stats.notStarted} Not Started
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-purple-500">
            <CardHeader className="pb-2">
              <CardDescription>Avg Essays Completed</CardDescription>
              <CardTitle className="text-3xl">{stats.avgEssays}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-sm text-gray-600">Per student</div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-orange-500">
            <CardHeader className="pb-2">
              <CardDescription>Avg Colleges Saved</CardDescription>
              <CardTitle className="text-3xl">{stats.avgColleges}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-sm text-gray-600">Per student</div>
            </CardContent>
          </Card>
        </div>

        {/* Student List */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Student Progress Tracker</CardTitle>
                <CardDescription>Monitor individual student progress and engagement</CardDescription>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 mt-4">
              <Input
                placeholder="Search students..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="max-w-sm"
              />
              <div className="flex gap-2">
                <Button
                  variant={selectedGrade === 'All' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedGrade('All')}
                >
                  All
                </Button>
                <Button
                  variant={selectedGrade === 'Junior' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedGrade('Junior')}
                >
                  Juniors
                </Button>
                <Button
                  variant={selectedGrade === 'Senior' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedGrade('Senior')}
                >
                  Seniors
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredStudents.map((student) => (
                <Card key={student.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-3">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold">
                        {getInitials(student.name)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-gray-900 truncate">{student.name}</h3>
                          <Badge variant="outline" className="text-xs">
                            {student.grade}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600 truncate">{student.email}</p>
                      </div>
                    </div>

                    <div className="mt-4 space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <GraduationCap className="h-4 w-4 text-gray-500" />
                        <span className="text-gray-600">{student.collegesSaved} colleges saved</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <BookOpen className="h-4 w-4 text-gray-500" />
                        <span className="text-gray-600">
                          {student.essaysCompleted}/{student.totalEssays} essays
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="h-4 w-4 text-gray-500" />
                        <span className="text-gray-600">Last active {student.lastActive}</span>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t">
                      <div className="flex items-center justify-between">
                        <Badge className={getStatusColor(student.applicationStatus)}>
                          {student.applicationStatus}
                        </Badge>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            View Profile
                          </Button>
                          <Button size="sm" variant="ghost">
                            <Send className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Milestone Checklists */}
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

              {mockChecklists.map((checklist) => (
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

        {/* Document Library */}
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
                  {mockDocuments.map((doc) => (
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
                    {mockDocuments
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
      </div>
    </ResponsivePageLayout>
  );
}
