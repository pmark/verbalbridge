
"use client";

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import React, { useEffect } from 'react';
import {
  BotMessageSquare,
  BrainCircuit,
  ClipboardList,
  IterationCcw,
  LayoutDashboard,
  Users,
  Settings as SettingsIcon,
  Star,
  LogOut,
  Lock,
  Unlock,
} from 'lucide-react';

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
  useSidebar,
} from '@/components/ui/sidebar';
import { Logo } from '@/components/logo';
import { ThemeToggle } from '@/components/theme-toggle';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from '@/contexts/auth-context';
import { signOut } from '@/lib/firebase/auth';
import { useToast } from '@/hooks/use-toast';
import { APP_NAME } from '@/lib/constants';

const baseNavItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, premium: false },
  { href: '/message-suggestion', label: 'Message Suggestion', icon: BotMessageSquare, premium: false },
  { href: '/nvc-translator', label: 'NVC Translator', icon: IterationCcw, premium: false },
  { href: '/emotional-analyzer', label: 'Emotional Analyzer', icon: BrainCircuit, premium: true },
  { href: '/incident-tracking', label: 'Incident Journal', icon: ClipboardList, premium: true },
  { href: '/profiles', label: 'Profiles', icon: Users, premium: false },
  { href: '/premium', label: 'Go Premium', icon: Star, premium: false },
];

function AppSidebar() {
  const pathname = usePathname();
  const { state } = useSidebar();
  const isCollapsed = state === 'collapsed';
  const { user } = useAuth();

  const navItems = baseNavItems.map(item => {
    const isLocked = item.premium && !user?.isPremium;
    return {
      ...item,
      icon: isLocked ? Lock : item.icon,
      label: isLocked ? `${item.label} (Premium)` : item.label,
      disabled: isLocked,
      href: isLocked && item.href !== '/premium' ? '/premium' : item.href, // Redirect locked to premium page
    };
  });

  return (
    <Sidebar variant="sidebar" collapsible="icon">
      <SidebarHeader>
        <Logo collapsed={isCollapsed} />
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href + (item.disabled ? '-disabled' : '')}>
              <Link href={item.disabled && item.href !== '/premium' ? '/premium' : item.href} legacyBehavior passHref>
                <SidebarMenuButton
                  isActive={!item.disabled && (pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href)))}
                  tooltip={item.label}
                  disabled={item.disabled && item.href !== '/premium'}
                  className={item.disabled && item.href !== '/premium' ? 'opacity-50 cursor-not-allowed hover:bg-transparent' : ''}
                  asChild
                >
                  <a>
                    <item.icon />
                    <span>{item.label}</span>
                  </a>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="items-center">
        <Separator className={isCollapsed ? "my-2" : "my-4"}/>
         <div className={isCollapsed ? "hidden" : "flex flex-col items-center gap-2 w-full p-2"}>
           <p className="text-xs text-muted-foreground">© 2024 {APP_NAME}</p>
         </div>
      </SidebarFooter>
    </Sidebar>
  );
}

function UserNav() {
  const { user, firebaseUser } = useAuth();
  const { toast } = useToast();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await signOut();
      toast({ title: "Logged Out", description: "You have been successfully logged out." });
      router.push('/auth/login');
    } catch (error) {
      toast({ variant: "destructive", title: "Logout Failed", description: "Could not log you out. Please try again." });
    }
  };

  if (!firebaseUser) { // Or !user if you prefer waiting for Firestore profile
    return null; // Or login button, but AppLayout handles redirect
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-8 w-8 rounded-full">
          <Avatar className="h-8 w-8">
            <AvatarImage src={firebaseUser.photoURL || `https://placehold.co/100x100.png?text=${user?.displayName?.[0] || 'U'}`} alt={user?.displayName || "User"} data-ai-hint="user avatar" />
            <AvatarFallback>{user?.displayName?.[0] || firebaseUser.email?.[0] || 'U'}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">{user?.displayName || firebaseUser.displayName || "User"}</p>
            <p className="text-xs leading-none text-muted-foreground">
              {firebaseUser.email}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {user?.isPremium && (
           <DropdownMenuItem disabled className="text-yellow-500">
             <Star className="mr-2 h-4 w-4 fill-yellow-400" />
             <span>Premium Member</span>
           </DropdownMenuItem>
        )}
        {!user?.isPremium && (
           <DropdownMenuItem onClick={() => router.push('/premium')}>
             <Unlock className="mr-2 h-4 w-4" />
             <span>Upgrade to Premium</span>
           </DropdownMenuItem>
        )}
        <DropdownMenuItem onClick={() => router.push('/profiles')}>
          <SettingsIcon className="mr-2 h-4 w-4" />
          <span>Settings (Profiles)</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleLogout}>
          <LogOut className="mr-2 h-4 w-4" />
          <span>Log out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}


export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { firebaseUser, isLoading, user } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const { toast } = useToast(); // Initialize toast here

  useEffect(() => {
    if (!isLoading && !firebaseUser) {
      router.push('/auth/login');
    }
  }, [firebaseUser, isLoading, router]);

  // Gating for premium features
   useEffect(() => {
    if (!isLoading && user) { // Check user, not just firebaseUser, to ensure isPremium is loaded
      const currentNavItem = baseNavItems.find(item => pathname.startsWith(item.href) && item.href !== '/dashboard');
      if (currentNavItem?.premium && !user.isPremium) {
        toast({
          title: "Premium Feature",
          description: `The feature '${currentNavItem.label}' requires a premium subscription.`,
          variant: "default",
        });
        router.push('/premium');
      }
    }
  }, [user, isLoading, router, pathname, toast]);


  if (isLoading || !firebaseUser) {
    // AuthProvider already shows a loader, or this will show if navigation happens too fast.
    // Or you could return a full-page loader here.
    return null; 
  }
  
  return (
    <SidebarProvider defaultOpen={true}>
      <AppSidebar />
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
          <SidebarTrigger className="md:hidden" />
          <div className="flex-1">
            {/* Optional: Breadcrumbs or page title can go here */}
          </div>
          <ThemeToggle />
          <UserNav />
        </header>
        <main className="flex-1 flex-col gap-4 p-4 sm:p-6 md:gap-8">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
