import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { useTheme } from "next-themes";
import { toast } from "sonner";
import { User as UserIcon, Mail, Moon, Sun, Bell, Shield, LogOut } from "lucide-react";

export default function Profile() {
  const { user, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    bio: user?.bio || "",
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Profile updated successfully!");
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Profile & Settings</h1>
        <p className="text-muted-foreground">Manage your account details and preferences.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column - User Overview */}
        <div className="space-y-6">
          <Card className="shadow-sm">
            <CardContent className="p-6 text-center">
              <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden border-4 border-background shadow-lg relative group">
                <img src={user?.avatarUrl} alt={user?.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/50 hidden group-hover:flex items-center justify-center cursor-pointer transition-colors">
                  <span className="text-xs text-white font-medium">Change</span>
                </div>
              </div>
              <h2 className="text-2xl font-bold">{user?.name}</h2>
              <p className="text-muted-foreground">{user?.email}</p>
              
              <div className="mt-6 pt-6 border-t border-border/50 grid grid-cols-2 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold text-primary">{user?.streak}</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium">Day Streak</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-primary">{user?.certificatesEarned}</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium">Certificates</p>
                </div>
              </div>
              <div className="mt-6 text-xs text-muted-foreground">
                Member since {user?.joined}
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm border-destructive/20">
            <CardContent className="p-6">
              <Button variant="destructive" className="w-full" onClick={logout}>
                <LogOut className="w-4 h-4 mr-2" /> Sign Out
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Forms & Settings */}
        <div className="lg:col-span-2 space-y-6">
          
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <UserIcon className="w-5 h-5 text-primary" /> Personal Information
              </CardTitle>
              <CardDescription>Update your personal details and bio.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSave} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input 
                      id="name" 
                      value={formData.name} 
                      onChange={e => setFormData({...formData, name: e.target.value})} 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input 
                      id="email" 
                      type="email" 
                      value={formData.email} 
                      onChange={e => setFormData({...formData, email: e.target.value})} 
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="bio">Bio</Label>
                  <Textarea 
                    id="bio" 
                    rows={4}
                    value={formData.bio}
                    onChange={e => setFormData({...formData, bio: e.target.value})}
                    placeholder="Tell us a little about yourself..."
                    className="resize-none"
                  />
                  <p className="text-xs text-muted-foreground">Brief description for your public profile.</p>
                </div>

                <div className="flex justify-end pt-2">
                  <Button type="submit">Save Changes</Button>
                </div>
              </form>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary" /> Preferences
              </CardTitle>
              <CardDescription>Manage your app settings and notifications.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-base">Appearance</Label>
                  <p className="text-sm text-muted-foreground">Toggle between light and dark themes.</p>
                </div>
                <div className="flex items-center gap-2">
                  <Sun className={`w-4 h-4 ${theme === 'light' ? 'text-primary' : 'text-muted-foreground'}`} />
                  <Switch 
                    checked={theme === 'dark'} 
                    onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')} 
                  />
                  <Moon className={`w-4 h-4 ${theme === 'dark' ? 'text-primary' : 'text-muted-foreground'}`} />
                </div>
              </div>

              <div className="w-full h-px bg-border/50" />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-base">Email Notifications</Label>
                  <p className="text-sm text-muted-foreground">Receive updates about new courses and deadlines.</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="w-full h-px bg-border/50" />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-base">Study Reminders</Label>
                  <p className="text-sm text-muted-foreground">Daily prompts to maintain your learning streak.</p>
                </div>
                <Switch defaultChecked />
              </div>

            </CardContent>
          </Card>
        </div>

      </div>
    </div>
  );
}
