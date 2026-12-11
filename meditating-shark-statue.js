// Asset: meditating_shark_statue | Pack: underwater | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi zen shark guardian seated in lotus posture on a tiered ocean-shrine plinth.
// Rig: static_diorama | Pivot: bottom-center | Front: +Z

export const meta = {
  id: 'meditating_shark_statue',
  name: 'Meditating Shark Statue',
  pack: 'underwater',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'shrine_focal', 'night_glow', 'customizable_colorway'],
  sceneTags: ['shark', 'statue', 'meditating', 'zen', 'underwater', 'shrine', 'temple', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front offering approach in front of the shrine step',
    offering_slot: 'Center of the front brass offering bowl for small relics or incense',
    roof_mount: 'Crown anchor above the shark dorsal fin for floating status VFX or aura rings'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mossy_basalt',
      options: ['mossy_basalt', 'jade_reef', 'gilded_sandstone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plinthHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.32,
      max: 0.72,
      step: 0.08
    },
    hasHaloAndLanterns: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasMossAndCoral: {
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
      label: 'Mossy Basalt Zen Shrine',
      values: { colorway: 'mossy_basalt', accentColor: '', plinthHeight: 0.48, hasHaloAndLanterns: true, hasMossAndCoral: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Bare Stone Shark Idol',
      values: { colorway: 'mossy_basalt', accentColor: '', plinthHeight: 0.32, hasHaloAndLanterns: false, hasMossAndCoral: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Sunken Sandstone Monument',
      values: { colorway: 'gilded_sandstone', accentColor: '', plinthHeight: 0.72, hasHaloAndLanterns: true, hasMossAndCoral: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Bioluminescent Jade Sanctuary',
      values: { colorway: 'jade_reef', accentColor: '#00E5FF', plinthHeight: 0.56, hasHaloAndLanterns: true, hasMossAndCoral: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Reef-Draped Jade Idol',
      values: { colorway: 'jade_reef', accentColor: '#FF9E2C', plinthHeight: 0.40, hasHaloAndLanterns: false, hasMossAndCoral: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'sunken_coral_torii_gate',
    'bioluminescent_stone_lantern',
    'pearl_offering_altar',
    'kelp_garden_stepping_stones'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeLoftSurface, makeTaperedTube, makeSmoothBlob,
    makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, mountOnBounds, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mossy_basalt', 'jade_reef', 'gilded_sandstone'], 'mossy_basalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plinthHeight = clamp(options.plinthHeight, 0.32, 0.72, 0.48);
  const hasHaloAndLanterns = options.hasHaloAndLanterns !== undefined ? Boolean(options.hasHaloAndLanterns) : true;
  const hasMossAndCoral = options.hasMossAndCoral !== undefined ? Boolean(options.hasMossAndCoral) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, plinthHeight, hasHaloAndLanterns, hasMossAndCoral, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    mossy_basalt: {
      stone: '#6B7684', belly: '#A4B0BC', darkStone: '#444D59',
      brass: '#D4A24C', moss: '#3E8A5C', coral: '#E26D5C', glow: '#00E5FF'
    },
    jade_reef: {
      stone: '#4E8276', belly: '#A9C8BE', darkStone: '#2D524A',
      brass: '#E2B652', moss: '#2E6B4F', coral: '#F08A5D', glow: '#5CE1E6'
    },
    gilded_sandstone: {
      stone: '#B6986E', belly: '#E2D2B4', darkStone: '#6E583C',
      brass: '#DAA442', moss: '#5A7B43', coral: '#C85E42', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.mossy_basalt;
  const glowHex = resolveHex(accentColor, pal.glow);

  const plinthH = plinthHeight * S;
  const baseTierH = plinthH * 0.34;
  const midTierH = plinthH * 0.44;
  const capTierH = plinthH * 0.22;
  const seatY = plinthH;
  const torsoH = 0.66 * S;
  const shoulderY = seatY + torsoH;
  const headY = shoulderY + 0.16 * S;
  const mudraY = seatY + 0.34 * S;
  const mudraZ = 0.31 * S;

  const L = strictLayout({
    S,
    plinthW: 1.48 * S,
    plinthD: 1.36 * S,
    plinthH,
    baseTierH,
    midW: 1.18 * S,
    midD: 1.08 * S,
    midTierH,
    capR: 0.56 * S,
    capTierH,
    seatY,
    torsoH,
    shoulderY,
    headY,
    mudraY,
    mudraZ,
    rBellyX: 0.32 * S,
    rBellyZ: 0.29 * S,
    rPearl: 0.068 * S,
    haloR: 0.58 * S,
    haloCenterY: seatY + 0.72 * S,
    haloZ: -0.34 * S,
    crownTopY: headY + 0.56 * S
  });

  const smoothVal = roleProfile && roleProfile.smoothness ? roleProfile.smoothness : 2.45;
  const matStone = makeMat('mat_shark_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matBelly = makeMat('mat_shark_belly', 'stone_mineral', {
    color: pal.belly, roughness: 0.82, metalness: 0.02
  });
  const matDarkStone = makeMat('mat_shark_dark_stone', 'stone_mineral', {
    color: pal.darkStone, roughness: 0.76, metalness: 0.04
  });
  const matBrass = makeMat('mat_shark_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matMoss = makeMat('mat_shark_moss', 'primary_surface', {
    color: pal.moss, roughness: 0.86, metalness: 0.02
  });
  const matCoral = makeMat('mat_shark_coral', 'organic_skin', {
    color: pal.coral, roughness: 0.56, metalness: 0.04, microKind: 'scales'
  });
  const matGlow = makeMat('mat_shark_zen_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mossy_basalt;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_shark_stone) matByName.mat_shark_stone.color.set(p.stone);
    if (matByName.mat_shark_belly) matByName.mat_shark_belly.color.set(p.belly);
    if (matByName.mat_shark_dark_stone) matByName.mat_shark_dark_stone.color.set(p.darkStone);
    if (matByName.mat_shark_brass) matByName.mat_shark_brass.color.set(p.brass);
    if (matByName.mat_shark_moss) matByName.mat_shark_moss.color.set(p.moss);
    if (matByName.mat_shark_coral) matByName.mat_shark_coral.color.set(p.coral);
    if (matByName.mat_shark_zen_glow) {
      matByName.mat_shark_zen_glow.color.set(g);
      setDayEmissive(matByName.mat_shark_zen_glow, g, 0.20);
      setNightEmissive(matByName.mat_shark_zen_glow, g, 1.45);
    }
  });

  // 1. Tiered Zen Plinth & Lotus Cushion
  const plinthBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.baseTierH, L.plinthD, 0.06 * S, 2, smoothVal, 0.94));
  const plinthBase = markNamedPart(makeMesh('statue_plinth_base', plinthBaseGeo, matDarkStone));
  plinthBase.position.set(0, L.baseTierH * 0.5, 0);
  animGroup.add(plinthBase);
  plinthBaseGeo.dispose();

  const plinthMidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.midW, L.midTierH + 0.02 * S, L.midD, 0.05 * S, 2, smoothVal, 0.92));
  const plinthMid = markNamedPart(makeMesh('statue_plinth_mid', plinthMidGeo, matStone));
  plinthMid.position.set(0, L.baseTierH + L.midTierH * 0.5 - 0.01 * S, 0);
  animGroup.add(plinthMid);
  plinthMidGeo.dispose();

  const capProfile = [
    [0, 0],
    [L.capR * 0.88, 0],
    [L.capR * 1.02, L.capTierH * 0.38],
    [L.capR * 0.98, L.capTierH * 0.82],
    [L.capR * 0.86, L.capTierH * 1.08],
    [0, L.capTierH * 1.08]
  ];
  const lotusCapGeo = makeLatheProfile(capProfile, 24);
  const lotusCap = markNamedPart(makeMesh('statue_lotus_cap', lotusCapGeo, matBelly));
  lotusCap.position.set(0, L.baseTierH + L.midTierH - 0.02 * S, 0);
  animGroup.add(lotusCap);
  lotusCapGeo.dispose();

  const petalPts = [
    [0, 0], [0.075 * S, 0.03 * S], [0.095 * S, 0.10 * S],
    [0.055 * S, 0.165 * S], [0, 0.19 * S],
    [-0.055 * S, 0.165 * S], [-0.095 * S, 0.10 * S], [-0.075 * S, 0.03 * S]
  ];
  const petalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(petalPts, 0.034 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const petalCount = 12;
  for (let i = 0; i < petalCount; i++) {
    const ang = (i / petalCount) * Math.PI * 2;
    const petal = makeMesh(`lotus_petal_${i + 1}`, petalGeo, i % 2 === 0 ? matStone : matBelly);
    const rPetal = L.capR * 0.92;
    petal.position.set(Math.sin(ang) * rPetal, L.baseTierH + L.midTierH - 0.01 * S, Math.cos(ang) * rPetal);
    petal.rotation.set(0.32 + (rand() - 0.5) * 0.06, ang, (rand() - 0.5) * 0.04);
    animGroup.add(petal);
  }
  petalGeo.dispose();

  // Front Recessed Rune Plaque + 512px Ocean-Zen Decal
  const plaqueGeo = makeRecessedPanel(0.46 * S, Math.max(0.14 * S, L.midTierH * 0.72), 0.055 * S, 0.04 * S, 0.024 * S, 0.01 * S, { upAxis: '+z' });
  const plaqueMesh = markNamedPart(makeMesh('statue_rune_plaque', plaqueGeo, matDarkStone));
  mountOnBounds(plaqueMesh, plinthMid, '+z', 0.014 * S, [0, 0, 0], animGroup);
  plaqueGeo.dispose();

  const matRuneDecal = makeCanvasDecal('mat_shark_rune_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
      bgColor: '#2B3440', primaryColor: '#D4A24C', accentColor: glowHex
    });
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, Math.min(w, h) * 0.34, 0.25, Math.PI * 1.85);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2E5C6';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ZEN', w * 0.5, h * 0.5, w * 0.56);
  }, {
    width: 512, height: 256, roughness: 0.32, metalness: 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });
  mountSurfaceDecal('statue_plaque_decal', plaqueMesh, matRuneDecal, [0.34 * S, Math.max(0.08 * S, L.midTierH * 0.44)], {
    face: '+z', insideRecess: true, recessDepth: 0.024 * S, surfaceOffset: 0.004 * S, parent: animGroup
  });

  // Front Brass Offering Bowl (clamped inside plinth base footprint)
  const bowlZ = L.plinthD * 0.5 - 0.15 * S;
  const bowlProfile = [
    [0, 0], [0.085 * S, 0], [0.115 * S, 0.045 * S], [0.125 * S, 0.095 * S],
    [0.098 * S, 0.095 * S], [0.082 * S, 0.042 * S], [0, 0.036 * S]
  ];
  const bowlGeo = makeLatheProfile(bowlProfile, 18);
  const offeringBowl = markNamedPart(makeMesh('statue_offering_bowl', bowlGeo, matBrass));
  offeringBowl.position.set(0, L.baseTierH - 0.012 * S, bowlZ);
  animGroup.add(offeringBowl);
  bowlGeo.dispose();

  const emberGeo = makeSmoothBlob(0.052 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.15, scaleY: 0.45, scaleZ: 1.15, seed: 11 });
  const offeringEmber = makeMesh('statue_offering_ember', emberGeo, matGlow, false);
  offeringEmber.position.set(0, L.baseTierH + 0.045 * S, bowlZ);
  animGroup.add(offeringEmber);
  emberGeo.dispose();

  // 2. Sculpted Meditating Shark Body (Upright Torso + Curled Lotus Tail)
  const torsoPath = [
    [0, L.seatY - 0.02 * S, -0.02 * S],
    [0, L.seatY + 0.18 * S, 0.01 * S],
    [0, L.seatY + 0.42 * S, 0.02 * S],
    [0, L.shoulderY, -0.01 * S],
    [0, L.headY - 0.02 * S, 0.01 * S]
  ];
  const torsoStations = [
    { t: 0.0, profile: 'circle', scaleX: L.rBellyX * 0.92, scaleY: L.rBellyZ * 0.90 },
    { t: 0.28, profile: 'circle', scaleX: L.rBellyX * 1.12, scaleY: L.rBellyZ * 1.06 },
    { t: 0.62, profile: 'circle', scaleX: L.rBellyX * 0.98, scaleY: L.rBellyZ * 0.92 },
    { t: 0.86, profile: 'circle', scaleX: L.rBellyX * 0.86, scaleY: L.rBellyZ * 0.82 },
    { t: 1.0, profile: 'circle', scaleX: L.rBellyX * 0.74, scaleY: L.rBellyZ * 0.72 }
  ];
  const torsoGeo = makeLoftSurface(torsoPath, torsoStations, {
    tubularSeg: 18, radialSeg: 20, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
  });
  const sharkTorso = markNamedPart(makeMesh('shark_torso', torsoGeo, matStone));
  animGroup.add(sharkTorso);
  torsoGeo.dispose();

  // Counter-shaded Pale Belly Overlay (proud by >= 0.014*S, zero Z-fighting)
  const bellyGeo = makeSmoothBlob(0.25 * S, {
    wSeg: 16, hSeg: 14, amp: 0.03, freq: 2.2, scaleX: 0.92, scaleY: 1.18, scaleZ: 0.68, seed: 3
  });
  const sharkBelly = markNamedPart(makeMesh('shark_belly_front', bellyGeo, matBelly));
  sharkBelly.position.set(0, L.seatY + 0.28 * S, 0.155 * S);
  animGroup.add(sharkBelly);
  bellyGeo.dispose();

  // Curled Lower Shark Tail Wrapping Lotus-Style Around the Cushion (Hero Asymmetry)
  const tailPts = [
    [0.02 * S, L.seatY + 0.10 * S, -0.18 * S],
    [-0.24 * S, L.seatY + 0.11 * S, -0.14 * S],
    [-0.36 * S, L.seatY + 0.12 * S, 0.06 * S],
    [-0.22 * S, L.seatY + 0.12 * S, 0.26 * S],
    [0.06 * S, L.seatY + 0.11 * S, 0.30 * S],
    [0.28 * S, L.seatY + 0.12 * S, 0.21 * S],
    [0.37 * S, L.seatY + 0.15 * S, 0.04 * S]
  ];
  const tailRadii = [0.18 * S, 0.165 * S, 0.145 * S, 0.125 * S, 0.108 * S, 0.088 * S, 0.056 * S];
  const tailBodyGeo = makeTaperedTube(tailPts, tailRadii, 24, 14, { normalHint: [0, 1, 0], aspect: 0.88 });
  const sharkTailBody = markNamedPart(makeMesh('shark_curled_tail', tailBodyGeo, matStone));
  animGroup.add(sharkTailBody);
  tailBodyGeo.dispose();

  // Iconic Crescent Caudal Fin Sweeping Upward at Right Flank
  const caudalPts = [
    [-0.02 * S, 0],
    [0.10 * S, 0.14 * S],
    [0.24 * S, 0.26 * S],
    [0.18 * S, 0.08 * S],
    [0.14 * S, -0.02 * S],
    [0.19 * S, -0.16 * S],
    [0.04 * S, -0.10 * S],
    [-0.03 * S, -0.04 * S]
  ];
  const caudalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(caudalPts, 0.052 * S, 0.014 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const caudalFin = markNamedPart(makeMesh('shark_caudal_fin', caudalGeo, matStone));
  caudalFin.position.set(0.36 * S, L.seatY + 0.17 * S, 0.01 * S);
  caudalFin.rotation.set(0.12, -0.45, 0.22);
  animGroup.add(caudalFin);
  caudalGeo.dispose();

  // 3. Sculpted Iconic Shark Head, Conical Snout & Serene Meditating Face
  const headPath = [
    [0, L.headY + 0.02 * S, -0.22 * S],
    [0, L.headY + 0.05 * S, -0.04 * S],
    [0, L.headY + 0.04 * S, 0.16 * S],
    [0, L.headY + 0.01 * S, 0.34 * S],
    [0, L.headY - 0.02 * S, 0.45 * S]
  ];
  const headStations = [
    { t: 0.0, profile: 'circle', scaleX: 0.24 * S, scaleY: 0.22 * S },
    { t: 0.28, profile: 'circle', scaleX: 0.30 * S, scaleY: 0.25 * S },
    { t: 0.58, profile: 'circle', scaleX: 0.27 * S, scaleY: 0.21 * S },
    { t: 0.84, profile: 'circle', scaleX: 0.17 * S, scaleY: 0.13 * S },
    { t: 1.0, profile: 'circle', scaleX: 0.06 * S, scaleY: 0.05 * S }
  ];
  const headGeo = makeLoftSurface(headPath, headStations, {
    tubularSeg: 18, radialSeg: 20, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
  });
  const sharkHead = markNamedPart(makeMesh('shark_head', headGeo, matStone));
  animGroup.add(sharkHead);
  headGeo.dispose();

  // Pale Lower Jaw & Throat Chin
  const jawGeo = makeSmoothBlob(0.18 * S, {
    wSeg: 14, hSeg: 10, amp: 0.03, scaleX: 1.18, scaleY: 0.62, scaleZ: 1.32, seed: 5
  });
  const sharkJaw = markNamedPart(makeMesh('shark_lower_jaw', jawGeo, matBelly));
  sharkJaw.position.set(0, L.headY - 0.115 * S, 0.13 * S);
  sharkJaw.rotation.x = 0.08;
  animGroup.add(sharkJaw);
  jawGeo.dispose();

  // Serene Closed Meditating Eyes (Curved Happy Crescent Arcs), Brows & Nostrils
  const browGeo = makeRoundedBox(0.085 * S, 0.024 * S, 0.042 * S, 0.008 * S, 2, 2.4);
  const nostrilGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const eyePts = [
      [sgn * 0.205 * S, L.headY + 0.025 * S, 0.255 * S],
      [sgn * 0.255 * S, L.headY + 0.052 * S, 0.195 * S],
      [sgn * 0.285 * S, L.headY + 0.028 * S, 0.125 * S]
    ];
    const eyeArcGeo = makeTaperedTube(eyePts, [0.011 * S, 0.015 * S, 0.011 * S], 10, 8);
    const eyeArc = markNamedPart(makeMesh(`shark_meditating_eye_${tag}`, eyeArcGeo, matDarkStone));
    animGroup.add(eyeArc);
    eyeArcGeo.dispose();

    const brow = makeMesh(`shark_brow_${tag}`, browGeo, matStone);
    brow.position.set(sgn * 0.24 * S, L.headY + 0.095 * S, 0.18 * S);
    brow.rotation.set(0.08, sgn * 0.58, -sgn * 0.14);
    animGroup.add(brow);

    const nostril = makeMesh(`shark_nostril_${tag}`, nostrilGeo, matDarkStone);
    nostril.position.set(sgn * 0.085 * S, L.headY - 0.045 * S, 0.365 * S);
    animGroup.add(nostril);
  }
  browGeo.dispose();
  nostrilGeo.dispose();

  // Peaceful Upturned Zen Smile Arc under the Overhanging Snout
  const smilePts = [
    [-0.17 * S, L.headY - 0.075 * S, 0.22 * S],
    [-0.09 * S, L.headY - 0.105 * S, 0.295 * S],
    [0, L.headY - 0.112 * S, 0.32 * S],
    [0.09 * S, L.headY - 0.105 * S, 0.295 * S],
    [0.17 * S, L.headY - 0.075 * S, 0.22 * S]
  ];
  const smileGeo = makeTaperedTube(smilePts, [0.009 * S, 0.012 * S, 0.013 * S, 0.012 * S, 0.009 * S], 14, 8);
  const sharkSmile = markNamedPart(makeMesh('shark_zen_smile', smileGeo, matDarkStone));
  animGroup.add(sharkSmile);
  smileGeo.dispose();

  // 3 Sculpted Gill Slits Per Side on Broad Shark Neck/Ribs
  const gillGeo = makeRoundedBox(0.022 * S, 0.095 * S, 0.018 * S, 0.006 * S, 1, 2.4);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    for (let gi = 0; gi < 3; gi++) {
      const gill = makeMesh(`shark_gill_${tag}_${gi + 1}`, gillGeo, matDarkStone);
      gill.position.set(sgn * (0.285 * S - gi * 0.012 * S), L.shoulderY - 0.01 * S - gi * 0.012 * S, 0.05 * S - gi * 0.055 * S);
      gill.rotation.set(0.12, sgn * 0.22, -sgn * 0.18);
      animGroup.add(gill);
    }
  }
  gillGeo.dispose();

  // Iconic Primary & Secondary Dorsal Fins (Back-3/4 & Side Silhouette Hero)
  const dorsalPts = [
    [-0.14 * S, -0.04 * S],
    [0.16 * S, -0.02 * S],
    [0.06 * S, 0.18 * S],
    [-0.16 * S, 0.36 * S],
    [-0.24 * S, 0.34 * S],
    [-0.14 * S, 0.14 * S]
  ];
  const dorsalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(dorsalPts, 0.072 * S, 0.018 * S, {
    axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 2
  }));
  const primaryDorsal = markNamedPart(makeMesh('shark_dorsal_fin', dorsalGeo, matStone));
  primaryDorsal.position.set(0, L.headY + 0.20 * S, -0.08 * S);
  animGroup.add(primaryDorsal);
  dorsalGeo.dispose();

  const secDorsalPts = [
    [-0.07 * S, -0.02 * S], [0.08 * S, 0], [-0.08 * S, 0.14 * S], [-0.11 * S, 0.12 * S]
  ];
  const secDorsalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(secDorsalPts, 0.042 * S, 0.01 * S, {
    axis: 'x', cornerRadius: 0.01 * S, bevelSegments: 1
  }));
  const secondaryDorsal = makeMesh('shark_dorsal_fin_secondary', secDorsalGeo, matStone);
  secondaryDorsal.position.set(0, L.seatY + 0.38 * S, -0.25 * S);
  secondaryDorsal.rotation.x = -0.35;
  animGroup.add(secondaryDorsal);
  secDorsalGeo.dispose();

  // 4. Pectoral Fins Folded in Dhyana Mudra Cradling the Zen Pearl
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const finPts = [
      [sgn * 0.26 * S, L.shoulderY - 0.08 * S, -0.02 * S],
      [sgn * 0.36 * S, L.shoulderY - 0.20 * S, 0.08 * S],
      [sgn * 0.31 * S, L.mudraY - 0.02 * S, 0.24 * S],
      [sgn * 0.14 * S, L.mudraY - 0.01 * S, L.mudraZ + 0.02 * S],
      [sgn * 0.055 * S, L.mudraY + 0.01 * S, L.mudraZ + 0.01 * S]
    ];
    const finRadii = [0.095 * S, 0.085 * S, 0.075 * S, 0.062 * S, 0.042 * S];
    const pecGeo = makeTaperedTube(finPts, finRadii, 18, 12, {
      profile: 'ribbon', aspect: 0.48, normalHint: [0, 1, 0]
    });
    const pecFin = markNamedPart(makeMesh(`shark_pectoral_fin_${tag}`, pecGeo, matStone));
    animGroup.add(pecFin);
    pecGeo.dispose();
  }

  // Brass Mudra Lotus Cup + Glowing Zen Pearl (Cradled on Folded Fins)
  const cupProfile = [
    [0, 0], [0.068 * S, 0.01 * S], [0.092 * S, 0.048 * S],
    [0.076 * S, 0.054 * S], [0.052 * S, 0.024 * S], [0, 0.022 * S]
  ];
  const cupGeo = makeLatheProfile(cupProfile, 16);
  const pearlCup = markNamedPart(makeMesh('zen_pearl_cup', cupGeo, matBrass));
  pearlCup.position.set(0, L.mudraY - 0.025 * S, L.mudraZ);
  animGroup.add(pearlCup);
  cupGeo.dispose();

  const pearlGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rPearl, 1)));
  const zenPearl = markNamedPart(makeMesh('zen_pearl_core', pearlGeo, matGlow, false));
  zenPearl.position.set(0, L.mudraY + L.rPearl * 0.72, L.mudraZ);
  animGroup.add(zenPearl);
  pearlGeo.dispose();

  // Prayer Bead Mala Necklace Draped Around the Shark's Broad Chest
  const beadGeo = new THREE.SphereGeometry(0.032 * S, 10, 8);
  const beadCount = 13;
  for (let bi = 0; bi < beadCount; bi++) {
    const u = (bi / (beadCount - 1)) * 2 - 1;
    const ang = u * Math.PI * 0.78;
    const rNeckX = 0.285 * S;
    const rNeckZ = 0.255 * S;
    const bx = Math.sin(ang) * rNeckX;
    const bz = Math.cos(ang) * rNeckZ + 0.01 * S;
    const by = L.shoulderY - 0.02 * S - Math.cos(ang) * 0.095 * S;
    const bead = makeMesh(`mala_bead_${bi + 1}`, beadGeo, bi === 6 ? matBrass : matDarkStone);
    bead.position.set(bx, by, bz);
    if (bi === 6) bead.scale.set(1.25, 1.25, 1.25);
    animGroup.add(bead);
  }
  beadGeo.dispose();

  // 5. Optional Structure 1: Carved Wave-Mandorla Halo Arch & Corner Stone Lanterns
  if (hasHaloAndLanterns) {
    const haloPts = [];
    const haloSteps = 22;
    for (let i = 0; i <= haloSteps; i++) {
      const t = i / haloSteps;
      const ang = -Math.PI * 0.68 + t * Math.PI * 1.36;
      haloPts.push([
        Math.sin(ang) * L.haloR,
        L.haloCenterY + Math.cos(ang) * L.haloR,
        L.haloZ
      ]);
    }
    const haloArchGeo = makeTaperedTube(haloPts, 0.056 * S, 28, 10, {
      profile: 'd_trim', aspect: 1.15, normalHint: [0, 0, 1]
    });
    const haloArch = markNamedPart(makeMesh('statue_wave_halo', haloArchGeo, matStone));
    animGroup.add(haloArch);
    haloArchGeo.dispose();

    const haloTrimPts = haloPts.map(([hx, hy, hz]) => [
      hx * 0.88,
      L.haloCenterY + (hy - L.haloCenterY) * 0.88,
      hz + 0.012 * S
    ]);
    const haloTrimGeo = makeTaperedTube(haloTrimPts, 0.022 * S, 24, 8);
    const haloTrim = makeMesh('statue_halo_brass_ring', haloTrimGeo, matBrass);
    animGroup.add(haloTrim);
    haloTrimGeo.dispose();

    // Twin Rear Pillars Anchoring the Halo Arch Solidly into the Plinth (Zero Floating)
    const pillarH = L.haloCenterY - L.haloR * 0.52 - L.baseTierH;
    const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, Math.max(0.24 * S, pillarH + 0.14 * S), 0.11 * S, 0.02 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
      const p = makeMesh(`halo_pillar_${sgn > 0 ? 'l' : 'r'}`, pillarGeo, matDarkStone);
      p.position.set(sgn * L.haloR * 0.84, L.baseTierH + Math.max(0.24 * S, pillarH + 0.14 * S) * 0.5 - 0.03 * S, L.haloZ);
      animGroup.add(p);
    }
    pillarGeo.dispose();

    // 5 Radial Carved Wave-Crests Along the Halo Rim
    const crestPts = [[-0.045 * S, 0], [0.045 * S, 0], [0.02 * S, 0.11 * S], [-0.035 * S, 0.13 * S]];
    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.034 * S, 0.008 * S, {
      axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
    }));
    for (let ci = 0; ci < 5; ci++) {
      const ang = -Math.PI * 0.42 + (ci / 4) * Math.PI * 0.84;
      const crest = makeMesh(`halo_wave_crest_${ci + 1}`, crestGeo, ci % 2 === 0 ? matBrass : matStone);
      crest.position.set(Math.sin(ang) * (L.haloR + 0.03 * S), L.haloCenterY + Math.cos(ang) * (L.haloR + 0.03 * S), L.haloZ);
      crest.rotation.z = -ang;
      animGroup.add(crest);
    }
    crestGeo.dispose();

    // Twin Corner Stone Mini-Lanterns (Clamped Strictly Inside Plinth Base Bounds)
    const lanX = L.plinthW * 0.5 - 0.16 * S;
    const lanZ = L.plinthD * 0.5 - 0.16 * S;
    const lanBaseGeo = makeRoundedBox(0.16 * S, 0.14 * S, 0.16 * S, 0.02 * S, 2, 2.4, 0.88);
    const lanCoreGeo = makeRoundedBox(0.095 * S, 0.105 * S, 0.095 * S, 0.015 * S, 1, 2.4);
    const lanCapGeo = makeLatheProfile([
      [0, 0], [0.135 * S, 0], [0.11 * S, 0.045 * S], [0.045 * S, 0.088 * S], [0, 0.105 * S]
    ], 8);
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const lBase = markNamedPart(makeMesh(`shrine_lantern_base_${tag}`, lanBaseGeo, matStone));
      lBase.position.set(sgn * lanX, L.baseTierH + 0.06 * S, lanZ);
      const lCore = makeMesh(`shrine_lantern_core_${tag}`, lanCoreGeo, matGlow, false);
      lCore.position.set(sgn * lanX, L.baseTierH + 0.17 * S, lanZ);
      const lCap = makeMesh(`shrine_lantern_cap_${tag}`, lanCapGeo, matDarkStone);
      lCap.position.set(sgn * lanX, L.baseTierH + 0.215 * S, lanZ);
      animGroup.add(lBase, lCore, lCap);
    }
    lanBaseGeo.dispose();
    lanCoreGeo.dispose();
    lanCapGeo.dispose();
  }

  // 6. Optional Structure 2: Asymmetric Sea-Moss, Reef Coral & Zen Stone Cairn
  if (hasMossAndCoral) {
    const mossGeo = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 3.2, scaleX: 1.35, scaleY: 0.45, scaleZ: 1.15, seed: 19 });
    const mossSpots = [
      [1, -0.46 * S, L.baseTierH + 0.01 * S, 0.24 * S, 1.05],
      [2, 0.44 * S, L.baseTierH + 0.01 * S, -0.32 * S, 0.95],
      [3, -0.34 * S, L.baseTierH + L.midTierH - 0.01 * S, -0.28 * S, 0.85],
      [4, 0.21 * S, L.shoulderY + 0.02 * S, -0.14 * S, 0.62]
    ];
    for (const [mi, mx, my, mz, ms] of mossSpots) {
      const moss = makeMesh(`statue_moss_tuft_${mi}`, mossGeo, matMoss);
      moss.position.set(mx, my, mz);
      moss.scale.set(ms, ms, ms);
      moss.rotation.y = rand() * Math.PI;
      animGroup.add(moss);
    }
    mossGeo.dispose();

    // Asymmetric Branching Reef Coral on Right Plinth Flank (Hero Asymmetry)
    const coralX = -L.midW * 0.5 - 0.02 * S;
    const coralZ = -0.06 * S;
    const coralGeo = makeImplicitBlob([
      { op: 'add', a: [0, 0, 0], b: [0, 0.22 * S, 0], r: [0.052 * S, 0.036 * S] },
      { op: 'add', a: [0, 0.10 * S, 0], b: [-0.11 * S, 0.28 * S, 0.06 * S], r: [0.038 * S, 0.024 * S] },
      { op: 'add', a: [0, 0.12 * S, 0], b: [0.08 * S, 0.30 * S, -0.05 * S], r: [0.036 * S, 0.022 * S] },
      { op: 'add', a: [-0.07 * S, 0.20 * S, 0.04 * S], b: [-0.09 * S, 0.34 * S, 0.09 * S], r: [0.026 * S, 0.018 * S] }
    ], { resolution: 18, blend: 0.045 * S, noiseAmp: 0.012 * S, seed: 23 });
    const coralCluster = markNamedPart(makeMesh('statue_reef_coral', coralGeo, matCoral));
    coralCluster.position.set(coralX, L.baseTierH - 0.02 * S, coralZ);
    animGroup.add(coralCluster);
    coralGeo.dispose();

    // Asymmetric Mini Zen Pebble Cairn on Opposite Side
    const cairnX = L.midW * 0.5 + 0.03 * S;
    const cairnZ = -0.08 * S;
    const pebbleSpecs = [
      [1, 0.072 * S, 0.032 * S, 0],
      [2, 0.054 * S, 0.082 * S, 0.008 * S],
      [3, 0.038 * S, 0.122 * S, -0.005 * S]
    ];
    for (const [pi, pr, py, pxOff] of pebbleSpecs) {
      const pGeo = makeSmoothBlob(pr, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.25, scaleY: 0.62, scaleZ: 1.12, seed: 30 + pi });
      const pebble = makeMesh(`zen_cairn_pebble_${pi}`, pGeo, pi === 2 ? matBelly : matDarkStone);
      pebble.position.set(cairnX + pxOff, L.baseTierH + py - 0.01 * S, cairnZ);
      pebble.rotation.y = pi * 0.9;
      animGroup.add(pebble);
      pGeo.dispose();
    }
  }

  // 7. Standard Hardware Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.28 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('offering_slot', animGroup, [0, L.baseTierH + 0.08 * S, bowlZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('roof_mount', animGroup, [0, L.crownTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider([plinthBase, plinthMid, lotusCap], {
    name: 'col_statue_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider([sharkTorso, sharkHead, primaryDorsal], {
    name: 'col_statue_shark',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'architecture'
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