// Asset: tribal_fire_ring | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'tribal_fire_ring',
  name: 'Tribal Fire Ring',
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
  sceneTags: ['camping', 'tribal', 'fire', 'campfire', 'hearth', 'ritual', 'outdoor', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    fire_core: 'Center of the fire pit for dynamic fire, smoke, or ember VFX emitters',
    cooking_slot: 'Above the central flames for hanging pots, spits, or ritual cauldrons',
    offering_slot: 'Front carved hearth stone surface for small offerings, bowls, or pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ochre_hearth',
      options: ['ochre_hearth', 'obsidian_volcanic', 'jade_jungle']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ringRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.58,
      max: 1.05,
      step: 0.05
    },
    hasRitualTotems: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ochre Tribal Hearth',
      values: { colorway: 'ochre_hearth', accentColor: '', ringRadius: 0.78, hasRitualTotems: true, hasCookingTripod: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Scout Camp Fire Ring',
      values: { colorway: 'ochre_hearth', accentColor: '', ringRadius: 0.58, hasRitualTotems: false, hasCookingTripod: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Chieftain Bonfire',
      values: { colorway: 'jade_jungle', accentColor: '', ringRadius: 1.05, hasRitualTotems: true, hasCookingTripod: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Obsidian Night Ritual',
      values: { colorway: 'obsidian_volcanic', accentColor: '#FF6B1A', ringRadius: 0.82, hasRitualTotems: true, hasCookingTripod: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Spirit Cauldron Pit',
      values: { colorway: 'obsidian_volcanic', accentColor: '#00E5FF', ringRadius: 0.72, hasRitualTotems: false, hasCookingTripod: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'tribal_totem_pillar',
    'carved_wooden_drum',
    'rawhide_camp_tent',
    'stone_ritual_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ochre_hearth', 'obsidian_volcanic', 'jade_jungle'], 'ochre_hearth');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ringRadius = clamp(options.ringRadius, 0.58, 1.05, 0.78);
  const hasRitualTotems = options.hasRitualTotems !== undefined ? Boolean(options.hasRitualTotems) : true;
  const hasCookingTripod = options.hasCookingTripod !== undefined ? Boolean(options.hasCookingTripod) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, ringRadius, hasRitualTotems, hasCookingTripod, nightMode, scale: scaleVal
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
    ochre_hearth: {
      stone: '#7E766C',
      stoneDark: '#5A534B',
      ash: '#3E3A36',
      wood: '#7C4F2C',
      charred: '#3A2C24',
      rope: '#B88952',
      bone: '#EFE3CA',
      iron: '#3A414A',
      brass: '#D4A24C',
      paint: '#C94B3B',
      flame: '#FF9E2C',
      ember: '#FF5A1F'
    },
    obsidian_volcanic: {
      stone: '#484D56',
      stoneDark: '#30343C',
      ash: '#292B30',
      wood: '#5E3D28',
      charred: '#26211E',
      rope: '#9B754B',
      bone: '#E6DCC8',
      iron: '#2F343D',
      brass: '#C99546',
      paint: '#E06C3A',
      flame: '#FF7A1A',
      ember: '#FF3D00'
    },
    jade_jungle: {
      stone: '#6D7A70',
      stoneDark: '#4D5A52',
      ash: '#383B36',
      wood: '#855834',
      charred: '#352B22',
      rope: '#C49A5C',
      bone: '#F2E7CF',
      iron: '#3B4546',
      brass: '#DEB04E',
      paint: '#3B8C5A',
      flame: '#FFB02E',
      ember: '#FF6A1A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ochre_hearth;
  const flameHex = resolveHex(accentColor, pal.flame);
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rRing = ringRadius * S;
  const rAsh = rRing * 0.92;
  const ashH = 0.095 * S;
  const rEmber = rRing * 0.56;
  const stoneCount = 10;
  const stoneW = (2 * Math.PI * rRing / stoneCount) * 0.78;
  const stoneH = 0.25 * S;
  const stoneD = 0.24 * S;
  const tripodH = Math.max(1.38 * S, rRing * 1.72);
  const rTripodBase = rRing + 0.14 * S;
  const rCauldron = clamp(rRing * 0.30, 0.18 * S, 0.30 * S, 0.23 * S);
  const cauldronBotY = 0.62 * S;
  const cauldronH = 0.26 * S;
  const totemH = 0.98 * S;
  const rTotemBase = rRing + 0.18 * S;

  const L = strictLayout({
    S,
    rRing,
    rAsh,
    ashH,
    rEmber,
    stoneCount,
    stoneW,
    stoneH,
    stoneD,
    tripodH,
    rTripodBase,
    rCauldron,
    cauldronBotY,
    cauldronH,
    totemH,
    rTotemBase,
    hasRitualTotems,
    hasCookingTripod
  });

  const matStone = makeMat('mat_fire_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matStoneDark = makeMat('mat_fire_stone_dark', 'stone_mineral', {
    color: pal.stoneDark,
    roughness: 0.90,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matAsh = makeMat('mat_hearth_ash', 'stone_mineral', {
    color: pal.ash,
    roughness: 0.92,
    metalness: 0.0,
    microTexture: true,
    microKind: 'stone'
  });
  const matWood = makeMat('mat_tribal_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'bark'
  });
  const matCharred = makeMat('mat_charred_log', 'wood_natural', {
    color: pal.charred,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'bark'
  });
  const matRope = makeMat('mat_rawhide_rope', 'cloth_accent', {
    color: pal.rope,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'leather'
  });
  const matBone = makeMat('mat_ritual_bone', 'organic_skin', {
    color: pal.bone,
    roughness: 0.44,
    metalness: 0.04,
    microTexture: true,
    microKind: 'horn_bone'
  });
  const matIron = makeMat('mat_cauldron_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_tribal_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matPaint = makeMat('mat_tribal_paint', 'cloth_accent', {
    color: pal.paint,
    roughness: 0.58,
    metalness: 0.03
  });
  const matEmber = makeMat('mat_ember_core', 'emissive_core', {
    color: emberHex,
    roughness: 0.20,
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
    roughness: 0.14,
    metalness: 0.02,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.75 : 0.65,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.65,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.75,
    nightUseAccent: true
  });
  const matBroth = makeMat('mat_cauldron_broth', 'emissive_core', {
    color: '#D97B29',
    roughness: 0.14,
    metalness: 0.06,
    emissive: '#B85A18',
    emissiveIntensity: nightMode ? 0.55 : 0.12,
    dayEmissive: '#B85A18',
    dayEmissiveIntensity: 0.12,
    nightEmissive: '#FF8C2A',
    nightEmissiveIntensity: 0.55
  });

  const matRuneDecal = makeCanvasDecal('mat_tribal_rune_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#EFE3CA';
    ctx2d.lineWidth = 10;
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.22, h * 0.78);
    ctx2d.lineTo(w * 0.50, h * 0.20);
    ctx2d.lineTo(w * 0.78, h * 0.78);
    ctx2d.stroke();
    ctx2d.strokeStyle = pal.paint;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.50, h * 0.56, w * 0.14, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.50, h * 0.56, w * 0.055, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 128,
    height: 128,
    roughness: 0.52,
    metalness: 0.04,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.06,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });

  const matMaskDecal = makeCanvasDecal('mat_totem_mask_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.paint;
    ctx2d.fillRect(w * 0.14, h * 0.12, w * 0.72, h * 0.14);
    ctx2d.fillStyle = '#EFE3CA';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.34, h * 0.44, w * 0.11, 0, Math.PI * 2);
    ctx2d.arc(w * 0.66, h * 0.44, w * 0.11, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#2A221C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.34, h * 0.44, w * 0.05, 0, Math.PI * 2);
    ctx2d.arc(w * 0.66, h * 0.44, w * 0.05, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#EFE3CA';
    ctx2d.lineWidth = 9;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.24, h * 0.72);
    ctx2d.lineTo(w * 0.37, h * 0.64);
    ctx2d.lineTo(w * 0.50, h * 0.76);
    ctx2d.lineTo(w * 0.63, h * 0.64);
    ctx2d.lineTo(w * 0.76, h * 0.72);
    ctx2d.stroke();
  }, {
    width: 128,
    height: 128,
    roughness: 0.55,
    metalness: 0.04,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.05,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ochre_hearth;
    const fHex = rHex(applied.accentColor, p.flame);
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_fire_stone) matByName.mat_fire_stone.color.set(p.stone);
    if (matByName.mat_fire_stone_dark) matByName.mat_fire_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_hearth_ash) matByName.mat_hearth_ash.color.set(p.ash);
    if (matByName.mat_tribal_wood) matByName.mat_tribal_wood.color.set(p.wood);
    if (matByName.mat_charred_log) matByName.mat_charred_log.color.set(p.charred);
    if (matByName.mat_rawhide_rope) matByName.mat_rawhide_rope.color.set(p.rope);
    if (matByName.mat_ritual_bone) matByName.mat_ritual_bone.color.set(p.bone);
    if (matByName.mat_cauldron_iron) matByName.mat_cauldron_iron.color.set(p.iron);
    if (matByName.mat_tribal_brass) matByName.mat_tribal_brass.color.set(p.brass);
    if (matByName.mat_tribal_paint) matByName.mat_tribal_paint.color.set(p.paint);
    if (matByName.mat_ember_core) {
      matByName.mat_ember_core.color.set(eHex);
      setDayEmissive(matByName.mat_ember_core, eHex, 0.42);
      setNightEmissive(matByName.mat_ember_core, eHex, 1.55);
    }
    if (matByName.mat_flame_core) {
      matByName.mat_flame_core.color.set(fHex);
      setDayEmissive(matByName.mat_flame_core, fHex, 0.65);
      setNightEmissive(matByName.mat_flame_core, fHex, 1.75);
    }
    if (matByName.mat_cauldron_broth) {
      setDayEmissive(matByName.mat_cauldron_broth, '#B85A18', 0.12);
      setNightEmissive(matByName.mat_cauldron_broth, '#FF8C2A', 0.55);
    }
    if (matByName.mat_tribal_rune_decal) {
      setDayEmissive(matByName.mat_tribal_rune_decal, eHex, 0.06);
      setNightEmissive(matByName.mat_tribal_rune_decal, fHex, 0.65);
    }
    if (matByName.mat_totem_mask_decal) {
      setDayEmissive(matByName.mat_totem_mask_decal, eHex, 0.05);
      setNightEmissive(matByName.mat_totem_mask_decal, fHex, 0.55);
    }
  });

  // 1. Primary: Scorched ash hearth bed & glowing ember mound
  const ashGeo = makeLatheProfile([
    [0, 0],
    [L.rAsh, 0],
    [L.rAsh * 0.96, L.ashH * 0.48],
    [L.rAsh * 0.72, L.ashH * 0.85],
    [L.rEmber * 0.95, L.ashH],
    [0, L.ashH * 0.92]
  ], lodSeg(18, 12));
  const ashMesh = markNamedPart(makeMesh('hearth_ash_bed', ashGeo, matAsh));
  animGroup.add(ashMesh);
  ashGeo.dispose();

  const emberMoundGeo = makeSmoothBlob(L.rEmber, {
    wSeg: lodSeg(12, 8),
    hSeg: lodSeg(8, 6),
    amp: 0.10,
    freq: 3.4,
    scaleX: 1.0,
    scaleY: 0.34,
    scaleZ: 1.0,
    seed: 19
  });
  const emberMound = markNamedPart(makeMesh('ember_core_mound', emberMoundGeo, matEmber, false));
  emberMound.position.set(0, L.ashH * 0.78, 0);
  animGroup.add(emberMound);
  emberMoundGeo.dispose();

  // 2. Primary: Ring of sculpted tribal hearth stones
  let frontHeroStone = null;
  let backHeroStone = null;
  const frontStoneIdx = 0;
  const backStoneIdx = Math.floor(L.stoneCount / 2);

  for (let i = 0; i < L.stoneCount; i++) {
    const ang = (i / L.stoneCount) * Math.PI * 2;
    const isHero = i === frontStoneIdx || i === backStoneIdx;
    const hVar = isHero ? 1.24 : (0.86 + rand() * 0.28);
    const wVar = isHero ? 1.12 : (0.88 + rand() * 0.22);
    const dVar = isHero ? 1.06 : (0.88 + rand() * 0.20);
    const sh = L.stoneH * hVar;
    const sw = L.stoneW * wVar;
    const sd = L.stoneD * dVar;

    const rawStone = makeRoundedBox(sw, sh, sd, 0.042 * S, {
      segments: 2,
      smoothness: 2.35,
      taper: isHero ? 0.86 : (0.84 + rand() * 0.14)
    });
    const stoneGeo = bakeConvexEdgeHighlight(makeFaceted(rawStone));
    const matUse = i % 2 === 0 ? matStone : matStoneDark;
    const stoneMesh = markNamedPart(makeMesh(`ring_stone_${i + 1}`, stoneGeo, matUse));
    const radialJitter = isHero ? 0 : (rand() - 0.5) * 0.025 * S;
    const rPos = L.rRing + radialJitter;
    const tiltX = isHero ? 0 : (rand() - 0.5) * 0.06;
    const tiltZ = isHero ? 0 : (rand() - 0.5) * 0.06;
    const liftY = Math.max(Math.abs(Math.sin(tiltX)) * sd * 0.5, Math.abs(Math.sin(tiltZ)) * sw * 0.5);
    stoneMesh.position.set(Math.sin(ang) * rPos, sh * 0.5 + liftY * 0.35, Math.cos(ang) * rPos);
    stoneMesh.rotation.set(tiltX, ang + (rand() - 0.5) * 0.12, tiltZ);
    animGroup.add(stoneMesh);
    stoneGeo.dispose();

    if (i === frontStoneIdx) frontHeroStone = stoneMesh;
    if (i === backStoneIdx) backHeroStone = stoneMesh;
  }

  if (frontHeroStone) {
    mountSurfaceDecal('front_stone_rune', frontHeroStone, matRuneDecal, [L.stoneW * 0.72, L.stoneH * 0.76], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }
  if (backHeroStone) {
    mountSurfaceDecal('back_stone_rune', backHeroStone, matRuneDecal, [L.stoneW * 0.68, L.stoneH * 0.72], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  // 3. Secondary: Crisscrossed charred firewood logs & glowing coals
  const logCount = 6;
  for (let i = 0; i < logCount; i++) {
    const ang = (i / logCount) * Math.PI * 2 + 0.25;
    const rOuter = L.rRing * 0.74;
    const rInner = 0.065 * S;
    const baseY = L.ashH * 0.78 + (i % 2) * 0.028 * S;
    const tipY = L.ashH + 0.26 * S + (i % 3) * 0.035 * S;
    const pts = [
      [Math.sin(ang) * rOuter, baseY, Math.cos(ang) * rOuter],
      [Math.sin(ang + 0.08) * (rOuter * 0.52), (baseY + tipY) * 0.52, Math.cos(ang + 0.08) * (rOuter * 0.52)],
      [Math.sin(ang + 0.14) * rInner, tipY, Math.cos(ang + 0.14) * rInner]
    ];
    const logGeo = makeTaperedTube(pts, [0.056 * S, 0.048 * S, 0.036 * S], lodSeg(8, 6), lodSeg(8, 6), { capEnds: true });
    const logMesh = markNamedPart(makeMesh(`fire_log_${i + 1}`, logGeo, i % 2 === 0 ? matCharred : matWood));
    animGroup.add(logMesh);
    logGeo.dispose();
  }

  const coalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + 0.52;
    const rCoal = L.rEmber * (0.42 + (i % 2) * 0.30);
    const coal = makeMesh(`ember_coal_${i + 1}`, coalGeo, matEmber, false);
    coal.position.set(Math.sin(ang) * rCoal, L.ashH * 1.04, Math.cos(ang) * rCoal);
    coal.rotation.set(i * 0.7, i * 1.1, i * 0.4);
    coal.scale.set(1.15, 0.65, 0.92);
    animGroup.add(coal);
  }
  coalGeo.dispose();

  // 4. Secondary: Sculpted stylized flames
  const flameCoreGeo = makeLatheProfile([
    [0, 0],
    [0.12 * S, 0.03 * S],
    [0.145 * S, 0.12 * S],
    [0.095 * S, 0.25 * S],
    [0.038 * S, 0.37 * S],
    [0, 0.44 * S]
  ], lodSeg(12, 8));
  const flameCore = markNamedPart(makeMesh('flame_core', flameCoreGeo, matFlame, false));
  flameCore.position.set(0, L.ashH * 0.92, 0);
  animGroup.add(flameCore);
  flameCoreGeo.dispose();

  const tongueSpecs = [
    { ang: 0.3, r: 0.095 * S, h: 0.36 * S, lean: 0.06 * S },
    { ang: 2.35, r: 0.105 * S, h: 0.32 * S, lean: 0.055 * S },
    { ang: 4.35, r: 0.090 * S, h: 0.34 * S, lean: 0.065 * S }
  ];
  for (let i = 0; i < tongueSpecs.length; i++) {
    const t = tongueSpecs[i];
    const bx = Math.sin(t.ang) * t.r;
    const bz = Math.cos(t.ang) * t.r;
    const pts = [
      [bx, L.ashH * 0.96, bz],
      [bx * 0.72 + Math.cos(t.ang) * t.lean, L.ashH + t.h * 0.48, bz * 0.72 - Math.sin(t.ang) * t.lean],
      [bx * 0.28, L.ashH + t.h, bz * 0.28]
    ];
    const tongueGeo = makeTaperedTube(pts, [0.052 * S, 0.036 * S, 0.008 * S], lodSeg(8, 6), lodSeg(7, 6), { capEnds: true });
    const tongue = makeMesh(`flame_lick_${i + 1}`, tongueGeo, i === 1 ? matEmber : matFlame, false);
    animGroup.add(tongue);
    tongueGeo.dispose();
  }

  // 5. Tertiary: Ground scatter pebbles around perimeter
  const pebbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.068 * S, {
    wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.6, scaleX: 1.25, scaleY: 0.58, scaleZ: 0.92, seed: 31
  })));
  const pebbleAngles = [0.68, 2.55, 4.72];
  for (let i = 0; i < pebbleAngles.length; i++) {
    const ang = pebbleAngles[i];
    const rPeb = L.rRing + L.stoneD * 0.68 + 0.05 * S;
    const peb = makeMesh(`scatter_pebble_${i + 1}`, pebbleGeo, i % 2 === 0 ? matStoneDark : matStone);
    peb.position.set(Math.sin(ang) * rPeb, 0.034 * S, Math.cos(ang) * rPeb);
    peb.rotation.set(0, ang + i * 0.8, 0);
    animGroup.add(peb);
  }
  pebbleGeo.dispose();

  // 6. Optional Structure A: Carved tribal ritual totem stakes (asymmetric 3-point perimeter)
  if (L.hasRitualTotems) {
    const totemAngles = [Math.PI * 0.76, -Math.PI * 0.74, Math.PI * 0.28];
    const totemHeights = [L.totemH, L.totemH * 0.88, L.totemH * 0.76];
    const collarGeo = makeLatheProfile([
      [0, -0.032 * S],
      [0.068 * S, -0.032 * S],
      [0.074 * S, 0],
      [0.068 * S, 0.032 * S],
      [0, 0.032 * S]
    ], lodSeg(10, 8));
    const brassBandGeo = makeLatheProfile([
      [0, -0.018 * S],
      [0.064 * S, -0.018 * S],
      [0.064 * S, 0.018 * S],
      [0, 0.018 * S]
    ], lodSeg(10, 8));

    for (let i = 0; i < totemAngles.length; i++) {
      const ang = totemAngles[i];
      const th = totemHeights[i];
      const tx = Math.sin(ang) * L.rTotemBase;
      const tz = Math.cos(ang) * L.rTotemBase;
      const leanX = Math.sin(ang) * 0.045 * S;
      const leanZ = Math.cos(ang) * 0.045 * S;

      const stakeGeo = makeTaperedTube([
        [tx, 0, tz],
        [tx + leanX * 0.45, th * 0.52, tz + leanZ * 0.45],
        [tx + leanX, th, tz + leanZ]
      ], [0.062 * S, 0.054 * S, 0.044 * S], lodSeg(8, 6), lodSeg(8, 6), { capEnds: true });
      const stake = markNamedPart(makeMesh(`ritual_totem_stake_${i + 1}`, stakeGeo, matWood));
      animGroup.add(stake);
      stakeGeo.dispose();

      const maskY = th * 0.70;
      const mx = tx + leanX * 0.70;
      const mz = tz + leanZ * 0.70;
      const maskGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.22 * S, 0.11 * S, 0.022 * S, {
        segments: 2,
        smoothness: 2.4,
        taper: 0.88
      }));
      const maskMesh = markNamedPart(makeMesh(`ritual_totem_mask_${i + 1}`, maskGeo, matWood));
      maskMesh.position.set(mx, maskY, mz);
      maskMesh.rotation.set(0, ang + Math.PI, 0);
      animGroup.add(maskMesh);
      maskGeo.dispose();

      mountSurfaceDecal(`totem_mask_face_${i + 1}`, maskMesh, matMaskDecal, [0.125 * S, 0.165 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto',
        parent: animGroup
      });

      const collar = makeMesh(`totem_lashing_${i + 1}`, collarGeo, matRope);
      collar.position.set(tx + leanX * 0.48, th * 0.48, tz + leanZ * 0.48);
      animGroup.add(collar);

      const bBand = makeMesh(`totem_brass_band_${i + 1}`, brassBandGeo, matBrass);
      bBand.position.set(tx + leanX * 0.24, th * 0.24, tz + leanZ * 0.24);
      animGroup.add(bBand);

      for (const side of [-1, 1]) {
        const hornPts = [
          [0, 0, 0],
          [side * 0.075 * S, 0.045 * S, 0.015 * S],
          [side * 0.125 * S, 0.125 * S, 0.030 * S]
        ];
        const hornGeo = makeTaperedTube(hornPts, [0.024 * S, 0.016 * S, 0.005 * S], lodSeg(6, 5), lodSeg(6, 5), { capEnds: true });
        const horn = makeMesh(`totem_horn_${i + 1}_${side > 0 ? 'l' : 'r'}`, hornGeo, matBone);
        horn.position.set(mx, maskY + 0.075 * S, mz);
        horn.rotation.set(0, ang + Math.PI, 0);
        animGroup.add(horn);
        hornGeo.dispose();
      }

      const capGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.054 * S, 0)));
      const cap = makeMesh(`totem_finial_${i + 1}`, capGeo, i === 0 ? matPaint : matBone);
      cap.position.set(tx + leanX, th + 0.025 * S, tz + leanZ);
      animGroup.add(cap);
      capGeo.dispose();
    }
    collarGeo.dispose();
    brassBandGeo.dispose();
  }

  // 7. Optional Structure B: Lashed timber cooking tripod & suspended cast-iron cauldron
  let tripodNodes = [];
  if (L.hasCookingTripod) {
    const apexPos = [0, L.tripodH, 0];
    const poleAngles = [Math.PI * 0.18, Math.PI * 0.85, -Math.PI * 0.48];
    for (let i = 0; i < 3; i++) {
      const ang = poleAngles[i];
      const basePt = [Math.sin(ang) * L.rTripodBase, 0, Math.cos(ang) * L.rTripodBase];
      const overPt = [
        -Math.sin(ang) * 0.12 * S,
        L.tripodH + 0.18 * S,
        -Math.cos(ang) * 0.12 * S
      ];
      const poleGeo = makeTaperedTube([basePt, apexPos, overPt], [0.044 * S, 0.036 * S, 0.028 * S], lodSeg(8, 6), lodSeg(8, 6), { capEnds: true });
      const pole = markNamedPart(makeMesh(`tripod_pole_${i + 1}`, poleGeo, matWood));
      animGroup.add(pole);
      tripodNodes.push(pole);
      poleGeo.dispose();
    }

    const apexWrapGeo = makeSmoothBlob(0.088 * S, {
      wSeg: 10, hSeg: 8, amp: 0.08, freq: 3.0, scaleX: 1.05, scaleY: 0.85, scaleZ: 1.05, seed: 41
    });
    const apexWrap = markNamedPart(makeMesh('tripod_apex_lashing', apexWrapGeo, matRope));
    apexWrap.position.set(0, L.tripodH - 0.015 * S, 0);
    animGroup.add(apexWrap);
    tripodNodes.push(apexWrap);
    apexWrapGeo.dispose();

    const bailTopY = L.cauldronBotY + L.cauldronH + 0.15 * S;
    const chainRod = markNamedPart(makeStrutBetween(
      'cauldron_hang_chain',
      [0, L.tripodH - 0.04 * S, 0],
      [0, bailTopY, 0],
      [0.016 * S, 0.016 * S],
      matIron,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    ));
    tripodNodes.push(chainRod);

    const hookRing = makeMesh('cauldron_chain_ring', new THREE.TorusGeometry(0.036 * S, 0.010 * S, 8, 12), matBrass);
    hookRing.position.set(0, bailTopY + 0.01 * S, 0);
    animGroup.add(hookRing);

    const caulGeo = makeLatheProfile([
      [0, 0],
      [L.rCauldron * 0.72, 0.018 * S],
      [L.rCauldron * 1.04, L.cauldronH * 0.44],
      [L.rCauldron * 0.96, L.cauldronH * 0.80],
      [L.rCauldron * 1.08, L.cauldronH * 0.94],
      [L.rCauldron * 1.02, L.cauldronH],
      [L.rCauldron * 0.86, L.cauldronH],
      [L.rCauldron * 0.82, L.cauldronH * 0.72],
      [0, L.cauldronH * 0.68]
    ], lodSeg(16, 12));
    const cauldron = markNamedPart(makeMesh('tribal_cauldron', caulGeo, matIron));
    cauldron.position.set(0, L.cauldronBotY, 0);
    animGroup.add(cauldron);
    tripodNodes.push(cauldron);
    caulGeo.dispose();

    const brothGeo = makeLatheProfile([
      [0, 0],
      [L.rCauldron * 0.81, 0],
      [L.rCauldron * 0.81, 0.014 * S],
      [0, 0.016 * S]
    ], lodSeg(14, 10));
    const broth = makeMesh('cauldron_broth_surface', brothGeo, matBroth, false);
    broth.position.set(0, L.cauldronBotY + L.cauldronH * 0.78, 0);
    animGroup.add(broth);
    brothGeo.dispose();

    const bailPts = [
      [-L.rCauldron * 0.98, L.cauldronBotY + L.cauldronH * 0.86, 0],
      [-L.rCauldron * 0.72, bailTopY - 0.03 * S, 0],
      [0, bailTopY, 0],
      [L.rCauldron * 0.72, bailTopY - 0.03 * S, 0],
      [L.rCauldron * 0.98, L.cauldronBotY + L.cauldronH * 0.86, 0]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.015 * S, lodSeg(12, 8), lodSeg(7, 6), { capEnds: true });
    const bail = makeMesh('cauldron_bail_handle', bailGeo, matIron);
    animGroup.add(bail);
    bailGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2;
      const riv = makeMesh(`cauldron_rivet_${i + 1}`, rivetGeo, matBrass);
      riv.position.set(
        Math.sin(ang) * L.rCauldron * 1.02,
        L.cauldronBotY + L.cauldronH * 0.56,
        Math.cos(ang) * L.rCauldron * 1.02
      );
      animGroup.add(riv);
    }
    rivetGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('fire_core', animGroup, [0, L.ashH + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('cooking_slot', animGroup, [0, L.cauldronBotY + L.cauldronH * 0.85, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('offering_slot', animGroup, [0, L.stoneH * 1.24, L.rRing], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_fire_ring_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (L.hasCookingTripod && tripodNodes.length > 0) {
    addAutoCollider(tripodNodes, {
      name: 'col_cooking_tripod',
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