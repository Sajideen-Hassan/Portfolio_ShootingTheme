import { useState } from 'react';
import { LandingPage } from './components/landing-page';
import { ProfilePage } from './components/profile-page';

export default function App() {
  const [gameCompleted, setGameCompleted] = useState(false);

  return (
    <div className="min-h-screen bg-black">
      {!gameCompleted ? (
        <LandingPage onComplete={() => setGameCompleted(true)} />
      ) : (
        <ProfilePage />
      )}
    </div>
  );
}
