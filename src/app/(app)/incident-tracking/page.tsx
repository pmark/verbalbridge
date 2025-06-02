"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { PlusCircle, Edit, Trash2, Eye } from "lucide-react";
import useLocalStorage from "@/hooks/use-local-storage";
import type { IncidentData } from "@/types";
import { ISSUE_TYPES } from "@/lib/constants";
import { useToast } from "@/hooks/use-toast";
import { format, parseISO } from "date-fns";

const incidentSchema = z.object({
  id: z.string().optional(), // for editing
  date: z.string().refine((date) => !isNaN(Date.parse(date)), { message: "Invalid date" }),
  description: z.string().min(10, "Description must be at least 10 characters"),
  issueType: z.string().min(1, "Issue type is required") as z.ZodSchema<IncidentData['issueType']>,
  userResponse: z.string().min(5, "Your response must be at least 5 characters"),
  partnerResponse: z.string().optional(),
  outcome: z.string().min(5, "Outcome must be at least 5 characters"),
  learnings: z.string().optional(),
});

type IncidentFormValues = z.infer<typeof incidentSchema>;

const defaultIncident: Omit<IncidentData, 'id'> = {
  date: new Date().toISOString().split('T')[0],
  description: "",
  issueType: "",
  userResponse: "",
  partnerResponse: "",
  outcome: "",
  learnings: "",
};

