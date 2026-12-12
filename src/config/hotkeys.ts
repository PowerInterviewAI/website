export enum Hotkey {
  StopAll = 'StopAll',
  ToggleStealth = 'ToggleStealth',
  Opacity = 'Opacity',
  ToggleProfessionalMode = 'ToggleProfessionalMode',
  PlaceWin = 'PlaceWin',
  MoveWin = 'MoveWin',
  ResizeWin = 'ResizeWin',
  ZoomInOutReset = 'ZoomInOutReset',
  ScrollLiveSuggestionPanel = 'ScrollLiveSuggestionPanel',
  ScrollActionSuggestionPanel = 'ScrollActionSuggestionPanel',
  Capture = 'Capture',
  ClearCaptures = 'ClearCaptures',
  TriggerWithoutCaptures = 'TriggerWithoutCaptures',
  TriggerWithCaptures = 'TriggerWithCaptures',
}

export const HOTKEY_LIST: Hotkey[] = Object.values(Hotkey);

/**
 * Groups of hotkeys organized by functional area.  Useful for display
 * in menus or tooltips where related shortcuts should be clustered.
 */
export type HotkeyGroup = {
  label: string;
  keys: Hotkey[];
};

export const HOTKEY_GROUPS: HotkeyGroup[] = [
  {
    label: 'General',
    keys: [Hotkey.StopAll, Hotkey.ToggleStealth, Hotkey.Opacity, Hotkey.ToggleProfessionalMode],
  },
  {
    label: 'Window Management',
    keys: [Hotkey.PlaceWin, Hotkey.MoveWin, Hotkey.ResizeWin, Hotkey.ZoomInOutReset],
  },
  {
    label: 'Scroll Panels',
    keys: [Hotkey.ScrollLiveSuggestionPanel, Hotkey.ScrollActionSuggestionPanel],
  },
  {
    label: 'Triggered Suggestions',
    keys: [
      Hotkey.Capture,
      Hotkey.ClearCaptures,
      Hotkey.TriggerWithoutCaptures,
      Hotkey.TriggerWithCaptures,
    ],
  },
];

export interface HotkeyInfo {
  combo: string;
  title: string;
  description: string;
}

export const HOTKEYS: Record<Hotkey, HotkeyInfo> = {
  [Hotkey.StopAll]: {
    combo: 'Ctrl+Shift+Q',
    title: 'Stop All',
    description:
      'Stop the assistant and leave stealth mode. In a mock interview, asks before ending it.',
  },
  [Hotkey.ToggleStealth]: {
    combo: 'Ctrl+Shift+M',
    title: 'Toggle Stealth',
    description:
      'Make the window a click-through overlay with no taskbar button during a live interview. The same keys bring it back.',
  },
  [Hotkey.Opacity]: {
    combo: 'Ctrl+Shift+N',
    title: 'Stealth Opacity',
    description: 'Cycle the window opacity in stealth mode',
  },
  [Hotkey.ToggleProfessionalMode]: {
    combo: 'Ctrl+Shift+F7',
    title: 'Hint-only / Full-sentence',
    description:
      'Switch suggestions between hint-only - a headline plus keyword bullets you can read at a glance - and full sentences. Works in stealth mode too.',
  },
  [Hotkey.PlaceWin]: {
    combo: 'Ctrl+Shift+1-9',
    title: 'Place Window',
    description: 'Place window in a specific corner, side, or center',
  },
  [Hotkey.MoveWin]: {
    combo: 'Ctrl+Alt+Shift+Arrow',
    title: 'Move Window',
    description: 'Move window in the specified direction',
  },
  [Hotkey.ResizeWin]: {
    combo: 'Ctrl+Win+Shift+Arrow',
    title: 'Resize Window',
    description: 'Resize window in the specified direction',
  },
  [Hotkey.ZoomInOutReset]: {
    combo: 'Ctrl+Shift+[=, -, 0]',
    title: 'Zoom In/Out/Reset',
    description: 'Adjust or reset UI zoom level',
  },
  [Hotkey.ScrollLiveSuggestionPanel]: {
    combo: 'Ctrl+Shift+[J, K, L]',
    title: 'Scroll Live Panel',
    description: 'Scroll Down/Up/End in the live suggestions panel',
  },
  [Hotkey.ScrollActionSuggestionPanel]: {
    combo: 'Ctrl+Shift+[U, I, O]',
    title: 'Scroll Triggered Panel',
    description: 'Scroll Down/Up/End in the triggered suggestions panel',
  },
  [Hotkey.Capture]: {
    combo: 'Ctrl+Shift+F9',
    title: 'Capture Screen',
    description: 'Take a screenshot for triggered suggestions',
  },
  [Hotkey.ClearCaptures]: {
    combo: 'Ctrl+Shift+F10',
    title: 'Clear Captures',
    description: 'Clear captured screenshots',
  },
  [Hotkey.TriggerWithoutCaptures]: {
    combo: 'Ctrl+Shift+F11',
    title: 'Ask for a Suggestion',
    description: 'Answer the waiting captures, or the conversation if there are none',
  },
  [Hotkey.TriggerWithCaptures]: {
    combo: 'Ctrl+Shift+F12',
    title: 'Trigger with Captures',
    description:
      'Generate suggestion referencing screen captures. If no captures exist, attempts to take one before generating.',
  },
};
