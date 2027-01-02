import { useState, type CSSProperties } from 'react';
import { completedWorlds, type SaveState } from '../game/storage';
import { feedScale, stageForWorlds, totalYummies } from '../game/growth';
import {
  DECOR_GROUPS,
  DECOR_ITEMS,
  MAX_PLACED,
  OUTFIT_SLOTS,
  ROOM_SPOTS,
  availableYummies,
  canPlaceInZone,
  decorItem,
  outfitSlotInfo,
  outfitsInSlot,
  placeOf,
  placedCount,
  type DecorId,
  type DecorZone,
  type OutfitId,
  type OutfitSlot,
  type ProfileHome,
  type SpotId,
} from '../game/home';
import { BackButton, BerryIcon, MuteButton } from './Controls';
import { Mathling } from './Mathling';
import { DecorArt, HouseIcon, RoomBackdrop } from './art/HomeArt';

type Props = {
  save: SaveState;
  profileName: string;
  home: ProfileHome;
  onBack: () => void;
  onBuyDecor: (id: DecorId) => void;
  onPlaceDecor: (itemId: DecorId, spotId: SpotId) => void;
  onRemoveDecor: (spotId: SpotId) => void;
  onBuyOutfit: (id: OutfitId) => void;
  onEquipOutfit: (id: OutfitId | null) => void;
  onWearOutfit: (id: OutfitId) => void;
  onTakeOffSlot: (slot: OutfitSlot) => void;
  onNudgeDone: () => void;
  onToggleMute: () => void;
};

/** Where each slot sits over the room drawing (viewBox 800 x 660). */
const SPOT_POS: Record<SpotId, CSSProperties> = {
  // Wall
  window: { left: '70%', top: '26%', width: '19%', height: '12%' },
  shelf: { left: '5%', top: '22%', width: '23%', height: '12%' },
  hook: { left: '43%', top: '8%', width: '15%', height: '16%' },
  'wall-top-left': { left: '3%', top: '4%', width: '16%', height: '13%' },
  'wall-top-mid': { left: '22%', top: '4%', width: '16%', height: '13%' },
  'wall-mid-left': { left: '29%', top: '23%', width: '13%', height: '13%' },
  'wall-gap': { left: '59%', top: '22%', width: '11%', height: '13%' },
  'wall-high': { left: '59%', top: '5%', width: '11%', height: '13%' },
  // Floor
  rug: { left: '3%', top: '66%', width: '26%', height: '20%' },
  table: { left: '76%', top: '57%', width: '18%', height: '16%' },
  'floor-back-left': { left: '3%', top: '46%', width: '15%', height: '13%' },
  'floor-back-mid': { left: '20%', top: '46%', width: '15%', height: '13%' },
  'floor-back-center': { left: '38%', top: '46%', width: '15%', height: '13%' },
  'floor-back-right': { left: '56%', top: '46%', width: '15%', height: '13%' },
  'floor-front-right': { left: '62%', top: '76%', width: '15%', height: '14%' },
  'floor-mid-left': { left: '29%', top: '60%', width: '14%', height: '13%' },
};

type Selection = { item: DecorId; from: SpotId | null };

const ZONE_WORD: Record<DecorZone, string> = {
  wall: 'wall',
  floor: 'floor',
  special: 'wall or floor',
};

