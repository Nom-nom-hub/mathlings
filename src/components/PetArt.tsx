import type { PetId } from '../game/pet-data';
import { PetTaffy, PetGumdrop, PetClover, PetPebble } from './art/pets1';
import { PetMaple, PetKernel, PetMuffin, PetSplash } from './art/pets2';
import { PetCrust, PetCherry, PetSummit, PetNimbus } from './art/pets3';
import { PetBiscuit, PetTock, PetThimble, PetBramble, PetFrost, PetNova } from './art/pets4';
import { PetPogo, PetSly, PetTally, PetMango, PetJigsaw, PetCliff } from './art/pets5';
import { PetWren, PetQuill, PetEcho, PetRune, PetPoppy, PetFable } from './art/pets6';
import { PetDrizzle, PetBasil, PetPulse, PetSpark, PetCork, PetOrbit } from './art/pets7';
import { PetPuddle, PetAtlas, PetRiver, PetSunny, PetMomo, PetFern } from './art/pets8';
import { PetCrayon, PetSketch, PetFoldy, PetTempo, PetMelody, PetFrame } from './art/pets9';
import { PetDot, PetBubbles, PetZippy, PetPepper, PetPenny, PetHuggy } from './art/pets10';
import { PetRidge, PetTrek, PetOdds, PetDigit } from './art/pets11';
import {
  PetMimo, PetTango, PetScoop, PetWillow,
  PetNori, PetGizmo, PetDune, PetComet,
  PetKiko, PetZephyr, PetTuk, PetTerra,
  PetDoodle, PetEasel, PetBongo, PetAria,
  PetMitten, PetMuffet, PetButton, PetGusto,
  PetPatch, PetDash, PetLuna, PetKing,
} from './art/pets-round32';

/** The hand-built SVG art for one collectible Mathling. */
export function PetArt({ id, className = '' }: { id: PetId; className?: string }) {
  switch (id) {
    case 'taffy':
      return <PetTaffy className={className} />;
    case 'gumdrop':
      return <PetGumdrop className={className} />;
    case 'clover':
      return <PetClover className={className} />;
    case 'pebble':
      return <PetPebble className={className} />;
    case 'maple':
      return <PetMaple className={className} />;
    case 'kernel':
      return <PetKernel className={className} />;
    case 'muffin':
      return <PetMuffin className={className} />;
    case 'splash':
      return <PetSplash className={className} />;
    case 'crust':
      return <PetCrust className={className} />;
    case 'cherry':
      return <PetCherry className={className} />;
    case 'summit':
      return <PetSummit className={className} />;
    case 'nimbus':
      return <PetNimbus className={className} />;
    case 'biscuit':
      return <PetBiscuit className={className} />;
    case 'tock':
      return <PetTock className={className} />;
    case 'thimble':
      return <PetThimble className={className} />;
    case 'bramble':
      return <PetBramble className={className} />;
    case 'frost':
      return <PetFrost className={className} />;
    case 'nova':
      return <PetNova className={className} />;
    case 'pogo':
      return <PetPogo className={className} />;
    case 'sly':
      return <PetSly className={className} />;
    case 'tally':
      return <PetTally className={className} />;
    case 'mango':
      return <PetMango className={className} />;
    case 'jigsaw':
      return <PetJigsaw className={className} />;
    case 'cliff':
      return <PetCliff className={className} />;
    case 'wren':
      return <PetWren className={className} />;
    case 'quill':
      return <PetQuill className={className} />;
    case 'echo':
      return <PetEcho className={className} />;
    case 'rune':
      return <PetRune className={className} />;
    case 'poppy':
      return <PetPoppy className={className} />;
    case 'fable':
      return <PetFable className={className} />;
    case 'drizzle':
      return <PetDrizzle className={className} />;
    case 'basil':
      return <PetBasil className={className} />;
    case 'pulse':
      return <PetPulse className={className} />;
    case 'spark':
      return <PetSpark className={className} />;
    case 'cork':
      return <PetCork className={className} />;
    case 'orbit':
      return <PetOrbit className={className} />;
    case 'puddle':
      return <PetPuddle className={className} />;
    case 'atlas':
      return <PetAtlas className={className} />;
    case 'river':
      return <PetRiver className={className} />;
    case 'sunny':
      return <PetSunny className={className} />;
    case 'momo':
      return <PetMomo className={className} />;
    case 'fern':
      return <PetFern className={className} />;
    case 'crayon':
      return <PetCrayon className={className} />;
    case 'sketch':
      return <PetSketch className={className} />;
    case 'foldy':
      return <PetFoldy className={className} />;
    case 'tempo':
      return <PetTempo className={className} />;
    case 'melody':
      return <PetMelody className={className} />;
    case 'frame':
      return <PetFrame className={className} />;
    case 'dot':
      return <PetDot className={className} />;
    case 'bubbles':
      return <PetBubbles className={className} />;
    case 'zippy':
      return <PetZippy className={className} />;
    case 'pepper':
      return <PetPepper className={className} />;
    case 'penny':
      return <PetPenny className={className} />;
    case 'huggy':
      return <PetHuggy className={className} />;
    case 'ridge':
      return <PetRidge className={className} />;
    case 'trek':
      return <PetTrek className={className} />;
    case 'odds':
      return <PetOdds className={className} />;
    case 'digit':
      return <PetDigit className={className} />;
    case 'mimo':
      return <PetMimo className={className} />;
    case 'tango':
      return <PetTango className={className} />;
    case 'scoop':
      return <PetScoop className={className} />;
    case 'willow':
      return <PetWillow className={className} />;
    case 'nori':
      return <PetNori className={className} />;
    case 'gizmo':
      return <PetGizmo className={className} />;
    case 'dune':
      return <PetDune className={className} />;
    case 'comet':
      return <PetComet className={className} />;
    case 'kiko':
      return <PetKiko className={className} />;
    case 'zephyr':
      return <PetZephyr className={className} />;
    case 'tuk':
      return <PetTuk className={className} />;
    case 'terra':
      return <PetTerra className={className} />;
    case 'doodle':
      return <PetDoodle className={className} />;
    case 'easel':
      return <PetEasel className={className} />;
    case 'bongo':
      return <PetBongo className={className} />;
    case 'aria':
      return <PetAria className={className} />;
    case 'mitten':
      return <PetMitten className={className} />;
    case 'muffet':
      return <PetMuffet className={className} />;
    case 'button':
      return <PetButton className={className} />;
    case 'gusto':
      return <PetGusto className={className} />;
    case 'patch':
      return <PetPatch className={className} />;
    case 'dash':
      return <PetDash className={className} />;
    case 'luna':
      return <PetLuna className={className} />;
    case 'king':
      return <PetKing className={className} />;
    default:
      return null;
  }
}
