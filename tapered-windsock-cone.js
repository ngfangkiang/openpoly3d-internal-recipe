// Asset: tapered_windsock_cone | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Airfield tapered windsock cone on galvanized swivel mast with FAA obstruction beacon & wind-droop state
export const meta = {
  id: 'tapered_windsock_cone',
  name: 'Tapered Windsock Cone',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'wind_indicator', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['windsock', 'airfield', 'aviation', 'helipad', 'signage', 'weather', 'beacon'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Masthead apex mount for additional weather sensors or status beacons',
    slot_1: 'Windsock exhaust tail anchor for wind-stream VFX trails'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aviation_orange',
      options: ['aviation_orange', 'maritime_red', 'helipad_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mastHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.4,
      min: 2.6,
      max: 4.2,
      step: 0.2
    },
    hasObstructionLight: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    windStrength: {
      type: 'number',
      group: 'state',
      default: 0.75,
      min: 0.15,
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
      min: 0.85,
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Aviation Orange Standard',
      values: { colorway: 'aviation_orange', accentColor: '', mastHeight: 3.4, hasObstructionLight: true, windStrength: 0.75, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Breeze Mast',
      values: { colorway: 'maritime_red', accentColor: '', mastHeight: 2.6, hasObstructionLight: false, windStrength: 0.25, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Gale Airfield Mast',
      values: { colorway: 'aviation_orange', accentColor: '', mastHeight: 4.2, hasObstructionLight: true, windStrength: 1.0, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Helipad Beacon',
      values: { colorway: 'helipad_amber', accentColor: '#FF3B3B', mastHeight: 3.6, hasObstructionLight: true, windStrength: 0.85, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Daytime Maritime Unlit',
      values: { colorway: 'maritime_red', accentColor: '#FF9E2C', mastHeight: 3.2, hasObstructionLight: false, windStrength: 0.50, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'airfield_runway_edge_light',
    'helipad_approach_sign',
    'weather_anemometer_post',
    'tarmac_safety_cone_cluster'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aviation_orange', 'maritime_red', 'helipad_amber'], 'aviation_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mastHeight = clamp(options.mastHeight, 2.6, 4.2, 3.4);
  const hasObstructionLight = options.hasObstructionLight !== undefined ? Boolean(options.hasObstructionLight) : true;
  const windStrength = clamp(options.windStrength, 0.15, 1.0, 0.75);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.2, 1.0);

  setAppliedOptions({
    colorway, accentColor, mastHeight, hasObstructionLight, windStrength, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    aviation_orange: { sockA: '#E85A1B', sockB: '#F4F6F8', steel: '#B8C4D0', iron: '#3A414A', brass: '#D4A24C', plinth: '#7A828E', beacon: '#FF3B3B', flood: '#FFE8B8' },
    maritime_red:    { sockA: '#C93B4B', sockB: '#FFF6E5', steel: '#A8B6C4', iron: '#2F3B4A', brass: '#D9A74A', plinth: '#6D7682', beacon: '#FF9E2C', flood: '#FFF0C8' },
    helipad_amber:   { sockA: '#E69B24', sockB: '#EEF2F6', steel: '#C2CCD6', iron: '#343A42', brass: '#C8A048', plinth: '#525964', beacon: '#00E5FF', flood: '#D8F6FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.aviation_orange;
  const beaconHex = resolveHex(accentColor, pal.beacon);
  const S = scaleVal;

  const L = strictLayout({
    S,
    smoothness: roleProfile.smoothness || 2.45,
    plinthW: 0.76 * S,
    plinthH: 0.16 * S,
    plinthTopW: 0.60 * S,
    plinthTopH: 0.08 * S,
    baseY: 0.24 * S,
    rFlange: 0.22 * S,
    mastH: mastHeight * S,
    rMastBot: 0.072 * S,
    rMastMid: 0.056 * S,
    rMastTop: 0.044 * S,
    mastTopY: (0.24 + mastHeight) * S,
    swivelH: 0.18 * S,
    throatZ: 0.26 * S,
    rThroat: 0.23 * S,
    rTail: 0.095 * S,
    coneLen: 1.48 * S,
    coneWall: 0.015 * S,
    finialH: 0.42 * S,
    rBeacon: 0.058 * S,
    boxY: (0.24 + Math.min(1.18, mastHeight * 0.36)) * S,
    hasObstructionLight,
    windStrength
  });

  const matPlinth = makeMat('mat_ws_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_ws_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, microKind: 'panel_lines'
  });
  const matIron = makeMat('mat_ws_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84
  });
  const matBrass = makeMat('mat_ws_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSockA = makeMat('mat_ws_sock_primary', 'cloth_accent', {
    color: pal.sockA, roughness: 0.76, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matSockB = makeMat('mat_ws_sock_stripe', 'cloth_accent', {
    color: pal.sockB, roughness: 0.78, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_ws_glass', 'glass_clear', {
    color: '#D8ECFA', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matBeacon = makeMat('mat_ws_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.12, metalness: 0.08,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.28,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matFlood = makeMat('mat_ws_flood', 'emissive_core', {
    color: pal.flood, roughness: 0.14, metalness: 0.06,
    emissive: pal.flood, emissiveIntensity: nightMode ? 1.45 : 0.15,
    dayEmissive: pal.flood, dayEmissiveIntensity: 0.15,
    nightEmissive: pal.flood, nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aviation_orange;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_ws_plinth) matByName.mat_ws_plinth.color.set(p.plinth);
    if (matByName.mat_ws_steel) matByName.mat_ws_steel.color.set(p.steel);
    if (matByName.mat_ws_iron) matByName.mat_ws_iron.color.set(p.iron);
    if (matByName.mat_ws_brass) matByName.mat_ws_brass.color.set(p.brass);
    if (matByName.mat_ws_sock_primary) matByName.mat_ws_sock_primary.color.set(p.sockA);
    if (matByName.mat_ws_sock_stripe) matByName.mat_ws_sock_stripe.color.set(p.sockB);
    if (matByName.mat_ws_beacon) {
      matByName.mat_ws_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_ws_beacon, bHex, 0.28);
      setNightEmissive(matByName.mat_ws_beacon, bHex, 1.65);
    }
    if (matByName.mat_ws_flood) {
      matByName.mat_ws_flood.color.set(p.flood);
      setDayEmissive(matByName.mat_ws_flood, p.flood, 0.15);
      setNightEmissive(matByName.mat_ws_flood, p.flood, 1.45);
    }
  });

  // 1. Concrete Foundation Plinth & Steel Anchor Flange
  const plinthBotGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.028 * S, 2, L.smoothness);
  const plinthBot = markNamedPart(makeMesh('ws_plinth_base', plinthBotGeo, matPlinth));
  plinthBot.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthBot);
  plinthBotGeo.dispose();

  const plinthTopGeo = makeRoundedBox(L.plinthTopW, L.plinthTopH, L.plinthTopW, 0.020 * S, 2, L.smoothness, 0.92);
  const plinthTop = markNamedPart(makeMesh('ws_plinth_cap', plinthTopGeo, matPlinth));
  plinthTop.position.set(0, L.plinthH + L.plinthTopH * 0.5 - 0.008 * S, 0);
  animGroup.add(plinthTop);
  plinthTopGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0, 0], [L.rFlange, 0], [L.rFlange, 0.032 * S],
    [L.rFlange * 0.86, 0.044 * S], [L.rMastBot * 1.32, 0.044 * S],
    [L.rMastBot * 1.15, 0.12 * S], [0, 0.12 * S]
  ], lodSeg(18, 12));
  const flangeMesh = markNamedPart(makeMesh('ws_base_flange', flangeGeo, matIron));
  flangeMesh.position.set(0, L.baseY - 0.012 * S, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.028 * S],
    [0.016 * S, 0.036 * S], [0.016 * S, 0.048 * S], [0, 0.048 * S]
  ], 6);
  for (let b = 0; b < 4; b++) {
    const ang = (b * Math.PI * 0.5) + Math.PI * 0.25;
    const bolt = makeMesh(`ws_anchor_bolt_${b + 1}`, boltGeo, matBrass);
    bolt.position.set(Math.cos(ang) * (L.rFlange * 0.78), L.baseY + 0.018 * S, Math.sin(ang) * (L.rFlange * 0.78));
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0], [0.115 * S, 0], [0.115 * S, 0.024 * S], [0.022 * S, 0.18 * S], [0, 0.18 * S]
  ], 0.022 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }));
  for (let g = 0; g < 4; g++) {
    const gusset = makeMesh(`ws_base_gusset_${g + 1}`, gussetGeo, matIron);
    const ang = g * Math.PI * 0.5;
    gusset.rotation.y = ang;
    gusset.position.set(Math.cos(ang) * (L.rMastBot * 0.82), L.baseY + 0.026 * S, -Math.sin(ang) * (L.rMastBot * 0.82));
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  // 2. Two-Stage Tapered Galvanized Mast & Maintenance Hinge Coupling
  const mastLowerH = L.mastH * 0.54;
  const mastUpperH = L.mastH * 0.46;
  const mastLowerGeo = makeLatheProfile([
    [0, 0], [L.rMastBot, 0], [L.rMastBot, 0.22 * S],
    [L.rMastMid * 1.06, mastLowerH], [0, mastLowerH]
  ], lodSeg(16, 10));
  const mastLower = markNamedPart(makeMesh('ws_mast_lower', mastLowerGeo, matSteel));
  mastLower.position.set(0, L.baseY + 0.01 * S, 0);
  animGroup.add(mastLower);
  mastLowerGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [L.rMastMid * 1.48, 0], [L.rMastMid * 1.48, 0.036 * S],
    [L.rMastMid * 1.30, 0.052 * S], [L.rMastMid * 1.48, 0.068 * S],
    [L.rMastMid * 1.48, 0.104 * S], [0, 0.104 * S]
  ], lodSeg(16, 10));
  const midCollar = markNamedPart(makeMesh('ws_mast_coupling', collarGeo, matIron));
  midCollar.position.set(0, L.baseY + mastLowerH - 0.04 * S, 0);
  animGroup.add(midCollar);
  collarGeo.dispose();

  const mastUpperGeo = makeLatheProfile([
    [0, 0], [L.rMastMid, 0], [L.rMastTop, mastUpperH], [0, mastUpperH]
  ], lodSeg(16, 10));
  const mastUpper = markNamedPart(makeMesh('ws_mast_upper', mastUpperGeo, matSteel));
  mastUpper.position.set(0, L.baseY + mastLowerH - 0.01 * S, 0);
  animGroup.add(mastUpper);
  mastUpperGeo.dispose();

  // High-visibility safety stripe band near upper mast
  const stripeBandY = L.baseY + L.mastH * 0.72;
  const rBand = L.rMastMid + (L.rMastTop - L.rMastMid) * 0.40 + 0.006 * S;
  const stripeBandGeo = makeLatheProfile([
    [0, 0], [rBand, 0], [rBand * 0.97, 0.24 * S], [0, 0.24 * S]
  ], lodSeg(16, 10));
  const stripeBand = makeMesh('ws_mast_hi_vis_band', stripeBandGeo, matSockA);
  stripeBand.position.set(0, stripeBandY, 0);
  animGroup.add(stripeBand);
  stripeBandGeo.dispose();

  // Tilt-down maintenance knuckle near lower mast
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rMastBot * 2.55, 0.11 * S, 0.095 * S, 0.014 * S, 2, 2.5));
  const knuckle = markNamedPart(makeMesh('ws_tilt_knuckle', knuckleGeo, matIron));
  knuckle.position.set(0, L.baseY + 0.36 * S, 0);
  animGroup.add(knuckle);
  knuckleGeo.dispose();

  const pinGeo = makeLatheProfile([[0, -0.11 * S], [0.022 * S, -0.11 * S], [0.022 * S, 0.11 * S], [0, 0.11 * S]], 10);
  pinGeo.rotateZ(Math.PI * 0.5);
  const hingePin = makeMesh('ws_tilt_pin', pinGeo, matBrass);
  hingePin.position.set(0, L.baseY + 0.36 * S, 0);
  animGroup.add(hingePin);
  pinGeo.dispose();

  // 3. Asymmetric Weatherproof Junction Box, Conduit & 512px Aviation Placard
  const boxW = 0.24 * S;
  const boxH = 0.30 * S;
  const boxD = 0.16 * S;
  const boxX = -(L.rMastBot + boxW * 0.5 + 0.026 * S);
  const jboxGeo = bakeConvexEdgeHighlight(makeRecessedPanel(boxW, boxH, boxD, 0.026 * S, 0.018 * S, 0.010 * S, { upAxis: '+z' }));
  const jbox = markNamedPart(makeMesh('ws_junction_box', jboxGeo, matIron));
  jbox.position.set(boxX, L.boxY, 0);
  animGroup.add(jbox);
  jboxGeo.dispose();

  const clampStrapGeo = makeRoundedBox(0.16 * S, 0.032 * S, 0.12 * S, 0.008 * S, 1, 2.5);
  for (const dy of [-0.08 * S, 0.08 * S]) {
    const strap = makeMesh(`ws_box_clamp_${dy > 0 ? 'top' : 'bot'}`, clampStrapGeo, matSteel);
    strap.position.set(boxX * 0.48, L.boxY + dy, 0);
    animGroup.add(strap);
  }
  clampStrapGeo.dispose();

  const boxLed = makeMesh('ws_box_status_led', new THREE.SphereGeometry(0.018 * S, 8, 6), matBeacon, false);
  boxLed.position.set(boxX + 0.055 * S, L.boxY + 0.095 * S, boxD * 0.5 + 0.006 * S);
  animGroup.add(boxLed);

  const matPlacard = makeCanvasDecal('mat_ws_placard', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E85A1B';
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#E85A1B';
    ctx2d.fillRect(26, 26, w - 52, 56);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WIND CONE', w * 0.5, 55, w - 72);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('15 KT FULL', w * 0.5, h * 0.54, w - 72);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('FAA L-807', w * 0.5, h * 0.78, w - 72);
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.10 });
  mountSurfaceDecal('ws_placard_decal', jbox, matPlacard, [boxW * 0.72, boxH * 0.68], {
    face: '+z', offsetUV: [0, -0.015 * S], surfaceOffset: 0.0045 * S, insideRecess: true, recessDepth: 0.018 * S, parent: animGroup
  });

  const conduitPts = [
    [boxX, L.boxY + boxH * 0.46, -0.02 * S],
    [boxX * 0.62, L.boxY + boxH * 0.72, -0.02 * S],
    [-(L.rMastMid + 0.024 * S), L.baseY + mastLowerH * 0.95, -0.015 * S],
    [-(L.rMastTop + 0.020 * S), L.mastTopY - 0.14 * S, -0.01 * S],
    [-L.rMastTop * 0.5, L.mastTopY - 0.06 * S, 0]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, 0.014 * S, 16, 8);
  animGroup.add(makeMesh('ws_power_conduit', conduitGeo, matIron));
  conduitGeo.dispose();

  // 4. Masthead Swivel Yoke & 5-Band Tapered Windsock Cone (Zeroed vane_pivot)
  const vanePivot = markNamedPart(mountPivotAtLocal('vane_pivot', animGroup, [0, L.mastTopY, 0], {
    role: 'wind_vane',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { swayAmpDeg: 14, swayHz: 0.22 }
  }));

  const swivelGeo = makeLatheProfile([
    [0, -0.09 * S], [L.rMastTop * 1.55, -0.09 * S], [L.rMastTop * 1.65, -0.05 * S],
    [L.rMastTop * 1.45, 0.05 * S], [L.rMastTop * 1.60, 0.08 * S],
    [L.rMastTop * 1.35, 0.11 * S], [0, 0.11 * S]
  ], lodSeg(16, 10));
  vanePivot.add(markNamedPart(makeMesh('ws_swivel_housing', swivelGeo, matIron)));
  swivelGeo.dispose();

  // Rear counterweight weathervane fin (-Z) for 360-degree silhouette balance
  const tailBoom = makeStrutBetween('ws_vane_tail_boom', [0, 0, -0.04 * S], [0, 0.01 * S, -0.44 * S], 0.016 * S, matSteel, { embed: 0.02 * S, parent: vanePivot });
  const tailFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, -0.04 * S], [0.22 * S, -0.10 * S], [0.26 * S, 0.14 * S], [0.06 * S, 0.11 * S]
  ], 0.016 * S, 0.004 * S, { axis: 'x', bevelSegments: 1 }));
  const tailFin = markNamedPart(makeMesh('ws_vane_tail_fin', tailFinGeo, matSockA));
  tailFin.rotation.y = Math.PI;
  tailFin.position.set(0, 0.01 * S, -0.22 * S);
  vanePivot.add(tailFin);
  tailFinGeo.dispose();

  // Stainless throat hoop & Y-yoke support struts (+Z)
  const hoopGeo = new THREE.TorusGeometry(L.rThroat, 0.016 * S, 10, lodSeg(24, 16));
  const hoopMesh = markNamedPart(makeMesh('ws_throat_hoop', hoopGeo, matSteel));
  hoopMesh.position.set(0, 0, L.throatZ);
  vanePivot.add(hoopMesh);
  hoopGeo.dispose();

  makeStrutBetween('ws_yoke_arm_top', [0, 0.055 * S, 0.02 * S], [0, L.rThroat, L.throatZ], 0.015 * S, matSteel, { embed: 0.018 * S, parent: vanePivot });
  makeStrutBetween('ws_yoke_arm_bot', [0, -0.055 * S, 0.02 * S], [0, -L.rThroat, L.throatZ], 0.015 * S, matSteel, { embed: 0.018 * S, parent: vanePivot });
  makeStrutBetween('ws_yoke_arm_l', [0.03 * S, 0, 0.02 * S], [L.rThroat, 0, L.throatZ], 0.013 * S, matSteel, { embed: 0.016 * S, parent: vanePivot });
  makeStrutBetween('ws_yoke_arm_r', [-0.03 * S, 0, 0.02 * S], [-L.rThroat, 0, L.throatZ], 0.013 * S, matSteel, { embed: 0.016 * S, parent: vanePivot });

  // 8 Brass throat grommet rings clamping cone mouth to steel hoop
  const gromGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 10);
  for (let gi = 0; gi < 8; gi++) {
    const a = (gi / 8) * Math.PI * 2;
    const grom = makeMesh(`ws_throat_grommet_${gi + 1}`, gromGeo, matBrass);
    grom.position.set(Math.cos(a) * (L.rThroat + 0.004 * S), Math.sin(a) * (L.rThroat + 0.004 * S), L.throatZ + 0.014 * S);
    grom.rotation.y = Math.PI * 0.5;
    grom.rotation.x = a;
    vanePivot.add(grom);
  }
  gromGeo.dispose();

  // 5-Band Double-Walled Hollow Tapered Windsock Cone (watertight open throat & tail vent)
  const bandCount = 5;
  const bandLen = L.coneLen / bandCount;
  const overlap = 0.014 * S;
  const droopMax = (1.0 - L.windStrength) * 0.78;
  const coneSegs = lodSeg(24, 16);
  let curY = 0;
  let curZ = L.throatZ + 0.006 * S;

  for (let i = 0; i < bandCount; i++) {
    const t0 = i / bandCount;
    const t1 = (i + 1) / bandCount;
    const r0 = L.rThroat + (L.rTail - L.rThroat) * t0;
    const r1 = L.rThroat + (L.rTail - L.rThroat) * t1;
    const rMid = (r0 + r1) * 0.5 + 0.007 * S * (0.4 + 0.6 * L.windStrength);
    const wT = L.coneWall;
    const segL = bandLen + overlap;
    const bandGeo = makeLatheProfile([
      [Math.max(0.02 * S, r0 - wT), 0],
      [r0, 0],
      [rMid, segL * 0.5],
      [r1, segL],
      [Math.max(0.02 * S, r1 - wT), segL],
      [Math.max(0.02 * S, rMid - wT), segL * 0.5],
      [Math.max(0.02 * S, r0 - wT), 0]
    ], coneSegs);

    const bandMat = i % 2 === 0 ? matSockA : matSockB;
    const bandMesh = markNamedPart(makeMesh(`ws_cone_band_${i + 1}`, bandGeo, bandMat));
    const pitch = droopMax * (0.30 + 0.70 * ((i + 0.5) / bandCount));
    bandMesh.position.set(0, curY, curZ);
    bandMesh.rotation.x = Math.PI * 0.5 + pitch;
    vanePivot.add(bandMesh);
    bandGeo.dispose();

    // Stitched seam reinforcement ring at band transition
    if (i > 0) {
      const seamGeo = new THREE.TorusGeometry(r0 + 0.004 * S, 0.008 * S, 6, coneSegs);
      const seamMesh = makeMesh(`ws_cone_seam_${i}`, seamGeo, matSockB);
      seamMesh.position.set(0, curY, curZ);
      seamMesh.rotation.x = pitch;
      vanePivot.add(seamMesh);
      seamGeo.dispose();
    }

    const step = bandLen - overlap * 0.35;
    curY -= step * Math.sin(pitch);
    curZ += step * Math.cos(pitch);
  }

  // Tail hem reinforcement ring at open exhaust mouth
  const tailPitch = droopMax;
  const tailHemGeo = new THREE.TorusGeometry(L.rTail + 0.002 * S, 0.010 * S, 6, coneSegs);
  const tailHem = makeMesh('ws_cone_tail_hem', tailHemGeo, matSockA);
  tailHem.position.set(0, curY, curZ);
  tailHem.rotation.x = tailPitch;
  vanePivot.add(tailHem);
  tailHemGeo.dispose();

  // 5. Optional FAA Obstruction Beacon & Twin Cone-Illumination Floodlights
  let topApexY = L.mastTopY + 0.14 * S;
  if (L.hasObstructionLight) {
    const spindleGeo = makeLatheProfile([
      [0, 0], [L.rMastTop * 0.65, 0], [L.rMastTop * 0.52, L.finialH], [0, L.finialH]
    ], 12);
    const spindle = markNamedPart(makeMesh('ws_beacon_spindle', spindleGeo, matSteel));
    spindle.position.set(0, L.mastTopY + 0.08 * S, 0);
    animGroup.add(spindle);
    spindleGeo.dispose();

    const crossY = L.mastTopY + 0.38 * S;
    const crossBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.036 * S, 0.044 * S, 0.008 * S, 1, 2.5));
    const crossBar = markNamedPart(makeMesh('ws_flood_crossbar', crossBarGeo, matIron));
    crossBar.position.set(0, crossY, 0);
    animGroup.add(crossBar);
    crossBarGeo.dispose();

    const hoodGeo = makeLatheProfile([
      [0, 0], [0.042 * S, 0], [0.068 * S, 0.085 * S],
      [0.056 * S, 0.085 * S], [0.036 * S, 0.025 * S], [0, 0.025 * S]
    ], 12);
    const lensGeo = new THREE.SphereGeometry(0.044 * S, 10, 8);
    for (const sgn of [-1, 1]) {
      const fx = sgn * 0.21 * S;
      const hood = makeMesh(`ws_flood_hood_${sgn > 0 ? 'l' : 'r'}`, hoodGeo, matIron);
      hood.position.set(fx, crossY - 0.015 * S, 0.02 * S);
      hood.rotation.x = Math.PI * 0.72;
      hood.rotation.z = sgn * 0.22;
      animGroup.add(hood);

      const lens = makeMesh(`ws_flood_lens_${sgn > 0 ? 'l' : 'r'}`, lensGeo, matFlood, false);
      lens.position.set(fx, crossY - 0.055 * S, 0.045 * S);
      animGroup.add(lens);
    }
    hoodGeo.dispose();
    lensGeo.dispose();

    const beaconBaseY = L.mastTopY + 0.08 * S + L.finialH;
    const beaconSeatGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 1.25, 0], [L.rBeacon * 1.15, 0.04 * S],
      [L.rBeacon * 0.92, 0.055 * S], [0, 0.055 * S]
    ], 12);
    const beaconSeat = markNamedPart(makeMesh('ws_beacon_seat', beaconSeatGeo, matIron));
    beaconSeat.position.set(0, beaconBaseY - 0.01 * S, 0);
    animGroup.add(beaconSeat);
    beaconSeatGeo.dispose();

    const beaconCore = makeMesh('ws_beacon_core', new THREE.SphereGeometry(L.rBeacon * 0.68, 12, 10), matBeacon, false);
    beaconCore.position.set(0, beaconBaseY + 0.075 * S, 0);
    animGroup.add(beaconCore);

    const beaconDomeGeo = makeLatheProfile([
      [L.rBeacon * 0.96, 0], [L.rBeacon * 1.05, 0.035 * S],
      [L.rBeacon * 0.95, 0.095 * S], [L.rBeacon * 0.52, 0.135 * S], [0, 0.145 * S]
    ], 14);
    const beaconDome = markNamedPart(makeMesh('ws_beacon_dome', beaconDomeGeo, matGlass, false));
    beaconDome.position.set(0, beaconBaseY + 0.03 * S, 0);
    animGroup.add(beaconDome);
    beaconDomeGeo.dispose();

    const guardRingGeo = new THREE.TorusGeometry(L.rBeacon * 1.22, 0.006 * S, 6, 16);
    guardRingGeo.rotateX(Math.PI * 0.5);
    const guardRing = makeMesh('ws_beacon_guard_ring', guardRingGeo, matBrass);
    guardRing.position.set(0, beaconBaseY + 0.115 * S, 0);
    animGroup.add(guardRing);
    guardRingGeo.dispose();

    topApexY = beaconBaseY + 0.18 * S;
  } else {
    const capGeo = makeLatheProfile([
      [0, 0], [L.rMastTop * 1.35, 0], [L.rMastTop * 1.10, 0.055 * S], [0, 0.08 * S]
    ], 12);
    const capMesh = makeMesh('ws_mast_finial_cap', capGeo, matBrass);
    capMesh.position.set(0, L.mastTopY + 0.085 * S, 0);
    animGroup.add(capMesh);
    capGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, topApexY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', vanePivot, [0, curY, curZ + 0.04 * S], [tailPitch, 0, 0], {
    accepts: ['vfx_trail']
  });

  addAutoCollider([plinthBot, plinthTop, mastLower, mastUpper, jbox], {
    name: 'col_windsock_mast',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(vanePivot, {
    name: 'col_windsock_cone',
    type: 'box',
    parentNode: vanePivot,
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