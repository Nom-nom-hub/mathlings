import { useState, type CSSProperties } from 'react';
import { completedWorlds, type SaveState } from '../game/storage';
import { feedScale, stageForWorlds, totalYummies } from '../game/growth';
import {
  availableYummies,
  DECOR_ITEMS,
  OUTFIT_ITEMS,
  ROOM_SPOTS,
  decorItem,
  placeOf,
  type DecorId,
  type OutfitId,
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
  onNudgeDone: () => void;
  onToggleMute: () => void;
};

/** Where each spot sits over the room drawing (viewBox 800 x 600). */
const SPOT_POS: Record<SpotId, CSSProperties> = {
  window: { left: '69.5%', top: '22%', width: '18.5%', height: '18%' },
  shelf: { left: '6%', top: '22%', width: '23%', height: '18%' },
  hook: { left: '41.5%', top: '10%', width: '17%', height: '20%' },
  rug: { left: '9%', top: '69%', width: '28%', height: '22%' },
  table: { left: '76.5%', top: '49%', width: '19%', height: '17%' },
};

type Selection = { item: DecorId; from: SpotId | null };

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
  onNudgeDone,
  onToggleMute,
}: Props) {
  const [tab, setTab] = useState<'room' | 'outfits'>('room');
  const [selected, setSelected] = useState<Selection | null>(null);
  const balance = availableYummies(save, home);
  const stage = stageForWorlds(completedWorlds(save));
  const feed = feedScale(totalYummies(save.lessons));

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

  const wearOutfit = (outfitId: OutfitId | null) => {
    touched();
    onEquipOutfit(outfitId);
  };

  const selectedItem = selected ? decorItem(selected.item) : null;
  const selectedSpotName = selected?.from ? ROOM_SPOTS.find((s) => s.id === selected.from)?.name : null;

  return (
    <div className="home-screen r38-home" data-screen="pip-home">
      <header className="topbar topbar--map r38-topbar">
        <BackButton onClick={onBack} label="Back to home" />
        <div className="lesson-chip r38-title">
          <span className="r38-title__icon" aria-hidden="true">
            <HouseIcon size={20} />
          </span>
          <span className="r38-title__text">Pip's Home</span>
        </div>
        <div className="r38-topbar__right">
          <div className="chip chip--yum r38-balance" title="Yummies to spend" aria-label={`${balance} yummies to spend`} data-testid="home-balance">
            <BerryIcon size={18} tone="gold" />
            <span>{balance}</span>
          </div>
          <MuteButton muted={save.muted} onToggle={onToggleMute} />
        </div>
      </header>

      <main className="r38-main">
        <div className="r38-room-wrap">
          <div className={`r38-room ${selected ? 'is-placing' : ''}`} data-testid="pip-room">
            <RoomBackdrop />
            <div className="r38-room__pip">
              <Mathling stage={stage} pose="idle" feed={feed} outfit={home.outfit} title={`${profileName}'s Pip at home`} />
            </div>

            {!home.nudgeDone && (
              <div className="r38-room__nudge" data-testid="home-nudge">
                Pick something for my room!
              </div>
            )}

            {ROOM_SPOTS.map((spot) => {
              const placed = home.placements[spot.id];
              const isSelected = !!placed && selected?.item === placed;
              return (
                <button
                  key={spot.id}
                  type="button"
                  className={`r38-spot ${placed ? 'has-item' : ''} ${isSelected ? 'is-selected' : ''} ${selected && !placed ? 'wants-item' : ''}`}
                  style={SPOT_POS[spot.id]}
                  onClick={() => tapSpot(spot.id)}
                  data-spot={spot.id}
                  aria-label={
                    placed
                      ? `${spot.name}: ${decorItem(placed).name}${isSelected ? '. Tap again to leave it.' : '. Tap to move or take it out.'}`
                      : `${spot.name}: empty${selectedItem ? `. Put ${selectedItem.name} here.` : ''}`
                  }
                >
                  {placed ? (
                    <span className="r38-spot__art">
                      <DecorArt id={placed} />
                    </span>
                  ) : (
                    <span className="r38-spot__empty" aria-hidden="true">
                      {selected ? '+' : ''}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="r38-helper" aria-live="polite">
            {selectedItem ? (
              <span className="r38-helper__text">
                {selected?.from ? `Move ${selectedItem.name} from the ${selectedSpotName}.` : `Tap a spot to put ${selectedItem.name} in my room!`}
              </span>
            ) : (
              <span className="r38-helper__text">Tap a spot in the room, or pick something below.</span>
            )}
            {selected?.from && (
              <button type="button" className="r38-remove-btn" onClick={removeSelected} data-action="remove-decor">
                Take it out
              </button>
            )}
            {selected && <button type="button" className="r38-cancel-btn" onClick={() => setSelected(null)}>Cancel</button>}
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
            Outfits for Pip
          </button>
        </div>

        {tab === 'room' ? (
          <section className="r38-tray" aria-label="Decoration shelf">
            <div className="r38-tray__head">
              <h2>Pick something for Pip's room</h2>
              <span className="r38-tray__note">Yummies you earn in lessons buy these.</span>
            </div>
            <div className="r38-grid">
              {DECOR_ITEMS.map((item) => {
                const owned = home.decor.includes(item.id);
                const spot = placeOf(home, item.id);
                const short = balance < item.price;
                const isPicked = selected?.item === item.id;
                return (
                  <div
                    key={item.id}
                    className={`r38-item ${owned ? 'is-owned' : 'is-shop'} ${spot ? 'is-placed' : ''} ${isPicked ? 'is-picked' : ''}`}
                    data-item={item.id}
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
                    ) : (
                      <button
                        type="button"
                        className={`r38-buy-btn ${short ? 'is-short' : ''}`}
                        onClick={() => buyDecor(item.id)}
                        disabled={short}
                        data-action={`buy-${item.id}`}
                        aria-label={
                          short
                            ? `${item.name} costs ${item.price} yummies. Earn ${item.price - balance} more.`
                            : `Buy ${item.name} for ${item.price} yummies.`
                        }
                      >
                        <BerryIcon size={15} tone="gold" />
                        <span>{item.price}</span>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        ) : (
          <section className="r38-tray" aria-label="Outfits for Pip">
            <div className="r38-tray__head">
              <h2>Dress up Pip</h2>
              <span className="r38-tray__note">Pip wears the outfit in lessons too!</span>
            </div>
            <div className="r38-outfit-grid">
              <div className={`r38-outfit-card ${home.outfit === null ? 'is-worn' : ''}`} data-outfit="none">
                <span className="r38-outfit-card__art">
                  <Mathling stage={3} pose="idle" outfit={null} title="Pip with no outfit" />
                </span>
                <span className="r38-outfit-card__name">Classic Pip</span>
                {home.outfit === null ? (
                  <span className="r38-worn-tag">On Pip</span>
                ) : (
                  <button type="button" className="r38-wear-btn" onClick={() => wearOutfit(null)} data-action="wear-none">
                    Take off
                  </button>
                )}
              </div>

              {OUTFIT_ITEMS.map((outfit) => {
                const owned = home.outfits.includes(outfit.id);
                const worn = home.outfit === outfit.id;
                const short = balance < outfit.price;
                return (
                  <div key={outfit.id} className={`r38-outfit-card ${worn ? 'is-worn' : ''} ${owned ? 'is-owned' : 'is-shop'}`} data-outfit={outfit.id}>
                    <span className="r38-outfit-card__art">
                      <Mathling stage={3} pose="idle" outfit={outfit.id} title={`Pip wearing the ${outfit.name}`} />
                    </span>
                    <span className="r38-outfit-card__name">{outfit.name}</span>
                    {worn ? (
                      <span className="r38-worn-tag">On Pip</span>
                    ) : owned ? (
                      <button
                        type="button"
                        className="r38-wear-btn"
                        onClick={() => wearOutfit(outfit.id)}
                        data-action={`wear-${outfit.id}`}
                        aria-label={`Put the ${outfit.name} on Pip.`}
                      >
                        Put on
                      </button>
                    ) : (
                      <button
                        type="button"
                        className={`r38-buy-btn ${short ? 'is-short' : ''}`}
                        onClick={() => buyOrWear(outfit.id)}
                        disabled={short}
                        data-action={`buy-${outfit.id}`}
                        aria-label={
                          short
                            ? `${outfit.name} costs ${outfit.price} yummies. Earn ${outfit.price - balance} more.`
                            : `Buy ${outfit.name} for ${outfit.price} yummies and put it on Pip.`
                        }
                      >
                        <BerryIcon size={15} tone="gold" />
                        <span>{outfit.price}</span>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
