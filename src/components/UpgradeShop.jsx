import React from 'react';
import { useGameStore } from '../store/useGameStore';
import { UPGRADES } from '../constants/upgrades';

const UpgradeShop = ({ playBuySound }) => {
  const { capipuntos, ownedUpgrades, buyUpgrade } = useGameStore();

  const handleBuy = (u) => {
    if (buyUpgrade(u) && playBuySound) {
      playBuySound();
    }
  };

  const renderUpgrade = (u) => {
    const level = ownedUpgrades[u.id] || 0;
    const cost = Math.floor(u.cost * Math.pow(1.15, level));
    const canAfford = capipuntos >= cost;
    
    return (
      <button
        key={u.id}
        onClick={() => handleBuy(u)}
        disabled={!canAfford}
        className={`pixel-box shop-item !p-2 md:!p-3 flex items-center gap-4 text-left shadow-sm ${canAfford ? 'hover:bg-[var(--hover)]/30 cursor-pointer' : 'bg-[#E0C097] grayscale opacity-40'}`}
      >
        <i className={`bi ${u.icon} text-3xl md:text-3xl text-[var(--accent)]`}></i>
        <div className="flex-1">
          <p className="pixel-text text-[8px] leading-relaxed uppercase">{u.name}</p>
          <p className="text-xs leading-none opacity-40 uppercase">Lv.{level}</p>
        </div>
        <div className="text-right">
          <p className="pixel-text text-[8px] text-[var(--accent)]">{cost.toLocaleString()}</p>
          <p className="text-[10px]">+{u.power} {u.type === 'click' ? 'C' : 'S'}</p>
        </div>
      </button>
    );
  };

  return (
    <section className="pixel-box bg-[var(--panel-bg)] lg:sticky lg:top-8 self-start flex flex-col shrink-0 overflow-hidden h-fit lg:h-[600px]">
      <h3 className="pixel-text text-[10px] mb-4 bg-[var(--accent)] p-3 text-white -mx-4 -mt-4 text-center shrink-0 uppercase">Capi-Tienda</h3>
      <div className="space-y-6 px-4 overflow-y-auto custom-scrollbar flex-1 pb-6">
        <div className="grid gap-4">
          <p className="pixel-text text-[8px] text-[var(--progress)] uppercase">{" >> "} Clicks</p>
          {UPGRADES.click.map(renderUpgrade)}
        </div>
        <div className="grid gap-4">
          <p className="pixel-text text-[8px] text-[var(--progress)] uppercase">{" >> "} Capi-Regalos</p>
          {UPGRADES.passive.map(renderUpgrade)}
        </div>
      </div>
    </section>
  );
};

export default UpgradeShop;
