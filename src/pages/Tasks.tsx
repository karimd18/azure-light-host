import { useState } from "react";
import Navbar from "@/components/Navbar";
import TaskCard from "@/components/TaskCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Tasks = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const mockTasks = [
    {
      id: 1,
      title: "Design new landing page",
      description: "Create a modern, conversion-optimized landing page for the product launch",
      priority: "high" as const,
      status: "in-progress" as const,
      dueDate: "Tomorrow",
    },
    {
      id: 2,
      title: "Review pull requests",
      description: "Check and approve pending PRs from the development team",
      priority: "medium" as const,
      status: "todo" as const,
      dueDate: "Today",
    },
    {
      id: 3,
      title: "Update documentation",
      description: "Refresh API documentation with latest endpoints and examples",
      priority: "low" as const,
      status: "completed" as const,
      dueDate: "Yesterday",
    },
    {
      id: 4,
      title: "Client meeting preparation",
      description: "Prepare slides and demo for tomorrow's client presentation",
      priority: "high" as const,
      status: "todo" as const,
      dueDate: "Today",
    },
    {
      id: 5,
      title: "Optimize database queries",
      description: "Improve performance of slow-running queries in production",
      priority: "medium" as const,
      status: "in-progress" as const,
      dueDate: "This week",
    },
  ];

  const filterTasks = (status: string) => {
    if (status === "all") return mockTasks;
    return mockTasks.filter(task => task.status === status);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-secondary/20 to-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8 animate-fade-in">
          <div>
            <h1 className="text-4xl font-bold mb-2">My Tasks</h1>
            <p className="text-muted-foreground">Manage your tasks and stay productive</p>
          </div>
          
          <Button 
            size="lg"
            className="bg-gradient-to-r from-primary to-primary/90 hover:shadow-lg hover:shadow-primary/25 transition-all duration-300"
          >
            <Plus className="w-5 h-5 mr-2" />
            New Task
          </Button>
        </div>

        {/* Search Bar */}
        <div className="relative mb-8 animate-slide-up">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-12 bg-card/50 border-border/50 focus:border-primary transition-colors"
          />
        </div>

        {/* Task Tabs */}
        <Tabs defaultValue="all" className="space-y-6">
          <TabsList className="bg-secondary/50 p-1">
            <TabsTrigger value="all" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              All Tasks
            </TabsTrigger>
            <TabsTrigger value="todo" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              To Do
            </TabsTrigger>
            <TabsTrigger value="in-progress" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              In Progress
            </TabsTrigger>
            <TabsTrigger value="completed" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              Completed
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filterTasks("all").map((task, index) => (
                <div 
                  key={task.id}
                  className="animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <TaskCard {...task} />
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="todo" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filterTasks("todo").map((task) => (
                <TaskCard key={task.id} {...task} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="in-progress" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filterTasks("in-progress").map((task) => (
                <TaskCard key={task.id} {...task} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="completed" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filterTasks("completed").map((task) => (
                <TaskCard key={task.id} {...task} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Tasks;
