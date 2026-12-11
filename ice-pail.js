// Asset: ice_pail | Pack: holiday | OpenPoly3D V1.0 Recipe
// Insulated tabletop ice pail with hollow double-walled chamber, hinged dome lid,
// swinging bail handle, chilled ice cubes, and side-clipped tongs.

export const meta = {
  id: 'ice_pail',
  name: 'Insulated Ice Pail',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table',
    clearanceRadius: 0.24,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_table', 'openable_container', 'beverage_chiller', 'customizable_colorway'],
  sceneTags: ['holiday', 'ice_pail', 'ice_bucket', 'barware', 'party', 'container', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the insulated ice pail chamber for chilled bottles or ice refills',
    top_stack: 'Top center of the closed dome lid for stacking coasters or small bar props',
    slot_1: 'Right-side rim hook for hanging ice tongs or a bar scoop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'copper_reserve', 'matte_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pailHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.30,
      min: 0.24,
      max: 0.40,
      step: 0.02
    },
    hasIceAndTongs: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Brushed Steel Ice Pail',
      values: { colorway: 'brushed_steel', accentColor: '', pailHeight: 0.30, hasIceAndTongs: true, openAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Matte Bucket',
      values: { colorway: 'matte_obsidian', accentColor: '', pailHeight: 0.24, hasIceAndTongs: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Copper Reserve Pail',
      values: { colorway: 'copper_reserve', accentColor: '', pailHeight: 0.40, hasIceAndTongs: true, openAmount: 0.65, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Lounge LED Chill Pail',
      values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', pailHeight: 0.32, hasIceAndTongs: true, openAmount: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Empty Copper Pail',
      values: { colorway: 'copper_reserve', accentColor: '#FF9E2C', pailHeight: 0.36, hasIceAndTongs: false, openAmount: 0.0, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'champagne_flute_pair',
    'bar_cocktail_shaker',
    'festive_serving_tray',
    'brass_wine_cooler_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'copper_reserve', 'matte_obsidian'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pailHeight = clamp(options.pailHeight, 0.24, 0.40, 0.30);
  const hasIceAndTongs = options.hasIceAndTongs !== undefined ? Boolean(options.hasIceAndTongs) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, pailHeight, hasIceAndTongs, openAmount, nightMode, scale: scaleVal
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
    brushed_steel:  { body: '#C4CDD6', trim: '#D4A24C', grip: '#323842', liner: '#AEB8C4', glow: '#00E5FF', bodyRough: 0.28, bodyMetal: 0.56, bodyHdr: 0.90 },
    copper_reserve: { body: '#C67B52', trim: '#E5BC68', grip: '#4A3122', liner: '#C0C8D0', glow: '#FF9E2C', bodyRough: 0.26, bodyMetal: 0.58, bodyHdr: 0.92 },
    matte_obsidian: { body: '#343B46', trim: '#D4A24C', grip: '#23272E', liner: '#9EA8B4', glow: '#00E5FF', bodyRough: 0.46, bodyMetal: 0.20, bodyHdr: 0.38 }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyH = pailHeight * S;
  const baseH = 0.028 * S;
  const rimY = baseH + bodyH;
  const rBase = 0.104 * S;
  const rBot = 0.098 * S;
  const rTop = 0.118 * S;
  const wallT = 0.014 * S;
  const rInnerBot = rBot - wallT;
  const rInnerTop = rTop - wallT;
  const innerFloorY = baseH + 0.024 * S;
  const innerH = rimY - innerFloorY;
  const rLid = rTop + 0.008 * S;
  const lidH = 0.044 * S;
  const knobH = 0.036 * S;
  const lugY = rimY - 0.042 * S;
  const lugX = rTop + 0.012 * S;
  const bailH = (rimY - lugY) + lidH + 0.056 * S;
  const handleTiltRad = 0.54 + openAmount * 0.44;
  const emblemSize = 0.088 * S;
  const tongsAngle = -Math.PI * 0.32;
  const tongsX = Math.cos(tongsAngle) * (rTop + 0.016 * S);
  const tongsZ = Math.sin(tongsAngle) * (rTop + 0.016 * S);

  const L = strictLayout({
    S, bodyH, baseH, rimY, rBase, rBot, rTop, wallT, rInnerBot, rInnerTop,
    innerFloorY, innerH, rLid, lidH, knobH, lugY, lugX, bailH, handleTiltRad,
    emblemSize, tongsAngle, tongsX, tongsZ
  });

  const matBody = makeMat('mat_pail_body', 'primary_surface', {
    color: pal.body,
    roughness: pal.bodyRough,
    metalness: pal.bodyMetal,
    hdrMetalness: pal.bodyHdr,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_pail_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGrip = makeMat('mat_pail_grip', 'secondary_trim', {
    color: pal.grip,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matLiner = makeMat('mat_pail_liner', 'secondary_trim', {
    color: pal.liner,
    roughness: 0.38,
    metalness: 0.50,
    hdrMetalness: 0.80
  });
  const matIce = makeMat('mat_pail_ice', 'glass_clear', {
    color: '#D6F2FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.78,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matFrost = makeMat('mat_pail_frost', 'stone_mineral', {
    color: '#E6F6FF',
    roughness: 0.42,
    metalness: 0.04
  });
  const matGlow = makeMat('mat_pail_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pail_body) {
      matByName.mat_pail_body.color.set(p.body);
      setBasePbr(matByName.mat_pail_body, { roughness: p.bodyRough, metalness: p.bodyMetal, hdrMetalness: p.bodyHdr });
    }
    if (matByName.mat_pail_trim) matByName.mat_pail_trim.color.set(p.trim);
    if (matByName.mat_pail_grip) matByName.mat_pail_grip.color.set(p.grip);
    if (matByName.mat_pail_liner) matByName.mat_pail_liner.color.set(p.liner);
    if (matByName.mat_pail_glow) {
      matByName.mat_pail_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pail_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_pail_glow, gHex, 1.45);
    }
  });

  const radSeg = lodSeg(24, 16);

  // Coaster base plinth + localized LED ring
  const baseGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.94, 0],
    [L.rBase, 0.006 * S],
    [L.rBase, L.baseH * 0.62],
    [L.rBase - 0.005 * S, L.baseH],
    [0, L.baseH]
  ], radSeg);
  const baseMesh = markNamedPart(makeMesh('pail_base_plinth', baseGeo, matGrip));
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const ledRingGeo = makeLatheProfile([
    [0, L.baseH - 0.004 * S],
    [L.rBot + 0.004 * S, L.baseH - 0.004 * S],
    [L.rBot + 0.005 * S, L.baseH + 0.002 * S],
    [L.rBot + 0.003 * S, L.baseH + 0.005 * S],
    [0, L.baseH + 0.005 * S]
  ], radSeg);
  const ledRing = markNamedPart(makeMesh('pail_led_ring', ledRingGeo, matGlow, false));
  animGroup.add(ledRing);
  ledRingGeo.dispose();

  // Hollow double-walled insulated pail body
  const bodyGeo = makeLatheProfile([
    [0, L.baseH - 0.003 * S],
    [L.rBot * 0.90, L.baseH - 0.003 * S],
    [L.rBot, L.baseH + 0.010 * S],
    [L.rBot + (L.rTop - L.rBot) * 0.45, L.baseH + L.bodyH * 0.45],
    [L.rTop - 0.002 * S, L.rimY - 0.014 * S],
    [L.rTop + 0.006 * S, L.rimY - 0.005 * S],
    [L.rTop + 0.004 * S, L.rimY],
    [L.rInnerTop + 0.003 * S, L.rimY],
    [L.rInnerTop, L.rimY - 0.008 * S],
    [L.rInnerBot, L.innerFloorY + 0.008 * S],
    [L.rInnerBot * 0.88, L.innerFloorY],
    [0, L.innerFloorY]
  ], radSeg);
  const bodyMesh = markNamedPart(makeMesh('pail_body', bodyGeo, matBody));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Interior meltwater strainer grate + center tab
  const grateGeo = makeLatheProfile([
    [0, L.innerFloorY + 0.004 * S],
    [L.rInnerBot - 0.004 * S, L.innerFloorY + 0.004 * S],
    [L.rInnerBot - 0.003 * S, L.innerFloorY + 0.012 * S],
    [0, L.innerFloorY + 0.012 * S]
  ], lodSeg(18, 12));
  const grateMesh = markNamedPart(makeMesh('pail_melt_grate', grateGeo, matLiner));
  animGroup.add(grateMesh);
  grateGeo.dispose();

  const grateTabGeo = makeRoundedBox(0.018 * S, 0.014 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const grateTab = makeMesh('pail_grate_tab', grateTabGeo, matTrim);
  grateTab.position.set(0, L.innerFloorY + 0.016 * S, 0);
  animGroup.add(grateTab);
  grateTabGeo.dispose();

  // Upper and lower metallic rib bands (stepped proud >= 0.006 * S)
  const rBandLow = L.rBot + (L.rTop - L.rBot) * 0.16;
  const bandLowGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [rBandLow - 0.004 * S, L.baseH + L.bodyH * 0.13],
    [rBandLow + 0.006 * S, L.baseH + L.bodyH * 0.14],
    [rBandLow + 0.006 * S, L.baseH + L.bodyH * 0.19],
    [rBandLow - 0.004 * S, L.baseH + L.bodyH * 0.20]
  ], radSeg));
  animGroup.add(makeMesh('pail_band_lower', bandLowGeo, matTrim));
  bandLowGeo.dispose();

  const rBandHigh = L.rBot + (L.rTop - L.rBot) * 0.82;
  const bandHighGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [rBandHigh - 0.004 * S, L.baseH + L.bodyH * 0.79],
    [rBandHigh + 0.006 * S, L.baseH + L.bodyH * 0.80],
    [rBandHigh + 0.006 * S, L.baseH + L.bodyH * 0.85],
    [rBandHigh - 0.004 * S, L.baseH + L.bodyH * 0.86]
  ], radSeg));
  animGroup.add(makeMesh('pail_band_upper', bandHighGeo, matTrim));
  bandHighGeo.dispose();

  // Twin side handle lugs + domed rivets
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.032 * S, 0.028 * S, 0.007 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const lug = markNamedPart(makeMesh(`pail_lug_${side}`, lugGeo, matTrim));
    lug.position.set(sx * (L.rTop - 0.002 * S), L.lugY, 0);
    animGroup.add(lug);

    const rivet = makeMesh(`pail_lug_rivet_${side}`, rivetGeo, matBody);
    rivet.position.set(sx * (L.rTop + 0.012 * S), L.lugY, 0);
    animGroup.add(rivet);
  }
  lugGeo.dispose();

  // Rear hinge knuckle assembly + rear specification badge (back-3/4 detail)
  const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.036 * S, 0.022 * S, 0.006 * S, 1, 2.5));
  const hingeBase = markNamedPart(makeMesh('pail_hinge_base', hingeBaseGeo, matTrim));
  hingeBase.position.set(0, L.rimY - 0.020 * S, -(L.rTop - 0.002 * S));
  animGroup.add(hingeBase);
  hingeBaseGeo.dispose();

  const hingePinGeo = makeLatheProfile([
    [0, -0.032 * S],
    [0.009 * S, -0.032 * S],
    [0.009 * S, 0.032 * S],
    [0, 0.032 * S]
  ], lodSeg(12, 8));
  const hingePin = makeMesh('pail_hinge_pin', hingePinGeo, matTrim);
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.rimY, -L.rTop - 0.004 * S);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  for (const sx of [-1, 1]) {
    const hRivet = makeMesh(`pail_hinge_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBody);
    hRivet.position.set(sx * 0.019 * S, L.rimY - 0.024 * S, -(L.rTop + 0.008 * S));
    animGroup.add(hRivet);
  }
  rivetGeo.dispose();

  const rearBadgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.026 * S, 0.010 * S, 0.003 * S, 1, 2.4));
  const rearBadge = makeMesh('pail_rear_badge', rearBadgeGeo, matTrim);
  rearBadge.position.set(0, L.baseH + L.bodyH * 0.46, -(L.rBot + (L.rTop - L.rBot) * 0.46 + 0.002 * S));
  animGroup.add(rearBadge);
  rearBadgeGeo.dispose();

  // Front circular emblem decal
  const matEmblem = makeCanvasDecal('mat_pail_emblem', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2530';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5BC68';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#8FD3F4';
    ctx2d.lineWidth = 5;
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.38);
      ctx2d.lineTo(w * 0.5 + Math.cos(a) * 32, h * 0.38 + Math.sin(a) * 32);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ICE', w * 0.5, h * 0.64, w * 0.62);
    ctx2d.fillStyle = '#E5BC68';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('RESERVE', w * 0.5, h * 0.80, w * 0.56);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('pail_front_emblem', bodyMesh, matEmblem, [L.emblemSize, L.emblemSize], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.004 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Swinging bail handle (tilts forward +Z around +X, clear of lid opening -X)
  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.lugY, 0], {
    role: 'bail_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 85] },
    defaultOpenRatio: openAmount
  }));
  const handleOffset = makeOffsetGroup(handlePivot, 'handle_swing_offset', { rot: [L.handleTiltRad, 0, 0] });

  const bailPts = [];
  const bailSteps = 12;
  const rBailX = L.lugX + 0.008 * S;
  for (let i = 0; i <= bailSteps; i++) {
    const t = i / bailSteps;
    const ang = Math.PI * (1 - t);
    const px = i === 0 ? -L.lugX + 0.004 * S : (i === bailSteps ? L.lugX - 0.004 * S : Math.cos(ang) * rBailX);
    const py = i === 0 || i === bailSteps ? 0 : Math.sin(ang) * L.bailH;
    bailPts.push([px, py, 0]);
  }
  const bailGeo = makeTaperedTube(bailPts, 0.0075 * S, lodSeg(20, 14), lodSeg(10, 8), {
    profile: 'round', capEnds: true
  });
  const bailBar = markNamedPart(makeMesh('pail_bail_bar', bailGeo, matTrim));
  handleOffset.add(bailBar);
  bailGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, -0.044 * S],
    [0.011 * S, -0.044 * S],
    [0.014 * S, -0.022 * S],
    [0.015 * S, 0],
    [0.014 * S, 0.022 * S],
    [0.011 * S, 0.044 * S],
    [0, 0.044 * S]
  ], lodSeg(14, 10));
  const bailGrip = markNamedPart(makeMesh('pail_bail_grip', gripGeo, matGrip));
  bailGrip.rotation.z = Math.PI * 0.5;
  bailGrip.position.set(0, L.bailH, 0);
  handleOffset.add(bailGrip);
  gripGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, -0.006 * S],
    [0.0125 * S, -0.006 * S],
    [0.0125 * S, 0.006 * S],
    [0, 0.006 * S]
  ], lodSeg(12, 8));
  for (const sx of [-1, 1]) {
    const collar = makeMesh(`pail_bail_collar_${sx > 0 ? 'l' : 'r'}`, collarGeo, matTrim);
    collar.rotation.z = Math.PI * 0.5;
    collar.position.set(sx * 0.046 * S, L.bailH, 0);
    handleOffset.add(collar);
  }
  collarGeo.dispose();

  // Articulated hollow dome lid (pivots at rear rim Z = -rTop, opens upward around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.rimY, -L.rTop], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidGeo = makeLatheProfile([
    [0, L.lidH - 0.010 * S],
    [L.rInnerTop * 0.72, L.lidH - 0.012 * S],
    [L.rInnerTop - 0.005 * S, 0.004 * S],
    [L.rInnerTop - 0.003 * S, -0.007 * S],
    [L.rLid - 0.004 * S, -0.007 * S],
    [L.rLid, 0.002 * S],
    [L.rLid - 0.003 * S, 0.014 * S],
    [L.rLid * 0.84, 0.022 * S],
    [L.rLid * 0.78, 0.032 * S],
    [L.rLid * 0.36, L.lidH],
    [0, L.lidH]
  ], radSeg);
  const lidMesh = markNamedPart(makeMesh('pail_lid_dome', lidGeo, matBody));
  lidMesh.position.set(0, 0, L.rTop);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rLid - 0.006 * S, 0.001 * S],
    [L.rLid + 0.004 * S, 0.002 * S],
    [L.rLid + 0.004 * S, 0.011 * S],
    [L.rLid - 0.006 * S, 0.012 * S]
  ], radSeg));
  const lidRing = makeMesh('pail_lid_rim_ring', lidRingGeo, matTrim);
  lidRing.position.set(0, 0, L.rTop);
  lidOffset.add(lidRing);
  lidRingGeo.dispose();

  const knobCollarGeo = makeLatheProfile([
    [0, L.lidH - 0.004 * S],
    [0.026 * S, L.lidH - 0.004 * S],
    [0.022 * S, L.lidH + 0.008 * S],
    [0, L.lidH + 0.008 * S]
  ], lodSeg(16, 10));
  const knobCollar = makeMesh('pail_lid_knob_collar', knobCollarGeo, matGrip);
  knobCollar.position.set(0, 0, L.rTop);
  lidOffset.add(knobCollar);
  knobCollarGeo.dispose();

  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.lidH + 0.005 * S],
    [0.012 * S, L.lidH + 0.005 * S],
    [0.010 * S, L.lidH + 0.016 * S],
    [0.026 * S, L.lidH + 0.024 * S],
    [0.028 * S, L.lidH + 0.032 * S],
    [0.018 * S, L.lidH + L.knobH],
    [0, L.lidH + L.knobH]
  ], lodSeg(16, 12)));
  const lidKnob = markNamedPart(makeMesh('pail_lid_knob', knobGeo, matTrim));
  lidKnob.position.set(0, 0, L.rTop);
  lidOffset.add(lidKnob);
  knobGeo.dispose();

  const finialCapGeo = makeLatheProfile([
    [0, L.lidH + L.knobH - 0.003 * S],
    [0.014 * S, L.lidH + L.knobH - 0.003 * S],
    [0.011 * S, L.lidH + L.knobH + 0.004 * S],
    [0, L.lidH + L.knobH + 0.005 * S]
  ], lodSeg(14, 10));
  const finialCap = makeMesh('pail_lid_finial_cap', finialCapGeo, matGlow, false);
  finialCap.position.set(0, 0, L.rTop);
  lidOffset.add(finialCap);
  finialCapGeo.dispose();

  const lidTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.010 * S, 0.024 * S, 0.004 * S, 1, 2.4));
  const lidTab = markNamedPart(makeMesh('pail_lid_tab', lidTabGeo, matTrim));
  lidTab.position.set(0, 0.004 * S, L.rTop + L.rLid + 0.008 * S);
  lidOffset.add(lidTab);
  lidTabGeo.dispose();

  const lidStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.014 * S, 0.030 * S, 0.004 * S, 1, 2.4));
  const lidStrap = makeMesh('pail_lid_hinge_strap', lidStrapGeo, matTrim);
  lidStrap.position.set(0, 0.008 * S, 0.010 * S);
  lidOffset.add(lidStrap);
  lidStrapGeo.dispose();

  // Optional chilled ice cubes, frost bed, condensation droplets & side-clipped ice tongs
  if (hasIceAndTongs) {
    const iceBedY = L.rimY - 0.068 * S;
    const frostBedGeo = makeSmoothBlob(L.rInnerTop * 0.78, {
      wSeg: 14, hSeg: 10, amp: 0.07, freq: 3.2, scaleX: 1.0, scaleY: 0.36, scaleZ: 1.0, seed: 19
    });
    const frostBed = markNamedPart(makeMesh('pail_ice_bed', frostBedGeo, matFrost));
    frostBed.position.set(0, iceBedY, 0);
    animGroup.add(frostBed);
    frostBedGeo.dispose();

    const cubeSize = 0.036 * S;
    const cubeGeo = makeRoundedBox(cubeSize, cubeSize, cubeSize, 0.007 * S, 2, 2.25);
    const cubeOffsets = [
      [-0.042, 0.018, 0.024],
      [0.038, 0.020, 0.030],
      [-0.010, 0.028, -0.038],
      [0.044, 0.016, -0.026],
      [-0.044, 0.015, -0.024],
      [0.006, 0.038, 0.004],
      [-0.024, 0.034, 0.036],
      [0.022, 0.032, -0.010]
    ];
    for (let i = 0; i < cubeOffsets.length; i++) {
      const [cx, cy, cz] = cubeOffsets[i];
      const cube = makeMesh(`pail_ice_cube_${i + 1}`, cubeGeo, matIce, false);
      cube.position.set(cx * S, iceBedY + cy * S, cz * S);
      cube.rotation.set((rand() - 0.5) * 0.65, rand() * Math.PI, (rand() - 0.5) * 0.65);
      animGroup.add(cube);
    }
    cubeGeo.dispose();

    // Side-clipped ice tongs on right-front rim
    const tongsHost = makeOffsetGroup(animGroup, 'pail_tongs_mount', {
      rot: [0, -L.tongsAngle + Math.PI * 0.5, 0],
      pos: [L.tongsX, L.lugY, L.tongsZ]
    });

    const hookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.016 * S, 0.024 * S, 0.004 * S, 1, 2.4));
    const hook = markNamedPart(makeMesh('pail_tongs_hook', hookGeo, matTrim));
    hook.position.set(0, 0.004 * S, -0.008 * S);
    tongsHost.add(hook);
    hookGeo.dispose();

    const tongsLen = Math.min(L.bodyH * 0.68, 0.19 * S);
    const tongsArchGeo = makeTaperedTube([
      [-0.013 * S, -0.018 * S, 0.006 * S],
      [-0.014 * S, 0.006 * S, 0.006 * S],
      [0, 0.018 * S, 0.006 * S],
      [0.014 * S, 0.006 * S, 0.006 * S],
      [0.013 * S, -0.018 * S, 0.006 * S]
    ], 0.0045 * S, 14, 8, { profile: 'strap', aspect: 0.45, normalHint: [0, 0, 1], capEnds: true });
    tongsHost.add(markNamedPart(makeMesh('pail_tongs_arch', tongsArchGeo, matLiner)));
    tongsArchGeo.dispose();

    const clawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.024 * S, 0.012 * S, 0.004 * S, 1, 2.4));
    for (const sx of [-1, 1]) {
      const armTag = sx > 0 ? 'a' : 'b';
      const armGeo = makeTaperedTube([
        [sx * 0.013 * S, -0.014 * S, 0.006 * S],
        [sx * 0.016 * S, -tongsLen * 0.50, 0.008 * S],
        [sx * 0.018 * S, -tongsLen, 0.008 * S]
      ], 0.0045 * S, 10, 8, { profile: 'strap', aspect: 0.45, normalHint: [0, 0, 1], capEnds: true });
      tongsHost.add(makeMesh(`pail_tongs_arm_${armTag}`, armGeo, matLiner));
      armGeo.dispose();

      const claw = makeMesh(`pail_tongs_claw_${armTag}`, clawGeo, matTrim);
      claw.position.set(sx * 0.014 * S, -tongsLen - 0.008 * S, 0.008 * S);
      claw.rotation.z = sx * 0.22;
      tongsHost.add(claw);
    }
    clawGeo.dispose();

    // Subtle chilled condensation droplets on upper body
    const dropGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
    const dropSpecs = [
      [0.42, 0.68], [-0.55, 0.56], [1.18, 0.72], [-1.35, 0.62]
    ];
    for (let i = 0; i < dropSpecs.length; i++) {
      const [az, hFrac] = dropSpecs[i];
      const rAtH = L.rBot + (L.rTop - L.rBot) * hFrac;
      const drop = makeMesh(`pail_condensation_${i + 1}`, dropGeo, matIce, false);
      drop.position.set(Math.sin(az) * (rAtH + 0.001 * S), L.baseH + L.bodyH * hFrac, Math.cos(az) * (rAtH + 0.001 * S));
      drop.scale.set(0.85, 1.35, 0.65);
      animGroup.add(drop);
    }
    dropGeo.dispose();
  }

  // Standard sockets & collider
  addSocket('interior_socket', animGroup, [0, L.innerFloorY + L.innerH * 0.52, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.knobH, L.rTop], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.tongsX, L.lugY, L.tongsZ], [0, -L.tongsAngle + Math.PI * 0.5, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_ice_pail_body',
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