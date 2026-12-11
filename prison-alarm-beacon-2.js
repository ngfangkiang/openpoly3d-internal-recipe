// Asset: prison_alarm_beacon | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Industrial prison yard & cellblock rotating alarm beacon stanchion with twin siren horns, guard cage, and manual override box.

export const meta = {
  id: 'prison_alarm_beacon',
  name: 'Prison Alarm Beacon',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'alarm_signifier', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['prison', 'alarm', 'beacon', 'siren', 'security', 'industrial', 'lighting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_origin: 'Center of the rotating beacon lamp for volumetric alarm light beams or pulse VFX',
    port_a: 'Lower rear armored conduit inlet for connecting prison power cables or wall pipes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'lockdown_red',
      options: ['lockdown_red', 'hazard_amber', 'security_cyan']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    beaconHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.1,
      min: 1.4,
      max: 2.8,
      step: 0.1
    },
    hasSirenHorns: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGuardCage: {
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
      min: 0.8,
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Lockdown Red Beacon',
      values: { colorway: 'lockdown_red', accentColor: '', beaconHeight: 2.1, hasSirenHorns: true, hasGuardCage: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Yard Bollard',
      values: { colorway: 'hazard_amber', accentColor: '', beaconHeight: 1.4, hasSirenHorns: false, hasGuardCage: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Watchtower Master Siren',
      values: { colorway: 'lockdown_red', accentColor: '', beaconHeight: 2.8, hasSirenHorns: true, hasGuardCage: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Active Lockdown Alert',
      values: { colorway: 'lockdown_red', accentColor: '#FF2A3C', beaconHeight: 2.2, hasSirenHorns: true, hasGuardCage: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Cellblock Guard Beacon',
      values: { colorway: 'security_cyan', accentColor: '#00E5FF', beaconHeight: 1.8, hasSirenHorns: false, hasGuardCage: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'prison_watchtower_searchlight',
    'cellblock_security_camera',
    'lockdown_alarm_pull_box',
    'barbed_wire_fence_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeCurvedPatch,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['lockdown_red', 'hazard_amber', 'security_cyan'], 'lockdown_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const beaconHeight = clamp(options.beaconHeight, 1.4, 2.8, 2.1);
  const hasSirenHorns = options.hasSirenHorns !== undefined ? Boolean(options.hasSirenHorns) : true;
  const hasGuardCage = options.hasGuardCage !== undefined ? Boolean(options.hasGuardCage) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.2, 1.0);

  setAppliedOptions({
    colorway, accentColor, beaconHeight, hasSirenHorns, hasGuardCage, nightMode, scale: scaleVal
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
    lockdown_red: {
      body: '#3C434D',
      trim: '#D9A426',
      steel: '#687382',
      plinth: '#757C85',
      glass: '#FF3B4E',
      glow: '#FF2A3C',
      lever: '#C93B4B'
    },
    hazard_amber: {
      body: '#43484F',
      trim: '#E59A24',
      steel: '#727B85',
      plinth: '#7B8086',
      glass: '#FFB03B',
      glow: '#FF9E2C',
      lever: '#D48A1C'
    },
    security_cyan: {
      body: '#34414F',
      trim: '#8DA4B8',
      steel: '#63768A',
      plinth: '#6F7984',
      glass: '#47D1FF',
      glow: '#00E5FF',
      lever: '#2F6FD6'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.lockdown_red;
  const glowHex = resolveHex(accentColor, pal.glow);
  const glassHex = resolveHex(accentColor, pal.glass);

  const S = scaleVal;
  const totalH = beaconHeight * S;
  const plinthW = 0.56 * S;
  const plinthH = 0.16 * S;
  const rFlange = 0.21 * S;
  const flangeH = 0.048 * S;
  const rPost = 0.072 * S;
  const domeH = 0.30 * S;
  const rDome = 0.135 * S;
  const cupH = 0.13 * S;
  const rCup = 0.168 * S;
  const deckY = totalH - domeH - cupH - (hasGuardCage ? 0.055 * S : 0.0);
  const postBotY = plinthH + flangeH * 0.7;
  const postTopY = deckY + 0.02 * S;
  const controlY = clamp(plinthH + (deckY - plinthH) * 0.48, plinthH + 0.34 * S, deckY - 0.36 * S, plinthH + 0.68 * S);
  const boxW = 0.25 * S;
  const boxH = 0.32 * S;
  const boxD = 0.14 * S;
  const domeBaseY = deckY + cupH;
  const rotorY = domeBaseY + domeH * 0.36;
  const rCage = rDome + 0.028 * S;
  const hornY = deckY - 0.16 * S;
  const yokeHalfW = 0.25 * S;

  const L = strictLayout({
    S, totalH, plinthW, plinthH, rFlange, flangeH, rPost,
    domeH, rDome, cupH, rCup, deckY, postBotY, postTopY,
    controlY, boxW, boxH, boxD, domeBaseY, rotorY, rCage,
    hornY, yokeHalfW, hasSirenHorns, hasGuardCage
  });

  const matPlinth = makeMat('mat_beacon_plinth', 'stone_mineral', {
    color: pal.plinth,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matBody = makeMat('mat_beacon_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.56,
    metalness: 0.36,
    hdrMetalness: 0.72,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_beacon_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.42,
    metalness: 0.18,
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_beacon_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matChrome = makeMat('mat_beacon_chrome', 'metal_hardware', {
    color: '#D4DCE4',
    roughness: 0.16,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_beacon_rubber', 'secondary_trim', {
    color: '#252930',
    roughness: 0.78,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matLever = makeMat('mat_beacon_lever', 'cloth_accent', {
    color: pal.lever,
    roughness: 0.38,
    metalness: 0.06
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: glassHex,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    side: THREE.FrontSide,
    depthWrite: false,
    renderOrder: 4
  });
  const matEmissive = makeMat('mat_beacon_emissive', 'emissive_core', {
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
    const p = PALETTES[applied.colorway] || PALETTES.lockdown_red;
    const gHex = rHex(applied.accentColor, p.glow);
    const glHex = rHex(applied.accentColor, p.glass);
    if (matByName.mat_beacon_body) matByName.mat_beacon_body.color.set(p.body);
    if (matByName.mat_beacon_trim) matByName.mat_beacon_trim.color.set(p.trim);
    if (matByName.mat_beacon_steel) matByName.mat_beacon_steel.color.set(p.steel);
    if (matByName.mat_beacon_plinth) matByName.mat_beacon_plinth.color.set(p.plinth);
    if (matByName.mat_beacon_lever) matByName.mat_beacon_lever.color.set(p.lever);
    if (matByName.mat_beacon_glass) matByName.mat_beacon_glass.color.set(glHex);
    if (matByName.mat_beacon_emissive) {
      matByName.mat_beacon_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_beacon_emissive, gHex, 0.35);
      setNightEmissive(matByName.mat_beacon_emissive, gHex, 1.85);
    }
  });

  // 1. Heavy Concrete Plinth, Anchor Flange & Gussets
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.028 * S, {
    segments: 2, smoothness: 2.35, taper: 0.88, taperAnchor: 'bottom'
  }));
  const plinthMesh = markNamedPart(makeMesh('beacon_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rFlange, 0],
    [L.rFlange, L.flangeH * 0.65],
    [L.rFlange * 0.86, L.flangeH],
    [L.rPost * 1.48, L.flangeH],
    [L.rPost * 1.32, L.flangeH * 1.55],
    [0, L.flangeH * 1.55]
  ], lodSeg(18, 12)));
  const flangeMesh = markNamedPart(makeMesh('beacon_anchor_flange', flangeGeo, matBody));
  flangeMesh.position.set(0, L.plinthH - 0.012 * S, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.026 * S, 6);
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0],
    [0.095 * S, 0],
    [0.088 * S, 0.024 * S],
    [0.018 * S, 0.145 * S],
    [0, 0.145 * S]
  ], 0.020 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }));

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const bDist = L.rFlange * 0.76;
    const bolt = makeMesh(`anchor_bolt_${i + 1}`, boltGeo, matSteel);
    bolt.position.set(Math.cos(ang) * bDist, L.plinthH + L.flangeH * 0.92, Math.sin(ang) * bDist);
    animGroup.add(bolt);

    const gAng = i * Math.PI * 0.5;
    const gusset = makeMesh(`base_gusset_${i + 1}`, gussetGeo, matBody);
    gusset.position.set(Math.cos(gAng) * (L.rPost * 0.86), L.plinthH + L.flangeH * 0.78, Math.sin(gAng) * (L.rPost * 0.86));
    gusset.rotation.y = -gAng;
    animGroup.add(gusset);
  }
  boltGeo.dispose();
  gussetGeo.dispose();

  // 2. Main Armored Stanchion Column & Asymmetric Rear-Left Power Conduit
  const postLen = L.postTopY - L.postBotY;
  const postGeo = makeLatheProfile([
    [0, 0],
    [L.rPost * 1.18, 0],
    [L.rPost * 1.18, postLen * 0.12],
    [L.rPost * 1.04, postLen * 0.16],
    [L.rPost, postLen * 0.18],
    [L.rPost * 0.96, postLen * 0.84],
    [L.rPost * 1.12, postLen * 0.89],
    [L.rPost * 1.12, postLen],
    [0, postLen]
  ], lodSeg(18, 12));
  const postMesh = markNamedPart(makeMesh('beacon_column', postGeo, matBody));
  postMesh.position.set(0, L.postBotY, 0);
  animGroup.add(postMesh);
  postGeo.dispose();

  const hazardBandGeo = makeLatheProfile([
    [0, 0],
    [L.rPost * 1.08, 0],
    [L.rPost * 1.08, 0.11 * S],
    [0, 0.11 * S]
  ], lodSeg(18, 12));
  const hazardBand = makeMesh('column_hazard_collar', hazardBandGeo, matTrim);
  hazardBand.position.set(0, L.plinthH + L.flangeH + 0.16 * S, 0);
  animGroup.add(hazardBand);
  hazardBandGeo.dispose();

  const conduitX = -L.rPost * 1.38;
  const conduitZ = -L.rPost * 0.72;
  const conduitPts = [
    [conduitX, L.plinthH * 0.65, conduitZ - 0.04 * S],
    [conduitX, L.plinthH + 0.12 * S, conduitZ],
    [conduitX, L.controlY - 0.04 * S, conduitZ],
    [conduitX * 0.92, L.deckY - 0.06 * S, conduitZ * 0.85],
    [-L.rCup * 0.58, L.deckY + 0.03 * S, -L.rCup * 0.35]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, 0.019 * S, lodSeg(16, 10), 8, { capEnds: true });
  const conduitMesh = markNamedPart(makeMesh('power_conduit_pipe', conduitGeo, matSteel));
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.032 * S, 0.052 * S, 0.006 * S, 1, 2.5));
  const clampFracs = [0.24, 0.56, 0.80];
  for (const [ci, frac] of clampFracs.entries()) {
    const cy = L.postBotY + postLen * frac;
    const clampMesh = makeMesh(`conduit_clamp_${ci + 1}`, clampGeo, matRubber);
    clampMesh.position.set(conduitX * 0.82, cy, conduitZ * 0.82);
    clampMesh.rotation.y = Math.atan2(conduitX, conduitZ);
    animGroup.add(clampMesh);
  }
  clampGeo.dispose();

  // Rear cable gland box for Back-3/4 visual richness
  const glandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, 0.068 * S, 0.012 * S, 1, 2.5));
  const glandMesh = makeMesh('rear_cable_gland', glandGeo, matBody);
  glandMesh.position.set(0, L.controlY, -(L.rPost + 0.022 * S));
  animGroup.add(glandMesh);
  glandGeo.dispose();

  // 3. Front Armored Junction & Manual Override Control Box
  const jboxZ = L.rPost + L.boxD * 0.42;
  const jboxGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, 0.024 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' });
  const jboxMesh = markNamedPart(makeMesh('override_junction_box', jboxGeo, matBody));
  jboxMesh.position.set(0, L.controlY, jboxZ);
  animGroup.add(jboxMesh);
  jboxGeo.dispose();

  const plaqueW = L.boxW - 0.064 * S;
  const plaqueH = L.boxH - 0.068 * S;
  const plaqueGeo = makeRoundedBox(plaqueW, plaqueH, 0.016 * S, 0.004 * S, 1, 2.4);
  const plaqueMesh = makeMesh('junction_faceplate', plaqueGeo, matSteel);
  plaqueMesh.position.set(0, L.controlY, jboxZ + L.boxD * 0.5 - 0.014 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matWarningDecal = makeCanvasDecal('mat_beacon_warning_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(0, 0, w, h);
    const stripeH = Math.floor(h * 0.16);
    ctx2d.fillStyle = '#E5A823';
    ctx2d.fillRect(0, 0, w, stripeH);
    ctx2d.fillRect(0, h - stripeH, w, stripeH);
    ctx2d.fillStyle = '#1E2228';
    for (let sx = -stripeH; sx < w + stripeH; sx += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 0);
      ctx2d.lineTo(sx + 18, 0);
      ctx2d.lineTo(sx + 2, stripeH);
      ctx2d.lineTo(sx - 16, stripeH);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.beginPath();
      ctx2d.moveTo(sx, h - stripeH);
      ctx2d.lineTo(sx + 18, h - stripeH);
      ctx2d.lineTo(sx + 2, h);
      ctx2d.lineTo(sx - 16, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#E5A823';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, stripeH + 10, w - 20, h - stripeH * 2 - 20);
    ctx2d.fillStyle = '#FF3B4E';
    ctx2d.fillRect(22, stripeH + 22, w - 44, 48);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LOCKDOWN', w * 0.5, stripeH + 47, w - 58);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('ALARM UNIT', w * 0.5, h * 0.58, w - 48);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('SEC-04 // OVERRIDE', w * 0.5, h * 0.72, w - 48);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.14 });

  mountSurfaceDecal('junction_warning_decal', plaqueMesh, matWarningDecal, [plaqueW * 0.88, plaqueH * 0.74], {
    face: '+z',
    offsetUV: [0, -0.022 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Small localized status indicator LED at top of faceplate
  const ledBezelGeo = new THREE.CylinderGeometry(0.017 * S, 0.020 * S, 0.014 * S, 12);
  const ledBezel = makeMesh('status_led_bezel', ledBezelGeo, matSteel);
  ledBezel.rotation.x = Math.PI * 0.5;
  ledBezel.position.set(0, L.controlY + plaqueH * 0.38, jboxZ + L.boxD * 0.5 - 0.002 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledLensGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
  const ledLens = makeMesh('status_led_lens', ledLensGeo, matEmissive, false);
  ledLens.position.set(0, L.controlY + plaqueH * 0.38, jboxZ + L.boxD * 0.5 + 0.005 * S);
  animGroup.add(ledLens);
  ledLensGeo.dispose();

  // Manual alarm override lever mounted on +X side of junction box
  const leverBaseGeo = new THREE.CylinderGeometry(0.024 * S, 0.028 * S, 0.024 * S, 10);
  const leverBase = makeMesh('override_lever_hub', leverBaseGeo, matSteel);
  leverBase.rotation.z = -Math.PI * 0.5;
  leverBase.position.set(L.boxW * 0.5 + 0.008 * S, L.controlY + 0.02 * S, jboxZ);
  animGroup.add(leverBase);
  leverBaseGeo.dispose();

  const leverArmGeo = makeTaperedTube([
    [L.boxW * 0.5 + 0.010 * S, L.controlY + 0.02 * S, jboxZ],
    [L.boxW * 0.5 + 0.048 * S, L.controlY + 0.02 * S, jboxZ],
    [L.boxW * 0.5 + 0.056 * S, L.controlY + 0.115 * S, jboxZ + 0.032 * S]
  ], 0.009 * S, 10, 8, { capEnds: true });
  const leverArm = markNamedPart(makeMesh('override_lever_arm', leverArmGeo, matSteel));
  animGroup.add(leverArm);
  leverArmGeo.dispose();

  const leverKnobGeo = new THREE.SphereGeometry(0.022 * S, 12, 10);
  const leverKnob = makeMesh('override_lever_knob', leverKnobGeo, matLever);
  leverKnob.position.set(L.boxW * 0.5 + 0.056 * S, L.controlY + 0.125 * S, jboxZ + 0.035 * S);
  animGroup.add(leverKnob);
  leverKnobGeo.dispose();

  // 4. Heavy Cast-Iron Beacon Housing Deck, Cooling Fins & Gasket
  const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPost * 1.15, 0],
    [L.rCup * 0.84, L.cupH * 0.34],
    [L.rCup, L.cupH * 0.52],
    [L.rCup, L.cupH * 0.86],
    [L.rCup * 0.92, L.cupH],
    [0, L.cupH]
  ], lodSeg(20, 14)));
  const cupMesh = markNamedPart(makeMesh('beacon_lamp_housing', cupGeo, matBody));
  cupMesh.position.set(0, L.deckY, 0);
  animGroup.add(cupMesh);
  cupGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.cupH * 0.62, 0.044 * S, 0.004 * S, 1, 2.6));
  const rimRivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i * Math.PI * 2) / 6;
    const fin = makeMesh(`housing_cooling_fin_${i + 1}`, finGeo, matSteel);
    fin.position.set(Math.sin(ang) * (L.rCup * 0.82), L.deckY + L.cupH * 0.38, Math.cos(ang) * (L.rCup * 0.82));
    fin.rotation.y = ang;
    animGroup.add(fin);

    const rivet = makeMesh(`housing_rim_rivet_${i + 1}`, rimRivetGeo, matTrim);
    rivet.position.set(Math.sin(ang + Math.PI / 6) * (L.rCup * 0.96), L.deckY + L.cupH * 0.72, Math.cos(ang + Math.PI / 6) * (L.rCup * 0.96));
    animGroup.add(rivet);
  }
  finGeo.dispose();
  rimRivetGeo.dispose();

  const gasketGeo = new THREE.TorusGeometry(L.rDome * 1.02, 0.015 * S, 8, lodSeg(22, 14));
  const gasketMesh = makeMesh('dome_rubber_gasket', gasketGeo, matRubber);
  gasketMesh.rotation.x = Math.PI * 0.5;
  gasketMesh.position.set(0, L.domeBaseY + 0.004 * S, 0);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  // 5. Rotating Internal Reflector Carriage & Energy Core (Zeroed Rest Pose)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
    role: 'beacon_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 54, spinAxis: 'y' }
  }));

  const spindleGeo = makeLatheProfile([
    [0, -L.domeH * 0.36],
    [0.056 * S, -L.domeH * 0.36],
    [0.056 * S, -L.domeH * 0.24],
    [0.032 * S, -L.domeH * 0.16],
    [0.032 * S, -0.024 * S],
    [0, -0.024 * S]
  ], lodSeg(14, 10));
  const spindleMesh = makeMesh('rotor_spindle_base', spindleGeo, matSteel);
  rotorPivot.add(spindleMesh);
  spindleGeo.dispose();

  // Balanced dual opposing parabolic reflectors centered at [0, 0, 0] for zero radial eccentricity
  const reflectorGeo = makeCurvedPatch(0.095 * S, 0.115 * S, 0.009 * S, 5.2 / S, 3.8 / S, {
    segX: 10, segY: 8, oval: 0.9
  });
  for (const [ri, sz] of [[1, -1], [2, 1]]) {
    const refl = makeMesh(`rotor_reflector_${ri}`, reflectorGeo, matChrome);
    refl.position.set(0, 0.008 * S, sz * 0.048 * S);
    refl.rotation.y = sz < 0 ? 0 : Math.PI;
    rotorPivot.add(refl);
  }
  reflectorGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', rotorPivot, [0, 0.008 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const bulbGeo = makeLatheProfile([
    [0, -0.032 * S],
    [0.022 * S, -0.032 * S],
    [0.034 * S, -0.004 * S],
    [0.038 * S, 0.026 * S],
    [0.028 * S, 0.054 * S],
    [0.012 * S, 0.068 * S],
    [0, 0.072 * S]
  ], lodSeg(16, 10));
  const bulbMesh = markNamedPart(makeMesh('beacon_lamp_core', bulbGeo, matEmissive, false));
  corePivot.add(bulbMesh);
  bulbGeo.dispose();

  // 6. Translucent Tinted Fresnel Dome
  const domeGeo = makeLatheProfile([
    [0, 0],
    [L.rDome, 0],
    [L.rDome, L.domeH * 0.52],
    [L.rDome * 0.96, L.domeH * 0.66],
    [L.rDome * 0.84, L.domeH * 0.80],
    [L.rDome * 0.62, L.domeH * 0.92],
    [L.rDome * 0.30, L.domeH * 0.98],
    [0, L.domeH]
  ], lodSeg(22, 14));
  const domeMesh = markNamedPart(makeMesh('beacon_glass_dome', domeGeo, matGlass, false));
  domeMesh.position.set(0, L.domeBaseY, 0);
  animGroup.add(domeMesh);
  domeGeo.dispose();

  // 7. Optional Protective Wire Guard Cage
  if (hasGuardCage) {
    const cageTopY = L.domeBaseY + L.domeH + 0.028 * S;
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
      const cX = Math.cos(ang);
      const cZ = Math.sin(ang);
      const barPts = [
        [cX * (L.rCup * 0.90), L.domeBaseY - 0.024 * S, cZ * (L.rCup * 0.90)],
        [cX * L.rCage, L.domeBaseY + L.domeH * 0.26, cZ * L.rCage],
        [cX * L.rCage, L.domeBaseY + L.domeH * 0.62, cZ * L.rCage],
        [cX * (L.rCage * 0.72), L.domeBaseY + L.domeH * 0.92, cZ * (L.rCage * 0.72)],
        [cX * 0.036 * S, cageTopY, cZ * 0.036 * S]
      ];
      const barGeo = makeTaperedTube(barPts, 0.0085 * S, 12, 8, { capEnds: true });
      const barMesh = makeMesh(`guard_cage_bar_${i + 1}`, barGeo, matTrim);
      animGroup.add(barMesh);
      barGeo.dispose();
    }

    for (const [ri, rY, rRad] of [[1, L.domeBaseY + L.domeH * 0.28, L.rCage], [2, L.domeBaseY + L.domeH * 0.64, L.rCage * 0.98]]) {
      const ringGeo = new THREE.TorusGeometry(rRad, 0.0075 * S, 8, lodSeg(22, 14));
      const ringMesh = makeMesh(`guard_cage_ring_${ri}`, ringGeo, matTrim);
      ringMesh.rotation.x = Math.PI * 0.5;
      ringMesh.position.set(0, rY, 0);
      animGroup.add(ringMesh);
      ringGeo.dispose();
    }

    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.056 * S, 0],
      [0.052 * S, 0.018 * S],
      [0.032 * S, 0.032 * S],
      [0, 0.034 * S]
    ], lodSeg(14, 10)));
    const capMesh = markNamedPart(makeMesh('guard_cage_cap', capGeo, matBody));
    capMesh.position.set(0, cageTopY - 0.008 * S, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    const eyeGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 8, 14);
    const eyeMesh = makeMesh('guard_lifting_eye', eyeGeo, matSteel);
    eyeMesh.position.set(0, cageTopY + 0.036 * S, 0);
    animGroup.add(eyeMesh);
    eyeGeo.dispose();
  }

  // 8. Optional Twin Industrial Bullhorn Siren Trumpets
  if (hasSirenHorns) {
    const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 2.08, 0.044 * S, 0.056 * S, 0.008 * S, 1, 2.6));
    const yokeMesh = markNamedPart(makeMesh('siren_crossbar_yoke', yokeGeo, matBody));
    yokeMesh.position.set(0, L.hornY, 0);
    animGroup.add(yokeMesh);
    yokeGeo.dispose();

    const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.046 * S, 0],
      [0.052 * S, 0.03 * S],
      [0.042 * S, 0.09 * S],
      [0.058 * S, 0.16 * S],
      [0.096 * S, 0.23 * S],
      [0.122 * S, 0.26 * S],
      [0.114 * S, 0.268 * S],
      [0.092 * S, 0.22 * S],
      [0.038 * S, 0.10 * S],
      [0, 0.09 * S]
    ], lodSeg(18, 12)));

    const plugGeo = makeLatheProfile([
      [0, 0],
      [0.034 * S, 0],
      [0.026 * S, 0.055 * S],
      [0.012 * S, 0.095 * S],
      [0, 0.105 * S]
    ], lodSeg(12, 8));

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const hX = sx * L.yokeHalfW;
      const hornGrp = new THREE.Group();
      hornGrp.name = `siren_horn_${sideTag}_group`;
      hornGrp.position.set(hX, L.hornY + 0.052 * S, 0.01 * S);
      hornGrp.rotation.set(0.14, sx * 0.42, 0);

      const bell = markNamedPart(makeMesh(`siren_bell_${sideTag}`, bellGeo, matSteel));
      bell.rotation.x = Math.PI * 0.5;
      bell.position.set(0, 0, -0.09 * S);
      hornGrp.add(bell);

      const plug = makeMesh(`siren_phase_plug_${sideTag}`, plugGeo, matTrim);
      plug.rotation.x = Math.PI * 0.5;
      plug.position.set(0, 0, 0.01 * S);
      hornGrp.add(plug);

      animGroup.add(hornGrp);

      makeStrutBetween(`siren_bracket_${sideTag}`, [hX, L.hornY, 0], [hX, L.hornY + 0.052 * S, 0.01 * S], 0.016 * S, matBody, {
        embed: 0.015 * S,
        radialSeg: 8,
        parent: animGroup
      });
    }
    bellGeo.dispose();
    plugGeo.dispose();
  }

  // 9. Sockets & Analytical Physics Collider
  addSocket('vfx_origin', corePivot, [0, 0.018 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_muzzle']
  });
  addSocket('port_a', animGroup, [conduitX, L.plinthH * 0.65, conduitZ - 0.04 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_prison_alarm_beacon',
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