// Asset: wall_sconce_torch | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: wall-back (+Z)
export const meta = {
  id: 'wall_sconce_torch',
  name: 'Wall Sconce Torch',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'light_source', 'night_glow', 'customizable_colorway'],
  sceneTags: ['dungeon', 'torch', 'sconce', 'wall_lamp', 'lighting', 'medieval', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall-mounting anchor flush at Z=0 facing +Z',
    flame_fx: 'Upright fire and smoke emitter anchor atop the oil-soaked torch head',
    grip_slot: 'Angled torch cradle slot for removable handheld torch props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'gilded_keep', 'arcane_crypt']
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
    hasDripCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasFlame: {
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
      values: { colorway: 'forged_iron', accentColor: '', torchLength: 0.62, hasDripCage: true, hasFlame: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Guardhouse Torch',
      values: { colorway: 'forged_iron', accentColor: '', torchLength: 0.48, hasDripCage: false, hasFlame: true, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Keep Brazier Sconce',
      values: { colorway: 'gilded_keep', accentColor: '', torchLength: 0.82, hasDripCage: true, hasFlame: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Crypt Flame',
      values: { colorway: 'arcane_crypt', accentColor: '#00E5FF', torchLength: 0.66, hasDripCage: true, hasFlame: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Unlit Gilded Sconce',
      values: { colorway: 'gilded_keep', accentColor: '#FF9E2C', torchLength: 0.72, hasDripCage: true, hasFlame: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_iron_brazier',
    'hanging_chain_lantern',
    'medieval_wall_banner',
    'stone_corridor_pillar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg, rand,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'gilded_keep', 'arcane_crypt'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const torchLength = clamp(options.torchLength, 0.48, 0.82, 0.62);
  const hasDripCage = options.hasDripCage !== undefined ? Boolean(options.hasDripCage) : true;
  const hasFlame = options.hasFlame !== undefined ? Boolean(options.hasFlame) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, torchLength, hasDripCage, hasFlame, nightMode, scale: scaleVal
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
    forged_iron: {
      iron: '#3A414A', brass: '#D4A24C', wood: '#8B5A32', leather: '#5A3A22',
      pitch: '#332A24', flameOuter: '#FF7A1A', flameCore: '#FFE066', gem: '#FF9E2C'
    },
    gilded_keep: {
      iron: '#4A433C', brass: '#E2B44F', wood: '#7A4826', leather: '#6B3420',
      pitch: '#3A2E26', flameOuter: '#FF8C24', flameCore: '#FFF08A', gem: '#FF3B6B'
    },
    arcane_crypt: {
      iron: '#2E3642', brass: '#8FA2B8', wood: '#57463B', leather: '#3B3442',
      pitch: '#282C38', flameOuter: '#00C8FF', flameCore: '#C8FAFF', gem: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const flameOuterHex = resolveHex(accentColor, pal.flameOuter);
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const plateW = 0.195 * S;
  const plateH = 0.40 * S;
  const plateD = 0.026 * S;
  const plateCenterY = 0.26 * S;
  const tiltRad = 0.34;
  const lowerCollarY = plateCenterY - 0.095 * S;
  const lowerCollarZ = plateD + 0.092 * S;
  const upperLocalY = 0.165 * S;
  const upperCollarY = lowerCollarY + upperLocalY * Math.cos(tiltRad);
  const upperCollarZ = lowerCollarZ + upperLocalY * Math.sin(tiltRad);
  const shaftBotY = -0.17 * S;
  const shaftTopY = torchLength * S - 0.17 * S;
  const rShaftBot = 0.017 * S;
  const rShaftMid = 0.022 * S;
  const rShaftTop = 0.036 * S;
  const pitchBotY = shaftTopY - 0.015 * S;
  const pitchTopY = shaftTopY + 0.118 * S;
  const flameLocalY = shaftTopY + 0.098 * S;
  const flameBaseY = lowerCollarY + flameLocalY * Math.cos(tiltRad);
  const flameBaseZ = lowerCollarZ + flameLocalY * Math.sin(tiltRad);

  const L = strictLayout({
    S, plateW, plateH, plateD, plateCenterY, tiltRad,
    lowerCollarY, lowerCollarZ, upperLocalY, upperCollarY, upperCollarZ,
    shaftBotY, shaftTopY, rShaftBot, rShaftMid, rShaftTop,
    pitchBotY, pitchTopY, flameLocalY, flameBaseY, flameBaseZ,
    hasDripCage, hasFlame
  });

  const matIron = makeMat('mat_sconce_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_sconce_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_torch_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matLeather = makeMat('mat_torch_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.68, metalness: 0.03, microKind: 'leather'
  });
  const matPitch = makeMat('mat_torch_pitch', 'cloth_accent', {
    color: pal.pitch, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matFlameOuter = makeMat('mat_flame_outer', 'emissive_core', {
    color: flameOuterHex, roughness: 0.18, metalness: 0.05,
    emissive: flameOuterHex, emissiveIntensity: nightMode ? 1.85 : 0.42,
    dayEmissive: flameOuterHex, dayEmissiveIntensity: 0.42,
    nightEmissive: flameOuterHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matFlameCore = makeMat('mat_flame_core', 'emissive_core', {
    color: pal.flameCore, roughness: 0.12, metalness: 0.04,
    emissive: pal.flameCore, emissiveIntensity: nightMode ? 2.10 : 0.55,
    dayEmissive: pal.flameCore, dayEmissiveIntensity: 0.55,
    nightEmissive: pal.flameCore, nightEmissiveIntensity: 2.10
  });
  const matGem = makeMat('mat_sconce_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.14,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const fHex = rHex(applied.accentColor, p.flameOuter);
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_sconce_iron) matByName.mat_sconce_iron.color.set(p.iron);
    if (matByName.mat_sconce_brass) matByName.mat_sconce_brass.color.set(p.brass);
    if (matByName.mat_torch_wood) matByName.mat_torch_wood.color.set(p.wood);
    if (matByName.mat_torch_leather) matByName.mat_torch_leather.color.set(p.leather);
    if (matByName.mat_torch_pitch) matByName.mat_torch_pitch.color.set(p.pitch);
    if (matByName.mat_flame_outer) {
      matByName.mat_flame_outer.color.set(fHex);
      setDayEmissive(matByName.mat_flame_outer, fHex, 0.42);
      setNightEmissive(matByName.mat_flame_outer, fHex, 1.85);
    }
    if (matByName.mat_flame_core) {
      matByName.mat_flame_core.color.set(p.flameCore);
      setDayEmissive(matByName.mat_flame_core, p.flameCore, 0.55);
      setNightEmissive(matByName.mat_flame_core, p.flameCore, 2.10);
    }
    if (matByName.mat_sconce_gem) {
      matByName.mat_sconce_gem.color.set(gHex);
      setDayEmissive(matByName.mat_sconce_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_sconce_gem, gHex, 1.35);
    }
  });

  // 1. Heraldic Wall Backplate Assembly (flush at Z = 0)
  const backplateGroup = makeGroup('sconce_backplate_group');
  animGroup.add(backplateGroup);

  const shieldPts = [
    [0, L.plateH * 0.50],
    [L.plateW * 0.44, L.plateH * 0.40],
    [L.plateW * 0.50, L.plateH * 0.14],
    [L.plateW * 0.40, -L.plateH * 0.24],
    [0, -L.plateH * 0.50],
    [-L.plateW * 0.40, -L.plateH * 0.24],
    [-L.plateW * 0.50, L.plateH * 0.14],
    [-L.plateW * 0.44, L.plateH * 0.40]
  ];
  const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, L.plateD, 0.007 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const backplateMesh = markNamedPart(makeMesh('sconce_backplate', plateGeo, matIron));
  backplateMesh.position.set(0, L.plateCenterY, L.plateD * 0.5);
  backplateGroup.add(backplateMesh);
  plateGeo.dispose();

  const innerPts = shieldPts.map(([x, y]) => [x * 0.78, y * 0.80]);
  const innerRimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(innerPts, 0.012 * S, 0.004 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const innerRimMesh = markNamedPart(makeMesh('sconce_backplate_rim', innerRimGeo, matBrass));
  innerRimMesh.position.set(0, L.plateCenterY, L.plateD + 0.004 * S);
  backplateGroup.add(innerRimMesh);
  innerRimGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_sconce_crest_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: '#2B2F36',
      primaryColor: '#D4A24C',
      accentColor: '#F2C96B',
      transparentBg: false
    });
  }, { width: 256, height: 256, roughness: 0.34, metalness: 0.28, clipCircle: true });
  mountSurfaceDecal('sconce_crest_emblem', innerRimMesh, matCrestDecal, [0.088 * S, 0.088 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.095 * S],
    surfaceOffset: 0.0045 * S,
    parent: backplateGroup
  });

  const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.013 * S, 0], [0.014 * S, 0.007 * S], [0.009 * S, 0.013 * S], [0, 0.015 * S]
  ], lodSeg(10, 6)));
  const boltCoords = [
    [-L.plateW * 0.32, L.plateH * 0.31],
    [L.plateW * 0.32, L.plateH * 0.31],
    [-L.plateW * 0.28, -L.plateH * 0.24],
    [L.plateW * 0.28, -L.plateH * 0.24]
  ];
  for (const [bIdx, [bx, by]] of boltCoords.entries()) {
    const bolt = makeMesh(`sconce_bolt_${bIdx + 1}`, boltGeo, matBrass);
    bolt.rotation.x = Math.PI * 0.5;
    bolt.position.set(bx, L.plateCenterY + by, L.plateD - 0.002 * S);
    backplateGroup.add(bolt);
  }
  boltGeo.dispose();

  const topGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
  const topGem = markNamedPart(makeMesh('sconce_crest_gem', topGemGeo, matGem, false));
  topGem.position.set(0, L.plateCenterY + L.plateH * 0.38, L.plateD + 0.012 * S);
  topGem.scale.set(0.85, 1.15, 0.65);
  backplateGroup.add(topGem);
  topGemGeo.dispose();

  // 2. Cantilevered Forged Iron Bracket Arms & Scrollwork
  const armUpperPts = [
    [0, L.plateCenterY + 0.018 * S, L.plateD * 0.55],
    [0, L.plateCenterY + 0.032 * S, L.plateD + 0.048 * S],
    [0, L.upperCollarY - 0.006 * S, L.upperCollarZ - 0.045 * S],
    [0, L.upperCollarY, L.upperCollarZ - 0.012 * S]
  ];
  const armUpperGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    armUpperPts, [0.016 * S, 0.014 * S, 0.013 * S, 0.014 * S],
    lodSeg(12, 8), lodSeg(8, 6), { profile: 'rect', squareness: 0.72, aspect: 1.25 }
  ));
  const armUpperMesh = markNamedPart(makeMesh('bracket_arm_upper', armUpperGeo, matIron));
  animGroup.add(armUpperMesh);
  armUpperGeo.dispose();

  const armLowerPts = [
    [0, L.plateCenterY - 0.145 * S, L.plateD * 0.55],
    [0, L.plateCenterY - 0.125 * S, L.plateD + 0.052 * S],
    [0, L.lowerCollarY - 0.010 * S, L.lowerCollarZ - 0.025 * S],
    [0, L.lowerCollarY, L.lowerCollarZ - 0.008 * S]
  ];
  const armLowerGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    armLowerPts, [0.015 * S, 0.013 * S, 0.012 * S, 0.013 * S],
    lodSeg(12, 8), lodSeg(8, 6), { profile: 'rect', squareness: 0.72, aspect: 1.20 }
  ));
  const armLowerMesh = markNamedPart(makeMesh('bracket_arm_lower', armLowerGeo, matIron));
  animGroup.add(armLowerMesh);
  armLowerGeo.dispose();

  const scrollPts = [
    [0, L.plateCenterY - 0.115 * S, L.plateD + 0.036 * S],
    [0, L.plateCenterY - 0.068 * S, L.plateD + 0.068 * S],
    [0, L.plateCenterY - 0.018 * S, L.plateD + 0.064 * S],
    [0, L.plateCenterY + 0.018 * S, L.plateD + 0.042 * S]
  ];
  const scrollGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    scrollPts, [0.008 * S, 0.010 * S, 0.010 * S, 0.008 * S],
    lodSeg(10, 6), lodSeg(8, 6), { profile: 'round' }
  ));
  const scrollMesh = markNamedPart(makeMesh('bracket_scroll_strut', scrollGeo, matBrass));
  animGroup.add(scrollMesh);
  scrollGeo.dispose();

  // 3. Angled Torch Assembly (tilted +tiltRad around X toward +Z)
  const torchGroup = makeGroup('torch_assembly');
  torchGroup.position.set(0, L.lowerCollarY, L.lowerCollarZ);
  torchGroup.rotation.set(L.tiltRad, 0, 0);
  animGroup.add(torchGroup);

  const collarGeoLower = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rShaftMid + 0.002 * S, -0.016 * S],
    [L.rShaftMid + 0.015 * S, -0.014 * S],
    [L.rShaftMid + 0.018 * S, 0],
    [L.rShaftMid + 0.015 * S, 0.014 * S],
    [L.rShaftMid + 0.002 * S, 0.016 * S],
    [L.rShaftMid + 0.002 * S, -0.016 * S]
  ], lodSeg(16, 10)));
  const collarLower = markNamedPart(makeMesh('bracket_collar_lower', collarGeoLower, matIron));
  torchGroup.add(collarLower);
  collarGeoLower.dispose();

  const collarGeoUpper = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rShaftMid + 0.004 * S, -0.020 * S],
    [L.rShaftMid + 0.018 * S, -0.017 * S],
    [L.rShaftMid + 0.022 * S, 0],
    [L.rShaftMid + 0.018 * S, 0.017 * S],
    [L.rShaftMid + 0.004 * S, 0.020 * S],
    [L.rShaftMid + 0.004 * S, -0.020 * S]
  ], lodSeg(16, 10)));
  const collarUpper = markNamedPart(makeMesh('bracket_collar_upper', collarGeoUpper, matIron));
  collarUpper.position.set(0, L.upperLocalY, 0);
  torchGroup.add(collarUpper);
  collarGeoUpper.dispose();

  const shaftGeo = makeLatheProfile([
    [0, L.shaftBotY],
    [L.rShaftBot * 0.92, L.shaftBotY + 0.012 * S],
    [L.rShaftBot, L.shaftBotY + 0.045 * S],
    [L.rShaftMid, 0.02 * S],
    [L.rShaftMid * 1.12, L.upperLocalY],
    [L.rShaftTop * 0.92, L.shaftTopY - 0.055 * S],
    [L.rShaftTop * 1.14, L.shaftTopY - 0.012 * S],
    [L.rShaftTop * 1.05, L.shaftTopY],
    [0, L.shaftTopY]
  ], lodSeg(16, 10));
  const shaftMesh = markNamedPart(makeMesh('torch_shaft', shaftGeo, matWood));
  torchGroup.add(shaftMesh);
  shaftGeo.dispose();

  const wrapY0 = L.shaftBotY + 0.065 * S;
  const wrapY1 = L.upperLocalY - 0.032 * S;
  const wrapGeo = wrapRibbonOnSurface(
    (y) => {
      const t = (y - L.shaftBotY) / Math.max(0.01, L.shaftTopY - L.shaftBotY);
      return L.rShaftBot + (L.rShaftMid * 1.12 - L.rShaftBot) * Math.min(1, t * 1.65);
    },
    wrapY0, wrapY1,
    { turns: 4.5, samples: 40, thickness: 0.0055 * S, width: 0.020 * S, embed: 0.002 * S, profile: 'strap' }
  );
  const wrapMesh = markNamedPart(makeMesh('torch_leather_wrap', wrapGeo, matLeather));
  torchGroup.add(wrapMesh);
  wrapGeo.dispose();

  const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.shaftBotY - 0.034 * S],
    [0.016 * S, L.shaftBotY - 0.028 * S],
    [0.025 * S, L.shaftBotY - 0.012 * S],
    [0.022 * S, L.shaftBotY + 0.018 * S],
    [L.rShaftBot + 0.004 * S, L.shaftBotY + 0.032 * S],
    [0, L.shaftBotY + 0.032 * S]
  ], lodSeg(14, 8)));
  const pommelMesh = markNamedPart(makeMesh('torch_pommel_cap', pommelGeo, matBrass));
  torchGroup.add(pommelMesh);
  pommelGeo.dispose();

  const pommelRingGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 8, 14);
  const pommelRing = makeMesh('torch_pommel_ring', pommelRingGeo, matIron);
  pommelRing.position.set(0, L.shaftBotY - 0.044 * S, 0);
  torchGroup.add(pommelRing);
  pommelRingGeo.dispose();

  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.shaftTopY - 0.042 * S],
    [L.rShaftTop * 1.08, L.shaftTopY - 0.040 * S],
    [L.rShaftTop * 1.24, L.shaftTopY - 0.022 * S],
    [L.rShaftTop * 1.28, L.shaftTopY - 0.004 * S],
    [L.rShaftTop * 1.12, L.shaftTopY + 0.008 * S],
    [0, L.shaftTopY + 0.008 * S]
  ], lodSeg(16, 10)));
  const ferruleMesh = markNamedPart(makeMesh('torch_head_ferrule', ferruleGeo, matBrass));
  torchGroup.add(ferruleMesh);
  ferruleGeo.dispose();

  const rPitch = L.rShaftTop * 1.28;
  const pitchGeo = makeLatheProfile([
    [0, L.pitchBotY],
    [rPitch * 0.86, L.pitchBotY + 0.012 * S],
    [rPitch * 1.06, L.pitchBotY + 0.044 * S],
    [rPitch * 0.98, L.pitchBotY + 0.082 * S],
    [rPitch * 0.72, L.pitchTopY - 0.014 * S],
    [rPitch * 0.34, L.pitchTopY],
    [0, L.pitchTopY + 0.004 * S]
  ], lodSeg(16, 10));
  const pitchMesh = markNamedPart(makeMesh('torch_pitch_head', pitchGeo, matPitch));
  torchGroup.add(pitchMesh);
  pitchGeo.dispose();

  const headRivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const rv = makeMesh(`torch_ferrule_rivet_${i + 1}`, headRivetGeo, matIron);
    rv.position.set(Math.cos(ang) * L.rShaftTop * 1.26, L.shaftTopY - 0.014 * S, Math.sin(ang) * L.rShaftTop * 1.26);
    torchGroup.add(rv);
  }
  headRivetGeo.dispose();

  // 4. Optional Ornate Wrought-Iron Drip Pan & Brazier Cage
  if (L.hasDripCage) {
    const rPan = rPitch * 1.72;
    const panY = L.shaftTopY - 0.022 * S;
    const panGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, panY - 0.016 * S],
      [L.rShaftTop * 1.22, panY - 0.014 * S],
      [rPan * 0.86, panY - 0.004 * S],
      [rPan, panY + 0.020 * S],
      [rPan * 0.92, panY + 0.024 * S],
      [rPan * 0.76, panY + 0.006 * S],
      [0, panY + 0.004 * S]
    ], lodSeg(18, 12)));
    const panMesh = markNamedPart(makeMesh('drip_pan_dish', panGeo, matIron));
    torchGroup.add(panMesh);
    panGeo.dispose();

    const crownY = L.pitchTopY - 0.012 * S;
    const rCrown = rPitch * 1.46;
    const crownRingGeo = new THREE.TorusGeometry(rCrown, 0.0085 * S, 8, lodSeg(18, 12));
    const crownRing = markNamedPart(makeMesh('cage_crown_ring', crownRingGeo, matBrass));
    crownRing.rotation.x = Math.PI * 0.5;
    crownRing.position.set(0, crownY, 0);
    torchGroup.add(crownRing);
    crownRingGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
    for (let i = 0; i < 4; i++) {
      const ang = (i / 4) * Math.PI * 2;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const ribPts = [
        [ca * rPan * 0.88, panY + 0.008 * S, sa * rPan * 0.88],
        [ca * rCrown * 1.12, (panY + crownY) * 0.52, sa * rCrown * 1.12],
        [ca * rCrown, crownY + 0.004 * S, sa * rCrown]
      ];
      const ribGeo = bakeConvexEdgeHighlight(makeTaperedTube(
        ribPts, [0.008 * S, 0.007 * S, 0.0065 * S], lodSeg(8, 6), lodSeg(6, 6), { profile: 'rect', squareness: 0.65 }
      ));
      const rib = makeMesh(`cage_rib_${i + 1}`, ribGeo, matIron);
      torchGroup.add(rib);
      ribGeo.dispose();

      const finial = makeMesh(`cage_finial_${i + 1}`, finialGeo, matBrass);
      finial.position.set(ca * rCrown, crownY + 0.018 * S, sa * rCrown);
      finial.scale.set(0.72, 1.45, 0.72);
      torchGroup.add(finial);
    }
    finialGeo.dispose();
  }

  // 5. Upright Energy Core Pivot & Multi-Layered Stylized Flame
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.flameBaseY, L.flameBaseZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 2.2 }
  }));

  if (L.hasFlame) {
    const coreFlameGeo = makeLatheProfile([
      [0, -0.012 * S],
      [0.026 * S, 0.004 * S],
      [0.032 * S, 0.038 * S],
      [0.020 * S, 0.088 * S],
      [0.007 * S, 0.132 * S],
      [0, 0.152 * S]
    ], lodSeg(12, 8));
    const coreFlame = markNamedPart(makeMesh('flame_core', coreFlameGeo, matFlameCore, false));
    corePivot.add(coreFlame);
    coreFlameGeo.dispose();

    const tongueSpecs = [
      { id: 1, pts: [[0.0, -0.010, 0.0], [0.016, 0.058, 0.012], [-0.010, 0.138, 0.004], [0.006, 0.215, -0.006]], r: [0.044, 0.036, 0.018, 0.002] },
      { id: 2, pts: [[-0.016, -0.006, 0.010], [-0.028, 0.045, 0.018], [-0.014, 0.110, 0.008], [-0.024, 0.168, 0.002]], r: [0.030, 0.024, 0.012, 0.002] },
      { id: 3, pts: [[0.016, -0.006, -0.008], [0.026, 0.042, -0.016], [0.014, 0.104, -0.006], [0.022, 0.158, 0.004]], r: [0.028, 0.022, 0.011, 0.002] }
    ];
    for (const ts of tongueSpecs) {
      const scaledPts = ts.pts.map(([x, y, z]) => [x * S, y * S, z * S]);
      const scaledR = ts.r.map((rv) => rv * S);
      const tGeo = makeTaperedTube(scaledPts, scaledR, lodSeg(10, 6), lodSeg(8, 6), { profile: 'round' });
      const tMesh = makeMesh(`flame_tongue_${ts.id}`, tGeo, matFlameOuter, false);
      corePivot.add(tMesh);
      tGeo.dispose();
    }

    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0)));
    const emberCoords = [
      [-0.028, 0.205, 0.016],
      [0.024, 0.238, -0.012],
      [0.004, 0.272, 0.018]
    ];
    for (const [eIdx, [ex, ey, ez]] of emberCoords.entries()) {
      const ember = makeMesh(`flame_ember_${eIdx + 1}`, emberGeo, matFlameCore, false);
      ember.position.set(ex * S, ey * S, ez * S);
      ember.rotation.set(rand() * 1.4, rand() * 1.4, rand() * 1.4);
      ember.userData.allowFloat = true;
      corePivot.add(ember);
    }
    emberGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('wall_mount', animGroup, [0, L.plateCenterY, 0], [0, 0, 0], {
    provides: 'prop_small'
  });
  addSocket('flame_fx', corePivot, [0, 0.06 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('grip_slot', animGroup, [0, L.lowerCollarY, L.lowerCollarZ], [L.tiltRad, 0, 0], {
    accepts: ['tool', 'weapon_melee']
  });

  addAutoCollider(backplateGroup, {
    name: 'col_sconce_backplate',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(torchGroup, {
    name: 'col_sconce_torch',
    type: 'capsule',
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