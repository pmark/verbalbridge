import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { APP_NAME } from "@/lib/constants";
import { Lightbulb, MessageCircleHeart, Zap } from "lucide-react";
import Image from "next/image";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Welcome to {APP_NAME}!</CardTitle>
          <CardDescription className="text-lg">
            Your AI companion for fostering healthier, more empathetic communication with your partner.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <p>
            Navigate through the tools in the sidebar to get started. Whether you need help crafting a message,
            understanding past interactions, or simply want to build better communication habits, {APP_NAME} is here to assist.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex flex-col items-center text-center p-4">
              <Image src="https://placehold.co/600x400.png" alt="Couple communicating" width={600} height={400} className="rounded-lg mb-4 shadow-md" data-ai-hint="communication relationship" />
              <h3 className="font-headline text-xl mb-2">Bridge the Gap</h3>
              <p className="text-muted-foreground">
                Turn misunderstandings into moments of connection and growth.
              </p>
            </div>
            <div className="flex flex-col items-center text-center p-4">
               <Image src="https://placehold.co/600x400.png" alt="AI helping with communication" width={600} height={400} className="rounded-lg mb-4 shadow-md" data-ai-hint="technology support" />
              <h3 className="font-headline text-xl mb-2">AI-Powered Insights</h3>
              <p className="text-muted-foreground">
                Leverage cutting-edge AI to enhance your communication skills effectively.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium font-headline">
              Message Crafting
            </CardTitle>
            <MessageCircleHeart className="h-5 w-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">NVC Tools</div>
            <p className="text-xs text-muted-foreground">
              Use NVC Translator & AI Message Suggester.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium font-headline">
              Reflect & Learn
            </CardTitle>
            <Lightbulb className="h-5 w-5 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Gain Perspective</div>
            <p className="text-xs text-muted-foreground">
              Analyze emotions & track incidents.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium font-headline">
              Personalize
            </CardTitle>
            <Zap className="h-5 w-5 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Tailor Your Experience</div>
            <p className="text-xs text-muted-foreground">
              Set up your communication profiles.
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Quick Start</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc list-inside space-y-2">
            <li>Explore <span className="font-semibold text-primary">Message Suggestion</span> to draft compassionate conversation starters.</li>
            <li>Use the <span className="font-semibold text-primary">NVC Translator</span> to rephrase your thoughts constructively.</li>
            <li>Reflect on past conversations with the <span className="font-semibold text-accent">Emotional Analyzer</span>.</li>
            <li>Keep a <span className="font-semibold text-accent">Incident Journal</span> to track patterns and progress.</li>
            <li>Set up your <span className="font-semibold text-destructive">Profiles</span> for personalized AI assistance.</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
