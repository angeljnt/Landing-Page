import { useState, useEffect } from "react";

interface UseTypingAnimationOptions {
  phrases: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseAfterTyping?: number;
  pauseAfterDeleting?: number;
  enabled?: boolean;
  pauseOnComplete?: boolean;
  delayStart?: number; // Delay before starting to type
}

export function useTypingAnimation({
  phrases,
  typingSpeed = 90,
  deletingSpeed = 60,
  pauseAfterTyping = 1000,
  pauseAfterDeleting = 400,
  enabled = true,
  pauseOnComplete = false,
  delayStart = 0,
}: UseTypingAnimationOptions) {
  const [displayText, setDisplayText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [isWaitingToStart, setIsWaitingToStart] = useState(delayStart > 0);

  const currentPhrase = phrases[phraseIndex];

  // Reset when phrases change (e.g., dataType changes)
  useEffect(() => {
    setDisplayText("");
    setPhraseIndex(0);
    setIsTyping(true);
    setIsPaused(false);
    setIsComplete(false);
    setIsWaitingToStart(delayStart > 0);
  }, [phrases, delayStart]);

  // Handle delay before starting
  useEffect(() => {
    if (isWaitingToStart && delayStart > 0) {
      const timer = setTimeout(() => {
        setIsWaitingToStart(false);
      }, delayStart);
      return () => clearTimeout(timer);
    }
  }, [isWaitingToStart, delayStart]);

  useEffect(() => {
    if (!enabled) {
      setDisplayText(phrases[0] || "");
      setIsComplete(true);
      return;
    }

    // Wait for delay to finish
    if (isWaitingToStart) {
      return;
    }

    // If pauseOnComplete is true and we've finished typing, stay paused
    if (pauseOnComplete && isComplete) {
      return;
    }

    let timeout: ReturnType<typeof setTimeout>;

    if (isPaused) {
      timeout = setTimeout(() => {
        setIsPaused(false);
        if (!isTyping) {
          // Move to next phrase after deleting
          setPhraseIndex((prev) => (prev + 1) % phrases.length);
          setIsTyping(true);
          setIsComplete(false);
        }
      }, isTyping ? pauseAfterTyping : pauseAfterDeleting);
    } else if (isTyping) {
      if (displayText.length < currentPhrase.length) {
        timeout = setTimeout(() => {
          setDisplayText(currentPhrase.slice(0, displayText.length + 1));
        }, typingSpeed);
      } else {
        // Finished typing
        setIsComplete(true);
        if (!pauseOnComplete) {
          setIsPaused(true);
          setIsTyping(false);
        }
      }
    } else {
      if (displayText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayText(displayText.slice(0, -1));
        }, deletingSpeed);
      } else {
        // Finished deleting, pause then type next
        setIsPaused(true);
      }
    }

    return () => clearTimeout(timeout);
  }, [
    displayText,
    isTyping,
    isPaused,
    isComplete,
    isWaitingToStart,
    currentPhrase,
    phrases,
    typingSpeed,
    deletingSpeed,
    pauseAfterTyping,
    pauseAfterDeleting,
    enabled,
    pauseOnComplete,
  ]);

  const reset = () => {
    setDisplayText("");
    setPhraseIndex((prev) => (prev + 1) % phrases.length);
    setIsTyping(true);
    setIsPaused(false);
    setIsComplete(false);
  };

  return { 
    displayText, 
    isTyping: isTyping && !isPaused && !isComplete && !isWaitingToStart, 
    isComplete,
    reset,
  };
}
