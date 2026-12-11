// Asset: gothic_taper_stand | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Blueprint: Floor-standing wrought-iron gothic taper candelabra with tripod scroll base, fluted shaft, velvet knop, optional gothic crown cage & hanging brass snuffer.
// Knobs: colorway, accentColor, standHeight, armCount, hasGothicCage, nightMode, scale.

export const meta = {
  id: 'gothic_taper_stand',
  name: 'Gothic Taper Stand',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'day_night_emissive', 'customizable_colorway'],
  sceneTags: ['gothic', 'candelabra', 'taper', 'candle', 'lamp', 'cathedral', 'dungeon', 'lighting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Central taper flame apex for dynamic fire or magic aura VFX',
    slot_1: 'Front plinth apron for placing a prayer book, wax seal, or small prop',
    slot_2: 'Outer left branch taper flame tip for candle flame VFX',
    slot_3: 'Outer right branch taper flame tip for candle flame VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cathedral_iron',
      options: ['cathedral_iron', 'gilded_velvet', 'crypt_verdigris']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.35,
      max: 2.35,
      step: 0.1
    },
    armCount: {
      type: 'select',
      group: 'structure',
      default: 'triple',
      options: ['single', 'triple', 'five_branch']
    },
    hasGothicCage: {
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
      label: 'Cathedral Iron Triple Stand',
      values: { colorway: 'cathedral_iron', accentColor: '', standHeight: 1.85, armCount: 'triple', hasGothicCage: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Crypt Single Taper Pedestal',
      values: { colorway: 'crypt_verdigris', accentColor: '', standHeight: 1.35, armCount: 'single', hasGothicCage: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Gilded Five-Branch Candelabra',
      values: { colorway: 'gilded_velvet', accentColor: '', standHeight: 2.30, armCount: 'five_branch', hasGothicCage: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Candlelit Vigil',
      values: { colorway: 'cathedral_iron', accentColor: '#FF9E2C', standHeight: 1.95, armCount: 'triple', hasGothicCage: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Arcane Five-Branch Altar Stand',
      values: { colorway: 'gilded_velvet', accentColor: '#00E5FF', standHeight: 1.65, armCount: 'five_branch', hasGothicCage: false, nightMode: true, scale: 0.95 }
    }
  },
  relatedAssets: [
    'gothic_wall_sconce',
    'iron_hanging_chandelier',
    'stone_altar_brazier',
    'brass_candle_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeLatheProfile,
    makeTaperedTube, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cathedral_iron', 'gilded_velvet', 'crypt_verdigris'], 'cathedral_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 1.35, 2.35, 1.85);
  const armCount = pick(options.armCount, ['single', 'triple', 'five_branch'], 'triple');
  const hasGothicCage = options.hasGothicCage !== undefined ? Boolean(options.hasGothicCage) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, armCount, hasGothicCage, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: 'interactive_prop', sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    cathedral_iron:  { iron: '#353B45', brass: '#D4A24C', stone: '#545B66', wax: '#FFF4DE', velvet: '#7A2332', flame: '#FF9E2C' },
    gilded_velvet:   { iron: '#42362C', brass: '#E6B84C', stone: '#5E5146', wax: '#C93B4B', velvet: '#5E1E38', flame: '#FFAE38' },
    crypt_verdigris: { iron: '#324240', brass: '#8AA89C', stone: '#4A5654', wax: '#E8E2CE', velvet: '#2D4D46', flame: '#38E8B5' }
  };
  const pal = PALETTES[colorway] || PALETTES.cathedral_iron;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const totalH = standHeight * S;
  const plinthH = 0.16 * S;
  const rPlinth = 0.22 * S;
  const rLegSpread = 0.30 * S;
  const rShaft = 0.036 * S;
  const knopY = totalH * 0.48;
  const rKnop = 0.072 * S;
  const velvetBotY = totalH * 0.25;
  const velvetTopY = totalH * 0.41;
  const crownY = totalH * 0.78;
  const armAttachY = crownY - 0.14 * S;
  const armSpan = (armCount === 'five_branch' ? 0.30 : 0.27) * S;
  const sideCupY = crownY - 0.055 * S;
  const centerCandleH = clamp(totalH * 0.18, 0.24 * S, 0.38 * S, 0.30 * S);
  const sideCandleH = centerCandleH * 0.84;
  const rCandle = 0.025 * S;
  const rCup = 0.088 * S;
  const rFlame = 0.017 * S;
  const flameH = 0.068 * S;
  const centerFlameTipY = crownY + 0.048 * S + centerCandleH + flameH;

  const L = strictLayout({
    S, totalH, plinthH, rPlinth, rLegSpread, rShaft, knopY, rKnop,
    velvetBotY, velvetTopY, crownY, armAttachY, armSpan, sideCupY,
    centerCandleH, sideCandleH, rCandle, rCup, rFlame, flameH, centerFlameTipY
  });

  const matIron = makeMat('mat_stand_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_stand_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matStone = makeMat('mat_stand_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone'
  });
  const matVelvet = makeMat('mat_velvet_wrap', 'cloth_accent', {
    color: pal.velvet, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matWax = makeMat('mat_taper_wax', 'primary_surface', {
    color: pal.wax, roughness: 0.46, metalness: 0.02,
    emissive: flameHex, emissiveIntensity: nightMode ? 0.16 : 0.0,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: flameHex, nightEmissiveIntensity: 0.16,
    nightUseAccent: true
  });
  const matFlameCore = makeMat('mat_flame_core', 'emissive_core', {
    color: '#FFF6D6', roughness: 0.12, metalness: 0.04,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.85 : 0.48,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.48,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matFlameHalo = makeMat('mat_flame_halo', 'glass_clear', {
    color: flameHex, roughness: 0.10, metalness: 0.04,
    transparent: true, opacity: nightMode ? 0.34 : 0.16,
    depthWrite: false, side: THREE.FrontSide, renderOrder: 4,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.15 : 0.22,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.22,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cathedral_iron;
    const fHex = rHex(applied.accentColor, p.flame);
    const isNight = Boolean(applied.nightMode);
    if (matByName.mat_stand_iron) matByName.mat_stand_iron.color.set(p.iron);
    if (matByName.mat_stand_brass) matByName.mat_stand_brass.color.set(p.brass);
    if (matByName.mat_stand_stone) matByName.mat_stand_stone.color.set(p.stone);
    if (matByName.mat_velvet_wrap) matByName.mat_velvet_wrap.color.set(p.velvet);
    if (matByName.mat_taper_wax) {
      matByName.mat_taper_wax.color.set(p.wax);
      setDayEmissive(matByName.mat_taper_wax, '#000000', 0.0);
      setNightEmissive(matByName.mat_taper_wax, fHex, 0.16);
    }
    if (matByName.mat_flame_core) {
      setDayEmissive(matByName.mat_flame_core, fHex, 0.48);
      setNightEmissive(matByName.mat_flame_core, fHex, 1.85);
    }
    if (matByName.mat_flame_halo) {
      matByName.mat_flame_halo.color.set(fHex);
      matByName.mat_flame_halo.opacity = isNight ? 0.34 : 0.16;
      setDayEmissive(matByName.mat_flame_halo, fHex, 0.22);
      setNightEmissive(matByName.mat_flame_halo, fHex, 1.15);
    }
  });

  const baseNodes = [];
  const colNodes = [];

  // 1. Stepped Octagonal Stone & Iron Plinth Base
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, 0.042 * S],
    [L.rPlinth * 0.86, 0.056 * S],
    [L.rPlinth * 0.82, 0.105 * S],
    [L.rPlinth * 0.62, 0.125 * S],
    [L.rPlinth * 0.56, L.plinthH],
    [0, L.plinthH]
  ], 8, null, 28));
  const plinthMesh = markNamedPart(makeMesh('stand_stone_plinth', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  baseNodes.push(plinthMesh);
  plinthGeo.dispose();

  const plinthRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.012 * S],
    [L.rPlinth * 0.60, L.plinthH - 0.012 * S],
    [L.rPlinth * 0.64, L.plinthH + 0.016 * S],
    [L.rShaft * 2.1, L.plinthH + 0.048 * S],
    [L.rShaft * 1.4, L.plinthH + 0.072 * S],
    [0, L.plinthH + 0.072 * S]
  ], 8, null, 26));
  const plinthRing = markNamedPart(makeMesh('stand_plinth_collar', plinthRingGeo, matIron));
  animGroup.add(plinthRing);
  baseNodes.push(plinthRing);
  plinthRingGeo.dispose();

  // Front Gothic Escutcheon Boss + Quatrefoil Decal
  const escutcheonW = 0.115 * S;
  const escutcheonH = 0.095 * S;
  const escutcheonD = 0.028 * S;
  const escutcheonGeo = bakeConvexEdgeHighlight(makeRoundedBox(escutcheonW, escutcheonH, escutcheonD, 0.008 * S, 2, roleProfile.smoothness));
  const escutcheonMesh = markNamedPart(makeMesh('plinth_front_escutcheon', escutcheonGeo, matBrass));
  escutcheonMesh.position.set(0, 0.082 * S, L.rPlinth * 0.80);
  animGroup.add(escutcheonMesh);
  baseNodes.push(escutcheonMesh);
  escutcheonGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_plinth_crest', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#2B241D';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 8, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#F6D37A';
    ctx2d.lineWidth = 8;
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2;
      ctx2d.beginPath();
      ctx2d.arc(cx + Math.cos(ang) * r * 0.34, cy + Math.sin(ang) * r * 0.34, r * 0.28, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.18, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.38 });

  mountSurfaceDecal('plinth_front_crest', escutcheonMesh, matCrestDecal, [0.078 * S, 0.078 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Three Sweeping Gothic Buttress Scroll Legs (120-deg Tripod avoiding +Z crest)
  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.044 * S, 0.105 * S, 0.012 * S, 2, 2.4));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  const legAngles = [Math.PI / 6, (5 * Math.PI) / 6, -Math.PI / 2];

  for (let i = 0; i < legAngles.length; i++) {
    const ang = legAngles[i];
    const cosA = Math.cos(ang);
    const sinA = Math.sin(ang);
    const legPts = [
      [cosA * (L.rShaft * 0.65), L.plinthH + 0.20 * S, sinA * (L.rShaft * 0.65)],
      [cosA * (L.rPlinth * 0.72), L.plinthH + 0.14 * S, sinA * (L.rPlinth * 0.72)],
      [cosA * (L.rLegSpread * 0.88), L.plinthH * 0.68, sinA * (L.rLegSpread * 0.88)],
      [cosA * (L.rLegSpread * 1.02), 0.068 * S, sinA * (L.rLegSpread * 1.02)],
      [cosA * (L.rLegSpread * 0.94), 0.022 * S, sinA * (L.rLegSpread * 0.94)]
    ];
    const legGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      legPts,
      [0.020 * S, 0.024 * S, 0.022 * S, 0.019 * S, 0.016 * S],
      16, 8, { profile: 'rect', aspect: 1.35, capEnds: true }
    ));
    const legMesh = markNamedPart(makeMesh(`stand_scroll_leg_${i + 1}`, legGeo, matIron));
    animGroup.add(legMesh);
    baseNodes.push(legMesh);
    legGeo.dispose();

    const pad = makeMesh(`stand_foot_pad_${i + 1}`, footPadGeo, matIron);
    pad.position.set(cosA * (L.rLegSpread * 0.95), 0.022 * S, sinA * (L.rLegSpread * 0.95));
    pad.rotation.y = -ang + Math.PI / 2;
    animGroup.add(pad);
    baseNodes.push(pad);

    const bracePts = [
      [cosA * (L.rPlinth * 0.78), 0.075 * S, sinA * (L.rPlinth * 0.78)],
      [cosA * (L.rLegSpread * 0.76), 0.115 * S, sinA * (L.rLegSpread * 0.76)],
      [cosA * (L.rLegSpread * 0.90), 0.055 * S, sinA * (L.rLegSpread * 0.90)]
    ];
    const braceGeo = makeTaperedTube(bracePts, [0.010 * S, 0.012 * S, 0.009 * S], 10, 6, { capEnds: true });
    const braceMesh = makeMesh(`stand_leg_brace_${i + 1}`, braceGeo, matBrass);
    animGroup.add(braceMesh);
    braceGeo.dispose();

    const rivet = makeMesh(`stand_leg_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(cosA * (L.rLegSpread * 0.96), 0.048 * S, sinA * (L.rLegSpread * 0.96));
    animGroup.add(rivet);
  }
  footPadGeo.dispose();

  // 3. Central Fluted Gothic Column, Velvet Grip & Ornate Knop
  const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH + 0.04 * S],
    [L.rShaft * 1.35, L.plinthH + 0.04 * S],
    [L.rShaft * 1.10, L.velvetBotY - 0.02 * S],
    [L.rShaft * 0.95, L.velvetBotY],
    [L.rShaft * 0.92, L.velvetTopY],
    [L.rShaft * 1.15, L.knopY - 0.065 * S],
    [L.rShaft * 1.48, L.knopY - 0.032 * S],
    [L.rShaft * 1.48, L.knopY + 0.032 * S],
    [L.rShaft * 0.96, L.knopY + 0.085 * S],
    [L.rShaft * 0.88, L.armAttachY - 0.04 * S],
    [L.rShaft * 1.38, L.armAttachY],
    [L.rShaft * 1.25, L.armAttachY + 0.06 * S],
    [L.rShaft * 1.95, L.crownY - 0.025 * S],
    [L.rShaft * 1.60, L.crownY + 0.015 * S],
    [0, L.crownY + 0.015 * S]
  ], 12, null, 24));
  const shaftMesh = markNamedPart(makeMesh('stand_main_shaft', shaftGeo, matIron));
  animGroup.add(shaftMesh);
  colNodes.push(shaftMesh);
  shaftGeo.dispose();

  // Velvet Wrap & Brass Retaining Collars
  const velvetGeo = makeLatheProfile([
    [0, L.velvetBotY],
    [L.rShaft * 1.14, L.velvetBotY],
    [L.rShaft * 1.18, (L.velvetBotY + L.velvetTopY) * 0.5],
    [L.rShaft * 1.14, L.velvetTopY],
    [0, L.velvetTopY]
  ], 12);
  const velvetMesh = markNamedPart(makeMesh('stand_velvet_grip', velvetGeo, matVelvet));
  animGroup.add(velvetMesh);
  colNodes.push(velvetMesh);
  velvetGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.014 * S],
    [L.rShaft * 1.36, -0.014 * S],
    [L.rShaft * 1.46, 0],
    [L.rShaft * 1.36, 0.014 * S],
    [0, 0.014 * S]
  ], 12, null, 26));
  for (const [cIdx, cy] of [[1, L.velvetBotY], [2, L.velvetTopY], [3, L.armAttachY]]) {
    const collar = makeMesh(`stand_brass_collar_${cIdx}`, collarGeo, matBrass);
    collar.position.set(0, cy, 0);
    animGroup.add(collar);
  }
  collarGeo.dispose();

  // Central Faceted Gothic Knop + 4 Vertical Buttress Ribs
  const knopGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rKnop, 1)));
  const knopMesh = markNamedPart(makeMesh('stand_gothic_knop', knopGeo, matBrass));
  knopMesh.position.set(0, L.knopY, 0);
  knopMesh.scale.set(1.0, 0.82, 1.0);
  animGroup.add(knopMesh);
  colNodes.push(knopMesh);
  knopGeo.dispose();

  const ribH = (L.armAttachY - (L.knopY + 0.07 * S));
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.015 * S, ribH, 0.026 * S, 0.004 * S, 1, 2.5));
  for (let rIdx = 0; rIdx < 4; rIdx++) {
    const ang = (rIdx * Math.PI) / 2;
    const rib = makeMesh(`stand_shaft_rib_${rIdx + 1}`, ribGeo, matIron);
    rib.position.set(
      Math.sin(ang) * (L.rShaft * 0.92),
      L.knopY + 0.07 * S + ribH * 0.5,
      Math.cos(ang) * (L.rShaft * 0.92)
    );
    rib.rotation.y = ang;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // 4. Candle & Bobeche Unit Builder (Local Scope)
  const buildCandleUnit = (tag, cx, cy, cz, candleH, rC, isCenter) => {
    const cupR = isCenter ? L.rCup * 1.15 : L.rCup * 0.92;
    const bobecheGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.028 * S],
      [cupR * 0.24, -0.020 * S],
      [cupR * 0.42, -0.006 * S],
      [cupR * 0.94, 0.006 * S],
      [cupR, 0.024 * S],
      [cupR * 0.84, 0.026 * S],
      [cupR * 0.46, 0.012 * S],
      [0, 0.012 * S]
    ], 12, null, 24));
    const bobeche = markNamedPart(makeMesh(`bobeche_${tag}`, bobecheGeo, matIron));
    bobeche.position.set(cx, cy, cz);
    animGroup.add(bobeche);
    colNodes.push(bobeche);
    bobecheGeo.dispose();

    const holderGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.006 * S],
      [rC * 1.48, 0.006 * S],
      [rC * 1.36, 0.048 * S],
      [rC * 1.54, 0.056 * S],
      [rC * 1.12, 0.056 * S],
      [0, 0.042 * S]
    ], 10, null, 26));
    const holder = makeMesh(`candle_cup_${tag}`, holderGeo, matBrass);
    holder.position.set(cx, cy, cz);
    animGroup.add(holder);
    holderGeo.dispose();

    const waxBotY = cy + 0.042 * S;
    const waxTopY = waxBotY + candleH;
    const waxGeo = makeLatheProfile([
      [0, 0],
      [rC * 1.08, 0],
      [rC * 1.04, candleH * 0.35],
      [rC * 0.96, candleH * 0.86],
      [rC * 0.88, candleH],
      [rC * 0.56, candleH - 0.010 * S],
      [0, candleH - 0.012 * S]
    ], 10);
    const waxMesh = markNamedPart(makeMesh(`taper_wax_${tag}`, waxGeo, matWax));
    waxMesh.position.set(cx, waxBotY, cz);
    animGroup.add(waxMesh);
    colNodes.push(waxMesh);
    waxGeo.dispose();

    // Organic Wax Drips embedded into taper wall
    for (let dIdx = 0; dIdx < 2; dIdx++) {
      const dAng = dIdx * 2.25 + rand() * 0.7;
      const dripLen = candleH * (0.20 + rand() * 0.18);
      const rWall = rC * 0.91;
      const dripPts = [
        [cx + Math.cos(dAng) * (rWall * 0.82), waxTopY - 0.006 * S, cz + Math.sin(dAng) * (rWall * 0.82)],
        [cx + Math.cos(dAng) * rWall, waxTopY - dripLen * 0.45, cz + Math.sin(dAng) * rWall],
        [cx + Math.cos(dAng) * (rWall * 1.02), waxTopY - dripLen, cz + Math.sin(dAng) * (rWall * 1.02)]
      ];
      const dripGeo = makeTaperedTube(dripPts, [0.0055 * S, 0.0045 * S, 0.007 * S], 8, 6, { capEnds: true });
      const dripMesh = makeMesh(`wax_drip_${tag}_${dIdx + 1}`, dripGeo, matWax, false);
      animGroup.add(dripMesh);
      dripGeo.dispose();
    }

    const wickGeo = new THREE.CylinderGeometry(0.0028 * S, 0.0032 * S, 0.022 * S, 6);
    const wick = makeMesh(`taper_wick_${tag}`, wickGeo, matIron, false);
    wick.position.set(cx, waxTopY + 0.002 * S, cz);
    animGroup.add(wick);
    wickGeo.dispose();

    const flameBaseY = waxTopY + 0.010 * S;
    const flameCoreGeo = makeLatheProfile([
      [0, 0],
      [L.rFlame * 0.78, L.flameH * 0.22],
      [L.rFlame * 0.92, L.flameH * 0.42],
      [L.rFlame * 0.48, L.flameH * 0.76],
      [0, L.flameH]
    ], 10);
    const flameCore = markNamedPart(makeMesh(`flame_core_${tag}`, flameCoreGeo, matFlameCore, false));
    flameCore.position.set(cx, flameBaseY, cz);
    animGroup.add(flameCore);
    flameCoreGeo.dispose();

    const flameHaloGeo = makeLatheProfile([
      [0, -0.004 * S],
      [L.rFlame * 1.48, L.flameH * 0.26],
      [L.rFlame * 1.62, L.flameH * 0.48],
      [L.rFlame * 0.90, L.flameH * 0.84],
      [0, L.flameH * 1.24]
    ], 10);
    const flameHalo = makeMesh(`flame_halo_${tag}`, flameHaloGeo, matFlameHalo, false);
    flameHalo.position.set(cx, flameBaseY, cz);
    animGroup.add(flameHalo);
    flameHaloGeo.dispose();

    return [cx, flameBaseY + L.flameH, cz];
  };

  // Central Hero Taper Candle
  const centerTip = buildCandleUnit('center', 0, L.crownY, 0, L.centerCandleH, L.rCandle * 1.12, true);

  // 5. Sweeping Gothic Scroll Arms (Triple or Five-Branch)
  const branchAngles = armCount === 'five_branch'
    ? [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75]
    : (armCount === 'triple' ? [0, Math.PI] : []);
  const branchTips = [];

  for (let bIdx = 0; bIdx < branchAngles.length; bIdx++) {
    const ang = branchAngles[bIdx];
    const cosA = Math.cos(ang);
    const sinA = Math.sin(ang);
    const tipX = cosA * L.armSpan;
    const tipZ = sinA * L.armSpan;
    const armPts = [
      [cosA * (L.rShaft * 0.65), L.armAttachY + 0.015 * S, sinA * (L.rShaft * 0.65)],
      [cosA * (L.armSpan * 0.42), L.armAttachY - 0.032 * S, sinA * (L.armSpan * 0.42)],
      [cosA * (L.armSpan * 0.84), L.sideCupY - 0.068 * S, sinA * (L.armSpan * 0.84)],
      [tipX, L.sideCupY - 0.012 * S, tipZ]
    ];
    const armGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      armPts,
      [0.016 * S, 0.014 * S, 0.013 * S, 0.012 * S],
      16, 8, { profile: 'rect', aspect: 1.4, capEnds: true }
    ));
    const armMesh = markNamedPart(makeMesh(`stand_scroll_arm_${bIdx + 1}`, armGeo, matIron));
    animGroup.add(armMesh);
    colNodes.push(armMesh);
    armGeo.dispose();

    const volutePts = [
      [cosA * (L.rShaft * 0.72), L.armAttachY - 0.085 * S, sinA * (L.rShaft * 0.72)],
      [cosA * (L.armSpan * 0.56), L.armAttachY - 0.072 * S, sinA * (L.armSpan * 0.56)],
      [cosA * (L.armSpan * 0.74), L.sideCupY - 0.064 * S, sinA * (L.armSpan * 0.74)]
    ];
    const voluteGeo = makeTaperedTube(volutePts, [0.009 * S, 0.010 * S, 0.008 * S], 12, 6, { capEnds: true });
    const voluteMesh = makeMesh(`stand_arm_volute_${bIdx + 1}`, voluteGeo, matBrass);
    animGroup.add(voluteMesh);
    voluteGeo.dispose();

    const hVar = L.sideCandleH * (0.94 + rand() * 0.12);
    const tipPos = buildCandleUnit(`branch_${bIdx + 1}`, tipX, L.sideCupY, tipZ, hVar, L.rCandle * 0.96, false);
    branchTips.push(tipPos);
  }

  // 6. Optional Gothic Crown Filigree Cage & Hanging Brass Candle Snuffer
  if (hasGothicCage) {
    const finPts = [
      [0.012 * S, -0.085 * S],
      [0.078 * S, -0.055 * S],
      [0.092 * S, 0.008 * S],
      [0.058 * S, 0.072 * S],
      [0.016 * S, 0.036 * S]
    ];
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.014 * S, 0.004 * S, {
      axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2
    }));
    for (let fIdx = 0; fIdx < 4; fIdx++) {
      const ang = (fIdx * Math.PI) / 2 + Math.PI / 4;
      const fin = markNamedPart(makeMesh(`gothic_crown_fin_${fIdx + 1}`, finGeo, matBrass));
      fin.position.set(0, L.crownY - 0.036 * S, 0);
      fin.rotation.y = ang;
      animGroup.add(fin);
    }
    finGeo.dispose();

    // Asymmetric Hanging Brass Snuffer on Back-Right Hook
    const hookX = L.rKnop + 0.068 * S;
    const hookZ = -0.045 * S;
    const hookPts = [
      [L.rKnop * 0.55, L.knopY, -0.012 * S],
      [hookX * 0.78, L.knopY + 0.022 * S, hookZ * 0.72],
      [hookX, L.knopY - 0.006 * S, hookZ]
    ];
    const hookGeo = makeTaperedTube(hookPts, [0.008 * S, 0.007 * S, 0.006 * S], 10, 6, { capEnds: true });
    const hookMesh = markNamedPart(makeMesh('snuffer_hook_arm', hookGeo, matIron));
    animGroup.add(hookMesh);
    hookGeo.dispose();

    const snufferTopY = L.knopY - 0.145 * S;
    makeStrutBetween('snuffer_chain_rod', [hookX, L.knopY - 0.006 * S, hookZ], [hookX, snufferTopY, hookZ], 0.0042 * S, matBrass, {
      embed: 0.008 * S, radialSeg: 6, parent: animGroup
    });

    const ringGeo = new THREE.TorusGeometry(0.011 * S, 0.0034 * S, 6, 12);
    for (let lIdx = 0; lIdx < 3; lIdx++) {
      const link = makeMesh(`snuffer_chain_link_${lIdx + 1}`, ringGeo, matBrass, false);
      link.position.set(hookX, L.knopY - (0.032 + lIdx * 0.038) * S, hookZ);
      link.rotation.y = (lIdx % 2) * (Math.PI / 2);
      animGroup.add(link);
    }
    ringGeo.dispose();

    const snufferGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.012 * S, 0],
      [0.018 * S, -0.028 * S],
      [0.036 * S, -0.088 * S],
      [0.040 * S, -0.095 * S],
      [0.031 * S, -0.095 * S],
      [0, -0.082 * S]
    ], 10, null, 24));
    const snufferMesh = markNamedPart(makeMesh('hanging_brass_snuffer', snufferGeo, matBrass));
    snufferMesh.position.set(hookX, snufferTopY, hookZ);
    animGroup.add(snufferMesh);
    snufferGeo.dispose();
  }
  rivetGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, centerTip, [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, 0.044 * S, L.rPlinth * 0.92], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  if (branchTips.length >= 2) {
    addSocket('slot_2', animGroup, branchTips[0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('slot_3', animGroup, branchTips[1], [0, 0, 0], { accepts: ['vfx_status'] });
  }

  addAutoCollider(baseNodes, {
    name: 'col_stand_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(colNodes, {
    name: 'col_stand_column',
    type: 'capsule',
    axis: 'y',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}