export default function IncidentTrackingPage() {
  const { toast } = useToast();
  const [incidents, setIncidents] = useLocalStorage<IncidentData[]>("incidents", []);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingIncident, setEditingIncident] = useState<IncidentData | null>(null);
  const [viewingIncident, setViewingIncident] = useState<IncidentData | null>(null);

  const form = useForm<IncidentFormValues>({
    resolver: zodResolver(incidentSchema),
    defaultValues: defaultIncident,
  });

  const onSubmit = (data: IncidentFormValues) => {
    if (editingIncident) {
      setIncidents(prev => prev.map(inc => inc.id === editingIncident.id ? { ...data, id: editingIncident.id } as IncidentData : inc));
      toast({ title: "Incident Updated", description: "The communication incident has been updated." });
    } else {
      const newIncident: IncidentData = { ...data, id: crypto.randomUUID() };
      setIncidents(prev => [newIncident, ...prev]);
      toast({ title: "Incident Logged", description: "The communication incident has been logged." });
    }
    form.reset(defaultIncident);
    setIsDialogOpen(false);
    setEditingIncident(null);
  };

  const handleAddNew = () => {
    form.reset(defaultIncident);
    setEditingIncident(null);
    setIsDialogOpen(true);
  };

  const handleEdit = (incident: IncidentData) => {
    setEditingIncident(incident);
    form.reset({
        ...incident,
        date: incident.date ? format(parseISO(incident.date), 'yyyy-MM-dd') : new Date().toISOString().split('T')[0],
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    setIncidents(prev => prev.filter(inc => inc.id !== id));
    toast({ title: "Incident Deleted", description: "The communication incident has been removed.", variant: "destructive" });
  };
  
  const handleView = (incident: IncidentData) => {
    setViewingIncident(incident);
  };


  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
            <h1 className="text-3xl font-headline">Incident Journal</h1>
            <p className="text-muted-foreground">
                Track communication incidents, responses, and outcomes to identify patterns and improve.
            </p>
        </div>
        <Button onClick={handleAddNew}><PlusCircle className="mr-2 h-4 w-4" /> Log New Incident</Button>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-headline">{editingIncident ? "Edit" : "Log New"} Incident</DialogTitle>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 p-1">
              <FormField control={form.control} name="date" render={({ field }) => (
                <FormItem>
                  <FormLabel>Date</FormLabel>
                  <FormControl><Input type="date" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}/>
              <FormField control={form.control} name="issueType" render={({ field }) => (
                <FormItem>
                  <FormLabel>Issue Type</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl><SelectTrigger><SelectValue placeholder="Select issue type" /></SelectTrigger></FormControl>
                    <SelectContent>
                      {ISSUE_TYPES.map(type => <SelectItem key={type} value={type}>{type}</SelectItem>)}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}/>
              <FormField control={form.control} name="description" render={({ field }) => (
                <FormItem>
                  <FormLabel>Description of Incident</FormLabel>
                  <FormControl><Textarea placeholder="What happened?" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}/>
              <FormField control={form.control} name="userResponse" render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Response</FormLabel>
                  <FormControl><Textarea placeholder="How did you respond?" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}/>
              <FormField control={form.control} name="partnerResponse" render={({ field }) => (
                <FormItem>
                  <FormLabel>Partner&apos;s Response (Optional)</FormLabel>
                  <FormControl><Textarea placeholder="How did your partner respond?" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}/>
              <FormField control={form.control} name="outcome" render={({ field }) => (
                <FormItem>
                  <FormLabel>Outcome</FormLabel>
                  <FormControl><Textarea placeholder="What was the result of the interaction?" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}/>
              <FormField control={form.control} name="learnings" render={({ field }) => (
                <FormItem>
                  <FormLabel>Learnings/Reflections (Optional)</FormLabel>
                  <FormControl><Textarea placeholder="What did you learn? What could be done differently?" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}/>
              <DialogFooter>
                <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                <Button type="submit">{editingIncident ? "Save Changes" : "Log Incident"}</Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
      
      {/* Dialog for Viewing Incident Details */}
      {viewingIncident && (
        <Dialog open={!!viewingIncident} onOpenChange={() => setViewingIncident(null)}>
          <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="font-headline">Incident Details</DialogTitle>
              <CardDescription>{format(parseISO(viewingIncident.date), "MMMM d, yyyy")} - {viewingIncident.issueType}</CardDescription>
            </DialogHeader>
            <div className="space-y-4 py-4 text-sm">
              <div><strong>Description:</strong> <p className="text-muted-foreground whitespace-pre-wrap">{viewingIncident.description}</p></div>
              <div><strong>Your Response:</strong> <p className="text-muted-foreground whitespace-pre-wrap">{viewingIncident.userResponse}</p></div>
              {viewingIncident.partnerResponse && <div><strong>Partner&apos;s Response:</strong> <p className="text-muted-foreground whitespace-pre-wrap">{viewingIncident.partnerResponse}</p></div>}
              <div><strong>Outcome:</strong> <p className="text-muted-foreground whitespace-pre-wrap">{viewingIncident.outcome}</p></div>
              {viewingIncident.learnings && <div><strong>Learnings/Reflections:</strong> <p className="text-muted-foreground whitespace-pre-wrap">{viewingIncident.learnings}</p></div>}
            </div>
            <DialogFooter>
              <DialogClose asChild><Button variant="outline">Close</Button></DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      {incidents.length === 0 ? (
        <Card className="text-center py-10">
          <CardContent>
            <h3 className="text-xl font-semibold">No Incidents Logged Yet</h3>
            <p className="text-muted-foreground mt-2">Start by logging a new communication incident to track your progress.</p>
            <Button onClick={handleAddNew} className="mt-4"><PlusCircle className="mr-2 h-4 w-4" /> Log First Incident</Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {incidents.map(incident => (
            <Card key={incident.id}>
              <CardHeader>
                <CardTitle className="font-headline text-lg truncate">{incident.issueType}</CardTitle>
                <CardDescription>{format(parseISO(incident.date), "MMMM d, yyyy")}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground line-clamp-3 mb-4">{incident.description}</p>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => handleView(incident)}><Eye className="mr-1 h-4 w-4" />View</Button>
                  <Button variant="outline" size="sm" onClick={() => handleEdit(incident)}><Edit className="mr-1 h-4 w-4" />Edit</Button>
                  <Button variant="destructive" size="sm" onClick={() => handleDelete(incident.id)}><Trash2 className="mr-1 h-4 w-4" />Delete</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
