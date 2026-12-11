// Asset: boat_fender_buoy | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Sculpted ribbed vinyl marine boat fender buoy with forged D-shackle, braided mooring rope coil, and optional solar marker beacon.
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'boat_fender_buoy',
  name: 'Boat Fender Buoy',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'maritime_bumper', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['maritime', 'harbor', 'dock', 'buoy', 'fender', 'boat', 'fishing', 'nautical'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown anchor for stacking marine lights, flags, or small harbor props',
    mooring_point: 'Forged shackle ring anchor for attaching dock lines or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'harbor_red',
      options: ['harbor_red', 'nautical_navy', 'safety_yellow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    buoyHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.68,
      max: 1.12,
      step: 0.04
    },
    hasSolarBeacon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasMooringRope: {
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
      label: 'Harbor Red Fender Buoy',
      values: { colorway: 'harbor_red', accentColor: '', buoyHeight: 0.88, hasSolarBeacon: true, hasMooringRope: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Dinghy Fender',
      values: { colorway: 'nautical_navy', accentColor: '', buoyHeight: 0.68, hasSolarBeacon: false, hasMooringRope: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Tugboat Fender',
      values: { colorway: 'safety_yellow', accentColor: '', buoyHeight: 1.12, hasSolarBeacon: true, hasMooringRope: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Channel Marker Buoy',
      values: { colorway: 'nautical_navy', accentColor: '#FF9E2C', buoyHeight: 0.96, hasSolarBeacon: true, hasMooringRope: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Dockside Rope Fender',
      values: { colorway: 'safety_yellow', accentColor: '#00E5FF', buoyHeight: 0.80, hasSolarBeacon: false, hasMooringRope: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_dock_cleat',
    'coiled_anchor_rope',
    'harbor_lifebuoy_ring',
    'brass_ship_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight, makeFaceted,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['harbor_red', 'nautical_navy', 'safety_yellow'], 'harbor_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const buoyHeight = clamp(options.buoyHeight, 0.68, 1.12, 0.88);
  const hasSolarBeacon = options.hasSolarBeacon !== undefined ? Boolean(options.hasSolarBeacon) : true;
  const hasMooringRope = options.hasMooringRope !== undefined ? Boolean(options.hasMooringRope) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, buoyHeight, hasSolarBeacon, hasMooringRope, nightMode, scale: scaleVal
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
    harbor_red:    { vinyl: '#C93B4B', rubber: '#2E3540', stripe: '#FFF6E5', brass: '#D4A24C', iron: '#3A414A', rope: '#C9A875', glow: '#FF9E2C' },
    nautical_navy: { vinyl: '#264F8C', rubber: '#262C36', stripe: '#EEF5FB', brass: '#DCAD56', iron: '#3D4550', rope: '#C2A06E', glow: '#00E5FF' },
    safety_yellow: { vinyl: '#E5A924', rubber: '#2D323B', stripe: '#2E333B', brass: '#CFA04A', iron: '#383F48', rope: '#BFA06C', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.harbor_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalBodyH = buoyHeight * S;
  const rBody = 0.195 * S;
  const rBaseFoot = 0.165 * S;
  const baseFootH = 0.055 * S;
  const bodyBotY = baseFootH * 0.72;
  const bodyTopY = bodyBotY + totalBodyH;
  const bandLowerY = bodyBotY + totalBodyH * 0.22;
  const bandUpperY = bodyBotY + totalBodyH * 0.78;
  const bandH = 0.058 * S;
  const rBand = rBody + 0.012 * S;
  const ribBotY = bandLowerY + bandH * 0.42;
  const ribTopY = bandUpperY - bandH * 0.42;
  const rRib = 0.016 * S;
  const crownCapY = bodyTopY - 0.018 * S;
  const rCrownCap = 0.125 * S;
  const crownTopY = bodyTopY + 0.052 * S;
  const rBeaconBase = 0.072 * S;
  const beaconH = 0.155 * S;
  const rRope = 0.022 * S;
  const lugAngle = Math.PI * 0.28;
  const lugY = bodyTopY - 0.025 * S;
  const lugRadial = rCrownCap * 0.94;

  const L = strictLayout({
    S,
    totalBodyH,
    rBody,
    rBaseFoot,
    baseFootH,
    bodyBotY,
    bodyTopY,
    bandLowerY,
    bandUpperY,
    bandH,
    rBand,
    ribBotY,
    ribTopY,
    rRib,
    crownCapY,
    rCrownCap,
    crownTopY,
    rBeaconBase,
    beaconH,
    rRope,
    lugAngle,
    lugY,
    lugRadial,
    hasSolarBeacon,
    hasMooringRope
  });

  const matVinyl = makeMat('mat_buoy_vinyl', 'primary_surface', {
    color: pal.vinyl,
    roughness: 0.40,
    metalness: 0.04,
    aoMode: 'warm',
    weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_buoy_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.70,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    aoMode: 'cool'
  });
  const matStripe = makeMat('mat_buoy_stripe', 'secondary_trim', {
    color: pal.stripe,
    roughness: 0.46,
    metalness: 0.03
  });
  const matBrass = makeMat('mat_buoy_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_buoy_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matRope = makeMat('mat_buoy_rope', 'cloth_accent', {
    color: pal.rope,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#D8F3FF',
    roughness: 0.10,
    metalness: 0.15,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matSolar = makeMat('mat_solar_panel', 'secondary_trim', {
    color: '#1D2D44',
    roughness: 0.22,
    metalness: 0.35,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matBeaconGlow = makeMat('mat_beacon_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.harbor_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_buoy_vinyl) matByName.mat_buoy_vinyl.color.set(p.vinyl);
    if (matByName.mat_buoy_rubber) matByName.mat_buoy_rubber.color.set(p.rubber);
    if (matByName.mat_buoy_stripe) matByName.mat_buoy_stripe.color.set(p.stripe);
    if (matByName.mat_buoy_brass) matByName.mat_buoy_brass.color.set(p.brass);
    if (matByName.mat_buoy_iron) matByName.mat_buoy_iron.color.set(p.iron);
    if (matByName.mat_buoy_rope) matByName.mat_buoy_rope.color.set(p.rope);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(gHex);
      setDayEmissive(matByName.mat_beacon_core, gHex, 0.16);
      setNightEmissive(matByName.mat_beacon_core, gHex, 1.45);
    }
  });

  // 1. Primary Sculpted Inflatable Vinyl Buoy Body (Watertight Lathe Profile)
  const bodyGeo = makeLatheProfile([
    [0, 0],
    [L.rBaseFoot * 0.88, 0],
    [L.rBody * 0.82, L.totalBodyH * 0.06],
    [L.rBody * 0.96, L.totalBodyH * 0.15],
    [L.rBody, L.totalBodyH * 0.25],
    [L.rBody * 1.025, L.totalBodyH * 0.50],
    [L.rBody, L.totalBodyH * 0.75],
    [L.rBody * 0.95, L.totalBodyH * 0.86],
    [L.rBody * 0.78, L.totalBodyH * 0.95],
    [L.rCrownCap * 0.92, L.totalBodyH],
    [0, L.totalBodyH]
  ], 28);
  const bodyMesh = markNamedPart(makeMesh('buoy_vinyl_body', bodyGeo, matVinyl));
  bodyMesh.position.set(0, L.bodyBotY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 2. Heavy Molded Rubber Base Foot & Reinforced Crown Cap
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rBaseFoot * 0.94, 0],
    [L.rBaseFoot, 0.014 * S],
    [L.rBaseFoot * 0.98, L.baseFootH * 0.78],
    [L.rBaseFoot * 0.88, L.baseFootH * 1.15],
    [0, L.baseFootH * 1.15]
  ], 24);
  const footMesh = markNamedPart(makeMesh('buoy_rubber_foot', footGeo, matRubber));
  footMesh.position.set(0, 0, 0);
  animGroup.add(footMesh);
  footGeo.dispose();

  const crownGeo = makeLatheProfile([
    [0, 0],
    [L.rCrownCap * 1.12, 0],
    [L.rCrownCap * 1.08, 0.024 * S],
    [L.rCrownCap * 0.96, 0.056 * S],
    [L.rCrownCap * 0.86, 0.070 * S],
    [0, 0.070 * S]
  ], 24);
  const crownMesh = markNamedPart(makeMesh('buoy_rubber_crown', crownGeo, matRubber));
  crownMesh.position.set(0, L.crownCapY, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  // 3. Upper & Lower Reinforced Bumper Bands + Contrasting Safety Trim Rings
  const bandGeo = makeLatheProfile([
    [0, -L.bandH * 0.5],
    [L.rBand * 0.96, -L.bandH * 0.5],
    [L.rBand, -L.bandH * 0.30],
    [L.rBand * 1.015, 0],
    [L.rBand, L.bandH * 0.30],
    [L.rBand * 0.96, L.bandH * 0.5],
    [0, L.bandH * 0.5]
  ], 28);
  const stripeGeo = makeLatheProfile([
    [0, -0.011 * S],
    [L.rBand + 0.005 * S, -0.011 * S],
    [L.rBand + 0.007 * S, 0],
    [L.rBand + 0.005 * S, 0.011 * S],
    [0, 0.011 * S]
  ], 28);

  const lowerBand = markNamedPart(makeMesh('buoy_band_lower', bandGeo, matRubber));
  lowerBand.position.set(0, L.bandLowerY, 0);
  animGroup.add(lowerBand);

  const upperBand = markNamedPart(makeMesh('buoy_band_upper', bandGeo, matRubber));
  upperBand.position.set(0, L.bandUpperY, 0);
  animGroup.add(upperBand);

  const lowerStripe = makeMesh('buoy_stripe_lower', stripeGeo, matStripe);
  lowerStripe.position.set(0, L.bandLowerY, 0);
  animGroup.add(lowerStripe);

  const upperStripe = makeMesh('buoy_stripe_upper', stripeGeo, matStripe);
  upperStripe.position.set(0, L.bandUpperY, 0);
  animGroup.add(upperStripe);
  bandGeo.dispose();
  stripeGeo.dispose();

  // 4. Sculpted Vertical Anti-Roll Fender Ribs (8 Ribs Positioned Between Cardinal Decal Windows)
  const ribCount = 8;
  const ribMidY = (L.ribBotY + L.ribTopY) * 0.5;
  const ribSpanH = L.ribTopY - L.ribBotY;
  const ribPts = [
    [0, -ribSpanH * 0.5 - 0.010 * S, -0.014 * S],
    [0, -ribSpanH * 0.32, 0.004 * S],
    [0, 0, 0.009 * S],
    [0, ribSpanH * 0.32, 0.004 * S],
    [0, ribSpanH * 0.5 + 0.010 * S, -0.014 * S]
  ];
  const ribGeo = makeTaperedTube(ribPts, [L.rRib * 0.72, L.rRib, L.rRib * 1.08, L.rRib, L.rRib * 0.72], 12, 8, {
    profile: 'd_trim',
    capEnds: true
  });
  for (let i = 0; i < ribCount; i++) {
    const ang = (Math.PI / ribCount) + (i * Math.PI * 2) / ribCount;
    const rib = makeMesh(`buoy_rib_${i + 1}`, ribGeo, matVinyl);
    rib.position.set(Math.sin(ang) * L.rBody, ribMidY, Math.cos(ang) * L.rBody);
    rib.rotation.y = ang;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // 5. Chunky Brass Collar Rivets & Recessed Night Safety Pips (8 Rivets + 4 Glow Pips)
  const rivetGeo = new THREE.SphereGeometry(0.0105 * S, 8, 6);
  const pipBezelGeo = new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.012 * S, 10);
  const pipCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0)));

  for (let i = 0; i < 8; i++) {
    const ang = (Math.PI / 8) + (i * Math.PI * 2) / 8;
    const rx = Math.sin(ang) * (L.rBand + 0.004 * S);
    const rz = Math.cos(ang) * (L.rBand + 0.004 * S);
    const rivU = makeMesh(`buoy_rivet_top_${i + 1}`, rivetGeo, matBrass);
    rivU.position.set(rx, L.bandUpperY + L.bandH * 0.28, rz);
    animGroup.add(rivU);

    const rivL = makeMesh(`buoy_rivet_bot_${i + 1}`, rivetGeo, matBrass);
    rivL.position.set(rx, L.bandLowerY - L.bandH * 0.28, rz);
    animGroup.add(rivL);
  }

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2;
    const px = Math.sin(ang) * (L.rBand + 0.007 * S);
    const pz = Math.cos(ang) * (L.rBand + 0.007 * S);
    const bezel = makeMesh(`buoy_pip_bezel_${i + 1}`, pipBezelGeo, matBrass);
    bezel.position.set(px, L.bandUpperY, pz);
    bezel.rotation.set(Math.PI * 0.5, 0, -ang);
    animGroup.add(bezel);

    const pip = makeMesh(`buoy_pip_glow_${i + 1}`, pipCoreGeo, matBeaconGlow, false);
    pip.position.set(Math.sin(ang) * (L.rBand + 0.013 * S), L.bandUpperY, Math.cos(ang) * (L.rBand + 0.013 * S));
    animGroup.add(pip);
  }
  rivetGeo.dispose();
  pipBezelGeo.dispose();
  pipCoreGeo.dispose();

  // 6. Recessed Brass Air-Inflation Valve Plug (Upper Left-Front Shoulder for Top-Down & Front-3/4 Detail)
  const valveAng = -Math.PI * 0.24;
  const valveX = Math.sin(valveAng) * (L.rCrownCap * 0.72);
  const valveZ = Math.cos(valveAng) * (L.rCrownCap * 0.72);
  const valveCollarGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.020 * S, 0.012 * S],
    [0.014 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 14);
  const valveMesh = markNamedPart(makeMesh('buoy_air_valve', valveCollarGeo, matBrass));
  valveMesh.position.set(valveX, L.crownTopY - 0.008 * S, valveZ);
  animGroup.add(valveMesh);
  valveCollarGeo.dispose();

  const valveSlotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.008 * S, 0.006 * S, 0.002 * S, 1, 2.8));
  const valveSlot = makeMesh('buoy_air_valve_slot', valveSlotGeo, matIron);
  valveSlot.position.set(valveX, L.crownTopY + 0.011 * S, valveZ);
  valveSlot.rotation.y = 0.45;
  animGroup.add(valveSlot);
  valveSlotGeo.dispose();

  // 7. Forged Mooring Lug, Brass Grommet & Marine D-Shackle (Asymmetric Upper-Right-Rear Anchor)
  const lugX = Math.sin(L.lugAngle) * L.lugRadial;
  const lugZ = -Math.cos(L.lugAngle) * L.lugRadial;

  const lugBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.036 * S, -0.028 * S],
      [0.036 * S, -0.028 * S],
      [0.028 * S, 0.038 * S],
      [0, 0.052 * S],
      [-0.028 * S, 0.038 * S]
    ],
    0.034 * S,
    0.006 * S,
    { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const lugMesh = markNamedPart(makeMesh('buoy_mooring_lug', lugBaseGeo, matRubber));
  lugMesh.position.set(lugX, L.lugY + 0.022 * S, lugZ);
  lugMesh.rotation.y = -L.lugAngle;
  animGroup.add(lugMesh);
  lugBaseGeo.dispose();

  const grommetGeo = new THREE.TorusGeometry(0.018 * S, 0.0075 * S, 8, 16);
  const grommet = markNamedPart(makeMesh('buoy_lug_grommet', grommetGeo, matBrass));
  grommet.position.set(lugX + Math.sin(L.lugAngle) * 0.012 * S, L.lugY + 0.044 * S, lugZ - Math.cos(L.lugAngle) * 0.012 * S);
  grommet.rotation.y = -L.lugAngle;
  animGroup.add(grommet);
  grommetGeo.dispose();

  const shackleOriginX = lugX + Math.sin(L.lugAngle) * 0.024 * S;
  const shackleOriginY = L.lugY + 0.044 * S;
  const shackleOriginZ = lugZ - Math.cos(L.lugAngle) * 0.024 * S;

  const shackleBowPts = [
    [-0.022 * S, 0, 0],
    [-0.026 * S, 0.028 * S, 0.018 * S],
    [0, 0.046 * S, 0.036 * S],
    [0.026 * S, 0.028 * S, 0.018 * S],
    [0.022 * S, 0, 0]
  ];
  const shackleBowGeo = makeTaperedTube(shackleBowPts, 0.0095 * S, 14, 8, { capEnds: true });
  const shackleBow = markNamedPart(makeMesh('buoy_d_shackle_bow', shackleBowGeo, matIron));
  shackleBow.position.set(shackleOriginX, shackleOriginY, shackleOriginZ);
  shackleBow.rotation.set(0.35, Math.PI - L.lugAngle, 0);
  animGroup.add(shackleBow);
  shackleBowGeo.dispose();

  const shacklePinGeo = new THREE.CylinderGeometry(0.0085 * S, 0.0085 * S, 0.064 * S, 10);
  const shacklePin = makeMesh('buoy_d_shackle_pin', shacklePinGeo, matBrass);
  shacklePin.position.set(shackleOriginX, shackleOriginY, shackleOriginZ);
  shacklePin.rotation.set(0, -L.lugAngle, Math.PI * 0.5);
  animGroup.add(shacklePin);
  shacklePinGeo.dispose();

  // 8. Top Crown Assembly: Optional Solar Marine Marker Beacon OR Chunky Brass Deck Finial
  let topSocketY = L.crownTopY + 0.024 * S;
  if (L.hasSolarBeacon) {
    const pedGeo = makeLatheProfile([
      [0, 0],
      [L.rBeaconBase * 1.12, 0],
      [L.rBeaconBase * 1.02, 0.028 * S],
      [L.rBeaconBase * 0.88, 0.044 * S],
      [0, 0.044 * S]
    ], 18);
    const pedMesh = markNamedPart(makeMesh('beacon_pedestal', pedGeo, matBrass));
    pedMesh.position.set(0, L.crownTopY - 0.010 * S, 0);
    animGroup.add(pedMesh);
    pedGeo.dispose();

    const glassBotY = L.crownTopY + 0.030 * S;
    const glassH = L.beaconH * 0.58;
    const glassGeo = makeLatheProfile([
      [0, 0],
      [L.rBeaconBase * 0.78, 0],
      [L.rBeaconBase * 0.82, glassH * 0.25],
      [L.rBeaconBase * 0.82, glassH * 0.75],
      [L.rBeaconBase * 0.76, glassH],
      [0, glassH]
    ], 20);
    const glassMesh = markNamedPart(makeMesh('beacon_fresnel_glass', glassGeo, matGlass, false));
    glassMesh.position.set(0, glassBotY, 0);
    animGroup.add(glassMesh);
    glassGeo.dispose();

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBeaconBase * 0.42, 1)));
    const coreMesh = markNamedPart(makeMesh('beacon_core', coreGeo, matBeaconGlow, false));
    coreMesh.position.set(0, glassBotY + glassH * 0.50, 0);
    coreMesh.scale.set(0.88, 1.25, 0.88);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    const capBotY = glassBotY + glassH - 0.008 * S;
    const capGeo = makeLatheProfile([
      [0, 0],
      [L.rBeaconBase * 1.06, 0],
      [L.rBeaconBase * 1.08, 0.016 * S],
      [L.rBeaconBase * 0.96, 0.034 * S],
      [L.rBeaconBase * 0.82, 0.040 * S],
      [0, 0.040 * S]
    ], 20);
    const capMesh = markNamedPart(makeMesh('beacon_roof_cap', capGeo, matIron));
    capMesh.position.set(0, capBotY, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    const solarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBeaconBase * 1.15, 0.012 * S, L.rBeaconBase * 1.15, 0.004 * S, 1, 2.8));
    const solarMesh = makeMesh('beacon_solar_cell', solarGeo, matSolar);
    solarMesh.position.set(0, capBotY + 0.040 * S, 0);
    animGroup.add(solarMesh);
    solarGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const ang = (Math.PI * 0.25) + (i * Math.PI) / 2;
      const gx = Math.sin(ang) * (L.rBeaconBase * 0.94);
      const gz = Math.cos(ang) * (L.rBeaconBase * 0.94);
      makeStrutBetween(
        `beacon_guard_${i + 1}`,
        [gx, glassBotY - 0.006 * S, gz],
        [gx, capBotY + 0.012 * S, gz],
        0.0065 * S,
        matIron,
        { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
      );
    }
    topSocketY = capBotY + 0.046 * S;
  } else {
    const finialGeo = makeLatheProfile([
      [0, 0],
      [L.rCrownCap * 0.54, 0],
      [L.rCrownCap * 0.48, 0.020 * S],
      [L.rCrownCap * 0.34, 0.034 * S],
      [0, 0.038 * S]
    ], 18);
    const finialMesh = markNamedPart(makeMesh('buoy_brass_finial', finialGeo, matBrass));
    finialMesh.position.set(0, L.crownTopY - 0.008 * S, 0);
    animGroup.add(finialMesh);
    finialGeo.dispose();
    topSocketY = L.crownTopY + 0.030 * S;
  }

  // 9. Optional Braided Mooring Rope Drape & Coiled Base Line (Asymmetric Back-Right Flank)
  if (L.hasMooringRope) {
    const coilR = L.rBaseFoot + L.rRope * 1.25;
    const coilPts = [];
    const coilSamples = 26;
    for (let i = 0; i <= coilSamples; i++) {
      const t = i / coilSamples;
      const theta = L.lugAngle + t * Math.PI * 1.92;
      const rad = coilR + t * L.rRope * 0.55;
      const yLift = L.rRope + Math.sin(t * Math.PI * 2) * 0.002 * S;
      coilPts.push([Math.sin(theta) * rad, Math.max(L.rRope, yLift), -Math.cos(theta) * rad]);
    }
    const coilGeo = makeTaperedTube(coilPts, L.rRope, 28, 8, { capEnds: true });
    const coilMesh = markNamedPart(makeMesh('buoy_rope_base_coil', coilGeo, matRope));
    animGroup.add(coilMesh);
    coilGeo.dispose();

    const drapePts = [
      [shackleOriginX + Math.sin(L.lugAngle) * 0.015 * S, shackleOriginY + 0.025 * S, shackleOriginZ - Math.cos(L.lugAngle) * 0.015 * S],
      [Math.sin(L.lugAngle + 0.14) * (L.rBand + 0.042 * S), L.bandUpperY, -Math.cos(L.lugAngle + 0.14) * (L.rBand + 0.042 * S)],
      [Math.sin(L.lugAngle + 0.24) * (L.rBody + 0.048 * S), L.bodyBotY + L.totalBodyH * 0.48, -Math.cos(L.lugAngle + 0.24) * (L.rBody + 0.048 * S)],
      [Math.sin(L.lugAngle + 0.12) * (L.rBand + 0.036 * S), L.bandLowerY, -Math.cos(L.lugAngle + 0.12) * (L.rBand + 0.036 * S)],
      [Math.sin(L.lugAngle) * coilR, L.rRope * 1.15, -Math.cos(L.lugAngle) * coilR]
    ];
    const drapeGeo = makeTaperedTube(drapePts, L.rRope * 0.92, 20, 8, { capEnds: true });
    const drapeMesh = markNamedPart(makeMesh('buoy_rope_drape', drapeGeo, matRope));
    animGroup.add(drapeMesh);
    drapeGeo.dispose();

    const whipGeo = makeLatheProfile([
      [0, -0.022 * S],
      [L.rRope * 1.24, -0.022 * S],
      [L.rRope * 1.28, 0],
      [L.rRope * 1.24, 0.022 * S],
      [0, 0.022 * S]
    ], 12);
    const whipMesh = makeMesh('buoy_rope_whipping', whipGeo, matBrass);
    whipMesh.position.set(
      Math.sin(L.lugAngle + 0.14) * (L.rBand + 0.042 * S),
      L.bandUpperY - 0.012 * S,
      -Math.cos(L.lugAngle + 0.14) * (L.rBand + 0.042 * S)
    );
    whipMesh.rotation.set(0.18 + (rand() - 0.5) * 0.04, 0, -0.14);
    animGroup.add(whipMesh);
    whipGeo.dispose();
  }

  // 10. Front (+Z) & Rear (-Z) Maritime Stencil Decals (Centered Cleanly Between Ribs)
  const matFrontDecal = makeCanvasDecal('mat_buoy_front_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(10, 12, w - 20, h - 24);
    ctx2d.strokeStyle = '#26303D';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 16, w - 28, h - 32);
    drawCivilizationMotif(ctx2d, 76, h, 'maritime_anchor', {
      primaryColor: '#26303D',
      accentColor: '#C93B4B',
      transparentBg: true
    });
    ctx2d.fillStyle = '#26303D';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PORT-04', 84, h * 0.42, w - 108);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('HARBOR FENDER', 84, h * 0.72, w - 108);
  }, { width: 256, height: 128, roughness: 0.44, metalness: 0.04 });

  mountSurfaceDecal('buoy_front_stencil', bodyMesh, matFrontDecal, [0.165 * S, 0.088 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matRearDecal = makeCanvasDecal('mat_buoy_rear_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#26303D';
    ctx2d.fillRect(12, 16, w - 24, h - 32);
    ctx2d.strokeStyle = '#E5A924';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(16, 20, w - 32, h - 40);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MAX 2.5 PSI', w * 0.5, h * 0.42, w - 48);
    ctx2d.fillStyle = '#E5A924';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('MARINE GRADE', w * 0.5, h * 0.72, w - 48);
  }, { width: 256, height: 128, roughness: 0.48, metalness: 0.04 });

  mountSurfaceDecal('buoy_rear_stencil', bodyMesh, matRearDecal, [0.155 * S, 0.082 * S], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 11. Standard Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('mooring_point', animGroup, [shackleOriginX, shackleOriginY + 0.032 * S, shackleOriginZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_buoy_body',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}