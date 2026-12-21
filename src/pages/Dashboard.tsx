import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ConsoleLayout } from "@/components/layout/ConsoleLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/StatusBadge";
import { useGitHubConnection } from "@/hooks/useGitHubConnection";
import { useAuth } from "@clerk/clerk-react";

import {
  GitBranch,
  Github,
  Rocket,
  ArrowRight,
  CheckCircle,
  AlertCircle,
  Loader2,
} from "lucide-react";

import axios from "axios";

interface Deployment {
  id: string;
  repoName: string;
  status: "queued" | "building" | "pushing" | "deploying" | "live" | "failed" | "cancelled";
  lastDeployAt: string;
}

export default function Dashboard() {
  const { getToken } = useAuth();
  const { isConnected } = useGitHubConnection();

  const [recentDeployments, setRecentDeployments] = useState<Deployment[]>([]);
  const [user, setUser] = useState<any>(null);
  const [session, setSession] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const sendToken = async () => {
      try {
        const token = await getToken();
        setSession(token);

        if (!token) return;

        console.log(token);

        const res = await fetch("https://run.atlas.in.net/api/me", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();
        setUser(data);
        setLoading(false);
      } catch (err) {
        console.error("Error sending token:", err);
        setLoading(false);
      }
    };

    sendToken();
  }, [getToken]);

  useEffect(() => {
    if (user?.githubUsername) {
      fetchDeployments();
    }
  }, [user?.githubUsername]);

  const fetchDeployments = async () => {
    try {
      const response = await axios.get(
        `https://run.atlas.in.net/deployments/${user?.githubUsername}`
      );

      setRecentDeployments(response.data || []);
    } catch (error) {
      console.error(error);
    }
  };

  const handleConnectGitHub = async () => {
    const res = await fetch("https://run.atlas.in.net/github/install", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${session}`,
      },
    });

    const data = await res.json();

    if (data?.installUrl) {
      window.location.href = data.installUrl;
    }
  };

  if (loading) {
    return (
      <ConsoleLayout name={user?.name} email={user?.email} plan={user?.plan}>
        <div className="flex items-center justify-center py-16">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </ConsoleLayout>
    );
  }

  return (
    <ConsoleLayout name={user?.name} email={user?.email} plan={user?.plan}>
      <div className="space-y-8 animate-fade-in">

        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Welcome back! Here's an overview of your deployments.
          </p>
        </div>

        {/* GitHub Connection */}
        {!user?.githubUsername ? (
          <Card className="border-primary/50 bg-primary/5">
            <CardContent className="flex items-center justify-between py-6">
              <div className="flex items-center gap-4">
                <Github className="h-6 w-6 text-primary" />
                <div>
                  <h3 className="font-semibold">Connect your GitHub account</h3>
                  <p className="text-sm text-muted-foreground">
                    Link your GitHub account to deploy repositories
                  </p>
                </div>
              </div>

              <Button onClick={handleConnectGitHub}>
                Connect GitHub
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        ) : (
          <Card className="border-green-500/50 bg-green-500/5">
            <CardContent className="flex items-center gap-4 py-4">
              <CheckCircle className="h-5 w-5 text-green-500" />
              <div className="flex gap-2">
                <span className="font-medium">Connected as</span>
                <Github className="h-5 w-5 text-primary" />
                <span className="font-mono text-primary">
                  @{user.githubUsername}
                </span>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-sm text-muted-foreground">
                Total Deployments
              </CardTitle>
              <Rocket className="h-6 w-7 text-muted-foreground" />
            </CardHeader>

            <CardContent>
              <div className="text-3xl font-bold">
                {user?.totalDeployments || 0}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-sm text-muted-foreground">
                Live Deployments
              </CardTitle>
              <CheckCircle className="h-6 w-7 text-green-500" />
            </CardHeader>

            <CardContent>
              <div className="text-3xl font-bold text-green-500">
                {user?.liveDeployments || 0}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-sm text-muted-foreground">
                GitHub Status
              </CardTitle>
              <Github className="h-6 w-7 text-muted-foreground" />
            </CardHeader>

            <CardContent>
              {user?.githubUsername ? (
                <span className="text-green-500 font-semibold">Connected</span>
              ) : (
                <span className="text-yellow-500 font-semibold">
                  Not Connected
                </span>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Recent Deployments */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <div>
              <CardTitle>Recent Deployments</CardTitle>
              <CardDescription>Your latest deployment activity</CardDescription>
            </div>

            <Button variant="outline" asChild>
              <Link to="/deployments">View all</Link>
            </Button>
          </CardHeader>
          <CardContent>
            {recentDeployments.length === 0 ? (
              <div className="flex flex-col items-center py-8 text-center">
                <AlertCircle className="h-8 w-8 text-muted-foreground mb-3" />
                <p className="text-muted-foreground">No deployments yet</p>
              </div>
            ) : (
              <div className="space-y-3">
                {recentDeployments.map((deployment) => (
                  <div
                    key={deployment.id}
                    className="flex items-center justify-between border rounded-lg p-4"
                  >
                    <div className="flex items-center gap-3">
                      <GitBranch className="h-4 w-4 text-muted-foreground" />
                      <span className="font-mono text-sm">
                        {deployment.repoName}
                      </span>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="text-sm text-muted-foreground">
                        {new Date(
                          deployment.lastDeployAt
                        ).toLocaleDateString()}
                      </span>

                      <StatusBadge status={deployment.status} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        {isConnected && (
          <div className="flex gap-4">
            <Button asChild>
              <Link to="/repositories">
                <GitBranch className="mr-2 h-4 w-4" />
                Browse Repositories
              </Link>
            </Button>

            <Button variant="outline" asChild>
              <Link to="/deployments">
                <Rocket className="mr-2 h-4 w-4" />
                View Deployments
              </Link>
            </Button>
          </div>
        )}
      </div>
    </ConsoleLayout>
  );
}