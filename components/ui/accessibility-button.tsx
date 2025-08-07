"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { useTranslation } from "@/hooks/useTranslation";
import { 
  Eye, 
  Type, 
  Contrast, 
  MousePointer, 
  Square,
  Accessibility,
  Volume2,
  VolumeX
} from "lucide-react";

interface AccessibilitySettings {
  fontSize: number;
  highContrast: boolean;
  largerCursors: boolean;
  focusOutlines: boolean;
  reducedMotion: boolean;
  screenReaderMode: boolean;
}

export function AccessibilityButton() {
  const { t } = useTranslation();
  const [settings, setSettings] = useState<AccessibilitySettings>({
    fontSize: 1,
    highContrast: false,
    largerCursors: false,
    focusOutlines: false,
    reducedMotion: false,
    screenReaderMode: false,
  });
  
  const [isOpen, setIsOpen] = useState(false);

  // Load settings from localStorage on mount
  useEffect(() => {
    const savedSettings = localStorage.getItem('accessibility-settings');
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings));
    }
  }, []);

  // Apply settings to document
  useEffect(() => {
    const root = document.documentElement;
    
    // Font size
    root.style.setProperty('--accessibility-font-scale', settings.fontSize.toString());
    
    // High contrast
    if (settings.highContrast) {
      root.classList.add('high-contrast');
    } else {
      root.classList.remove('high-contrast');
    }
    
    // Larger cursors
    if (settings.largerCursors) {
      root.classList.add('large-cursors');
    } else {
      root.classList.remove('large-cursors');
    }
    
    // Focus outlines
    if (settings.focusOutlines) {
      root.classList.add('enhanced-focus');
    } else {
      root.classList.remove('enhanced-focus');
    }
    
    // Reduced motion
    if (settings.reducedMotion) {
      root.classList.add('reduced-motion');
    } else {
      root.classList.remove('reduced-motion');
    }
    
    // Screen reader mode
    if (settings.screenReaderMode) {
      root.classList.add('screen-reader-mode');
    } else {
      root.classList.remove('screen-reader-mode');
    }
    
    // Save to localStorage
    localStorage.setItem('accessibility-settings', JSON.stringify(settings));
  }, [settings]);

  const updateSetting = <K extends keyof AccessibilitySettings>(
    key: K,
    value: AccessibilitySettings[K]
  ) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const resetSettings = () => {
    const defaultSettings: AccessibilitySettings = {
      fontSize: 1,
      highContrast: false,
      largerCursors: false,
      focusOutlines: false,
      reducedMotion: false,
      screenReaderMode: false,
    };
    setSettings(defaultSettings);
    localStorage.removeItem('accessibility-settings');
  };

  return (
    <>
      {/* CSS for accessibility features */}
      <style jsx global>{`
        :root {
          --accessibility-font-scale: ${settings.fontSize};
        }
        
        /* Font scaling */
        .accessibility-text {
          font-size: calc(1rem * var(--accessibility-font-scale));
        }
        
        /* High contrast mode */
        .high-contrast {
          filter: contrast(150%) brightness(1.2);
        }
        
        .high-contrast * {
          text-shadow: none !important;
          box-shadow: none !important;
        }
        
        /* Large cursors */
        .large-cursors * {
          cursor: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><circle cx="16" cy="16" r="10" fill="black"/></svg>'), auto !important;
        }
        
        .large-cursors button *,
        .large-cursors a * {
          cursor: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><path d="M16 4l8 8h-4v16h-8V12h-4z" fill="black"/></svg>'), pointer !important;
        }
        
        /* Enhanced focus outlines */
        .enhanced-focus *:focus {
          outline: 4px solid #0066cc !important;
          outline-offset: 2px !important;
        }
        
        /* Reduced motion */
        .reduced-motion *,
        .reduced-motion *::before,
        .reduced-motion *::after {
          animation-duration: 0.01ms !important;
          animation-iteration-count: 1 !important;
          transition-duration: 0.01ms !important;
        }
        
        /* Screen reader optimizations */
        .screen-reader-mode {
          font-family: Arial, sans-serif !important;
        }
        
        .screen-reader-mode * {
          font-family: Arial, sans-serif !important;
        }
      `}</style>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger asChild>
          <Button
            variant="outline"
            size="lg"
            className="fixed bottom-4 right-4 z-50 shadow-lg bg-white/95 backdrop-blur-sm hover:bg-white border-2 border-blue-600 text-blue-600 hover:text-blue-700 rounded-full p-3"
            aria-label="Ouvrir le menu d'accessibilité"
          >
            <Accessibility className="h-6 w-6" />
            <span className="sr-only">Accessibilité</span>
          </Button>
        </DialogTrigger>
        
        <DialogContent className="sm:max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Accessibility className="h-5 w-5" />
              {t('accessibility.title')}
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-6">
            {/* Font Size */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Type className="h-4 w-4" />
                <span className="font-medium">{t('accessibility.fontSize')}</span>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => updateSetting('fontSize', Math.max(0.8, settings.fontSize - 0.1))}
                  disabled={settings.fontSize <= 0.8}
                >
                  A-
                </Button>
                <span className="min-w-[60px] text-center text-sm">
                  {Math.round(settings.fontSize * 100)}%
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => updateSetting('fontSize', Math.min(1.5, settings.fontSize + 0.1))}
                  disabled={settings.fontSize >= 1.5}
                >
                  A+
                </Button>
              </div>
            </div>

            <Separator />

            {/* High Contrast */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Contrast className="h-4 w-4" />
                <span className="font-medium">{t('accessibility.highContrast')}</span>
              </div>
              <Button
                variant={settings.highContrast ? "default" : "outline"}
                size="sm"
                onClick={() => updateSetting('highContrast', !settings.highContrast)}
              >
                {settings.highContrast ? t('accessibility.enabled') : t('accessibility.disabled')}
              </Button>
            </div>

            {/* Large Cursors */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MousePointer className="h-4 w-4" />
                <span className="font-medium">{t('accessibility.largeCursors')}</span>
              </div>
              <Button
                variant={settings.largerCursors ? "default" : "outline"}
                size="sm"
                onClick={() => updateSetting('largerCursors', !settings.largerCursors)}
              >
                {settings.largerCursors ? t('accessibility.enabled') : t('accessibility.disabled')}
              </Button>
            </div>

            {/* Focus Outlines */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Square className="h-4 w-4" />
                <span className="font-medium">{t('accessibility.focusOutlines')}</span>
              </div>
              <Button
                variant={settings.focusOutlines ? "default" : "outline"}
                size="sm"
                onClick={() => updateSetting('focusOutlines', !settings.focusOutlines)}
              >
                {settings.focusOutlines ? t('accessibility.enabled') : t('accessibility.disabled')}
              </Button>
            </div>

            {/* Reduced Motion */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Eye className="h-4 w-4" />
                <span className="font-medium">{t('accessibility.reducedMotion')}</span>
              </div>
              <Button
                variant={settings.reducedMotion ? "default" : "outline"}
                size="sm"
                onClick={() => updateSetting('reducedMotion', !settings.reducedMotion)}
              >
                {settings.reducedMotion ? t('accessibility.enabled') : t('accessibility.disabled')}
              </Button>
            </div>

            {/* Screen Reader Mode */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {settings.screenReaderMode ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
                <span className="font-medium">{t('accessibility.screenReader')}</span>
              </div>
              <Button
                variant={settings.screenReaderMode ? "default" : "outline"}
                size="sm"
                onClick={() => updateSetting('screenReaderMode', !settings.screenReaderMode)}
              >
                {settings.screenReaderMode ? t('accessibility.enabled') : t('accessibility.disabled')}
              </Button>
            </div>

            <Separator />

            {/* Reset Button */}
            <Button
              variant="outline"
              className="w-full"
              onClick={resetSettings}
            >
              {t('accessibility.reset')}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}