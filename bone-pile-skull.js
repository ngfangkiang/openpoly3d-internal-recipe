// Asset: bone_pile_skull | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Stylized dungeon ossuary mound with sculpted hero skull, ribcage arch, stacked femurs, optional ritual candle & broken blade.

export const meta = {
  id: 'bone_pile_skull',
  name: 'Dungeon Bone Pile & Skull',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'dungeon_scatter', 'ritual_focal', 'customizable_colorway'],
  sceneTags: ['dungeon', 'bone', 'skull', 'skeleton', 'crypt', 'prop', 'fantasy', 'ossuary'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown of the hero skull for perched candles, curses, or small relics',
    slot_1: 'Front-right stone offering ledge for loot pickups or keys',
    vfx_emitter: 'Center of the bone pile for eerie mist, wisps, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'catacomb_ivory',
      options: ['catacomb_ivory', 'charred_ash', 'mossy_crypt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pileRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.42,
      max: 0.72,
      step: 0.05
    },
    hasRitualCandle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBrokenBlade: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Catacomb Ossuary Pile',
      values: {
        colorway: 'catacomb_ivory',
        accentColor: '',
        pileRadius: 0.56,
        hasRitualCandle: true,
        hasBrokenBlade: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Charred Remnants',
      values: {
        colorway: 'charred_ash',
        accentColor: '',
        pileRadius: 0.42,
        hasRitualCandle: false,
        hasBrokenBlade: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Mossy Crypt Mound',
      values: {
        colorway: 'mossy_crypt',
        accentColor: '',
        pileRadius: 0.72,
        hasRitualCandle: true,
        hasBrokenBlade: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Cursed Midnight Shrine',
      values: {
        colorway: 'charred_ash',
        accentColor: '#00E5FF',
        pileRadius: 0.58,
        hasRitualCandle: true,
        hasBrokenBlade: false,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Fallen Knight Grave',
      values: {
        colorway: 'mossy_crypt',
        accentColor: '#FF9E2C',
        pileRadius: 0.64,
        hasRitualCandle: false,
        hasBrokenBlade: true,
        nightMode: false,
        scale: 0.95
      }
    }
  },
  relatedAssets: [
    'stylized_treasure_chest',
    'dungeon_iron_brazier',
    'stone_crypt_sarcophagus',
    'wall_mounted_torch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh,
    makeRoundedBox, makeSmoothBlob, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['catacomb_ivory', 'charred_ash', 'mossy_crypt'], 'catacomb_ivory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pileRadius = clamp(options.pileRadius, 0.42, 0.72, 0.56);
  const hasRitualCandle = options.hasRitualCandle !== undefined ? Boolean(options.hasRitualCandle) : true;
  const hasBrokenBlade = options.hasBrokenBlade !== undefined ? Boolean(options.hasBrokenBlade) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, pileRadius, hasRitualCandle, hasBrokenBlade, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    catacomb_ivory: {
      bone: '#E9DFCA',
      boneAged: '#C4B395',
      soil: '#524943',
      stone: '#737B85',
      iron: '#454C56',
      gold: '#D4A24C',
      leather: '#5A3A22',
      wax: '#F2E4C8',
      glow: '#FF9E2C',
      moss: '#4D7344'
    },
    charred_ash: {
      bone: '#CFC7BA',
      boneAged: '#8C8175',
      soil: '#363235',
      stone: '#525760',
      iron: '#323740',
      gold: '#C48E3F',
      leather: '#3E2B22',
      wax: '#B8424A',
      glow: '#00E5FF',
      moss: '#5C5552'
    },
    mossy_crypt: {
      bone: '#DDD8C2',
      boneAged: '#A4A388',
      soil: '#444E3E',
      stone: '#66756D',
      iron: '#4B524E',
      gold: '#CFA148',
      leather: '#4E3924',
      wax: '#E7DFC5',
      glow: '#58E68C',
      moss: '#3E7A48'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.catacomb_ivory;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rPile = pileRadius * S;
  const moundH = 0.22 * S;
  const rSkull = 0.145 * S;
  const skullY = moundH + rSkull * 0.74;
  const rBoneShaft = 0.024 * S;
  const boneLen = Math.min(0.46 * S, rPile * 0.82);
  const rCandle = 0.036 * S;
  const candleH = 0.14 * S;
  const L = strictLayout({
    S,
    rPile,
    moundH,
    rSkull,
    skullY,
    rBoneShaft,
    boneLen,
    rCandle,
    candleH,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matBone = makeMat('mat_bone_primary', 'organic_skin', {
    color: pal.bone,
    roughness: 0.56,
    metalness: 0.02,
    microTexture: true,
    microKind: 'horn_bone',
    aoMode: 'warm'
  });
  const matBoneAged = makeMat('mat_bone_aged', 'secondary_trim', {
    color: pal.boneAged,
    roughness: 0.68,
    metalness: 0.02,
    microTexture: true,
    microKind: 'horn_bone',
    aoMode: 'warm'
  });
  const matSocketDark = makeMat('mat_socket_dark', 'secondary_trim', {
    color: '#231E22',
    roughness: 0.88,
    metalness: 0.02
  });
  const matSoil = makeMat('mat_mound_soil', 'stone_mineral', {
    color: pal.soil,
    roughness: 0.90,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matStone = makeMat('mat_crypt_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.84,
    metalness: 0.03,
    microTexture: true,
    microKind: 'stone'
  });
  const matIron = makeMat('mat_iron_relic', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matGold = makeMat('mat_gold_accent', 'metal_hardware', {
    color: pal.gold,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_leather_wrap', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather'
  });
  const matWax = makeMat('mat_wax_candle', 'primary_surface', {
    color: pal.wax,
    roughness: 0.44,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matArcaneGlow = makeMat('mat_arcane_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_candle_flame', 'emissive_core', {
    color: '#FFE08A',
    roughness: 0.10,
    metalness: 0.05,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.75 : 0.65,
    dayEmissive: '#FF9E2C',
    dayEmissiveIntensity: 0.65,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.75,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.catacomb_ivory;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bone_primary) matByName.mat_bone_primary.color.set(p.bone);
    if (matByName.mat_bone_aged) matByName.mat_bone_aged.color.set(p.boneAged);
    if (matByName.mat_mound_soil) matByName.mat_mound_soil.color.set(p.soil);
    if (matByName.mat_crypt_stone) matByName.mat_crypt_stone.color.set(p.stone);
    if (matByName.mat_iron_relic) matByName.mat_iron_relic.color.set(p.iron);
    if (matByName.mat_gold_accent) matByName.mat_gold_accent.color.set(p.gold);
    if (matByName.mat_leather_wrap) matByName.mat_leather_wrap.color.set(p.leather);
    if (matByName.mat_wax_candle) matByName.mat_wax_candle.color.set(p.wax);
    if (matByName.mat_arcane_glow) {
      matByName.mat_arcane_glow.color.set(gHex);
      setDayEmissive(matByName.mat_arcane_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_arcane_glow, gHex, 1.55);
    }
    if (matByName.mat_candle_flame) {
      setDayEmissive(matByName.mat_candle_flame, '#FF9E2C', 0.65);
      setNightEmissive(matByName.mat_candle_flame, gHex, 1.75);
    }
  });

  // 1. Primary Massing: Grounded Earthen & Rubble Mound Base
  const moundProfile = [
    [0, 0],
    [L.rPile * 1.02, 0],
    [L.rPile * 0.96, L.moundH * 0.24],
    [L.rPile * 0.78, L.moundH * 0.62],
    [L.rPile * 0.46, L.moundH * 0.94],
    [0, L.moundH]
  ];
  const moundGeo = makeLatheProfile(moundProfile, 18, [1.06, 1.0, 0.96], 40);
  const moundMesh = markNamedPart(makeMesh('bone_mound_base', moundGeo, matSoil));
  moundMesh.position.set(0, 0, 0);
  animGroup.add(moundMesh);
  moundGeo.dispose();

  // Secondary organic rubble bolster for irregular silhouette
  const rubbleBolsterGeo = makeSmoothBlob(L.rPile * 0.56, {
    wSeg: 12, hSeg: 9, amp: 0.14, freq: 2.6, scaleX: 1.18, scaleY: 0.36, scaleZ: 1.05, seed: 11
  });
  const rubbleBolster = makeMesh('mound_rubble_core', rubbleBolsterGeo, matSoil);
  rubbleBolster.position.set(-0.04 * S, L.moundH * 0.48, -0.05 * S);
  animGroup.add(rubbleBolster);
  rubbleBolsterGeo.dispose();

  // Perimeter cracked dungeon flagstones & rubble stones
  const stoneSpecs = [
    [-0.78, 0.46, 0.14, 0.055, 0.11, 0.25],
    [0.74, 0.50, 0.13, 0.050, 0.12, -0.40],
    [-0.82, -0.44, 0.16, 0.068, 0.13, 0.62],
    [0.80, -0.38, 0.15, 0.062, 0.12, -0.55],
    [0.05, -0.86, 0.18, 0.072, 0.12, 0.15]
  ];
  for (const [idx, spec] of stoneSpecs.entries()) {
    const [sx, sz, sw, sh, sd, ry] = spec;
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(
      makeRoundedBox(sw * S, sh * S, sd * S, 0.014 * S, 1, 2.2)
    ));
    const rock = makeMesh(`crypt_stone_${idx + 1}`, rockGeo, matStone);
    rock.position.set(sx * L.rPile, sh * S * 0.46, sz * L.rPile);
    rock.rotation.set((rand() - 0.5) * 0.06, ry, (rand() - 0.5) * 0.06);
    animGroup.add(rock);
    rockGeo.dispose();
  }

  // Front carved dungeon rune slab with canvas decal
  const runeSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.042 * S, 0.16 * S, 0.010 * S, 1, 2.5));
  const runeSlab = markNamedPart(makeMesh('front_rune_slab', runeSlabGeo, matStone));
  runeSlab.position.set(0.10 * S, 0.021 * S, L.rPile * 0.84);
  runeSlab.rotation.y = -0.18;
  animGroup.add(runeSlab);
  runeSlabGeo.dispose();

  const matRuneDecal = makeCanvasDecal('mat_crypt_rune_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8CFC0';
    ctx2d.lineWidth = 7;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#A89B86';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 28);
    ctx2d.lineTo(w * 0.72, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 28);
    ctx2d.lineTo(w * 0.28, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2C166';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 11, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 160,
    roughness: 0.65,
    metalness: 0.08,
    dayEmissive: '#000000',
    dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });
  mountSurfaceDecal('front_slab_rune', runeSlab, matRuneDecal, [0.19 * S, 0.12 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Helper to build a stylized femur / long bone with bowed shaft & dual condyle knobs
  const buildLongBone = (name, len, rShaft, mat, parent, pos, rot) => {
    const g = makeGroup(name);
    g.position.set(pos[0], pos[1], pos[2]);
    g.rotation.set(rot[0], rot[1], rot[2]);
    const half = len * 0.5;
    const pts = [
      [-half, 0, 0],
      [-half * 0.45, 0.008 * S, 0.005 * S],
      [0, 0.011 * S, 0],
      [half * 0.45, 0.007 * S, -0.004 * S],
      [half, 0, 0]
    ];
    const radii = [rShaft * 1.28, rShaft * 0.88, rShaft * 0.78, rShaft * 0.88, rShaft * 1.28];
    const shaftGeo = makeTaperedTube(pts, radii, 10, 8, { capEnds: true });
    g.add(makeMesh(`${name}_shaft`, shaftGeo, mat));
    shaftGeo.dispose();

    const knobGeo = makeSmoothBlob(rShaft * 1.15, {
      wSeg: 8, hSeg: 6, amp: 0.07, freq: 2.2, scaleX: 1.05, scaleY: 0.92, scaleZ: 0.95, seed: 3
    });
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const knob = makeMesh(`${name}_condyle_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, knobGeo, mat);
        knob.position.set(sx * (half + rShaft * 0.25), 0, sz * rShaft * 0.78);
        g.add(knob);
      }
    }
    knobGeo.dispose();
    parent.add(g);
    return g;
  };

  // Helper to build a stylized vinyl-chibi skull assembly
  const buildSkull = (prefix, rHead, matMain, matAccent, includeGlowEyes) => {
    const sg = makeGroup(`${prefix}_group`);

    // Cranium dome
    const craniumGeo = makeSmoothBlob(rHead, {
      wSeg: 14, hSeg: 11, amp: 0.045, freq: 2.0, scaleX: 0.96, scaleY: 1.02, scaleZ: 1.08, seed: 5
    });
    const cranium = markNamedPart(makeMesh(`${prefix}_cranium`, craniumGeo, matMain));
    cranium.position.set(0, rHead * 0.16, -rHead * 0.06);
    sg.add(cranium);
    craniumGeo.dispose();

    // Brow ridge & cheekbone bridge
    const browGeo = makeRoundedBox(rHead * 1.48, rHead * 0.30, rHead * 0.54, rHead * 0.12, 2, 2.3);
    const brow = makeMesh(`${prefix}_brow`, browGeo, matMain);
    brow.position.set(0, rHead * 0.28, rHead * 0.72);
    sg.add(brow);
    browGeo.dispose();

    // Upper jaw / maxilla
    const maxillaGeo = makeRoundedBox(rHead * 1.04, rHead * 0.56, rHead * 0.66, rHead * 0.16, 2, 2.4, 0.86);
    const maxilla = makeMesh(`${prefix}_maxilla`, maxillaGeo, matMain);
    maxilla.position.set(0, -rHead * 0.42, rHead * 0.66);
    sg.add(maxilla);
    maxillaGeo.dispose();

    // Cheekbones (zygomatic arches)
    const cheekGeo = makeSmoothBlob(rHead * 0.36, {
      wSeg: 8, hSeg: 7, amp: 0.05, freq: 2.0, scaleX: 1.1, scaleY: 0.85, scaleZ: 1.25, seed: 9
    });
    for (const sx of [-1, 1]) {
      const cheek = makeMesh(`${prefix}_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matMain);
      cheek.position.set(sx * rHead * 0.66, -rHead * 0.20, rHead * 0.54);
      sg.add(cheek);
    }
    cheekGeo.dispose();

    // Recessed dark orbital sockets & optional glowing embers
    const orbitGeo = makeSmoothBlob(rHead * 0.29, {
      wSeg: 10, hSeg: 8, amp: 0.03, freq: 1.8, scaleX: 1.04, scaleY: 1.12, scaleZ: 0.68, seed: 2
    });
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rHead * 0.12, 0)));
    for (const sx of [-1, 1]) {
      const orbit = makeMesh(`${prefix}_orbit_${sx > 0 ? 'l' : 'r'}`, orbitGeo, matSocketDark);
      orbit.position.set(sx * rHead * 0.36, -rHead * 0.02, rHead * 0.86);
      orbit.rotation.y = sx * 0.22;
      sg.add(orbit);

      if (includeGlowEyes) {
        const ember = makeMesh(`${prefix}_eye_glow_${sx > 0 ? 'l' : 'r'}`, emberGeo, matArcaneGlow, false);
        ember.position.set(sx * rHead * 0.36, -rHead * 0.03, rHead * 0.96);
        sg.add(ember);
      }
    }
    orbitGeo.dispose();
    emberGeo.dispose();

    // Inverted heart / triangular nasal aperture
    const noseGeo = makeBeveledExtrude(
      [[0, rHead * 0.14], [rHead * 0.11, -rHead * 0.12], [-rHead * 0.11, -rHead * 0.12]],
      rHead * 0.16, rHead * 0.02, { axis: 'z', cornerRadius: rHead * 0.025, bevelSegments: 1 }
    );
    const nose = makeMesh(`${prefix}_nasal_cavity`, noseGeo, matSocketDark);
    nose.position.set(0, -rHead * 0.30, rHead * 0.95);
    sg.add(nose);
    noseGeo.dispose();

    // Chunky stylized upper teeth row
    const toothGeo = makeRoundedBox(rHead * 0.16, rHead * 0.20, rHead * 0.14, rHead * 0.04, 1, 2.2);
    for (let ti = -2; ti <= 2; ti++) {
      const tAng = ti * 0.24;
      const tooth = makeMesh(`${prefix}_tooth_${ti + 3}`, toothGeo, matAccent);
      tooth.position.set(
        Math.sin(tAng) * rHead * 0.44,
        -rHead * 0.72,
        rHead * 0.62 + Math.cos(tAng) * rHead * 0.36
      );
      tooth.rotation.y = tAng;
      sg.add(tooth);
    }
    toothGeo.dispose();

    return sg;
  };

  // 2. Hero Focal Skull + Slightly Ajar Mandible
  const heroSkull = buildSkull('hero_skull', L.rSkull, matBone, matBoneAged, true);
  heroSkull.position.set(-0.02 * S, L.skullY, 0.06 * S);
  heroSkull.rotation.set(-0.14, 0.24, 0.11);
  animGroup.add(heroSkull);

  // Separate detached lower mandible resting in front-left of hero skull
  const jawCurve = [
    [-L.rSkull * 0.64, 0.035 * S, -0.04 * S],
    [-L.rSkull * 0.52, 0.0, 0.04 * S],
    [0, -0.012 * S, 0.095 * S],
    [L.rSkull * 0.52, 0.0, 0.04 * S],
    [L.rSkull * 0.64, 0.035 * S, -0.04 * S]
  ];
  const jawGeo = makeTaperedTube(jawCurve, [0.022 * S, 0.026 * S, 0.028 * S, 0.026 * S, 0.022 * S], 12, 8, {
    profile: 'rect',
    aspect: 1.2,
    capEnds: true
  });
  const detachedJaw = markNamedPart(makeMesh('hero_skull_mandible', jawGeo, matBoneAged));
  detachedJaw.position.set(-0.10 * S, L.moundH * 0.58, 0.24 * S);
  detachedJaw.rotation.set(0.24, -0.35, -0.14);
  animGroup.add(detachedJaw);
  jawGeo.dispose();

  // Secondary smaller skull partially buried on right-rear flank (back_34 & top_down interest)
  const sideSkull = buildSkull('side_skull', L.rSkull * 0.74, matBoneAged, matBone, false);
  sideSkull.position.set(L.rPile * 0.44, L.moundH * 0.76, -L.rPile * 0.24);
  sideSkull.rotation.set(0.32, 1.85, -0.26);
  animGroup.add(sideSkull);

  // 3. Secondary Massing: Partially Buried Ribcage Arch (Back-3/4 & Left-Flank Hero Silhouette)
  const ribGroup = markNamedPart(makeGroup('ribcage_arch'));
  ribGroup.position.set(-L.rPile * 0.28, L.moundH * 0.52, -L.rPile * 0.30);
  ribGroup.rotation.set(0.18, -0.58, 0.22);
  animGroup.add(ribGroup);

  const spinePts = [
    [0, -0.04 * S, -0.18 * S],
    [0, 0.06 * S, -0.08 * S],
    [0, 0.11 * S, 0.05 * S],
    [0, 0.08 * S, 0.17 * S]
  ];
  const spineGeo = makeTaperedTube(spinePts, [0.026 * S, 0.028 * S, 0.026 * S, 0.022 * S], 10, 8, { capEnds: true });
  ribGroup.add(makeMesh('ribcage_spine', spineGeo, matBoneAged));
  spineGeo.dispose();

  const ribPairConfigs = [
    [-0.10 * S, 0.05 * S, 0.15 * S, 0.11 * S],
    [0.0 * S, 0.09 * S, 0.18 * S, 0.13 * S],
    [0.10 * S, 0.08 * S, 0.16 * S, 0.11 * S]
  ];
  for (const [ri, cfg] of ribPairConfigs.entries()) {
    const [rz, ry, rxSpan, rDrop] = cfg;
    for (const sx of [-1, 1]) {
      const ribPts = [
        [0, ry, rz],
        [sx * rxSpan * 0.72, ry + 0.03 * S, rz + 0.02 * S],
        [sx * rxSpan, ry - rDrop * 0.45, rz + 0.04 * S],
        [sx * rxSpan * 0.62, ry - rDrop, rz + 0.05 * S]
      ];
      const ribGeo = makeTaperedTube(ribPts, [0.015 * S, 0.014 * S, 0.012 * S, 0.009 * S], 10, 7, {
        profile: 'strap',
        aspect: 0.65,
        capEnds: true
      });
      ribGroup.add(makeMesh(`rib_${ri + 1}_${sx > 0 ? 'l' : 'r'}`, ribGeo, ri % 2 === 0 ? matBone : matBoneAged));
      ribGeo.dispose();
    }
  }

  // 4. Stacked & Radial Long Bones (Femurs / Humerus) Embedded into Mound
  const bonePlacements = [
    { pos: [-0.14 * S, L.moundH * 0.56, 0.16 * S], rot: [0.16, 0.42, -0.24], len: L.boneLen * 1.0, mat: matBone },
    { pos: [0.16 * S, L.moundH * 0.52, 0.18 * S], rot: [-0.12, -0.68, 0.28], len: L.boneLen * 0.94, mat: matBoneAged },
    { pos: [0.02 * S, L.moundH * 0.34, 0.32 * S], rot: [0.06, 0.14, -0.05], len: L.boneLen * 0.88, mat: matBone },
    { pos: [-0.26 * S, L.moundH * 0.42, 0.02 * S], rot: [0.22, 1.18, -0.22], len: L.boneLen * 0.92, mat: matBoneAged },
    { pos: [0.24 * S, L.moundH * 0.40, -0.04 * S], rot: [-0.18, -1.25, 0.24], len: L.boneLen * 0.96, mat: matBone },
    { pos: [-0.04 * S, L.moundH * 0.44, -0.28 * S], rot: [-0.15, 0.28, 0.14], len: L.boneLen * 0.90, mat: matBone }
  ];
  for (const [bi, bp] of bonePlacements.entries()) {
    buildLongBone(`long_bone_${bi + 1}`, bp.len, L.rBoneShaft, bp.mat, animGroup, bp.pos, bp.rot);
  }

  // 5. Optional Structure Knob #1: Melted Ritual Candle perched on a brass saucer atop the rear-right stone
  if (hasRitualCandle) {
    const candleGroup = markNamedPart(makeGroup('ritual_candle_assembly'));
    candleGroup.position.set(L.rPile * 0.36, L.moundH * 0.72, 0.18 * S);
    candleGroup.rotation.set(0.06, -0.30, -0.08);
    animGroup.add(candleGroup);

    const saucerGeo = makeLatheProfile([
      [0, 0],
      [L.rCandle * 1.65, 0],
      [L.rCandle * 1.85, 0.016 * S],
      [L.rCandle * 1.55, 0.024 * S],
      [L.rCandle * 1.20, 0.012 * S],
      [0, 0.012 * S]
    ], 14, null, 35);
    candleGroup.add(makeMesh('candle_saucer', saucerGeo, matGold));
    saucerGeo.dispose();

    const waxGeo = makeLatheProfile([
      [0, 0.010 * S],
      [L.rCandle * 1.08, 0.010 * S],
      [L.rCandle * 0.96, L.candleH * 0.55],
      [L.rCandle * 1.04, L.candleH * 0.92],
      [L.rCandle * 0.78, L.candleH],
      [0, L.candleH * 0.92]
    ], 14, null, 35);
    candleGroup.add(makeMesh('candle_wax_pillar', waxGeo, matWax));
    waxGeo.dispose();

    // Sculpted wax drips around rim
    const dripGeo = makeSmoothBlob(L.rCandle * 0.26, {
      wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.2, scaleX: 0.85, scaleY: 2.1, scaleZ: 0.85, seed: 13
    });
    for (const [di, ang] of [0.4, 2.3, 4.4].entries()) {
      const drip = makeMesh(`candle_drip_${di + 1}`, dripGeo, matWax);
      drip.position.set(
        Math.cos(ang) * L.rCandle * 0.96,
        L.candleH * (0.72 - di * 0.08),
        Math.sin(ang) * L.rCandle * 0.96
      );
      candleGroup.add(drip);
    }
    dripGeo.dispose();

    const wickGeo = makeLatheProfile([
      [0, L.candleH * 0.92],
      [0.004 * S, L.candleH * 0.92],
      [0.003 * S, L.candleH + 0.018 * S],
      [0, L.candleH + 0.018 * S]
    ], 8);
    candleGroup.add(makeMesh('candle_wick', wickGeo, matSocketDark));
    wickGeo.dispose();

    const flameGeo = makeLatheProfile([
      [0, 0],
      [0.016 * S, 0.014 * S],
      [0.018 * S, 0.032 * S],
      [0.009 * S, 0.056 * S],
      [0, 0.072 * S]
    ], 12);
    const flame = markNamedPart(makeMesh('candle_flame', flameGeo, matFlame, false));
    flame.position.set(0, L.candleH + 0.014 * S, 0);
    candleGroup.add(flame);
    flameGeo.dispose();
  }

  // 6. Optional Structure Knob #2: Broken Rusted Iron Blade & Scattered Dungeon Coins
  if (hasBrokenBlade) {
    const bladeGroup = markNamedPart(makeGroup('broken_dungeon_blade'));
    bladeGroup.position.set(-L.rPile * 0.40, L.moundH * 0.68, 0.08 * S);
    bladeGroup.rotation.set(0.28, 0.45, 0.34);
    animGroup.add(bladeGroup);

    // Jagged broken blade stub embedded into the mound
    const stubGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.032 * S, 0],
      [0.032 * S, 0],
      [0.028 * S, -0.14 * S],
      [0.005 * S, -0.18 * S],
      [-0.024 * S, -0.15 * S]
    ], 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
    bladeGroup.add(makeMesh('broken_blade_steel', stubGeo, matIron));
    stubGeo.dispose();

    // Crossguard
    const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.028 * S, 0.034 * S, 0.008 * S, 1, 2.5));
    const guard = makeMesh('broken_blade_guard', guardGeo, matGold);
    guard.position.set(0, 0.012 * S, 0);
    bladeGroup.add(guard);
    guardGeo.dispose();

    // Leather-wrapped grip
    const gripGeo = makeLatheProfile([
      [0, 0.024 * S],
      [0.019 * S, 0.024 * S],
      [0.016 * S, 0.075 * S],
      [0.019 * S, 0.125 * S],
      [0, 0.125 * S]
    ], 10);
    bladeGroup.add(makeMesh('broken_blade_grip', gripGeo, matLeather));
    gripGeo.dispose();

    // Chunky faceted pommel
    const pommelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
    const pommel = makeMesh('broken_blade_pommel', pommelGeo, matGold);
    pommel.position.set(0, 0.146 * S, 0);
    bladeGroup.add(pommel);
    pommelGeo.dispose();

    // Scattered ancient coins near the front rune slab
    const coinGeo = makeLatheProfile([
      [0, 0],
      [0.024 * S, 0],
      [0.024 * S, 0.007 * S],
      [0, 0.007 * S]
    ], 10);
    const coinSpots = [
      [-0.14 * S, 0.008 * S, L.rPile * 0.86],
      [-0.10 * S, 0.014 * S, L.rPile * 0.83],
      [0.24 * S, 0.008 * S, L.rPile * 0.78]
    ];
    for (const [ci, cs] of coinSpots.entries()) {
      const coin = makeMesh(`scattered_coin_${ci + 1}`, coinGeo, matGold);
      coin.position.set(cs[0], cs[1], cs[2]);
      coin.rotation.set(0.05 * ci, 0.8 * ci, -0.04 * ci);
      animGroup.add(coin);
    }
    coinGeo.dispose();
  }

  // 7. Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [-0.02 * S, L.skullY + L.rSkull * 1.18, 0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0.10 * S, 0.044 * S, L.rPile * 0.84], [0, -0.18, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('vfx_emitter', animGroup, [0, L.moundH + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_bone_pile',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}