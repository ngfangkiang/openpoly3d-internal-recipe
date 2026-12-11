// Asset: crystal_chandelier | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (luminaire_signage) | Rig: static_diorama
// Sculpted gilded multi-tier chandelier with S-scroll arms, faceted crystal swags, and day/night candle emissives.

export const meta = {
  id: 'crystal_chandelier',
  name: 'Grand Crystal Chandelier',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['hangable_ceiling', 'light_source', 'day_night_emissive', 'customizable_colorway'],
  sceneTags: ['chandelier', 'crystal', 'lamp', 'lighting', 'royal', 'gilded', 'ballroom', 'interior'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    ceiling_mount: 'Top ceiling canopy flange for snapping onto ceilings, beams, or chains',
    core_fx: 'Central crystal heart for ambient light aura or sparkle VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_brass',
      options: ['royal_brass', 'silver_ice', 'antique_bronze']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chandelierSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.88,
      max: 1.36,
      step: 0.06
    },
    armCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 4,
      max: 8,
      step: 2
    },
    tierCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 2,
      step: 1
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
      label: 'Royal Brass Ballroom',
      values: { colorway: 'royal_brass', accentColor: '', chandelierSpan: 1.12, armCount: 6, tierCount: 2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Parlor Chandelier',
      values: { colorway: 'silver_ice', accentColor: '', chandelierSpan: 0.88, armCount: 4, tierCount: 1, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Imperial Grand Chandelier',
      values: { colorway: 'royal_brass', accentColor: '', chandelierSpan: 1.36, armCount: 8, tierCount: 2, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Candlelit Gala Night',
      values: { colorway: 'antique_bronze', accentColor: '#FF9E2C', chandelierSpan: 1.18, armCount: 6, tierCount: 2, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Single-Tier Crown',
      values: { colorway: 'silver_ice', accentColor: '#00E5FF', chandelierSpan: 1.24, armCount: 8, tierCount: 1, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'ornate_wall_sconce',
    'gilded_floor_candelabra',
    'stained_glass_pendant',
    'brass_table_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_brass', 'silver_ice', 'antique_bronze'], 'royal_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chandelierSpan = clamp(options.chandelierSpan, 0.88, 1.36, 1.12);
  const rawArms = clampInt(options.armCount, 4, 8, 6);
  const armCount = rawArms % 2 === 0 ? rawArms : rawArms - 1;
  const tierCount = clampInt(options.tierCount, 1, 2, 2);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, chandelierSpan, armCount, tierCount, nightMode, scale: scaleVal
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
    royal_brass: {
      metal: '#D4A24C',
      trim: '#8C6226',
      velvet: '#7A1F2E',
      crystal: '#DFF4FF',
      crystalGlow: '#BCE8FF',
      core: '#FFF2C6',
      flame: '#FF9E2C'
    },
    silver_ice: {
      metal: '#C2CDD9',
      trim: '#6D7A8A',
      velvet: '#2A4365',
      crystal: '#E6F7FF',
      crystalGlow: '#A5E3FF',
      core: '#D8F5FF',
      flame: '#7CE8FF'
    },
    antique_bronze: {
      metal: '#9C7044',
      trim: '#5C3E24',
      velvet: '#5E2428',
      crystal: '#F5E8D0',
      crystalGlow: '#F2CFA0',
      core: '#FFE3B0',
      flame: '#FF8C24'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_brass;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const rMain = chandelierSpan * 0.5 * S;
  const rUpper = rMain * 0.62;
  const rCanopy = 0.145 * S;
  const finialTipY = 0.0;
  const hubBotY = 0.21 * S;
  const lowerArmY = 0.44 * S;
  const coreY = 0.58 * S;
  const upperArmY = tierCount >= 2 ? 0.80 * S : 0.68 * S;
  const topCrownY = tierCount >= 2 ? 1.04 * S : 0.84 * S;
  const chainBotY = topCrownY + 0.09 * S;
  const canopyBotY = chainBotY + 0.30 * S;
  const totalH = canopyBotY + 0.10 * S;
  const L = strictLayout({
    S, rMain, rUpper, rCanopy,
    finialTipY, hubBotY, lowerArmY, coreY, upperArmY, topCrownY,
    chainBotY, canopyBotY, totalH, armCount, tierCount
  });

  const matMetal = makeMat('mat_chand_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: Math.min(0.28, roleProfile.roughnessLadder.metal || 0.26),
    metalness: 0.56,
    hdrMetalness: 0.92,
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_chand_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.84,
    weathering: 'subtle'
  });
  const matVelvet = makeMat('mat_chand_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matWax = makeMat('mat_chand_wax', 'primary_surface', {
    color: '#F7EFE0',
    roughness: 0.78,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matCrystal = makeMat('mat_chand_crystal', 'glass_clear', {
    color: pal.crystal,
    roughness: 0.08,
    metalness: 0.22,
    transparent: true,
    opacity: 0.82,
    side: THREE.FrontSide,
    depthWrite: false,
    hdrClearcoat: 1.0,
    hdrClearcoatRoughness: 0.06,
    emissive: nightMode ? flameHex : pal.crystalGlow,
    emissiveIntensity: nightMode ? 0.22 : 0.05,
    dayEmissive: pal.crystalGlow,
    dayEmissiveIntensity: 0.05,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 0.22,
    nightUseAccent: true
  });
  const matCore = makeMat('mat_chand_core', 'emissive_core', {
    color: pal.core,
    roughness: 0.12,
    metalness: 0.18,
    emissive: nightMode ? flameHex : pal.core,
    emissiveIntensity: nightMode ? 0.85 : 0.12,
    dayEmissive: pal.core,
    dayEmissiveIntensity: 0.12,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_chand_flame', 'emissive_core', {
    color: flameHex,
    roughness: 0.14,
    metalness: 0.05,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 2.1 : 0.35,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 2.1,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_brass;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_chand_metal) matByName.mat_chand_metal.color.set(p.metal);
    if (matByName.mat_chand_trim) matByName.mat_chand_trim.color.set(p.trim);
    if (matByName.mat_chand_velvet) matByName.mat_chand_velvet.color.set(p.velvet);
    if (matByName.mat_chand_crystal) {
      matByName.mat_chand_crystal.color.set(p.crystal);
      setDayEmissive(matByName.mat_chand_crystal, p.crystalGlow, 0.05);
      setNightEmissive(matByName.mat_chand_crystal, fHex, 0.22);
    }
    if (matByName.mat_chand_core) {
      matByName.mat_chand_core.color.set(p.core);
      setDayEmissive(matByName.mat_chand_core, p.core, 0.12);
      setNightEmissive(matByName.mat_chand_core, fHex, 0.85);
    }
    if (matByName.mat_chand_flame) {
      matByName.mat_chand_flame.color.set(fHex);
      setDayEmissive(matByName.mat_chand_flame, fHex, 0.35);
      setNightEmissive(matByName.mat_chand_flame, fHex, 2.1);
    }
  });

  const segLathe = lodSeg(16, 10);
  const segSmall = lodSeg(10, 6);

  // 1. Stationary Ceiling Canopy Rosette on animGroup
  const canopyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.036 * S, 0.014 * S],
    [0.052 * S, 0.030 * S],
    [0.095 * S, 0.056 * S],
    [L.rCanopy * 0.92, 0.072 * S],
    [L.rCanopy, 0.088 * S],
    [L.rCanopy, 0.100 * S],
    [0, 0.100 * S]
  ], segLathe));
  const canopyMesh = markNamedPart(makeMesh('chandelier_canopy', canopyGeo, matMetal));
  canopyMesh.position.set(0, L.canopyBotY, 0);
  animGroup.add(canopyMesh);
  canopyGeo.dispose();

  const matRosetteDecal = makeCanvasDecal('mat_canopy_rosette_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#5C3E24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6C275';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.30, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.14, cy + Math.sin(a) * h * 0.14);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.39, cy + Math.sin(a) * h * 0.39);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.45 });
  mountSurfaceDecal('canopy_top_rosette', canopyMesh, matRosetteDecal, [L.rCanopy * 1.72, L.rCanopy * 1.72], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Pendulum Sway Pivot at Canopy Hook
  const swayPivot = markNamedPart(mountPivotAtLocal('chandelier_sway_pivot', animGroup, [0, L.canopyBotY, 0], {
    role: 'pendulum_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-18, 18], z: [-18, 18] },
    idleMotion: { swayAmpDeg: 1.5, swayHz: 0.35 }
  }));
  const relY = (worldY) => worldY - L.canopyBotY;

  // Suspension Chain (5 interlocking oval links + velvet chain sleeve collar)
  const chainSpan = L.canopyBotY - L.chainBotY;
  const linkCount = 5;
  const linkStep = chainSpan / linkCount;
  const linkGeo = new THREE.TorusGeometry(linkStep * 0.46, 0.0095 * S, 6, 12);
  linkGeo.scale(0.68, 1.32, 0.68);
  for (let i = 0; i < linkCount; i++) {
    const linkMesh = makeMesh(`chain_link_${i + 1}`, linkGeo, i % 2 === 0 ? matMetal : matTrim);
    linkMesh.position.set(0, relY(L.canopyBotY - (i + 0.48) * linkStep), 0);
    linkMesh.rotation.y = (i % 2) * (Math.PI * 0.5);
    swayPivot.add(linkMesh);
  }
  linkGeo.dispose();

  const topLoopGeo = new THREE.TorusGeometry(0.032 * S, 0.011 * S, 6, 12);
  const topLoop = makeMesh('crown_suspension_loop', topLoopGeo, matMetal);
  topLoop.position.set(0, relY(L.chainBotY - 0.012 * S), 0);
  swayPivot.add(topLoop);
  topLoopGeo.dispose();

  // 3. Central Turned Baluster Column & Lower Hub Bowl
  const colBot = relY(L.hubBotY);
  const colTop = relY(L.topCrownY + 0.08 * S);
  const colH = colTop - colBot;
  const columnGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, colBot],
    [0.042 * S, colBot],
    [0.092 * S, colBot + colH * 0.05],
    [0.128 * S, colBot + colH * 0.14],
    [0.116 * S, colBot + colH * 0.22],
    [0.068 * S, colBot + colH * 0.28],
    [0.056 * S, colBot + colH * 0.36],
    [0.074 * S, colBot + colH * 0.46],
    [0.048 * S, colBot + colH * 0.56],
    [0.095 * S, colBot + colH * 0.68],
    [0.052 * S, colBot + colH * 0.78],
    [0.088 * S, colBot + colH * 0.88],
    [0.064 * S, colBot + colH * 0.94],
    [0.032 * S, colTop],
    [0, colTop]
  ], segLathe));
  const columnMesh = markNamedPart(makeMesh('chandelier_column', columnGeo, matMetal));
  swayPivot.add(columnMesh);
  columnGeo.dispose();

  // Velvet Decorative Collar Bands on Central Column
  const velvetBandGeo = makeLatheProfile([
    [0, -0.022 * S],
    [0.076 * S, -0.022 * S],
    [0.082 * S, 0],
    [0.076 * S, 0.022 * S],
    [0, 0.022 * S]
  ], segLathe);
  const velvetBand = markNamedPart(makeMesh('column_velvet_collar', velvetBandGeo, matVelvet));
  velvetBand.position.set(0, relY(L.lowerArmY - 0.06 * S), 0);
  swayPivot.add(velvetBand);
  velvetBandGeo.dispose();

  // 4. Central Crystal Heart Core (core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', swayPivot, [0, relY(L.coreY), 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, -0.095 * S],
    [0.068 * S, -0.055 * S],
    [0.102 * S, 0.0],
    [0.074 * S, 0.062 * S],
    [0.036 * S, 0.095 * S],
    [0, 0.105 * S]
  ], 10)));
  const coreCrystal = markNamedPart(makeMesh('chandelier_crystal_core', coreCrystalGeo, matCore, false));
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  // Outer Faceted Crystal Urn Shell around Core
  const coreHaloGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, -0.105 * S],
    [0.082 * S, -0.062 * S],
    [0.118 * S, 0.0],
    [0.086 * S, 0.068 * S],
    [0.044 * S, 0.106 * S],
    [0, 0.114 * S]
  ], 10)));
  const coreHalo = makeMesh('chandelier_core_crystal_shell', coreHaloGeo, matCrystal, false);
  corePivot.add(coreHalo);
  coreHaloGeo.dispose();

  // 5. Bottom Crystal Finial Drop
  const finialCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.036 * S, 0.012 * S],
    [0.052 * S, 0.034 * S],
    [0.044 * S, 0.052 * S],
    [0, 0.058 * S]
  ], segSmall));
  const finialCap = makeMesh('bottom_finial_cap', finialCapGeo, matTrim);
  finialCap.position.set(0, relY(L.hubBotY - 0.042 * S), 0);
  swayPivot.add(finialCap);
  finialCapGeo.dispose();

  const finialDropGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0.0],
    [0.038 * S, 0.045 * S],
    [0.068 * S, 0.102 * S],
    [0.052 * S, 0.155 * S],
    [0.024 * S, 0.186 * S],
    [0, 0.194 * S]
  ], 10)));
  const finialDrop = markNamedPart(makeMesh('bottom_finial_crystal', finialDropGeo, matCrystal, false));
  finialDrop.position.set(0, relY(L.finialTipY), 0);
  swayPivot.add(finialDrop);
  finialDropGeo.dispose();

  // 6. Top Crown Ring & Acanthus Crystal Finials
  const rTopCrown = L.rMain * 0.34;
  const crownRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [rTopCrown * 0.78, -0.026 * S],
    [rTopCrown, -0.022 * S],
    [rTopCrown * 1.04, 0.0],
    [rTopCrown, 0.024 * S],
    [rTopCrown * 0.78, 0.026 * S],
    [rTopCrown * 0.78, -0.026 * S]
  ], segLathe));
  const crownRing = markNamedPart(makeMesh('top_crown_ring', crownRingGeo, matMetal));
  crownRing.position.set(0, relY(L.topCrownY), 0);
  swayPivot.add(crownRing);
  crownRingGeo.dispose();

  const crownSpireGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  crownSpireGeo.scale(0.68, 1.55, 0.68);
  for (let i = 0; i < L.armCount; i++) {
    const ang = (i / L.armCount) * Math.PI * 2;
    const cx = Math.cos(ang) * (rTopCrown * 0.94);
    const cz = Math.sin(ang) * (rTopCrown * 0.94);
    const spokeGeo = makeTaperedTube([
      [0, relY(L.topCrownY + 0.02 * S), 0],
      [cx * 0.52, relY(L.topCrownY + 0.03 * S), cz * 0.52],
      [cx, relY(L.topCrownY), cz]
    ], [0.013 * S, 0.011 * S, 0.010 * S], 6, 5, { profile: 'round' });
    const spoke = makeMesh(`crown_spoke_${i + 1}`, spokeGeo, matTrim);
    swayPivot.add(spoke);
    spokeGeo.dispose();

    const spire = makeMesh(`crown_crystal_spire_${i + 1}`, crownSpireGeo, matCrystal, false);
    spire.position.set(cx, relY(L.topCrownY + 0.048 * S), cz);
    swayPivot.add(spire);
  }
  crownSpireGeo.dispose();

  // Shared Geometries for Candle Assemblies & Hanging Crystal Prisms
  const bobecheGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.056 * S, 0.012 * S],
    [0.072 * S, 0.026 * S],
    [0.064 * S, 0.032 * S],
    [0.032 * S, 0.018 * S],
    [0, 0.014 * S]
  ], segSmall));
  const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.030 * S, 0.018 * S],
    [0.026 * S, 0.032 * S],
    [0, 0.032 * S]
  ], segSmall));
  const candleGeo = makeLatheProfile([
    [0, 0],
    [0.021 * S, 0],
    [0.020 * S, 0.092 * S],
    [0.023 * S, 0.112 * S],
    [0.018 * S, 0.122 * S],
    [0, 0.122 * S]
  ], segSmall);
  const flameGeo = makeLatheProfile([
    [0, 0],
    [0.014 * S, 0.016 * S],
    [0.016 * S, 0.034 * S],
    [0.008 * S, 0.058 * S],
    [0, 0.072 * S]
  ], 8);
  const prismGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  prismGeo.scale(0.65, 1.85, 0.65);
  const beadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  beadGeo.scale(0.82, 1.35, 0.82);

  // Structural Main Ring on Lower Tier
  const rInnerRing = L.rMain * 0.56;
  const mainRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(rInnerRing, 0.014 * S, 8, lodSeg(24, 14)));
  const mainRing = markNamedPart(makeMesh('lower_tier_ring', mainRingGeo, matTrim));
  mainRing.rotation.x = Math.PI * 0.5;
  mainRing.position.set(0, relY(L.lowerArmY - 0.055 * S), 0);
  swayPivot.add(mainRing);
  mainRingGeo.dispose();

  // 7. Build Tiers (Lower Tier + Optional Upper Tier)
  const tierDefs = [
    { tag: 'lower', radius: L.rMain, yArm: L.lowerArmY, hubY: L.hubBotY + 0.12 * S, phase: 0, count: L.armCount }
  ];
  if (L.tierCount >= 2) {
    tierDefs.push({
      tag: 'upper',
      radius: L.rUpper,
      yArm: L.upperArmY,
      hubY: L.coreY + 0.12 * S,
      phase: Math.PI / L.armCount,
      count: L.armCount
    });
  }

  for (const tier of tierDefs) {
    const tips = [];
    for (let i = 0; i < tier.count; i++) {
      const ang = tier.phase + (i / tier.count) * Math.PI * 2;
      const dx = Math.cos(ang);
      const dz = Math.sin(ang);
      const tipX = dx * tier.radius;
      const tipZ = dz * tier.radius;
      const tipY = relY(tier.yArm);
      tips.push([tipX, tipY, tipZ]);

      // Sculpted S-Scroll Arm
      const armPts = [
        [dx * 0.045 * S, relY(tier.hubY), dz * 0.045 * S],
        [dx * (tier.radius * 0.34), relY(tier.hubY - 0.065 * S), dz * (tier.radius * 0.34)],
        [dx * (tier.radius * 0.68), relY(tier.yArm - 0.095 * S), dz * (tier.radius * 0.68)],
        [dx * (tier.radius * 0.94), relY(tier.yArm - 0.032 * S), dz * (tier.radius * 0.94)],
        [tipX, tipY + 0.008 * S, tipZ]
      ];
      const armGeo = makeTaperedTube(armPts, [0.020 * S, 0.017 * S, 0.015 * S, 0.013 * S, 0.012 * S], 10, 6, {
        profile: 'd_trim',
        aspect: 1.35,
        normalHint: [0, 1, 0]
      });
      const armMesh = makeMesh(`${tier.tag}_scroll_arm_${i + 1}`, armGeo, matMetal);
      swayPivot.add(armMesh);
      armGeo.dispose();

      // Crystal Bobeche Drip Dish
      const bobeche = makeMesh(`${tier.tag}_bobeche_${i + 1}`, bobecheGeo, matCrystal, false);
      bobeche.position.set(tipX, tipY, tipZ);
      swayPivot.add(bobeche);

      // Brass Candle Cup
      const cup = makeMesh(`${tier.tag}_candle_cup_${i + 1}`, cupGeo, matTrim);
      cup.position.set(tipX, tipY + 0.012 * S, tipZ);
      swayPivot.add(cup);

      // Wax Candle Sleeve
      const candle = makeMesh(`${tier.tag}_candle_${i + 1}`, candleGeo, matWax);
      candle.position.set(tipX, tipY + 0.032 * S, tipZ);
      swayPivot.add(candle);

      // Glowing Candle Flame
      const flame = makeMesh(`${tier.tag}_flame_${i + 1}`, flameGeo, matFlame, false);
      flame.position.set(tipX, tipY + 0.150 * S, tipZ);
      swayPivot.add(flame);

      // Hanging Crystal Prism beneath Bobeche
      const prism = makeMesh(`${tier.tag}_prism_${i + 1}`, prismGeo, matCrystal, false);
      prism.position.set(tipX, tipY - 0.048 * S, tipZ);
      swayPivot.add(prism);
    }

    // Perimeter Crystal Garland Swags between Adjacent Arms
    for (let i = 0; i < tips.length; i++) {
      const pA = tips[i];
      const pB = tips[(i + 1) % tips.length];
      const midX = (pA[0] + pB[0]) * 0.5;
      const midZ = (pA[2] + pB[2]) * 0.5;
      const sagDrop = tier.tag === 'lower' ? 0.115 * S : 0.075 * S;
      const swagPts = [
        [pA[0], pA[1] - 0.006 * S, pA[2]],
        [pA[0] * 0.72 + midX * 0.28, pA[1] - sagDrop * 0.65, pA[2] * 0.72 + midZ * 0.28],
        [midX, pA[1] - sagDrop, midZ],
        [pB[0] * 0.72 + midX * 0.28, pB[1] - sagDrop * 0.65, pB[2] * 0.72 + midZ * 0.28],
        [pB[0], pB[1] - 0.006 * S, pB[2]]
      ];
      const swagGeo = makeTaperedTube(swagPts, 0.0045 * S, 8, 5, { profile: 'round' });
      const swagChain = makeMesh(`${tier.tag}_swag_chain_${i + 1}`, swagGeo, matTrim, false);
      swayPivot.add(swagChain);
      swagGeo.dispose();

      for (const [bIdx, pt] of [[1, swagPts[1]], [2, swagPts[2]], [3, swagPts[3]]]) {
        const bead = makeMesh(`${tier.tag}_swag_bead_${i + 1}_${bIdx}`, beadGeo, matCrystal, false);
        bead.position.set(pt[0], pt[1] - 0.012 * S, pt[2]);
        swayPivot.add(bead);
      }
    }

    // Crown-to-Tier Crystal Curtain Drapes (connect top crown ring down to outer tier)
    if (tier.tag === 'lower') {
      for (let i = 0; i < tips.length; i++) {
        const ang = (i / tier.count) * Math.PI * 2;
        const pTop = [Math.cos(ang) * rTopCrown, relY(L.topCrownY - 0.01 * S), Math.sin(ang) * rTopCrown];
        const pTip = tips[i];
        const midPt = [
          pTop[0] * 0.42 + pTip[0] * 0.58,
          pTop[1] * 0.38 + pTip[1] * 0.62 - 0.045 * S,
          pTop[2] * 0.42 + pTip[2] * 0.58
        ];
        const curtainGeo = makeTaperedTube([pTop, midPt, [pTip[0], pTip[1] + 0.004 * S, pTip[2]]], 0.0042 * S, 8, 5, { profile: 'round' });
        const curtain = makeMesh(`curtain_strand_${i + 1}`, curtainGeo, matTrim, false);
        swayPivot.add(curtain);
        curtainGeo.dispose();

        const midCrystal = makeMesh(`curtain_crystal_${i + 1}`, beadGeo, matCrystal, false);
        midCrystal.position.set(midPt[0], midPt[1], midPt[2]);
        swayPivot.add(midCrystal);
      }
    }
  }

  bobecheGeo.dispose();
  cupGeo.dispose();
  candleGeo.dispose();
  flameGeo.dispose();
  prismGeo.dispose();
  beadGeo.dispose();

  // 8. Sockets & Analytical Colliders
  addSocket('ceiling_mount', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['pipe_port'],
    provides: 'prop_small'
  });
  addSocket('core_fx', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(swayPivot, {
    name: 'col_chandelier_body',
    type: 'box',
    parentNode: swayPivot,
    layer: 'prop'
  });
  addAutoCollider(canopyMesh, {
    name: 'col_chandelier_canopy',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}