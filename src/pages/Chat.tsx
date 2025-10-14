import React, { useState, useEffect } from 'react';
import { Header } from "@/components/ui/header";
import { Footer } from "@/components/ui/footer";
import { FloatingActionButton } from "@/components/ui/floating-action-button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Send, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { supabase } from "@/integrations/supabase/client";
import { User } from '@supabase/supabase-js';

interface Message {
  id: number;
  sender_id: string;
  content: string;
  created_at: string;
  sender_name: string;
}

const Chat = () => {
  const [user, setUser] = useState<User | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [currentChatPartner, setCurrentChatPartner] = useState<{ id: string; name: string } | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        navigate('/auth');
      } else {
        setUser(user);
      }
    };
    checkUser();
  }, [navigate]);

  useEffect(() => {
    if (user && currentChatPartner) {
      // Fetch messages for the current chat partner
      const fetchMessages = async () => {
        const { data, error } = await supabase
          .from('messages')
          .select('*')
          .or(`sender_id.eq.${user.id},receiver_id.eq.${user.id}`)
          .or(`sender_id.eq.${currentChatPartner.id},receiver_id.eq.${currentChatPartner.id}`)
          .order('created_at', { ascending: true });

        if (error) {
          console.error('Error fetching messages:', error);
        } else {
          // For simplicity, we'll just display all messages involving these two users
          // In a real app, you'd filter for messages specifically between them
          setMessages(data || []);
        }
      };
      fetchMessages();

      // Set up real-time subscription for new messages
      const subscription = supabase
        .channel('messages')
        .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages' }, (payload) => {
          const newMsg = payload.new as Message;
          // Only add if the message is relevant to the current chat
          if ((newMsg.sender_id === user.id && newMsg.receiver_id === currentChatPartner.id) ||
              (newMsg.sender_id === currentChatPartner.id && newMsg.receiver_id === user.id)) {
            setMessages((prevMessages) => [...prevMessages, newMsg]);
          }
        })
        .subscribe();

      return () => {
        supabase.removeChannel(subscription);
      };
    }
  }, [user, currentChatPartner]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !user || !currentChatPartner) return;

    const { error } = await supabase
      .from('messages')
      .insert({
        sender_id: user.id,
        receiver_id: currentChatPartner.id,
        content: newMessage,
        sender_name: user.user_metadata.first_name || user.email, // Placeholder for sender name
      });

    if (error) {
      console.error('Error sending message:', error);
    } else {
      setNewMessage('');
    }
  };

  // Placeholder for chat partners (in a real app, this would come from a database query)
  const chatPartners = [
    { id: 'some-walker-id-1', name: 'Sophie Martin' },
    { id: 'some-owner-id-1', name: 'Marie Dubois' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <Button variant="ghost" onClick={() => navigate(-1)} className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Retour
        </Button>
        <h1 className="text-4xl font-bold text-center mb-8">Messagerie</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Chat List */}
          <Card className="md:col-span-1">
            <CardHeader>
              <CardTitle>Conversations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {chatPartners.map(partner => (
                  <div 
                    key={partner.id} 
                    className={`flex items-center space-x-3 p-3 rounded-md cursor-pointer hover:bg-muted ${currentChatPartner?.id === partner.id ? 'bg-muted' : ''}`}
                    onClick={() => setCurrentChatPartner(partner)}
                  >
                    <Avatar>
                      <AvatarImage src="https://via.placeholder.com/150" alt={partner.name} />
                      <AvatarFallback>{partner.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">{partner.name}</p>
                      <p className="text-sm text-muted-foreground">Dernier message...</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Chat Window */}
          <Card className="md:col-span-2 flex flex-col">
            <CardHeader>
              <CardTitle>{currentChatPartner ? `Conversation avec ${currentChatPartner.name}` : 'Sélectionnez une conversation'}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow flex flex-col">
              <div className="flex-grow overflow-y-auto p-4 border rounded-md mb-4">
                {currentChatPartner ? (
                  messages.length > 0 ? (
                    messages.map((msg) => (
                      <div key={msg.id} className={`flex mb-4 ${msg.sender_id === user?.id ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[70%] p-3 rounded-lg ${msg.sender_id === user?.id ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                          <p className="text-sm font-semibold">{msg.sender_name}</p>
                          <p>{msg.content}</p>
                          <p className="text-xs text-muted-foreground mt-1">{new Date(msg.created_at).toLocaleTimeString()}</p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-center text-muted-foreground">Aucun message dans cette conversation.</p>
                  )
                ) : (
                  <p className="text-center text-muted-foreground">Sélectionnez un contact pour commencer à discuter.</p>
                )}
              </div>
              {currentChatPartner && (
                <form onSubmit={handleSendMessage} className="flex gap-2">
                  <Input
                    type="text"
                    placeholder="Écrivez votre message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    className="flex-grow"
                  />
                  <Button type="submit" disabled={!newMessage.trim()}>
                    <Send className="h-4 w-4" />
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
      <FloatingActionButton />
    </div>
  );
};

export default Chat;

