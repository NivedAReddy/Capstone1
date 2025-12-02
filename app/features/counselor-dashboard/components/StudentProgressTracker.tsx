import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { GraduationCap, BookOpen, Clock, Send } from 'lucide-react';
import { Student } from '../counselor-dashboard.types';

interface StudentProgressTrackerProps {
  students: Student[];
}

export function StudentProgressTracker({ students }: StudentProgressTrackerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGrade, setSelectedGrade] = useState<'All' | 'Junior' | 'Senior'>('All');

  // Filter students based on search and grade
  const filteredStudents = students.filter((student) => {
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

  return (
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
  );
}
