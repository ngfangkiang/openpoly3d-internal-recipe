// Asset: space_flag_pole | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Role: Planetary exploration flag pole with telescoping mast, rigid crossbar, skinned flag, beacon & optional solar telemetry
// Rig: static_diorama (flag_pivot -> flag_1..4_bone skinned banner, core_pivot rotary beacon)

export const meta = {
  id: 'space_flag_pole',
  name: 'Space Mission Flag Pole',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_beacon', 'customizable_colorway', 'night_illuminated'],
  sceneTags: ['space', 'flag', 'pole', 'lunar', 'colony', 'beacon', 'signage', 'scifi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown finial mount for attaching small orbital sensors or marker badges',
    beacon_fx: 'Masthead telemetry beacon core for pulsing signal or hologram VFX',
    slot_1: 'Anchor base deck pad for placing small lunar rock samples or battery cells'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'apollo_white',
      options: ['apollo_white', 'mars_expedition', 'deep_void']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.8,
      min: 2.2,
      max: 3.6,
      step: 0.1
    },
    hasSolarTelemetry: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasLunarBase: {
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
      label: 'Apollo Lunar Flag',
      values: { colorway: 'apollo_white', accentColor: '', poleHeight: 2.8, hasSolarTelemetry: true, hasLunarBase: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Deck Marker',
      values: { colorway: 'deep_void', accentColor: '', poleHeight: 2.2, hasSolarTelemetry: false, hasLunarBase: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Mars Relay Flag',
      values: { colorway: 'mars_expedition', accentColor: '', poleHeight: 3.6, hasSolarTelemetry: true, hasLunarBase: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Orbital Night Beacon',
      values: { colorway: 'deep_void', accentColor: '#00E5FF', poleHeight: 3.0, hasSolarTelemetry: true, hasLunarBase: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Field Expedition Pole',
      values: { colorway: 'mars_expedition', accentColor: '#FF9E2C', poleHeight: 2.6, hasSolarTelemetry: false, hasLunarBase: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'lunar_comm_relay_beacon',
    'space_colony_supply_crate',
    'portable_solar_generator',
    'planetary_survey_tripod'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeSmoothBlob, makeTaperedTube, makeSubdividedSheet, makeFaceted,
    bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal, bindAutoSkinByAxis,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['apollo_white', 'mars_expedition', 'deep_void'], 'apollo_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 2.2, 3.6, 2.8);
  const hasSolarTelemetry = options.hasSolarTelemetry !== undefined ? Boolean(options.hasSolarTelemetry) : true;
  const hasLunarBase = options.hasLunarBase !== undefined ? Boolean(options.hasLunarBase) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, poleHeight, hasSolarTelemetry, hasLunarBase, nightMode, scale: scaleVal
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
    apollo_white: {
      hull: '#E6ECF3',
      trim: '#424B59',
      foil: '#D4A24C',
      flagBg: '#2F6FD6',
      flagStripe: '#D9434E',
      flagInk: '#FFF6E5',
      glow: '#00E5FF',
      regolith: '#7A828E',
      flagTint: '#FFFFFF'
    },
    mars_expedition: {
      hull: '#E5D7C3',
      trim: '#3D424B',
      foil: '#D68232',
      flagBg: '#B83945',
      flagStripe: '#F0BC42',
      flagInk: '#FFF4E0',
      glow: '#FF9E2C',
      regolith: '#8A634C',
      flagTint: '#FFF5EB'
    },
    deep_void: {
      hull: '#586273',
      trim: '#2A313D',
      foil: '#B8C4D0',
      flagBg: '#24365E',
      flagStripe: '#00C8E6',
      flagInk: '#EAF4FF',
      glow: '#00E5FF',
      regolith: '#4F5663',
      flagTint: '#EBF4FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.apollo_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const poleH = poleHeight * S;
  const baseH = 0.24 * S;
  const rBase = 0.21 * S;
  const rMastLower = 0.056 * S;
  const rMastMid = 0.044 * S;
  const rMastUpper = 0.034 * S;
  const stage1TopY = baseH + (poleH - baseH) * 0.38;
  const stage2TopY = baseH + (poleH - baseH) * 0.72;
  const crownY = poleH;
  const beaconH = 0.16 * S;
  const finialTopY = crownY + beaconH + 0.14 * S;
  const flagW = 1.06 * S;
  const flagH = 0.64 * S;
  const flagTopY = crownY - 0.11 * S;
  const rCrossbar = 0.019 * S;
  const telemetryY = stage1TopY + (stage2TopY - stage1TopY) * 0.42;
  const legSpread = 0.48 * S;
  const rFoot = 0.088 * S;
  const rDish = 0.135 * S;

  const L = strictLayout({
    S, poleH, baseH, rBase, rMastLower, rMastMid, rMastUpper,
    stage1TopY, stage2TopY, crownY, beaconH, finialTopY,
    flagW, flagH, flagTopY, rCrossbar, telemetryY,
    legSpread, rFoot, rDish, hasSolarTelemetry, hasLunarBase
  });

  const matHull = makeMat('mat_pole_hull', 'primary_surface', {
    color: pal.hull,
    roughness: 0.44,
    metalness: 0.08,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_pole_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84,
    microTexture: true,
    microKind: 'metal'
  });
  const matFoil = makeMat('mat_pole_foil', 'metal_hardware', {
    color: pal.foil,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal'
  });
  const matRegolith = makeMat('mat_pole_regolith', 'stone_mineral', {
    color: pal.regolith,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matSolar = makeMat('mat_pole_solar', 'glass_clear', {
    color: '#1A2D54',
    roughness: 0.12,
    metalness: 0.36,
    hdrMetalness: 0.65
  });
  const matBeaconGlass = makeMat('mat_pole_beacon_glass', 'glass_clear', {
    color: '#8FD3F4',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.40,
    depthWrite: false
  });
  const matBeaconCore = makeMat('mat_pole_beacon_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matCable = makeMat('mat_pole_cable', 'secondary_trim', {
    color: '#2B303A',
    roughness: 0.68,
    metalness: 0.06,
    microTexture: true,
    microKind: 'rubber'
  });

  const matFlagCloth = makeCanvasDecal('mat_pole_flag_cloth', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.flagBg;
    ctx2d.fillRect(0, 0, w, h);

    // Subtle fabric weave bands
    ctx2d.fillStyle = 'rgba(255,255,255,0.06)';
    for (let y = 0; y < h; y += 16) {
      ctx2d.fillRect(0, y, w, 4);
    }

    // Horizontal mission stripes on lower third
    ctx2d.fillStyle = pal.flagStripe;
    ctx2d.fillRect(0, h * 0.68, w, h * 0.11);
    ctx2d.fillStyle = pal.flagInk;
    ctx2d.fillRect(0, h * 0.81, w, h * 0.06);

    // Hoist-side reinforcement band
    ctx2d.fillStyle = pal.flagInk;
    ctx2d.fillRect(0, 0, w * 0.055, h);

    // Orbital emblem ring + planet + trajectory arc
    const cx = w * 0.36;
    const cy = h * 0.36;
    const rOrb = h * 0.22;
    ctx2d.strokeStyle = pal.flagInk;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOrb, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.flagStripe;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOrb * 0.56, 0, Math.PI * 2);
    ctx2d.fill();

    // Orbit slash
    ctx2d.strokeStyle = pal.flagInk;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.ellipse(cx, cy, rOrb * 1.45, rOrb * 0.42, -0.35, 0, Math.PI * 2);
    ctx2d.stroke();

    // 4-point star next to emblem
    const sx = w * 0.72;
    const sy = h * 0.30;
    const sr = h * 0.13;
    ctx2d.fillStyle = pal.flagInk;
    ctx2d.beginPath();
    ctx2d.moveTo(sx, sy - sr);
    ctx2d.lineTo(sx + sr * 0.28, sy - sr * 0.28);
    ctx2d.lineTo(sx + sr, sy);
    ctx2d.lineTo(sx + sr * 0.28, sy + sr * 0.28);
    ctx2d.lineTo(sx, sy + sr);
    ctx2d.lineTo(sx - sr * 0.28, sy + sr * 0.28);
    ctx2d.lineTo(sx - sr, sy);
    ctx2d.lineTo(sx - sr * 0.28, sy - sr * 0.28);
    ctx2d.closePath();
    ctx2d.fill();

    // Mission code text
    ctx2d.fillStyle = pal.flagInk;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SECTOR 09', w * 0.72, h * 0.52, w * 0.44);
  }, {
    width: 512,
    height: 256,
    roughness: 0.82,
    metalness: 0.02,
    transparent: false
  });

  const matBasePlateDecal = makeCanvasDecal('mat_pole_base_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A35';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.foil;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BASE-09', w * 0.5, h * 0.38, w - 32);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('BEACON ACTIVE', w * 0.5, h * 0.70, w - 32);
  }, {
    width: 256,
    height: 128,
    roughness: 0.32,
    metalness: 0.20,
    transparent: false,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.apollo_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pole_hull) matByName.mat_pole_hull.color.set(p.hull);
    if (matByName.mat_pole_trim) matByName.mat_pole_trim.color.set(p.trim);
    if (matByName.mat_pole_foil) matByName.mat_pole_foil.color.set(p.foil);
    if (matByName.mat_pole_regolith) matByName.mat_pole_regolith.color.set(p.regolith);
    if (matByName.mat_pole_flag_cloth) matByName.mat_pole_flag_cloth.color.set(p.flagTint);
    if (matByName.mat_pole_beacon_core) {
      matByName.mat_pole_beacon_core.color.set(gHex);
      setDayEmissive(matByName.mat_pole_beacon_core, gHex, 0.28);
      setNightEmissive(matByName.mat_pole_beacon_core, gHex, 1.55);
    }
    if (matByName.mat_pole_base_plate) {
      setDayEmissive(matByName.mat_pole_base_plate, gHex, 0.08);
      setNightEmissive(matByName.mat_pole_base_plate, gHex, 0.65);
    }
  });

  const baseGroup = [];

  // ---- 1. Anchor Plinth & Stabilizer Base ----
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBase, 0],
    [L.rBase, 0.045 * S],
    [L.rBase * 0.86, 0.085 * S],
    [L.rBase * 0.74, L.baseH * 0.72],
    [L.rBase * 0.56, L.baseH],
    [0, L.baseH]
  ], lodSeg(16, 10)));
  const plinthMesh = markNamedPart(makeMesh('pole_anchor_plinth', plinthGeo, matTrim));
  animGroup.add(plinthMesh);
  baseGroup.push(plinthMesh);
  plinthGeo.dispose();

  const hexPts = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    hexPts.push([Math.cos(a) * L.rBase * 0.80, Math.sin(a) * L.rBase * 0.80]);
  }
  const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.055 * S, 0.010 * S, {
    axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 2
  }));
  const flangeMesh = markNamedPart(makeMesh('pole_base_flange', flangeGeo, matHull));
  flangeMesh.position.set(0, 0.075 * S, 0);
  animGroup.add(flangeMesh);
  baseGroup.push(flangeMesh);
  flangeGeo.dispose();

  // Front telemetry status housing on base
  const badgeBoxGeo = makeRecessedPanel(0.16 * S, 0.095 * S, 0.065 * S, 0.014 * S, 0.016 * S, 0.008 * S, { upAxis: '+z' });
  const badgeBox = markNamedPart(makeMesh('pole_base_status_panel', badgeBoxGeo, matTrim));
  badgeBox.position.set(0, L.baseH * 0.58, L.rBase * 0.72);
  animGroup.add(badgeBox);
  badgeBoxGeo.dispose();

  mountSurfaceDecal('pole_base_plate_decal', badgeBox, matBasePlateDecal, [0.125 * S, 0.062 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.014 * S,
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  if (L.hasLunarBase) {
    const moundGeo = makeSmoothBlob(L.rBase * 1.12, {
      wSeg: 14, hSeg: 8, amp: 0.07, freq: 3.2, scaleX: 1.05, scaleY: 0.24, scaleZ: 1.02, seed: 19
    });
    const moundMesh = markNamedPart(makeMesh('pole_lunar_regolith_pad', moundGeo, matRegolith));
    moundMesh.position.set(0, 0.032 * S, 0);
    animGroup.add(moundMesh);
    baseGroup.push(moundMesh);
    moundGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rFoot, 0],
      [L.rFoot * 0.96, 0.024 * S],
      [L.rFoot * 0.62, 0.052 * S],
      [L.rFoot * 0.42, 0.064 * S],
      [0, 0.064 * S]
    ], lodSeg(12, 8)));
    const stakeCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.022 * S, 0],
      [0.022 * S, 0.032 * S],
      [0.016 * S, 0.044 * S],
      [0, 0.044 * S]
    ], 8));

    const legAngles = [Math.PI * 0.22, Math.PI * 0.88, Math.PI * 1.55];
    for (const [idx, ang] of legAngles.entries()) {
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const fx = ca * L.legSpread;
      const fz = sa * L.legSpread;

      const foot = markNamedPart(makeMesh(`pole_stabilizer_foot_${idx + 1}`, footGeo, matHull));
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);
      baseGroup.push(foot);

      const stake = makeMesh(`pole_foot_stake_${idx + 1}`, stakeCapGeo, matFoil);
      stake.position.set(fx + ca * 0.035 * S, 0.038 * S, fz + sa * 0.035 * S);
      animGroup.add(stake);

      const legStrut = makeStrutBetween(
        `pole_stabilizer_leg_${idx + 1}`,
        [ca * L.rBase * 0.54, L.baseH * 0.88, sa * L.rBase * 0.54],
        [fx, 0.045 * S, fz],
        [0.024 * S, 0.020 * S],
        matTrim,
        { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
      );
      baseGroup.push(legStrut);

      makeStrutBetween(
        `pole_stabilizer_brace_${idx + 1}`,
        [ca * L.rBase * 0.64, L.baseH * 0.34, sa * L.rBase * 0.64],
        [ca * L.legSpread * 0.62, 0.11 * S, sa * L.legSpread * 0.62],
        0.014 * S,
        matFoil,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );
    }
    footGeo.dispose();
    stakeCapGeo.dispose();
  } else {
    const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.022 * S, 0],
      [0.022 * S, 0.028 * S],
      [0.015 * S, 0.038 * S],
      [0, 0.038 * S]
    ], 6));
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const bolt = makeMesh(`pole_deck_bolt_${i + 1}`, boltGeo, matFoil);
      bolt.position.set(Math.cos(a) * L.rBase * 0.82, 0.038 * S, Math.sin(a) * L.rBase * 0.82);
      animGroup.add(bolt);
    }
    boltGeo.dispose();
  }

  // ---- 2. Three-Stage Telescoping Mast & Thermal Foil Collars ----
  const mastGroup = [];
  const lowerMastGeo = makeLatheProfile([
    [0, L.baseH - 0.03 * S],
    [L.rMastLower * 1.18, L.baseH - 0.03 * S],
    [L.rMastLower * 1.18, L.baseH + 0.045 * S],
    [L.rMastLower, L.baseH + 0.075 * S],
    [L.rMastLower, L.stage1TopY],
    [0, L.stage1TopY]
  ], lodSeg(16, 10));
  const lowerMast = markNamedPart(makeMesh('pole_mast_stage_1', lowerMastGeo, matHull));
  animGroup.add(lowerMast);
  mastGroup.push(lowerMast);
  lowerMastGeo.dispose();

  // Kapton thermal wrap ribbon on lower mast
  const thermalRibbonGeo = wrapRibbonOnSurface(L.rMastLower + 0.002 * S, L.baseH + 0.12 * S, L.baseH + 0.42 * S, {
    turns: 3.5,
    samples: 44,
    thickness: 0.007 * S,
    width: 0.034 * S,
    embed: 0.002 * S,
    profile: 'strap'
  });
  const thermalRibbon = markNamedPart(makeMesh('pole_thermal_wrap', thermalRibbonGeo, matFoil));
  animGroup.add(thermalRibbon);
  thermalRibbonGeo.dispose();

  const midMastGeo = makeLatheProfile([
    [0, L.stage1TopY - 0.04 * S],
    [L.rMastMid, L.stage1TopY - 0.04 * S],
    [L.rMastMid, L.stage2TopY],
    [0, L.stage2TopY]
  ], lodSeg(14, 10));
  const midMast = markNamedPart(makeMesh('pole_mast_stage_2', midMastGeo, matHull));
  animGroup.add(midMast);
  mastGroup.push(midMast);
  midMastGeo.dispose();

  const upperMastGeo = makeLatheProfile([
    [0, L.stage2TopY - 0.04 * S],
    [L.rMastUpper, L.stage2TopY - 0.04 * S],
    [L.rMastUpper, L.crownY + 0.02 * S],
    [0, L.crownY + 0.02 * S]
  ], lodSeg(14, 10));
  const upperMast = markNamedPart(makeMesh('pole_mast_stage_3', upperMastGeo, matHull));
  animGroup.add(upperMast);
  mastGroup.push(upperMast);
  upperMastGeo.dispose();

  // Telescoping lock collars + quick-release latches
  const collarSpecs = [
    { name: 'pole_lock_collar_1', y: L.stage1TopY, rIn: L.rMastLower },
    { name: 'pole_lock_collar_2', y: L.stage2TopY, rIn: L.rMastMid }
  ];
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.064 * S, 0.028 * S, 0.008 * S, 1, 2.5));
  for (const [ci, cs] of collarSpecs.entries()) {
    const colGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.048 * S],
      [cs.rIn * 1.24, -0.048 * S],
      [cs.rIn * 1.32, -0.025 * S],
      [cs.rIn * 1.32, 0.025 * S],
      [cs.rIn * 1.18, 0.048 * S],
      [0, 0.048 * S]
    ], lodSeg(14, 10)));
    const collar = markNamedPart(makeMesh(cs.name, colGeo, matTrim));
    collar.position.set(0, cs.y, 0);
    animGroup.add(collar);
    colGeo.dispose();

    const latch = makeMesh(`pole_collar_latch_${ci + 1}`, latchGeo, matFoil);
    latch.position.set(-(cs.rIn * 1.28), cs.y, 0);
    animGroup.add(latch);
  }
  latchGeo.dispose();

  // Vertical power conduit running up -X side of mast
  const conduitPts = [
    [-(L.rMastLower + 0.012 * S), L.baseH + 0.03 * S, -0.015 * S],
    [-(L.rMastLower + 0.018 * S), L.stage1TopY - 0.06 * S, -0.018 * S],
    [-(L.rMastMid + 0.018 * S), L.stage1TopY + 0.08 * S, -0.016 * S],
    [-(L.rMastMid + 0.014 * S), L.stage2TopY - 0.06 * S, -0.014 * S],
    [-(L.rMastUpper + 0.012 * S), L.crownY - 0.05 * S, -0.010 * S]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, 0.010 * S, 22, 8, { profile: 'round' });
  const conduitMesh = makeMesh('pole_power_conduit', conduitGeo, matCable);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // ---- 3. Masthead Crown, Rotary Beacon Core & Protective Cage ----
  const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.055 * S],
    [L.rMastUpper * 1.35, -0.055 * S],
    [L.rMastUpper * 1.95, -0.020 * S],
    [L.rMastUpper * 2.15, 0.022 * S],
    [L.rMastUpper * 1.80, 0.042 * S],
    [0, 0.042 * S]
  ], lodSeg(16, 10)));
  const crownMesh = markNamedPart(makeMesh('pole_crown_housing', crownGeo, matTrim));
  crownMesh.position.set(0, L.crownY, 0);
  animGroup.add(crownMesh);
  mastGroup.push(crownMesh);
  crownGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.crownY + L.beaconH * 0.56, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const beaconCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
  const beaconCrystal = markNamedPart(makeMesh('pole_beacon_crystal', beaconCrystalGeo, matBeaconCore, false));
  beaconCrystal.scale.set(1.0, 1.35, 1.0);
  corePivot.add(beaconCrystal);
  beaconCrystalGeo.dispose();

  const beaconRingGeo = new THREE.TorusGeometry(0.056 * S, 0.008 * S, 8, 16);
  const beaconRing = makeMesh('pole_beacon_ring', beaconRingGeo, matBeaconCore, false);
  beaconRing.rotation.x = Math.PI * 0.5;
  corePivot.add(beaconRing);
  beaconRingGeo.dispose();

  const domeGeo = makeLatheProfile([
    [0, 0],
    [0.068 * S, 0],
    [0.072 * S, L.beaconH * 0.55],
    [0.056 * S, L.beaconH * 0.88],
    [0.028 * S, L.beaconH],
    [0, L.beaconH]
  ], lodSeg(16, 10));
  const domeMesh = markNamedPart(makeMesh('pole_beacon_dome', domeGeo, matBeaconGlass, false));
  domeMesh.position.set(0, L.crownY + 0.025 * S, 0);
  animGroup.add(domeMesh);
  domeGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.046 * S, 0],
    [0.052 * S, 0.022 * S],
    [0.026 * S, 0.045 * S],
    [0.012 * S, 0.115 * S],
    [0.018 * S, 0.132 * S],
    [0, 0.145 * S]
  ], lodSeg(12, 8)));
  const finialMesh = markNamedPart(makeMesh('pole_crown_finial', finialGeo, matFoil));
  finialMesh.position.set(0, L.crownY + L.beaconH + 0.012 * S, 0);
  animGroup.add(finialMesh);
  mastGroup.push(finialMesh);
  finialGeo.dispose();

  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + Math.PI / 6;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    makeStrutBetween(
      `pole_beacon_cage_${i + 1}`,
      [ca * 0.068 * S, L.crownY + 0.022 * S, sa * 0.068 * S],
      [ca * 0.040 * S, L.crownY + L.beaconH + 0.026 * S, sa * 0.040 * S],
      0.007 * S,
      matTrim,
      { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // ---- 4. Rigid Lunar Crossbar & Skinned Space Mission Flag ----
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.078 * S, 0.076 * S, 0.014 * S, 2, 2.5));
  const knuckleMesh = markNamedPart(makeMesh('pole_crossbar_knuckle', knuckleGeo, matTrim));
  knuckleMesh.position.set(0.022 * S, L.flagTopY, 0);
  animGroup.add(knuckleMesh);
  knuckleGeo.dispose();

  const crossbarLen = L.flagW + 0.11 * S;
  const crossbarGeo = makeLatheProfile([
    [0, 0],
    [L.rCrossbar * 1.15, 0],
    [L.rCrossbar * 1.15, crossbarLen * 0.45],
    [L.rCrossbar * 1.35, crossbarLen * 0.46],
    [L.rCrossbar * 1.35, crossbarLen * 0.52],
    [L.rCrossbar * 0.92, crossbarLen * 0.53],
    [L.rCrossbar * 0.92, crossbarLen - 0.03 * S],
    [L.rCrossbar * 1.25, crossbarLen - 0.015 * S],
    [0, crossbarLen]
  ], lodSeg(12, 8));
  crossbarGeo.rotateZ(-Math.PI * 0.5);
  const crossbarMesh = markNamedPart(makeMesh('pole_flag_crossbar', crossbarGeo, matFoil));
  crossbarMesh.position.set(0.015 * S, L.flagTopY, 0);
  animGroup.add(crossbarMesh);
  crossbarGeo.dispose();

  // Diagonal crossbar brace strut
  makeStrutBetween(
    'pole_crossbar_brace',
    [L.rMastUpper * 0.7, L.flagTopY - 0.24 * S, 0],
    [0.28 * S, L.flagTopY - 0.008 * S, 0],
    0.011 * S,
    matTrim,
    { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
  );

  // Grommet suspension rings along top crossbar
  const grommetGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
  for (let i = 0; i < 4; i++) {
    const gx = L.rMastUpper + 0.065 * S + i * (L.flagW * 0.28);
    const grommet = makeMesh(`pole_flag_grommet_${i + 1}`, grommetGeo, matTrim);
    grommet.rotation.y = Math.PI * 0.5;
    grommet.position.set(gx, L.flagTopY - 0.012 * S, 0);
    animGroup.add(grommet);
  }
  grommetGeo.dispose();

  // Skinned mission flag banner (zeroed pivot + 4-bone X chain)
  const flagPivot = markNamedPart(mountPivotAtLocal('flag_pivot', animGroup, [L.rMastUpper + 0.016 * S, L.flagTopY - 0.022 * S, 0], {
    role: 'flag_root',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-28, 28] }
  }));

  const flagGeo = makeSubdividedSheet(L.flagW, L.flagH, 0.014 * S, {
    segX: 16,
    segY: 8,
    topWidthRatio: 1.0,
    bottomWidthRatio: 1.0,
    curveZ: 0.022 * S,
    pleatAmp: 0.026 * S,
    pleatCount: 2.5,
    centered: true
  });
  flagGeo.translate(L.flagW * 0.5, -L.flagH * 0.5, 0);

  const flagSkin = bindAutoSkinByAxis('space_flag_banner', flagGeo, matFlagCloth, {
    boneCount: 4,
    bonePrefix: 'flag',
    axis: 'x',
    pinRoot: true,
    parent: flagPivot,
    shadow: true
  });
  markNamedPart(flagSkin.mesh);
  flagGeo.dispose();

  // ---- 5. Asymmetric Side Solar Telemetry Unit (Structure Knob) ----
  if (L.hasSolarTelemetry) {
    const hubBoxGeo = makeRecessedPanel(0.18 * S, 0.22 * S, 0.14 * S, 0.020 * S, 0.018 * S, 0.012 * S, { upAxis: '+z' });
    const hubBox = markNamedPart(makeMesh('pole_telemetry_box', hubBoxGeo, matHull));
    hubBox.position.set(-(L.rMastMid + 0.11 * S), L.telemetryY, 0);
    animGroup.add(hubBox);
    hubBoxGeo.dispose();

    const matScreenDecal = makeCanvasDecal('mat_pole_telemetry_screen', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#0E1826';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#1E3552';
      ctx2d.lineWidth = 2;
      for (let x = 32; x < w; x += 32) {
        ctx2d.beginPath(); ctx2d.moveTo(x, 12); ctx2d.lineTo(x, h - 12); ctx2d.stroke();
      }
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 5;
      ctx2d.beginPath();
      ctx2d.moveTo(16, h * 0.62);
      ctx2d.lineTo(w * 0.30, h * 0.42);
      ctx2d.lineTo(w * 0.52, h * 0.68);
      ctx2d.lineTo(w * 0.74, h * 0.28);
      ctx2d.lineTo(w - 16, h * 0.48);
      ctx2d.stroke();
      ctx2d.fillStyle = '#E6F4FF';
      ctx2d.font = 'bold 20px monospace';
      ctx2d.textAlign = 'left';
      ctx2d.fillText('TX 98.4%', 18, 30, w - 36);
    }, {
      width: 256,
      height: 192,
      roughness: 0.20,
      metalness: 0.10,
      transparent: false,
      dayEmissive: glowHex,
      dayEmissiveIntensity: 0.12,
      nightEmissive: glowHex,
      nightEmissiveIntensity: 0.80,
      nightUseAccent: true
    });

    mountSurfaceDecal('pole_telemetry_screen_decal', hubBox, matScreenDecal, [0.128 * S, 0.155 * S], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.016 * S,
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    // Clamp arms bridging telemetry box to mast
    makeStrutBetween(
      'pole_telemetry_mount_top',
      [0, L.telemetryY + 0.065 * S, 0],
      [-(L.rMastMid + 0.06 * S), L.telemetryY + 0.065 * S, 0],
      0.016 * S,
      matTrim,
      { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      'pole_telemetry_mount_bot',
      [0, L.telemetryY - 0.065 * S, 0],
      [-(L.rMastMid + 0.06 * S), L.telemetryY - 0.065 * S, 0],
      0.016 * S,
      matTrim,
      { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );

    // Angled Solar Wing on -X side of telemetry box
    const solarFrameGeo = makeRecessedPanel(0.36 * S, 0.032 * S, 0.24 * S, 0.018 * S, 0.010 * S, 0.008 * S, { upAxis: '+y' });
    const solarFrame = markNamedPart(makeMesh('pole_solar_wing_frame', solarFrameGeo, matTrim));
    const solarPosX = -(L.rMastMid + 0.36 * S);
    const solarPosY = L.telemetryY + 0.08 * S;
    solarFrame.position.set(solarPosX, solarPosY, 0.02 * S);
    solarFrame.rotation.set(0.32, 0, 0.24);
    animGroup.add(solarFrame);
    solarFrameGeo.dispose();

    const solarCellsGeo = makeRoundedBox(0.31 * S, 0.012 * S, 0.195 * S, 0.004 * S, 1, 2.4);
    const solarCells = makeMesh('pole_solar_wing_cells', solarCellsGeo, matSolar);
    solarCells.position.set(0, 0.006 * S, 0);
    solarFrame.add(solarCells);
    solarCellsGeo.dispose();

    makeStrutBetween(
      'pole_solar_boom',
      [-(L.rMastMid + 0.16 * S), L.telemetryY + 0.03 * S, 0.01 * S],
      [solarPosX + 0.04 * S, solarPosY - 0.015 * S, 0.02 * S],
      0.014 * S,
      matFoil,
      { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
    );

    // Rear-angled high-gain comm dish for back_34 & top_down silhouette
    const dishGeo = makeLatheProfile([
      [0, 0],
      [0.036 * S, 0],
      [L.rDish * 0.65, 0.026 * S],
      [L.rDish, 0.068 * S],
      [L.rDish * 0.94, 0.072 * S],
      [L.rDish * 0.60, 0.034 * S],
      [0, 0.016 * S]
    ], lodSeg(16, 10));
    const dishMesh = markNamedPart(makeMesh('pole_comm_dish', dishGeo, matHull));
    const dishX = -(L.rMastMid + 0.14 * S);
    const dishY = L.telemetryY + 0.18 * S;
    const dishZ = -0.095 * S;
    dishMesh.position.set(dishX, dishY, dishZ);
    dishMesh.rotation.set(-0.68, 0.32, 0.42);
    animGroup.add(dishMesh);
    dishGeo.dispose();

    const feedHornGeo = makeLatheProfile([
      [0, 0],
      [0.010 * S, 0],
      [0.008 * S, 0.062 * S],
      [0.018 * S, 0.075 * S],
      [0, 0.082 * S]
    ], 8);
    const feedHorn = makeMesh('pole_dish_feed_horn', feedHornGeo, matFoil);
    feedHorn.position.set(0, 0.014 * S, 0);
    dishMesh.add(feedHorn);
    feedHornGeo.dispose();

    makeStrutBetween(
      'pole_dish_arm',
      [-(L.rMastMid + 0.10 * S), L.telemetryY + 0.09 * S, -0.04 * S],
      [dishX, dishY - 0.01 * S, dishZ + 0.01 * S],
      0.012 * S,
      matTrim,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // ---- 6. Sockets & Analytical Colliders ----
  addSocket('top_stack', animGroup, [0, L.finialTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('beacon_fx', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('slot_1', animGroup, [0.16 * S, 0.06 * S, 0.16 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(baseGroup, {
    name: 'col_pole_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(mastGroup, {
    name: 'col_pole_mast',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(flagPivot, {
    name: 'col_flag_banner',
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