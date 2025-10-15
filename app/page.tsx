'use client';

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Button,
  buttonVariants
} from "@/components/ui/button";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger
} from "@/components/ui/tabs";
import { ChatBox } from "@/components/ui/chatbox";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter
} from "@/components/ui/card";
import { GraduationCapIcon } from "lucide-react";

const Landing = () => {
  const [activeTab, setActiveTab] = useState("applications");
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkIsMobile();
    window.addEventListener("resize", checkIsMobile);

    const tabs = ["applications", "essays", "assistant"];
    let currentIndex = 0;
    const interval = setInterval(() => {
      currentIndex = (currentIndex + 1) % tabs.length;
      setActiveTab(tabs[currentIndex]);
    }, 7500);

    return () => {
      clearInterval(interval);
      window.removeEventListener("resize", checkIsMobile);
    };
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAFA]">
      <header className="w-full bg-primary shadow-md">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex items-center justify-between px-4 sm:px-6 h-16">
            <Link href="/" className="flex items-center space-x-2 flex-shrink-0">
              <svg className="w-7 h-7 sm:w-8 sm:h-8 text-primary-foreground" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10L12 5L3 10L12 15L21 10Z" />
                <path d="M21 16L12 21L3 16" />
              </svg>
              <h1 className="font-semibold text-xl sm:text-2xl text-primary-foreground tracking-tight">Collegiate</h1>
            </Link>
            <nav className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
              <Link href="/search">
                <Button variant="ghost" size={isMobile ? "sm" : "default"} className="text-primary-foreground hover:text-primary-foreground/90 hover:bg-primary-foreground/10">
                  Explore
                </Button>
              </Link>
              <Link href="/login">
                <Button variant="ghost" size={isMobile ? "sm" : "default"} className="text-primary-foreground hover:text-primary-foreground/90 hover:bg-primary-foreground/10">
                  Login
                </Button>
              </Link>
              <Link href="/signup">
                <Button variant="outline" size={isMobile ? "sm" : "default"} className="bg-white text-primary hover:bg-white/90">
                  Sign Up
                </Button>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden p-4 sm:p-6">
        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-5xl">
            <div className="mb-12 mt-6 sm:mt-8">
              <div className="flex flex-col md:flex-row gap-8 md:gap-10">
                <div className="flex-1 space-y-4 sm:space-y-6">
                  <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 leading-tight">Simplify College Applications</h1>
                  <p className="text-lg sm:text-xl text-gray-600">
                    Manushri testCollegiate helps students navigate college applications, explore institutions, and craft compelling application essays—all in one place.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-3">
                    <Link href="/signup">
                      <Button size="lg">Get Started</Button>
                    </Link>
                    <Link href="/search">
                      <Button size="lg" variant="outline">Browse Colleges</Button>
                    </Link>
                  </div>
                </div>
                <div className="flex-1 flex items-center justify-center">
                  <div className="bg-primary/5 rounded-lg p-6 sm:p-8 w-full max-w-md border border-primary/10">
                    <div className="flex items-center justify-center mb-5">
                      <GraduationCapIcon className="h-12 w-12 sm:h-16 sm:w-16 text-primary" />
                    </div>
                    <h3 className="text-center text-lg font-medium text-primary">
                      Access data on 5,000+ colleges and universities
                    </h3>
                  </div>
                </div>
              </div>
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full mb-12">
              <TabsList className="grid grid-cols-3 mb-3">
                <TabsTrigger value="applications">Application Management</TabsTrigger>
                <TabsTrigger value="essays">Essay Generation</TabsTrigger>
                <TabsTrigger value="assistant">AI Assistant</TabsTrigger>
              </TabsList>
              <TabsContent value="applications" className="mt-0">
                <Card className="shadow-sm border-0">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-xl sm:text-2xl">Smart Application Management</CardTitle>
                    <CardDescription className="text-base">Never miss a deadline or required document again</CardDescription>
                  </CardHeader>
                  <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 pt-4 sm:pt-6">
                    <div className="p-4 sm:p-6 border rounded-lg bg-gray-50">
                      <h3 className="font-medium text-lg mb-2 sm:mb-3">Track Deadlines</h3>
                      <p className="text-gray-600">Automated reminders for all your application deadlines</p>
                    </div>
                    <div className="p-4 sm:p-6 border rounded-lg bg-gray-50">
                      <h3 className="font-medium text-lg mb-2 sm:mb-3">Document Management</h3>
                      <p className="text-gray-600">Keep all your application documents organized in one place</p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="essays" className="mt-0">
                <Card className="shadow-sm border-0">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-xl sm:text-2xl">Essay Generation</CardTitle>
                    <CardDescription className="text-base">Craft compelling application essays with AI assistance</CardDescription>
                  </CardHeader>
                  <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 pt-4 sm:pt-6">
                    <div className="p-4 sm:p-6 border rounded-lg bg-gray-50">
                      <h3 className="font-medium text-lg mb-2 sm:mb-3">Personal Statement Help</h3>
                      <p className="text-gray-600">Get guidance on crafting a standout personal statement</p>
                    </div>
                    <div className="p-4 sm:p-6 border rounded-lg bg-gray-50">
                      <h3 className="font-medium text-lg mb-2 sm:mb-3">Supplemental Essays</h3>
                      <p className="text-gray-600">Generate tailored responses for school-specific prompts</p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="assistant" className="mt-0">
                <Card className="shadow-sm border-0">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-xl sm:text-2xl">AI College Advisor</CardTitle>
                    <CardDescription className="text-base">Your 24/7 college application assistant</CardDescription>
                  </CardHeader>
                  <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 pt-4 sm:pt-6">
                    <div className="p-4 sm:p-6 border rounded-lg bg-gray-50">
                      <h3 className="font-medium text-lg mb-2 sm:mb-3">Instant Answers</h3>
                      <p className="text-gray-600">Get immediate help with application questions</p>
                    </div>
                    <div className="p-4 sm:p-6 border rounded-lg bg-gray-50">
                      <h3 className="font-medium text-lg mb-2 sm:mb-3">College Selection</h3>
                      <p className="text-gray-600">Receive personalized college recommendations</p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 mb-16">
              <div className="bg-white p-4 sm:p-6 rounded-lg border">
                <h3 className="font-medium text-lg mb-3">College Research</h3>
                <p className="text-gray-600">Explore comprehensive data on thousands of colleges and universities nationwide.</p>
              </div>
              <div className="bg-white p-4 sm:p-6 rounded-lg border">
                <h3 className="font-medium text-lg mb-3">Essay Assistance</h3>
                <p className="text-gray-600">Get personalized guidance to craft standout application essays that showcase your strengths.</p>
              </div>
              <div className="bg-white p-4 sm:p-6 rounded-lg border">
                <h3 className="font-medium text-lg mb-3">Deadline Tracking</h3>
                <p className="text-gray-600">Never miss important application dates with our smart notification system.</p>
              </div>
            </div>

            <div className="mb-16">
              <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8">What Students Say</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-gray-50">
                  <CardContent className="pt-6">
                    <p className="italic text-gray-700 mb-4">
                      "Collegiate made my college application process so much easier. I was able to track all my deadlines and get help with my essays."
                    </p>
                    <p className="font-medium">— Jamie S., High School Senior</p>
                  </CardContent>
                </Card>
                <Card className="bg-gray-50">
                  <CardContent className="pt-6">
                    <p className="italic text-gray-700 mb-4">
                      "The college search tool helped me discover schools I never would have considered otherwise. Now I'm headed to my dream university!"
                    </p>
                    <p className="font-medium">— Alex T., Freshman</p>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div className="text-center mb-16 bg-primary/5 p-8 rounded-lg border border-primary/10">
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">Ready to start your college journey?</h2>
              <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
                Join thousands of students who've simplified their college application process with Collegiate.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/signup">
                  <Button size="lg" className="w-full sm:w-auto">Create Free Account</Button>
                </Link>
                <Link href="/search">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto">Explore Colleges</Button>
                </Link>
              </div>
            </div>
          </div>
        </main>
      </div>

      <footer className="bg-gray-100 py-8 border-t">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-semibold mb-4">Collegiate</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="/" className="text-gray-600 hover:text-primary">Home</Link></li>
                <li><Link href="/search" className="text-gray-600 hover:text-primary">College Search</Link></li>
                <li><Link href="/essays" className="text-gray-600 hover:text-primary">Essay Help</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Resources</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="#" className="text-gray-600 hover:text-primary">Blog</Link></li>
                <li><Link href="#" className="text-gray-600 hover:text-primary">Guides</Link></li>
                <li><Link href="#" className="text-gray-600 hover:text-primary">FAQ</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="#" className="text-gray-600 hover:text-primary">Privacy Policy</Link></li>
                <li><Link href="#" className="text-gray-600 hover:text-primary">Terms of Service</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Contact</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="#" className="text-gray-600 hover:text-primary">Support</Link></li>
                <li><Link href="#" className="text-gray-600 hover:text-primary">Feedback</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-gray-200 text-center text-sm text-gray-500">
            <p>© {new Date().getFullYear()} Collegiate. All rights reserved.</p>
          </div>
        </div>
      </footer>
      <ChatBox />
    </div>
  );
};

export default Landing;
