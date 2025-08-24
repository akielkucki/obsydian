"use client";
import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Play, Zap, Users, Trophy, ArrowRight, Server, Gamepad2, Swords, ChevronLeft, ChevronRight, Clock, Wrench, Car, Target } from 'lucide-react';

// Game Slideshow Component
// @ts-ignore
const GameSlideshow = ({ yPosAnim, startPlayerCounter }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const gameSlides = [
    {
      id: 'gungens',
      title: 'GUNGENS',
      subtitle: 'MINECRAFT',
      description: 'Experience the ultimate weapon-based survival with custom guns, tactical combat, and competitive gameplay',
      icon: <Swords className="w-16 h-16" />,
      status: 'live',
      buttonText: 'Play Now',
      gradient: 'from-purple-400 via-purple-500 to-purple-600',
      bgGradient: 'from-purple-900/30 via-purple-800/20 to-black'
    },
    {
      id: 'opprisons',
      title: 'OPPRISONS',
      subtitle: 'MINECRAFT',
      description: 'Break out of the ultimate prison with custom pickaxes, competitive mining, and rank progression systems',
      icon: <Trophy className="w-16 h-16" />,
      status: 'soon',
      buttonText: 'Coming Soon',
      gradient: 'from-orange-400 via-orange-500 to-red-500',
      bgGradient: 'from-orange-900/30 via-red-800/20 to-black'
    },
    {
      id: 'rust',
      title: 'RUST',
      subtitle: 'SURVIVAL',
      description: 'Hardcore survival gameplay with custom modifications, clan systems, and intense PvP battles',
      icon: <Wrench className="w-16 h-16" />,
      status: 'soon',
      buttonText: 'Coming 2025',
      gradient: 'from-amber-400 via-orange-500 to-red-600',
      bgGradient: 'from-amber-900/30 via-orange-800/20 to-black'
    },
    {
      id: 'fivem',
      title: 'FIVEM',
      subtitle: 'GTA ROLEPLAY',
      description: 'Immersive roleplay experience with custom scripts, realistic economy, and dynamic storylines',
      icon: <Car className="w-16 h-16" />,
      status: 'soon',
      buttonText: 'Coming 2025',
      gradient: 'from-blue-400 via-cyan-500 to-purple-600',
      bgGradient: 'from-blue-900/30 via-cyan-800/20 to-black'
    }
  ];

  // Auto-advance slides
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % gameSlides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, gameSlides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % gameSlides.length);
    setIsAutoPlaying(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + gameSlides.length) % gameSlides.length);
    setIsAutoPlaying(false);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
  };

  const currentGame = gameSlides[currentSlide];

  return (
      <motion.div
          className="container mx-auto px-6 text-center relative"
          style={{ y: yPosAnim }}
      >
        {/* Background gradient for current slide */}
        <motion.div
            key={currentGame.id}
            className={`absolute inset-0 bg-gradient-to-br ${currentGame.bgGradient} rounded-3xl opacity-20`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.2 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
        />

        {/* Navigation Arrows */}
        <motion.button
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-purple-600/80 p-3 rounded-full transition-all duration-200"
            onClick={prevSlide}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
        >
          <ChevronLeft className="w-6 h-6" />
        </motion.button>

        <motion.button
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-purple-600/80 p-3 rounded-full transition-all duration-200"
            onClick={nextSlide}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
        >
          <ChevronRight className="w-6 h-6" />
        </motion.button>

        <AnimatePresence mode="wait">
          <motion.div
              key={currentGame.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              transition={{ duration: 0.8 }}
          >
            {/* Game Icon */}
            <motion.div
                className={`text-transparent bg-gradient-to-r ${currentGame.gradient} bg-clip-text mb-8 flex justify-center`}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className={`bg-gradient-to-r ${currentGame.gradient} bg-clip-text text-transparent`}>
                {currentGame.icon}
              </div>
            </motion.div>

            <motion.h1
                className="text-6xl md:text-8xl font-black mb-4 leading-tight"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
            >
            <span className={`bg-gradient-to-r ${currentGame.gradient} bg-clip-text text-transparent`}>
              {currentGame.title}
            </span>
              <br />
              <span className="text-white text-4xl md:text-6xl">
              {currentGame.subtitle}
            </span>
            </motion.h1>

            {/* Status Badge */}
            <motion.div
                className="flex justify-center mb-6"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
            >
            <span className={`px-4 py-2 rounded-full font-bold text-sm ${
                currentGame.status === 'live'
                    ? 'bg-green-600 text-white'
                    : 'bg-orange-600 text-white'
            } flex items-center gap-2`}>
              {currentGame.status === 'live' ? (
                  <>
                    <div className="w-2 h-2 bg-green-300 rounded-full animate-pulse"></div>
                    LIVE NOW
                  </>
              ) : (
                  <>
                    <Clock className="w-4 h-4" />
                    COMING SOON
                  </>
              )}
            </span>
            </motion.div>

            <motion.p
                className="text-xl md:text-2xl text-gray-300 mb-8 max-w-4xl mx-auto"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
            >
              {currentGame.description}
            </motion.p>

            <motion.div
                className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
            >
              <motion.button
                  className={`${
                      currentGame.status === 'live'
                          ? `bg-gradient-to-r ${currentGame.gradient} hover:shadow-xl`
                          : 'bg-gray-600 cursor-not-allowed'
                  } px-8 py-4 rounded-full font-bold text-lg flex items-center gap-2 transition-all duration-200 shadow-xl`}
                  whileHover={currentGame.status === 'live' ? { scale: 1.05 } : {}}
                  whileTap={currentGame.status === 'live' ? { scale: 0.95 } : {}}
                  onViewportEnter={startPlayerCounter}
                  disabled={currentGame.status !== 'live'}
              >
                {currentGame.status === 'live' ? (
                    <Play className="w-5 h-5" />
                ) : (
                    <Clock className="w-5 h-5" />
                )}
                {currentGame.buttonText}
              </motion.button>

              <motion.button
                  className={`border-2 border-current px-8 py-4 rounded-full font-bold text-lg hover:bg-current/20 transition-all duration-200 ${
                      currentGame.status === 'live'
                          ? `text-purple-400 border-purple-400 hover:bg-purple-400/20`
                          : `text-orange-400 border-orange-400 hover:bg-orange-400/20`
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
              >
                Learn More
              </motion.button>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Slide Indicators */}
        <motion.div
            className="flex justify-center space-x-3 mb-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
        >
          {gameSlides.map((_, index) => (
              <motion.button
                  key={index}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentSlide
                          ? `bg-gradient-to-r ${currentGame.gradient} shadow-lg`
                          : 'bg-gray-600 hover:bg-gray-500'
                  }`}
                  onClick={() => goToSlide(index)}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
              />
          ))}
        </motion.div>

        {/* Stats Section */}
        <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
        >
          {[
            { label: 'Active Players', value: '1247', suffix: '+' },
            { label: 'Server Uptime', value: '99.8', suffix: '%' },
            { label: 'Game Modes', value: '4', suffix: '+' },
            { label: 'Years Running', value: '3', suffix: '+' },
          ].map((stat, index) => (
              <motion.div
                  key={stat.label}
                  className="text-center"
                  whileHover={{ scale: 1.05 }}
              >
                <div className={`text-3xl md:text-4xl font-black mb-2 bg-gradient-to-r ${currentGame.gradient} bg-clip-text text-transparent`}>
                  {stat.value}{stat.suffix}
                </div>
                <div className="text-gray-400 text-sm uppercase tracking-wider">
                  {stat.label}
                </div>
                <br/>
              </motion.div>
          ))}
        </motion.div>

        {/* Auto-play toggle */}
        <motion.button
            className="absolute top-4 right-4 z-10 bg-black/50 hover:bg-purple-600/80 p-2 rounded-full transition-all duration-200 text-xs"
            onClick={() => setIsAutoPlaying(!isAutoPlaying)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            title={isAutoPlaying ? 'Pause auto-play' : 'Resume auto-play'}
        >
          {isAutoPlaying ? '⏸' : '▶'}
        </motion.button>
      </motion.div>
  );
};

