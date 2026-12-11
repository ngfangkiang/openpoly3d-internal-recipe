// Asset: vintage_brass_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'vintage_brass_lamp',
  name: 'Vintage Brass Lamp',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'light_source', 'tiltable_shade', 'customizable_colorway'],
  sceneTags: ['lamp', 'brass', 'lighting', 'desk', 'vintage', 'banker', 'interior', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    bulb_fx: 'Inside lamp shade at filament core for warm light glow or dust-mote VFX',
    top_stack: 'Top finial apex of the shade crown for small charms or status markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'burnished_brass',
      options: ['burnished_brass', 'antique_bronze', 'polished_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lampHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.38,
      max: 0.62,
      step: 0.04
    },
    hasPullChain: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    shadeTilt: {
      type: 'number',
      group: 'state',
      default: 0.15,
      min: -0.35,
      max: 0.45,
      step: 0.1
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
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Burnished Brass Banker Lamp',
      values: { colorway: 'burnished_brass', accentColor: '', lampHeight: 0.48, hasPullChain: true, shadeTilt: 0.15, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bronze Desk Lamp',
      values: { colorway: 'antique_bronze', accentColor: '', lampHeight: 0.38, hasPullChain: false, shadeTilt: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Gilded Parlor Lamp',
      values: { colorway: 'polished_gold', accentColor: '', lampHeight: 0.62, hasPullChain: true, shadeTilt: 0.25, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Warm Amber Night Reading Lamp',
      values: { colorway: 'burnished_brass', accentColor: '#FF9E2C', lampHeight: 0.50, hasPullChain: true, shadeTilt: 0.2, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Arcane Cyan Atelier Lamp',
      values: { colorway: 'antique_bronze', accentColor: '#00E5FF', lampHeight: 0.56, hasPullChain: false, shadeTilt: -0.25, nightMode: true, scale: 1.1 }
    }
  },
  relatedAssets: [
    'vintage_brass_candlestick',
    'banker_desk_clock',
    'antique_wall_sconce',
    'leather_desk_blotter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['burnished_brass', 'antique_bronze', 'polished_gold'], 'burnished_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lampHeight = clamp(options.lampHeight, 0.38, 0.62, 0.48);
  const hasPullChain = options.hasPullChain !== undefined ? Boolean(options.hasPullChain) : true;
  const shadeTilt = clamp(options.shadeTilt, -0.35, 0.45, 0.15);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, lampHeight, hasPullChain, shadeTilt, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    burnished_brass: { brass: '#D4A24C', darkTrim: '#5B4326', shade: '#246A4D', lining: '#FFF3DA', felt: '#2B3632', glow: '#FF9E2C' },
    antique_bronze:  { brass: '#A97843', darkTrim: '#3E2F23', shade: '#7A2E3A', lining: '#FCECD2', felt: '#2E2B2A', glow: '#FFAE42' },
    polished_gold:   { brass: '#E6BD5A', darkTrim: '#6E5027', shade: '#2B4C7E', lining: '#FFF6E5', felt: '#28303B', glow: '#FFB84D' }
  };
  const pal = PALETTES[colorway] || PALETTES.burnished_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = lampHeight * S;
  const feltH = 0.008 * S;
  const baseH = 0.068 * S;
  const rBase = 0.118 * S;
  const rStem = 0.017 * S;
  const stemBaseY = feltH + baseH - 0.008 * S;
  const stemTopY = totalH * 0.66;
  const neckPeakY = totalH * 0.94;
  const shadePivotY = totalH * 0.80;
  const shadePivotZ = 0.105 * S;
  const rShadeTop = 0.056 * S;
  const rShadeRim = 0.138 * S;
  const shadeH = 0.132 * S;
  const rBulb = 0.032 * S;
  const rKnob = 0.016 * S;
  const rCord = 0.007 * S;
  const rBead = 0.0065 * S;

  const L = strictLayout({
    S, totalH, feltH, baseH, rBase, rStem, stemBaseY, stemTopY,
    neckPeakY, shadePivotY, shadePivotZ, rShadeTop, rShadeRim, shadeH,
    rBulb, rKnob, rCord, rBead, hasPullChain
  });

  const matBrass = makeMat('mat_lamp_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matDarkTrim = makeMat('mat_lamp_dark_trim', 'secondary_trim', {
    color: pal.darkTrim,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.84,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matShade = makeMat('mat_lamp_shade', 'primary_surface', {
    color: pal.shade,
    roughness: 0.38,
    metalness: 0.14,
    clearcoat: 0.35,
    clearcoatRoughness: 0.18,
    aoMode: 'warm'
  });
  const matLining = makeMat('mat_lamp_lining', 'cloth_accent', {
    color: pal.lining,
    roughness: 0.54,
    metalness: 0.02,
    emissive: nightMode ? glowHex : pal.lining,
    emissiveIntensity: nightMode ? 0.45 : 0.04,
    dayEmissive: pal.lining,
    dayEmissiveIntensity: 0.04,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.45,
    nightUseAccent: true
  });
  const matFelt = makeMat('mat_lamp_felt', 'cloth_accent', {
    color: pal.felt,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: '#FFF8EA',
    roughness: 0.10,
    metalness: 0.10,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matFilament = makeMat('mat_lamp_filament', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.85 : 0.35,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.burnished_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lamp_brass) matByName.mat_lamp_brass.color.set(p.brass);
    if (matByName.mat_lamp_dark_trim) matByName.mat_lamp_dark_trim.color.set(p.darkTrim);
    if (matByName.mat_lamp_shade) matByName.mat_lamp_shade.color.set(p.shade);
    if (matByName.mat_lamp_felt) matByName.mat_lamp_felt.color.set(p.felt);
    if (matByName.mat_lamp_lining) {
      matByName.mat_lamp_lining.color.set(p.lining);
      setDayEmissive(matByName.mat_lamp_lining, p.lining, 0.04);
      setNightEmissive(matByName.mat_lamp_lining, gHex, 0.45);
    }
    if (matByName.mat_lamp_filament) {
      matByName.mat_lamp_filament.color.set(gHex);
      setDayEmissive(matByName.mat_lamp_filament, gHex, 0.35);
      setNightEmissive(matByName.mat_lamp_filament, gHex, 1.85);
    }
  });

  const segLathe = lodSeg(24, 14);

  // 1. Felt under-pad & stepped brass pedestal base
  const feltGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.96, 0],
    [L.rBase * 0.96, L.feltH],
    [0, L.feltH]
  ], segLathe);
  const feltPad = markNamedPart(makeMesh('lamp_felt_pad', feltGeo, matFelt));
  animGroup.add(feltPad);
  feltGeo.dispose();

  const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.feltH - 0.002 * S],
    [L.rBase * 0.99, L.feltH - 0.002 * S],
    [L.rBase, L.feltH + 0.012 * S],
    [L.rBase * 0.94, L.feltH + 0.022 * S],
    [L.rBase * 0.88, L.feltH + 0.028 * S],
    [L.rBase * 0.84, L.feltH + 0.044 * S],
    [L.rBase * 0.62, L.feltH + 0.056 * S],
    [L.rBase * 0.34, L.feltH + L.baseH],
    [0, L.feltH + L.baseH]
  ], segLathe));
  const baseMesh = markNamedPart(makeMesh('lamp_base_plinth', baseGeo, matBrass));
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const baseRingGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.89, 0],
    [L.rBase * 0.91, 0.007 * S],
    [L.rBase * 0.89, 0.014 * S],
    [0, 0.014 * S]
  ], segLathe);
  const baseRing = makeMesh('lamp_base_collar_ring', baseRingGeo, matDarkTrim);
  baseRing.position.set(0, L.feltH + 0.018 * S, 0);
  animGroup.add(baseRing);
  baseRingGeo.dispose();

  // Front toggle switch + maker plaque decal on base
  const switchBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.016 * S, 0.036 * S, 0.005 * S, 2, 2.4));
  const switchBezel = markNamedPart(makeMesh('lamp_switch_bezel', switchBezelGeo, matDarkTrim));
  switchBezel.position.set(0.036 * S, L.feltH + 0.046 * S, L.rBase * 0.60);
  switchBezel.rotation.x = 0.24;
  animGroup.add(switchBezel);
  switchBezelGeo.dispose();

  const toggleLever = makeStrutBetween(
    'lamp_toggle_lever',
    [0.036 * S, L.feltH + 0.048 * S, L.rBase * 0.60],
    [0.036 * S, L.feltH + 0.068 * S, L.rBase * 0.65],
    [0.0045 * S, 0.0065 * S],
    matBrass,
    { embed: 0.006 * S, radialSeg: 8, parent: animGroup }
  );
  markNamedPart(toggleLever);

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.010 * S, 0.003 * S, 1, 2.6));
  const plaqueMesh = markNamedPart(makeMesh('lamp_maker_plate', plaqueGeo, matDarkTrim));
  plaqueMesh.position.set(-0.026 * S, L.feltH + 0.036 * S, L.rBase * 0.78);
  plaqueMesh.rotation.set(-0.34, -0.22, 0);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_lamp_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2A16';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6BD5A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F6D98B';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER 1928', w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('lamp_maker_decal', plaqueMesh, matPlaqueDecal, [0.048 * S, 0.017 * S], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: plaqueMesh
  });

  // Back-3/4 detail: brass cord grommet + coiled braided fabric cord resting on y = 0
  const grommetGeo = makeLatheProfile([
    [0, 0],
    [0.013 * S, 0],
    [0.015 * S, 0.010 * S],
    [0.011 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 12);
  const cordGrommet = markNamedPart(makeMesh('lamp_cord_grommet', grommetGeo, matDarkTrim));
  cordGrommet.rotation.x = -Math.PI * 0.5;
  cordGrommet.position.set(0, L.feltH + 0.014 * S, -L.rBase * 0.90);
  animGroup.add(cordGrommet);
  grommetGeo.dispose();

  const cordPts = [
    [0, L.feltH + 0.014 * S, -L.rBase * 0.94],
    [0.008 * S, L.rCord + 0.002 * S, -L.rBase - 0.032 * S],
    [0.042 * S, L.rCord, -L.rBase - 0.056 * S],
    [0.072 * S, L.rCord, -L.rBase - 0.024 * S],
    [0.058 * S, L.rCord, -L.rBase + 0.016 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, L.rCord, lodSeg(18, 10), 8, { capEnds: true });
  const cordMesh = markNamedPart(makeMesh('lamp_power_cord', cordGeo, matFelt));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // 2. Turned brass column stem & decorative central knop
  const stemH = L.stemTopY - L.stemBaseY;
  const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rStem * 1.95, 0],
    [L.rStem * 1.65, stemH * 0.08],
    [L.rStem * 1.15, stemH * 0.16],
    [L.rStem * 0.96, stemH * 0.42],
    [L.rStem * 1.62, stemH * 0.50],
    [L.rStem * 1.72, stemH * 0.54],
    [L.rStem * 1.55, stemH * 0.58],
    [L.rStem * 0.95, stemH * 0.66],
    [L.rStem * 0.92, stemH * 0.90],
    [L.rStem * 1.48, stemH * 0.96],
    [L.rStem * 1.32, stemH],
    [0, stemH]
  ], segLathe));
  const stemMesh = markNamedPart(makeMesh('lamp_column_stem', stemGeo, matBrass));
  stemMesh.position.set(0, L.stemBaseY, 0);
  animGroup.add(stemMesh);
  stemGeo.dispose();

  const knopRingGeo = makeLatheProfile([
    [0, 0],
    [L.rStem * 1.78, 0],
    [L.rStem * 1.84, 0.008 * S],
    [L.rStem * 1.78, 0.016 * S],
    [0, 0.016 * S]
  ], segLathe);
  const knopRing = makeMesh('lamp_knop_band', knopRingGeo, matDarkTrim);
  knopRing.position.set(0, L.stemBaseY + stemH * 0.51, 0);
  animGroup.add(knopRing);
  knopRingGeo.dispose();

  // 3. Curved swan-neck brass arm & counterbalance scroll
  const neckPts = [
    [0, L.stemTopY - 0.010 * S, 0],
    [0, L.stemTopY + (L.neckPeakY - L.stemTopY) * 0.48, -0.022 * S],
    [0, L.neckPeakY, 0.012 * S],
    [0, L.neckPeakY - 0.012 * S, L.shadePivotZ * 0.68],
    [0, L.shadePivotY + 0.056 * S, L.shadePivotZ]
  ];
  const neckGeo = makeTaperedTube(
    neckPts,
    [L.rStem * 0.95, L.rStem * 0.86, L.rStem * 0.78, L.rStem * 0.74, L.rStem * 0.80],
    lodSeg(22, 12),
    10,
    { capEnds: true }
  );
  const neckMesh = markNamedPart(makeMesh('lamp_swan_neck', neckGeo, matBrass));
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const scrollPts = [
    [0, L.stemTopY - 0.018 * S, -L.rStem * 0.85],
    [0, L.stemTopY + 0.024 * S, -0.052 * S],
    [0, L.stemTopY + 0.064 * S, -0.044 * S],
    [0, L.stemTopY + 0.052 * S, -0.018 * S]
  ];
  const scrollGeo = makeTaperedTube(scrollPts, [0.0065 * S, 0.0055 * S, 0.005 * S, 0.006 * S], 14, 8, { capEnds: true });
  const scrollMesh = markNamedPart(makeMesh('lamp_rear_scroll', scrollGeo, matDarkTrim));
  animGroup.add(scrollMesh);
  scrollGeo.dispose();

  // Yoke crown hub & twin fork arms framing the shade pivot
  const yokeHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.026 * S, 0.012 * S],
    [0.020 * S, 0.024 * S],
    [0, 0.024 * S]
  ], 14));
  const yokeHub = markNamedPart(makeMesh('lamp_yoke_hub', yokeHubGeo, matBrass));
  yokeHub.position.set(0, L.shadePivotY + 0.046 * S, L.shadePivotZ);
  animGroup.add(yokeHub);
  yokeHubGeo.dispose();

  const forkHalfW = L.rShadeTop + 0.028 * S;
  const thumbGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rKnob * 0.52, 0],
    [L.rKnob * 0.52, 0.012 * S],
    [L.rKnob, 0.014 * S],
    [L.rKnob, 0.026 * S],
    [L.rKnob * 0.72, 0.030 * S],
    [0, 0.030 * S]
  ], 12));

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    makeStrutBetween(
      `lamp_yoke_arm_${sideTag}`,
      [0, L.shadePivotY + 0.056 * S, L.shadePivotZ],
      [sx * forkHalfW, L.shadePivotY + 0.046 * S, L.shadePivotZ],
      0.0065 * S,
      matBrass,
      { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      `lamp_yoke_drop_${sideTag}`,
      [sx * forkHalfW, L.shadePivotY + 0.046 * S, L.shadePivotZ],
      [sx * forkHalfW, L.shadePivotY, L.shadePivotZ],
      0.0065 * S,
      matBrass,
      { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
    );
    const thumb = makeMesh(`lamp_thumbscrew_${sideTag}`, thumbGeo, matDarkTrim);
    thumb.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    thumb.position.set(sx * (forkHalfW - 0.004 * S), L.shadePivotY, L.shadePivotZ);
    animGroup.add(thumb);
  }
  thumbGeo.dispose();

  // 4. Zeroed shade_pivot -> shade_tilt_offset (enamel dome, inner reflector, crown cap, bulb)
  const shadePivot = markNamedPart(mountPivotAtLocal('shade_pivot', animGroup, [0, L.shadePivotY, L.shadePivotZ], {
    role: 'shade_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-30, 35] },
    defaultOpenRatio: (shadeTilt + 0.35) / 0.80
  }));
  const shadeOffset = makeOffsetGroup(shadePivot, 'shade_tilt_offset', { rot: [shadeTilt, 0, 0] });

  // Outer hollow bell shade (watertight outer wall + rolled lip + inner recess)
  const shadeTopY = 0.036 * S;
  const shadeBotY = shadeTopY - L.shadeH;
  const shadeOuterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, shadeTopY],
    [L.rShadeTop * 0.92, shadeTopY],
    [L.rShadeTop * 1.18, shadeTopY - L.shadeH * 0.18],
    [L.rShadeRim * 0.72, shadeTopY - L.shadeH * 0.48],
    [L.rShadeRim * 0.95, shadeTopY - L.shadeH * 0.84],
    [L.rShadeRim, shadeBotY + 0.008 * S],
    [L.rShadeRim * 0.97, shadeBotY],
    [L.rShadeRim * 0.91, shadeBotY + 0.006 * S],
    [L.rShadeRim * 0.87, shadeTopY - L.shadeH * 0.78],
    [L.rShadeTop * 0.78, shadeTopY - 0.016 * S],
    [0, shadeTopY - 0.016 * S]
  ], lodSeg(28, 16)));
  const shadeOuter = markNamedPart(makeMesh('lamp_shade_outer', shadeOuterGeo, matShade));
  shadeOffset.add(shadeOuter);
  shadeOuterGeo.dispose();

  // Inner reflective cream lining shell (inset cleanly inside outer shade)
  const liningGeo = makeLatheProfile([
    [0, shadeTopY - 0.022 * S],
    [L.rShadeTop * 0.72, shadeTopY - 0.022 * S],
    [L.rShadeRim * 0.84, shadeTopY - L.shadeH * 0.76],
    [L.rShadeRim * 0.90, shadeBotY + 0.010 * S],
    [L.rShadeRim * 0.86, shadeBotY + 0.012 * S],
    [L.rShadeTop * 0.68, shadeTopY - 0.026 * S],
    [0, shadeTopY - 0.026 * S]
  ], lodSeg(24, 14));
  const liningMesh = markNamedPart(makeMesh('lamp_shade_lining', liningGeo, matLining, false));
  shadeOffset.add(liningMesh);
  liningGeo.dispose();

  // Rolled brass rim bead along bottom lip of shade
  const rimBeadGeo = new THREE.TorusGeometry(L.rShadeRim * 0.985, 0.0065 * S, 8, lodSeg(28, 16));
  const rimBead = markNamedPart(makeMesh('lamp_shade_rim_bead', rimBeadGeo, matBrass));
  rimBead.rotation.x = Math.PI * 0.5;
  rimBead.position.set(0, shadeBotY + 0.005 * S, 0);
  shadeOffset.add(rimBead);
  rimBeadGeo.dispose();

  // Ventilated brass crown cap + acorn finial on top of shade (top-down detail)
  const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, shadeTopY - 0.006 * S],
    [L.rShadeTop * 1.04, shadeTopY - 0.006 * S],
    [L.rShadeTop * 0.96, shadeTopY + 0.014 * S],
    [L.rShadeTop * 0.62, shadeTopY + 0.026 * S],
    [L.rShadeTop * 0.24, shadeTopY + 0.032 * S],
    [L.rShadeTop * 0.34, shadeTopY + 0.044 * S],
    [L.rShadeTop * 0.16, shadeTopY + 0.056 * S],
    [0, shadeTopY + 0.062 * S]
  ], segLathe));
  const crownCap = markNamedPart(makeMesh('lamp_shade_crown', crownGeo, matBrass));
  shadeOffset.add(crownCap);
  crownGeo.dispose();

  const ventRibGeo = makeRoundedBox(0.006 * S, 0.012 * S, L.rShadeTop * 0.56, 0.002 * S, 1, 2.4);
  for (let vi = 0; vi < 6; vi++) {
    const ang = (vi / 6) * Math.PI * 2;
    const rib = makeMesh(`lamp_crown_vent_${vi + 1}`, ventRibGeo, matDarkTrim);
    rib.position.set(Math.sin(ang) * L.rShadeTop * 0.68, shadeTopY + 0.012 * S, Math.cos(ang) * L.rShadeTop * 0.68);
    rib.rotation.y = ang;
    shadeOffset.add(rib);
  }
  ventRibGeo.dispose();

  // Brass bulb socket cup + core_pivot + glowing filament + Edison glass globe
  const socketCupGeo = makeLatheProfile([
    [0, shadeTopY - 0.020 * S],
    [0.024 * S, shadeTopY - 0.020 * S],
    [0.026 * S, shadeTopY - 0.042 * S],
    [0.020 * S, shadeTopY - 0.054 * S],
    [0, shadeTopY - 0.054 * S]
  ], 14);
  const bulbSocket = markNamedPart(makeMesh('lamp_bulb_socket', socketCupGeo, matBrass));
  shadeOffset.add(bulbSocket);
  socketCupGeo.dispose();

  const bulbCenterY = shadeTopY - 0.088 * S;
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', shadeOffset, [0, bulbCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y']
  }));

  const filamentGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBulb * 0.44, 1)));
  const filamentMesh = markNamedPart(makeMesh('lamp_filament_core', filamentGeo, matFilament, false));
  filamentMesh.scale.set(0.75, 1.35, 0.75);
  corePivot.add(filamentMesh);
  filamentGeo.dispose();

  const bulbGlassGeo = makeLatheProfile([
    [0, 0.036 * S],
    [0.015 * S, 0.036 * S],
    [0.019 * S, 0.020 * S],
    [L.rBulb, 0.0],
    [L.rBulb * 0.86, -0.022 * S],
    [L.rBulb * 0.45, -0.034 * S],
    [0, -0.037 * S]
  ], lodSeg(18, 12));
  const bulbGlass = markNamedPart(makeMesh('lamp_bulb_glass', bulbGlassGeo, matGlass, false));
  corePivot.add(bulbGlass);
  bulbGlassGeo.dispose();

  // 5. Conditional structure knob: beaded brass pull-chain + teardrop tassel + yoke side braces
  if (L.hasPullChain) {
    const chainX = 0.028 * S;
    const chainZ = -0.012 * S;
    const chainTopY = shadeTopY - 0.042 * S;
    const chainBotY = shadeBotY - 0.046 * S;

    makeStrutBetween(
      'lamp_pull_chain_cord',
      [chainX, chainTopY, chainZ],
      [chainX, chainBotY, chainZ],
      0.0022 * S,
      matDarkTrim,
      { embed: 0.006 * S, radialSeg: 6, parent: shadeOffset }
    );

    const beadGeo = new THREE.SphereGeometry(L.rBead, 8, 6);
    for (let bi = 1; bi <= 5; bi++) {
      const t = bi / 6;
      const bead = makeMesh(`lamp_pull_bead_${bi}`, beadGeo, matBrass);
      bead.position.set(chainX, chainTopY + (chainBotY - chainTopY) * t, chainZ);
      shadeOffset.add(bead);
    }
    beadGeo.dispose();

    const tasselGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.016 * S],
      [0.005 * S, 0.014 * S],
      [0.011 * S, 0.0],
      [0.009 * S, -0.012 * S],
      [0.003 * S, -0.020 * S],
      [0, -0.022 * S]
    ], 12));
    const tassel = markNamedPart(makeMesh('lamp_pull_tassel', tasselGeo, matBrass));
    tassel.position.set(chainX, chainBotY - 0.008 * S, chainZ);
    shadeOffset.add(tassel);
    tasselGeo.dispose();

    for (const [bTag, sx] of [['l', 1], ['r', -1]]) {
      makeStrutBetween(
        `lamp_yoke_brace_${bTag}`,
        [sx * 0.016 * S, L.shadePivotY + 0.056 * S, L.shadePivotZ],
        [sx * forkHalfW, L.shadePivotY + 0.022 * S, L.shadePivotZ],
        0.0042 * S,
        matDarkTrim,
        { embed: 0.006 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }

  // 6. Standard sockets & analytical collider
  addSocket('bulb_fx', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', shadeOffset, [0, shadeTopY + 0.062 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_vintage_brass_lamp',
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