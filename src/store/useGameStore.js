import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { UPGRADES } from '../constants/upgrades';
import { MILESTONES_CONFIG } from '../constants/milestones';

export const useGameStore = create(
  persist(
    (set, get) => ({
      // --- State ---
      capipuntos: 0,
      cps: 0,
      clickPower: 1,
      prestige: 0,
      ownedUpgrades: {},
      activeEffects: {
        cpsMultiplier: 1,
        clickMultiplier: 1,
        expiration: 0,
        label: ""
      },
      isMuted: false,
      isOpened: false,
      boxClicks: 0,
      maxScoreReached: 0,
      
      // New persistent states
      lastTimestamp: Date.now(),
      unlockedGifts: [], // Array of prestige levels completed
      reachedMilestones: [], // Percentages reached in current level
      
      // New transient states (not persisted)
      activeNotification: null,
      offlineStats: null,

      // --- Computed ---
      getPrestigeMultiplier: () => 1 + (get().prestige * 0.5),
      getGoal: () => 1000000 * Math.pow(2, get().prestige),

      // --- Actions ---
      
      // Helper: Milestone detection
      checkMilestones: (currentPoints) => {
        const { getGoal, reachedMilestones, activeNotification } = get();
        const GOAL = getGoal();
        
        // Don't interrupt existing notification immediately if it's the same
        const nextMilestone = MILESTONES_CONFIG.find(m => 
          currentPoints >= (GOAL * m.percent) && !reachedMilestones.includes(m.percent)
        );

        if (nextMilestone) {
          const actualValue = Math.floor(GOAL * nextMilestone.percent).toLocaleString();
          set((state) => ({
            reachedMilestones: [...state.reachedMilestones, nextMilestone.percent],
            activeNotification: {
              ...nextMilestone,
              dynamicLabel: `¡${actualValue} Capipuntos!`
            }
          }));
        }
      },

      clearNotification: () => set({ activeNotification: null }),
      clearOfflineStats: () => set({ offlineStats: null }),

      checkOfflineProgress: () => {
        const { lastTimestamp, cps, getPrestigeMultiplier, capipuntos, maxScoreReached } = get();
        const now = Date.now();
        const diffMs = now - lastTimestamp;
        
        // Only trigger if more than 1 minute passed and we have production
        if (diffMs > 60000 && cps > 0) {
          const seconds = diffMs / 1000;
          const multiplier = getPrestigeMultiplier();
          const earned = seconds * (cps * multiplier);
          
          set({
            capipuntos: capipuntos + earned,
            maxScoreReached: Math.max(maxScoreReached, capipuntos + earned),
            offlineStats: { points: earned, seconds },
            lastTimestamp: now
          });
          return true;
        }
        set({ lastTimestamp: now });
        return false;
      },

      addCapipuntos: (amount) => {
        const { getPrestigeMultiplier, activeEffects, maxScoreReached, capipuntos, checkMilestones } = get();
        const multiplier = getPrestigeMultiplier() * activeEffects.clickMultiplier;
        const newTotal = capipuntos + amount * multiplier;
        
        set({ 
          capipuntos: newTotal,
          maxScoreReached: Math.max(maxScoreReached, newTotal),
          lastTimestamp: Date.now()
        });
        
        checkMilestones(newTotal);
      },

      addInstantBonus: (amount) => {
        const { getPrestigeMultiplier, maxScoreReached, capipuntos, checkMilestones } = get();
        const multiplier = getPrestigeMultiplier();
        const newTotal = capipuntos + amount * multiplier;
        
        set({ 
          capipuntos: newTotal,
          maxScoreReached: Math.max(maxScoreReached, newTotal),
          lastTimestamp: Date.now()
        });

        checkMilestones(newTotal);
      },

      activateEffect: (label, type, durationMs, value) => {
        const expiration = Date.now() + durationMs;
        set(() => ({
          activeEffects: {
            cpsMultiplier: type === 'cps' ? value : 1,
            clickMultiplier: type === 'click' ? value : 1,
            expiration,
            label
          }
        }));
      },

      buyUpgrade: (upgrade) => {
        const { capipuntos, ownedUpgrades } = get();
        const level = ownedUpgrades[upgrade.id] || 0;
        const currentCost = Math.floor(upgrade.cost * Math.pow(1.15, level));

        if (capipuntos >= currentCost) {
          set((state) => ({
            capipuntos: state.capipuntos - currentCost,
            ownedUpgrades: {
              ...state.ownedUpgrades,
              [upgrade.id]: (state.ownedUpgrades[upgrade.id] || 0) + 1,
            },
            clickPower: upgrade.type === 'click' ? state.clickPower + upgrade.power : state.clickPower,
            cps: upgrade.type === 'cps' ? state.cps + upgrade.power : state.cps,
            lastTimestamp: Date.now()
          }));
          return true;
        }
        return false;
      },

      unlockCurrentGift: () => {
        const { prestige, unlockedGifts } = get();
        if (!unlockedGifts.includes(prestige)) {
          set({ unlockedGifts: [...unlockedGifts, prestige] });
        }
      },

      resetPrestige: () => {
        set((state) => ({
          capipuntos: 0,
          cps: 0,
          clickPower: 1,
          ownedUpgrades: {},
          prestige: state.prestige + 1,
          isOpened: false,
          boxClicks: 0,
          maxScoreReached: 0,
          reachedMilestones: [],
          activeEffects: { cpsMultiplier: 1, clickMultiplier: 1, expiration: 0, label: "" },
          lastTimestamp: Date.now()
        }));
      },

      setIsOpened: (val) => set({ isOpened: val }),
      setBoxClicks: (val) => set({ boxClicks: val }),
      
      hardReset: () => {
        set({
          capipuntos: 0,
          cps: 0,
          clickPower: 1,
          ownedUpgrades: {},
          prestige: 0,
          isOpened: false,
          boxClicks: 0,
          maxScoreReached: 0,
          reachedMilestones: [],
          unlockedGifts: [],
          activeNotification: null,
          offlineStats: null,
          activeEffects: { cpsMultiplier: 1, clickMultiplier: 1, expiration: 0, label: "" },
          lastTimestamp: Date.now()
        });
      },
      
      tick: () => {
        const { cps, getPrestigeMultiplier, activeEffects, maxScoreReached, capipuntos, checkMilestones } = get();
        
        // Check for effect expiration
        if (activeEffects.expiration > 0 && Date.now() > activeEffects.expiration) {
          set(() => ({ activeEffects: { cpsMultiplier: 1, clickMultiplier: 1, expiration: 0, label: "" } }));
        }

        if (cps > 0) {
          const multiplier = getPrestigeMultiplier() * activeEffects.cpsMultiplier;
          const newTotal = capipuntos + (cps * multiplier) / 10;
          set({ 
            capipuntos: newTotal,
            maxScoreReached: Math.max(maxScoreReached, newTotal),
            lastTimestamp: Date.now()
          });
          checkMilestones(newTotal);
        } else {
          set({ lastTimestamp: Date.now() });
        }
      },

      toggleMute: () => set((state) => ({ isMuted: !state.isMuted })),
    }),
    {
      name: 'birthday_clicker_save',
      partialize: (state) => {
        // Excluimos estados puramente Visuales/Temporales
        const { activeEffects, activeNotification, offlineStats, ...rest } = state;
        return rest;
      }
    }
  )
);
