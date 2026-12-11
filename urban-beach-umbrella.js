// Asset: urban_beach_umbrella | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Urban coastal promenade beach umbrella with weighted concrete plinth, hand-crank tilt hinge, vented striped canopy, optional clamp-on side tray, and under-canopy solar LED bulbs.
export const meta = {
  id: 'urban_beach_umbrella',
  name: 'Urban Beach Umbrella',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.25,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'tiltable_canopy', 'night_luminaire', 'customizable_colorway'],
  sceneTags: ['urban', 'beach', 'umbrella', 'promenade', 'patio', 'outdoor', 'shade', 'coastal'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Under-canopy hub hook for hanging solar lanterns or status VFX',
    top_stack: 'Finial cap mount atop the umbrella canopy for pennants or small markers',
    cup_slot: 'Primary coaster well on the clamp-on side tray for drinks or beach pickups',
    slot_1: 'Secondary tray well or plinth deck slot for small outdoor props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'riviera_stripe',
      options: ['riviera_stripe', 'sunset_terracotta', 'midnight_promenade']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    canopyRadius: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.85,
      max: 1.45,
      step: 0.05
    },
    hasSideTrayAndSolarLamp: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Riviera Promenade Umbrella',
      values: { colorway: 'riviera_stripe', accentColor: '', canopyRadius: 1.15, hasSideTrayAndSolarLamp: true, tiltAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Terracotta Shade',
      values: { colorway: 'sunset_terracotta', accentColor: '', canopyRadius: 0.85, hasSideTrayAndSolarLamp: false, tiltAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Cabana Umbrella',
      values: { colorway: 'riviera_stripe', accentColor: '', canopyRadius: 1.45, hasSideTrayAndSolarLamp: true, tiltAmount: 0.4, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Midnight Bistro Glow',
      values: { colorway: 'midnight_promenade', accentColor: '#FF9E2C', canopyRadius: 1.20, hasSideTrayAndSolarLamp: true, tiltAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tilted Sunset Parasol',
      values: { colorway: 'sunset_terracotta', accentColor: '#00E5FF', canopyRadius: 1.30, hasSideTrayAndSolarLamp: false, tiltAmount: 0.7, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'urban_beach_lounger',
    'promenade_cooler_box',
    'coastal_lifeguard_buoy',
    'patio_bistro_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['riviera_stripe', 'sunset_terracotta', 'midnight_promenade'], 'riviera_stripe');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const canopyRadius = clamp(options.canopyRadius, 0.85, 1.45, 1.15);
  const hasSideTrayAndSolarLamp = options.hasSideTrayAndSolarLamp !== undefined ? Boolean(options.hasSideTrayAndSolarLamp) : true;
  const tiltAmount = clamp(options.tiltAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, canopyRadius, hasSideTrayAndSolarLamp, tiltAmount, nightMode, scale: scaleVal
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
    riviera_stripe:     { primary: '#2F6FD6', stripe: '#FFF6E5', trim: '#D4A24C', wood: '#9C6B3F', stone: '#8E949C', iron: '#3A414A', glow: '#FF9E2C' },
    sunset_terracotta:  { primary: '#D96443', stripe: '#F8E9D2', trim: '#C89242', wood: '#875732', stone: '#9B9286', iron: '#423934', glow: '#FFB84D' },
    midnight_promenade: { primary: '#283B5B', stripe: '#E4EAF2', trim: '#B8C4D0', wood: '#6E4726', stone: '#68707A', iron: '#2E333B', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.riviera_stripe;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const footH = 0.024 * S;
  const baseH = 0.145 * S;
  const rBase = 0.34 * S;
  const sleeveH = 0.24 * S;
  const rPole = 0.032 * S;
  const tiltHingeY = 1.56 * S;
  const upperPoleLen = 0.78 * S;
  const rCanopy = canopyRadius * S;
  const canopyApexY = upperPoleLen - 0.04 * S;
  const canopyDrop = 0.33 * S;
  const canopyRimY = canopyApexY - canopyDrop;
  const valanceH = 0.145 * S;
  const runnerY = 0.25 * S;
  const ventLift = 0.055 * S;
  const rVent = rCanopy * 0.30;
  const ventH = 0.11 * S;
  const finialH = 0.095 * S;
  const crankY = 1.08 * S;
  const trayY = 0.80 * S;
  const rTray = 0.22 * S;
  const trayOffsetX = 0.24 * S;
  const trayOffsetZ = 0.11 * S;
  const L = strictLayout({
    S, footH, baseH, rBase, sleeveH, rPole, tiltHingeY, upperPoleLen,
    rCanopy, canopyApexY, canopyDrop, canopyRimY, valanceH, runnerY,
    ventLift, rVent, ventH, finialH, crankY, trayY, rTray, trayOffsetX, trayOffsetZ,
    hasSideTrayAndSolarLamp
  });

  const matCanopyPrimary = makeMat('mat_canopy_primary', 'primary_surface', {
    color: pal.primary, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
  });
  const matCanopyStripe = makeMat('mat_canopy_stripe', 'cloth_accent', {
    color: pal.stripe, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
  });
  const matPoleWood = makeMat('mat_pole_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.04,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matConcrete = makeMat('mat_base_concrete', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matHardware = makeMat('mat_hardware_metal', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_dark_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82
  });
  const matRubber = makeMat('mat_rubber_feet', 'secondary_trim', {
    color: '#2A2E35', roughness: 0.86, metalness: 0.04,
    microTexture: true, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_solar_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.riviera_stripe;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_canopy_primary) matByName.mat_canopy_primary.color.set(p.primary);
    if (matByName.mat_canopy_stripe) matByName.mat_canopy_stripe.color.set(p.stripe);
    if (matByName.mat_pole_wood) matByName.mat_pole_wood.color.set(p.wood);
    if (matByName.mat_base_concrete) matByName.mat_base_concrete.color.set(p.stone);
    if (matByName.mat_hardware_metal) matByName.mat_hardware_metal.color.set(p.trim);
    if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
    if (matByName.mat_solar_glow) {
      matByName.mat_solar_glow.color.set(gHex);
      setDayEmissive(matByName.mat_solar_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_solar_glow, gHex, 1.45);
    }
  });

  const footGeo = makeRoundedBox(0.088 * S, L.footH, 0.088 * S, 0.010 * S, 2, 2.4);
  for (let i = 0; i < 4; i++) {
    const ang = (i + 0.5) * (Math.PI * 0.5);
    const foot = makeMesh(`base_foot_${i + 1}`, footGeo, matRubber);
    foot.position.set(Math.cos(ang) * (L.rBase * 0.72), L.footH * 0.5, Math.sin(ang) * (L.rBase * 0.72));
    foot.rotation.y = ang;
    animGroup.add(foot);
  }
  footGeo.dispose();

  const plinthGeo = makeLatheProfile([
    [0, L.footH - 0.004 * S],
    [L.rBase * 0.96, L.footH - 0.004 * S],
    [L.rBase, L.footH + 0.016 * S],
    [L.rBase, L.footH + L.baseH * 0.58],
    [L.rBase * 0.90, L.footH + L.baseH * 0.88],
    [L.rBase * 0.74, L.footH + L.baseH],
    [L.rPole * 2.15, L.footH + L.baseH + 0.012 * S],
    [0, L.footH + L.baseH + 0.012 * S]
  ], 16, null, 38);
  const plinthMesh = markNamedPart(makeMesh('umbrella_base_plinth', plinthGeo, matConcrete));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarRingGeo = makeLatheProfile([
    [L.rBase * 0.62, L.footH + L.baseH - 0.008 * S],
    [L.rBase * 0.76, L.footH + L.baseH - 0.008 * S],
    [L.rBase * 0.76, L.footH + L.baseH + 0.010 * S],
    [L.rBase * 0.62, L.footH + L.baseH + 0.010 * S],
    [L.rBase * 0.62, L.footH + L.baseH - 0.008 * S]
  ], 16, null, 40);
  const collarRing = makeMesh('base_trim_collar', collarRingGeo, matIron);
  animGroup.add(collarRing);
  collarRingGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.018 * S, 0.026 * S, 0.006 * S, 1, 2.8));
  for (let i = 0; i < 4; i++) {
    const ang = i * (Math.PI * 0.5) + Math.PI * 0.25;
    const bolt = makeMesh(`base_bolt_${i + 1}`, boltGeo, matHardware);
    bolt.position.set(Math.cos(ang) * (L.rBase * 0.69), L.footH + L.baseH + 0.014 * S, Math.sin(ang) * (L.rBase * 0.69));
    bolt.rotation.y = ang;
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const matPlinthBadge = makeCanvasDecal('mat_plinth_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B323C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PIER 04 · SHADE', w * 0.5, h * 0.5, w - 44);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('base_promenade_badge', plinthMesh, matPlinthBadge, [0.16 * S, 0.056 * S], {
    face: '+z',
    offsetUV: [0, -0.012 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const sleeveBaseY = L.footH + L.baseH;
  const sleeveGeo = makeLatheProfile([
    [0, sleeveBaseY - 0.018 * S],
    [L.rPole * 2.10, sleeveBaseY - 0.018 * S],
    [L.rPole * 2.10, sleeveBaseY + 0.022 * S],
    [L.rPole * 1.56, sleeveBaseY + 0.044 * S],
    [L.rPole * 1.48, sleeveBaseY + L.sleeveH],
    [L.rPole * 1.66, sleeveBaseY + L.sleeveH + 0.014 * S],
    [L.rPole * 1.38, sleeveBaseY + L.sleeveH + 0.026 * S],
    [0, sleeveBaseY + L.sleeveH + 0.026 * S]
  ], 14, null, 35);
  const sleeveMesh = markNamedPart(makeMesh('pole_base_sleeve', sleeveGeo, matIron));
  animGroup.add(sleeveMesh);
  sleeveGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0], [0.008 * S, 0], [0.008 * S, 0.028 * S],
    [0.022 * S, 0.032 * S], [0.024 * S, 0.048 * S], [0.016 * S, 0.054 * S], [0, 0.054 * S]
  ], 10);
  for (const [ki, ky] of [[1, sleeveBaseY + L.sleeveH * 0.42], [2, sleeveBaseY + L.sleeveH * 0.78]]) {
    const thumbKnob = makeMesh(`sleeve_lock_knob_${ki}`, knobGeo, matHardware);
    thumbKnob.position.set(L.rPole * 1.35, ky, 0);
    thumbKnob.rotation.z = -Math.PI * 0.5;
    animGroup.add(thumbKnob);
  }
  knobGeo.dispose();

  const lowerPoleGeo = makeLatheProfile([
    [0, sleeveBaseY + L.sleeveH * 0.35],
    [L.rPole, sleeveBaseY + L.sleeveH * 0.35],
    [L.rPole, L.tiltHingeY - 0.035 * S],
    [L.rPole * 1.24, L.tiltHingeY - 0.028 * S],
    [L.rPole * 1.24, L.tiltHingeY + 0.012 * S],
    [0, L.tiltHingeY + 0.012 * S]
  ], 14, null, 35);
  const lowerPole = markNamedPart(makeMesh('umbrella_lower_pole', lowerPoleGeo, matPoleWood));
  animGroup.add(lowerPole);
  lowerPoleGeo.dispose();

  const crankHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.135 * S, 0.105 * S, 0.018 * S, 2, 2.4));
  const crankHousing = markNamedPart(makeMesh('crank_winch_housing', crankHousingGeo, matIron));
  crankHousing.position.set(0, L.crankY, L.rPole * 0.88);
  animGroup.add(crankHousing);
  crankHousingGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0.048 * S, L.crankY, L.rPole * 1.15], {
    role: 'crank_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));
  const crankOffset = makeOffsetGroup(leverPivot, 'crank_rest_offset', { rot: [-0.45, 0, 0] });
  const crankHub = makeMesh('crank_axle_hub', makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.028 * S], [0, 0.028 * S]], 10), matHardware);
  crankHub.rotation.z = -Math.PI * 0.5;
  crankOffset.add(crankHub);
  const crankArm = makeStrutBetween('crank_arm_bar', [0.022 * S, 0, 0], [0.028 * S, -0.115 * S, 0.012 * S], [0.010 * S, 0.009 * S], matHardware, { embed: 0.006 * S, radialSeg: 8, parent: crankOffset });
  const crankGrip = makeMesh('crank_wood_grip', makeLatheProfile([
    [0, 0], [0.012 * S, 0.004 * S], [0.017 * S, 0.026 * S], [0.015 * S, 0.068 * S], [0.009 * S, 0.076 * S], [0, 0.076 * S]
  ], 10), matPoleWood);
  crankGrip.position.set(0.026 * S, -0.115 * S, 0.012 * S);
  crankGrip.rotation.z = -Math.PI * 0.5;
  crankOffset.add(crankGrip);
  void crankArm;

  let cupSocketPos = [L.rPole * 2.2, L.trayY, 0.04 * S];
  let slot1Pos = [-L.rBase * 0.52, L.footH + L.baseH + 0.006 * S, L.rBase * 0.35];

  if (L.hasSideTrayAndSolarLamp) {
    const trayClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.068 * S, 0.092 * S, 0.014 * S, 2, 2.4));
    const trayClamp = markNamedPart(makeMesh('side_tray_clamp', trayClampGeo, matIron));
    trayClamp.position.set(0.012 * S, L.trayY - 0.024 * S, 0.006 * S);
    animGroup.add(trayClamp);
    trayClampGeo.dispose();

    makeStrutBetween('side_tray_arm', [0.02 * S, L.trayY - 0.026 * S, 0.01 * S], [L.trayOffsetX, L.trayY - 0.018 * S, L.trayOffsetZ], [0.016 * S, 0.014 * S], matHardware, { embed: 0.014 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween('side_tray_brace', [0.02 * S, L.trayY - 0.14 * S, 0.01 * S], [L.trayOffsetX * 0.72, L.trayY - 0.022 * S, L.trayOffsetZ * 0.72], [0.010 * S, 0.010 * S], matIron, { embed: 0.012 * S, radialSeg: 8, parent: animGroup });

    const trayGeo = makeLatheProfile([
      [0, -0.024 * S],
      [L.rTray * 0.86, -0.024 * S],
      [L.rTray, -0.008 * S],
      [L.rTray, 0.022 * S],
      [L.rTray * 0.90, 0.024 * S],
      [L.rTray * 0.86, 0.004 * S],
      [0, 0.004 * S]
    ], 18, null, 34);
    const trayMesh = markNamedPart(makeMesh('clamp_side_tray', trayGeo, matPoleWood));
    trayMesh.position.set(L.trayOffsetX, L.trayY, L.trayOffsetZ);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const coasterGeo = makeLatheProfile([
      [0, 0], [0.048 * S, 0], [0.048 * S, 0.008 * S], [0.040 * S, 0.008 * S], [0.040 * S, 0.003 * S], [0, 0.003 * S]
    ], 12);
    const c1 = makeMesh('tray_coaster_1', coasterGeo, matHardware);
    c1.position.set(L.trayOffsetX + 0.068 * S, L.trayY + 0.004 * S, L.trayOffsetZ + 0.036 * S);
    animGroup.add(c1);
    const c2 = makeMesh('tray_coaster_2', coasterGeo, matHardware);
    c2.position.set(L.trayOffsetX - 0.068 * S, L.trayY + 0.004 * S, L.trayOffsetZ - 0.034 * S);
    animGroup.add(c2);
    coasterGeo.dispose();

    const matCoasterDecal = makeCanvasDecal('mat_coaster_emblem', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2F6FD6';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#FFF6E5';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SUN', w * 0.5, h * 0.5, w * 0.58);
    }, { width: 128, height: 128, clipCircle: true, roughness: 0.42, metalness: 0.10 });
    mountSurfaceDecal('tray_coaster_decal', trayMesh, matCoasterDecal, [0.072 * S, 0.072 * S], {
      face: '+y',
      shape: 'circle',
      offsetUV: [0.068 * S, -0.036 * S],
      surfaceOffset: 0.009 * S,
      parent: animGroup
    });

    cupSocketPos = [L.trayOffsetX + 0.068 * S, L.trayY + 0.012 * S, L.trayOffsetZ + 0.036 * S];
    slot1Pos = [L.trayOffsetX - 0.068 * S, L.trayY + 0.012 * S, L.trayOffsetZ - 0.034 * S];
  }

  const knuckleBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.078 * S, 0.078 * S, 0.016 * S, 2, 2.4));
  const knuckleBase = markNamedPart(makeMesh('tilt_knuckle_lower', knuckleBaseGeo, matHardware));
  knuckleBase.position.set(0, L.tiltHingeY - 0.012 * S, 0);
  animGroup.add(knuckleBase);
  knuckleBaseGeo.dispose();

  const pinCapGeo = makeLatheProfile([[0, -0.052 * S], [0.018 * S, -0.052 * S], [0.018 * S, 0.052 * S], [0, 0.052 * S]], 10);
  const hingePin = makeMesh('tilt_hinge_pin', pinCapGeo, matIron);
  hingePin.position.set(0, L.tiltHingeY, 0);
  hingePin.rotation.z = Math.PI * 0.5;
  animGroup.add(hingePin);
  pinCapGeo.dispose();

  const canopyTiltPivot = markNamedPart(mountPivotAtLocal('canopy_tilt_pivot', animGroup, [0, L.tiltHingeY, 0], {
    role: 'canopy_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-36, 36] },
    defaultOpenRatio: tiltAmount
  }));
  const canopyTiltOffset = makeOffsetGroup(canopyTiltPivot, 'canopy_tilt_offset', { rot: [tiltAmount * 0.52, 0, 0] });

  const upperPoleGeo = makeLatheProfile([
    [0, -0.018 * S],
    [L.rPole * 1.18, -0.018 * S],
    [L.rPole * 1.18, 0.042 * S],
    [L.rPole * 0.94, 0.052 * S],
    [L.rPole * 0.94, L.upperPoleLen],
    [0, L.upperPoleLen]
  ], 14, null, 35);
  const upperPole = markNamedPart(makeMesh('umbrella_upper_pole', upperPoleGeo, matPoleWood));
  canopyTiltOffset.add(upperPole);
  upperPoleGeo.dispose();

  const runnerGeo = makeLatheProfile([
    [0, L.runnerY - 0.048 * S],
    [L.rPole * 1.85, L.runnerY - 0.048 * S],
    [L.rPole * 2.05, L.runnerY - 0.022 * S],
    [L.rPole * 2.05, L.runnerY + 0.026 * S],
    [L.rPole * 1.65, L.runnerY + 0.046 * S],
    [0, L.runnerY + 0.046 * S]
  ], 14, null, 34);
  const runnerHub = markNamedPart(makeMesh('canopy_runner_hub', runnerGeo, matHardware));
  canopyTiltOffset.add(runnerHub);
  runnerGeo.dispose();

  const topHubGeo = makeLatheProfile([
    [0, L.canopyApexY - 0.055 * S],
    [L.rPole * 2.35, L.canopyApexY - 0.055 * S],
    [L.rPole * 2.55, L.canopyApexY - 0.020 * S],
    [L.rPole * 2.15, L.canopyApexY + 0.024 * S],
    [0, L.canopyApexY + 0.024 * S]
  ], 14, null, 36);
  const topHub = makeMesh('canopy_top_hub', topHubGeo, matIron);
  canopyTiltOffset.add(topHub);
  topHubGeo.dispose();

  const beaconRingGeo = makeLatheProfile([
    [L.rPole * 1.72, L.runnerY - 0.058 * S],
    [L.rPole * 2.12, L.runnerY - 0.058 * S],
    [L.rPole * 2.12, L.runnerY - 0.036 * S],
    [L.rPole * 1.72, L.runnerY - 0.036 * S],
    [L.rPole * 1.72, L.runnerY - 0.058 * S]
  ], 14);
  const beaconRing = makeMesh('hub_accent_ring', beaconRingGeo, matGlow, false);
  canopyTiltOffset.add(beaconRing);
  beaconRingGeo.dispose();

  const goreProfile = [
    [1.0, 0.0], [0.84, 0.72], [0.36, 1.0], [-0.36, 1.0],
    [-0.84, 0.72], [-1.0, 0.0], [-0.84, -0.52], [0.84, -0.52]
  ];
  const rInner = 0.048 * S;
  const gorePath = [];
  const goreStations = [];
  const seamPath = [];
  for (let s = 0; s <= 4; s++) {
    const u = s / 4;
    const rad = rInner + (L.rCanopy - rInner) * u;
    const yCurve = L.canopyApexY - L.canopyDrop * (0.16 * u + 0.84 * u * u);
    gorePath.push([0, yCurve, rad]);
    seamPath.push([0, yCurve + 0.009 * S, rad]);
    goreStations.push({
      t: u,
      profile: goreProfile,
      scaleX: Math.max(0.018 * S, rad * Math.tan(Math.PI / 8) * 0.985),
      scaleY: 0.015 * S
    });
  }
  const goreGeo = makeLoftSurface(gorePath, goreStations, {
    tubularSeg: 6, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
  });
  const seamPipeGeo = makeTaperedTube(seamPath, [0.011 * S, 0.013 * S, 0.013 * S, 0.011 * S], 6, 6);

  const halfChord = L.rCanopy * Math.sin(Math.PI / 8) * 0.96;
  const valanceZ = L.rCanopy * Math.cos(Math.PI / 8) - 0.008 * S;
  const valGeo = makeBeveledExtrude([
    [-halfChord, 0.016 * S],
    [-halfChord, -L.valanceH * 0.60],
    [-halfChord * 0.64, -L.valanceH],
    [-halfChord * 0.24, -L.valanceH * 0.86],
    [0, -L.valanceH * 0.64],
    [halfChord * 0.24, -L.valanceH * 0.86],
    [halfChord * 0.64, -L.valanceH],
    [halfChord, -L.valanceH * 0.60],
    [halfChord, 0.016 * S]
  ], 0.014 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 });

  const ferruleGeo = makeLatheProfile([
    [0, -0.022 * S], [0.013 * S, -0.018 * S], [0.016 * S, 0], [0.010 * S, 0.026 * S], [0, 0.032 * S]
  ], 8);
  const bulbGeo = new THREE.SphereGeometry(0.021 * S, 10, 8);
  const bulbSocketGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.012 * S, 0.018 * S], [0, 0.018 * S]], 8);

  const canopyGroup = markNamedPart(makeGroup('umbrella_canopy_group'));
  canopyTiltOffset.add(canopyGroup);

  for (let i = 0; i < 8; i++) {
    const goreAng = i * (Math.PI * 0.25);
    const seamAng = (i + 0.5) * (Math.PI * 0.25);
    const goreMat = i % 2 === 0 ? matCanopyPrimary : matCanopyStripe;

    const goreSector = makeGroup(`canopy_sector_${i + 1}`);
    goreSector.rotation.y = goreAng;
    const goreMesh = makeMesh(`canopy_gore_${i + 1}`, goreGeo, goreMat);
    goreSector.add(goreMesh);

    const valMesh = makeMesh(`canopy_valance_${i + 1}`, valGeo, goreMat);
    valMesh.position.set(0, L.canopyRimY, valanceZ);
    valMesh.rotation.x = -0.08;
    goreSector.add(valMesh);
    canopyGroup.add(goreSector);

    const seamSector = makeGroup(`canopy_seam_${i + 1}`);
    seamSector.rotation.y = seamAng;
    const pipeMesh = makeMesh(`canopy_piping_${i + 1}`, seamPipeGeo, matCanopyStripe);
    seamSector.add(pipeMesh);

    const tipMesh = makeMesh(`canopy_rib_tip_${i + 1}`, ferruleGeo, matHardware);
    tipMesh.position.set(0, L.canopyRimY - 0.006 * S, L.rCanopy + 0.008 * S);
    tipMesh.rotation.x = Math.PI * 0.5 + 0.25;
    seamSector.add(tipMesh);
    canopyGroup.add(seamSector);

    const sx = Math.sin(seamAng);
    const sz = Math.cos(seamAng);
    const ribStart = [sx * 0.035 * S, L.canopyApexY - 0.032 * S, sz * 0.035 * S];
    const ribEnd = [sx * (L.rCanopy * 0.94), L.canopyRimY - 0.014 * S, sz * (L.rCanopy * 0.94)];
    makeStrutBetween(`canopy_rib_${i + 1}`, ribStart, ribEnd, [0.011 * S, 0.008 * S], matPoleWood, { embed: 0.012 * S, radialSeg: 6, parent: canopyGroup });

    const ribMid = [
      ribStart[0] * 0.45 + ribEnd[0] * 0.55,
      ribStart[1] * 0.45 + ribEnd[1] * 0.55,
      ribStart[2] * 0.45 + ribEnd[2] * 0.55
    ];
    makeStrutBetween(`canopy_stretcher_${i + 1}`, [sx * (L.rPole * 1.45), L.runnerY, sz * (L.rPole * 1.45)], ribMid, [0.009 * S, 0.008 * S], matHardware, { embed: 0.010 * S, radialSeg: 6, parent: canopyGroup });

    if (L.hasSideTrayAndSolarLamp) {
      const bulbPos = [
        ribStart[0] * 0.52 + ribEnd[0] * 0.48,
        ribStart[1] * 0.52 + ribEnd[1] * 0.48 - 0.024 * S,
        ribStart[2] * 0.52 + ribEnd[2] * 0.48
      ];
      const bSock = makeMesh(`solar_bulb_cap_${i + 1}`, bulbSocketGeo, matHardware);
      bSock.position.set(bulbPos[0], bulbPos[1] + 0.012 * S, bulbPos[2]);
      canopyGroup.add(bSock);
      const bulb = makeMesh(`solar_led_bulb_${i + 1}`, bulbGeo, matGlow, false);
      bulb.position.set(bulbPos[0], bulbPos[1], bulbPos[2]);
      canopyGroup.add(bulb);
    }
  }
  goreGeo.dispose(); seamPipeGeo.dispose(); valGeo.dispose(); ferruleGeo.dispose();
  bulbGeo.dispose(); bulbSocketGeo.dispose();

  if (L.hasSideTrayAndSolarLamp) {
    const solarHubGeo = makeLatheProfile([
      [L.rPole * 1.45, L.runnerY - 0.088 * S],
      [L.rPole * 3.10, L.runnerY - 0.088 * S],
      [L.rPole * 3.35, L.runnerY - 0.066 * S],
      [L.rPole * 2.85, L.runnerY - 0.048 * S],
      [L.rPole * 1.45, L.runnerY - 0.048 * S],
      [L.rPole * 1.45, L.runnerY - 0.088 * S]
    ], 16, null, 36);
    const solarHub = markNamedPart(makeMesh('solar_hub_lamp_housing', solarHubGeo, matIron));
    canopyTiltOffset.add(solarHub);
    solarHubGeo.dispose();

    const diffuserGeo = makeLatheProfile([
      [L.rPole * 1.65, L.runnerY - 0.095 * S],
      [L.rPole * 2.85, L.runnerY - 0.095 * S],
      [L.rPole * 2.95, L.runnerY - 0.084 * S],
      [L.rPole * 1.65, L.runnerY - 0.084 * S],
      [L.rPole * 1.65, L.runnerY - 0.095 * S]
    ], 16);
    const diffuser = makeMesh('solar_hub_diffuser', diffuserGeo, matGlow, false);
    canopyTiltOffset.add(diffuser);
    diffuserGeo.dispose();
  }

  for (let i = 0; i < 4; i++) {
    const a = i * (Math.PI * 0.5);
    makeStrutBetween(`vent_standoff_${i + 1}`,
      [Math.cos(a) * (L.rVent * 0.56), L.canopyApexY - 0.032 * S, Math.sin(a) * (L.rVent * 0.56)],
      [Math.cos(a) * (L.rVent * 0.58), L.canopyApexY + L.ventLift + 0.012 * S, Math.sin(a) * (L.rVent * 0.58)],
      0.008 * S, matHardware, { embed: 0.010 * S, radialSeg: 6, parent: canopyGroup });
  }

  const ventBaseY = L.canopyApexY + L.ventLift;
  const ventCapGeo = makeLatheProfile([
    [0, ventBaseY - 0.014 * S],
    [L.rVent * 0.88, ventBaseY - 0.012 * S],
    [L.rVent, ventBaseY],
    [L.rVent * 0.72, ventBaseY + L.ventH * 0.62],
    [L.rVent * 0.24, ventBaseY + L.ventH],
    [0, ventBaseY + L.ventH]
  ], 8, null, 32);
  const ventCapMesh = markNamedPart(makeMesh('canopy_wind_vent_cap', ventCapGeo, matCanopyPrimary));
  canopyGroup.add(ventCapMesh);
  ventCapGeo.dispose();

  const finialBaseY = ventBaseY + L.ventH - 0.008 * S;
  const finialGeo = makeLatheProfile([
    [0, finialBaseY],
    [0.044 * S, finialBaseY],
    [0.048 * S, finialBaseY + 0.018 * S],
    [0.024 * S, finialBaseY + 0.032 * S],
    [0.034 * S, finialBaseY + 0.056 * S],
    [0.016 * S, finialBaseY + L.finialH * 0.86],
    [0, finialBaseY + L.finialH]
  ], 12, null, 34);
  const finialMesh = markNamedPart(makeMesh('canopy_brass_finial', finialGeo, matHardware));
  canopyGroup.add(finialMesh);
  finialGeo.dispose();

  addSocket('interior_socket', canopyTiltOffset, [0, L.runnerY - 0.105 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', canopyTiltOffset, [0, finialBaseY + L.finialH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('cup_slot', animGroup, cupSocketPos, [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, slot1Pos, [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(plinthMesh, { name: 'col_umbrella_base', type: 'box', parentNode: animGroup, layer: 'prop' });
  addCollider({
    name: 'col_umbrella_pole',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.tiltHingeY * 0.55, 0],
    radius: L.rPole * 2.2,
    height: L.tiltHingeY,
    axis: 'y',
    layer: 'prop'
  });
  addAutoCollider(canopyGroup, { name: 'col_umbrella_canopy', type: 'box', parentNode: canopyTiltOffset, layer: 'prop' });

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