// Asset: welding_cylinder_rack | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Industrial workshop welding gas cylinder rack with hinged safety retention gate, pressure regulators, and warning beacon.

export const meta = {
  id: 'welding_cylinder_rack',
  name: 'Welding Cylinder Rack',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'hinged_safety_bar', 'industrial_storage', 'customizable_colorway'],
  sceneTags: ['welding', 'cylinder', 'rack', 'industrial', 'workshop', 'crafting', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left cylinder bay floor pad for mounting oxygen or inert gas cylinder',
    slot_2: 'Right cylinder bay floor pad for mounting acetylene or fuel gas cylinder',
    top_stack: 'Top center of rear header rail for mounting warning beacons or tool trays'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_yellow',
      options: ['safety_yellow', 'workshop_red', 'slate_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cylinderCount: {
      type: 'integer',
      group: 'structure',
      default: 2,
      min: 2,
      max: 3,
      step: 1
    },
    hasRegulatorKit: {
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
      label: 'Safety Yellow Twin Rack',
      values: { colorway: 'safety_yellow', accentColor: '', cylinderCount: 2, hasRegulatorKit: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Storage Rack',
      values: { colorway: 'slate_steel', accentColor: '', cylinderCount: 2, hasRegulatorKit: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Triple Foundry Rack',
      values: { colorway: 'workshop_red', accentColor: '', cylinderCount: 3, hasRegulatorKit: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Shift Beacon Rack',
      values: { colorway: 'slate_steel', accentColor: '#FF9E2C', cylinderCount: 2, hasRegulatorKit: true, openAmount: 0.3, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Triple Utility Rack',
      values: { colorway: 'safety_yellow', accentColor: '#00E5FF', cylinderCount: 3, hasRegulatorKit: false, openAmount: 0.8, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'welding_cart_trolley',
    'industrial_arc_welder',
    'workshop_tool_cabinet',
    'hazard_floor_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_yellow', 'workshop_red', 'slate_steel'], 'safety_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cylinderCount = clampInt(options.cylinderCount, 2, 3, 2);
  const hasRegulatorKit = options.hasRegulatorKit !== undefined ? Boolean(options.hasRegulatorKit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cylinderCount, hasRegulatorKit, openAmount, nightMode, scale: scaleVal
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
    safety_yellow: {
      frame: '#E0A626',
      iron: '#343B44',
      oxy: '#2B7A4B',
      fuel: '#B8333C',
      inert: '#2D60A6',
      brass: '#D4A24C',
      latch: '#D93B3B',
      beacon: '#FF9E2C'
    },
    workshop_red: {
      frame: '#C2383E',
      iron: '#2E343D',
      oxy: '#287D5C',
      fuel: '#D67B24',
      inert: '#3568AD',
      brass: '#D9AA52',
      latch: '#E6B42E',
      beacon: '#FF9E2C'
    },
    slate_steel: {
      frame: '#566270',
      iron: '#2B313A',
      oxy: '#2F855A',
      fuel: '#B53844',
      inert: '#316EB8',
      brass: '#CFA049',
      latch: '#E65335',
      beacon: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_yellow;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const rTank = 0.116 * S;
  const bayPitch = 0.305 * S;
  const rackW = cylinderCount * bayPitch + 0.16 * S;
  const rackD = 0.44 * S;
  const footH = 0.032 * S;
  const deckH = 0.048 * S;
  const deckTopY = footH + deckH;
  const rackH = 1.18 * S;
  const topRailY = deckTopY + rackH;
  const postW = 0.046 * S;
  const postX = rackW * 0.5 - postW * 0.5 - 0.012 * S;
  const backZ = -rackD * 0.5 + postW * 0.5 + 0.01 * S;
  const frontZ = rackD * 0.5 - postW * 0.5 - 0.01 * S;
  const tankZ = 0.016 * S;
  const barY = deckTopY + 0.64 * S;
  const frontPostH = 0.72 * S;
  const L = strictLayout({
    S, rTank, bayPitch, rackW, rackD, footH, deckH, deckTopY,
    rackH, topRailY, postW, postX, backZ, frontZ, tankZ, barY, frontPostH
  });

  const smoothEdge = roleProfile.smoothness || 2.55;
  const matFrame = makeMat('mat_rack_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.42, metalness: 0.24, hdrMetalness: 0.42, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matIron = makeMat('mat_rack_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', {
    color: '#262A30', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matOxy = makeMat('mat_tank_oxygen', 'primary_surface', {
    color: pal.oxy, roughness: 0.30, metalness: 0.22, hdrMetalness: 0.38
  });
  const matFuel = makeMat('mat_tank_fuel', 'cloth_accent', {
    color: pal.fuel, roughness: 0.32, metalness: 0.20, hdrMetalness: 0.36
  });
  const matInert = makeMat('mat_tank_inert', 'secondary_trim', {
    color: pal.inert, roughness: 0.30, metalness: 0.22, hdrMetalness: 0.38
  });
  const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLatch = makeMat('mat_rack_latch', 'cloth_accent', {
    color: pal.latch, roughness: 0.38, metalness: 0.14
  });
  const matHoseRed = makeMat('mat_hose_red', 'cloth_accent', {
    color: '#B8343B', roughness: 0.76, metalness: 0.04, microKind: 'rubber'
  });
  const matHoseGreen = makeMat('mat_hose_green', 'secondary_trim', {
    color: '#2B7D4E', roughness: 0.76, metalness: 0.04, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_rack_glass', 'glass_clear', {
    color: '#B8E4FA', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matBeacon = makeMat('mat_rack_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.20,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_yellow;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
    if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
    if (matByName.mat_tank_oxygen) matByName.mat_tank_oxygen.color.set(p.oxy);
    if (matByName.mat_tank_fuel) matByName.mat_tank_fuel.color.set(p.fuel);
    if (matByName.mat_tank_inert) matByName.mat_tank_inert.color.set(p.inert);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
    if (matByName.mat_rack_latch) matByName.mat_rack_latch.color.set(p.latch);
    if (matByName.mat_rack_beacon) {
      matByName.mat_rack_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_rack_beacon, bHex, 0.20);
      setNightEmissive(matByName.mat_rack_beacon, bHex, 1.45);
    }
  });

  // --- Base Deck, Leveling Feet & Front Loading Ramp ---
  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackW, L.deckH, L.rackD, 0.012 * S, 2, smoothEdge));
  const deckMesh = markNamedPart(makeMesh('rack_base_deck', deckGeo, matIron));
  deckMesh.position.set(0, L.footH + L.deckH * 0.5, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const rampProfile = [
    [-0.01 * S, -L.deckH * 0.48],
    [0.082 * S, -L.deckH * 0.48],
    [0.082 * S, -L.deckH * 0.18],
    [-0.01 * S, L.deckH * 0.44]
  ];
  const rampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rampProfile, L.rackW - 0.10 * S, 0.005 * S, {
    axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const rampMesh = markNamedPart(makeMesh('rack_front_ramp', rampGeo, matFrame));
  rampMesh.position.set(0, L.footH + L.deckH * 0.5, L.rackD * 0.5 - 0.004 * S);
  animGroup.add(rampMesh);
  rampGeo.dispose();

  const footPadGeo = makeRoundedBox(0.082 * S, L.footH * 0.65, 0.082 * S, 0.009 * S, 1, 2.8);
  const footFlangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, L.footH * 0.45, 0.096 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.rackW * 0.5 - 0.068 * S);
      const fz = sz * (L.rackD * 0.5 - 0.068 * S);
      const pad = makeMesh(`rack_foot_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footPadGeo, matRubber);
      pad.position.set(fx, L.footH * 0.325, fz);
      animGroup.add(pad);
      const flange = makeMesh(`rack_foot_flange_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footFlangeGeo, matIron);
      flange.position.set(fx, L.footH * 0.80, fz);
      animGroup.add(flange);
    }
  }
  footPadGeo.dispose();
  footFlangeGeo.dispose();

  // --- Rear Uprights, Front Stanchions, Side Guards & Header Beam ---
  const rearPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.rackH + 0.02 * S, L.postW, 0.010 * S, 2, smoothEdge));
  const frontPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 0.92, L.frontPostH + 0.02 * S, L.postW * 0.92, 0.009 * S, 2, smoothEdge));
  const gussetPts = [[0, 0], [0.11 * S, 0], [0, 0.13 * S]];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.020 * S, 0.004 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const rPost = markNamedPart(makeMesh(`rack_rear_post_${tag}`, rearPostGeo, matFrame));
    rPost.position.set(sx * L.postX, L.deckTopY + L.rackH * 0.5 - 0.01 * S, L.backZ);
    animGroup.add(rPost);

    const fPost = markNamedPart(makeMesh(`rack_front_post_${tag}`, frontPostGeo, matFrame));
    fPost.position.set(sx * L.postX, L.deckTopY + L.frontPostH * 0.5 - 0.01 * S, L.frontZ);
    animGroup.add(fPost);

    const gusset = makeMesh(`rack_gusset_${tag}`, gussetGeo, matIron);
    gusset.position.set(sx * L.postX, L.deckTopY - 0.006 * S, L.backZ + L.postW * 0.42);
    animGroup.add(gusset);

    const sideRailLow = makeStrutBetween(
      `rack_side_rail_low_${tag}`,
      [sx * L.postX, L.deckTopY + 0.34 * S, L.backZ],
      [sx * L.postX, L.deckTopY + 0.34 * S, L.frontZ],
      0.017 * S, matFrame, { embed: 0.016 * S, parent: animGroup }
    );
    sideRailLow.castShadow = true;

    const sideRailMid = makeStrutBetween(
      `rack_side_rail_mid_${tag}`,
      [sx * L.postX, L.deckTopY + L.frontPostH - 0.03 * S, L.backZ],
      [sx * L.postX, L.deckTopY + L.frontPostH - 0.03 * S, L.frontZ],
      0.018 * S, matFrame, { embed: 0.016 * S, parent: animGroup }
    );
    sideRailMid.castShadow = true;

    const sideBrace = makeStrutBetween(
      `rack_side_diag_${tag}`,
      [sx * L.postX, L.topRailY - 0.14 * S, L.backZ],
      [sx * L.postX, L.deckTopY + L.frontPostH - 0.03 * S, L.frontZ],
      0.014 * S, matIron, { embed: 0.014 * S, parent: animGroup }
    );
    sideBrace.castShadow = true;

    const capBolt = makeMesh(`rack_front_cap_${tag}`, rivetGeo, matBrass);
    capBolt.position.set(sx * L.postX, L.deckTopY + L.frontPostH + 0.004 * S, L.frontZ);
    animGroup.add(capBolt);
  }
  rearPostGeo.dispose();
  frontPostGeo.dispose();
  gussetGeo.dispose();

  const crossSpan = L.postX * 2 + L.postW * 0.5;
  const crossGeo = bakeConvexEdgeHighlight(makeRoundedBox(crossSpan, 0.044 * S, 0.038 * S, 0.008 * S, 1, 2.8));
  for (const [ci, cy] of [[1, L.deckTopY + 0.36 * S], [2, L.deckTopY + 0.80 * S]]) {
    const cBar = makeMesh(`rack_rear_crossbar_${ci}`, crossGeo, matIron);
    cBar.position.set(0, cy, L.backZ);
    animGroup.add(cBar);
  }
  crossGeo.dispose();

  const headerH = 0.16 * S;
  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackW - 0.02 * S, headerH, 0.052 * S, 0.011 * S, 2, smoothEdge));
  const headerMesh = markNamedPart(makeMesh('rack_header_plate', headerGeo, matFrame));
  headerMesh.position.set(0, L.topRailY - headerH * 0.45, L.backZ);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  // --- Front Hazard Placard & Rear Inspection Stencil ---
  const matHazardDecal = makeCanvasDecal('mat_rack_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2C12E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1D2126';
    const stripeW = 28;
    for (let x = -h; x < w + h; x += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + stripeW, 0);
      ctx2d.lineTo(x + stripeW - 22, 22);
      ctx2d.lineTo(x - 22, 22);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + stripeW, h);
      ctx2d.lineTo(x + stripeW + 22, h - 22);
      ctx2d.lineTo(x + 22, h - 22);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1D2126';
    ctx2d.fillRect(14, 28, w - 28, h - 56);
    ctx2d.strokeStyle = '#F2C12E';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(20, 34, w - 40, h - 68);
    ctx2d.fillStyle = '#F2C12E';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('COMPRESSED GAS', w * 0.5, h * 0.43, w - 64);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('KEEP BAR LOCKED', w * 0.5, h * 0.68, w - 64);
  }, { width: 512, height: 192, roughness: 0.36, metalness: 0.08 });

  mountSurfaceDecal('rack_hazard_placard', headerMesh, matHazardDecal, [Math.min(0.58 * S, L.rackW * 0.68), 0.125 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matBackStencil = makeCanvasDecal('mat_rack_back_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6EDF5';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RACK-W04 // PSI OK', w * 0.5, h * 0.38, w - 32);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('MAX LOAD 250 KG', w * 0.5, h * 0.70, w - 32);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });

  mountSurfaceDecal('rack_rear_stencil', headerMesh, matBackStencil, [0.30 * S, 0.11 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Asymmetric Top-Left Warning Strobe Beacon ---
  const beaconX = L.postX;
  const beaconBaseY = L.topRailY + 0.012 * S;
  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.044 * S, 0.018 * S],
    [0.036 * S, 0.026 * S], [0.036 * S, 0.042 * S], [0, 0.042 * S]
  ], 14);
  const beaconBase = markNamedPart(makeMesh('rack_beacon_base', beaconBaseGeo, matIron));
  beaconBase.position.set(beaconX, beaconBaseY, L.backZ);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconCoreGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.024 * S, 0.042 * S], [0.014 * S, 0.056 * S], [0, 0.056 * S]
  ], 12);
  const beaconCore = markNamedPart(makeMesh('rack_beacon_core', beaconCoreGeo, matBeacon, false));
  beaconCore.position.set(beaconX, beaconBaseY + 0.036 * S, L.backZ);
  animGroup.add(beaconCore);
  beaconCoreGeo.dispose();

  const beaconDomeGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.034 * S, 0.048 * S],
    [0.028 * S, 0.068 * S], [0.014 * S, 0.078 * S], [0, 0.080 * S]
  ], 14);
  const beaconDome = makeMesh('rack_beacon_dome', beaconDomeGeo, matGlass, false);
  beaconDome.position.set(beaconX, beaconBaseY + 0.038 * S, L.backZ);
  animGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  // --- Asymmetric Side Torch & Hose Hook Bracket (on -X Side) ---
  const hookPts = [
    [0, 0.045 * S], [0.032 * S, 0.045 * S], [0.032 * S, -0.022 * S],
    [0.085 * S, -0.035 * S], [0.092 * S, 0.028 * S], [0.072 * S, 0.032 * S],
    [0.066 * S, -0.014 * S], [0, -0.045 * S]
  ];
  const hookGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hookPts, 0.028 * S, 0.004 * S, {
    axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1
  }));
  const sideHook = markNamedPart(makeMesh('rack_side_hose_hook', hookGeo, matIron));
  sideHook.rotation.y = Math.PI;
  sideHook.position.set(-L.postX - L.postW * 0.42, L.deckTopY + 0.56 * S, 0);
  animGroup.add(sideHook);
  hookGeo.dispose();

  // --- Shared Gauge Dial Decal (Circular, clipCircle: true) ---
  const matGaugeDial = makeCanvasDecal('mat_pressure_gauge_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.45;
    ctx2d.fillStyle = '#F7F4EA';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2A3038';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D93B3B';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.76, -0.35, 0.72);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#2B7A4B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.76, Math.PI * 0.78, -0.40);
    ctx2d.stroke();
    for (let i = 0; i <= 8; i++) {
      const ang = Math.PI * 0.78 + (i / 8) * Math.PI * 1.44;
      ctx2d.strokeStyle = '#1E2329';
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * rad * 0.58, cy + Math.sin(ang) * rad * 0.58);
      ctx2d.lineTo(cx + Math.cos(ang) * rad * 0.82, cy + Math.sin(ang) * rad * 0.82);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#C93232';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.52, cy - rad * 0.46);
    ctx2d.stroke();
    ctx2d.fillStyle = '#22262B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#22262B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PSI', cx, cy + rad * 0.44, rad * 0.9);
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.05,
    dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.06,
    nightEmissive: '#FFF0C2', nightEmissiveIntensity: 0.65
  });

  // --- Pressurized Welding Cylinders, Cradles & Optional Regulator Kit ---
  const tankSpecs = [
    { id: 'oxygen', mat: matOxy, bodyH: 1.06 * S, rCyl: L.rTank * 0.98 },
    { id: 'acetylene', mat: matFuel, bodyH: 0.92 * S, rCyl: L.rTank * 1.02 },
    { id: 'argon', mat: matInert, bodyH: 1.02 * S, rCyl: L.rTank * 0.96 }
  ];

  const padRingGeo = makeLatheProfile([
    [0, 0], [L.rTank * 1.08, 0], [L.rTank * 1.08, 0.012 * S],
    [L.rTank * 0.98, 0.016 * S], [0, 0.016 * S]
  ], 16);
  const cradleChockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.054 * S, 0.062 * S, 0.010 * S, 1, 2.8));
  const valveWheelGeo = new THREE.TorusGeometry(0.032 * S, 0.0075 * S, 8, 14);
  const rGauge = 0.036 * S;
  const gaugeBodyGeo = makeLatheProfile([
    [0, 0], [rGauge, 0], [rGauge, 0.024 * S], [rGauge * 0.92, 0.028 * S], [0, 0.028 * S]
  ], 16);

  const bayXs = [];
  for (let i = 0; i < cylinderCount; i++) {
    const cx = (i - (cylinderCount - 1) * 0.5) * L.bayPitch;
    bayXs.push(cx);
    const spec = tankSpecs[i % tankSpecs.length];
    const rC = spec.rCyl;
    const hBody = spec.bodyH;
    const shoulderY = hBody * 0.80;
    const neckBaseY = hBody * 0.94;
    const neckTopY = hBody;

    const floorPad = makeMesh(`rack_bay_pad_${i + 1}`, padRingGeo, matRubber);
    floorPad.position.set(cx, L.deckTopY - 0.003 * S, L.tankZ);
    animGroup.add(floorPad);

    const chock = makeMesh(`rack_rear_chock_${i + 1}`, cradleChockGeo, matRubber);
    chock.position.set(cx, L.deckTopY + 0.80 * S, L.backZ + 0.044 * S);
    animGroup.add(chock);

    const tankGeo = makeLatheProfile([
      [0, 0],
      [rC * 0.98, 0],
      [rC * 1.02, 0.026 * S],
      [rC, 0.042 * S],
      [rC, shoulderY],
      [rC * 0.92, shoulderY + (neckBaseY - shoulderY) * 0.36],
      [rC * 0.68, shoulderY + (neckBaseY - shoulderY) * 0.72],
      [rC * 0.36, neckBaseY],
      [rC * 0.36, neckTopY],
      [0, neckTopY]
    ], 18);
    const tankMesh = markNamedPart(makeMesh(`cylinder_${spec.id}_${i + 1}`, tankGeo, spec.mat));
    tankMesh.position.set(cx, L.deckTopY + 0.010 * S, L.tankZ);
    animGroup.add(tankMesh);
    tankGeo.dispose();

    const collarGeo = makeLatheProfile([
      [0, 0], [rC * 0.44, 0], [rC * 0.44, 0.028 * S],
      [rC * 0.38, 0.034 * S], [0, 0.034 * S]
    ], 14);
    const collar = makeMesh(`cylinder_collar_${i + 1}`, collarGeo, matIron);
    collar.position.set(cx, L.deckTopY + 0.010 * S + neckBaseY - 0.008 * S, L.tankZ);
    animGroup.add(collar);
    collarGeo.dispose();

    const valveY = L.deckTopY + 0.010 * S + neckTopY;
    const valveStemGeo = makeLatheProfile([
      [0, 0], [0.020 * S, 0], [0.022 * S, 0.052 * S],
      [0.014 * S, 0.058 * S], [0.014 * S, 0.088 * S], [0, 0.088 * S]
    ], 12);
    const valveStem = makeMesh(`cylinder_valve_${i + 1}`, valveStemGeo, matBrass);
    valveStem.position.set(cx, valveY - 0.006 * S, L.tankZ);
    animGroup.add(valveStem);
    valveStemGeo.dispose();

    const wheel = makeMesh(`cylinder_handwheel_${i + 1}`, valveWheelGeo, matIron);
    wheel.rotation.x = Math.PI * 0.5;
    wheel.position.set(cx, valveY + 0.082 * S, L.tankZ);
    animGroup.add(wheel);

    if (hasRegulatorKit) {
      const regBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.044 * S, 0.044 * S, 0.009 * S, 1, 2.6));
      const regBody = makeMesh(`cylinder_regulator_${i + 1}`, regBodyGeo, matBrass);
      regBody.position.set(cx + 0.032 * S, valveY + 0.034 * S, L.tankZ + 0.032 * S);
      animGroup.add(regBody);
      regBodyGeo.dispose();

      const gaugeMesh = makeMesh(`cylinder_gauge_${i + 1}`, gaugeBodyGeo, matBrass);
      gaugeMesh.rotation.x = Math.PI * 0.5;
      gaugeMesh.position.set(cx + 0.032 * S, valveY + 0.068 * S, L.tankZ + 0.036 * S);
      animGroup.add(gaugeMesh);

      mountSurfaceDecal(`cylinder_gauge_dial_${i + 1}`, gaugeMesh, matGaugeDial, [rGauge * 1.72, rGauge * 1.72], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.003 * S,
        parent: animGroup
      });
    }
  }
  padRingGeo.dispose();
  cradleChockGeo.dispose();
  valveWheelGeo.dispose();
  gaugeBodyGeo.dispose();

  // --- Draped Twin Welding Hoses (when Regulator Kit is active) ---
  if (hasRegulatorKit) {
    const hookX = -L.postX - 0.058 * S;
    const hookY = L.deckTopY + 0.56 * S;
    const hosePtsRed = [
      [bayXs[0] + 0.032 * S, L.deckTopY + tankSpecs[0].bodyH + 0.025 * S, L.tankZ + 0.048 * S],
      [bayXs[0] - 0.08 * S, L.deckTopY + 0.84 * S, L.tankZ + 0.14 * S],
      [hookX - 0.02 * S, hookY + 0.04 * S, 0.06 * S],
      [hookX - 0.03 * S, hookY - 0.24 * S, 0.03 * S],
      [hookX - 0.01 * S, hookY + 0.02 * S, -0.05 * S],
      [hookX - 0.025 * S, hookY - 0.28 * S, -0.02 * S]
    ];
    const hoseRedGeo = makeTaperedTube(hosePtsRed, 0.011 * S, 24, 8);
    const hoseRed = markNamedPart(makeMesh('rack_hose_fuel', hoseRedGeo, matHoseRed));
    animGroup.add(hoseRed);
    hoseRedGeo.dispose();

    const hosePtsGreen = [
      [bayXs[1] + 0.032 * S, L.deckTopY + tankSpecs[1].bodyH + 0.025 * S, L.tankZ + 0.048 * S],
      [bayXs[0] - 0.04 * S, L.deckTopY + 0.78 * S, L.tankZ + 0.155 * S],
      [hookX - 0.005 * S, hookY + 0.02 * S, 0.04 * S],
      [hookX - 0.015 * S, hookY - 0.22 * S, -0.01 * S],
      [hookX + 0.005 * S, hookY - 0.01 * S, -0.06 * S]
    ];
    const hoseGreenGeo = makeTaperedTube(hosePtsGreen, 0.011 * S, 22, 8);
    const hoseGreen = markNamedPart(makeMesh('rack_hose_oxygen', hoseGreenGeo, matHoseGreen));
    animGroup.add(hoseGreen);
    hoseGreenGeo.dispose();
  }

  // --- Hinged Front Safety Retention Gate (Zeroed Rest Pose on door_l_pivot) ---
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.postX, L.barY, L.frontZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.48, 0] });

  const hingeKnuckleGeo = makeLatheProfile([
    [0, -0.048 * S], [0.028 * S, -0.048 * S], [0.028 * S, 0.048 * S], [0, 0.048 * S]
  ], 12);
  const hingeKnuckle = makeMesh('gate_hinge_knuckle', hingeKnuckleGeo, matIron);
  doorLOffset.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const barSpan = L.postX * 2;
  const mainBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(barSpan, 0.040 * S, 0.032 * S, 0.008 * S, 2, smoothEdge));
  const mainBar = markNamedPart(makeMesh('gate_safety_bar_upper', mainBarGeo, matFrame));
  mainBar.position.set(barSpan * 0.5, 0.014 * S, 0.018 * S);
  doorLOffset.add(mainBar);
  mainBarGeo.dispose();

  const subBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(barSpan - 0.04 * S, 0.024 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const subBar = makeMesh('gate_safety_bar_lower', subBarGeo, matIron);
  subBar.position.set(barSpan * 0.5, -0.14 * S, 0.018 * S);
  doorLOffset.add(subBar);
  subBarGeo.dispose();

  const gateStrutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.16 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  for (const [si, sxFrac] of [[1, 0.28], [2, 0.72]]) {
    const strut = makeMesh(`gate_vertical_strut_${si}`, gateStrutGeo, matIron);
    strut.position.set(barSpan * sxFrac, -0.062 * S, 0.018 * S);
    doorLOffset.add(strut);
  }
  gateStrutGeo.dispose();

  const latchPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.086 * S, 0.030 * S, 0.009 * S, 2, 2.6));
  const latchPlate = markNamedPart(makeMesh('gate_latch_handle', latchPlateGeo, matLatch));
  latchPlate.position.set(barSpan - 0.012 * S, 0.012 * S, 0.028 * S);
  doorLOffset.add(latchPlate);
  latchPlateGeo.dispose();

  const latchPin = makeMesh('gate_latch_pin', rivetGeo, matBrass);
  latchPin.position.set(barSpan - 0.012 * S, 0.060 * S, 0.028 * S);
  doorLOffset.add(latchPin);
  rivetGeo.dispose();

  // --- Sockets & Analytical Physics Collider ---
  addSocket('slot_1', animGroup, [bayXs[0], L.deckTopY + 0.014 * S, L.tankZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [bayXs[1], L.deckTopY + 0.014 * S, L.tankZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.topRailY + 0.036 * S, L.backZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_welding_rack_body',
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