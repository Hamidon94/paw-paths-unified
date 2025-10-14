import React, { useState } from 'react';
import { Header } from "@/components/ui/header";
import { Footer } from "@/components/ui/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useNavigate, useParams } from 'react-router-dom';
import { supabase } from "@/integrations/supabase/client";
import { Star } from 'lucide-react';

const ReviewSystem = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [comment, setComment] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    // Get booking details
    const { data: booking } = await supabase
      .from('bookings')
      .select('walker_id, owner_id')
      .eq('id', bookingId)
      .single();

    if (!booking) return;

    const reviewData = {
      booking_id: bookingId,
      reviewer_id: user.id,
      reviewee_id: booking.walker_id,
      rating,
      comment
    };

    const { error } = await supabase
      .from('reviews')
      .insert(reviewData);

    if (error) {
      alert('Erreur lors de l\'envoi de l\'avis: ' + error.message);
    } else {
      // Update walker's average rating
      const { data: reviews } = await supabase
        .from('reviews')
        .select('rating')
        .eq('reviewee_id', booking.walker_id);

      if (reviews) {
        const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
        await supabase
          .from('walker_profiles')
          .update({
            average_rating: avgRating,
            total_reviews: reviews.length
          })
          .eq('id', booking.walker_id);
      }

      alert('Merci pour votre avis!');
      navigate('/dashboard/owner');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-background to-muted/20">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-24">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-4xl font-bold mb-8 bg-gradient-primary bg-clip-text text-transparent">
            Laisser un avis
          </h1>

          <Card>
            <CardHeader>
              <CardTitle>Évaluez votre expérience</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Note *</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoveredRating(star)}
                        onMouseLeave={() => setHoveredRating(0)}
                        className="transition-transform hover:scale-110"
                      >
                        <Star
                          className={`h-10 w-10 ${
                            star <= (hoveredRating || rating)
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-gray-300'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {rating === 0 && 'Cliquez pour noter'}
                    {rating === 1 && 'Très insatisfait'}
                    {rating === 2 && 'Insatisfait'}
                    {rating === 3 && 'Correct'}
                    {rating === 4 && 'Satisfait'}
                    {rating === 5 && 'Excellent'}
                  </p>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Commentaire</label>
                  <Textarea
                    placeholder="Partagez votre expérience avec ce promeneur..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    rows={6}
                  />
                </div>

                <div className="flex gap-4">
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => navigate('/dashboard/owner')}
                  >
                    Annuler
                  </Button>
                  <Button 
                    type="submit" 
                    className="flex-1"
                    disabled={rating === 0}
                  >
                    Publier l'avis
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ReviewSystem;
