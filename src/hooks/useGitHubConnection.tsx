import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';

interface GitHubConnection {
  id: string;
  github_username: string;
  github_user_id: number;
  installation_id: number | null;
  connected_at: string;
}

export function useGitHubConnection() {
  const { user } = useAuth();
  const [connection, setConnection] = useState<GitHubConnection | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchConnection();
    } else {
      setConnection(null);
      setLoading(false);
    }
  }, [user]);

  const fetchConnection = async () => {
    if (!user) return;
    
    setLoading(true);
    const { data, error } = await supabase
      .from('github_connections')
      .select('id, github_username, github_user_id, installation_id, connected_at')
      .eq('user_id', user.id)
      .maybeSingle();
    
    if (!error && data) {
      setConnection(data);
    }
    setLoading(false);
  };

  const disconnect = async () => {
    if (!user || !connection) return;
    
    await supabase
      .from('github_connections')
      .delete()
      .eq('user_id', user.id);
    
    setConnection(null);
  };

  return {
    connection,
    loading,
    isConnected: !!connection,
    disconnect,
    refetch: fetchConnection,
  };
}
