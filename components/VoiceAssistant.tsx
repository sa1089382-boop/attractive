
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, MicOff, Command, Navigation, Moon, Sun } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const VoiceAssistant: React.FC = () => {
  const { navigateTo, toggleTheme, theme } = useApp();
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [feedback, setFeedback] = useState('');
  const [isSupported, setIsSupported] = useState(true);

  // Web Speech API
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onstart = () => {
        setIsListening(true);
        setFeedback('Listening...');
      };

      recognitionRef.current.onresult = (event: any) => {
        const current = event.resultIndex;
        const transcriptText = event.results[current][0].transcript;
        setTranscript(transcriptText);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
        // Use the current transcript state since onend fires after onresult updates
        // However, state might be stale in closure, so we use the transcriptText from event ideally,
        // but since we can't access event here easily, we rely on the side effect or check state carefully.
        // Better approach: Trigger command in useEffect when transcript updates and listening stops? 
        // Or just let user see it.
        // For robustness, we'll try to execute command if we have a transcript
        
        // Note: We're deferring execution slightly to let state settle
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error('Speech recognition error', event.error);
        setIsListening(false);
        setFeedback('Error. Try again.');
      };
    } else {
      setIsSupported(false);
    }
  }, []);

  // Watch for listening to stop and then execute command if we have a transcript
  useEffect(() => {
    if (!isListening && transcript) {
        handleCommand(transcript);
    }
  }, [isListening, transcript]);

  const handleCommand = (cmdText: string) => {
    const cmd = cmdText.toLowerCase();
    
    setFeedback('Processing...');
    
    setTimeout(() => {
        if (cmd.includes('home') || cmd.includes('go back')) {
            navigateTo('home');
            setFeedback('Navigating Home');
        } else if (cmd.includes('about')) {
            navigateTo('about');
            setFeedback('Opening About Us');
        } else if (cmd.includes('package') || cmd.includes('tour')) {
            navigateTo('packages');
            setFeedback('Showing Packages');
        } else if (cmd.includes('contact') || cmd.includes('call')) {
            navigateTo('contact');
            setFeedback('Opening Contact');
        } else if (cmd.includes('gili') || cmd.includes('trawangan')) {
            navigateTo('fastboat');
            setFeedback('Finding Fastboats');
        } else if (cmd.includes('hotel') || cmd.includes('villa')) {
            navigateTo('accommodation');
            setFeedback('Searching Villas');
        } else if (cmd.includes('dark') || cmd.includes('light') || cmd.includes('theme')) {
            toggleTheme();
            setFeedback('Toggling Theme');
        } else if (cmd.includes('scroll down')) {
            window.scrollBy({ top: 500, behavior: 'smooth' });
            setFeedback('Scrolling...');
        } else if (cmd.includes('top') || cmd.includes('up')) {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setFeedback('Scrolling to Top');
        } else {
            setFeedback('Command not recognized');
        }
        
        // Clear after delay
        setTimeout(() => {
            setTranscript('');
            setFeedback('');
        }, 2000);
    }, 500);
  };

  const toggleListening = () => {
    if (!isSupported) {
        alert("Voice control is not supported in this browser. Please use Chrome.");
        return;
    }
    
    if (isListening) {
      recognitionRef.current.stop();
    } else {
      setTranscript('');
      setFeedback('');
      recognitionRef.current.start();
    }
  };

  if (!isSupported) return null;

  return (
    <>
      {/* Floating Trigger */}
      <motion.button
        onClick={toggleListening}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className={`fixed bottom-6 left-6 z-50 p-4 rounded-full shadow-[0_0_20px_rgba(0,242,255,0.3)] transition-all flex items-center justify-center border border-white/10 ${
            isListening 
            ? 'bg-red-500/90 text-white animate-pulse shadow-[0_0_30px_rgba(239,68,68,0.6)]' 
            : 'bg-[#0f172a]/80 backdrop-blur-md text-neonCyan hover:bg-neonCyan hover:text-deepBlue'
        }`}
      >
        {isListening ? <MicOff size={24} /> : <Mic size={24} />}
      </motion.button>

      {/* Visualizer Overlay */}
      <AnimatePresence>
        {isListening && (
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 50 }}
                className="fixed bottom-24 left-6 z-50 bg-[#0f172a]/90 backdrop-blur-xl border border-neonCyan/30 rounded-2xl p-6 shadow-2xl w-72 md:w-80 overflow-hidden"
            >
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                        <Command size={16} className="text-neonCyan" />
                        <span className="text-xs font-bold text-white uppercase tracking-wider">L.A.V.A</span>
                    </div>
                    <div className="flex gap-1">
                        {[1,2,3,4].map(i => (
                            <motion.div 
                                key={i}
                                animate={{ height: [10, 20, 10] }}
                                transition={{ repeat: Infinity, duration: 0.5, delay: i * 0.1 }}
                                className="w-1 bg-neonCyan/80 rounded-full"
                            />
                        ))}
                    </div>
                </div>

                {/* Transcript */}
                <div className="min-h-[40px] flex items-center justify-center text-center">
                    {transcript ? (
                        <p className="text-lg font-medium text-white">"{transcript}"</p>
                    ) : (
                        <p className="text-sm text-gray-400 italic">Listening for commands...</p>
                    )}
                </div>

                {/* Feedback status */}
                {feedback && (
                    <div className="mt-4 pt-3 border-t border-white/10 text-center">
                        <span className="text-xs font-bold text-neonCyan flex items-center justify-center gap-1">
                            <Navigation size={12} /> {feedback}
                        </span>
                    </div>
                )}

                {/* Background Grid FX */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(0,242,255,0.1),transparent_70%)] -z-10" />
            </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};