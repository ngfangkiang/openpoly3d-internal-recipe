// Asset: floating_sea_buoy | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Maritime navigation buoy with sculpted float hull, 4-leg lattice tower, optional bell/radar/solar rig, and Fresnel beacon.

export const meta = {
  id: 'floating_sea_buoy',
  name: 'Floating Sea Buoy',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'water',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_water', 'navigation_beacon', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['maritime', 'buoy', 'beacon', 'harbor', 'coastal', 'fishing', 'navigation', 'lantern'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex of lantern weather cap for status VFX or perched seabird props',
    slot_1: 'Port-side deck mooring shackle for rope or fishing gear attachment',
    slot_2: 'Starboard-side deck mooring shackle for rope or chain attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'port_red',
      options: ['port_red', 'starboard_green', 'hazard_yellow', 'harbor_white']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hullRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.78,
      step: 0.03
    },
    towerHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.25,
      min: 0.85,
      max: 1.70,
      step: 0.05
    },
    hasBellAndRadar: {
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
      label: 'Port Channel Bell Buoy',
      values: { colorway: 'port_red', accentColor: '', hullRadius: 0.62, towerHeight: 1.25, hasBellAndRadar: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Shoal Marker',
      values: { colorway: 'hazard_yellow', accentColor: '', hullRadius: 0.48, towerHeight: 0.85, hasBellAndRadar: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Starboard Sea Beacon',
      values: { colorway: 'starboard_green', accentColor: '', hullRadius: 0.78, towerHeight: 1.70, hasBellAndRadar: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Harbor Beacon',
      values: { colorway: 'port_red', accentColor: '#FF9E2C', hullRadius: 0.65, towerHeight: 1.35, hasBellAndRadar: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Safe-Water Float',
      values: { colorway: 'harbor_white', accentColor: '#00E5FF', hullRadius: 0.72, towerHeight: 0.95, hasBellAndRadar: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_harbor_dock_post',
    'cozy_fishing_rowboat',
    'harbor_rope_coil_crate',
    'coastal_signal_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, lodSeg, strictLayout,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeLatheProfile, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['port_red', 'starboard_green', 'hazard_yellow', 'harbor_white'], 'port_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hullRadius = clamp(options.hullRadius, 0.48, 0.78, 0.62);
  const towerHeight = clamp(options.towerHeight, 0.85, 1.70, 1.25);
  const hasBellAndRadar = options.hasBellAndRadar !== undefined ? Boolean(options.hasBellAndRadar) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, hullRadius, towerHeight, hasBellAndRadar, nightMode, scale: scaleVal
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
    port_red:        { hull: '#C93B4B', stripe: '#FFF6E5', iron: '#3A414A', brass: '#D4A24C', rubber: '#2C3138', rope: '#C9A875', beacon: '#FF6B4A', code: 'P-04' },
    starboard_green: { hull: '#2E8B57', stripe: '#FFF6E5', iron: '#363E47', brass: '#D4A24C', rubber: '#2A3036', rope: '#C29F6D', beacon: '#38E58C', code: 'S-07' },
    hazard_yellow:   { hull: '#E8B339', stripe: '#2E333B', iron: '#3A414A', brass: '#C79642', rubber: '#282C33', rope: '#B89764', beacon: '#FF9E2C', code: 'W-12' },
    harbor_white:    { hull: '#E6ECF2', stripe: '#2F6FD6', iron: '#434C57', brass: '#D4A24C', rubber: '#2F353D', rope: '#C8A773', beacon: '#00E5FF', code: 'H-01' }
  };
  const pal = PALETTES[colorway] || PALETTES.port_red;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const rHull = hullRadius * S;
  const rBallast = rHull * 0.56;
  const rFender = rHull + 0.012 * S;
  const hullBotY = 0;
  const hullMidY = 0.52 * S;
  const hullTopY = 0.92 * S;
  const rDeckCollar = rHull * 0.68;
  const rLegBot = rHull * 0.50;
  const rPlat = clamp(hullRadius * 0.48, 0.24, 0.38, 0.30) * S;
  const rLegTop = rPlat * 0.72;
  const towerH = towerHeight * S;
  const towerTopY = hullTopY + towerH;
  const platH = 0.075 * S;
  const railH = 0.24 * S;
  const lanternBaseY = towerTopY + platH;
  const rLantern = rPlat * 0.44;
  const lanternH = 0.28 * S;
  const lanternTopY = lanternBaseY + 0.13 * S + lanternH;

  const L = strictLayout({
    S, rHull, rBallast, rFender, hullBotY, hullMidY, hullTopY,
    rDeckCollar, rLegBot, rLegTop, towerH, towerTopY, rPlat, platH, railH,
    lanternBaseY, rLantern, lanternH, lanternTopY, hasBellAndRadar
  });

  const matHull = makeMat('mat_buoy_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.44, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matStripe = makeMat('mat_buoy_stripe', 'secondary_trim', {
    color: pal.stripe, roughness: 0.46, metalness: 0.08
  });
  const matIron = makeMat('mat_buoy_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_buoy_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_buoy_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matRope = makeMat('mat_buoy_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_buoy_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
  });
  const matBeacon = makeMat('mat_buoy_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.24,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.port_red;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_buoy_hull) matByName.mat_buoy_hull.color.set(p.hull);
    if (matByName.mat_buoy_stripe) matByName.mat_buoy_stripe.color.set(p.stripe);
    if (matByName.mat_buoy_iron) matByName.mat_buoy_iron.color.set(p.iron);
    if (matByName.mat_buoy_brass) matByName.mat_buoy_brass.color.set(p.brass);
    if (matByName.mat_buoy_rubber) matByName.mat_buoy_rubber.color.set(p.rubber);
    if (matByName.mat_buoy_rope) matByName.mat_buoy_rope.color.set(p.rope);
    if (matByName.mat_buoy_beacon) {
      matByName.mat_buoy_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_buoy_beacon, bHex, 0.24);
      setNightEmissive(matByName.mat_buoy_beacon, bHex, 1.65);
    }
  });

  const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, 0, 0], {
    role: 'wave_float',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-12, 12], z: [-12, 12] },
    idleMotion: { bobAmpMeters: 0.05, bobHz: 0.42, swayAmpDeg: 4.0, swayHz: 0.32 }
  }));

  // 1. Primary Buoyancy Hull & Anti-Fouling Counterweight Keel
  const hullSeg = lodSeg(24, 16);
  const hullGeo = makeLatheProfile([
    [0, 0],
    [L.rBallast * 0.88, 0],
    [L.rBallast, 0.04 * S],
    [L.rBallast * 0.94, 0.22 * S],
    [L.rHull * 0.92, 0.32 * S],
    [L.rHull, 0.46 * S],
    [L.rHull, 0.72 * S],
    [L.rHull * 0.96, 0.83 * S],
    [L.rHull * 0.84, 0.90 * S],
    [L.rHull * 0.74, L.hullTopY],
    [0, L.hullTopY]
  ], hullSeg, null, 48);
  const hullMesh = markNamedPart(makeMesh('buoy_float_hull', hullGeo, matHull));
  floatPivot.add(hullMesh);
  hullGeo.dispose();

  const keelGeo = makeLatheProfile([
    [0, 0],
    [L.rBallast * 0.90, 0],
    [L.rBallast * 1.03, 0.042 * S],
    [L.rBallast * 0.98, 0.23 * S],
    [0, 0.23 * S]
  ], hullSeg, null, 42);
  const keelMesh = markNamedPart(makeMesh('buoy_ballast_keel', keelGeo, matIron));
  floatPivot.add(keelMesh);
  keelGeo.dispose();

  // Equatorial Heavy Rubber Fender Bumper + Contrast Stripe Band
  const fenderGeo = new THREE.TorusGeometry(L.rFender, 0.056 * S, lodSeg(10, 8), hullSeg);
  const fenderMesh = markNamedPart(makeMesh('buoy_rubber_fender', fenderGeo, matRubber));
  fenderMesh.rotation.x = Math.PI * 0.5;
  fenderMesh.position.set(0, L.hullMidY, 0);
  floatPivot.add(fenderMesh);
  fenderGeo.dispose();

  const stripeBandGeo = makeLatheProfile([
    [0, 0],
    [L.rHull + 0.010 * S, 0],
    [L.rHull + 0.012 * S, 0.065 * S],
    [L.rHull * 0.97, 0.085 * S],
    [0, 0.085 * S]
  ], hullSeg, null, 40);
  const stripeBand = markNamedPart(makeMesh('buoy_hull_stripe', stripeBandGeo, matStripe));
  stripeBand.position.set(0, L.hullMidY + 0.055 * S, 0);
  floatPivot.add(stripeBand);
  stripeBandGeo.dispose();

  // Hull Registration Stencils (Front +Z and Back -Z)
  const matHullStencil = makeCanvasDecal('mat_buoy_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(24, 30, 38, 0.88)';
    ctx2d.fillRect(8, 12, w - 16, h - 24);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 18, w - 28, h - 36);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.code, w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.08 });

  mountSurfaceDecal('buoy_stencil_front', hullMesh, matHullStencil, [0.34 * S, 0.15 * S], {
    face: '+z',
    offsetUV: [0, 0.26 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: floatPivot
  });
  mountSurfaceDecal('buoy_stencil_back', hullMesh, matHullStencil, [0.34 * S, 0.15 * S], {
    face: '-z',
    offsetUV: [0, 0.26 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: floatPivot
  });

  // 2. Deck Collar, Bolted Flange Rivets, Recessed Hatch, Mooring Shackles & Coiled Rope
  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rDeckCollar, 0],
    [L.rDeckCollar, 0.048 * S],
    [L.rDeckCollar * 0.94, 0.068 * S],
    [0, 0.068 * S]
  ], hullSeg, null, 38);
  const deckCollar = markNamedPart(makeMesh('buoy_deck_collar', collarGeo, matIron));
  deckCollar.position.set(0, L.hullTopY - 0.012 * S, 0);
  floatPivot.add(deckCollar);
  collarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI * 0.125;
    const rBolt = L.rDeckCollar * 0.90;
    const rivet = makeMesh(`deck_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(Math.cos(ang) * rBolt, L.hullTopY + 0.056 * S, Math.sin(ang) * rBolt);
    floatPivot.add(rivet);
  }
  rivetGeo.dispose();

  const hatchGeo = makeRecessedPanel(0.22 * S, 0.048 * S, 0.18 * S, 0.024 * S, 0.018 * S, 0.008 * S, { upAxis: '+y' });
  const hatchMesh = markNamedPart(makeMesh('buoy_deck_hatch', hatchGeo, matStripe));
  hatchMesh.position.set(0, L.hullTopY + 0.062 * S, L.rDeckCollar * 0.44);
  floatPivot.add(hatchMesh);
  hatchGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.8));
  const hatchLatch = makeMesh('buoy_hatch_latch', latchGeo, matBrass);
  hatchLatch.position.set(0, L.hullTopY + 0.088 * S, L.rDeckCollar * 0.44 + 0.072 * S);
  floatPivot.add(hatchLatch);
  latchGeo.dispose();

  // Twin Forged Iron Mooring Shackles (+/-X)
  const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.036 * S, 0], [0.036 * S, 0], [0.026 * S, 0.075 * S], [-0.026 * S, 0.075 * S]],
    0.026 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const shackleGeo = new THREE.TorusGeometry(0.048 * S, 0.013 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const lug = makeMesh(`mooring_lug_${tag}`, lugGeo, matIron);
    lug.position.set(sx * (L.rHull * 0.72), L.hullTopY - 0.025 * S, 0);
    lug.rotation.z = -sx * 0.25;
    floatPivot.add(lug);

    const shackle = markNamedPart(makeMesh(`mooring_shackle_${tag}`, shackleGeo, matBrass));
    shackle.position.set(sx * (L.rHull * 0.77), L.hullTopY + 0.028 * S, 0);
    shackle.rotation.y = Math.PI * 0.5;
    shackle.rotation.x = sx * 0.28;
    floatPivot.add(shackle);
  }
  lugGeo.dispose();
  shackleGeo.dispose();

  // Asymmetric Coiled Mooring Rope on Front-Right Deck Quadrant
  const ropePts = [];
  for (let i = 0; i <= 28; i++) {
    const t = i / 28;
    const ang = t * Math.PI * 4.0;
    const rCoil = (0.048 + t * 0.052) * S;
    ropePts.push([
      -L.rDeckCollar * 0.44 + Math.cos(ang) * rCoil,
      L.hullTopY + 0.068 * S + t * 0.022 * S,
      L.rDeckCollar * 0.34 + Math.sin(ang) * rCoil
    ]);
  }
  const ropeGeo = makeTaperedTube(ropePts, 0.016 * S, 26, 8, { profile: 'round' });
  const ropeCoil = markNamedPart(makeMesh('buoy_mooring_rope_coil', ropeGeo, matRope));
  floatPivot.add(ropeCoil);
  ropeGeo.dispose();

  // 3. 4-Legged Tapered Steel Lattice Tower + Cross-Bracing + Asymmetric Grab Ladder
  const towerGroup = makeGroup('buoy_tower_group');
  floatPivot.add(towerGroup);

  const legAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
  const legBotPts = legAngles.map(a => [Math.cos(a) * L.rLegBot, L.hullTopY + 0.03 * S, Math.sin(a) * L.rLegBot]);
  const legTopPts = legAngles.map(a => [Math.cos(a) * L.rLegTop, L.towerTopY + 0.02 * S, Math.sin(a) * L.rLegTop]);

  for (let i = 0; i < 4; i++) {
    const leg = makeStrutBetween(`tower_leg_${i + 1}`, legBotPts[i], legTopPts[i], [0.026 * S, 0.021 * S], matHull, {
      embed: 0.025 * S, radialSeg: 8, parent: towerGroup
    });
    if (i === 0) markNamedPart(leg);
  }

  // Horizontal Mid-Tier Ring & Cross-Braces (Radial Step Prevents Coplanar Overlap)
  const midFrac = 0.50;
  const lerpPt = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  const legMidPts = legBotPts.map((b, i) => lerpPt(b, legTopPts[i], midFrac));
  const legLowPts = legBotPts.map((b, i) => lerpPt(b, legTopPts[i], 0.14));
  const legHighPts = legBotPts.map((b, i) => lerpPt(b, legTopPts[i], 0.88));

  for (let i = 0; i < 4; i++) {
    const next = (i + 1) % 4;
    makeStrutBetween(`tower_ring_mid_${i + 1}`, legMidPts[i], legMidPts[next], 0.015 * S, matStripe, {
      embed: 0.014 * S, radialSeg: 7, parent: towerGroup
    });

    // Lower X-brace (diagonal A slightly outward, diagonal B slightly inward)
    const pA1 = legLowPts[i].map((v, k) => (k === 1 ? v : v * 1.02));
    const pA2 = legMidPts[next].map((v, k) => (k === 1 ? v : v * 1.02));
    const pB1 = legLowPts[next].map((v, k) => (k === 1 ? v : v * 0.97));
    const pB2 = legMidPts[i].map((v, k) => (k === 1 ? v : v * 0.97));
    makeStrutBetween(`tower_brace_lo_a_${i + 1}`, pA1, pA2, 0.010 * S, matIron, {
      embed: 0.012 * S, radialSeg: 6, parent: towerGroup
    });
    makeStrutBetween(`tower_brace_lo_b_${i + 1}`, pB1, pB2, 0.010 * S, matIron, {
      embed: 0.012 * S, radialSeg: 6, parent: towerGroup
    });

    // Upper single diagonal strut for crisp silhouette
    makeStrutBetween(`tower_brace_hi_${i + 1}`, legMidPts[i], legHighPts[next], 0.010 * S, matIron, {
      embed: 0.012 * S, radialSeg: 6, parent: towerGroup
    });
  }

  // Asymmetric Side Boarding Grab-Ladder (+X Face)
  const ladBotX = L.rLegBot * 0.78 + 0.055 * S;
  const ladTopX = L.rLegTop * 0.78 + 0.055 * S;
  const ladHalfZ = 0.085 * S;
  for (const sz of [-1, 1]) {
    makeStrutBetween(
      `ladder_rail_${sz > 0 ? 'f' : 'b'}`,
      [ladBotX, L.hullTopY + 0.02 * S, sz * ladHalfZ],
      [ladTopX, L.towerTopY + 0.02 * S, sz * ladHalfZ],
      0.011 * S, matIron, { embed: 0.018 * S, radialSeg: 6, parent: towerGroup }
    );
  }
  const rungCount = Math.max(3, Math.round(towerHeight / 0.34));
  for (let r = 1; r <= rungCount; r++) {
    const t = r / (rungCount + 1);
    const rx = ladBotX + (ladTopX - ladBotX) * t;
    const ry = L.hullTopY + 0.02 * S + L.towerH * t;
    makeStrutBetween(`ladder_rung_${r}`, [rx, ry, -ladHalfZ], [rx, ry, ladHalfZ], 0.009 * S, matStripe, {
      embed: 0.012 * S, radialSeg: 6, parent: towerGroup
    });
  }

  // 4. Optional Structure Assembly: Bronze Warning Bell, Radar Reflector & Solar Panel Wing
  if (L.hasBellAndRadar) {
    const bellY = L.hullTopY + L.towerH * 0.36;
    const bellBarSpan = (L.rLegBot * 0.64 + L.rLegTop * 0.36) * 0.72;
    makeStrutBetween('bell_crossbar', [-bellBarSpan, bellY + 0.12 * S, 0], [bellBarSpan, bellY + 0.12 * S, 0], 0.016 * S, matIron, {
      embed: 0.02 * S, radialSeg: 7, parent: towerGroup
    });

    const rBell = 0.135 * S;
    const bellH = 0.21 * S;
    const bellGeo = makeLatheProfile([
      [0, 0],
      [rBell * 0.76, 0],
      [rBell, 0.018 * S],
      [rBell * 0.78, 0.068 * S],
      [rBell * 0.64, 0.135 * S],
      [rBell * 0.52, 0.185 * S],
      [rBell * 0.24, bellH],
      [0, bellH]
    ], lodSeg(18, 12), null, 45);
    const bellMesh = markNamedPart(makeMesh('buoy_warning_bell', bellGeo, matBrass));
    bellMesh.position.set(0, bellY - 0.10 * S, 0);
    towerGroup.add(bellMesh);
    bellGeo.dispose();

    const clapperGeo = new THREE.SphereGeometry(0.032 * S, 10, 8);
    const clapper = makeMesh('buoy_bell_clapper', clapperGeo, matIron);
    clapper.position.set(0, bellY - 0.115 * S, 0);
    towerGroup.add(clapper);
    clapperGeo.dispose();

    // Octahedral Radar Reflector in Upper Tower Bay
    const radarY = L.hullTopY + L.towerH * 0.74;
    const radarBarSpan = (L.rLegBot * 0.26 + L.rLegTop * 0.74) * 0.72;
    makeStrutBetween('radar_crossbar', [0, radarY, -radarBarSpan], [0, radarY, radarBarSpan], 0.013 * S, matIron, {
      embed: 0.018 * S, radialSeg: 6, parent: towerGroup
    });

    const radarGroup = makeGroup('buoy_radar_reflector');
    radarGroup.position.set(0, radarY, 0);
    radarGroup.rotation.set(0.32, Math.PI * 0.25 + (rand() - 0.5) * 0.08, 0.22);
    towerGroup.add(radarGroup);

    const plateA = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.24 * S, 0.012 * S, 0.004 * S, 1, 2.8));
    const plateB = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.22 * S, 0.22 * S, 0.004 * S, 1, 2.8));
    const plateC = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.012 * S, 0.20 * S, 0.004 * S, 1, 2.8));
    radarGroup.add(markNamedPart(makeMesh('radar_fin_a', plateA, matStripe)));
    radarGroup.add(makeMesh('radar_fin_b', plateB, matStripe));
    radarGroup.add(makeMesh('radar_fin_c', plateC, matStripe));
    plateA.dispose(); plateB.dispose(); plateC.dispose();

    // Asymmetric Angled Solar Panel Wing (-X/-Z Side)
    const solarAnchor = [-L.rLegTop * 0.72, L.towerTopY - 0.16 * S, -L.rLegTop * 0.72];
    const solarMountPos = [-L.rPlat * 1.18, L.towerTopY - 0.10 * S, -L.rPlat * 0.58];
    makeStrutBetween('solar_bracket_arm', solarAnchor, solarMountPos, 0.014 * S, matIron, {
      embed: 0.02 * S, radialSeg: 6, parent: towerGroup
    });

    const solarGroup = makeGroup('buoy_solar_wing');
    solarGroup.position.set(solarMountPos[0], solarMountPos[1], solarMountPos[2]);
    solarGroup.rotation.set(-0.46, -0.58, 0.18);
    towerGroup.add(solarGroup);

    const solarFrameGeo = makeRecessedPanel(0.36 * S, 0.032 * S, 0.24 * S, 0.022 * S, 0.014 * S, 0.006 * S, { upAxis: '+y' });
    const solarFrame = markNamedPart(makeMesh('buoy_solar_panel', solarFrameGeo, matIron));
    solarGroup.add(solarFrame);
    solarFrameGeo.dispose();

    const matSolarCells = makeCanvasDecal('mat_buoy_solar_cells', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#14294A';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#5FA8E6';
      ctx2d.lineWidth = 3;
      for (let gx = 1; gx < 6; gx++) {
        ctx2d.beginPath();
        ctx2d.moveTo((gx / 6) * w, 0);
        ctx2d.lineTo((gx / 6) * w, h);
        ctx2d.stroke();
      }
      for (let gy = 1; gy < 4; gy++) {
        ctx2d.beginPath();
        ctx2d.moveTo(0, (gy / 4) * h);
        ctx2d.lineTo(w, (gy / 4) * h);
        ctx2d.stroke();
      }
    }, { width: 256, height: 192, roughness: 0.16, metalness: 0.38, transparent: false });

    mountSurfaceDecal('buoy_solar_cells_decal', solarFrame, matSolarCells, [0.30 * S, 0.18 * S], {
      face: '+y',
      insideRecess: true,
      recessDepth: 0.014 * S,
      surfaceOffset: 0.003 * S,
      parent: solarGroup
    });
  }

  // 5. Top Lantern Gallery Platform & Safety Guardrail
  const platGeo = makeLatheProfile([
    [0, 0],
    [L.rPlat * 0.90, 0],
    [L.rPlat, 0.022 * S],
    [L.rPlat, L.platH - 0.014 * S],
    [L.rPlat * 0.95, L.platH],
    [0, L.platH]
  ], lodSeg(20, 14), null, 40);
  const platMesh = markNamedPart(makeMesh('buoy_lantern_platform', platGeo, matIron));
  platMesh.position.set(0, L.towerTopY, 0);
  floatPivot.add(platMesh);
  platGeo.dispose();

  const rRail = L.rPlat * 0.92;
  const railRingGeo = new THREE.TorusGeometry(rRail, 0.012 * S, 8, lodSeg(20, 14));
  const railRing = markNamedPart(makeMesh('buoy_gallery_guardrail', railRingGeo, matStripe));
  railRing.rotation.x = Math.PI * 0.5;
  railRing.position.set(0, L.lanternBaseY + L.railH, 0);
  floatPivot.add(railRing);
  railRingGeo.dispose();

  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const sx = Math.cos(ang) * rRail;
    const sz = Math.sin(ang) * rRail;
    makeStrutBetween(
      `gallery_post_${i + 1}`,
      [sx, L.lanternBaseY - 0.01 * S, sz],
      [sx, L.lanternBaseY + L.railH, sz],
      0.010 * S, matIron, { embed: 0.012 * S, radialSeg: 6, parent: floatPivot }
    );
  }

  // 6. Beacon Pedestal, Rotating Fresnel Core, Glass Dome, Brass Cage & Weather Cap
  const pedH = 0.13 * S;
  const pedGeo = makeLatheProfile([
    [0, 0],
    [L.rLantern * 1.24, 0],
    [L.rLantern * 1.20, 0.04 * S],
    [L.rLantern * 1.06, pedH],
    [0, pedH]
  ], lodSeg(18, 12), null, 40);
  const pedMesh = markNamedPart(makeMesh('buoy_beacon_pedestal', pedGeo, matHull));
  pedMesh.position.set(0, L.lanternBaseY - 0.008 * S, 0);
  floatPivot.add(pedMesh);
  pedGeo.dispose();

  const beaconCorePivot = markNamedPart(mountPivotAtLocal('beacon_core', floatPivot, [0, L.lanternBaseY + pedH - 0.008 * S, 0], {
    role: 'beacon_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y' }
  }));

  const fresnelH = L.lanternH * 0.78;
  const fresnelGeo = makeLatheProfile([
    [0, 0],
    [L.rLantern * 0.62, 0],
    [L.rLantern * 0.74, fresnelH * 0.20],
    [L.rLantern * 0.60, fresnelH * 0.35],
    [L.rLantern * 0.78, fresnelH * 0.52],
    [L.rLantern * 0.60, fresnelH * 0.68],
    [L.rLantern * 0.70, fresnelH * 0.85],
    [L.rLantern * 0.48, fresnelH],
    [0, fresnelH]
  ], lodSeg(16, 12), null, 35);
  const fresnelMesh = markNamedPart(makeMesh('buoy_fresnel_core', fresnelGeo, matBeacon, false));
  fresnelMesh.position.set(0, 0.025 * S, 0);
  beaconCorePivot.add(fresnelMesh);
  fresnelGeo.dispose();

  const glassGeo = makeLatheProfile([
    [0, 0],
    [L.rLantern, 0],
    [L.rLantern * 1.03, L.lanternH * 0.50],
    [L.rLantern * 0.98, L.lanternH * 0.88],
    [L.rLantern * 0.82, L.lanternH],
    [0, L.lanternH]
  ], lodSeg(18, 12), null, 45);
  const glassMesh = markNamedPart(makeMesh('buoy_lantern_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.lanternBaseY + pedH - 0.012 * S, 0);
  floatPivot.add(glassMesh);
  glassGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const rCage = L.rLantern * 1.09;
    makeStrutBetween(
      `lantern_cage_bar_${i + 1}`,
      [Math.cos(ang) * rCage, L.lanternBaseY + pedH - 0.02 * S, Math.sin(ang) * rCage],
      [Math.cos(ang) * rCage * 0.94, L.lanternTopY + 0.01 * S, Math.sin(ang) * rCage * 0.94],
      0.009 * S, matBrass, { embed: 0.014 * S, radialSeg: 6, parent: floatPivot }
    );
  }

  const capGeo = makeLatheProfile([
    [0, 0],
    [L.rLantern * 1.18, 0],
    [L.rLantern * 1.12, 0.042 * S],
    [L.rLantern * 0.72, 0.092 * S],
    [L.rLantern * 0.22, 0.125 * S],
    [0.016 * S, 0.14 * S],
    [0.008 * S, 0.25 * S],
    [0, 0.26 * S]
  ], lodSeg(18, 12), null, 42);
  const capMesh = markNamedPart(makeMesh('buoy_lantern_cap', capGeo, matHull));
  capMesh.position.set(0, L.lanternTopY - 0.012 * S, 0);
  floatPivot.add(capMesh);
  capGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', floatPivot, [0, L.lanternTopY + 0.25 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', floatPivot, [L.rHull * 0.79, L.hullTopY + 0.03 * S, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', floatPivot, [-L.rHull * 0.79, L.hullTopY + 0.03 * S, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(hullMesh, {
    name: 'col_buoy_hull',
    type: 'capsule',
    parentNode: floatPivot,
    axis: 'y',
    layer: 'prop'
  });
  addAutoCollider(towerGroup, {
    name: 'col_buoy_tower',
    type: 'box',
    parentNode: floatPivot,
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