export function HomeRoomScreen({
  save,
  profileName,
  home,
  onBack,
  onBuyDecor,
  onPlaceDecor,
  onRemoveDecor,
  onBuyOutfit,
  onEquipOutfit,
  onWearOutfit,
  onTakeOffSlot,
  onNudgeDone,
  onToggleMute,
}: Props) {
  const [tab, setTab] = useState<'room' | 'outfits'>('room');
  const [selected, setSelected] = useState<Selection | null>(null);
  const balance = availableYummies(save, home);
  const stage = stageForWorlds(completedWorlds(save));
  const feed = feedScale(totalYummies(save.lessons));
  const inRoom = placedCount(home);

  const touched = () => {
    if (!home.nudgeDone) onNudgeDone();
  };

  const selectDecor = (itemId: DecorId) => {
    touched();
    if (selected?.item === itemId) {
      setSelected(null);
      return;
    }
    setSelected({ item: itemId, from: placeOf(home, itemId) });
  };

  const buyDecor = (itemId: DecorId) => {
    if (balance < decorItem(itemId).price) return;
    touched();
    onBuyDecor(itemId);
    setSelected({ item: itemId, from: null });
  };

  const tapSpot = (spotId: SpotId) => {
    const placed = home.placements[spotId];
    if (selected) {
      if (!canPlaceInZone(decorItem(selected.item).zone, ROOM_SPOTS.find((s) => s.id === spotId)?.zone ?? 'floor')) return;
      if (selected.item === placed) {
        setSelected(null);
        return;
      }
      touched();
      onPlaceDecor(selected.item, spotId);
      setSelected(null);
      return;
    }
    if (placed) {
      touched();
      setSelected({ item: placed, from: spotId });
    }
  };

  const removeSelected = () => {
    if (!selected?.from) return;
    touched();
    onRemoveDecor(selected.from);
    setSelected(null);
  };

  const buyOrWear = (outfitId: OutfitId) => {
    touched();
    onBuyOutfit(outfitId);
  };

  const wear = (outfitId: OutfitId) => {
    touched();
    onWearOutfit(outfitId);
  };

  const takeOff = (slot: OutfitSlot) => {
    touched();
    onTakeOffSlot(slot);
  };

  const selectedItem = selected ? decorItem(selected.item) : null;
  const selectedSpotName = selected?.from ? ROOM_SPOTS.find((s) => s.id === selected.from)?.name : null;
  const wornNames = OUTFIT_SLOTS.filter((s) => home.wear[s.id]).map((s) => outfitSlotInfo(s.id).name);
  const selectedZone: DecorZone | null = selectedItem ? selectedItem.zone : null;

  return (
    <div className="home-screen r38-home r41-home" data-screen="pip-home">
      <header className="topbar topbar--map r38-topbar">
        <BackButton onClick={onBack} label="Back to home" />
        <div className="lesson-chip r38-title">
          <span className="r38-title__icon" aria-hidden="true">
            <HouseIcon size={20} />
          </span>
          <span className="r38-title__text">Pip&apos;s Home</span>
        </div>
        <div className="r38-topbar__right">
          <div className="chip chip--yum r38-balance" title="Yummies to spend" aria-label={`${balance} yummies to spend`} data-testid="home-balance">
            <BerryIcon size={18} tone="gold" />
            <span>{balance}</span>
          </div>
          <MuteButton muted={save.muted} onToggle={onToggleMute} />
        </div>
      </header>

      <main className="r38-main r41-main">
        <div className="r38-room-wrap">
          <div className={`r38-room r41-room ${selected ? 'is-placing' : ''}`} data-testid="pip-room">
            <RoomBackdrop />
            <div className="r38-room__pip r41-room__pip">
              <Mathling stage={stage} pose="idle" feed={feed} outfit={home.wear} title={`${profileName}'s Pip at home`} />
            </div>

            {!home.nudgeDone && (
              <div className="r38-room__nudge" data-testid="home-nudge">
                Pick something for my room!
              </div>
            )}

            {ROOM_SPOTS.map((spot) => {
              const placed = home.placements[spot.id];
              const isSelected = !!placed && selected?.item === placed;
              const fits = !selected || (selectedZone !== null && canPlaceInZone(selectedZone, spot.zone));
              return (
                <button
                  key={spot.id}
                  type="button"
                  className={`r38-spot r41-spot r41-spot--${spot.zone} ${placed ? 'has-item' : ''} ${isSelected ? 'is-selected' : ''} ${selected && !placed && fits ? 'wants-item' : ''} ${selected && !fits ? 'is-nofit' : ''}`}
                  style={SPOT_POS[spot.id]}
                  onClick={() => tapSpot(spot.id)}
                  data-spot={spot.id}
                  data-zone={spot.zone}
                  aria-label={
                    placed
                      ? `${spot.name}: ${decorItem(placed).name}${isSelected ? '. Tap again to leave it.' : '. Tap to move or take it out.'}`
                      : `${spot.name}: empty${selectedItem && fits ? `. Put ${selectedItem.name} here.` : ''}`
                  }
                >
                  {placed ? (
                    <span className="r38-spot__art">
                      <DecorArt id={placed} />
                    </span>
                  ) : (
                    <span className="r38-spot__empty" aria-hidden="true">
                      {selected && fits ? '+' : ''}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="r38-helper" aria-live="polite">
            {selectedItem ? (
              <span className="r38-helper__text">
                {selected?.from
                  ? `Move ${selectedItem.name} from the ${selectedSpotName}. Pick a ${ZONE_WORD[selectedItem.zone]} spot.`
                  : `Tap a ${ZONE_WORD[selectedItem.zone]} spot to put ${selectedItem.name} in my room!`}
              </span>
            ) : (
              <span className="r38-helper__text">
                {inRoom} of {MAX_PLACED} spots filled. Tap a spot in the room, or pick something below.
              </span>
            )}
            {selected?.from && (
              <button type="button" className="r38-remove-btn" onClick={removeSelected} data-action="remove-decor">
                Take it out
              </button>
            )}
            {selected && (
              <button type="button" className="r38-cancel-btn" onClick={() => setSelected(null)}>
                Cancel
              </button>
            )}
          </div>
        </div>

        <div className="r38-tabs" role="tablist" aria-label="Decorate or dress up">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'room'}
            className={`r38-tab ${tab === 'room' ? 'is-on' : ''}`}
            onClick={() => setTab('room')}
            data-tab="room"
          >
            For my room
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'outfits'}
            className={`r38-tab ${tab === 'outfits' ? 'is-on' : ''}`}
            onClick={() => setTab('outfits')}
            data-tab="outfits"
          >
            Clothes for Pip
          </button>
        </div>

        {tab === 'room' ? (
          <div className="r41-shop" data-shop="decor">
            {DECOR_GROUPS.map((group) => {
              const items = DECOR_ITEMS.filter((d) => d.zone === group.zone);
              return (
                <section key={group.zone} className="r38-tray r41-shop-group" aria-label={group.name} data-group={group.zone}>
                  <div className="r38-tray__head">
                    <h2>{group.name}</h2>
                    <span className="r38-tray__note">{group.note}</span>
                  </div>
                  <div className="r38-grid r41-grid">
                    {items.map((item) => {
                      const owned = home.decor.includes(item.id);
                      const spot = placeOf(home, item.id);
                      const short = !owned && balance < item.price;
                      const isPicked = selected?.item === item.id;
                      return (
                        <div
                          key={item.id}
                          className={`r38-item ${owned ? 'is-owned' : 'is-shop'} ${short ? 'is-locked' : ''} ${spot ? 'is-placed' : ''} ${isPicked ? 'is-picked' : ''}`}
                          data-item={item.id}
                          data-zone={item.zone}
                        >
                          <span className="r38-item__art">
                            <DecorArt id={item.id} />
                          </span>
                          <span className="r38-item__name">{item.name}</span>
                          {owned ? (
                            <button
                              type="button"
                              className={`r38-pick-btn ${isPicked ? 'is-on' : ''}`}
                              onClick={() => selectDecor(item.id)}
                              data-action={`pick-${item.id}`}
                              aria-pressed={isPicked}
                              aria-label={spot ? `Move ${item.name}. It is in the room.` : `Pick ${item.name} to place in the room.`}
                            >
                              {spot ? 'Move' : 'Pick'}
                            </button>
                          ) : short ? (
                            <button
                              type="button"
                              className="r38-buy-btn is-short is-locked"
                              onClick={() => buyDecor(item.id)}
                              disabled
                              data-action={`buy-${item.id}`}
                              aria-label={`${item.name} costs ${item.price} yummies. Earn ${item.price - balance} more to buy it.`}
                            >
                              <BerryIcon size={15} tone="gold" />
                              <span>{item.price}</span>
                            </button>
                          ) : (
                            <button
                              type="button"
                              className="r38-buy-btn"
                              onClick={() => buyDecor(item.id)}
                              data-action={`buy-${item.id}`}
                              aria-label={`Buy ${item.name} for ${item.price} yummies.`}
                            >
                              <BerryIcon size={15} tone="gold" />
                              <span>{item.price}</span>
                            </button>
                          )}
                          {short && <span className="r41-save-tag">Save up</span>}
                          {spot && <span className="r41-in-room-tag">In room</span>}
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        ) : (
          <div className="r41-shop" data-shop="outfits">
            <section className="r38-tray r41-worn" aria-label="What Pip wears now">
              <div className="r38-tray__head">
                <h2>What Pip wears now</h2>
                <span className="r38-tray__note">One piece from each slot. {wornNames.length} of {OUTFIT_SLOTS.length} slots on.</span>
              </div>
              <div className="r41-worn__chips">
                {OUTFIT_SLOTS.map((slot) => {
                  const id = home.wear[slot.id];
                  return (
                    <span key={slot.id} className={`r41-chip ${id ? 'is-on' : ''}`} data-slot-chip={slot.id}>
                      <span className="r41-chip__slot">{slot.name}</span>
                      <span className="r41-chip__item">{id ? outfitsInSlot(slot.id).find((o) => o.id === id)?.name : 'Empty'}</span>
                    </span>
                  );
                })}
              </div>
            </section>

            {OUTFIT_SLOTS.map((slot) => {
              const worn = home.wear[slot.id];
              return (
                <section key={slot.id} className="r38-tray r41-shop-group" aria-label={slot.name} data-group={slot.id}>
                  <div className="r38-tray__head">
                    <h2>
                      {slot.name} <span className="r41-slot-hint">({slot.hint})</span>
                    </h2>
                    {worn ? (
                      <button type="button" className="r41-takeoff-btn" onClick={() => takeOff(slot.id)} data-action={`take-off-${slot.id}`}>
                        Take off
                      </button>
                    ) : (
                      <span className="r38-tray__note">Nothing on yet</span>
                    )}
                  </div>
                  <div className="r38-outfit-grid r41-outfit-grid">
                    {outfitsInSlot(slot.id).map((outfit) => {
                      const owned = home.outfits.includes(outfit.id);
                      const isWorn = worn === outfit.id;
                      const short = !owned && balance < outfit.price;
                      return (
                        <div key={outfit.id} className={`r38-outfit-card ${isWorn ? 'is-worn' : ''} ${owned ? 'is-owned' : 'is-shop'} ${short ? 'is-locked' : ''}`} data-outfit={outfit.id} data-slot={slot.id}>
                          <span className="r38-outfit-card__art">
                            <Mathling stage={3} pose="idle" outfit={isWorn ? home.wear : outfit.id} title={isWorn ? `Pip wearing the ${outfit.name}` : `${outfit.name} preview`} />
                          </span>
                          <span className="r38-outfit-card__name">{outfit.name}</span>
                          {isWorn ? (
                            <span className="r38-worn-tag">On Pip</span>
                          ) : owned ? (
                            <button
                              type="button"
                              className="r38-wear-btn"
                              onClick={() => wear(outfit.id)}
                              data-action={`wear-${outfit.id}`}
                              aria-label={`Put the ${outfit.name} on Pip.`}
                            >
                              Put on
                            </button>
                          ) : short ? (
                            <button
                              type="button"
                              className="r38-buy-btn is-short is-locked"
                              onClick={() => buyOrWear(outfit.id)}
                              disabled
                              data-action={`buy-${outfit.id}`}
                              aria-label={`${outfit.name} costs ${outfit.price} yummies. Earn ${outfit.price - balance} more to buy it.`}
                            >
                              <BerryIcon size={15} tone="gold" />
                              <span>{outfit.price}</span>
                            </button>
                          ) : (
                            <button
                              type="button"
                              className="r38-buy-btn"
                              onClick={() => buyOrWear(outfit.id)}
                              data-action={`buy-${outfit.id}`}
                              aria-label={`Buy ${outfit.name} for ${outfit.price} yummies and put it on Pip.`}
                            >
                              <BerryIcon size={15} tone="gold" />
                              <span>{outfit.price}</span>
                            </button>
                          )}
                          {short && <span className="r41-save-tag">Save up</span>}
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            })}

            <div className="r41-takeall">
              <button type="button" className="r41-takeoff-btn" onClick={() => onEquipOutfit(null)} data-action="wear-none">
                Take all clothes off
              </button>
            </div>
          </div>
        )}

        <div className="r41-savebar">
          <span className="r41-savebar__note">Everything saves on this device as you play.</span>
          <button type="button" className="r41-done-btn" onClick={onBack} data-action="home-done">
            Save and go home
          </button>
        </div>
      </main>
    </div>
  );
}
