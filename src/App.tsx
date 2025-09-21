import React, { useState } from 'react';
import { Gift, Star, Sparkles } from 'lucide-react';
import Roulette from './components/Roulette';
import ResultModal from './components/ResultModal';

// === Weekly cooldown settings ===
const WEEK_MS = 7 * 24 * 60 * 60 * 1000;
const LS_KEY = 'jidixeed:lastSpinAt';

function getLastSpinTs(): number | null {
  try {
    const v = localStorage.getItem(LS_KEY);
    return v ? Number(v) : null;
  } catch {
    return null;
  }
}

function setLastSpinNow() {
  try {
    localStorage.setItem(LS_KEY, String(Date.now()));
  } catch {}
}

function isCooldownOver(now: number, last: number | null): boolean {
  if (!last) return true;
  return now - last >= WEEK_MS;
}

interface SpinResult {
  prize: string;
  type: 'discount' | 'nothing';
  percentage?: number;
}

function App() {
  const [isSpinning, setIsSpinning] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [result, setResult] = useState<SpinResult | null>(null);
  const [canSpin, setCanSpin] = useState(true);

  // При монтировании проверяем, можно ли крутить
  React.useEffect(() => {
    const last = getLastSpinTs();
    const ok = isCooldownOver(Date.now(), last);
    setCanSpin(ok);
  }, []);

  const nextAvailable = React.useMemo(() => {
    const last = getLastSpinTs();
    if (!last) return null;
    const next = last + WEEK_MS;
    return next;
  }, [isSpinning, showResult]);

  const handleSpin = () => {
    if (!canSpin || isSpinning) return;

    setIsSpinning(true);

    // Симуляция длительности спина
    setTimeout(() => {
      const prizes = [
        { prize: '10% скидка', type: 'discount' as const, percentage: 10, weight: 25 },
        { prize: '20% скидка', type: 'discount' as const, percentage: 20, weight: 20 },
        { prize: '50% скидка', type: 'discount' as const, percentage: 50, weight: 5 },
        { prize: 'Ничего не выиграли', type: 'nothing' as const, weight: 50 }
      ];

      // Weighted random selection
      const totalWeight = prizes.reduce((sum, prize) => sum + prize.weight, 0);
      let random = Math.random() * totalWeight;

      let selectedPrize = prizes[0];
      for (const prize of prizes) {
        if (random < prize.weight) {
          selectedPrize = prize;
          break;
        }
        random -= prize.weight;
      }

      const spinResult: SpinResult = {
        prize: selectedPrize.prize,
        type: selectedPrize.type,
        percentage: selectedPrize.percentage
      };

      setResult(spinResult);
      setIsSpinning(false);
      setShowResult(true);
      setCanSpin(false);

      // Сохраняем время последнего спина
      setLastSpinNow();
    }, 3000);
  };

  const handleCloseModal = () => {
    setShowResult(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-black relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-violet-600 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-cyan-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-4000"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-violet-500 to-purple-600 rounded-full mb-6 shadow-2xl shadow-violet-500/25">
            <Gift className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 bg-gradient-to-r from-yellow-200 to-pink-200 bg-clip-text text-transparent">
            Рулетка скидок
          </h1>
          <p className="text-xl text-purple-200 max-w-md mx-auto leading-relaxed">
            Крутите рулетку и получайте скидки до 50%!
          </p>
        </div>

        {/* Roulette Section */}
        <div className="max-w-4xl mx-auto">
          <Roulette isSpinning={isSpinning} onSpinComplete={() => {}} />

          {/* Spin Button */}
          <div className="text-center mt-12">
            <button
              onClick={handleSpin}
              disabled={!canSpin || isSpinning}
              className={`
                px-12 py-4 text-xl font-bold rounded-full shadow-2xl transform transition-all duration-300
                ${canSpin && !isSpinning 
                  ? 'bg-gradient-to-r from-violet-600 to-purple-700 hover:from-violet-700 hover:to-purple-800 text-white hover:scale-105 hover:shadow-violet-500/50 active:scale-95' 
                  : 'bg-gray-700 text-gray-400 cursor-not-allowed'
                }
              `}
            >
              {isSpinning ? (
                <div className="flex items-center gap-3">
                  <Sparkles className="w-6 h-6 animate-spin" />
                  Крутим...
                </div>
              ) : canSpin ? (
                <div className="flex items-center gap-3">
                  <Star className="w-6 h-6" />
                  Крутить рулетку
                </div>
              ) : (
                'Следующий спин через неделю'
              )}
            </button>

            {/* Подсказка о времени доступности */}
            {!canSpin && nextAvailable && (
              <p className="mt-3 text-sm text-slate-400">
                Повторно можно крутить после: {new Date(nextAvailable).toLocaleString()}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Result Modal */}
      {showResult && result && (
        <ResultModal 
          result={result}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}

export default App;
