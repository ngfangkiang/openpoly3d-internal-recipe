// Asset: dungeon_skull_pile | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Sculpted stylized vinyl-chibi dungeon skull cairn with flagstone plinth, runic seal, crossed bones, embedded iron sword, and optional ritual candles.

export const meta = {
  id: 'dungeon_skull_pile',
  name: 'Dungeon Skull Pile',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'atmospheric_prop', 'night_glow', 'customizable_colorway'],
  sceneTags: ['dungeon', 'skull', 'bones', 'crypt', 'ritual', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown of the hero skull for stacking small relics, crowns, or status VFX',
    slot_1: 'Front runic stone offering tablet for placing small loot pickups or candles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_crypt',
      options: ['aged_crypt', 'cursed_necropolis', 'sun_bleached_catacomb']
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
      max: 0.74,
      step: 0.04
    },
    skullCount: {
      type: 'number',
      group: 'structure',
      default: 7,
      min: 4,
      max: 11,
      step: 1
    },
    hasRitualCandles: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Aged Crypt Cairn',
      values: { colorway: 'aged_crypt', accentColor: '', pileRadius: 0.56, skullCount: 7, hasRitualCandles: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Catacomb Cluster',
      values: { colorway: 'sun_bleached_catacomb', accentColor: '', pileRadius: 0.42, skullCount: 4, hasRitualCandles: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Bone Altar',
      values: { colorway: 'aged_crypt', accentColor: '', pileRadius: 0.74, skullCount: 11, hasRitualCandles: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Cursed Necropolis Glow',
      values: { colorway: 'cursed_necropolis', accentColor: '#00E5FF', pileRadius: 0.60, skullCount: 8, hasRitualCandles: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sun-Bleached Cairn',
      values: { colorway: 'sun_bleached_catacomb', accentColor: '#FF9E2C', pileRadius: 0.66, skullCount: 9, hasRitualCandles: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_wall_torch',
    'dungeon_iron_brazier',
    'stone_crypt_altar',
    'wooden_dungeon_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeDiamondBlade, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_crypt', 'cursed_necropolis', 'sun_bleached_catacomb'], 'aged_crypt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pileRadius = clamp(options.pileRadius, 0.42, 0.74, 0.56);
  const skullCount = clampInt(options.skullCount, 4, 11, 7);
  const hasRitualCandles = options.hasRitualCandles !== undefined ? Boolean(options.hasRitualCandles) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pileRadius, skullCount, hasRitualCandles, nightMode, scale: scaleVal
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
    aged_crypt: {
      bone: '#E6DCC8',
      boneShadow: '#25212A',
      stone: '#6E7580',
      soil: '#3D3A42',
      wax: '#F5E8C7',
      iron: '#3E4550',
      brass: '#C99B48',
      leather: '#5A3B26',
      soul: '#FF9E2C',
      flame: '#FF9E2C'
    },
    cursed_necropolis: {
      bone: '#CFD8D4',
      boneShadow: '#161E24',
      stone: '#4D5866',
      soil: '#2A3038',
      wax: '#D5DEE6',
      iron: '#2D3642',
      brass: '#8A9EB0',
      leather: '#382C36',
      soul: '#00E5FF',
      flame: '#00E5FF'
    },
    sun_bleached_catacomb: {
      bone: '#F3ECE0',
      boneShadow: '#3A2E25',
      stone: '#9C8D79',
      soil: '#6A5844',
      wax: '#FFF4DC',
      iron: '#564E48',
      brass: '#D8A84E',
      leather: '#734B2D',
      soul: '#FF7A2F',
      flame: '#FFAA33'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_crypt;
  const soulHex = resolveHex(accentColor, pal.soul);
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const rPile = pileRadius * S;
  const plinthH = 0.056 * S;
  const tabletH = 0.064 * S;
  const moundH = 0.25 * S;
  const rSkullBase = 0.105 * S;
  const crownY = plinthH + moundH + rSkullBase * 0.72;
  const crownTopY = crownY + rSkullBase * 1.18;
  const L = strictLayout({
    S,
    rPile,
    plinthH,
    tabletH,
    moundH,
    rSkullBase,
    crownY,
    crownTopY,
    skullCount,
    hasRitualCandles: hasRitualCandles ? 1 : 0
  });

  const matBone = makeMat('mat_skull_bone', 'organic_skin', {
    color: pal.bone,
    roughness: 0.56,
    metalness: 0.03,
    microTexture: true,
    microKind: 'horn_bone',
    aoMode: 'warm'
  });
  const matSocketDark = makeMat('mat_skull_socket', 'stone_mineral', {
    color: pal.boneShadow,
    roughness: 0.88,
    metalness: 0.02
  });
  const matStone = makeMat('mat_pile_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matSoil = makeMat('mat_pile_soil', 'stone_mineral', {
    color: pal.soil,
    roughness: 0.92,
    metalness: 0.0
  });
  const matWax = makeMat('mat_candle_wax', 'secondary_trim', {
    color: pal.wax,
    roughness: 0.42,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matIron = makeMat('mat_sword_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_sword_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_sword_leather', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.74,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather'
  });
  const matSoulGlow = makeMat('mat_soul_glow', 'emissive_core', {
    color: soulHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: soulHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: soulHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: soulHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_flame_glow', 'emissive_core', {
    color: flameHex,
    roughness: 0.12,
    metalness: 0.08,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.55 : 0.45,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.45,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matRuneDecal = makeCanvasDecal('mat_rune_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.44;
    ctx2d.fillStyle = '#2B2E36';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = soulHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.86, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.62, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rOuter * 0.62, cy + Math.sin(a) * rOuter * 0.62);
      ctx2d.lineTo(cx + Math.cos(a) * rOuter * 0.86, cy + Math.sin(a) * rOuter * 0.86);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = soulHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy - rOuter * 0.08, rOuter * 0.24, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillRect(cx - rOuter * 0.14, cy + rOuter * 0.06, rOuter * 0.28, rOuter * 0.18);
    ctx2d.fillStyle = '#2B2E36';
    ctx2d.beginPath();
    ctx2d.arc(cx - rOuter * 0.09, cy - rOuter * 0.06, rOuter * 0.06, 0, Math.PI * 2);
    ctx2d.arc(cx + rOuter * 0.09, cy - rOuter * 0.06, rOuter * 0.06, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    size: 256,
    clipCircle: true,
    roughness: 0.42,
    metalness: 0.14,
    emissive: soulHex,
    emissiveIntensity: nightMode ? 1.15 : 0.16,
    dayEmissive: soulHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: soulHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_crypt;
    const sHex = rHex(applied.accentColor, p.soul);
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_skull_bone) matByName.mat_skull_bone.color.set(p.bone);
    if (matByName.mat_skull_socket) matByName.mat_skull_socket.color.set(p.boneShadow);
    if (matByName.mat_pile_stone) matByName.mat_pile_stone.color.set(p.stone);
    if (matByName.mat_pile_soil) matByName.mat_pile_soil.color.set(p.soil);
    if (matByName.mat_candle_wax) matByName.mat_candle_wax.color.set(p.wax);
    if (matByName.mat_sword_iron) matByName.mat_sword_iron.color.set(p.iron);
    if (matByName.mat_sword_brass) matByName.mat_sword_brass.color.set(p.brass);
    if (matByName.mat_sword_leather) matByName.mat_sword_leather.color.set(p.leather);
    if (matByName.mat_soul_glow) {
      matByName.mat_soul_glow.color.set(sHex);
      setDayEmissive(matByName.mat_soul_glow, sHex, 0.22);
      setNightEmissive(matByName.mat_soul_glow, sHex, 1.45);
    }
    if (matByName.mat_flame_glow) {
      matByName.mat_flame_glow.color.set(fHex);
      setDayEmissive(matByName.mat_flame_glow, fHex, 0.45);
      setNightEmissive(matByName.mat_flame_glow, fHex, 1.55);
    }
    if (matByName.mat_rune_decal) {
      setDayEmissive(matByName.mat_rune_decal, sHex, 0.16);
      setNightEmissive(matByName.mat_rune_decal, sHex, 1.15);
    }
  });

  // 1. Primary Base: Octagonal Flagstone Plinth + Front Offering Tablet + Ash Cairn Mound
  const plinthPts = [];
  const plinthSides = 8;
  for (let i = 0; i < plinthSides; i++) {
    const a = (i / plinthSides) * Math.PI * 2 + Math.PI / 8;
    const rJitter = L.rPile * (0.98 + (i % 2 === 0 ? 0.06 : -0.02));
    plinthPts.push([Math.cos(a) * rJitter, Math.sin(a) * rJitter]);
  }
  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plinthPts, L.plinthH, 0.012 * S, {
    axis: 'y',
    cornerRadius: 0.028 * S,
    bevelSegments: 2
  }));
  const plinthMesh = markNamedPart(makeMesh('flagstone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const tabletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.25 * S, L.tabletH, 0.23 * S, 0.016 * S, 2, 2.5, 0.94));
  const tabletMesh = markNamedPart(makeMesh('front_rune_tablet', tabletGeo, matStone));
  tabletMesh.position.set(0, L.tabletH * 0.5, L.rPile * 0.86);
  animGroup.add(tabletMesh);
  tabletGeo.dispose();

  mountSurfaceDecal('front_rune_seal', tabletMesh, matRuneDecal, [0.16 * S, 0.16 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const moundGeo = makeSmoothBlob(L.rPile * 0.72, {
    wSeg: 14,
    hSeg: 9,
    amp: 0.075,
    freq: 2.6,
    scaleX: 1.04,
    scaleY: 0.46,
    scaleZ: 0.98,
    seed: 19
  });
  const moundMesh = markNamedPart(makeMesh('ash_cairn_mound', moundGeo, matSoil));
  moundMesh.position.set(0, L.plinthH + L.moundH * 0.34, -0.02 * S);
  animGroup.add(moundMesh);
  moundGeo.dispose();

  // 2. Sculpted Vinyl-Chibi Skulls (Primary & Secondary Pyramid Cairn)
  const buildSkull = (idx, pos, rot, skullS, hasGlowEyes) => {
    const grp = makeGroup(`skull_unit_${idx}`);
    grp.position.set(pos[0], pos[1], pos[2]);
    grp.rotation.set(rot[0], rot[1], rot[2]);

    const rCran = L.rSkullBase * skullS;
    const cranGeo = makeSmoothBlob(rCran, {
      wSeg: 10,
      hSeg: 7,
      amp: 0.032,
      freq: 2.3,
      scaleX: 0.94,
      scaleY: 1.02,
      scaleZ: 1.08,
      seed: 31 + idx * 7
    });
    const cranMesh = makeMesh(`skull_cranium_${idx}`, cranGeo, matBone);
    grp.add(cranMesh);
    cranGeo.dispose();

    const maxGeo = makeRoundedBox(rCran * 1.32, rCran * 0.58, rCran * 0.84, rCran * 0.20, 1, 2.35, 0.86);
    const maxMesh = makeMesh(`skull_maxilla_${idx}`, maxGeo, matBone);
    maxMesh.position.set(0, -rCran * 0.46, rCran * 0.38);
    grp.add(maxMesh);
    maxGeo.dispose();

    const rEye = rCran * 0.27;
    const eyeGeo = new THREE.SphereGeometry(rEye, 8, 6);
    eyeGeo.scale(1.06, 0.94, 0.52);
    for (const sx of [-1, 1]) {
      const eye = makeMesh(`skull_eye_${idx}_${sx > 0 ? 'l' : 'r'}`, eyeGeo, matSocketDark, false);
      eye.position.set(sx * rCran * 0.35, -rCran * 0.14, rCran * 0.78);
      eye.rotation.set(0.08, sx * 0.24, sx * -0.10);
      grp.add(eye);
    }
    eyeGeo.dispose();

    if (hasGlowEyes) {
      const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rEye * 0.44, 0)));
      for (const sx of [-1, 1]) {
        const ember = makeMesh(`skull_soul_ember_${idx}_${sx > 0 ? 'l' : 'r'}`, emberGeo, matSoulGlow, false);
        ember.position.set(sx * rCran * 0.35, -rCran * 0.14, rCran * 0.86);
        grp.add(ember);
      }
      emberGeo.dispose();
    }

    const noseGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rCran * 0.14, 0)));
    noseGeo.scale(0.82, 1.15, 0.55);
    const nose = makeMesh(`skull_nose_${idx}`, noseGeo, matSocketDark, false);
    nose.position.set(0, -rCran * 0.36, rCran * 0.82);
    grp.add(nose);
    noseGeo.dispose();

    const toothGeo = new THREE.BoxGeometry(rCran * 0.17, rCran * 0.22, rCran * 0.14);
    for (const [ti, tx] of [-0.26, 0, 0.26].entries()) {
      const tooth = makeMesh(`skull_tooth_${idx}_${ti}`, toothGeo, matBone, false);
      tooth.position.set(tx * rCran, -rCran * 0.74, rCran * 0.74);
      grp.add(tooth);
    }
    toothGeo.dispose();

    if (idx === 0) {
      markNamedPart(grp);
    }
    animGroup.add(grp);
  };

  // Hero Crown Skull (index 0)
  buildSkull(0, [0, L.crownY, 0.02 * S], [-0.08, 0.14, 0.05], 1.16, true);

  // Lower Ring Skulls (indices 1..6)
  const lowerAngles = [0.56, 1.56, 2.54, 3.60, 4.66, 5.72];
  const lowerCount = Math.min(6, L.skullCount - 1);
  for (let i = 0; i < lowerCount; i++) {
    const ang = lowerAngles[i];
    const rRing = L.rPile * (0.48 + (i % 2 === 0 ? 0.04 : -0.02));
    const sx = Math.sin(ang) * rRing;
    const sz = Math.cos(ang) * rRing;
    const sy = L.plinthH + L.rSkullBase * 0.82 + (i % 2) * 0.018 * S;
    const yaw = ang + (rand() - 0.5) * 0.38;
    const pitch = -0.18 + (rand() - 0.5) * 0.24;
    const roll = (rand() - 0.5) * 0.32;
    buildSkull(i + 1, [sx, sy, sz], [pitch, yaw, roll], 0.92 + (i % 3) * 0.06, false);
  }

  // Upper Tier Skulls (indices 7..10 when skullCount > 7)
  const upperAngles = [0.98, 2.68, 4.18, 5.38];
  const upperCount = Math.max(0, L.skullCount - 7);
  for (let j = 0; j < upperCount; j++) {
    const ang = upperAngles[j % upperAngles.length];
    const rRing = L.rPile * 0.27;
    const sx = Math.sin(ang) * rRing;
    const sz = Math.cos(ang) * rRing;
    const sy = L.plinthH + L.moundH * 0.72 + (j % 2) * 0.02 * S;
    buildSkull(7 + j, [sx, sy, sz], [-0.22, ang + 0.15, (j % 2 === 0 ? 1 : -1) * 0.16], 0.88, false);
  }

  // 3. Secondary Organic Props: Sculpted Femur Bones & Curved Rib Arcs (360° & Back-3/4 Detail)
  const femurLen = 0.28 * S;
  const rBone = 0.017 * S;
  const femurGeo = makeLatheProfile([
    [0, -femurLen * 0.5],
    [rBone * 1.45, -femurLen * 0.46],
    [rBone * 1.65, -femurLen * 0.38],
    [rBone * 0.92, -femurLen * 0.26],
    [rBone * 0.78, 0],
    [rBone * 0.92, femurLen * 0.26],
    [rBone * 1.65, femurLen * 0.38],
    [rBone * 1.45, femurLen * 0.46],
    [0, femurLen * 0.5]
  ], 10);

  const femurPlacements = [
    { pos: [-L.rPile * 0.36, L.plinthH + 0.04 * S, L.rPile * 0.62], rot: [1.38, 0.48, 0.52] },
    { pos: [L.rPile * 0.42, L.plinthH + 0.045 * S, L.rPile * 0.54], rot: [1.44, -0.58, -0.45] },
    { pos: [L.rPile * 0.44, L.plinthH + 0.05 * S, -L.rPile * 0.46], rot: [1.32, 0.78, 0.36] },
    { pos: [-L.rPile * 0.40, L.plinthH + 0.045 * S, -L.rPile * 0.48], rot: [1.48, -0.62, -0.32] },
    { pos: [0.02 * S, L.plinthH + 0.06 * S, -L.rPile * 0.62], rot: [1.52, 0.14, 1.42] }
  ];
  for (const [fi, fp] of femurPlacements.entries()) {
    const bone = makeMesh(`femur_bone_${fi + 1}`, femurGeo, matBone);
    bone.position.set(fp.pos[0], fp.pos[1], fp.pos[2]);
    bone.rotation.set(fp.rot[0], fp.rot[1], fp.rot[2]);
    animGroup.add(bone);
  }
  femurGeo.dispose();

  for (let ri = 0; ri < 3; ri++) {
    const rScale = 1.0 - ri * 0.12;
    const ribPts = [
      [-L.rPile * 0.18, L.plinthH + 0.04 * S, -L.rPile * 0.24 - ri * 0.055 * S],
      [-L.rPile * 0.46 * rScale, L.plinthH + 0.14 * S * rScale, -L.rPile * 0.28 - ri * 0.055 * S],
      [-L.rPile * 0.56 * rScale, L.plinthH + 0.24 * S * rScale, -L.rPile * 0.14 - ri * 0.05 * S],
      [-L.rPile * 0.42 * rScale, L.plinthH + 0.30 * S * rScale, -L.rPile * 0.02 - ri * 0.045 * S]
    ];
    const ribGeo = makeTaperedTube(ribPts, [0.018 * S, 0.015 * S, 0.012 * S, 0.008 * S], 10, 7, { capEnds: true });
    const ribMesh = makeMesh(`rib_arc_${ri + 1}`, ribGeo, matBone);
    animGroup.add(ribMesh);
    ribGeo.dispose();
  }

  // 4. Asymmetric Hero Focal Accent: Embedded Forged Iron Broadsword Hilt
  const swordGrp = markNamedPart(makeGroup('embedded_dungeon_sword'));
  swordGrp.position.set(L.rPile * 0.28, L.plinthH + L.moundH * 0.56, -L.rPile * 0.14);
  swordGrp.rotation.set(-0.20, -0.34, -0.28);
  animGroup.add(swordGrp);

  const bladeGeo = makeDiamondBlade(0.32 * S, 0.046 * S, 0.032 * S, 0.014 * S, 0.18);
  const bladeMesh = makeMesh('sword_blade', bladeGeo, matIron);
  bladeMesh.position.set(0, -0.18 * S, 0);
  bladeMesh.rotation.z = Math.PI;
  swordGrp.add(bladeMesh);
  bladeGeo.dispose();

  const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.028 * S, 0.034 * S, 0.008 * S, 1, 2.8));
  const guardMesh = makeMesh('sword_crossguard', guardGeo, matBrass);
  guardMesh.position.set(0, 0.02 * S, 0);
  swordGrp.add(guardMesh);
  guardGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, 0],
    [0.016 * S, 0.004 * S],
    [0.015 * S, 0.045 * S],
    [0.017 * S, 0.095 * S],
    [0.015 * S, 0.14 * S],
    [0, 0.145 * S]
  ], 10);
  const gripMesh = makeMesh('sword_grip', gripGeo, matLeather);
  gripMesh.position.set(0, 0.032 * S, 0);
  swordGrp.add(gripMesh);
  gripGeo.dispose();

  const pommelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const pommelMesh = makeMesh('sword_pommel', pommelGeo, matBrass);
  pommelMesh.position.set(0, 0.195 * S, 0);
  swordGrp.add(pommelMesh);
  pommelGeo.dispose();

  // 5. Perimeter Faceted Cobblestones & Iron Crypt Rings (Grounding + Back/Side Polish)
  const cobbleSpecs = [
    { pos: [-L.rPile * 0.78, L.plinthH + 0.025 * S, -L.rPile * 0.18], s: [0.11, 0.07, 0.09], rot: [0.12, 0.5, -0.08] },
    { pos: [L.rPile * 0.74, L.plinthH + 0.024 * S, -L.rPile * 0.34], s: [0.12, 0.075, 0.10], rot: [-0.08, 1.1, 0.10] },
    { pos: [L.rPile * 0.24, L.plinthH + 0.022 * S, -L.rPile * 0.80], s: [0.13, 0.068, 0.10], rot: [0.06, -0.4, 0.05] },
    { pos: [-L.rPile * 0.34, L.plinthH + 0.020 * S, L.rPile * 0.76], s: [0.09, 0.055, 0.08], rot: [0.05, 0.8, -0.06] }
  ];
  const baseCobbleGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(1, 0)));
  for (const [ci, cs] of cobbleSpecs.entries()) {
    const cob = makeMesh(`plinth_cobble_${ci + 1}`, baseCobbleGeo, matStone);
    cob.position.set(cs.pos[0], cs.pos[1], cs.pos[2]);
    cob.scale.set(cs.s[0] * S, cs.s[1] * S, cs.s[2] * S);
    cob.rotation.set(cs.rot[0], cs.rot[1], cs.rot[2]);
    animGroup.add(cob);
  }
  baseCobbleGeo.dispose();

  const shackleGeo = new THREE.TorusGeometry(0.042 * S, 0.009 * S, 7, 12);
  const shackleL = makeMesh('crypt_iron_ring_l', shackleGeo, matIron);
  shackleL.position.set(-L.rPile * 0.58, L.plinthH + 0.012 * S, L.rPile * 0.52);
  shackleL.rotation.set(Math.PI * 0.46, 0.2, 0.35);
  animGroup.add(shackleL);
  shackleGeo.dispose();

  // 6. Conditional Structure: Dripping Ritual Candles & Glowing Flames
  if (hasRitualCandles) {
    const candleSpecs = [
      { pos: [-L.rPile * 0.66, L.plinthH, L.rPile * 0.44], h: 0.19 * S, r: 0.036 * S, hasSaucer: true },
      { pos: [L.rPile * 0.68, L.plinthH, L.rPile * 0.22], h: 0.13 * S, r: 0.032 * S, hasSaucer: false },
      { pos: [-L.rPile * 0.50, L.plinthH, -L.rPile * 0.60], h: 0.105 * S, r: 0.030 * S, hasSaucer: false }
    ];

    const wickGeo = new THREE.CylinderGeometry(0.0035 * S, 0.0035 * S, 0.018 * S, 6);
    const flameGeo = makeLatheProfile([
      [0, 0],
      [0.012 * S, 0.010 * S],
      [0.015 * S, 0.024 * S],
      [0.009 * S, 0.044 * S],
      [0, 0.062 * S]
    ], 10);

    for (const [ci, cd] of candleSpecs.entries()) {
      const cGrp = makeGroup(`ritual_candle_${ci + 1}`);
      cGrp.position.set(cd.pos[0], cd.pos[1], cd.pos[2]);
      animGroup.add(cGrp);

      let baseOffsetY = -0.004 * S;
      if (cd.hasSaucer) {
        const saucerGeo = makeLatheProfile([
          [0, 0],
          [cd.r * 1.45, 0],
          [cd.r * 1.65, 0.014 * S],
          [cd.r * 1.50, 0.018 * S],
          [cd.r * 1.25, 0.008 * S],
          [0, 0.008 * S]
        ], 12);
        const saucer = makeMesh(`candle_saucer_${ci + 1}`, saucerGeo, matIron);
        cGrp.add(saucer);
        saucerGeo.dispose();
        baseOffsetY = 0.006 * S;
      }

      const bodyGeo = makeLatheProfile([
        [0, 0],
        [cd.r * 1.08, 0],
        [cd.r * 1.04, cd.h * 0.35],
        [cd.r * 0.96, cd.h * 0.82],
        [cd.r * 1.02, cd.h * 0.96],
        [cd.r * 0.72, cd.h],
        [0, cd.h * 0.94]
      ], 12);
      const bodyMesh = makeMesh(`candle_wax_${ci + 1}`, bodyGeo, matWax);
      bodyMesh.position.set(0, baseOffsetY, 0);
      cGrp.add(bodyMesh);
      bodyGeo.dispose();

      const dripGeo = makeSmoothBlob(cd.r * 0.42, {
        wSeg: 8, hSeg: 6, amp: 0.12, freq: 3.0, scaleX: 0.85, scaleY: 1.55, scaleZ: 0.85, seed: 50 + ci
      });
      const drip = makeMesh(`candle_drip_${ci + 1}`, dripGeo, matWax, false);
      drip.position.set(cd.r * 0.82, baseOffsetY + cd.h * 0.72, cd.r * 0.28);
      cGrp.add(drip);
      dripGeo.dispose();

      const wick = makeMesh(`candle_wick_${ci + 1}`, wickGeo, matSocketDark, false);
      wick.position.set(0, baseOffsetY + cd.h + 0.004 * S, 0);
      cGrp.add(wick);

      const flame = makeMesh(`candle_flame_${ci + 1}`, flameGeo, matFlame, false);
      flame.position.set(0, baseOffsetY + cd.h + 0.010 * S, 0);
      cGrp.add(flame);

      if (ci === 0) markNamedPart(cGrp);
    }

    wickGeo.dispose();
    flameGeo.dispose();
  }

  // 7. Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, L.crownTopY, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.tabletH, L.rPile * 0.86], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_skull_pile_body',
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