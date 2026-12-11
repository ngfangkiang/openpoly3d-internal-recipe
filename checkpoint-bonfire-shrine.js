// Asset: checkpoint_bonfire_shrine | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Blueprint: Stepped octagonal stone hearth + charred log pyre + planted coiled ritual sword + optional carved shrine arch & hanging censer + kindled flame beacon.
// Rig: static_diorama (zeroed core_pivot for flame/ember idle motion) | Sockets: front_entry, interior_socket, slot_1, top_stack.

export const meta = {
  id: 'checkpoint_bonfire_shrine',
  name: 'Checkpoint Bonfire Shrine',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'checkpoint_beacon', 'light_source', 'customizable_colorway'],
  sceneTags: ['checkpoint', 'bonfire', 'shrine', 'fantasy', 'dungeon', 'hearth', 'trigger', 'ember'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front approach stone in front of the hearth for player kneeling or activation VFX',
    interior_socket: 'Center of the bonfire hearth for kindling VFX or alternate relic blades',
    slot_1: 'Right-hand plinth rim offering spot for small relics, flasks, or candles',
    top_stack: 'Crown apex above the shrine arch or flame tip for floating quest markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hearth_ember',
      options: ['hearth_ember', 'spectral_soul', 'sanctum_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hearthRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.55,
      max: 0.95,
      step: 0.05
    },
    hasShrineArch: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    isKindled: {
      type: 'boolean',
      group: 'state',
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
      label: 'Kindled Hearth Shrine',
      values: { colorway: 'hearth_ember', accentColor: '', hearthRadius: 0.72, hasShrineArch: true, isKindled: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Unlit Wayfarer Camp',
      values: { colorway: 'hearth_ember', accentColor: '', hearthRadius: 0.55, hasShrineArch: false, isKindled: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Sanctum Bonfire',
      values: { colorway: 'sanctum_gold', accentColor: '', hearthRadius: 0.95, hasShrineArch: true, isKindled: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Spectral Night Beacon',
      values: { colorway: 'spectral_soul', accentColor: '#00E5FF', hearthRadius: 0.75, hasShrineArch: true, isKindled: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Ember Ring',
      values: { colorway: 'sanctum_gold', accentColor: '#FF9E2C', hearthRadius: 0.85, hasShrineArch: false, isKindled: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wayfarer_rune_lantern',
    'healing_ember_flask',
    'stone_offering_cairn',
    'fast_travel_waystone'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFlaredRoof, makeFaceted, bakeConvexEdgeHighlight,
    makeErodedVortexGeo, makeShockwaveRingGeo, makeVfxAlphaGradient, makeVolumetricShellPair,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hearth_ember', 'spectral_soul', 'sanctum_gold'], 'hearth_ember');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hearthRadius = clamp(options.hearthRadius, 0.55, 0.95, 0.72);
  const hasShrineArch = options.hasShrineArch !== undefined ? Boolean(options.hasShrineArch) : true;
  const isKindled = options.isKindled !== undefined ? Boolean(options.isKindled) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, hearthRadius, hasShrineArch, isKindled, nightMode, scale: scaleVal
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
    hearth_ember:  { stone: '#78808C', stoneDark: '#525864', ash: '#4A474A', wood: '#5A3D28', iron: '#383F48', brass: '#D4A24C', cloth: '#C93B4B', leather: '#5A3A22', core: '#FF9E2C', halo: '#FF5E1A', rune: '#FFB74D' },
    spectral_soul: { stone: '#687385', stoneDark: '#434B59', ash: '#3E4452', wood: '#463C38', iron: '#303947', brass: '#9AB2C9', cloth: '#3B6FD6', leather: '#3F3448', core: '#00E5FF', halo: '#3898FF', rune: '#66F0FF' },
    sanctum_gold:  { stone: '#9B9486', stoneDark: '#70695C', ash: '#59534B', wood: '#6E4A2C', iron: '#433D38', brass: '#E6B84C', cloth: '#B83B4A', leather: '#6B4226', core: '#FFB833', halo: '#FF7A29', rune: '#FFE082' }
  };
  const pal = PALETTES[colorway] || PALETTES.hearth_ember;
  const flameHex = resolveHex(accentColor, pal.core);
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const rHearth = hearthRadius * S;
  const rPlinth = rHearth + 0.24 * S;
  const plinthH = 0.16 * S;
  const curbH = 0.17 * S;
  const ashY = plinthH + 0.02 * S;
  const swordH = 1.24 * S;
  const archZ = -(rHearth + 0.10 * S);
  const pillarHalfX = rHearth * 0.76;
  const pillarH = 1.56 * S;
  const lintelY = plinthH + pillarH;
  const roofPitchH = 0.30 * S;
  const flameBaseY = ashY + 0.11 * S;
  const topStackY = hasShrineArch ? (lintelY + roofPitchH + 0.22 * S) : (ashY + swordH + 0.14 * S);

  const L = strictLayout({
    S, rHearth, rPlinth, plinthH, curbH, ashY, swordH,
    archZ, pillarHalfX, pillarH, lintelY, roofPitchH, flameBaseY, topStackY,
    hasShrineArch, isKindled
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matStone = makeMat('mat_shrine_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
  const matStoneDark = makeMat('mat_shrine_stone_dark', 'stone_mineral', { color: pal.stoneDark, roughness: 0.90, metalness: 0.02, weathering: 'subtle' });
  const matAsh = makeMat('mat_hearth_ash', 'stone_mineral', { color: pal.ash, roughness: 0.92, metalness: 0.0 });
  const matCharWood = makeMat('mat_charred_wood', 'wood_natural', { color: pal.wood, roughness: 0.80, metalness: 0.02, microKind: 'bark' });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88 });
  const matBrass = makeMat('mat_shrine_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92 });
  const matCloth = makeMat('mat_prayer_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold' });
  const matLeather = makeMat('mat_grip_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });

  const dayEmberInt = isKindled ? 0.65 : 0.08;
  const nightEmberInt = isKindled ? 1.55 : 0.24;
  const matEmber = makeMat('mat_ember_core', 'emissive_core', {
    color: flameHex, roughness: 0.16, metalness: 0.12,
    emissive: flameHex, emissiveIntensity: nightMode ? nightEmberInt : dayEmberInt,
    dayEmissive: flameHex, dayEmissiveIntensity: dayEmberInt,
    nightEmissive: flameHex, nightEmissiveIntensity: nightEmberInt,
    nightUseAccent: true
  });

  const texFlame = makeVfxAlphaGradient('stylized_flame', {
    size: 128, steps: 4, seed: 11, colorRamp: ['#FFF8E1', flameHex, pal.halo, '#6E1409']
  });
  const matFlameCore = makeMat('mat_flame_core', 'emissive_core', {
    color: '#FFF6E5', map: texFlame, alphaTest: 0.35, side: THREE.DoubleSide,
    roughness: 0.18, metalness: 0.0,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.95,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.95,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matFlameHalo = makeMat('mat_flame_halo', 'emissive_core', {
    color: pal.halo, map: texFlame, transparent: true, opacity: 0.36, depthWrite: false,
    transparentLayer: 'outer', side: THREE.DoubleSide,
    roughness: 0.22, metalness: 0.0,
    emissive: pal.halo, emissiveIntensity: nightMode ? 1.35 : 0.65,
    dayEmissive: pal.halo, dayEmissiveIntensity: 0.65,
    nightEmissive: pal.halo, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const texRune = makeVfxAlphaGradient('rune_ring', {
    size: 256, steps: 4, seed: 23, colorRamp: ['#FFF8E1', runeHex, pal.halo, '#3A1A10']
  });
  const matRuneRing = makeMat('mat_rune_ring', 'emissive_core', {
    color: runeHex, map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
    roughness: 0.24, metalness: 0.05,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.35 : 0.42,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.42,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matCrestDecal = makeCanvasDecal('mat_shrine_crest_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#3B3530';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.16);
    ctx2d.lineTo(w * 0.68, h * 0.52);
    ctx2d.lineTo(w * 0.5, h * 0.84);
    ctx2d.lineTo(w * 0.32, h * 0.52);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = pal.brass;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SANCTUM', w * 0.5, h * 0.55, w * 0.54);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.28 });

  const matSteleDecal = makeCanvasDecal('mat_shrine_stele_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3E434D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.38, w * 0.19, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.14);
    ctx2d.lineTo(w * 0.5, h * 0.72);
    ctx2d.moveTo(w * 0.34, h * 0.56);
    ctx2d.lineTo(w * 0.66, h * 0.56);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2E5C6';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('KINDLE', w * 0.5, h * 0.86, w - 56);
  }, { width: 256, height: 256, roughness: 0.58, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hearth_ember;
    const fHex = rHex(applied.accentColor, p.core);
    const rCol = rHex(applied.accentColor, p.rune);
    const lit = applied.isKindled !== undefined ? Boolean(applied.isKindled) : true;
    if (matByName.mat_shrine_stone) matByName.mat_shrine_stone.color.set(p.stone);
    if (matByName.mat_shrine_stone_dark) matByName.mat_shrine_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_hearth_ash) matByName.mat_hearth_ash.color.set(p.ash);
    if (matByName.mat_charred_wood) matByName.mat_charred_wood.color.set(p.wood);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_shrine_brass) matByName.mat_shrine_brass.color.set(p.brass);
    if (matByName.mat_prayer_cloth) matByName.mat_prayer_cloth.color.set(p.cloth);
    if (matByName.mat_grip_leather) matByName.mat_grip_leather.color.set(p.leather);
    if (matByName.mat_ember_core) {
      matByName.mat_ember_core.color.set(fHex);
      setDayEmissive(matByName.mat_ember_core, fHex, lit ? 0.65 : 0.08);
      setNightEmissive(matByName.mat_ember_core, fHex, lit ? 1.55 : 0.24);
    }
    if (matByName.mat_flame_core) {
      setDayEmissive(matByName.mat_flame_core, fHex, 0.95);
      setNightEmissive(matByName.mat_flame_core, fHex, 1.65);
    }
    if (matByName.mat_flame_halo) {
      matByName.mat_flame_halo.color.set(p.halo);
      setDayEmissive(matByName.mat_flame_halo, p.halo, 0.65);
      setNightEmissive(matByName.mat_flame_halo, p.halo, 1.35);
    }
    if (matByName.mat_rune_ring) {
      matByName.mat_rune_ring.color.set(rCol);
      setDayEmissive(matByName.mat_rune_ring, rCol, 0.42);
      setNightEmissive(matByName.mat_rune_ring, rCol, 1.35);
    }
  });

  // 1. Primary Massing: Stepped Octagonal Stone Plinth & Approach Step
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth * 0.98, L.plinthH * 0.46],
    [L.rPlinth * 0.92, L.plinthH * 0.56],
    [L.rPlinth * 0.90, L.plinthH * 0.94],
    [L.rPlinth * 0.84, L.plinthH],
    [0, L.plinthH]
  ], 8, null, 28)));
  const plinthMesh = markNamedPart(makeMesh('shrine_plinth_base', plinthGeo, matStoneDark));
  plinthMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, L.plinthH * 0.62, 0.34 * S, 0.024 * S, 2, smoothVal, 0.94));
  const frontStep = markNamedPart(makeMesh('shrine_front_step', stepGeo, matStone));
  frontStep.position.set(0, L.plinthH * 0.31, L.rPlinth * 0.96);
  animGroup.add(frontStep);
  stepGeo.dispose();

  mountSurfaceDecal('shrine_front_crest', frontStep, matCrestDecal, [0.22 * S, 0.22 * S], {
    face: '+y',
    shape: 'circle',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 2. Hearth Stone Ring (8 sculpted beveled curb stones with subtle organic tilts)
  const curbCount = 8;
  const rCurbRing = L.rHearth * 0.72;
  const curbBlockW = (2 * Math.PI * rCurbRing / curbCount) * 0.84;
  for (let i = 0; i < curbCount; i++) {
    const ang = (i / curbCount) * Math.PI * 2 + Math.PI / 8;
    const hVar = L.curbH * (0.90 + rand() * 0.22);
    const blockGeo = bakeConvexEdgeHighlight(makeRoundedBox(curbBlockW, hVar, 0.19 * S, 0.032 * S, 2, smoothVal, 0.88));
    const block = makeMesh(`hearth_curb_stone_${i + 1}`, blockGeo, i % 2 === 0 ? matStone : matStoneDark);
    block.position.set(Math.sin(ang) * rCurbRing, L.plinthH + hVar * 0.44 - 0.015 * S, Math.cos(ang) * rCurbRing);
    block.rotation.set((rand() - 0.5) * 0.06, ang, (rand() - 0.5) * 0.05);
    animGroup.add(block);
    blockGeo.dispose();
  }

  // 3. Ash Mound, Glowing Ember Bed & Charred Logs
  const ashGeo = makeSmoothBlob(L.rHearth * 0.54, {
    wSeg: 14, hSeg: 10, amp: 0.07, freq: 3.2, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.0, seed: 17
  });
  const ashMound = markNamedPart(makeMesh('hearth_ash_mound', ashGeo, matAsh));
  ashMound.position.set(0, L.ashY + 0.02 * S, 0);
  animGroup.add(ashMound);
  ashGeo.dispose();

  const emberBedGeo = makeFaceted(makeSmoothBlob(L.rHearth * 0.28, {
    wSeg: 10, hSeg: 8, amp: 0.11, freq: 4.5, scaleX: 1.0, scaleY: 0.42, scaleZ: 1.0, seed: 31
  }));
  const emberBed = markNamedPart(makeMesh('hearth_ember_bed', emberBedGeo, matEmber, false));
  emberBed.position.set(0, L.ashY + 0.075 * S, 0);
  animGroup.add(emberBed);
  emberBedGeo.dispose();

  const logCount = 5;
  for (let i = 0; i < logCount; i++) {
    const ang = (i / logCount) * Math.PI * 2 + 0.35;
    const rOut = L.rHearth * 0.52;
    const rIn = L.rHearth * 0.10;
    const logGeo = makeTaperedTube([
      [Math.sin(ang) * rOut, L.ashY + 0.02 * S, Math.cos(ang) * rOut],
      [Math.sin(ang + 0.08) * (rOut * 0.55), L.ashY + 0.095 * S, Math.cos(ang + 0.08) * (rOut * 0.55)],
      [Math.sin(ang + 0.16) * rIn, L.ashY + 0.17 * S, Math.cos(ang + 0.16) * rIn]
    ], [0.052 * S, 0.044 * S, 0.032 * S], 10, 7, { capEnds: true });
    const logMesh = makeMesh(`hearth_log_${i + 1}`, logGeo, matCharWood);
    animGroup.add(logMesh);
    logGeo.dispose();
  }

  const coalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.038 * S, 0)));
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + 0.15;
    const rCoal = L.rHearth * (0.24 + (i % 2) * 0.11);
    const coal = makeMesh(`hearth_ember_coal_${i + 1}`, coalGeo, matEmber, false);
    coal.position.set(Math.sin(ang) * rCoal, L.ashY + 0.075 * S, Math.cos(ang) * rCoal);
    coal.rotation.set(i * 0.5, i * 1.1, i * 0.3);
    animGroup.add(coal);
  }
  coalGeo.dispose();

  // 4. Hero Focal Centerpiece: Planted Coiled Checkpoint Sword
  const swordAnchor = makeOffsetGroup(animGroup, 'sword_tilt_offset', {
    rot: [0.05, 0.24, -0.08],
    pos: [0.015 * S, L.ashY - 0.04 * S, -0.01 * S]
  });

  const bladePts = [];
  const bladeRadii = [];
  const bladeLen = L.swordH * 0.72;
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    const wave = Math.sin(t * Math.PI * 3.0) * 0.026 * S * Math.sin(t * Math.PI);
    const twistZ = Math.cos(t * Math.PI * 2.5) * 0.014 * S * Math.sin(t * Math.PI);
    bladePts.push([wave, t * bladeLen, twistZ]);
    bladeRadii.push((0.022 + 0.022 * (1 - Math.abs(t - 0.55))) * S);
  }
  const bladeGeo = makeTaperedTube(bladePts, bladeRadii, 20, 6, {
    profile: 'blade_lock', aspect: 0.48, capEnds: true
  });
  const swordBlade = markNamedPart(makeMesh('checkpoint_sword_blade', bladeGeo, matIron));
  swordAnchor.add(swordBlade);
  bladeGeo.dispose();

  const guardY = bladeLen;
  const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.22 * S, 0.045 * S],
    [-0.12 * S, 0.018 * S],
    [0, 0.038 * S],
    [0.12 * S, 0.018 * S],
    [0.22 * S, 0.045 * S],
    [0.18 * S, -0.022 * S],
    [0, -0.048 * S],
    [-0.18 * S, -0.022 * S]
  ], 0.046 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }));
  const swordGuard = markNamedPart(makeMesh('checkpoint_sword_guard', guardGeo, matBrass));
  swordGuard.position.set(0, guardY, 0);
  swordAnchor.add(swordGuard);
  guardGeo.dispose();

  const guardGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  for (const sz of [-1, 1]) {
    const guardGem = makeMesh(`sword_guard_gem_${sz > 0 ? 'f' : 'b'}`, guardGemGeo, matEmber, false);
    guardGem.position.set(0, guardY - 0.004 * S, sz * 0.024 * S);
    swordAnchor.add(guardGem);
  }
  guardGemGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.024 * S, 0.05 * S],
    [0.027 * S, 0.11 * S],
    [0.024 * S, 0.17 * S],
    [0.028 * S, 0.22 * S],
    [0, 0.22 * S]
  ], 10);
  const swordGrip = markNamedPart(makeMesh('checkpoint_sword_grip', gripGeo, matLeather));
  swordGrip.position.set(0, guardY + 0.025 * S, 0);
  swordAnchor.add(swordGrip);
  gripGeo.dispose();

  const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.036 * S, 0.012 * S],
    [0.048 * S, 0.048 * S],
    [0.032 * S, 0.088 * S],
    [0, 0.105 * S]
  ], 10));
  const swordPommel = markNamedPart(makeMesh('checkpoint_sword_pommel', pommelGeo, matBrass));
  swordPommel.position.set(0, guardY + 0.235 * S, 0);
  swordAnchor.add(swordPommel);
  pommelGeo.dispose();

  const ribbonGeo = makeTaperedTube([
    [0.03 * S, guardY - 0.01 * S, 0.01 * S],
    [0.10 * S, guardY - 0.09 * S, 0.04 * S],
    [0.15 * S, guardY - 0.22 * S, 0.02 * S],
    [0.12 * S, guardY - 0.34 * S, -0.02 * S]
  ], [0.024 * S, 0.028 * S, 0.022 * S, 0.012 * S], 12, 6, { profile: 'ribbon', aspect: 0.22, capEnds: true });
  const swordRibbon = markNamedPart(makeMesh('sword_prayer_ribbon', ribbonGeo, matCloth));
  swordAnchor.add(swordRibbon);
  ribbonGeo.dispose();

  // 5. Optional Carved Rear Shrine Archway & Hanging Bronze Censer
  let archGroup = null;
  if (hasShrineArch) {
    archGroup = animGroup;
    const rearDaisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarHalfX * 2 + 0.42 * S, L.plinthH * 0.92, 0.36 * S, 0.024 * S, 2, smoothVal, 0.94));
    const rearDais = markNamedPart(makeMesh('shrine_arch_dais', rearDaisGeo, matStoneDark));
    rearDais.position.set(0, L.plinthH * 0.46, L.archZ);
    archGroup.add(rearDais);
    rearDaisGeo.dispose();

    const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.pillarH, 0.22 * S, 0.028 * S, 2, smoothVal, 0.86));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.29 * S, 0.10 * S, 0.29 * S, 0.018 * S, 2, smoothVal, 1.06));
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.245 * S, 0.055 * S, 0.245 * S, 0.012 * S, 1, 3.0));

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const px = sx * L.pillarHalfX;
      const pillar = markNamedPart(makeMesh(`shrine_pillar_${sideTag}`, pillarGeo, matStone));
      pillar.position.set(px, L.plinthH + L.pillarH * 0.5 - 0.02 * S, L.archZ);
      archGroup.add(pillar);

      const cap = makeMesh(`shrine_pillar_cap_${sideTag}`, capGeo, matStoneDark);
      cap.position.set(px, L.lintelY - 0.03 * S, L.archZ);
      archGroup.add(cap);

      const band = makeMesh(`shrine_pillar_band_${sideTag}`, bandGeo, matIron);
      band.position.set(px, L.plinthH + L.pillarH * 0.48, L.archZ);
      archGroup.add(band);
    }
    pillarGeo.dispose(); capGeo.dispose(); bandGeo.dispose();

    const lintelW = L.pillarHalfX * 2 + 0.52 * S;
    const lintelGeo = bakeConvexEdgeHighlight(makeRoundedBox(lintelW, 0.16 * S, 0.26 * S, 0.024 * S, 2, smoothVal, 1.04));
    const lintel = markNamedPart(makeMesh('shrine_lintel_beam', lintelGeo, matStone));
    lintel.position.set(0, L.lintelY + 0.06 * S, L.archZ);
    archGroup.add(lintel);
    lintelGeo.dispose();

    const roofGeo = makeFlaredRoof(lintelW + 0.22 * S, L.roofPitchH, 0.56 * S, 0.065 * S, 0.16, { ridgeAxis: 'x' });
    const shrineRoof = markNamedPart(makeMesh('shrine_arch_roof', roofGeo, matStoneDark));
    shrineRoof.position.set(0, L.lintelY + 0.12 * S, L.archZ);
    archGroup.add(shrineRoof);
    roofGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.065 * S, 0.01 * S],
      [0.042 * S, 0.06 * S],
      [0.052 * S, 0.11 * S],
      [0.018 * S, 0.18 * S],
      [0, 0.21 * S]
    ], 10));
    const finial = markNamedPart(makeMesh('shrine_roof_finial', finialGeo, matBrass));
    finial.position.set(0, L.lintelY + 0.12 * S + L.roofPitchH - 0.02 * S, L.archZ);
    archGroup.add(finial);
    finialGeo.dispose();

    const steleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.42 * S, 0.11 * S, 0.018 * S, 2, smoothVal, 0.94));
    const stele = markNamedPart(makeMesh('shrine_rune_stele', steleGeo, matStoneDark));
    stele.position.set(0, L.lintelY - 0.22 * S, L.archZ);
    archGroup.add(stele);
    steleGeo.dispose();

    mountSurfaceDecal('shrine_stele_front_rune', stele, matSteleDecal, [0.30 * S, 0.34 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: archGroup
    });
    mountSurfaceDecal('shrine_stele_back_rune', stele, matSteleDecal, [0.28 * S, 0.32 * S], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: archGroup
    });

    const censerTopY = L.lintelY - 0.42 * S;
    const censerY = censerTopY - 0.18 * S;
    makeStrutBetween('shrine_censer_chain', [0, censerTopY + 0.04 * S, L.archZ + 0.08 * S], [0, censerY + 0.06 * S, L.archZ + 0.08 * S], 0.012 * S, matIron, {
      embed: 0.015 * S, radialSeg: 6, parent: archGroup
    });
    const censerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.032 * S, 0.01 * S],
      [0.082 * S, 0.055 * S],
      [0.072 * S, 0.11 * S],
      [0.036 * S, 0.145 * S],
      [0, 0.16 * S]
    ], 10));
    const censer = markNamedPart(makeMesh('shrine_hanging_censer', censerGeo, matBrass));
    censer.position.set(0, censerY - 0.08 * S, L.archZ + 0.08 * S);
    archGroup.add(censer);
    censerGeo.dispose();
  }

  // 6. Asymmetric Storytelling Details (Front-Left Stone Lantern & Right Offering Cairn)
  const lanternX = -(L.rHearth * 0.80);
  const lanternZ = L.rHearth * 0.56;
  const lanternBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.12 * S, 0],
    [0.095 * S, 0.05 * S],
    [0.068 * S, 0.22 * S],
    [0.115 * S, 0.28 * S],
    [0, 0.29 * S]
  ], 8));
  const lanternPost = markNamedPart(makeMesh('offering_stone_lantern', lanternBaseGeo, matStone));
  lanternPost.position.set(lanternX, L.plinthH - 0.015 * S, lanternZ);
  animGroup.add(lanternPost);
  lanternBaseGeo.dispose();

  const lanternBoxGeo = makeRecessedPanel(0.16 * S, 0.16 * S, 0.16 * S, 0.026 * S, 0.05 * S, 0.008 * S, { upAxis: '+z' });
  const lanternBox = makeMesh('offering_lantern_box', lanternBoxGeo, matStoneDark);
  lanternBox.position.set(lanternX, L.plinthH + 0.35 * S, lanternZ);
  lanternBox.rotation.y = 0.42;
  animGroup.add(lanternBox);
  lanternBoxGeo.dispose();

  const lanternCore = makeMesh('offering_lantern_glow', makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)), matEmber, false);
  lanternCore.position.set(lanternX, L.plinthH + 0.35 * S, lanternZ);
  animGroup.add(lanternCore);

  const lanternRoofGeo = makeFlaredRoof(0.26 * S, 0.11 * S, 0.26 * S, 0.028 * S, 0.14, { ridgeAxis: 'x' });
  const lanternRoof = makeMesh('offering_lantern_roof', lanternRoofGeo, matStone);
  lanternRoof.position.set(lanternX, L.plinthH + 0.425 * S, lanternZ);
  lanternRoof.rotation.y = 0.42;
  animGroup.add(lanternRoof);
  lanternRoofGeo.dispose();

  const cairnX = L.rHearth * 0.80;
  const cairnZ = -L.rHearth * 0.18;
  const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.075 * S, 0],
    [0.105 * S, 0.055 * S],
    [0.088 * S, 0.075 * S],
    [0, 0.045 * S]
  ], 10));
  const offeringBowl = markNamedPart(makeMesh('offering_brass_bowl', bowlGeo, matBrass));
  offeringBowl.position.set(cairnX, L.plinthH - 0.01 * S, cairnZ);
  animGroup.add(offeringBowl);
  bowlGeo.dispose();

  const pebbleSpecs = [
    [0.072 * S, 0.03 * S, 0.0, 0.16 * S],
    [0.052 * S, 0.078 * S, 0.01 * S, 0.16 * S],
    [0.034 * S, 0.116 * S, -0.008 * S, 0.16 * S]
  ];
  for (let i = 0; i < pebbleSpecs.length; i++) {
    const [rPeb, py, ox, oz] = pebbleSpecs[i];
    const pebGeo = makeSmoothBlob(rPeb, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.5, scaleX: 1.15, scaleY: 0.62, scaleZ: 1.0, seed: 41 + i });
    const peb = makeMesh(`offering_cairn_stone_${i + 1}`, pebGeo, i % 2 === 0 ? matStone : matStoneDark);
    peb.position.set(cairnX + ox, L.plinthH + py, cairnZ + oz);
    animGroup.add(peb);
    pebGeo.dispose();
  }

  // 7. Zeroed Energy Core Pivot & Kindled Bonfire Flames / Rising Embers
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.flameBaseY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.025, bobHz: 0.85 }
  }));

  if (isKindled) {
    const vortexGeo = makeErodedVortexGeo(L.rHearth * 0.24, L.rHearth * 0.05, 0.54 * S, {
      radialSeg: 14, heightSeg: 8, twistTurns: 0.65, waistPinch: 0.72, vfxFadeEnds: true
    });
    const flamePair = makeVolumetricShellPair('bonfire_flame_heart', vortexGeo, matFlameCore, matFlameHalo, {
      coreScale: 0.78, gltfSafeOpaqueCore: false
    });
    flamePair.group.position.set(0, 0.01 * S, 0);
    corePivot.add(flamePair.group);
    vortexGeo.dispose();

    for (let i = 0; i < 3; i++) {
      const ang = (i / 3) * Math.PI * 2 + 0.4;
      const tongueGeo = makeTaperedTube([
        [Math.sin(ang) * 0.08 * S, 0.02 * S, Math.cos(ang) * 0.08 * S],
        [Math.sin(ang + 0.35) * 0.13 * S, 0.24 * S, Math.cos(ang + 0.35) * 0.13 * S],
        [Math.sin(ang + 0.75) * 0.05 * S, 0.48 * S, Math.cos(ang + 0.75) * 0.05 * S]
      ], [0.052 * S, 0.036 * S, 0.008 * S], 10, 6, { profile: 'ribbon', aspect: 0.55, capEnds: true, vfxFadeEnds: true });
      const tongue = makeMesh(`bonfire_flame_tongue_${i + 1}`, tongueGeo, matFlameCore, false);
      corePivot.add(tongue);
      tongueGeo.dispose();
    }

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0));
    for (let i = 0; i < 4; i++) {
      const ang = (i / 4) * Math.PI * 2 + 0.25;
      const mote = makeMesh(`bonfire_ember_mote_${i + 1}`, moteGeo, matEmber, false);
      mote.position.set(Math.sin(ang) * 0.22 * S, (0.34 + i * 0.13) * S, Math.cos(ang) * 0.22 * S);
      mote.userData.allowFloat = true;
      corePivot.add(mote);
    }
    moteGeo.dispose();

    const runeRingGeo = makeShockwaveRingGeo(L.rHearth * 0.80, L.rHearth * 0.96, 0.006 * S, {
      radialSeg: 24, ringSeg: 2, waveCount: 0, waveAmp: 0
    });
    const runeRing = markNamedPart(makeMesh('shrine_checkpoint_rune_ring', runeRingGeo, matRuneRing, false));
    runeRing.position.set(0, L.plinthH + 0.008 * S, 0);
    animGroup.add(runeRing);
    runeRingGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, 0, L.rPlinth + 0.24 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('interior_socket', corePivot, [0, 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'weapon_melee']
  });
  addSocket('slot_1', animGroup, [L.rHearth * 0.68, L.plinthH, L.rHearth * 0.58], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.topStackY, hasShrineArch ? L.archZ : 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_shrine_plinth',
    type: 'box',
    parentNode: animGroup,
    pad: 0.02 * S,
    layer: 'prop'
  });
  addCollider({
    name: 'col_sword_center',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.ashY + L.swordH * 0.5, 0],
    radius: 0.16 * S,
    height: L.swordH,
    axis: 'y',
    layer: 'prop'
  });
  if (hasShrineArch) {
    addCollider({
      name: 'col_shrine_arch',
      type: 'box',
      parentNode: animGroup,
      center: [0, L.plinthH + (L.pillarH + L.roofPitchH) * 0.5, L.archZ],
      halfExtents: [L.pillarHalfX + 0.24 * S, (L.pillarH + L.roofPitchH) * 0.52, 0.28 * S],
      layer: 'architecture'
    });
  }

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