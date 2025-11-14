import { useState } from 'react';
import FODAQuestionnaire from './components/FODAQuestionnaire';
import FODAResults from './components/FODAResults';
import MatchingRecommendations from './components/MatchingRecommendations';
import type { FODAProfile } from './types';

type Step = 'questionnaire' | 'results' | 'matching';

function App() {
  const [currentStep, setCurrentStep] = useState<Step>('questionnaire');
  const [profile, setProfile] = useState<FODAProfile | null>(null);
  const [userId] = useState('user-' + Math.random().toString(36).substr(2, 9));

  const handleQuestionnaireComplete = (newProfile: FODAProfile) => {
    setProfile(newProfile);
    setCurrentStep('results');
  };

  const handleResultsContinue = () => {
    setCurrentStep('matching');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <h1 className="text-2xl font-bold text-blue-600">GLOWEX</h1>
          <p className="text-sm text-gray-600">Red Social Educativa</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="py-8">
        {currentStep === 'questionnaire' && (
          <FODAQuestionnaire
            userId={userId}
            onComplete={handleQuestionnaireComplete}
          />
        )}

        {currentStep === 'results' && profile && (
          <FODAResults
            profile={profile}
            onContinue={handleResultsContinue}
          />
        )}

        {currentStep === 'matching' && (
          <MatchingRecommendations userId={userId} />
        )}
      </main>
    </div>
  );
}

export default App;
