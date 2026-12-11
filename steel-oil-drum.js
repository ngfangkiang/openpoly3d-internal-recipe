// Asset: steel_oil_drum | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'steel_oil_drum',
  name: 'Steel Oil Drum',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'destructible_hazard', 'customizable_colorway'],
  sceneTags: ['industrial', 'oil_drum', 'barrel', 'hazard', 'destructible', 'debris', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Recessed upper drum cavity for chemical pickups or glowing hazard VFX',
    top_stack: 'Top center of the closed steel lid for stacking small crates, tools, or cans',
    slot_1: 'Side industrial transfer port for attaching fuel hoses or pipe couplings'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_red',
      options: ['hazard_red', 'industrial_blue', 'military_olive', 'toxic_yellow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    drumHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.90,
      min: 0.72,
      max: 1.12,
      step: 0.04
    },
    hasSpigotRig: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
      label: 'Hazard Red Fuel Drum',
      values: { colorway: 'hazard_red', accentColor: '', drumHeight: 0.90, hasSpigotRig: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Blue Storage Drum',
      values: { colorway: 'industrial_blue', accentColor: '', drumHeight: 0.72, hasSpigotRig: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Oversized Toxic Vat Drum',
      values: { colorway: 'toxic_yellow', accentColor: '', drumHeight: 1.12, hasSpigotRig: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Olive Fuel Drum',
      values: { colorway: 'military_olive', accentColor: '#FF9E2C', drumHeight: 0.96, hasSpigotRig: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Top Chemical Drum',
      values: { colorway: 'industrial_blue', accentColor: '#00E5FF', drumHeight: 0.84, hasSpigotRig: false, openAmount: 0.7, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_shipping_pallet',
    'red_jerrycan_fuel',
    'warning_traffic_cone',
    'industrial_hazard_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_red', 'industrial_blue', 'military_olive', 'toxic_yellow'], 'hazard_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drumHeight = clamp(options.drumHeight, 0.72, 1.12, 0.90);
  const hasSpigotRig = options.hasSpigotRig !== undefined ? Boolean(options.hasSpigotRig) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, drumHeight, hasSpigotRig, openAmount, nightMode, scale: scaleVal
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
    hazard_red:      { body: '#C63A32', stripe: '#F2E7D3', steel: '#A8B4C2', brass: '#D4A24C', rubber: '#2B3038', oil: '#1A1E24', glow: '#FF9E2C', valveGrip: '#E6B84C' },
    industrial_blue: { body: '#2B6CB0', stripe: '#E8EEF5', steel: '#B4C0CE', brass: '#CFA04A', rubber: '#282D35', oil: '#18242E', glow: '#00E5FF', valveGrip: '#D9483B' },
    military_olive:  { body: '#526342', stripe: '#D6C8A0', steel: '#7E8792', brass: '#C29548', rubber: '#292C28', oil: '#1C201B', glow: '#FF9E2C', valveGrip: '#C93B4B' },
    toxic_yellow:    { body: '#D9A826', stripe: '#2B3038', steel: '#9AA6B4', brass: '#D4A24C', rubber: '#252930', oil: '#1E2E1E', glow: '#6BFF3B', valveGrip: '#C93B4B' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const drumH = drumHeight * S;
  const rDrum = 0.295 * S;
  const rInner = rDrum - 0.024 * S;
  const rHoop = rDrum + 0.018 * S;
  const rChime = rDrum + 0.013 * S;
  const hoopLowY = drumH * 0.335;
  const hoopHighY = drumH * 0.665;
  const cavityFloorY = drumH * 0.72;
  const oilLevelY = drumH * 0.765;
  const lidThick = 0.036 * S;
  const lidHingeY = drumH + 0.008 * S;
  const lidHingeZ = -(rChime + 0.014 * S);
  const lidCenterZ = rChime + 0.014 * S;
  const lidTopY = lidThick * 0.85;
  const rBungMain = 0.042 * S;
  const rBungVent = 0.026 * S;
  const rGauge = 0.044 * S;
  const rBeacon = 0.026 * S;
  const rRivet = 0.009 * S;

  const L = strictLayout({
    S, drumH, rDrum, rInner, rHoop, rChime,
    hoopLowY, hoopHighY, cavityFloorY, oilLevelY,
    lidThick, lidHingeY, lidHingeZ, lidCenterZ, lidTopY,
    rBungMain, rBungVent, rGauge, rBeacon, rRivet,
    hasSpigotRig
  });

  const matBody = makeMat('mat_drum_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.44,
    metalness: 0.42,
    hdrMetalness: 0.68,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matStripe = makeMat('mat_drum_stripe', 'secondary_trim', {
    color: pal.stripe,
    roughness: 0.56,
    metalness: 0.16,
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_drum_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_drum_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_drum_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matValveGrip = makeMat('mat_valve_grip', 'cloth_accent', {
    color: pal.valveGrip,
    roughness: 0.62,
    metalness: 0.05,
    microTexture: true,
    microKind: 'rubber'
  });
  const matOil = makeMat('mat_drum_oil', 'secondary_trim', {
    color: pal.oil,
    roughness: 0.10,
    metalness: 0.14
  });
  const matGlass = makeMat('mat_gauge_glass', 'glass_clear', {
    color: '#D8F1FF',
    roughness: 0.08,
    metalness: 0.10,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matBeacon = makeMat('mat_drum_beacon', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_drum_body) matByName.mat_drum_body.color.set(p.body);
    if (matByName.mat_drum_stripe) matByName.mat_drum_stripe.color.set(p.stripe);
    if (matByName.mat_drum_steel) matByName.mat_drum_steel.color.set(p.steel);
    if (matByName.mat_drum_brass) matByName.mat_drum_brass.color.set(p.brass);
    if (matByName.mat_drum_rubber) matByName.mat_drum_rubber.color.set(p.rubber);
    if (matByName.mat_valve_grip) matByName.mat_valve_grip.color.set(p.valveGrip);
    if (matByName.mat_drum_oil) matByName.mat_drum_oil.color.set(p.oil);
    if (matByName.mat_drum_beacon) {
      matByName.mat_drum_beacon.color.set(gHex);
      setDayEmissive(matByName.mat_drum_beacon, gHex, 0.22);
      setNightEmissive(matByName.mat_drum_beacon, gHex, 1.45);
    }
  });

  const radialSeg = lodSeg(28, 16);

  // Primary sculpted hollow-head steel drum with rolled chimes and twin rolling hoops
  const drumProfile = [
    [0, 0],
    [L.rDrum - 0.016 * S, 0],
    [L.rChime, 0.012 * S],
    [L.rChime, 0.028 * S],
    [L.rDrum, 0.042 * S],
    [L.rDrum, L.hoopLowY - 0.032 * S],
    [L.rHoop, L.hoopLowY - 0.012 * S],
    [L.rHoop, L.hoopLowY + 0.012 * S],
    [L.rDrum, L.hoopLowY + 0.032 * S],
    [L.rDrum, L.hoopHighY - 0.032 * S],
    [L.rHoop, L.hoopHighY - 0.012 * S],
    [L.rHoop, L.hoopHighY + 0.012 * S],
    [L.rDrum, L.hoopHighY + 0.032 * S],
    [L.rDrum, L.drumH - 0.038 * S],
    [L.rChime, L.drumH - 0.022 * S],
    [L.rChime, L.drumH],
    [L.rInner + 0.004 * S, L.drumH],
    [L.rInner, L.drumH - 0.016 * S],
    [L.rInner, L.cavityFloorY],
    [0, L.cavityFloorY]
  ];
  const drumGeo = makeLatheProfile(drumProfile, radialSeg, null, 34);
  const drumMesh = markNamedPart(makeMesh('drum_body', drumGeo, matBody));
  animGroup.add(drumMesh);
  drumGeo.dispose();

  // Glossy dark oil surface inside the openable top cavity
  const oilGeo = makeLatheProfile([
    [0, L.oilLevelY - 0.016 * S],
    [L.rInner - 0.004 * S, L.oilLevelY - 0.016 * S],
    [L.rInner - 0.004 * S, L.oilLevelY + 0.005 * S],
    [L.rInner - 0.022 * S, L.oilLevelY],
    [0, L.oilLevelY]
  ], radialSeg, null, 28);
  const oilMesh = markNamedPart(makeMesh('drum_oil_surface', oilGeo, matOil));
  animGroup.add(oilMesh);
  oilGeo.dispose();

  // Contrasting mid-belly paint band between rolling hoops
  const bandBotY = L.hoopLowY + 0.044 * S;
  const bandTopY = L.hoopHighY - 0.044 * S;
  const rBand = L.rDrum + 0.006 * S;
  const bandGeo = makeLatheProfile([
    [0, bandBotY],
    [L.rDrum - 0.004 * S, bandBotY],
    [rBand, bandBotY + 0.008 * S],
    [rBand, bandTopY - 0.008 * S],
    [L.rDrum - 0.004 * S, bandTopY],
    [0, bandTopY]
  ], radialSeg, null, 32);
  const bandMesh = markNamedPart(makeMesh('drum_belly_band', bandGeo, matStripe));
  animGroup.add(bandMesh);
  bandGeo.dispose();

  // Bottom rubber chime bumper ring
  const bumperGeo = makeLatheProfile([
    [0, 0.002 * S],
    [L.rChime + 0.009 * S, 0.002 * S],
    [L.rChime + 0.011 * S, 0.014 * S],
    [L.rChime + 0.006 * S, 0.032 * S],
    [L.rDrum - 0.004 * S, 0.034 * S],
    [0, 0.034 * S]
  ], radialSeg, null, 30);
  const bumperMesh = markNamedPart(makeMesh('drum_bottom_bumper', bumperGeo, matRubber));
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  // Top galvanized lever-lock clamping ring and inner sealing gasket
  const clampGeo = makeLatheProfile([
    [0, L.drumH - 0.040 * S],
    [L.rChime + 0.009 * S, L.drumH - 0.040 * S],
    [L.rChime + 0.013 * S, L.drumH - 0.024 * S],
    [L.rChime + 0.013 * S, L.drumH - 0.004 * S],
    [L.rChime + 0.004 * S, L.drumH + 0.004 * S],
    [L.rInner + 0.008 * S, L.drumH + 0.004 * S],
    [L.rInner + 0.008 * S, L.drumH - 0.008 * S],
    [0, L.drumH - 0.008 * S]
  ], radialSeg, null, 32);
  const clampMesh = markNamedPart(makeMesh('drum_top_clamp_ring', clampGeo, matSteel));
  animGroup.add(clampMesh);
  clampGeo.dispose();

  const gasketGeo = new THREE.TorusGeometry(L.rInner + 0.010 * S, 0.009 * S, 8, radialSeg);
  const gasketMesh = makeMesh('drum_rim_gasket', gasketGeo, matRubber);
  gasketMesh.rotation.x = Math.PI / 2;
  gasketMesh.position.set(0, L.drumH + 0.002 * S, 0);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  // Front-right chunky lever-lock clasp on the top clamp ring
  const claspAng = 0.42;
  const claspRadius = L.rChime + 0.014 * S;
  const claspGroup = makeOffsetGroup(animGroup, 'drum_clasp_mount', {
    rot: [0, claspAng, 0],
    pos: [Math.sin(claspAng) * claspRadius, L.drumH - 0.022 * S, Math.cos(claspAng) * claspRadius]
  });
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.032 * S, 0.007 * S, 1, 2.8));
  const claspLug = markNamedPart(makeMesh('drum_clamp_lug', lugGeo, matSteel));
  claspGroup.add(claspLug);
  lugGeo.dispose();

  const latchLeverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.020 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const latchLever = makeMesh('drum_clamp_lever', latchLeverGeo, matBrass);
  latchLever.position.set(0.038 * S, -0.002 * S, 0.018 * S);
  latchLever.rotation.y = -0.22;
  claspGroup.add(latchLever);
  latchLeverGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.044 * S, 8);
  const claspBolt = makeMesh('drum_clamp_bolt', boltGeo, matBrass);
  claspBolt.position.set(-0.012 * S, 0, 0.010 * S);
  claspGroup.add(claspBolt);
  boltGeo.dispose();

  // Front-left magnetic hazard status beacon on the upper shoulder (localized nightEmissive affordance)
  const beaconAng = -0.58;
  const beaconX = Math.sin(beaconAng) * (L.rDrum + 0.010 * S);
  const beaconZ = Math.cos(beaconAng) * (L.rDrum + 0.010 * S);
  const beaconMount = makeOffsetGroup(animGroup, 'drum_beacon_mount', {
    rot: [0, beaconAng, 0],
    pos: [beaconX, L.hoopHighY + 0.075 * S, beaconZ]
  });
  const beaconBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.076 * S, 0.040 * S, 0.010 * S, 1, 2.6));
  const beaconBase = markNamedPart(makeMesh('drum_beacon_housing', beaconBaseGeo, matRubber));
  beaconMount.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconLensGeo = makeLatheProfile([
    [0, 0],
    [L.rBeacon, 0],
    [L.rBeacon, 0.014 * S],
    [L.rBeacon * 0.72, 0.024 * S],
    [0, 0.026 * S]
  ], 14, null, 28);
  const beaconLens = markNamedPart(makeMesh('drum_hazard_beacon', beaconLensGeo, matBeacon, false));
  beaconLens.rotation.x = Math.PI / 2;
  beaconLens.position.set(0, 0.004 * S, 0.016 * S);
  beaconMount.add(beaconLens);
  beaconLensGeo.dispose();

  const beaconRingGeo = new THREE.TorusGeometry(L.rBeacon + 0.003 * S, 0.005 * S, 8, 16);
  const beaconRing = makeMesh('drum_beacon_bezel', beaconRingGeo, matSteel);
  beaconRing.position.set(0, 0.004 * S, 0.020 * S);
  beaconMount.add(beaconRing);
  beaconRingGeo.dispose();

  // Front curved industrial hazard stencil decal on the belly band
  const matHazardDecal = makeCanvasDecal('mat_drum_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2C12E';
    ctx2d.fillRect(0, 0, w, h);

    // Top & bottom black/yellow hazard chevron bars
    ctx2d.fillStyle = '#1C2026';
    ctx2d.fillRect(0, 0, w, 34);
    ctx2d.fillRect(0, h - 34, w, 34);
    ctx2d.fillStyle = '#F2C12E';
    for (let i = -2; i < 16; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo(i * 42, 0);
      ctx2d.lineTo(i * 42 + 22, 0);
      ctx2d.lineTo(i * 42 + 6, 34);
      ctx2d.lineTo(i * 42 - 16, 34);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.beginPath();
      ctx2d.moveTo(i * 42, h - 34);
      ctx2d.lineTo(i * 42 + 22, h - 34);
      ctx2d.lineTo(i * 42 + 6, h);
      ctx2d.lineTo(i * 42 - 16, h);
      ctx2d.closePath();
      ctx2d.fill();
    }

    // Inner border
    ctx2d.strokeStyle = '#1C2026';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 42, w - 28, h - 84);

    // Warning diamond on left
    const cx = 112;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#C93B32';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 58);
    ctx2d.lineTo(cx + 58, cy);
    ctx2d.lineTo(cx, cy + 58);
    ctx2d.lineTo(cx - 58, cy);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.lineWidth = 6;
    ctx2d.strokeStyle = '#1C2026';
    ctx2d.stroke();

    // Stylized flame icon inside diamond
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 32);
    ctx2d.quadraticCurveTo(cx + 22, cy - 4, cx + 16, cy + 20);
    ctx2d.quadraticCurveTo(cx, cy + 32, cx - 16, cy + 20);
    ctx2d.quadraticCurveTo(cx - 22, cy - 4, cx, cy - 32);
    ctx2d.fill();

    // Bold stencil text with explicit maxWidth
    ctx2d.fillStyle = '#1C2026';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FLAMMABLE', 192, cy - 20, 290);
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('55 GAL · UN-1A2', 194, cy + 28, 286);
  }, { width: 512, height: 256, roughness: 0.48, metalness: 0.12 });

  mountSurfaceDecal('drum_front_hazard_decal', bandMesh, matHazardDecal, [0.34 * S, 0.165 * S], {
    face: '+z',
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    conformSegX: 10,
    parent: animGroup
  });

  // Back-3/4 detail: welded vertical seam rib, chunky rivets, rear spec plate & heavy hinge base
  const seamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.drumH * 0.86, 0.018 * S, 0.005 * S, 1, 2.8));
  const seamMesh = markNamedPart(makeMesh('drum_rear_seam', seamGeo, matSteel));
  seamMesh.position.set(0, L.drumH * 0.49, -(L.rDrum + 0.004 * S));
  animGroup.add(seamMesh);
  seamGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const [ri, ryFrac] of [0.14, 0.25, 0.43, 0.57, 0.75, 0.86].entries()) {
    const rv = makeMesh(`drum_rear_rivet_${ri + 1}`, rivetGeo, matBrass);
    rv.position.set(0, L.drumH * ryFrac, -(L.rDrum + 0.013 * S));
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.068 * S, 0.044 * S, 0.009 * S, 1, 2.8));
  const hingeBase = markNamedPart(makeMesh('drum_hinge_base', hingeBaseGeo, matSteel));
  hingeBase.position.set(0, L.drumH - 0.022 * S, -(L.rChime + 0.008 * S));
  animGroup.add(hingeBase);
  hingeBaseGeo.dispose();

  const matRearPlateDecal = makeCanvasDecal('mat_drum_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A303A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LOT #04-882', w * 0.5, h * 0.36, w - 32);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('MAX 208L · 18GA', w * 0.5, h * 0.68, w - 32);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.25 });

  mountSurfaceDecal('drum_rear_spec_decal', bandMesh, matRearPlateDecal, [0.18 * S, 0.09 * S], {
    face: '-z',
    offsetUV: [0.12 * S, 0],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    conformSegX: 6,
    parent: animGroup
  });

  // Optional side brass spigot valve + pressure dial gauge rig (structure knob)
  if (L.hasSpigotRig) {
    const spigotAng = Math.PI * 0.38;
    const spigotY = L.drumH * 0.52;
    const spigotMount = makeOffsetGroup(animGroup, 'drum_spigot_mount', {
      rot: [0, spigotAng, 0],
      pos: [Math.sin(spigotAng) * L.rDrum, spigotY, Math.cos(spigotAng) * L.rDrum]
    });

    const flangeGeo = makeLatheProfile([
      [0, -0.018 * S],
      [0.052 * S, -0.018 * S],
      [0.052 * S, 0.016 * S],
      [0.036 * S, 0.024 * S],
      [0, 0.024 * S]
    ], 14, null, 30);
    const flangeMesh = markNamedPart(makeMesh('drum_spigot_flange', flangeGeo, matSteel));
    flangeMesh.rotation.x = Math.PI / 2;
    spigotMount.add(flangeMesh);
    flangeGeo.dispose();

    const pipeGeo = makeTaperedTube(
      [[0, 0, 0.006 * S], [0, 0, 0.075 * S], [0, -0.018 * S, 0.118 * S], [0, -0.068 * S, 0.130 * S]],
      [0.020 * S, 0.019 * S, 0.016 * S, 0.013 * S],
      14, 10
    );
    const pipeMesh = markNamedPart(makeMesh('drum_spigot_pipe', pipeGeo, matBrass));
    spigotMount.add(pipeMesh);
    pipeGeo.dispose();

    const valveBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.044 * S, 0.046 * S, 0.008 * S, 1, 2.8));
    const valveBody = makeMesh('drum_valve_body', valveBodyGeo, matBrass);
    valveBody.position.set(0, 0, 0.068 * S);
    spigotMount.add(valveBody);
    valveBodyGeo.dispose();

    const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.018 * S, 0.022 * S, 0.006 * S, 1, 2.6));
    const valveHandle = markNamedPart(makeMesh('drum_valve_handle', handleGeo, matValveGrip));
    valveHandle.position.set(0.032 * S, 0.034 * S, 0.068 * S);
    valveHandle.rotation.y = 0.25;
    spigotMount.add(valveHandle);
    handleGeo.dispose();

    const stemGeo = new THREE.CylinderGeometry(0.007 * S, 0.008 * S, 0.024 * S, 8);
    const valveStem = makeMesh('drum_valve_stem', stemGeo, matSteel);
    valveStem.position.set(0, 0.024 * S, 0.068 * S);
    spigotMount.add(valveStem);
    stemGeo.dispose();

    // Protective steel bumper loop around spigot
    const guardGeo = makeTaperedTube(
      [[-0.068 * S, 0.042 * S, -0.008 * S], [-0.068 * S, 0.042 * S, 0.112 * S], [0.068 * S, 0.042 * S, 0.112 * S], [0.068 * S, 0.042 * S, -0.008 * S]],
      0.008 * S, 14, 8
    );
    const guardMesh = makeMesh('drum_spigot_guard', guardGeo, matSteel);
    spigotMount.add(guardMesh);
    guardGeo.dispose();

    // Upright brass pressure dial gauge rising from the mounting collar
    const gaugeNeckGeo = new THREE.CylinderGeometry(0.010 * S, 0.012 * S, 0.056 * S, 8);
    const gaugeNeck = makeMesh('drum_gauge_neck', gaugeNeckGeo, matBrass);
    gaugeNeck.position.set(-0.026 * S, 0.046 * S, 0.034 * S);
    spigotMount.add(gaugeNeck);
    gaugeNeckGeo.dispose();

    const gaugeCaseGeo = makeLatheProfile([
      [0, -0.016 * S],
      [L.rGauge, -0.016 * S],
      [L.rGauge, 0.014 * S],
      [L.rGauge - 0.006 * S, 0.018 * S],
      [0, 0.018 * S]
    ], 18, null, 30);
    const gaugeCase = markNamedPart(makeMesh('drum_pressure_gauge', gaugeCaseGeo, matBrass));
    gaugeCase.rotation.x = Math.PI / 2;
    gaugeCase.position.set(-0.026 * S, 0.098 * S, 0.034 * S);
    spigotMount.add(gaugeCase);
    gaugeCaseGeo.dispose();

    const matDialDecal = makeCanvasDecal('mat_drum_gauge_dial', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rad = w * 0.46;
      ctx2d.fillStyle = '#F7F3E8';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#2A303A';
      ctx2d.lineWidth = 8;
      ctx2d.stroke();

      // Safe green arc & danger red arc
      ctx2d.lineWidth = 14;
      ctx2d.strokeStyle = '#3B8C5A';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 0.78, Math.PI * 1.65);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#C93B32';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 1.65, Math.PI * 2.22);
      ctx2d.stroke();

      // Needle
      ctx2d.strokeStyle = '#1C2026';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + rad * 0.58, cy - rad * 0.34);
      ctx2d.stroke();
      ctx2d.fillStyle = '#C93B32';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
      ctx2d.fill();

      ctx2d.fillStyle = '#1C2026';
      ctx2d.font = 'bold 28px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PSI', cx, cy + rad * 0.48, w * 0.48);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.05 });

    const dialSize = L.rGauge * 1.62;
    mountSurfaceDecal('drum_gauge_dial_decal', gaugeCase, matDialDecal, [dialSize, dialSize], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.003 * S,
      parent: spigotMount
    });

    const lensGeo = makeLatheProfile([
      [0, 0],
      [L.rGauge * 0.86, 0],
      [L.rGauge * 0.80, 0.007 * S],
      [0, 0.010 * S]
    ], 16, null, 28);
    const gaugeLens = makeMesh('drum_gauge_lens', lensGeo, matGlass, false);
    gaugeLens.rotation.x = Math.PI / 2;
    gaugeLens.position.set(-0.026 * S, 0.098 * S, 0.034 * S + 0.019 * S);
    spigotMount.add(gaugeLens);
    lensGeo.dispose();
  }

  // Articulated hinged drum head lid (Zeroed Rest Pose on lid_pivot, preview angle sunk into lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  // Sculpted stepped steel lid with stiffening bead and outer rim
  const lidGeo = makeLatheProfile([
    [0, -0.006 * S],
    [L.rInner - 0.002 * S, -0.006 * S],
    [L.rChime + 0.002 * S, 0.002 * S],
    [L.rChime + 0.005 * S, L.lidThick * 0.78],
    [L.rChime - 0.008 * S, L.lidThick],
    [L.rDrum - 0.022 * S, L.lidThick],
    [L.rDrum - 0.032 * S, L.lidThick * 0.56],
    [L.rDrum * 0.56, L.lidThick * 0.56],
    [L.rDrum * 0.50, L.lidThick * 0.74],
    [L.rDrum * 0.44, L.lidThick * 0.56],
    [0, L.lidThick * 0.56]
  ], radialSeg, null, 34);
  const lidMesh = markNamedPart(makeMesh('drum_lid_cap', lidGeo, matBody));
  lidMesh.position.set(0, 0, L.lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Hinge knuckle pin and strap bridging lid_pivot cleanly onto the lid top
  const pinGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.132 * S, 10);
  const hingePin = makeMesh('drum_hinge_pin', pinGeo, matBrass);
  hingePin.rotation.z = Math.PI / 2;
  lidOffset.add(hingePin);
  pinGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.018 * S, 0.125 * S, 0.005 * S, 1, 2.8));
  const hingeStrap = markNamedPart(makeMesh('drum_lid_hinge_strap', strapGeo, matSteel));
  hingeStrap.position.set(0, L.lidThick * 0.76, 0.056 * S);
  lidOffset.add(hingeStrap);
  strapGeo.dispose();

  // 2-inch primary hex bung plug & 3/4-inch vent bung plug on recessed lid deck
  const hexPtsMain = [];
  const hexPtsVent = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    hexPtsMain.push([Math.cos(a) * L.rBungMain * 0.74, Math.sin(a) * L.rBungMain * 0.74]);
    hexPtsVent.push([Math.cos(a) * L.rBungVent * 0.76, Math.sin(a) * L.rBungVent * 0.76]);
  }

  const bungMainCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rBungMain, 0],
    [L.rBungMain, 0.022 * S],
    [L.rBungMain * 0.82, 0.028 * S],
    [0, 0.028 * S]
  ], 16, null, 30);
  const bungMainCollar = markNamedPart(makeMesh('drum_bung_main', bungMainCollarGeo, matSteel));
  bungMainCollar.position.set(0.115 * S, L.lidThick * 0.50, L.lidCenterZ + 0.055 * S);
  lidOffset.add(bungMainCollar);
  bungMainCollarGeo.dispose();

  const bungMainHexGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPtsMain, 0.020 * S, 0.004 * S, { axis: 'y', bevelSegments: 1 }));
  const bungMainHex = makeMesh('drum_bung_main_hex', bungMainHexGeo, matBrass);
  bungMainHex.position.set(0.115 * S, L.lidThick * 0.50 + 0.028 * S, L.lidCenterZ + 0.055 * S);
  lidOffset.add(bungMainHex);
  bungMainHexGeo.dispose();

  const bungVentCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rBungVent, 0],
    [L.rBungVent, 0.018 * S],
    [L.rBungVent * 0.80, 0.024 * S],
    [0, 0.024 * S]
  ], 14, null, 30);
  const bungVentCollar = markNamedPart(makeMesh('drum_bung_vent', bungVentCollarGeo, matSteel));
  bungVentCollar.position.set(-0.118 * S, L.lidThick * 0.50, L.lidCenterZ - 0.062 * S);
  lidOffset.add(bungVentCollar);
  bungVentCollarGeo.dispose();

  const bungVentHexGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPtsVent, 0.016 * S, 0.003 * S, { axis: 'y', bevelSegments: 1 }));
  const bungVentHex = makeMesh('drum_bung_vent_hex', bungVentHexGeo, matBrass);
  bungVentHex.position.set(-0.118 * S, L.lidThick * 0.50 + 0.022 * S, L.lidCenterZ - 0.062 * S);
  lidOffset.add(bungVentHex);
  bungVentHexGeo.dispose();

  // Arched steel grab handle at the front of the lid
  const lidHandleGeo = makeTaperedTube(
    [[-0.062 * S, L.lidThick * 0.52, L.lidCenterZ + 0.165 * S], [-0.056 * S, L.lidThick + 0.044 * S, L.lidCenterZ + 0.165 * S], [0.056 * S, L.lidThick + 0.044 * S, L.lidCenterZ + 0.165 * S], [0.062 * S, L.lidThick * 0.52, L.lidCenterZ + 0.165 * S]],
    0.010 * S, 14, 8
  );
  const lidHandle = markNamedPart(makeMesh('drum_lid_handle', lidHandleGeo, matSteel));
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  // Hardware sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, L.oilLevelY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidTopY, L.lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rDrum + 0.02 * S, L.drumH * 0.52, 0], [0, Math.PI / 2, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_steel_oil_drum',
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