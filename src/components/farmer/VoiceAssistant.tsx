import { useState, useRef, useCallback, useEffect } from 'react';
import { Mic, MicOff, Volume2, Square, Trash2, Sparkles } from 'lucide-react';
import { useI18n } from '../../i18n';
import { MARKET_PRICES, CROP_SUGGESTED_PRICES, DEMAND_POINTS } from '../../data';
import type { CropName } from '../../types';

type VoiceState = 'idle' | 'listening' | 'processing' | 'result';

interface Exchange {
  userText: string;
  response: string;
}

const CROPS: CropName[] = ['Tomato', 'Potato', 'Onion', 'Wheat', 'Rice'];

function matchCrop(text: string): CropName | null {
  const lower = text.toLowerCase();
  const hindiMap: Record<string, CropName> = {
    'टमाटर': 'Tomato',
    'आलू': 'Potato',
    'प्याज': 'Onion',
    'गेहूं': 'Wheat',
    'चावल': 'Rice',
    'बासमती': 'Rice',
  };
  for (const [hi, crop] of Object.entries(hindiMap)) {
    if (text.includes(hi)) return crop;
  }
  for (const crop of CROPS) {
    if (lower.includes(crop.toLowerCase())) return crop;
  }
  return null;
}

function isPriceQuery(text: string): boolean {
  const lower = text.toLowerCase();
  return (
    lower.includes('price') ||
    lower.includes('rate') ||
    lower.includes('rate') ||
    lower.includes('cost') ||
    lower.includes('how much') ||
    text.includes('भाव') ||
    text.includes('दाम') ||
    text.includes('कीमत') ||
    text.includes('दर')
  );
}

function isDemandQuery(text: string): boolean {
  const lower = text.toLowerCase();
  return (
    lower.includes('demand') ||
    lower.includes('where') ||
    lower.includes('sell') ||
    lower.includes('buyer') ||
    text.includes('मांग') ||
    text.includes('कहाँ') ||
    text.includes('बेच') ||
    text.includes('खरीदार')
  );
}

function isListingQuery(text: string): boolean {
  const lower = text.toLowerCase();
  return (
    lower.includes('list') ||
    lower.includes('sell') ||
    lower.includes('upload') ||
    text.includes('लिस्ट') ||
    text.includes('बेच') ||
    text.includes('डाल')
  );
}

function generateResponse(text: string, lang: 'en' | 'hi'): string {
  const crop = matchCrop(text);

  if (isPriceQuery(text) && crop) {
    const price = MARKET_PRICES.find((p) => p.crop === crop);
    const range = CROP_SUGGESTED_PRICES[crop];
    if (price && range) {
      if (lang === 'hi') {
        return `आज ${crop} का भाव ₹${price.pricePerKg} प्रति किलो है। एआई अनुशंसित दायरा ₹${range.low}–₹${range.high} प्रति किलो है।`;
      }
      return `Today's ${crop} price is ₹${price.pricePerKg}/kg. The AI recommended range is ₹${range.low}–₹${range.high}/kg.`;
    }
  }

  if (isDemandQuery(text) && crop) {
    const points = DEMAND_POINTS.filter((d) => d.crop === crop && d.demand === 'HIGH');
    if (points.length > 0) {
      const locations = points.map((p) => p.location).join(', ');
      if (lang === 'hi') {
        return `${crop} की मांग ${locations} में बहुत अधिक है। वहाँ अच्छा भाव मिलेगा।`;
      }
      return `Demand for ${crop} is HIGH in ${locations}. You can get a good price there.`;
    }
    const medPoints = DEMAND_POINTS.filter((d) => d.crop === crop);
    if (medPoints.length > 0) {
      if (lang === 'hi') {
        return `${crop} की मांग मध्यम है। अपनी फसल लिस्ट करें और खरीदार खुद संपर्क करेंगे।`;
      }
      return `Demand for ${crop} is moderate. List your crop and buyers will reach out.`;
    }
  }

  if (isListingQuery(text)) {
    if (lang === 'hi') {
      return 'अपनी फसल लिस्ट करने के लिए "List Your Crop" पर जाएँ। एआई आपकी फसल की गुणवत्ता जाँचेगा और उचित भाव सुझाएगा।';
    }
    return 'Go to "List Your Crop" to list your produce. AI will grade your crop quality and suggest a fair price.';
  }

  if (isPriceQuery(text) && !crop) {
    if (lang === 'hi') {
      return 'किस फसल का भाव जानना चाहते हैं? टमाटर, आलू, प्याज, गेहूं, या चावल?';
    }
    return 'Which crop price would you like to know? Tomato, Potato, Onion, Wheat, or Rice?';
  }

  if (lang === 'hi') {
    return 'मैं फसल भाव, मांग, और लिस्टिंग में मदद कर सकता हूँ। जैसे: "आज टमाटर का भाव क्या है?" या "टमाटर कहाँ बेचें?"';
  }
  return 'I can help with crop prices, demand, and listing. Try: "What is today\'s tomato price?" or "Where should I sell tomatoes?"';
}

