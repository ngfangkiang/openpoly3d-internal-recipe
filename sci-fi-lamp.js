// Asset: sci_fi_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'sci_fi_lamp',
  name: 'Sci-Fi Plasma Street Lamp',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.75,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'day_night_emissive', 'customizable_colorway'],
  sceneTags: ['scifi', 'lamp', 'streetlamp', 'lighting', 'cyber', 'futuristic', 'plaza'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top sensor crown finial for mounting aerial beacons or drones',
    slot_1: 'Primary luminaire lens underside for volumetric light cone or halo VFX',
    slot_2: 'Mid-column utility mount for attaching cables, scanners, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_white',
      options: ['orbital_white', 'cyber_slate', 'solar_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lampHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.1,
      min: 2.4,
      max: 4.2,
      step: 0.1
    },
    armCount: {
      type: 'number',
      group: 'structure',
      default: 1,
      min: 1,
      max: 2,
      step: 1
    },
    hasHoloSign: {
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
      label: 'Orbital Plaza Lamp',
      values: { colorway: 'orbital_white', accentColor: '', lampHeight: 3.1, armCount: 1, hasHoloSign: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Walkway Post',
      values: { colorway: 'cyber_slate', accentColor: '', lampHeight: 2.4, armCount: 1, hasHoloSign: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Twin-Arc Beacon',
      values: { colorway: 'solar_brass', accentColor: '', lampHeight: 4.0, armCount: 2, hasHoloSign: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Cyber Boulevard',
      values: { colorway: 'cyber_slate', accentColor: '#00E5FF', lampHeight: 3.3, armCount: 1, hasHoloSign: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Amber Twin Promenade',
      values: { colorway: 'orbital_white', accentColor: '#FF9E2C', lampHeight: 3.6, armCount: 2, hasHoloSign: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'sci_fi_holo_kiosk',
    'sci_fi_plaza_bench',
    'sci_fi_charging_bollard',
    'sci_fi_wall_sconce'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_white', 'cyber_slate', 'solar_brass'], 'orbital_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lampHeight = clamp(options.lampHeight, 2.4, 4.2, 3.1);
  const armCount = clampInt(options.armCount, 1, 2, 1);
  const hasHoloSign = options.hasHoloSign !== undefined ? Boolean(options.hasHoloSign) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, lampHeight, armCount, hasHoloSign, nightMode, scale: scaleVal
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
    orbital_white: { body: '#DCE3EC', trim: '#4A5566', hardware: '#B8C4D0', base: '#343B46', core: '#00E5FF', glass: '#9CE6FF' },
    cyber_slate:   { body: '#454F5E', trim: '#2A313C', hardware: '#8F9EAD', base: '#252A33', core: '#FF3B6B', glass: '#A8D8F0' },
    solar_brass:   { body: '#D9CFC0', trim: '#534941', hardware: '#D4A24C', base: '#3B3632', core: '#FF9E2C', glass: '#FFE3B3' }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_white;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const totalH = lampHeight * S;
  const plinthH = 0.28 * S;
  const footH = 0.065 * S;
  const rPlinth = 0.30 * S;
  const rShaftBot = 0.125 * S;
  const rShaftMid = 0.095 * S;
  const rShaftTop = 0.072 * S;
  const lowerShaftTopY = totalH * 0.42;
  const upperShaftTopY = totalH * 0.88;
  const boomAnchorY = upperShaftTopY - 0.14 * S;
  const boomReach = 0.78 * S;
  const headY = totalH - 0.18 * S;
  const headW = 0.30 * S;
  const headH = 0.13 * S;
  const headD = 0.44 * S;
  const rLens = 0.115 * S;
  const rCore = 0.055 * S;
  const rBolt = 0.022 * S;
  const smoothK = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

  const L = strictLayout({
    S, totalH, plinthH, footH, rPlinth, rShaftBot, rShaftMid, rShaftTop,
    lowerShaftTopY, upperShaftTopY, boomAnchorY, boomReach,
    headY, headW, headH, headD, rLens, rCore, rBolt, smoothK,
    armCount, hasHoloSign: hasHoloSign ? 1 : 0
  });

  const matBody = makeMat('mat_lamp_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_lamp_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.36, metalness: 0.46, hdrMetalness: 0.80,
    microTexture: true, microKind: 'metal'
  });
  const matHardware = makeMat('mat_lamp_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBase = makeMat('mat_lamp_base', 'stone_mineral', {
    color: pal.base, roughness: 0.86, metalness: 0.04,
    microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matCore = makeMat('mat_lamp_core', 'emissive_core', {
    color: coreHex, roughness: 0.12, metalness: 0.10,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.70 : 0.24,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.24,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.70,
    nightUseAccent: true
  });
  const matStrip = makeMat('mat_lamp_strip', 'emissive_core', {
    color: coreHex, roughness: 0.18, metalness: 0.12,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.16,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matTelemetryDecal = makeCanvasDecal('mat_lamp_telemetry_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#18202A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = coreHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = coreHex;
    ctx2d.fillRect(24, 28, w - 48, 16);
    ctx2d.fillStyle = '#E6F1FF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SEC-04', w * 0.5, 96, w - 40);
    ctx2d.fillStyle = '#9FB4C9';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('GRID OK 98%', w * 0.5, 136, w - 40);
    for (let i = 0; i < 4; i++) {
      ctx2d.fillStyle = i < 3 ? coreHex : '#3B4859';
      ctx2d.fillRect(28 + i * 52, 168, 40, 48);
    }
  }, {
    width: 256, height: 256, roughness: 0.26, metalness: 0.15,
    transparent: false,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.14,
    nightEmissive: coreHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  const matHoloDecal = hasHoloSign ? makeCanvasDecal('mat_lamp_holo_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#101822';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = coreHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = coreHex;
    ctx2d.font = 'bold 32px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PLAZA A-7', w * 0.5, 58, w - 32);
    ctx2d.fillStyle = '#E8F4FF';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('TRANSIT ->', w * 0.5, 98, w - 32);
  }, {
    width: 256, height: 128, roughness: 0.22, metalness: 0.10,
    transparent: false,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.22,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  }) : null;

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_lamp_body) matByName.mat_lamp_body.color.set(p.body);
    if (matByName.mat_lamp_trim) matByName.mat_lamp_trim.color.set(p.trim);
    if (matByName.mat_lamp_hardware) matByName.mat_lamp_hardware.color.set(p.hardware);
    if (matByName.mat_lamp_base) matByName.mat_lamp_base.color.set(p.base);
    if (matByName.mat_lamp_glass) matByName.mat_lamp_glass.color.set(p.glass);
    if (matByName.mat_lamp_core) {
      matByName.mat_lamp_core.color.set(cHex);
      setDayEmissive(matByName.mat_lamp_core, cHex, 0.24);
      setNightEmissive(matByName.mat_lamp_core, cHex, 1.70);
    }
    if (matByName.mat_lamp_strip) {
      matByName.mat_lamp_strip.color.set(cHex);
      setDayEmissive(matByName.mat_lamp_strip, cHex, 0.16);
      setNightEmissive(matByName.mat_lamp_strip, cHex, 1.35);
    }
    if (matByName.mat_lamp_telemetry_decal) {
      setDayEmissive(matByName.mat_lamp_telemetry_decal, cHex, 0.14);
      setNightEmissive(matByName.mat_lamp_telemetry_decal, cHex, 0.85);
    }
    if (matByName.mat_lamp_holo_decal) {
      setDayEmissive(matByName.mat_lamp_holo_decal, cHex, 0.22);
      setNightEmissive(matByName.mat_lamp_holo_decal, cHex, 1.15);
    }
  });

  // --- Primary Base Plinth & Anchor Pads ---
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.footH * 0.85],
    [L.rPlinth * 0.86, L.plinthH * 0.45],
    [L.rPlinth * 0.72, L.plinthH * 0.82],
    [L.rShaftBot * 1.24, L.plinthH],
    [0, L.plinthH]
  ], 12, null, 34));
  const plinthMesh = markNamedPart(makeMesh('lamp_plinth_base', plinthGeo, matBase));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.footH, 0.15 * S, 0.014 * S, 2, L.smoothK));
  const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rBolt, 0], [L.rBolt, 0.022 * S], [L.rBolt * 0.65, 0.032 * S], [0, 0.032 * S]
  ], 6, null, 28));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const fx = Math.cos(ang) * (L.rPlinth * 0.88);
    const fz = Math.sin(ang) * (L.rPlinth * 0.88);
    const foot = makeMesh(`lamp_anchor_pad_${i + 1}`, footGeo, matTrim);
    foot.position.set(fx, L.footH * 0.5, fz);
    foot.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(foot);

    const bolt = makeMesh(`lamp_anchor_bolt_${i + 1}`, boltGeo, matHardware);
    bolt.position.set(Math.cos(ang) * (L.rPlinth * 0.96), L.footH * 0.92, Math.sin(ang) * (L.rPlinth * 0.96));
    animGroup.add(bolt);
  }
  footGeo.dispose();
  boltGeo.dispose();

  // --- Lower & Upper Sculpted Column ---
  const lowerColGeo = makeLatheProfile([
    [0, L.plinthH - 0.02 * S],
    [L.rShaftBot, L.plinthH - 0.02 * S],
    [L.rShaftBot * 0.96, L.lowerShaftTopY * 0.58],
    [L.rShaftMid * 1.06, L.lowerShaftTopY],
    [0, L.lowerShaftTopY]
  ], 14, null, 38);
  const lowerColMesh = markNamedPart(makeMesh('lamp_column_lower', lowerColGeo, matBody));
  animGroup.add(lowerColMesh);
  lowerColGeo.dispose();

  const midCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.lowerShaftTopY - 0.05 * S],
    [L.rShaftMid * 1.32, L.lowerShaftTopY - 0.05 * S],
    [L.rShaftMid * 1.38, L.lowerShaftTopY + 0.01 * S],
    [L.rShaftMid * 1.26, L.lowerShaftTopY + 0.09 * S],
    [0, L.lowerShaftTopY + 0.09 * S]
  ], 14, null, 32));
  const midCollarMesh = markNamedPart(makeMesh('lamp_collar_mid', midCollarGeo, matTrim));
  animGroup.add(midCollarMesh);
  midCollarGeo.dispose();

  const collarStripGeo = makeLatheProfile([
    [0, L.lowerShaftTopY - 0.008 * S],
    [L.rShaftMid * 1.40, L.lowerShaftTopY - 0.008 * S],
    [L.rShaftMid * 1.40, L.lowerShaftTopY + 0.022 * S],
    [0, L.lowerShaftTopY + 0.022 * S]
  ], 14, null, 28);
  const collarStrip = makeMesh('lamp_collar_led_ring', collarStripGeo, matStrip, false);
  animGroup.add(collarStrip);
  collarStripGeo.dispose();

  const upperColGeo = makeLatheProfile([
    [0, L.lowerShaftTopY + 0.05 * S],
    [L.rShaftMid * 0.96, L.lowerShaftTopY + 0.05 * S],
    [L.rShaftTop * 1.05, L.upperShaftTopY * 0.80],
    [L.rShaftTop, L.upperShaftTopY],
    [0, L.upperShaftTopY]
  ], 14, null, 38);
  const upperColMesh = markNamedPart(makeMesh('lamp_column_upper', upperColGeo, matBody));
  animGroup.add(upperColMesh);
  upperColGeo.dispose();

  // --- Front Recessed Telemetry Service Bay (+Z) ---
  const bayW = 0.17 * S;
  const bayH = 0.34 * S;
  const bayD = 0.095 * S;
  const bayY = L.plinthH + (L.lowerShaftTopY - L.plinthH) * 0.52;
  const bayGeo = makeRecessedPanel(bayW, bayH, bayD, 0.024 * S, 0.032 * S, 0.010 * S, { upAxis: '+z' });
  const bayMesh = markNamedPart(makeMesh('lamp_service_bay', bayGeo, matTrim));
  bayMesh.position.set(0, bayY, L.rShaftBot * 0.80);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const screenGeo = makeRoundedBox(bayW - 0.054 * S, bayH - 0.054 * S, 0.018 * S, 0.004 * S, 1, 2.4);
  const screenMesh = makeMesh('lamp_service_screen', screenGeo, matBase);
  screenMesh.position.set(0, bayY, L.rShaftBot * 0.80 + bayD * 0.5 - 0.022 * S);
  animGroup.add(screenMesh);
  screenGeo.dispose();

  mountSurfaceDecal('lamp_telemetry_decal', screenMesh, matTelemetryDecal, [bayW - 0.062 * S, bayH - 0.068 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Rear Power Conduit & Heatsink Fins (-Z Back-3/4 Polish) ---
  const conduitGeo = makeTaperedTube([
    [0, L.plinthH + 0.06 * S, -L.rShaftBot * 0.85],
    [0, L.lowerShaftTopY * 0.55, -L.rShaftBot * 1.18],
    [0, L.lowerShaftTopY + 0.04 * S, -L.rShaftMid * 1.30],
    [0, L.upperShaftTopY * 0.78, -L.rShaftTop * 1.24],
    [0, L.boomAnchorY, -L.rShaftTop * 0.70]
  ], [0.024 * S, 0.022 * S, 0.022 * S, 0.019 * S, 0.018 * S], 16, 8, { profile: 'round' });
  const conduitMesh = markNamedPart(makeMesh('lamp_rear_conduit', conduitGeo, matBase));
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.24 * S, 0.065 * S, 0.006 * S, 1, L.smoothK));
  for (const [fIdx, fx] of [[1, -0.052 * S], [2, 0], [3, 0.052 * S]]) {
    const fin = makeMesh(`lamp_rear_heatsink_${fIdx}`, finGeo, matHardware);
    fin.position.set(fx, bayY + 0.04 * S, -L.rShaftBot * 0.92);
    animGroup.add(fin);
  }
  finGeo.dispose();

  // --- Upper Collar & Top Sensor Crown (Top-Down Polish) ---
  const topCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.boomAnchorY - 0.08 * S],
    [L.rShaftTop * 1.48, L.boomAnchorY - 0.08 * S],
    [L.rShaftTop * 1.56, L.upperShaftTopY - 0.02 * S],
    [L.rShaftTop * 1.28, L.upperShaftTopY + 0.06 * S],
    [0, L.upperShaftTopY + 0.06 * S]
  ], 14, null, 30));
  const topCollarMesh = markNamedPart(makeMesh('lamp_collar_top', topCollarGeo, matTrim));
  animGroup.add(topCollarMesh);
  topCollarGeo.dispose();

  const finialBaseY = L.upperShaftTopY + 0.05 * S;
  const finialTopY = L.totalH;
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, finialBaseY],
    [L.rShaftTop * 1.12, finialBaseY],
    [L.rShaftTop * 0.85, finialBaseY + (finialTopY - finialBaseY) * 0.55],
    [L.rShaftTop * 0.32, finialTopY - 0.02 * S],
    [0, finialTopY]
  ], 12, null, 30));
  const finialMesh = markNamedPart(makeMesh('lamp_crown_finial', finialGeo, matHardware));
  animGroup.add(finialMesh);
  finialGeo.dispose();

  const antennaGeo = makeTaperedTube([
    [0.035 * S, finialBaseY + 0.03 * S, -0.02 * S],
    [0.055 * S, finialTopY + 0.08 * S, -0.03 * S],
    [0.062 * S, finialTopY + 0.18 * S, -0.035 * S]
  ], [0.011 * S, 0.007 * S, 0.004 * S], 8, 6, { profile: 'round' });
  const antennaMesh = makeMesh('lamp_crown_antenna', antennaGeo, matHardware);
  animGroup.add(antennaMesh);
  antennaGeo.dispose();

  // --- Cantilevered Boom Arm(s) & Hero Luminaire Head(s) ---
  const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.032 * S, 2, L.smoothK, 0.86));
  const solarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.70, 0.022 * S, L.headD * 0.66, 0.008 * S, 1, 2.4));
  const headFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.055 * S, L.headD * 0.68, 0.007 * S, 1, L.smoothK));
  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rLens * 1.18, 0],
    [L.rLens * 1.24, -0.024 * S],
    [L.rLens * 1.05, -0.036 * S],
    [0, -0.036 * S]
  ], 16, null, 30));
  const diffuserGeo = makeLatheProfile([
    [0, -0.020 * S],
    [L.rLens, -0.020 * S],
    [L.rLens * 0.96, -0.085 * S],
    [L.rLens * 0.68, -0.140 * S],
    [0, -0.155 * S]
  ], 16, null, 38);
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1)));
  const coreRingGeo = new THREE.TorusGeometry(L.rCore * 1.32, 0.010 * S, 8, 16);

  const armDirs = L.armCount === 2 ? [1, -1] : [1];
  for (const [idx, dirZ] of armDirs.entries()) {
    const tag = idx + 1;
    const headZ = dirZ * L.boomReach;

    const armGeo = makeTaperedTube([
      [0, L.boomAnchorY, 0],
      [0, L.boomAnchorY + 0.14 * S, dirZ * L.boomReach * 0.28],
      [0, L.headY + 0.02 * S, dirZ * L.boomReach * 0.68],
      [0, L.headY + 0.01 * S, headZ]
    ], [0.056 * S, 0.048 * S, 0.042 * S, 0.038 * S], 16, 10, { profile: 'd_trim', aspect: 1.15, normalHint: [0, 1, 0] });
    const armMesh = markNamedPart(makeMesh(`lamp_boom_arm_${tag}`, armGeo, matBody));
    animGroup.add(armMesh);
    armGeo.dispose();

    makeStrutBetween(
      `lamp_boom_strut_${tag}`,
      [0, L.boomAnchorY - 0.18 * S, dirZ * L.rShaftTop * 0.85],
      [0, L.headY - 0.02 * S, dirZ * L.boomReach * 0.56],
      [0.024 * S, 0.020 * S],
      matHardware,
      { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
    );

    const hoodMesh = markNamedPart(makeMesh(`lamp_head_hood_${tag}`, hoodGeo, matBody));
    hoodMesh.position.set(0, L.headY, headZ);
    animGroup.add(hoodMesh);

    const solarMesh = makeMesh(`lamp_head_solar_${tag}`, solarGeo, matTrim);
    solarMesh.position.set(0, L.headY + L.headH * 0.5 + 0.008 * S, headZ);
    animGroup.add(solarMesh);

    for (const sx of [-1, 1]) {
      const sideFin = makeMesh(`lamp_head_fin_${sx > 0 ? 'l' : 'r'}_${tag}`, headFinGeo, matTrim);
      sideFin.position.set(sx * (L.headW * 0.48), L.headY - 0.005 * S, headZ);
      animGroup.add(sideFin);
    }

    const bezelMesh = makeMesh(`lamp_head_bezel_${tag}`, bezelGeo, matHardware);
    bezelMesh.position.set(0, L.headY - L.headH * 0.44, headZ);
    animGroup.add(bezelMesh);

    const pivotName = tag === 1 ? 'core_pivot' : `core_${tag}_pivot`;
    const corePivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [0, L.headY - L.headH * 0.44 - 0.075 * S, headZ], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.9 }
    }));

    const coreMesh = makeMesh(`lamp_plasma_core_${tag}`, coreGeo, matCore, false);
    coreMesh.scale.set(1.0, 0.82, 1.0);
    corePivot.add(coreMesh);

    const coreRing = makeMesh(`lamp_core_ring_${tag}`, coreRingGeo, matHardware, false);
    coreRing.rotation.x = Math.PI * 0.5;
    corePivot.add(coreRing);

    const diffuserMesh = markNamedPart(makeMesh(`lamp_glass_diffuser_${tag}`, diffuserGeo, matGlass, false));
    diffuserMesh.position.set(0, L.headY - L.headH * 0.44, headZ);
    animGroup.add(diffuserMesh);

    addAutoCollider([hoodMesh, diffuserMesh], {
      name: `col_lamp_head_${tag}`,
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }
  hoodGeo.dispose();
  solarGeo.dispose();
  headFinGeo.dispose();
  bezelGeo.dispose();
  diffuserGeo.dispose();
  coreGeo.dispose();
  coreRingGeo.dispose();

  // --- Optional Side Holographic Sector Signifier (Structure Knob) ---
  if (hasHoloSign && matHoloDecal) {
    const signY = L.lowerShaftTopY + (L.upperShaftTopY - L.lowerShaftTopY) * 0.46;
    const signX = L.rShaftMid + 0.34 * S;
    const signW = 0.50 * S;
    const signH = 0.25 * S;
    const signD = 0.044 * S;

    makeStrutBetween(
      'lamp_sign_bracket_top',
      [L.rShaftTop * 0.75, signY + 0.075 * S, 0],
      [signX - signW * 0.46, signY + 0.075 * S, 0],
      0.016 * S,
      matHardware,
      { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      'lamp_sign_bracket_bot',
      [L.rShaftTop * 0.75, signY - 0.075 * S, 0],
      [signX - signW * 0.46, signY - 0.075 * S, 0],
      0.016 * S,
      matHardware,
      { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
    );

    const signFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, signD, 0.012 * S, 2, L.smoothK));
    const signFrame = markNamedPart(makeMesh('lamp_holo_sign_frame', signFrameGeo, matTrim));
    signFrame.position.set(signX, signY, 0);
    animGroup.add(signFrame);
    signFrameGeo.dispose();

    mountSurfaceDecal('lamp_holo_sign_front', signFrame, matHoloDecal, [signW * 0.86, signH * 0.80], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
    mountSurfaceDecal('lamp_holo_sign_back', signFrame, matHoloDecal, [signW * 0.86, signH * 0.80], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // --- Standard Sockets & Colliders ---
  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.headY - L.headH * 0.44 - 0.16 * S, L.boomReach], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('slot_2', animGroup, [-L.rShaftMid * 1.40, L.lowerShaftTopY + 0.02 * S, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_lamp_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([lowerColMesh, upperColMesh], {
    name: 'col_lamp_column',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}