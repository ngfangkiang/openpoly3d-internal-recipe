// Asset: dungeon_torch_sconce | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Wall-mounted forged dungeon torch sconce with optional caged brazier and hanging chain.
// Pivot: wall-back (+Z forward), zeroed core_pivot for flame VFX pulsing.

export const meta = {
  id: 'dungeon_torch_sconce',
  name: 'Dungeon Torch Sconce',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'light_source', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['dungeon', 'torch', 'sconce', 'lamp', 'wall', 'medieval', 'fantasy', 'fire'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall contact anchor centered on the iron backplate',
    vfx_emitter: 'Flame tip emitter anchor for fire, embers, or rising smoke particles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'gilded_keep', 'crypt_bronze']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    torchLength: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.82,
      step: 0.02
    },
    hasCagedBrazier: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHangingChain: {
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
      label: 'Forged Dungeon Sconce',
      values: { colorway: 'forged_iron', accentColor: '', torchLength: 0.62, hasCagedBrazier: true, hasHangingChain: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Corridor Torch',
      values: { colorway: 'forged_iron', accentColor: '', torchLength: 0.48, hasCagedBrazier: false, hasHangingChain: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Keep Brazier Sconce',
      values: { colorway: 'gilded_keep', accentColor: '', torchLength: 0.80, hasCagedBrazier: true, hasHangingChain: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Arcane Crypt Flame',
      values: { colorway: 'crypt_bronze', accentColor: '#00E5FF', torchLength: 0.66, hasCagedBrazier: true, hasHangingChain: false, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Chained Open Torch',
      values: { colorway: 'gilded_keep', accentColor: '#FF5A36', torchLength: 0.56, hasCagedBrazier: false, hasHangingChain: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'iron_dungeon_brazier',
    'stylized_treasure_chest',
    'stone_dungeon_pillar',
    'hanging_prison_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'gilded_keep', 'crypt_bronze'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const torchLength = clamp(options.torchLength, 0.48, 0.82, 0.62);
  const hasCagedBrazier = options.hasCagedBrazier !== undefined ? Boolean(options.hasCagedBrazier) : true;
  const hasHangingChain = options.hasHangingChain !== undefined ? Boolean(options.hasHangingChain) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, torchLength, hasCagedBrazier, hasHangingChain, nightMode, scale: scaleVal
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
    forged_iron:  { iron: '#3A414A', trim: '#C89B4B', wood: '#7C5130', leather: '#523420', charcoal: '#272A30', flameCore: '#FFE08A', flameOuter: '#FF8C24' },
    gilded_keep:  { iron: '#343A46', trim: '#E5B84F', wood: '#8F5B34', leather: '#5E2B24', charcoal: '#282B31', flameCore: '#FFF0A8', flameOuter: '#FF9E2C' },
    crypt_bronze: { iron: '#434942', trim: '#9E8558', wood: '#5A4331', leather: '#3B2F28', charcoal: '#23272B', flameCore: '#B8F7FF', flameOuter: '#00D2E8' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const flameOuterHex = resolveHex(accentColor, pal.flameOuter);
  const flameCoreHex = accentColor ? '#FFF6D8' : pal.flameCore;

  const S = scaleVal;
  const plateW = 0.21 * S;
  const plateH = 0.38 * S;
  const padD = 0.020 * S;
  const plateD = 0.026 * S;
  const armReach = 0.195 * S;
  const torchLen = torchLength * S;
  const torchTilt = 0.44;
  const upperArmY = 0.055 * S;
  const lowerArmY = -0.085 * S;
  const rShaftBot = 0.022 * S;
  const rShaftMid = 0.027 * S;
  const rShaftTop = 0.036 * S;
  const rCupTop = 0.078 * S;
  const cupH = 0.115 * S;
  const brazierH = 0.145 * S;
  const rBrazierMid = 0.104 * S;
  const rBrazierTop = 0.086 * S;
  const rFlame = 0.054 * S;
  const flameH = 0.195 * S;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, plateW, plateH, padD, plateD, armReach, torchLen, torchTilt,
    upperArmY, lowerArmY, rShaftBot, rShaftMid, rShaftTop, rCupTop,
    cupH, brazierH, rBrazierMid, rBrazierTop, rFlame, flameH, smoothness,
    hasCagedBrazier, hasHangingChain
  });

  const matIron = makeMat('mat_sconce_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microKind: 'metal', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_sconce_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microKind: 'metal', weathering: 'subtle'
  });
  const matWood = makeMat('mat_sconce_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02,
    microKind: 'wood', weathering: 'subtle'
  });
  const matLeather = makeMat('mat_sconce_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.72, metalness: 0.02,
    microKind: 'leather'
  });
  const matCharcoal = makeMat('mat_sconce_charcoal', 'stone_mineral', {
    color: pal.charcoal, roughness: 0.90, metalness: 0.02,
    microKind: 'stone'
  });
  const matFlameCore = makeMat('mat_flame_core', 'emissive_core', {
    color: flameCoreHex, roughness: 0.16, metalness: 0.04,
    emissive: flameCoreHex, emissiveIntensity: nightMode ? 1.85 : 0.65,
    dayEmissive: flameCoreHex, dayEmissiveIntensity: 0.65,
    nightEmissive: flameCoreHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matFlameOuter = makeMat('mat_flame_outer', 'emissive_core', {
    color: flameOuterHex, roughness: 0.22, metalness: 0.02,
    emissive: flameOuterHex, emissiveIntensity: nightMode ? 1.35 : 0.45,
    dayEmissive: flameOuterHex, dayEmissiveIntensity: 0.45,
    nightEmissive: flameOuterHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const fOuter = rHex(applied.accentColor, p.flameOuter);
    const fCore = applied.accentColor ? '#FFF6D8' : p.flameCore;
    if (matByName.mat_sconce_iron) matByName.mat_sconce_iron.color.set(p.iron);
    if (matByName.mat_sconce_trim) matByName.mat_sconce_trim.color.set(p.trim);
    if (matByName.mat_sconce_wood) matByName.mat_sconce_wood.color.set(p.wood);
    if (matByName.mat_sconce_leather) matByName.mat_sconce_leather.color.set(p.leather);
    if (matByName.mat_sconce_charcoal) matByName.mat_sconce_charcoal.color.set(p.charcoal);
    if (matByName.mat_flame_core) {
      matByName.mat_flame_core.color.set(fCore);
      setDayEmissive(matByName.mat_flame_core, fCore, 0.65);
      setNightEmissive(matByName.mat_flame_core, fCore, 1.85);
    }
    if (matByName.mat_flame_outer) {
      matByName.mat_flame_outer.color.set(fOuter);
      setDayEmissive(matByName.mat_flame_outer, fOuter, 0.45);
      setNightEmissive(matByName.mat_flame_outer, fOuter, 1.35);
    }
  });

  // --- 1. Primary Wall Shield Backplate & Mounting Hardware ---
  const wallPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plateW * 0.86, L.plateH * 0.84, L.padD, 0.006 * S, { segments: 2, smoothness: L.smoothness }
  ));
  const wallPad = makeMesh('sconce_wall_mount_pad', wallPadGeo, matCharcoal);
  wallPad.position.set(0, 0, L.padD * 0.5);
  animGroup.add(wallPad);
  wallPadGeo.dispose();

  const hw = L.plateW * 0.5;
  const hh = L.plateH * 0.5;
  const shieldPts = [
    [0, hh],
    [hw * 0.68, hh * 0.84],
    [hw, hh * 0.52],
    [hw * 0.88, -hh * 0.34],
    [hw * 0.52, -hh * 0.78],
    [0, -hh],
    [-hw * 0.52, -hh * 0.78],
    [-hw * 0.88, -hh * 0.34],
    [-hw, hh * 0.52],
    [-hw * 0.68, hh * 0.84]
  ];
  const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, L.plateD, 0.007 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const backplate = markNamedPart(makeMesh('sconce_backplate', shieldGeo, matIron));
  backplate.position.set(0, 0, L.padD - 0.006 * S + L.plateD * 0.5);
  animGroup.add(backplate);
  shieldGeo.dispose();

  const innerPts = shieldPts.map(([x, y]) => [x * 0.70, y * 0.74]);
  const innerEscGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(innerPts, 0.014 * S, 0.004 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const backplateCrest = markNamedPart(makeMesh('sconce_backplate_crest', innerEscGeo, matTrim));
  backplateCrest.position.set(0, 0.008 * S, L.padD + L.plateD - 0.004 * S + 0.007 * S);
  animGroup.add(backplateCrest);
  innerEscGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_sconce_crest_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B2F36';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.08);
    ctx2d.lineTo(w * 0.84, h * 0.28);
    ctx2d.lineTo(w * 0.76, h * 0.74);
    ctx2d.lineTo(w * 0.5, h * 0.92);
    ctx2d.lineTo(w * 0.24, h * 0.74);
    ctx2d.lineTo(w * 0.16, h * 0.28);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.22);
    ctx2d.quadraticCurveTo(w * 0.68, h * 0.48, w * 0.5, h * 0.74);
    ctx2d.quadraticCurveTo(w * 0.32, h * 0.48, w * 0.5, h * 0.22);
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.38, metalness: 0.25 });
  mountSurfaceDecal('sconce_crest_decal', backplateCrest, matCrestDecal, [0.095 * S, 0.135 * S], {
    face: '+z',
    offsetUV: [0, 0.025 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const boltGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  const washerGeo = makeLatheProfile([
    [0, -0.004 * S], [0.017 * S, -0.004 * S], [0.016 * S, 0.004 * S], [0, 0.004 * S]
  ], 10);
  const boltFrontZ = L.padD + L.plateD - 0.006 * S;
  for (const [bName, bx, by] of [
    ['tl', -hw * 0.62, hh * 0.56],
    ['tr', hw * 0.62, hh * 0.56],
    ['bl', -hw * 0.50, -hh * 0.54],
    ['br', hw * 0.50, -hh * 0.54]
  ]) {
    const washer = makeMesh(`sconce_washer_${bName}`, washerGeo, matIron);
    washer.rotation.x = Math.PI * 0.5;
    washer.position.set(bx, by, boltFrontZ + 0.002 * S);
    animGroup.add(washer);

    const bolt = makeMesh(`sconce_bolt_${bName}`, boltGeo, matTrim);
    bolt.position.set(bx, by, boltFrontZ + 0.007 * S);
    animGroup.add(bolt);
  }
  boltGeo.dispose();
  washerGeo.dispose();

  // --- 2. Forged Bracket Arms, Scroll Brace & Grip Collars ---
  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.056 * S, 0.032 * S, 0.008 * S, { segments: 2, smoothness: L.smoothness }));
  const upperBoss = makeMesh('sconce_upper_boss', bossGeo, matIron);
  upperBoss.position.set(0, L.upperArmY, boltFrontZ + 0.010 * S);
  animGroup.add(upperBoss);

  const lowerBoss = makeMesh('sconce_lower_boss', bossGeo, matIron);
  lowerBoss.position.set(0, L.lowerArmY, boltFrontZ + 0.010 * S);
  animGroup.add(lowerBoss);
  bossGeo.dispose();

  const lowerCollarZ = boltFrontZ + L.armReach * 0.56;
  const upperCollarZ = lowerCollarZ + (L.upperArmY - L.lowerArmY) * Math.tan(L.torchTilt);

  const upperArmGeo = makeTaperedTube([
    [0, L.upperArmY, boltFrontZ - 0.004 * S],
    [0, L.upperArmY + 0.008 * S, boltFrontZ + (upperCollarZ - boltFrontZ) * 0.5],
    [0, L.upperArmY, upperCollarZ - L.rShaftTop * 0.7]
  ], [0.015 * S, 0.013 * S, 0.014 * S], 12, 8, { profile: 'rect', aspect: 1.35, normalHint: [0, 1, 0] });
  const upperArm = markNamedPart(makeMesh('sconce_arm_upper', upperArmGeo, matIron));
  animGroup.add(upperArm);
  upperArmGeo.dispose();

  const lowerArmGeo = makeTaperedTube([
    [0, L.lowerArmY, boltFrontZ - 0.004 * S],
    [0, L.lowerArmY - 0.005 * S, boltFrontZ + (lowerCollarZ - boltFrontZ) * 0.52],
    [0, L.lowerArmY, lowerCollarZ - L.rShaftMid * 0.65]
  ], [0.014 * S, 0.012 * S, 0.013 * S], 10, 8, { profile: 'rect', aspect: 1.3, normalHint: [0, 1, 0] });
  const lowerArm = markNamedPart(makeMesh('sconce_arm_lower', lowerArmGeo, matIron));
  animGroup.add(lowerArm);
  lowerArmGeo.dispose();

  const scrollPts = [
    [0, L.lowerArmY - 0.012 * S, boltFrontZ + 0.006 * S],
    [0, L.lowerArmY - 0.028 * S, boltFrontZ + 0.055 * S],
    [0, (L.lowerArmY + L.upperArmY) * 0.5 - 0.015 * S, boltFrontZ + 0.095 * S],
    [0, L.upperArmY - 0.022 * S, upperCollarZ - 0.055 * S],
    [0, L.upperArmY - 0.004 * S, upperCollarZ - 0.028 * S]
  ];
  const scrollGeo = makeTaperedTube(scrollPts, [0.010 * S, 0.009 * S, 0.0085 * S, 0.009 * S, 0.010 * S], 18, 8, {
    profile: 'rect', aspect: 1.4, normalHint: [1, 0, 0]
  });
  const scrollBrace = markNamedPart(makeMesh('sconce_arm_scroll', scrollGeo, matTrim));
  animGroup.add(scrollBrace);
  scrollGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, -0.020 * S],
    [L.rShaftTop * 1.48, -0.020 * S],
    [L.rShaftTop * 1.56, -0.012 * S],
    [L.rShaftTop * 1.56, 0.012 * S],
    [L.rShaftTop * 1.48, 0.020 * S],
    [0, 0.020 * S]
  ], 18);
  const upperCollar = markNamedPart(makeMesh('sconce_upper_collar', collarGeo, matIron));
  upperCollar.position.set(0, L.upperArmY, upperCollarZ);
  upperCollar.rotation.x = L.torchTilt;
  animGroup.add(upperCollar);

  const lowerCollarGeo = makeLatheProfile([
    [0, -0.016 * S],
    [L.rShaftMid * 1.45, -0.016 * S],
    [L.rShaftMid * 1.54, -0.009 * S],
    [L.rShaftMid * 1.54, 0.009 * S],
    [L.rShaftMid * 1.45, 0.016 * S],
    [0, 0.016 * S]
  ], 16);
  const lowerCollar = markNamedPart(makeMesh('sconce_lower_collar', lowerCollarGeo, matIron));
  lowerCollar.position.set(0, L.lowerArmY, lowerCollarZ);
  lowerCollar.rotation.x = L.torchTilt;
  animGroup.add(lowerCollar);
  collarGeo.dispose();
  lowerCollarGeo.dispose();

  // --- 3. Tilted Torch Shaft, Leather Grip, Iron Cup & Pitch Bed ---
  const torchGroup = makeGroup('torch_assembly');
  const torchOffset = makeOffsetGroup(torchGroup, 'torch_tilt_offset', {
    rot: [L.torchTilt, 0, 0],
    pos: [0, L.lowerArmY, lowerCollarZ]
  });
  animGroup.add(torchGroup);

  const shaftBotY = -L.torchLen * 0.24;
  const shaftTopY = L.torchLen * 0.76;
  const shaftProfile = [
    [0, shaftBotY],
    [L.rShaftBot * 0.92, shaftBotY],
    [L.rShaftBot * 1.05, shaftBotY + L.torchLen * 0.08],
    [L.rShaftMid * 0.96, shaftBotY + L.torchLen * 0.34],
    [L.rShaftMid * 1.08, shaftBotY + L.torchLen * 0.62],
    [L.rShaftTop * 1.02, shaftTopY - 0.02 * S],
    [L.rShaftTop * 1.12, shaftTopY],
    [0, shaftTopY]
  ];
  const shaftGeo = makeLatheProfile(shaftProfile, 16);
  const torchShaft = markNamedPart(makeMesh('torch_shaft', shaftGeo, matWood));
  torchOffset.add(torchShaft);
  shaftGeo.dispose();

  const pommelGeo = makeLatheProfile([
    [0, shaftBotY - 0.052 * S],
    [0.010 * S, shaftBotY - 0.036 * S],
    [L.rShaftBot * 1.24, shaftBotY - 0.012 * S],
    [L.rShaftBot * 1.18, shaftBotY + 0.016 * S],
    [0, shaftBotY + 0.016 * S]
  ], 14);
  const torchPommel = markNamedPart(makeMesh('torch_pommel_cap', pommelGeo, matTrim));
  torchOffset.add(torchPommel);
  pommelGeo.dispose();

  const wrapY0 = shaftBotY + L.torchLen * 0.14;
  const wrapY1 = shaftBotY + L.torchLen * 0.44;
  const wrapGeo = wrapRibbonOnSurface(
    (y, t) => L.rShaftBot + (L.rShaftMid - L.rShaftBot) * t + 0.002 * S,
    wrapY0, wrapY1,
    { turns: 3.5, samples: 40, thickness: 0.006 * S, width: 0.022 * S, embed: 0.002 * S, profile: 'strap' }
  );
  const leatherWrap = markNamedPart(makeMesh('torch_leather_wrap', wrapGeo, matLeather));
  torchOffset.add(leatherWrap);
  wrapGeo.dispose();

  const cupBaseY = shaftTopY - 0.028 * S;
  const cupTopY = cupBaseY + L.cupH;
  const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, cupBaseY],
    [L.rShaftTop * 1.16, cupBaseY],
    [L.rShaftTop * 1.28, cupBaseY + L.cupH * 0.18],
    [L.rCupTop * 0.80, cupBaseY + L.cupH * 0.56],
    [L.rCupTop * 1.04, cupBaseY + L.cupH * 0.86],
    [L.rCupTop * 1.08, cupTopY],
    [L.rCupTop * 0.84, cupTopY],
    [L.rCupTop * 0.72, cupTopY - 0.028 * S],
    [0, cupTopY - 0.028 * S]
  ], 20));
  const brazierCup = markNamedPart(makeMesh('torch_brazier_cup', cupGeo, matIron));
  torchOffset.add(brazierCup);
  cupGeo.dispose();

  const cupStudGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const stud = makeMesh(`torch_cup_stud_${i + 1}`, cupStudGeo, matTrim);
    stud.position.set(
      Math.cos(ang) * L.rCupTop * 1.02,
      cupBaseY + L.cupH * 0.82,
      Math.sin(ang) * L.rCupTop * 1.02
    );
    torchOffset.add(stud);
  }
  cupStudGeo.dispose();

  const pitchGeo = makeSmoothBlob(L.rCupTop * 0.74, {
    wSeg: 14, hSeg: 10, amp: 0.14, freq: 3.4, scaleX: 1.0, scaleY: 0.62, scaleZ: 1.0, seed: 19
  });
  const pitchBed = markNamedPart(makeMesh('torch_pitch_bed', pitchGeo, matCharcoal));
  pitchBed.position.set(0, cupTopY - 0.004 * S, 0);
  torchOffset.add(pitchBed);
  pitchGeo.dispose();

  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)));
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + 0.45;
    const emb = makeMesh(`torch_ember_${i + 1}`, emberGeo, matFlameOuter, false);
    emb.position.set(
      Math.cos(ang) * L.rCupTop * 0.42,
      cupTopY + 0.018 * S + (i % 2) * 0.006 * S,
      Math.sin(ang) * L.rCupTop * 0.42
    );
    emb.rotation.set(rand() * 0.6, ang, rand() * 0.6);
    torchOffset.add(emb);
  }
  emberGeo.dispose();

  // --- 4. Structure Knob 1: Optional Caged Brazier vs Scalloped Drip Collar ---
  if (L.hasCagedBrazier) {
    const cageTopY = cupTopY + L.brazierH;
    const cageMidY = cupTopY + L.brazierH * 0.52;

    const topRingGeo = new THREE.TorusGeometry(L.rBrazierTop, 0.009 * S, 8, 22);
    const topRing = markNamedPart(makeMesh('brazier_top_ring', topRingGeo, matIron));
    topRing.rotation.x = Math.PI * 0.5;
    topRing.position.set(0, cageTopY, 0);
    torchOffset.add(topRing);
    topRingGeo.dispose();

    const midRingGeo = new THREE.TorusGeometry(L.rBrazierMid * 0.98, 0.0075 * S, 8, 22);
    const midRing = makeMesh('brazier_mid_ring', midRingGeo, matTrim);
    midRing.rotation.x = Math.PI * 0.5;
    midRing.position.set(0, cageMidY, 0);
    torchOffset.add(midRing);
    midRingGeo.dispose();

    const finialGeo = makeLatheProfile([
      [0, 0],
      [0.011 * S, 0.004 * S],
      [0.007 * S, 0.018 * S],
      [0, 0.036 * S]
    ], 8);
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2;
      const c = Math.cos(ang);
      const s = Math.sin(ang);
      const ribPts = [
        [c * L.rCupTop * 0.92, cupTopY - 0.018 * S, s * L.rCupTop * 0.92],
        [c * L.rBrazierMid * 1.02, cupTopY + L.brazierH * 0.36, s * L.rBrazierMid * 1.02],
        [c * L.rBrazierMid * 0.99, cageMidY + 0.018 * S, s * L.rBrazierMid * 0.99],
        [c * L.rBrazierTop, cageTopY + 0.004 * S, s * L.rBrazierTop]
      ];
      const ribGeo = makeTaperedTube(ribPts, [0.008 * S, 0.0075 * S, 0.007 * S, 0.0075 * S], 12, 6, {
        profile: 'rect', aspect: 1.35, normalHint: [c, 0, s]
      });
      const rib = makeMesh(`brazier_cage_rib_${i + 1}`, ribGeo, matIron);
      torchOffset.add(rib);
      ribGeo.dispose();

      const finial = makeMesh(`brazier_finial_${i + 1}`, finialGeo, matTrim);
      finial.position.set(c * L.rBrazierTop, cageTopY + 0.002 * S, s * L.rBrazierTop);
      torchOffset.add(finial);
    }
    finialGeo.dispose();
  } else {
    const dripGeo = makeLatheProfile([
      [0, cupBaseY + L.cupH * 0.68],
      [L.rCupTop * 1.24, cupBaseY + L.cupH * 0.74],
      [L.rCupTop * 1.18, cupBaseY + L.cupH * 0.86],
      [L.rCupTop * 0.92, cupBaseY + L.cupH * 0.86],
      [0, cupBaseY + L.cupH * 0.68]
    ], 18);
    const dripCollar = markNamedPart(makeMesh('torch_drip_collar', dripGeo, matTrim));
    torchOffset.add(dripCollar);
    dripGeo.dispose();
  }

  // --- 5. Structure Knob 2: Optional Hanging Forged Chain & Plumb Medallion ---
  if (L.hasHangingChain) {
    const chainTopY = -hh + 0.010 * S;
    const chainZ = boltFrontZ + 0.004 * S;

    const eyeGeo = new THREE.TorusGeometry(0.018 * S, 0.006 * S, 8, 14);
    const eyeLug = makeMesh('sconce_chain_anchor', eyeGeo, matIron);
    eyeLug.position.set(0, chainTopY - 0.008 * S, chainZ);
    animGroup.add(eyeLug);
    eyeGeo.dispose();

    const linkGeo = new THREE.TorusGeometry(0.017 * S, 0.0055 * S, 8, 14);
    const linkStepY = 0.030 * S;
    for (let i = 0; i < 4; i++) {
      const link = makeMesh(`sconce_chain_link_${i + 1}`, linkGeo, matIron);
      link.scale.set(0.76, 1.25, 1.0);
      link.rotation.y = (i % 2) * (Math.PI * 0.5);
      link.position.set(0, chainTopY - 0.034 * S - i * linkStepY, chainZ);
      animGroup.add(link);
    }
    linkGeo.dispose();

    const pendTopY = chainTopY - 0.034 * S - 3.6 * linkStepY;
    const pendGeo = makeLatheProfile([
      [0, pendTopY - 0.068 * S],
      [0.014 * S, pendTopY - 0.048 * S],
      [0.026 * S, pendTopY - 0.022 * S],
      [0.016 * S, pendTopY - 0.004 * S],
      [0.010 * S, pendTopY + 0.012 * S],
      [0, pendTopY + 0.012 * S]
    ], 14);
    const pendant = markNamedPart(makeMesh('sconce_chain_pendant', pendGeo, matTrim));
    pendant.position.set(0, 0, chainZ);
    animGroup.add(pendant);
    pendGeo.dispose();
  }

  // --- 6. Zeroed Flame Core Pivot (Standard Energy Core Node for VFX / Pulse) ---
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', torchOffset, [0, cupTopY + 0.014 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { bobAmpMeters: 0.012 * S, bobHz: 2.4 }
  }));

  const flameOffset = makeOffsetGroup(corePivot, 'flame_upright_offset', { rot: [-L.torchTilt * 0.72, 0, 0] });

  const innerFlameGeo = makeLatheProfile([
    [0, -0.010 * S],
    [L.rFlame * 0.66, 0.012 * S],
    [L.rFlame * 0.74, L.flameH * 0.24],
    [L.rFlame * 0.42, L.flameH * 0.56],
    [L.rFlame * 0.14, L.flameH * 0.78],
    [0, L.flameH * 0.88]
  ], 14);
  const innerFlame = markNamedPart(makeMesh('torch_flame_inner', innerFlameGeo, matFlameCore, false));
  flameOffset.add(innerFlame);
  innerFlameGeo.dispose();

  const lickSpecs = [
    { name: 'torch_flame_lick_1', ang: 0.15, tiltX: 0.026, tiltZ: -0.018, hMul: 1.08, rMul: 0.54 },
    { name: 'torch_flame_lick_2', ang: 2.25, tiltX: -0.028, tiltZ: 0.020, hMul: 0.94, rMul: 0.48 },
    { name: 'torch_flame_lick_3', ang: 4.35, tiltX: 0.016, tiltZ: 0.026, hMul: 0.86, rMul: 0.44 }
  ];
  for (const lk of lickSpecs) {
    const ox = Math.cos(lk.ang) * L.rFlame * 0.36;
    const oz = Math.sin(lk.ang) * L.rFlame * 0.36;
    const lickGeo = makeTaperedTube([
      [ox * 0.5, -0.008 * S, oz * 0.5],
      [ox * 1.15, L.flameH * 0.28 * lk.hMul, oz * 1.15],
      [ox * 0.55 + lk.tiltX * S, L.flameH * 0.66 * lk.hMul, oz * 0.55 + lk.tiltZ * S],
      [lk.tiltX * 1.3 * S, L.flameH * lk.hMul, lk.tiltZ * 1.3 * S]
    ], [L.rFlame * lk.rMul, L.rFlame * lk.rMul * 0.85, L.rFlame * lk.rMul * 0.42, 0.003 * S], 12, 8, {
      profile: 'round', capEnds: true
    });
    const lick = makeMesh(lk.name, lickGeo, matFlameOuter, false);
    flameOffset.add(lick);
    lickGeo.dispose();
  }

  // --- 7. Sockets & Analytical Physics Collider ---
  addSocket('wall_mount', animGroup, [0, 0, 0], [0, 0, 0], {
    provides: 'prop_small',
    accepts: []
  });
  addSocket('vfx_emitter', flameOffset, [0, L.flameH * 0.72, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addAutoCollider(animGroup, {
    name: 'col_sconce_body',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}