export default function VoiceAssistant() {
  const { lang, t } = useI18n();
  const [voiceState, setVoiceState] = useState<VoiceState>('idle');
  const [recognizedText, setRecognizedText] = useState('');
  const [response, setResponse] = useState('');
  const [history, setHistory] = useState<Exchange[]>([]);
  const [error, setError] = useState('');
  const recognitionRef = useRef<any>(null);

  const isHindi = lang === 'hi';

  const stopRecognition = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      recognitionRef.current = null;
    }
    setVoiceState((prev) => (prev === 'listening' ? 'idle' : prev));
  }, []);

  const speak = useCallback(
    (text: string) => {
      if (!('speechSynthesis' in window)) return;
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = isHindi ? 'hi-IN' : 'en-IN';
      utterance.rate = 0.9;
      const voices = window.speechSynthesis.getVoices();
      const match = voices.find((v) => v.lang.startsWith(isHindi ? 'hi' : 'en'));
      if (match) utterance.voice = match;
      window.speechSynthesis.speak(utterance);
    },
    [isHindi],
  );

  const handleStart = useCallback(() => {
    setError('');
    setRecognizedText('');
    setResponse('');

    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setError(t('voice.notSupported'));
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = isHindi ? 'hi-IN' : 'en-IN';
    recognition.interimResults = true;
    recognition.continuous = false;

    recognition.onstart = () => {
      setVoiceState('listening');
    };

    recognition.onresult = (event: any) => {
      let interim = '';
      let final = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          final += transcript;
        } else {
          interim += transcript;
        }
      }
      if (final) {
        setRecognizedText(final);
        setVoiceState('processing');
        setTimeout(() => {
          const resp = generateResponse(final, lang);
          setResponse(resp);
          setHistory((prev) => [...prev, { userText: final, response: resp }]);
          setVoiceState('result');
        }, 800);
      } else if (interim) {
        setRecognizedText(interim);
      }
    };

    recognition.onerror = (event: any) => {
      if (event.error === 'no-speech') {
        setError(isHindi ? 'कुछ सुनाई नहीं दिया। फिर कोशिश करें।' : 'No speech detected. Please try again.');
      } else if (event.error === 'not-allowed') {
        setError(isHindi ? 'माइक अनुमति दें।' : 'Please allow microphone access.');
      } else {
        setError(event.error || 'Recognition error');
      }
      setVoiceState('idle');
    };

    recognition.onend = () => {
      setVoiceState((prev) => (prev === 'listening' ? 'idle' : prev));
      recognitionRef.current = null;
    };

    recognitionRef.current = recognition;
    recognition.start();
  }, [isHindi, lang, t]);

  const handleClear = useCallback(() => {
    setRecognizedText('');
    setResponse('');
    setHistory([]);
    setError('');
    setVoiceState('idle');
  }, []);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  return (
    <div className="space-y-6 pb-4 max-w-2xl mx-auto">
      <div>
        <h1 className="text-2xl font-extrabold text-stone-900">{t('voice.title')}</h1>
        <p className="text-stone-500 mt-1">{t('voice.subtitle')}</p>
      </div>

      {/* Mic button */}
      <div className="card p-8 flex flex-col items-center gap-4">
        <button
          onClick={voiceState === 'listening' ? stopRecognition : handleStart}
          className={`relative w-24 h-24 rounded-full flex items-center justify-center transition-all ${
            voiceState === 'listening'
              ? 'bg-red-500 text-white shadow-lg shadow-red-500/30'
              : 'bg-brand-600 text-white hover:bg-brand-700 shadow-lg shadow-brand-600/30'
          }`}
        >
          {voiceState === 'listening' && (
            <span className="pulse-ring absolute inset-0 rounded-full" />
          )}
          {voiceState === 'listening' ? (
            <MicOff className="w-10 h-10 relative z-10" />
          ) : (
            <Mic className="w-10 h-10 relative z-10" />
          )}
        </button>

        <p className="text-lg font-semibold text-stone-700">
          {voiceState === 'listening'
            ? t('voice.listening')
            : voiceState === 'processing'
              ? t('voice.processing')
              : isHindi
                ? t('voice.tapToSpeakHi')
                : t('voice.tapToSpeak')}
        </p>

        {voiceState === 'listening' && (
          <button onClick={stopRecognition} className="btn-outline text-sm">
            <Square className="w-4 h-4" /> {t('voice.stop')}
          </button>
        )}
      </div>

      {/* Error */}
      {error && (
        <div className="card p-4 border-red-200 bg-red-50">
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}

      {/* Recognized text */}
      {recognizedText && (
        <div className="card p-5 animate-fade-in">
          <p className="text-xs font-semibold text-stone-400 uppercase tracking-wide mb-2">
            {t('voice.youSaid')}
          </p>
          <p className="text-stone-800 font-medium text-lg">"{recognizedText}"</p>
        </div>
      )}

      {/* Response */}
      {response && voiceState === 'result' && (
        <div className="card p-5 border-brand-200 bg-brand-50 animate-fade-in">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-brand-600 text-white flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <p className="text-xs font-semibold text-brand-600 uppercase tracking-wide mb-1">
                {t('voice.assistant')}
              </p>
              <p className="text-stone-800 font-medium">{response}</p>
            </div>
            <button
              onClick={() => speak(response)}
              className="w-10 h-10 rounded-full bg-white border border-brand-200 text-brand-600 flex items-center justify-center hover:bg-brand-100 transition-colors flex-shrink-0"
              title={isHindi ? 'सुनें' : 'Listen'}
            >
              <Volume2 className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* Placeholder */}
      {!recognizedText && !error && voiceState === 'idle' && (
        <div className="card p-8 text-center">
          <p className="text-stone-400">
            {isHindi ? t('voice.placeholderHi') : t('voice.placeholder')}
          </p>
        </div>
      )}

      {/* History */}
      {history.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-stone-900">{isHindi ? 'इतिहास' : 'History'}</h3>
            <button onClick={handleClear} className="text-sm text-stone-400 hover:text-red-500 flex items-center gap-1">
              <Trash2 className="w-4 h-4" /> {t('voice.clear')}
            </button>
          </div>
          {history.slice(-5).reverse().map((ex, i) => (
            <div key={i} className="card p-4 space-y-2">
              <div>
                <p className="text-xs text-stone-400 font-medium">{t('voice.youSaid')}</p>
                <p className="text-stone-700 text-sm">"{ex.userText}"</p>
              </div>
              <div className="flex items-start gap-2">
                <div className="flex-1">
                  <p className="text-xs text-brand-600 font-medium">{t('voice.assistant')}</p>
                  <p className="text-stone-700 text-sm">{ex.response}</p>
                </div>
                <button
                  onClick={() => speak(ex.response)}
                  className="w-8 h-8 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center hover:bg-brand-100 transition-colors flex-shrink-0"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Example prompts */}
      <div className="card p-4">
        <p className="text-sm font-semibold text-stone-600 mb-2">
          {isHindi ? 'उदाहरण प्रश्न:' : 'Example prompts:'}
        </p>
        <div className="flex flex-wrap gap-2">
          {isHindi ? (
            <>
              <span className="badge bg-stone-100 text-stone-600">"आज टमाटर का भाव क्या है?"</span>
              <span className="badge bg-stone-100 text-stone-600">"टमाटर कहाँ बेचें?"</span>
              <span className="badge bg-stone-100 text-stone-600">"फसल कैसे लिस्ट करें?"</span>
            </>
          ) : (
            <>
              <span className="badge bg-stone-100 text-stone-600">"Today's tomato price?"</span>
              <span className="badge bg-stone-100 text-stone-600">"Where to sell tomatoes?"</span>
              <span className="badge bg-stone-100 text-stone-600">"How to list my crop?"</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
