// Asset: bakery_pendant_light | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Cozy artisan bakery pendant luminaire with turned oak accents, Edison bulb & optional brass wire cage.
export const meta = {
  id: 'bakery_pendant_light',
  name: 'Bakery Pendant Light',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['ceiling_luminaire', 'day_night_emissive', 'customizable_colorway'],
  sceneTags: ['bakery', 'cafe', 'pendant', 'lamp', 'lighting', 'cozy', 'artisan'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of ceiling rose canopy for ceiling-grid snapping or mounting hardware',
    interior_socket: 'Center of Edison bulb filament for point-light or warm glow VFX attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cream_brass',
      options: ['cream_brass', 'copper_bistro', 'sage_patisserie']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shadeWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.36,
      max: 0.66,
      step: 0.03
    },
    dropLength: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.42,
      max: 1.12,
      step: 0.05
    },
    hasWireCage: {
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
      label: 'Cream & Brass Bistro',
      values: { colorway: 'cream_brass', accentColor: '', shadeWidth: 0.48, dropLength: 0.72, hasWireCage: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sage Counter Lamp',
      values: { colorway: 'sage_patisserie', accentColor: '', shadeWidth: 0.36, dropLength: 0.42, hasWireCage: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Copper Bakery Pendant',
      values: { colorway: 'copper_bistro', accentColor: '', shadeWidth: 0.66, dropLength: 1.07, hasWireCage: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Warm Glow',
      values: { colorway: 'cream_brass', accentColor: '#FF9E2C', shadeWidth: 0.51, dropLength: 0.77, hasWireCage: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Copper Dome',
      values: { colorway: 'copper_bistro', accentColor: '#FFD166', shadeWidth: 0.60, dropLength: 0.57, hasWireCage: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'bakery_display_counter',
    'artisan_bread_basket',
    'vintage_wall_sconce',
    'chalkboard_menu_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cream_brass', 'copper_bistro', 'sage_patisserie'], 'cream_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shadeWidth = clamp(options.shadeWidth, 0.36, 0.66, 0.48);
  const dropLength = clamp(options.dropLength, 0.42, 1.12, 0.72);
  const hasWireCage = options.hasWireCage !== undefined ? Boolean(options.hasWireCage) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, shadeWidth, dropLength, hasWireCage, nightMode, scale: scaleVal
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
    cream_brass: {
      shade: '#F5E9D3',
      reflector: '#FFF7E8',
      wood: '#9C6B3F',
      brass: '#D4A24C',
      iron: '#3E4550',
      cord: '#7C624A',
      glow: '#FF9E2C'
    },
    copper_bistro: {
      shade: '#B86543',
      reflector: '#FFE9CC',
      wood: '#6E4726',
      brass: '#E0A854',
      iron: '#343A42',
      cord: '#4A392C',
      glow: '#FF922B'
    },
    sage_patisserie: {
      shade: '#6E8F78',
      reflector: '#FFF8EB',
      wood: '#A6784B',
      brass: '#D9AE5B',
      iron: '#3C444C',
      cord: '#8C7A64',
      glow: '#FFAE42'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cream_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rShade = shadeWidth * 0.5 * S;
  const shadeH = clamp(shadeWidth * 0.46, 0.17, 0.30, 0.22) * S;
  const yShadeRim = 0.24 * S;
  const yShadeTop = yShadeRim + shadeH;
  const rGallery = Math.max(0.068 * S, rShade * 0.30);
  const galleryH = 0.068 * S;
  const woodNeckH = 0.095 * S;
  const yCordBot = yShadeTop + galleryH + woodNeckH + 0.022 * S;
  const dropLen = dropLength * S;
  const yCanopyBot = yCordBot + dropLen;
  const rCanopy = 0.096 * S;
  const canopyH = 0.082 * S;
  const rCord = 0.009 * S;
  const rBulb = Math.min(0.056 * S, rShade * 0.25);
  const yBulbCenter = yShadeTop - 0.118 * S;
  const rCageTop = Math.max(rBulb * 1.48, rShade * 0.44);
  const rCageBot = rCageTop * 0.72;
  const yCageBot = yShadeRim - 0.115 * S;
  const rBadge = 0.032 * S;

  const L = strictLayout({
    S, rShade, shadeH, yShadeRim, yShadeTop, rGallery, galleryH, woodNeckH,
    yCordBot, dropLen, yCanopyBot, rCanopy, canopyH, rCord, rBulb, yBulbCenter,
    rCageTop, rCageBot, yCageBot, rBadge, hasWireCage
  });

  const matShade = makeMat('mat_pendant_shade', 'primary_surface', {
    color: pal.shade,
    roughness: colorway === 'copper_bistro' ? 0.34 : 0.42,
    metalness: colorway === 'copper_bistro' ? 0.48 : 0.06,
    hdrMetalness: colorway === 'copper_bistro' ? 0.84 : 0.08,
    weathering: roleProfile.weatheringPreset
  });
  const matReflector = makeMat('mat_pendant_reflector', 'secondary_trim', {
    color: pal.reflector,
    roughness: 0.36,
    metalness: 0.04,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 0.26 : 0.0,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.26,
    nightUseAccent: true
  });
  const matWood = makeMat('mat_pendant_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matBrass = makeMat('mat_pendant_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_pendant_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.38,
    metalness: 0.52,
    hdrMetalness: 0.82
  });
  const matCord = makeMat('mat_pendant_cord', 'cloth_accent', {
    color: pal.cord,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_pendant_glass', 'glass_clear', {
    color: '#FFF4DC',
    roughness: 0.10,
    metalness: 0.10,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matFilament = makeMat('mat_pendant_filament', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 2.15 : 0.42,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.42,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 2.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cream_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pendant_shade) {
      matByName.mat_pendant_shade.color.set(p.shade);
      const isCopper = applied.colorway === 'copper_bistro';
      setBasePbr(matByName.mat_pendant_shade, {
        roughness: isCopper ? 0.34 : 0.42,
        metalness: isCopper ? 0.48 : 0.06,
        hdrMetalness: isCopper ? 0.84 : 0.08
      });
    }
    if (matByName.mat_pendant_reflector) {
      matByName.mat_pendant_reflector.color.set(p.reflector);
      setDayEmissive(matByName.mat_pendant_reflector, gHex, 0.0);
      setNightEmissive(matByName.mat_pendant_reflector, gHex, 0.26);
    }
    if (matByName.mat_pendant_wood) matByName.mat_pendant_wood.color.set(p.wood);
    if (matByName.mat_pendant_brass) matByName.mat_pendant_brass.color.set(p.brass);
    if (matByName.mat_pendant_iron) matByName.mat_pendant_iron.color.set(p.iron);
    if (matByName.mat_pendant_cord) matByName.mat_pendant_cord.color.set(p.cord);
    if (matByName.mat_pendant_filament) {
      matByName.mat_pendant_filament.color.set(gHex);
      setDayEmissive(matByName.mat_pendant_filament, gHex, 0.42);
      setNightEmissive(matByName.mat_pendant_filament, gHex, 2.15);
    }
  });

  // 1. Main bell shade (watertight thick profile) + inset warm cream reflector
  const shadeOuterGeo = makeLatheProfile([
    [0, L.yShadeTop + 0.006 * S],
    [L.rGallery * 0.96, L.yShadeTop + 0.004 * S],
    [L.rShade * 0.46, L.yShadeTop - L.shadeH * 0.06],
    [L.rShade * 0.72, L.yShadeTop - L.shadeH * 0.28],
    [L.rShade * 0.90, L.yShadeTop - L.shadeH * 0.62],
    [L.rShade * 0.99, L.yShadeRim + 0.022 * S],
    [L.rShade, L.yShadeRim + 0.004 * S],
    [L.rShade - 0.011 * S, L.yShadeRim - 0.006 * S],
    [L.rShade - 0.020 * S, L.yShadeRim + 0.012 * S],
    [L.rShade * 0.84, L.yShadeTop - L.shadeH * 0.60],
    [L.rShade * 0.66, L.yShadeTop - L.shadeH * 0.29],
    [L.rShade * 0.40, L.yShadeTop - L.shadeH * 0.11],
    [0, L.yShadeTop - 0.014 * S]
  ], 28);
  const shadeMesh = markNamedPart(makeMesh('pendant_shade_outer', shadeOuterGeo, matShade));
  animGroup.add(shadeMesh);
  shadeOuterGeo.dispose();

  const reflectorGeo = makeLatheProfile([
    [0, L.yShadeTop - 0.022 * S],
    [L.rShade * 0.36, L.yShadeTop - L.shadeH * 0.15],
    [L.rShade * 0.61, L.yShadeTop - L.shadeH * 0.34],
    [L.rShade * 0.80, L.yShadeTop - L.shadeH * 0.66],
    [L.rShade - 0.030 * S, L.yShadeRim + 0.014 * S],
    [L.rShade - 0.038 * S, L.yShadeRim + 0.020 * S],
    [L.rShade * 0.76, L.yShadeTop - L.shadeH * 0.66],
    [L.rShade * 0.57, L.yShadeTop - L.shadeH * 0.36],
    [0, L.yShadeTop - 0.030 * S]
  ], 24);
  const reflectorMesh = markNamedPart(makeMesh('pendant_shade_reflector', reflectorGeo, matReflector, false));
  animGroup.add(reflectorMesh);
  reflectorGeo.dispose();

  // Rolled brass rim band + decorative shoulder rivets
  const rimBandGeo = new THREE.TorusGeometry(L.rShade + 0.002 * S, 0.011 * S, 10, 28);
  const rimBand = markNamedPart(makeMesh('pendant_rim_band', rimBandGeo, matBrass));
  rimBand.rotation.x = Math.PI * 0.5;
  rimBand.position.set(0, L.yShadeRim + 0.004 * S, 0);
  animGroup.add(rimBand);
  rimBandGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
  const rRivetRing = L.rShade * 0.94;
  const yRivetRing = L.yShadeRim + L.shadeH * 0.24;
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rivet = makeMesh(`shade_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(Math.sin(ang) * rRivetRing, yRivetRing, Math.cos(ang) * rRivetRing);
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  // 2. Stepped brass heat-vent gallery + radial louver ribs + turned oak neck
  const galleryGeo = makeLatheProfile([
    [0, L.yShadeTop - 0.008 * S],
    [L.rGallery * 1.18, L.yShadeTop - 0.008 * S],
    [L.rGallery * 1.14, L.yShadeTop + 0.012 * S],
    [L.rGallery, L.yShadeTop + 0.016 * S],
    [L.rGallery * 0.96, L.yShadeTop + L.galleryH - 0.014 * S],
    [L.rGallery * 1.06, L.yShadeTop + L.galleryH - 0.008 * S],
    [L.rGallery * 0.82, L.yShadeTop + L.galleryH + 0.004 * S],
    [0, L.yShadeTop + L.galleryH + 0.004 * S]
  ], 24);
  const galleryMesh = markNamedPart(makeMesh('pendant_brass_gallery', galleryGeo, matBrass));
  animGroup.add(galleryMesh);
  galleryGeo.dispose();

  const galleryRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.galleryH * 0.64, 0.018 * S, 0.003 * S, 1, 2.5));
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const rib = makeMesh(`gallery_rib_${i + 1}`, galleryRibGeo, matIron);
    rib.position.set(
      Math.sin(ang) * (L.rGallery * 0.96),
      L.yShadeTop + L.galleryH * 0.50,
      Math.cos(ang) * (L.rGallery * 0.96)
    );
    rib.rotation.y = ang;
    animGroup.add(rib);
  }
  galleryRibGeo.dispose();

  const woodNeckGeo = makeLatheProfile([
    [0, L.yShadeTop + L.galleryH - 0.006 * S],
    [L.rGallery * 0.72, L.yShadeTop + L.galleryH - 0.004 * S],
    [L.rGallery * 0.84, L.yShadeTop + L.galleryH + L.woodNeckH * 0.30],
    [L.rGallery * 0.76, L.yShadeTop + L.galleryH + L.woodNeckH * 0.68],
    [L.rGallery * 0.46, L.yShadeTop + L.galleryH + L.woodNeckH * 0.94],
    [L.rGallery * 0.42, L.yShadeTop + L.galleryH + L.woodNeckH + 0.004 * S],
    [0, L.yShadeTop + L.galleryH + L.woodNeckH + 0.004 * S]
  ], 22);
  const woodNeckMesh = markNamedPart(makeMesh('pendant_wood_neck', woodNeckGeo, matWood));
  animGroup.add(woodNeckMesh);
  woodNeckGeo.dispose();

  const cordGripGeo = makeLatheProfile([
    [0, L.yCordBot - 0.028 * S],
    [0.026 * S, L.yCordBot - 0.026 * S],
    [0.022 * S, L.yCordBot - 0.006 * S],
    [0.015 * S, L.yCordBot + 0.012 * S],
    [0, L.yCordBot + 0.014 * S]
  ], 16);
  const cordGripMesh = markNamedPart(makeMesh('pendant_cord_grip', cordGripGeo, matBrass));
  animGroup.add(cordGripMesh);
  cordGripGeo.dispose();

  // 3. Asymmetric vintage brass pull-chain switch on +X side of gallery
  const switchBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.024 * S, 0.024 * S, 0.005 * S, 1, 2.6));
  const switchBody = markNamedPart(makeMesh('pendant_pull_switch', switchBodyGeo, matBrass));
  switchBody.position.set(L.rGallery + 0.010 * S, L.yShadeTop + L.galleryH * 0.48, 0);
  animGroup.add(switchBody);
  switchBodyGeo.dispose();

  const pullChainX = L.rGallery + 0.024 * S;
  const pullChainTopY = L.yShadeTop + L.galleryH * 0.42;
  const pullChainBotY = L.yShadeRim + 0.038 * S;
  const pullChainGeo = makeTaperedTube([
    [pullChainX, pullChainTopY, 0],
    [pullChainX + 0.010 * S, (pullChainTopY + pullChainBotY) * 0.55, 0.005 * S],
    [L.rShade * 0.96 + 0.022 * S, pullChainBotY, 0.008 * S]
  ], [0.0038 * S, 0.0038 * S, 0.0038 * S], 10, 6);
  const pullChainMesh = makeMesh('pendant_pull_chain', pullChainGeo, matBrass);
  animGroup.add(pullChainMesh);
  pullChainGeo.dispose();

  const pullKnobGeo = makeLatheProfile([
    [0, pullChainBotY - 0.028 * S],
    [0.011 * S, pullChainBotY - 0.024 * S],
    [0.014 * S, pullChainBotY - 0.012 * S],
    [0.009 * S, pullChainBotY + 0.002 * S],
    [0, pullChainBotY + 0.006 * S]
  ], 14);
  const pullKnob = markNamedPart(makeMesh('pendant_pull_knob', pullKnobGeo, matWood));
  pullKnob.position.set(L.rShade * 0.96 + 0.022 * S, 0, 0.008 * S);
  animGroup.add(pullKnob);
  pullKnobGeo.dispose();

  // 4. Front +Z embossed brass bakery emblem medallion + circular canvas decal
  const badgeGeo = makeLatheProfile([
    [0, -0.008 * S],
    [L.rBadge * 1.06, -0.008 * S],
    [L.rBadge * 1.08, 0.002 * S],
    [L.rBadge * 0.98, 0.008 * S],
    [0, 0.008 * S]
  ], 20);
  const badgeMesh = markNamedPart(makeMesh('bakery_badge_housing', badgeGeo, matBrass));
  badgeMesh.rotation.x = Math.PI * 0.5;
  badgeMesh.position.set(0, L.yShadeTop + L.galleryH * 0.48, L.rGallery + 0.004 * S);
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_bakery_badge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#3B2816';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    // Stylized golden croissant arc
    ctx2d.fillStyle = '#F2C14E';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy + 4, w * 0.22, Math.PI * 1.1, Math.PI * 1.9);
    ctx2d.quadraticCurveTo(cx, cy - 6, cx - w * 0.21, cy - 4);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF5DC';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BAKERY', cx, cy + w * 0.22, w * 0.68);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.28 });
  mountSurfaceDecal('bakery_badge_decal', badgeMesh, matBadgeDecal, [L.rBadge * 1.78, L.rBadge * 1.78], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Braided suspension cord + brass keeper rings + ceramic counterweight bob
  const cordGeo = makeTaperedTube([
    [0, L.yCordBot - 0.012 * S, 0],
    [0, L.yCordBot + L.dropLen * 0.5, 0],
    [0, L.yCanopyBot + 0.012 * S, 0]
  ], [L.rCord, L.rCord, L.rCord], 12, 10);
  const cordMesh = markNamedPart(makeMesh('pendant_braided_cord', cordGeo, matCord));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const yBob = L.yCordBot + L.dropLen * 0.56;
  const bobGeo = makeLatheProfile([
    [0, yBob - 0.036 * S],
    [0.014 * S, yBob - 0.032 * S],
    [0.026 * S, yBob - 0.012 * S],
    [0.028 * S, yBob + 0.008 * S],
    [0.016 * S, yBob + 0.030 * S],
    [0, yBob + 0.034 * S]
  ], 18);
  const bobMesh = markNamedPart(makeMesh('pendant_cord_bob', bobGeo, matShade));
  animGroup.add(bobMesh);
  bobGeo.dispose();

  const keeperRingGeo = new THREE.TorusGeometry(0.014 * S, 0.0042 * S, 8, 16);
  for (const [idx, yFrac] of [[1, 0.16], [2, 0.56 - 0.045 / Math.max(0.4, dropLength)], [3, 0.84]]) {
    const ring = makeMesh(`cord_keeper_ring_${idx}`, keeperRingGeo, matBrass);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.set(0, L.yCordBot + L.dropLen * yFrac, 0);
    animGroup.add(ring);
  }
  keeperRingGeo.dispose();

  // 6. Ceiling rose canopy (brass cup + turned oak rose + dark iron plate + top screws)
  const canopyCupGeo = makeLatheProfile([
    [0, L.yCanopyBot - 0.018 * S],
    [0.016 * S, L.yCanopyBot - 0.016 * S],
    [0.028 * S, L.yCanopyBot + 0.004 * S],
    [0.034 * S, L.yCanopyBot + 0.018 * S],
    [0, L.yCanopyBot + 0.018 * S]
  ], 16);
  const canopyCup = markNamedPart(makeMesh('canopy_brass_cup', canopyCupGeo, matBrass));
  animGroup.add(canopyCup);
  canopyCupGeo.dispose();

  const canopyWoodGeo = makeLatheProfile([
    [0, L.yCanopyBot + 0.010 * S],
    [L.rCanopy * 0.42, L.yCanopyBot + 0.012 * S],
    [L.rCanopy * 0.78, L.yCanopyBot + 0.028 * S],
    [L.rCanopy * 0.92, L.yCanopyBot + 0.052 * S],
    [L.rCanopy * 0.88, L.yCanopyBot + 0.064 * S],
    [0, L.yCanopyBot + 0.064 * S]
  ], 24);
  const canopyWood = markNamedPart(makeMesh('canopy_wood_rose', canopyWoodGeo, matWood));
  animGroup.add(canopyWood);
  canopyWoodGeo.dispose();

  const canopyPlateGeo = makeLatheProfile([
    [0, L.yCanopyBot + 0.056 * S],
    [L.rCanopy, L.yCanopyBot + 0.058 * S],
    [L.rCanopy * 1.02, L.yCanopyBot + L.canopyH - 0.006 * S],
    [L.rCanopy * 0.94, L.yCanopyBot + L.canopyH],
    [0, L.yCanopyBot + L.canopyH]
  ], 24);
  const canopyPlate = markNamedPart(makeMesh('canopy_ceiling_plate', canopyPlateGeo, matIron));
  animGroup.add(canopyPlate);
  canopyPlateGeo.dispose();

  const screwGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  for (let i = 0; i < 3; i++) {
    const ang = (i / 3) * Math.PI * 2;
    const screw = makeMesh(`canopy_screw_${i + 1}`, screwGeo, matBrass);
    screw.position.set(
      Math.sin(ang) * (L.rCanopy * 0.72),
      L.yCanopyBot + L.canopyH + 0.001 * S,
      Math.cos(ang) * (L.rCanopy * 0.72)
    );
    animGroup.add(screw);
  }
  screwGeo.dispose();

  // 7. Interior Edison ST64 bulb + glowing warm amber filament core
  const socketCupGeo = makeLatheProfile([
    [0, L.yShadeTop - 0.062 * S],
    [0.026 * S, L.yShadeTop - 0.060 * S],
    [0.030 * S, L.yShadeTop - 0.024 * S],
    [0.036 * S, L.yShadeTop - 0.004 * S],
    [0, L.yShadeTop - 0.004 * S]
  ], 18);
  const socketCup = markNamedPart(makeMesh('bulb_socket_cup', socketCupGeo, matBrass));
  animGroup.add(socketCup);
  socketCupGeo.dispose();

  const bulbGlassGeo = makeLatheProfile([
    [0, L.yBulbCenter - L.rBulb * 1.18],
    [L.rBulb * 0.56, L.yBulbCenter - L.rBulb * 1.06],
    [L.rBulb * 0.96, L.yBulbCenter - L.rBulb * 0.45],
    [L.rBulb, L.yBulbCenter + L.rBulb * 0.12],
    [L.rBulb * 0.68, L.yBulbCenter + L.rBulb * 0.78],
    [0.022 * S, L.yShadeTop - 0.056 * S],
    [0, L.yShadeTop - 0.056 * S]
  ], 20);
  const bulbGlass = markNamedPart(makeMesh('edison_bulb_glass', bulbGlassGeo, matGlass, false));
  animGroup.add(bulbGlass);
  bulbGlassGeo.dispose();

  const filamentLoopGeo = makeTaperedTube([
    [-L.rBulb * 0.24, L.yShadeTop - 0.058 * S, 0],
    [-L.rBulb * 0.34, L.yBulbCenter - L.rBulb * 0.32, 0],
    [0, L.yBulbCenter - L.rBulb * 0.62, 0],
    [L.rBulb * 0.34, L.yBulbCenter - L.rBulb * 0.32, 0],
    [L.rBulb * 0.24, L.yShadeTop - 0.058 * S, 0]
  ], [0.0042 * S, 0.0048 * S, 0.0052 * S, 0.0048 * S, 0.0042 * S], 14, 6);
  const filamentMesh = markNamedPart(makeMesh('edison_bulb_filament', filamentLoopGeo, matFilament, false));
  animGroup.add(filamentMesh);
  filamentLoopGeo.dispose();

  const glowCoreGeo = makeLatheProfile([
    [0, L.yBulbCenter - L.rBulb * 0.48],
    [L.rBulb * 0.28, L.yBulbCenter - L.rBulb * 0.20],
    [L.rBulb * 0.22, L.yBulbCenter + L.rBulb * 0.24],
    [0, L.yBulbCenter + L.rBulb * 0.42]
  ], 12);
  const glowCore = makeMesh('edison_bulb_glow_core', glowCoreGeo, matFilament, false);
  animGroup.add(glowCore);
  glowCoreGeo.dispose();

  // 8. Conditional brass wire bulb guard cage (structure knob)
  if (L.hasWireCage) {
    const cageUpperRingGeo = new THREE.TorusGeometry(L.rCageTop, 0.0072 * S, 8, 24);
    const cageUpperRing = markNamedPart(makeMesh('cage_upper_ring', cageUpperRingGeo, matBrass));
    cageUpperRing.rotation.x = Math.PI * 0.5;
    cageUpperRing.position.set(0, L.yShadeRim + 0.012 * S, 0);
    animGroup.add(cageUpperRing);
    cageUpperRingGeo.dispose();

    const cageLowerRingGeo = new THREE.TorusGeometry(L.rCageBot, 0.0068 * S, 8, 24);
    const cageLowerRing = markNamedPart(makeMesh('cage_lower_ring', cageLowerRingGeo, matBrass));
    cageLowerRing.rotation.x = Math.PI * 0.5;
    cageLowerRing.position.set(0, L.yCageBot + 0.032 * S, 0);
    animGroup.add(cageLowerRing);
    cageLowerRingGeo.dispose();

    const finialGeo = makeLatheProfile([
      [0, L.yCageBot - 0.022 * S],
      [0.011 * S, L.yCageBot - 0.016 * S],
      [0.018 * S, L.yCageBot - 0.002 * S],
      [0.014 * S, L.yCageBot + 0.012 * S],
      [0, L.yCageBot + 0.016 * S]
    ], 14);
    const finialMesh = markNamedPart(makeMesh('cage_bottom_finial', finialGeo, matBrass));
    animGroup.add(finialMesh);
    finialGeo.dispose();

    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2;
      const sx = Math.sin(ang);
      const cz = Math.cos(ang);
      const ribGeo = makeTaperedTube([
        [sx * L.rCageTop, L.yShadeRim + 0.020 * S, cz * L.rCageTop],
        [sx * (L.rCageTop * 1.03), L.yShadeRim - 0.030 * S, cz * (L.rCageTop * 1.03)],
        [sx * L.rCageBot, L.yCageBot + 0.032 * S, cz * L.rCageBot],
        [sx * 0.008 * S, L.yCageBot + 0.002 * S, cz * 0.008 * S]
      ], [0.0048 * S, 0.0046 * S, 0.0046 * S, 0.0044 * S], 12, 6);
      const cageRib = makeMesh(`cage_wire_rib_${i + 1}`, ribGeo, matBrass);
      animGroup.add(cageRib);
      ribGeo.dispose();
    }

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.022 * S, 0.018 * S, 0.003 * S, 1, 2.5));
    for (let i = 0; i < 3; i++) {
      const ang = (i / 3) * Math.PI * 2 + Math.PI / 6;
      const clip = makeMesh(`cage_rim_clip_${i + 1}`, clipGeo, matIron);
      clip.position.set(
        Math.sin(ang) * (L.rCageTop + 0.004 * S),
        L.yShadeRim + 0.016 * S,
        Math.cos(ang) * (L.rCageTop + 0.004 * S)
      );
      clip.rotation.y = ang;
      animGroup.add(clip);
    }
    clipGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.yCanopyBot + L.canopyH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.yBulbCenter, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_pendant_light',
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