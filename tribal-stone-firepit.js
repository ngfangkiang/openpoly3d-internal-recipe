// Asset: tribal_stone_firepit | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center
// Sculpted tribal stone hearth ring, ember core, lashed timber tripod, cauldron, and camp details.

export const meta = {
  id: 'tribal_stone_firepit',
  name: 'Tribal Stone Firepit',
  pack: 'camping_outdoor',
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
  affordances: ['placeable_floor', 'light_source', 'cooking_station', 'customizable_colorway'],
  sceneTags: ['tribal', 'firepit', 'campfire', 'stone', 'hearth', 'outdoor', 'camping', 'cauldron'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    fire_core_fx: 'Center of hearth flames for dynamic fire, smoke, or ritual spark VFX',
    top_stack: 'Above cauldron rim or hearth center for cooking props or steam emitters',
    front_entry: 'Front ground approach point facing +Z for character warming or crafting'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_ash',
      options: ['obsidian_ash', 'sandstone_mesa', 'mossy_totem']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pitRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.50,
      max: 0.95,
      step: 0.05
    },
    stoneCount: {
      type: 'integer',
      group: 'structure',
      default: 10,
      min: 7,
      max: 14,
      step: 1
    },
    hasCookingTripod: {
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
      label: 'Tribal Hearth & Cauldron',
      values: {
        colorway: 'obsidian_ash',
        accentColor: '',
        pitRadius: 0.68,
        stoneCount: 10,
        hasCookingTripod: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Scout Fire Ring',
      values: {
        colorway: 'sandstone_mesa',
        accentColor: '',
        pitRadius: 0.50,
        stoneCount: 7,
        hasCookingTripod: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Great Council Fire',
      values: {
        colorway: 'mossy_totem',
        accentColor: '',
        pitRadius: 0.95,
        stoneCount: 14,
        hasCookingTripod: true,
        nightMode: false,
        scale: 1.30
      }
    },
    night_or_state: {
      label: 'Spirit Flame Ritual Pit',
      values: {
        colorway: 'obsidian_ash',
        accentColor: '#00E5FF',
        pitRadius: 0.72,
        stoneCount: 11,
        hasCookingTripod: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Open Mesa Bonfire',
      values: {
        colorway: 'sandstone_mesa',
        accentColor: '#FF5E2B',
        pitRadius: 0.80,
        stoneCount: 12,
        hasCookingTripod: false,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'tribal_log_bench',
    'carved_totem_brazier',
    'camp_drying_rack',
    'woven_supply_basket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_ash', 'sandstone_mesa', 'mossy_totem'], 'obsidian_ash');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pitRadius = clamp(options.pitRadius, 0.50, 0.95, 0.68);
  const stoneCount = clampInt(options.stoneCount, 7, 14, 10);
  const hasCookingTripod = options.hasCookingTripod !== undefined ? Boolean(options.hasCookingTripod) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, pitRadius, stoneCount, hasCookingTripod, nightMode, scale: scaleVal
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
    obsidian_ash: {
      earth: '#4A3D34',
      ash: '#35373C',
      stone: '#5E6470',
      stoneAlt: '#4A505B',
      wood: '#7A5030',
      char: '#2D2725',
      rope: '#B89566',
      bone: '#E6DCC8',
      iron: '#363C44',
      brass: '#D4A24C',
      stew: '#A85626',
      ember: '#FF6B1A',
      flame: '#FF9E2C',
      glyph: '#E69F52'
    },
    sandstone_mesa: {
      earth: '#8A5F42',
      ash: '#463F3B',
      stone: '#B87F54',
      stoneAlt: '#9C6640',
      wood: '#8C5B36',
      char: '#332824',
      rope: '#C9A46E',
      bone: '#EFE4CE',
      iron: '#453F3D',
      brass: '#DCA84E',
      stew: '#B8622A',
      ember: '#FF5E2B',
      flame: '#FFB03B',
      glyph: '#F2C572'
    },
    mossy_totem: {
      earth: '#4B4A38',
      ash: '#3A3E3B',
      stone: '#6D7A6E',
      stoneAlt: '#556358',
      wood: '#6E4B2E',
      char: '#2B2B28',
      rope: '#A68D5B',
      bone: '#DFD8C4',
      iron: '#394246',
      brass: '#C99B48',
      stew: '#6D8C3E',
      ember: '#FF7B24',
      flame: '#FFA834',
      glyph: '#7CD48B'
    }
  };

  const pal = PALETTES[colorway] || PALETTES.obsidian_ash;
  const emberHex = resolveHex(accentColor, pal.ember);
  const flameHex = resolveHex(accentColor, pal.flame);
  const glyphHex = resolveHex(accentColor, pal.glyph);

  const S = scaleVal;
  const rPit = pitRadius * S;
  const rRing = rPit * 0.78;
  const rStone = clamp((2 * Math.PI * rRing) / (stoneCount * 2.15), 0.10 * S, 0.20 * S, 0.14 * S);
  const stoneH = rStone * 1.48;
  const earthH = 0.058 * S;
  const rEarth = rRing + rStone * 1.55;
  const ashH = 0.085 * S;
  const rAsh = rRing - rStone * 0.45;
  const rLog = 0.048 * S;
  const logLen = rAsh * 1.52;
  const rFlame = rAsh * 0.44;
  const flameH = 0.34 * S;
  const tripodFootR = rRing + rStone * 1.08;
  const tripodApexY = 1.24 * S + (pitRadius - 0.68) * 0.42 * S;
  const rCauldron = clamp(rAsh * 0.56, 0.16 * S, 0.28 * S, 0.21 * S);
  const cauldronH = rCauldron * 1.25;
  const cauldronBotY = earthH + ashH + 0.34 * S;
  const cauldronTopY = cauldronBotY + cauldronH;
  const hearthTopY = earthH + ashH + flameH + 0.08 * S;
  const rSpareLog = 0.042 * S;
  const spareLogLen = 0.40 * S;
  const rMortar = 0.115 * S;
  const mortarH = 0.14 * S;

  const L = strictLayout({
    S,
    rPit,
    rRing,
    rStone,
    stoneH,
    earthH,
    rEarth,
    ashH,
    rAsh,
    rLog,
    logLen,
    rFlame,
    flameH,
    tripodFootR,
    tripodApexY,
    rCauldron,
    cauldronH,
    cauldronBotY,
    cauldronTopY,
    hearthTopY,
    rSpareLog,
    spareLogLen,
    rMortar,
    mortarH,
    stoneCount,
    hasCookingTripod
  });

  const wPreset = roleProfile.weatheringPreset || 'subtle';

  const matEarth = makeMat('mat_hearth_earth', 'stone_mineral', {
    color: pal.earth,
    roughness: 0.92,
    metalness: 0.0,
    weathering: wPreset
  });
  const matAsh = makeMat('mat_hearth_ash', 'stone_mineral', {
    color: pal.ash,
    roughness: 0.90,
    metalness: 0.02,
    weathering: wPreset
  });
  const matStone = makeMat('mat_hearth_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.86,
    metalness: 0.02,
    weathering: wPreset
  });
  const matStoneAlt = makeMat('mat_hearth_stone_alt', 'stone_mineral', {
    color: pal.stoneAlt,
    roughness: 0.88,
    metalness: 0.02,
    weathering: wPreset
  });
  const matWood = makeMat('mat_tribal_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microKind: 'bark',
    weathering: wPreset
  });
  const matChar = makeMat('mat_charred_wood', 'wood_natural', {
    color: pal.char,
    roughness: 0.84,
    metalness: 0.02,
    microKind: 'bark'
  });
  const matRope = makeMat('mat_rawhide_rope', 'cloth_accent', {
    color: pal.rope,
    roughness: 0.72,
    metalness: 0.02,
    microKind: 'woven_basket'
  });
  const matBone = makeMat('mat_tribal_bone', 'organic_skin', {
    color: pal.bone,
    roughness: 0.46,
    metalness: 0.04,
    microKind: 'horn_bone'
  });
  const matIron = makeMat('mat_cauldron_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88,
    weathering: wPreset
  });
  const matBrass = makeMat('mat_tribal_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matStew = makeMat('mat_cauldron_stew', 'secondary_trim', {
    color: pal.stew,
    roughness: 0.14,
    metalness: 0.08
  });
  const matEmber = makeMat('mat_ember_core', 'emissive_core', {
    color: emberHex,
    roughness: 0.22,
    metalness: 0.04,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.55 : 0.42,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.42,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_flame_core', 'emissive_core', {
    color: flameHex,
    roughness: 0.16,
    metalness: 0.04,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.85 : 0.65,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.65,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  const matGlyphDecal = makeCanvasDecal('mat_tribal_glyph_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = glyphHex;
    ctx2d.lineWidth = 10;
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.42, w * 0.22, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.22, h * 0.74);
    ctx2d.lineTo(w * 0.5, h * 0.56);
    ctx2d.lineTo(w * 0.78, h * 0.74);
    ctx2d.moveTo(w * 0.28, h * 0.86);
    ctx2d.lineTo(w * 0.5, h * 0.70);
    ctx2d.lineTo(w * 0.72, h * 0.86);
    ctx2d.stroke();
    ctx2d.fillStyle = glyphHex;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.42, w * 0.065, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 128,
    height: 128,
    roughness: 0.62,
    metalness: 0.04,
    dayEmissive: glyphHex,
    dayEmissiveIntensity: 0.05,
    nightEmissive: glyphHex,
    nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_ash;
    const eHex = rHex(applied.accentColor, p.ember);
    const fHex = rHex(applied.accentColor, p.flame);
    const gHex = rHex(applied.accentColor, p.glyph);
    if (matByName.mat_hearth_earth) matByName.mat_hearth_earth.color.set(p.earth);
    if (matByName.mat_hearth_ash) matByName.mat_hearth_ash.color.set(p.ash);
    if (matByName.mat_hearth_stone) matByName.mat_hearth_stone.color.set(p.stone);
    if (matByName.mat_hearth_stone_alt) matByName.mat_hearth_stone_alt.color.set(p.stoneAlt);
    if (matByName.mat_tribal_wood) matByName.mat_tribal_wood.color.set(p.wood);
    if (matByName.mat_charred_wood) matByName.mat_charred_wood.color.set(p.char);
    if (matByName.mat_rawhide_rope) matByName.mat_rawhide_rope.color.set(p.rope);
    if (matByName.mat_tribal_bone) matByName.mat_tribal_bone.color.set(p.bone);
    if (matByName.mat_cauldron_iron) matByName.mat_cauldron_iron.color.set(p.iron);
    if (matByName.mat_tribal_brass) matByName.mat_tribal_brass.color.set(p.brass);
    if (matByName.mat_cauldron_stew) matByName.mat_cauldron_stew.color.set(p.stew);
    if (matByName.mat_ember_core) {
      matByName.mat_ember_core.color.set(eHex);
      setDayEmissive(matByName.mat_ember_core, eHex, 0.42);
      setNightEmissive(matByName.mat_ember_core, eHex, 1.55);
    }
    if (matByName.mat_flame_core) {
      matByName.mat_flame_core.color.set(fHex);
      setDayEmissive(matByName.mat_flame_core, fHex, 0.65);
      setNightEmissive(matByName.mat_flame_core, fHex, 1.85);
    }
    if (matByName.mat_tribal_glyph_decal) {
      setDayEmissive(matByName.mat_tribal_glyph_decal, gHex, 0.05);
      setNightEmissive(matByName.mat_tribal_glyph_decal, gHex, 0.85);
    }
  });

  const baseColliderNodes = [];

  // 1. Packed Earth Berm & Inner Ash Bed
  const earthGeo = makeLatheProfile([
    [0, 0],
    [L.rEarth, 0],
    [L.rEarth * 0.96, L.earthH * 0.55],
    [L.rRing + L.rStone * 0.65, L.earthH],
    [L.rAsh * 0.85, L.earthH * 0.68],
    [0, L.earthH * 0.62]
  ], lodSeg(22, 12));
  const earthMesh = markNamedPart(makeMesh('hearth_earth_base', earthGeo, matEarth));
  animGroup.add(earthMesh);
  baseColliderNodes.push(earthMesh);
  earthGeo.dispose();

  const ashGeo = makeSmoothBlob(L.rAsh, {
    wSeg: lodSeg(12, 8),
    hSeg: lodSeg(7, 5),
    amp: 0.08,
    freq: 2.6,
    scaleX: 1.0,
    scaleY: 0.24,
    scaleZ: 1.0,
    seed: 11
  });
  const ashMesh = markNamedPart(makeMesh('hearth_ash_bed', ashGeo, matAsh));
  ashMesh.position.set(0, L.earthH * 0.55 + L.ashH * 0.35, 0);
  animGroup.add(ashMesh);
  ashGeo.dispose();

  // 2. Chiseled Tribal Stone Ring with 3 Carved Monolith Glyph Stones
  const cardinalIndices = [
    0,
    Math.floor(L.stoneCount / 3),
    Math.floor((L.stoneCount * 2) / 3)
  ];

  for (let i = 0; i < L.stoneCount; i++) {
    const theta = (i / L.stoneCount) * Math.PI * 2;
    const isCardinal = cardinalIndices.includes(i);
    const radialJitter = (rand() - 0.5) * 0.022 * S;
    const rPos = L.rRing + radialJitter;
    const sx = Math.sin(theta) * rPos;
    const sz = Math.cos(theta) * rPos;
    const hMult = isCardinal ? 1.28 : 0.88 + rand() * 0.26;
    const wMult = isCardinal ? 1.12 : 0.92 + rand() * 0.22;
    const dMult = isCardinal ? 0.94 : 0.84 + rand() * 0.20;
    const thisH = L.stoneH * hMult;

    const rawStone = makeSmoothBlob(L.rStone, {
      wSeg: lodSeg(8, 6),
      hSeg: lodSeg(6, 5),
      amp: 0.14,
      freq: 2.2,
      scaleX: wMult,
      scaleY: (thisH / (L.rStone * 2)) * 1.12,
      scaleZ: dMult,
      seed: 31 + i * 7
    });
    const stoneGeo = bakeConvexEdgeHighlight(makeFaceted(rawStone));
    const stoneMat = (i % 3 === 1) ? matStoneAlt : matStone;
    const stoneMesh = makeMesh(`hearth_stone_${i + 1}`, stoneGeo, stoneMat);
    if (isCardinal) markNamedPart(stoneMesh);

    const tiltX = (rand() - 0.5) * 0.09;
    const tiltZ = (rand() - 0.5) * 0.09;
    const liftY = Math.max(L.earthH * 0.32, L.rStone * 0.42);
    stoneMesh.position.set(sx, liftY + thisH * 0.38, sz);
    stoneMesh.rotation.set(tiltX, theta, tiltZ);
    animGroup.add(stoneMesh);
    baseColliderNodes.push(stoneMesh);
    stoneGeo.dispose();

    if (isCardinal) {
      const decalSize = L.rStone * 0.92;
      mountSurfaceDecal(`tribal_glyph_${i + 1}`, stoneMesh, matGlyphDecal, [decalSize, decalSize], {
        face: '+z',
        surfaceOffset: 0.005 * S,
        conformToSurface: 'auto',
        parent: stoneMesh
      });
    }
  }

  // 3. Crisscrossed Split Firewood Logs & Charred Inner Tips
  const logCount = 5;
  for (let i = 0; i < logCount; i++) {
    const ang = (i / logCount) * Math.PI * 2 + 0.32;
    const innerR = 0.04 * S;
    const outerR = L.rAsh * 0.92;
    const yOuter = L.earthH * 0.72 + L.rLog * 0.85;
    const yInner = L.earthH + L.ashH + 0.095 * S + (i % 2) * 0.028 * S;
    const pts = [
      [Math.sin(ang) * outerR, yOuter, Math.cos(ang) * outerR],
      [Math.sin(ang) * (outerR * 0.45), (yOuter + yInner) * 0.52, Math.cos(ang) * (outerR * 0.45)],
      [Math.sin(ang) * innerR, yInner, Math.cos(ang) * innerR]
    ];
    const logGeo = makeTaperedTube(
      pts,
      [L.rLog * 1.05, L.rLog * 0.92, L.rLog * 0.76],
      lodSeg(8, 6),
      lodSeg(7, 6),
      { capEnds: true }
    );
    const logMesh = makeMesh(`firewood_log_${i + 1}`, logGeo, i === 0 ? matWood : (i % 2 === 0 ? matWood : matChar));
    if (i === 0) markNamedPart(logMesh);
    animGroup.add(logMesh);
    logGeo.dispose();
  }

  // 4. Glowing Ember Bed & Stylized Flame Core (core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.earthH + L.ashH * 0.75, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { bobAmpMeters: 0.012 * S, bobHz: 1.4 }
  }));

  for (let c = 0; c < 6; c++) {
    const cAng = (c / 6) * Math.PI * 2 + 0.2;
    const cRad = L.rAsh * (0.22 + (c % 2) * 0.24);
    const rEmber = (0.042 + (c % 3) * 0.012) * S;
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rEmber, {
      wSeg: 6, hSeg: 5, amp: 0.16, freq: 2.8, scaleX: 1.1, scaleY: 0.65, scaleZ: 0.95, seed: 70 + c
    })));
    const emberMesh = makeMesh(`ember_coal_${c + 1}`, emberGeo, matEmber, false);
    emberMesh.position.set(Math.sin(cAng) * cRad, 0.025 * S + (c % 2) * 0.018 * S, Math.cos(cAng) * cRad);
    corePivot.add(emberMesh);
    emberGeo.dispose();
  }

  const mainFlameGeo = makeLatheProfile([
    [0, 0],
    [L.rFlame * 0.52, L.flameH * 0.12],
    [L.rFlame * 0.64, L.flameH * 0.34],
    [L.rFlame * 0.38, L.flameH * 0.68],
    [L.rFlame * 0.12, L.flameH * 0.92],
    [0, L.flameH]
  ], lodSeg(12, 8));
  const mainFlame = markNamedPart(makeMesh('flame_core_main', mainFlameGeo, matFlame, false));
  mainFlame.position.set(0, 0.03 * S, 0);
  corePivot.add(mainFlame);
  mainFlameGeo.dispose();

  const tongueGeo = makeLatheProfile([
    [0, 0],
    [L.rFlame * 0.32, L.flameH * 0.10],
    [L.rFlame * 0.38, L.flameH * 0.28],
    [L.rFlame * 0.16, L.flameH * 0.56],
    [0, L.flameH * 0.66]
  ], lodSeg(10, 6));
  for (let t = 0; t < 3; t++) {
    const tAng = (t / 3) * Math.PI * 2 + 0.5;
    const tRad = L.rFlame * 0.42;
    const tongue = makeMesh(`flame_tongue_${t + 1}`, tongueGeo, t === 0 ? matEmber : matFlame, false);
    tongue.position.set(Math.sin(tAng) * tRad, 0.02 * S, Math.cos(tAng) * tRad);
    tongue.rotation.set(Math.cos(tAng) * 0.18, tAng, -Math.sin(tAng) * 0.18);
    corePivot.add(tongue);
  }
  tongueGeo.dispose();

  // 5. Optional Tribal Lashed Timber Tripod & Suspended Iron Cauldron
  const tripodColliderNodes = [];
  if (L.hasCookingTripod) {
    const rPoleBase = 0.042 * S;
    const rPoleTip = 0.028 * S;
    const poleAngles = [Math.PI * 0.22, Math.PI * 0.88, -Math.PI * 0.44];

    for (let p = 0; p < 3; p++) {
      const pAng = poleAngles[p];
      const fx = Math.sin(pAng) * L.tripodFootR;
      const fz = Math.cos(pAng) * L.tripodFootR;
      const tipOvershoot = 0.22 * S;
      const dx = -fx;
      const dy = L.tripodApexY - L.earthH * 0.2;
      const dz = -fz;
      const len = Math.hypot(dx, dy, dz);
      const ux = dx / len;
      const uy = dy / len;
      const uz = dz / len;
      const ax = ux * tipOvershoot;
      const ay = L.tripodApexY + uy * tipOvershoot;
      const az = uz * tipOvershoot;

      const poleGeo = makeTaperedTube(
        [
          [fx, 0.0, fz],
          [fx * 0.52, L.tripodApexY * 0.50, fz * 0.52],
          [0, L.tripodApexY, 0],
          [ax, ay, az]
        ],
        [rPoleBase, rPoleBase * 0.88, rPoleTip * 1.1, rPoleTip],
        lodSeg(10, 6),
        lodSeg(8, 6),
        { capEnds: true }
      );
      const poleMesh = makeMesh(`tripod_pole_${p + 1}`, poleGeo, matWood);
      if (p === 0) markNamedPart(poleMesh);
      animGroup.add(poleMesh);
      tripodColliderNodes.push(poleMesh);
      poleGeo.dispose();
    }

    // Braided Rawhide Apex Lashing Collar
    const lashingGeo = makeLatheProfile([
      [0, -0.065 * S],
      [0.088 * S, -0.055 * S],
      [0.105 * S, 0],
      [0.088 * S, 0.055 * S],
      [0, 0.065 * S]
    ], lodSeg(16, 10));
    const lashingMesh = markNamedPart(makeMesh('tripod_apex_lashing', lashingGeo, matRope));
    lashingMesh.position.set(0, L.tripodApexY, 0);
    animGroup.add(lashingMesh);
    lashingGeo.dispose();

    // Asymmetric Tribal Bone Talisman Hanging on Front-Left Pole
    const charmAng = poleAngles[0];
    const charmX = Math.sin(charmAng) * (L.tripodFootR * 0.22);
    const charmZ = Math.cos(charmAng) * (L.tripodFootR * 0.22);
    const charmTopY = L.tripodApexY * 0.78;
    const charmCord = makeStrutBetween(
      'talisman_cord',
      [charmX, charmTopY, charmZ],
      [charmX, charmTopY - 0.11 * S, charmZ],
      0.008 * S,
      matRope,
      { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
    );
    tripodColliderNodes.push(charmCord);

    const charmRing = makeMesh('talisman_brass_ring', new THREE.TorusGeometry(0.028 * S, 0.007 * S, 6, 12), matBrass);
    charmRing.position.set(charmX, charmTopY - 0.125 * S, charmZ);
    charmRing.rotation.y = charmAng;
    animGroup.add(charmRing);

    const boneGeo = makeTaperedTube(
      [
        [-0.048 * S, 0, 0],
        [0, 0.012 * S, 0],
        [0.048 * S, 0, 0]
      ],
      [0.018 * S, 0.010 * S, 0.018 * S],
      6,
      7,
      { capEnds: true }
    );
    const boneCharm = markNamedPart(makeMesh('talisman_bone_charm', boneGeo, matBone));
    boneCharm.position.set(charmX, charmTopY - 0.155 * S, charmZ);
    boneCharm.rotation.set(0, charmAng + 0.25, 0.18);
    animGroup.add(boneCharm);
    boneGeo.dispose();

    // Suspended Hammered Iron Cauldron
    const cauldronGeo = makeLatheProfile([
      [0, 0],
      [L.rCauldron * 0.58, 0.014 * S],
      [L.rCauldron * 0.96, L.cauldronH * 0.34],
      [L.rCauldron * 1.0, L.cauldronH * 0.58],
      [L.rCauldron * 0.84, L.cauldronH * 0.84],
      [L.rCauldron * 0.94, L.cauldronH * 0.94],
      [L.rCauldron * 0.94, L.cauldronH],
      [L.rCauldron * 0.80, L.cauldronH],
      [L.rCauldron * 0.78, L.cauldronH * 0.72],
      [0, L.cauldronH * 0.72]
    ], lodSeg(20, 12));
    const cauldronMesh = markNamedPart(makeMesh('cauldron_body', cauldronGeo, matIron));
    cauldronMesh.position.set(0, L.cauldronBotY, 0);
    animGroup.add(cauldronMesh);
    tripodColliderNodes.push(cauldronMesh);
    cauldronGeo.dispose();

    const stewGeo = makeLatheProfile([
      [0, 0],
      [L.rCauldron * 0.77, 0],
      [L.rCauldron * 0.75, 0.018 * S],
      [0, 0.022 * S]
    ], lodSeg(16, 10));
    const stewMesh = makeMesh('cauldron_stew', stewGeo, matStew, false);
    stewMesh.position.set(0, L.cauldronBotY + L.cauldronH * 0.74, 0);
    animGroup.add(stewMesh);
    stewGeo.dispose();

    // Twin Brass Lugs, Arched Iron Bail & Chain Suspension Bridge
    const lugGeo = new THREE.TorusGeometry(0.026 * S, 0.008 * S, 6, 10);
    for (const sx of [-1, 1]) {
      const lug = makeMesh(`cauldron_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matBrass);
      lug.position.set(sx * (L.rCauldron * 0.92), L.cauldronTopY - 0.018 * S, 0);
      animGroup.add(lug);
    }
    lugGeo.dispose();

    const bailPeakY = L.cauldronTopY + L.rCauldron * 0.78;
    const bailGeo = makeTaperedTube([
      [-L.rCauldron * 0.92, L.cauldronTopY - 0.012 * S, 0],
      [-L.rCauldron * 0.72, L.cauldronTopY + L.rCauldron * 0.56, 0],
      [0, bailPeakY, 0],
      [L.rCauldron * 0.72, L.cauldronTopY + L.rCauldron * 0.56, 0],
      [L.rCauldron * 0.92, L.cauldronTopY - 0.012 * S, 0]
    ], 0.011 * S, lodSeg(12, 8), 6, { capEnds: true });
    const bailMesh = markNamedPart(makeMesh('cauldron_bail', bailGeo, matIron));
    animGroup.add(bailMesh);
    bailGeo.dispose();

    makeStrutBetween(
      'cauldron_chain_rod',
      [0, L.tripodApexY, 0],
      [0, bailPeakY, 0],
      0.013 * S,
      matIron,
      { embed: 0.02 * S, radialSeg: 7, parent: animGroup }
    );

    const hookRing = makeMesh('cauldron_hook_ring', new THREE.TorusGeometry(0.026 * S, 0.008 * S, 6, 10), matBrass);
    hookRing.position.set(0, bailPeakY + 0.015 * S, 0);
    animGroup.add(hookRing);
  }

  // 6. Tertiary Camp Props (Spare Firewood Pyramid on -X/+Z & Stone Mortar on +X/-Z)
  const stackDist = L.rEarth + L.rSpareLog * 2.2;
  const stackX = -stackDist * 0.74;
  const stackZ = stackDist * 0.52;
  const stackYaw = 0.58;
  const sinY = Math.sin(stackYaw);
  const cosY = Math.cos(stackYaw);

  const spareCoords = [
    [-L.rSpareLog * 1.04, L.rSpareLog],
    [L.rSpareLog * 1.04, L.rSpareLog],
    [0, L.rSpareLog + L.rSpareLog * Math.sqrt(3)]
  ];
  const spareGeo = makeTaperedTube(
    [
      [0, 0, -L.spareLogLen * 0.5],
      [0, 0, 0],
      [0, 0, L.spareLogLen * 0.5]
    ],
    [L.rSpareLog * 0.96, L.rSpareLog * 1.02, L.rSpareLog * 0.94],
    6,
    7,
    { capEnds: true }
  );
  for (let s = 0; s < spareCoords.length; s++) {
    const [lx, ly] = spareCoords[s];
    const wx = stackX + lx * cosY;
    const wz = stackZ - lx * sinY;
    const sLog = makeMesh(`spare_firewood_${s + 1}`, spareGeo, matWood);
    if (s === 2) markNamedPart(sLog);
    sLog.position.set(wx, ly, wz);
    sLog.rotation.y = stackYaw;
    animGroup.add(sLog);
  }
  spareGeo.dispose();

  // Perimeter Leather Strap Wrapping the Spare Log Stack
  const strapR = L.rSpareLog * 2.15;
  const strapPts = [];
  for (let k = 0; k < 10; k++) {
    const a = (k / 10) * Math.PI * 2;
    const localX = Math.cos(a) * strapR;
    const localY = L.rSpareLog * 1.62 + Math.sin(a) * (L.rSpareLog * 1.52);
    strapPts.push([
      stackX + localX * cosY,
      Math.max(0.01 * S, localY),
      stackZ - localX * sinY
    ]);
  }
  const strapGeo = makeTaperedTube(strapPts, 0.011 * S, 12, 6, { closed: true, profile: 'strap' });
  const strapMesh = makeMesh('spare_firewood_strap', strapGeo, matRope);
  animGroup.add(strapMesh);
  strapGeo.dispose();

  // Back-Right Carved Stone Mortar & Wooden Pestle (360-Degree Back-3/4 Polish)
  const mortarDist = L.rEarth + L.rMortar * 1.15;
  const mortarX = mortarDist * 0.68;
  const mortarZ = -mortarDist * 0.62;
  const mortarGeo = makeLatheProfile([
    [0, 0],
    [L.rMortar * 0.74, 0],
    [L.rMortar * 0.98, L.mortarH * 0.45],
    [L.rMortar * 1.0, L.mortarH * 0.92],
    [L.rMortar * 0.88, L.mortarH],
    [L.rMortar * 0.68, L.mortarH],
    [L.rMortar * 0.56, L.mortarH * 0.42],
    [0, L.mortarH * 0.36]
  ], lodSeg(14, 10));
  const mortarMesh = markNamedPart(makeMesh('hearth_stone_mortar', mortarGeo, matStoneAlt));
  mortarMesh.position.set(mortarX, 0, mortarZ);
  animGroup.add(mortarMesh);
  mortarGeo.dispose();

  const pestleGeo = makeTaperedTube(
    [
      [0, 0, 0],
      [0.038 * S, L.mortarH * 0.92, -0.024 * S]
    ],
    [0.024 * S, 0.016 * S],
    6,
    7,
    { capEnds: true }
  );
  const pestleMesh = makeMesh('hearth_wood_pestle', pestleGeo, matWood);
  pestleMesh.position.set(mortarX - 0.012 * S, L.mortarH * 0.38, mortarZ + 0.010 * S);
  animGroup.add(pestleMesh);
  pestleGeo.dispose();

  // Accent River Pebbles Along Front-Left Earth Berm
  for (let b = 0; b < 2; b++) {
    const bAng = 0.62 + b * 0.22;
    const bDist = L.rEarth * (0.86 + b * 0.08);
    const rPeb = (0.042 - b * 0.010) * S;
    const pebGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rPeb, {
      wSeg: 6, hSeg: 5, amp: 0.14, freq: 2.4, scaleX: 1.2, scaleY: 0.62, scaleZ: 0.92, seed: 91 + b
    })));
    const pebMesh = makeMesh(`hearth_pebble_${b + 1}`, pebGeo, matStone);
    pebMesh.position.set(Math.sin(bAng) * bDist, L.earthH * 0.45 + rPeb * 0.35, Math.cos(bAng) * bDist);
    animGroup.add(pebMesh);
    pebGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('fire_core_fx', corePivot, [0, L.flameH * 0.45, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('top_stack', animGroup, [0, L.hasCookingTripod ? L.cauldronTopY : L.hearthTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, 0, L.rEarth + 0.25 * S], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });

  addAutoCollider(baseColliderNodes, {
    name: 'col_firepit_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });

  if (L.hasCookingTripod && tripodColliderNodes.length > 0) {
    addAutoCollider(tripodColliderNodes, {
      name: 'col_tripod_frame',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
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