const ObsydianLanding = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const yPosAnim = useTransform(scrollY, [0, 300], [0, -50]);

  // Animated counter hook
  const useCounter = (end: any, duration = 2000) => {
    const [count, setCount] = useState(0);
    const [hasStarted, setHasStarted] = useState(false);

    useEffect(() => {
      if (!hasStarted) return;
      let startTime: number;
      let animationFrame: number;

      const animate = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        setCount(Math.floor(progress * end));

        if (progress < 1) {
          animationFrame = requestAnimationFrame(animate);
        }
      };

      animationFrame = requestAnimationFrame(animate);
      return () => cancelAnimationFrame(animationFrame);
    }, [end, duration, hasStarted]);

    return [count, () => setHasStarted(true)];
  };

  const [playerCount, startPlayerCounter] = useCounter(1247);

  return (
      <div className="min-h-screen bg-black text-white overflow-x-hidden">
        {/* Animated Background */}
        <div className="fixed inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-purple-800/30"></div>
          <motion.div
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage: `radial-gradient(circle at 25% 25%, purple 0%, transparent 50%), 
                             radial-gradient(circle at 75% 75%, #8B5CF6 0%, transparent 50%)`,
              }}
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut"
              }}
          />
        </div>

        {/* Navigation */}
        <motion.nav
            className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-purple-500/20"
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6 }}
        >
          <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <motion.div
                  className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent"
                  whileHover={{ scale: 1.05 }}
              >
                obsydian.gg
              </motion.div>

              <div className="hidden md:flex items-center space-x-8">
                {['Home', 'Servers', 'Community', 'Support'].map((item, index) => (
                    <motion.a
                        key={item}
                        href={`#${item.toLowerCase()}`}
                        className="text-gray-300 hover:text-purple-400 transition-colors duration-200"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 + index * 0.1 }}
                        whileHover={{ y: -2 }}
                    >
                      {item}
                    </motion.a>
                ))}
                <motion.button
                    className="bg-gradient-to-r from-purple-600 to-purple-700 px-6 py-2 rounded-full font-semibold hover:from-purple-500 hover:to-purple-600 transition-all duration-200"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                  Join Server
                </motion.button>
              </div>
            </div>
          </div>
        </motion.nav>

        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center pt-20">
          <GameSlideshow
              yPosAnim={yPosAnim}
              startPlayerCounter={startPlayerCounter}
          />

          {/* Scroll Indicator */}
          <motion.div
              className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="w-6 h-10 border-2 border-purple-500 rounded-full flex justify-center">
              <motion.div
                  className="w-1 h-3 bg-purple-500 rounded-full mt-2"
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
          </motion.div>
        </section>

        {/* Features Section */}
        <section className="py-20 relative">
          <div className="container mx-auto px-6">
            <motion.div
                className="text-center mb-16"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
            >
              <h2 className="text-5xl md:text-6xl font-black mb-6">
              <span className="bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
                EPIC FEATURES
              </span>
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Discover what makes Obsydian Gaming the ultimate destination for competitive Minecraft gameplay
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              {[
                {
                  icon: <Swords className="w-12 h-12" />,
                  title: 'GunGens Combat',
                  description: 'Advanced weapon systems and tactical gameplay that redefines Minecraft PvP'
                },
                {
                  icon: <Server className="w-12 h-12" />,
                  title: 'High Performance',
                  description: 'Lightning-fast servers with 99.9% uptime and zero-lag gameplay experience'
                },
                {
                  icon: <Users className="w-12 h-12" />,
                  title: 'Active Community',
                  description: 'Join thousands of players in our thriving community with regular events'
                }
              ].map((feature, index) => (
                  <motion.div
                      key={feature.title}
                      className="bg-gradient-to-b from-purple-900/20 to-black/40 p-8 rounded-2xl border border-purple-500/20 backdrop-blur-sm"
                      initial={{ opacity: 0, y: 50 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: index * 0.2 }}
                      viewport={{ once: true }}
                      whileHover={{ scale: 1.02, borderColor: 'rgba(168, 85, 247, 0.4)' }}
                  >
                    <div className="text-purple-400 mb-6">
                      {feature.icon}
                    </div>
                    <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                    <p className="text-gray-300 leading-relaxed">{feature.description}</p>
                  </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Coming Soon Section */}
        <section className="py-20 relative">
          <div className="container mx-auto px-6">
            <motion.div
                className="text-center mb-16"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
            >
              <h2 className="text-5xl md:text-6xl font-black mb-6">
              <span className="bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
                COMING SOON
              </span>
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Get ready for new game modes and experiences that will revolutionize your gaming
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <motion.div
                  className="bg-gradient-to-br from-purple-900/30 to-black/60 p-8 rounded-2xl border border-purple-500/30 backdrop-blur-sm relative overflow-hidden"
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.02 }}
              >
                <div className="absolute top-4 right-4">
                <span className="bg-gradient-to-r from-purple-600 to-purple-700 px-3 py-1 rounded-full text-sm font-bold">
                  Q2 2025
                </span>
                </div>
                <div className="text-purple-400 mb-6">
                  <Target className="w-16 h-16" />
                </div>
                <h3 className="text-3xl font-black mb-4">Cross-Platform Hub</h3>
                <p className="text-gray-300 leading-relaxed mb-6">
                  A unified gaming hub that connects all our servers - seamlessly switch between Minecraft, Rust, and GTA with shared progression, friends lists, and rewards.
                </p>
                <motion.button
                    className="bg-gradient-to-r from-purple-600/50 to-purple-700/50 px-6 py-3 rounded-full font-bold flex items-center gap-2 hover:from-purple-600 hover:to-purple-700 transition-all duration-200"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                  Get Notified <ArrowRight className="w-4 h-4" />
                </motion.button>
              </motion.div>

              <motion.div
                  className="bg-gradient-to-br from-purple-900/30 to-black/60 p-8 rounded-2xl border border-purple-500/30 backdrop-blur-sm relative overflow-hidden"
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.02 }}
              >
                <div className="absolute top-4 right-4">
                <span className="bg-gradient-to-r from-purple-600 to-purple-700 px-3 py-1 rounded-full text-sm font-bold">
                  2025
                </span>
                </div>
                <div className="text-purple-400 mb-6">
                  <Gamepad2 className="w-16 h-16" />
                </div>
                <h3 className="text-3xl font-black mb-4">Mobile Companion</h3>
                <p className="text-gray-300 leading-relaxed mb-6">
                  Stay connected with your gaming community on the go! Manage your base, chat with friends, and track your progress across all servers from your mobile device.
                </p>
                <motion.button
                    className="bg-gradient-to-r from-purple-600/50 to-purple-700/50 px-6 py-3 rounded-full font-bold flex items-center gap-2 hover:from-purple-600 hover:to-purple-700 transition-all duration-200"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                  Stay Updated <ArrowRight className="w-4 h-4" />
                </motion.button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 relative">
          <div className="container mx-auto px-6 text-center">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
            >
              <h2 className="text-5xl md:text-6xl font-black mb-6">
              <span className="bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
                JOIN THE BATTLE
              </span>
              </h2>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Ready to dominate the competition? Join thousands of players in the ultimate gaming experience.
              </p>

              <motion.div
                  className="flex flex-col sm:flex-row items-center justify-center gap-4"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  viewport={{ once: true }}
              >
                <motion.button
                    className="bg-gradient-to-r from-purple-600 to-purple-700 px-12 py-4 rounded-full font-bold text-xl flex items-center gap-2 hover:from-purple-500 hover:to-purple-600 transition-all duration-200 shadow-2xl shadow-purple-500/25"
                    whileHover={{ scale: 1.05, boxShadow: "0 25px 50px -12px rgba(168, 85, 247, 0.5)" }}
                    whileTap={{ scale: 0.95 }}
                >
                  <Zap className="w-6 h-6" />
                  Play Now - obsydian.gg
                </motion.button>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-purple-500/20 py-12 relative">
          <div className="container mx-auto px-6">
            <div className="text-center">
              <motion.div
                  className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent mb-4"
                  whileHover={{ scale: 1.05 }}
              >
                obsydian.gg
              </motion.div>
              <p className="text-gray-400 mb-6">
                The ultimate destination for competitive gaming experiences.
              </p>
              <div className="flex justify-center space-x-8 text-gray-400">
                {['Discord', 'Twitter', 'YouTube', 'Support'].map((link) => (
                    <motion.a
                        key={link}
                        href="#"
                        className="hover:text-purple-400 transition-colors duration-200"
                        whileHover={{ y: -2 }}
                    >
                      {link}
                    </motion.a>
                ))}
              </div>
              <div className="mt-8 pt-8 border-t border-purple-500/10 text-gray-500">
                <p>&copy; 2025 Obsydian Gaming. All rights reserved.</p>
              </div>
            </div>
          </div>
        </footer>
      </div>
  );
};

export default ObsydianLanding;