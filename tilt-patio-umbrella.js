// Asset: tilt_patio_umbrella | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Articulated push-button tilt patio umbrella with hand crank, 8-rib double-vent canopy, and optional solar LEDs.

export const meta = {
  id: 'tilt_patio_umbrella',
  name: 'Tilt Patio Umbrella',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'tiltable_canopy', 'crank_mechanism', 'night_solar_lights', 'customizable_colorway'],
  sceneTags: ['patio', 'umbrella', 'outdoor', 'camping', 'resort', 'shade', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Front weighted base ledge for placing a small citronella candle or coaster',
    interior_socket: 'Under-hub hanging hook for a patio lantern or decorative charm',
    top_stack: 'Canopy apex mount for a small weathervane, bird prop, or status beacon'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'riviera_stripe',
      options: ['riviera_stripe', 'terracotta_resort', 'coastal_navy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    canopySpan: {
      type: 'number',
      group: 'proportion',
      default: 2.50,
      min: 2.10,
      max: 2.90,
      step: 0.10
    },
    hasSolarLights: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.15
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Riviera Resort Tilt',
      values: { colorway: 'riviera_stripe', accentColor: '', canopySpan: 2.50, hasSolarLights: true, tiltAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bistro Shade',
      values: { colorway: 'coastal_navy', accentColor: '', canopySpan: 2.10, hasSolarLights: false, tiltAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Terracotta Canopy',
      values: { colorway: 'terracotta_resort', accentColor: '', canopySpan: 2.90, hasSolarLights: true, tiltAmount: 0.70, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Evening Solar Patio',
      values: { colorway: 'terracotta_resort', accentColor: '#FF9E2C', canopySpan: 2.60, hasSolarLights: true, tiltAmount: 0.20, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Steep Coastal Shade',
      values: { colorway: 'coastal_navy', accentColor: '#00E5FF', canopySpan: 2.40, hasSolarLights: false, tiltAmount: 0.90, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'folding_camp_chair',
    'teak_patio_side_table',
    'solar_patio_lantern',
    'wicker_picnic_cooler'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeLatheProfile, makeLoftSurface, makeBeveledExtrude,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['riviera_stripe', 'terracotta_resort', 'coastal_navy'], 'riviera_stripe');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const canopySpan = clamp(options.canopySpan, 2.10, 2.90, 2.50);
  const hasSolarLights = options.hasSolarLights !== undefined ? Boolean(options.hasSolarLights) : true;
  const tiltAmount = clamp(options.tiltAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, canopySpan, hasSolarLights, tiltAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    riviera_stripe:    { canopyA: '#2D8A7B', canopyB: '#FFF6E5', wood: '#9C6B3F', stone: '#68707C', frame: '#363D47', trim: '#D4A24C', glow: '#FF9E2C' },
    terracotta_resort: { canopyA: '#C85A3A', canopyB: '#F8EAD4', wood: '#7D4E2B', stone: '#7C7268', frame: '#3C3530', trim: '#DDA94B', glow: '#FFB347' },
    coastal_navy:      { canopyA: '#284B7A', canopyB: '#F4F7FB', wood: '#B08454', stone: '#5E6672', frame: '#2E3540', trim: '#C2CDD8', glow: '#FFE599' }
  };
  const pal = PALETTES[colorway] || PALETTES.riviera_stripe;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rCanopy = (canopySpan * 0.5) * S;
  const L = strictLayout({
    S,
    rCanopy,
    rBase: 0.28 * S,
    baseH: 0.095 * S,
    rCollar: 0.044 * S,
    collarH: 0.24 * S,
    rPole: 0.026 * S,
    crankY: 1.12 * S,
    tiltY: 1.78 * S,
    upperPoleLen: 0.64 * S,
    runnerLocalY: 0.18 * S,
    canopyDrop: 0.36 * S,
    eaveLocalY: 0.28 * S,
    rVent: rCanopy * 0.34,
    ventLiftY: 0.058 * S,
    ventH: 0.105 * S,
    valanceH: 0.125 * S,
    tiltMaxRad: 0.66
  });

  const smooth = roleProfile.smoothness || 2.4;
  const matCanopyA = makeMat('mat_umbrella_canopy_a', 'cloth_accent', {
    color: pal.canopyA, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matCanopyB = makeMat('mat_umbrella_canopy_b', 'primary_surface', {
    color: pal.canopyB, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matStone = makeMat('mat_umbrella_base', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.04, microKind: 'stone'
  });
  const matWood = makeMat('mat_umbrella_pole', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.03, microKind: 'wood'
  });
  const matFrame = makeMat('mat_umbrella_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84, microKind: 'metal'
  });
  const matTrim = makeMat('mat_umbrella_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_umbrella_rubber', 'secondary_trim', {
    color: '#2B3038', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_umbrella_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matPlaqueDecal = makeCanvasDecal('mat_umbrella_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F6DC97';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SOLARIS PATIO', w * 0.5, h * 0.42, w - 36);
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillText('AUTO-TILT · SERIES IV', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 112, roughness: 0.30, metalness: 0.42 });

  const matSolarDecal = makeCanvasDecal('mat_umbrella_solar_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#14243B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4E86B8';
    ctx2d.lineWidth = 3;
    for (let i = 1; i < 6; i++) {
      const p = (w / 6) * i;
      ctx2d.beginPath(); ctx2d.moveTo(p, 8); ctx2d.lineTo(p, h - 8); ctx2d.stroke();
      ctx2d.beginPath(); ctx2d.moveTo(8, p); ctx2d.lineTo(w - 8, p); ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#9BC8EE';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { width: 256, height: 256, roughness: 0.16, metalness: 0.38, clipCircle: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.riviera_stripe;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_umbrella_canopy_a) matByName.mat_umbrella_canopy_a.color.set(p.canopyA);
    if (matByName.mat_umbrella_canopy_b) matByName.mat_umbrella_canopy_b.color.set(p.canopyB);
    if (matByName.mat_umbrella_pole) matByName.mat_umbrella_pole.color.set(p.wood);
    if (matByName.mat_umbrella_base) matByName.mat_umbrella_base.color.set(p.stone);
    if (matByName.mat_umbrella_frame) matByName.mat_umbrella_frame.color.set(p.frame);
    if (matByName.mat_umbrella_trim) matByName.mat_umbrella_trim.color.set(p.trim);
    if (matByName.mat_umbrella_glow) {
      matByName.mat_umbrella_glow.color.set(gHex);
      setDayEmissive(matByName.mat_umbrella_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_umbrella_glow, gHex, 1.55);
    }
  });

  // ---- 1. Weighted Patio Base, Feet & Locking Collar ----
  const baseGeo = makeLatheProfile([
    [0, 0.008 * S],
    [L.rBase * 0.96, 0.008 * S],
    [L.rBase, 0.022 * S],
    [L.rBase, 0.056 * S],
    [L.rBase * 0.90, L.baseH * 0.84],
    [L.rBase * 0.56, L.baseH],
    [L.rCollar * 1.45, L.baseH],
    [0, L.baseH]
  ], 16);
  const baseMesh = markNamedPart(makeMesh('umbrella_weighted_base', baseGeo, matStone));
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footPadGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.038 * S, 0.012 * S], [0.032 * S, 0.018 * S], [0, 0.018 * S]
  ], 10);
  const baseRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.022 * S, L.rBase * 0.66, 0.006 * S, 1, smooth));
  for (let i = 0; i < 4; i++) {
    const ang = (i + 0.5) * (Math.PI * 0.5);
    const pad = makeMesh(`umbrella_base_foot_${i + 1}`, footPadGeo, matRubber);
    pad.position.set(Math.cos(ang) * L.rBase * 0.78, 0, Math.sin(ang) * L.rBase * 0.78);
    animGroup.add(pad);

    const ribAng = i * (Math.PI * 0.5);
    const rib = makeMesh(`umbrella_base_rib_${i + 1}`, baseRibGeo, matFrame);
    rib.position.set(Math.sin(ribAng) * L.rBase * 0.48, L.baseH * 0.88, Math.cos(ribAng) * L.rBase * 0.48);
    rib.rotation.y = ribAng;
    animGroup.add(rib);
  }
  footPadGeo.dispose();
  baseRibGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, L.baseH - 0.012 * S],
    [L.rCollar * 1.65, L.baseH - 0.012 * S],
    [L.rCollar * 1.65, L.baseH + 0.022 * S],
    [L.rCollar * 1.12, L.baseH + 0.032 * S],
    [L.rCollar, L.baseH + L.collarH - 0.022 * S],
    [L.rCollar * 1.16, L.baseH + L.collarH - 0.010 * S],
    [L.rCollar * 1.16, L.baseH + L.collarH],
    [0, L.baseH + L.collarH]
  ], 14);
  const collarMesh = markNamedPart(makeMesh('umbrella_stand_collar', collarGeo, matFrame));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const boltGeo = new THREE.SphereGeometry(0.008 * S, 6, 5);
  for (let i = 0; i < 4; i++) {
    const a = (i + 0.5) * (Math.PI * 0.5);
    const bolt = makeMesh(`umbrella_collar_bolt_${i + 1}`, boltGeo, matTrim);
    bolt.position.set(Math.cos(a) * L.rCollar * 1.38, L.baseH + 0.022 * S, Math.sin(a) * L.rCollar * 1.38);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const thumbKnobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.044 * S, 0.016 * S, 0.005 * S, 1, smooth));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const knobY = L.baseH + L.collarH * 0.62;
    makeStrutBetween(
      `umbrella_thumbscrew_stem_${tag}`,
      [sgn * (L.rCollar * 0.7), knobY, 0],
      [sgn * (L.rCollar + 0.036 * S), knobY, 0],
      0.007 * S, matTrim, { parent: animGroup, embed: 0.008 * S }
    );
    const knob = makeMesh(`umbrella_thumbscrew_knob_${tag}`, thumbKnobGeo, matTrim);
    knob.position.set(sgn * (L.rCollar + 0.042 * S), knobY, 0);
    animGroup.add(knob);
  }
  thumbKnobGeo.dispose();

  const plaqueHost = makeMesh('umbrella_brand_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.048 * S, 0.018 * S, 0.005 * S, 1, smooth)), matTrim);
  plaqueHost.position.set(0, L.baseH + L.collarH * 0.34, L.rCollar + 0.008 * S);
  animGroup.add(plaqueHost);
  mountSurfaceDecal('umbrella_brand_decal', plaqueHost, matPlaqueDecal, [0.102 * S, 0.038 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // ---- 2. Lower Pole, Crank Gearbox & Lever Pivot ----
  const lowerPoleGeo = makeLatheProfile([
    [0, L.baseH + 0.05 * S],
    [L.rPole, L.baseH + 0.05 * S],
    [L.rPole, L.tiltY - 0.04 * S],
    [L.rPole * 1.18, L.tiltY - 0.032 * S],
    [L.rPole * 1.18, L.tiltY - 0.012 * S],
    [0, L.tiltY - 0.012 * S]
  ], 12);
  const lowerPole = markNamedPart(makeMesh('umbrella_lower_pole', lowerPoleGeo, matWood));
  animGroup.add(lowerPole);
  lowerPoleGeo.dispose();

  const crankHousing = markNamedPart(makeMesh(
    'umbrella_crank_housing',
    bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.135 * S, 0.098 * S, 0.016 * S, 2, smooth)),
    matFrame
  ));
  crankHousing.position.set(0, L.crankY, 0.018 * S);
  animGroup.add(crankHousing);

  const crankBandGeo = makeLatheProfile([
    [0, -0.012 * S], [L.rPole * 1.32, -0.012 * S], [L.rPole * 1.32, 0.012 * S], [0, 0.012 * S]
  ], 12);
  for (const [bIdx, by] of [[1, L.crankY - 0.072 * S], [2, L.crankY + 0.072 * S]]) {
    const cBand = makeMesh(`umbrella_crank_collar_${bIdx}`, crankBandGeo, matTrim);
    cBand.position.set(0, by, 0);
    animGroup.add(cBand);
  }
  crankBandGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0.046 * S, L.crankY, 0.022 * S], {
    role: 'crank_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    defaultOpenRatio: tiltAmount
  }));
  const leverOff = makeOffsetGroup(leverPivot, 'lever_crank_offset', { rot: [tiltAmount * Math.PI * 1.5, 0, 0] });

  const crankHubGeo = makeLatheProfile([[0, -0.012 * S], [0.022 * S, -0.012 * S], [0.020 * S, 0.024 * S], [0, 0.024 * S]], 10);
  const crankHub = makeMesh('umbrella_crank_hub', crankHubGeo, matTrim);
  crankHub.rotation.z = -Math.PI * 0.5;
  leverOff.add(crankHub);
  crankHubGeo.dispose();

  makeStrutBetween('umbrella_crank_arm', [0.014 * S, 0, 0], [0.022 * S, -0.105 * S, 0], 0.009 * S, matTrim, { parent: leverOff, embed: 0.008 * S });
  makeStrutBetween('umbrella_crank_spindle', [0.018 * S, -0.105 * S, 0], [0.092 * S, -0.105 * S, 0], 0.007 * S, matTrim, { parent: leverOff, embed: 0.006 * S });

  const crankGripGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.017 * S, 0.018 * S], [0.015 * S, 0.048 * S], [0.018 * S, 0.068 * S], [0.012 * S, 0.076 * S], [0, 0.076 * S]
  ], 10);
  const crankGrip = markNamedPart(makeMesh('umbrella_crank_grip', crankGripGeo, matRubber));
  crankGrip.rotation.z = -Math.PI * 0.5;
  crankGrip.position.set(0.024 * S, -0.105 * S, 0);
  leverOff.add(crankGrip);
  crankGripGeo.dispose();

  // ---- 3. Push-Button Tilt Knuckle & Canopy Tilt Pivot ----
  const knuckleLower = markNamedPart(makeMesh(
    'umbrella_tilt_knuckle_lower',
    bakeConvexEdgeHighlight(makeRoundedBox(0.076 * S, 0.084 * S, 0.074 * S, 0.014 * S, 2, smooth)),
    matFrame
  ));
  knuckleLower.position.set(0, L.tiltY - 0.024 * S, 0);
  animGroup.add(knuckleLower);

  const tiltPinGeo = makeLatheProfile([[0, -0.044 * S], [0.012 * S, -0.044 * S], [0.012 * S, 0.044 * S], [0, 0.044 * S]], 10);
  const tiltPin = makeMesh('umbrella_tilt_pin', tiltPinGeo, matTrim);
  tiltPin.rotation.z = -Math.PI * 0.5;
  tiltPin.position.set(0, L.tiltY, 0);
  animGroup.add(tiltPin);
  tiltPinGeo.dispose();

  const tiltButton = markNamedPart(makeMesh(
    'umbrella_tilt_button',
    bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.032 * S, 0.024 * S, 0.008 * S, 1, smooth)),
    matTrim
  ));
  tiltButton.position.set(0, L.tiltY - 0.016 * S, 0.038 * S);
  animGroup.add(tiltButton);

  const canopyTiltPivot = markNamedPart(mountPivotAtLocal('canopy_tilt_pivot', animGroup, [0, L.tiltY, 0], {
    role: 'canopy_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: tiltAmount
  }));
  const canopyTiltOff = makeOffsetGroup(canopyTiltPivot, 'canopy_tilt_offset', {
    rot: [tiltAmount * L.tiltMaxRad, 0, 0]
  });

  const knuckleUpper = makeMesh(
    'umbrella_tilt_knuckle_upper',
    bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.076 * S, 0.064 * S, 0.012 * S, 2, smooth)),
    matFrame
  );
  knuckleUpper.position.set(0, 0.028 * S, 0);
  canopyTiltOff.add(knuckleUpper);

  const upperPoleGeo = makeLatheProfile([
    [0, 0.02 * S],
    [L.rPole * 0.96, 0.02 * S],
    [L.rPole * 0.96, L.upperPoleLen + L.ventLiftY + L.ventH * 0.65],
    [0, L.upperPoleLen + L.ventLiftY + L.ventH * 0.65]
  ], 12);
  const upperPole = markNamedPart(makeMesh('umbrella_upper_pole', upperPoleGeo, matWood));
  canopyTiltOff.add(upperPole);
  upperPoleGeo.dispose();

  const runnerGeo = makeLatheProfile([
    [0, L.runnerLocalY - 0.038 * S],
    [L.rPole * 1.65, L.runnerLocalY - 0.038 * S],
    [L.rPole * 1.95, L.runnerLocalY - 0.010 * S],
    [L.rPole * 1.95, L.runnerLocalY + 0.018 * S],
    [L.rPole * 1.55, L.runnerLocalY + 0.042 * S],
    [0, L.runnerLocalY + 0.042 * S]
  ], 12);
  const runnerMesh = markNamedPart(makeMesh('umbrella_runner_hub', runnerGeo, matFrame));
  canopyTiltOff.add(runnerMesh);
  runnerGeo.dispose();

  const topHubGeo = makeLatheProfile([
    [0, L.upperPoleLen - 0.055 * S],
    [L.rPole * 1.85, L.upperPoleLen - 0.055 * S],
    [L.rPole * 2.10, L.upperPoleLen - 0.024 * S],
    [L.rPole * 1.75, L.upperPoleLen + 0.012 * S],
    [0, L.upperPoleLen + 0.012 * S]
  ], 12);
  const topHubMesh = makeMesh('umbrella_top_notch_hub', topHubGeo, matFrame);
  canopyTiltOff.add(topHubMesh);
  topHubGeo.dispose();

  // ---- 4. 8-Rib Frame, Spreader Struts, Alternating Striped Canopy & Scalloped Valance ----
  const ribCount = 8;
  const apothem = L.rCanopy * Math.cos(Math.PI / ribCount);
  const halfEdge = L.rCanopy * Math.sin(Math.PI / ribCount);

  const gorePath = [
    [0, L.upperPoleLen + 0.008 * S, 0.040 * S],
    [0, L.upperPoleLen - L.canopyDrop * 0.20, apothem * 0.34],
    [0, L.upperPoleLen - L.canopyDrop * 0.56, apothem * 0.68],
    [0, L.eaveLocalY + 0.006 * S, apothem * 1.005]
  ];
  const goreStations = [
    { t: 0.0, profile: 'rect', scaleX: 0.014 * S, scaleY: 0.040 * S * Math.tan(Math.PI / ribCount) * 0.96 },
    { t: 0.34, profile: 'rect', scaleX: 0.016 * S, scaleY: apothem * 0.34 * Math.tan(Math.PI / ribCount) * 0.985 },
    { t: 0.68, profile: 'rect', scaleX: 0.016 * S, scaleY: apothem * 0.68 * Math.tan(Math.PI / ribCount) * 0.990 },
    { t: 1.0, profile: 'rect', scaleX: 0.014 * S, scaleY: halfEdge * 0.992 }
  ];
  const goreGeo = makeLoftSurface(gorePath, goreStations, {
    tubularSeg: 6, radialSeg: 4, normalHint: [0, 1, 0], binormalHint: [1, 0, 0]
  });

  const valW = halfEdge * 0.97;
  const valPts = [
    [-valW, 0],
    [valW, 0],
    [valW, -L.valanceH * 0.74],
    [valW * 0.66, -L.valanceH],
    [valW * 0.33, -L.valanceH * 0.72],
    [0, -L.valanceH],
    [-valW * 0.33, -L.valanceH * 0.72],
    [-valW * 0.66, -L.valanceH],
    [-valW, -L.valanceH * 0.74]
  ];
  const valanceGeo = makeBeveledExtrude(valPts, 0.012 * S, 0.003 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1
  });

  const tipCapGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  const ledPodGeo = new THREE.SphereGeometry(0.017 * S, 8, 6);
  const ledHousingGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.019 * S, 0.018 * S], [0, 0.018 * S]], 8);

  for (let i = 0; i < ribCount; i++) {
    const goreAng = i * (Math.PI * 2 / ribCount);
    const ribAng = (i + 0.5) * (Math.PI * 2 / ribCount);
    const goreMat = i % 2 === 0 ? matCanopyA : matCanopyB;

    const gore = makeMesh(`umbrella_canopy_gore_${i + 1}`, goreGeo, goreMat);
    gore.rotation.y = goreAng;
    canopyTiltOff.add(gore);

    const valGroup = makeGroup(`umbrella_valance_grp_${i + 1}`);
    valGroup.rotation.y = goreAng;
    const valMesh = makeMesh(`umbrella_valance_${i + 1}`, valanceGeo, goreMat);
    valMesh.position.set(0, L.eaveLocalY + 0.004 * S, apothem * 1.002);
    valMesh.rotation.x = 0.05;
    valGroup.add(valMesh);
    canopyTiltOff.add(valGroup);

    const rx = Math.sin(ribAng);
    const rz = Math.cos(ribAng);
    const ribStart = [rx * 0.036 * S, L.upperPoleLen - 0.025 * S, rz * 0.036 * S];
    const ribEnd = [rx * L.rCanopy * 0.99, L.eaveLocalY + 0.008 * S, rz * L.rCanopy * 0.99];
    makeStrutBetween(`umbrella_main_rib_${i + 1}`, ribStart, ribEnd, 0.010 * S, matFrame, {
      parent: canopyTiltOff, embed: 0.012 * S, radialSeg: 6
    });

    const midT = 0.48;
    const ribMid = [
      ribStart[0] + (ribEnd[0] - ribStart[0]) * midT,
      ribStart[1] + (ribEnd[1] - ribStart[1]) * midT - 0.006 * S,
      ribStart[2] + (ribEnd[2] - ribStart[2]) * midT
    ];
    const strutStart = [rx * 0.040 * S, L.runnerLocalY + 0.004 * S, rz * 0.040 * S];
    makeStrutBetween(`umbrella_spreader_strut_${i + 1}`, strutStart, ribMid, 0.0075 * S, matTrim, {
      parent: canopyTiltOff, embed: 0.010 * S, radialSeg: 6
    });

    const tipCap = makeMesh(`umbrella_rib_tip_${i + 1}`, tipCapGeo, matTrim);
    tipCap.position.set(ribEnd[0], ribEnd[1], ribEnd[2]);
    canopyTiltOff.add(tipCap);

    if (hasSolarLights) {
      const ledT = 0.68;
      const lx = ribStart[0] + (ribEnd[0] - ribStart[0]) * ledT;
      const ly = ribStart[1] + (ribEnd[1] - ribStart[1]) * ledT - 0.016 * S;
      const lz = ribStart[2] + (ribEnd[2] - ribStart[2]) * ledT;
      const lHouse = makeMesh(`umbrella_led_housing_${i + 1}`, ledHousingGeo, matFrame);
      lHouse.position.set(lx, ly + 0.004 * S, lz);
      const lPod = makeMesh(`umbrella_led_bulb_${i + 1}`, ledPodGeo, matGlow, false);
      lPod.position.set(lx, ly - 0.004 * S, lz);
      canopyTiltOff.add(lHouse, lPod);
    }
  }
  goreGeo.dispose();
  valanceGeo.dispose();
  tipCapGeo.dispose();
  ledPodGeo.dispose();
  ledHousingGeo.dispose();

  // ---- 5. Double-Tier Wind Vent Cap & Solar Collector / Finial ----
  const ventBaseY = L.upperPoleLen + L.ventLiftY - 0.045 * S;
  const ventApexY = L.upperPoleLen + L.ventLiftY + L.ventH;
  const ventCapGeo = makeLatheProfile([
    [0, ventBaseY + 0.025 * S],
    [L.rVent * 0.94, ventBaseY],
    [L.rVent, ventBaseY + 0.014 * S],
    [L.rVent * 0.56, ventBaseY + L.ventH * 0.68],
    [0.048 * S, ventApexY],
    [0, ventApexY]
  ], 8);
  const ventCap = markNamedPart(makeMesh('umbrella_wind_vent_cap', ventCapGeo, matCanopyA));
  ventCap.rotation.y = Math.PI / 8;
  canopyTiltOff.add(ventCap);
  ventCapGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const a = (i + 0.5) * (Math.PI * 0.5);
    makeStrutBetween(
      `umbrella_vent_post_${i + 1}`,
      [Math.cos(a) * L.rVent * 0.44, L.upperPoleLen - 0.02 * S, Math.sin(a) * L.rVent * 0.44],
      [Math.cos(a) * L.rVent * 0.44, ventBaseY + 0.04 * S, Math.sin(a) * L.rVent * 0.44],
      0.007 * S, matFrame, { parent: canopyTiltOff, embed: 0.010 * S }
    );
  }

  if (hasSolarLights) {
    const solarCapGeo = makeLatheProfile([
      [0, ventApexY - 0.012 * S],
      [0.105 * S, ventApexY - 0.012 * S],
      [0.118 * S, ventApexY + 0.010 * S],
      [0.108 * S, ventApexY + 0.032 * S],
      [0, ventApexY + 0.032 * S]
    ], 12);
    const solarCap = markNamedPart(makeMesh('umbrella_solar_panel_cap', solarCapGeo, matFrame));
    canopyTiltOff.add(solarCap);
    solarCapGeo.dispose();

    mountSurfaceDecal('umbrella_solar_cell_decal', solarCap, matSolarDecal, [0.185 * S, 0.185 * S], {
      face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: canopyTiltOff
    });

    const hubLightRing = markNamedPart(makeMesh(
      'umbrella_hub_downlight',
      new THREE.TorusGeometry(L.rPole * 1.85, 0.012 * S, 8, 16),
      matGlow, false
    ));
    hubLightRing.rotation.x = Math.PI * 0.5;
    hubLightRing.position.set(0, L.runnerLocalY - 0.036 * S, 0);
    canopyTiltOff.add(hubLightRing);
  } else {
    const finialGeo = makeLatheProfile([
      [0, ventApexY - 0.012 * S],
      [0.056 * S, ventApexY - 0.012 * S],
      [0.048 * S, ventApexY + 0.014 * S],
      [0.024 * S, ventApexY + 0.028 * S],
      [0.038 * S, ventApexY + 0.062 * S],
      [0.022 * S, ventApexY + 0.095 * S],
      [0, ventApexY + 0.112 * S]
    ], 12);
    const finialMesh = markNamedPart(makeMesh('umbrella_brass_finial', finialGeo, matTrim));
    canopyTiltOff.add(finialMesh);
    finialGeo.dispose();
  }

  // ---- 6. Sockets & Analytical Colliders ----
  addSocket('slot_1', animGroup, [0, L.baseH + 0.005 * S, L.rBase * 0.58], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', canopyTiltOff, [0, L.runnerLocalY - 0.065 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', canopyTiltOff, [0, ventApexY + (hasSolarLights ? 0.036 : 0.112) * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([baseMesh, collarMesh, lowerPole, crankHousing], {
    name: 'col_umbrella_stand', type: 'box', parentNode: animGroup, layer: 'prop'
  });
  addAutoCollider(canopyTiltOff, {
    name: 'col_umbrella_canopy', type: 'box', parentNode: canopyTiltOff, layer: 'prop'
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