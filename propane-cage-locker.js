// Asset: propane_cage_locker | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Industrial 2-tier steel propane cylinder exchange cage with twin hinged mesh doors, padlock hasp, hazard decals, and optional roof strobe beacon.

export const meta = {
  id: 'propane_cage_locker',
  name: 'Propane Cage Locker',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'hazardous_storage', 'customizable_colorway'],
  sceneTags: ['industrial', 'propane', 'cage', 'locker', 'hazard', 'gas', 'storage', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of lower steel deck for gas canisters or explosive pickups',
    slot_1: 'Lower deck left bay slot for portable propane tanks or toolboxes',
    slot_2: 'Upper deck center slot for extra cylinders or safety gear',
    top_stack: 'Top center of sloped steel roof for signage or small equipment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_yellow',
      options: ['safety_yellow', 'galvanized_steel', 'hazard_red']
    },
    bayWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.32,
      min: 0.96,
      max: 1.68,
      step: 0.08
    },
    cylinderCount: {
      type: 'integer',
      group: 'structure',
      default: 6,
      min: 0,
      max: 8,
      step: 2
    },
    hasSafetyBeacon: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Safety Yellow Exchange Cage',
      values: { colorway: 'safety_yellow', bayWidth: 1.32, cylinderCount: 6, hasSafetyBeacon: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Galvanized Locker',
      values: { colorway: 'galvanized_steel', bayWidth: 0.96, cylinderCount: 2, hasSafetyBeacon: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Full-Stock Hazard Red Cage',
      values: { colorway: 'hazard_red', bayWidth: 1.68, cylinderCount: 8, hasSafetyBeacon: true, openAmount: 0.6, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Forecourt Alert Cage',
      values: { colorway: 'safety_yellow', bayWidth: 1.32, cylinderCount: 4, hasSafetyBeacon: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Empty Open Service Cage',
      values: { colorway: 'galvanized_steel', bayWidth: 1.48, cylinderCount: 0, hasSafetyBeacon: false, openAmount: 0.8, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'propane_gas_cylinder',
    'industrial_fire_extinguisher',
    'hazard_bollard_pair',
    'metal_padlock_chain'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_yellow', 'galvanized_steel', 'hazard_red'], 'safety_yellow');
  const bayWidth = clamp(options.bayWidth, 0.96, 1.68, 1.32);
  const cylinderCount = clampInt(options.cylinderCount, 0, 8, 6);
  const hasSafetyBeacon = options.hasSafetyBeacon !== undefined ? Boolean(options.hasSafetyBeacon) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, bayWidth, cylinderCount, hasSafetyBeacon, openAmount, nightMode, scale: scaleVal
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
    safety_yellow:    { frame: '#D9A126', darkSteel: '#3A414A', meshBar: '#5A636E', tank: '#E9EEF2', valve: '#C93B4B', brass: '#D4A24C', beacon: '#FF9E2C' },
    galvanized_steel: { frame: '#98A4B2', darkSteel: '#38404A', meshBar: '#6C7682', tank: '#E5ECF0', valve: '#2F6FD6', brass: '#C99846', beacon: '#FF9E2C' },
    hazard_red:       { frame: '#C63D3B', darkSteel: '#343A42', meshBar: '#545D68', tank: '#EDEAE2', valve: '#E09F24', brass: '#D4A24C', beacon: '#FF4B3E' }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_yellow;

  const S = scaleVal;
  const cageW = bayWidth * S;
  const cageH = 1.54 * S;
  const cageD = 0.72 * S;
  const footH = 0.024 * S;
  const skidH = 0.068 * S;
  const baseY = footH + skidH;
  const deckThick = 0.042 * S;
  const postW = 0.054 * S;
  const roofY = baseY + cageH;
  const roofThick = 0.046 * S;
  const headerH = 0.135 * S;
  const midShelfY = baseY + deckThick + (cageH - deckThick - headerH) * 0.50;
  const shelfThick = 0.036 * S;
  const innerW = cageW - postW * 2.08;
  const innerD = cageD - postW * 2.08;
  const doorGap = 0.012 * S;
  const doorW = (cageW - postW * 1.45 - doorGap) * 0.5;
  const doorH = cageH - deckThick - headerH - 0.022 * S;
  const doorBotY = baseY + deckThick + 0.010 * S;
  const doorThick = 0.032 * S;
  const perRowMax = Math.max(1, Math.ceil(cylinderCount / 2));
  const rTank = Math.min(0.142 * S, (innerW - 0.056 * S - Math.max(0, perRowMax - 1) * 0.022 * S) / (perRowMax * 2));
  const tankH = Math.min(0.50 * S, (midShelfY - (baseY + deckThick) - shelfThick * 0.5) * 0.80);
  const smooth = roleProfile.smoothness || 2.55;

  const L = strictLayout({
    S, cageW, cageH, cageD, footH, skidH, baseY, deckThick, postW, roofY, roofThick,
    headerH, midShelfY, shelfThick, innerW, innerD, doorGap, doorW, doorH, doorBotY,
    doorThick, perRowMax, rTank, tankH, smooth, cylinderCount, hasSafetyBeacon
  });

  const matFrame = makeMat('mat_cage_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.44, metalness: 0.28, hdrMetalness: 0.52,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matDarkSteel = makeMat('mat_dark_steel', 'metal_hardware', {
    color: pal.darkSteel, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matMeshBar = makeMat('mat_mesh_bar', 'metal_hardware', {
    color: pal.meshBar, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matTank = makeMat('mat_propane_tank', 'secondary_trim', {
    color: pal.tank, roughness: 0.36, metalness: 0.16, hdrMetalness: 0.35,
    weathering: 'subtle'
  });
  const matValve = makeMat('mat_valve_wheel', 'cloth_accent', {
    color: pal.valve, roughness: 0.46, metalness: 0.12
  });
  const matBrass = makeMat('mat_brass_hw', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_rubber_foot', 'stone_mineral', {
    color: '#2B3038', roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matBeaconLens = makeMat('mat_beacon_lens', 'glass_clear', {
    color: pal.beacon, roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.62, depthWrite: false
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: pal.beacon, roughness: 0.14, metalness: 0.08,
    emissive: pal.beacon, emissiveIntensity: nightMode ? 1.85 : 0.22,
    dayEmissive: pal.beacon, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.beacon, nightEmissiveIntensity: 1.85
  });
  const matLedStrip = makeMat('mat_header_led', 'emissive_core', {
    color: '#FFF2CC', roughness: 0.16, metalness: 0.05,
    emissive: '#FFCC66', emissiveIntensity: nightMode ? 1.55 : 0.12,
    dayEmissive: '#FFCC66', dayEmissiveIntensity: 0.12,
    nightEmissive: '#FFE08A', nightEmissiveIntensity: 1.55
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_yellow;
    if (matByName.mat_cage_frame) matByName.mat_cage_frame.color.set(p.frame);
    if (matByName.mat_dark_steel) matByName.mat_dark_steel.color.set(p.darkSteel);
    if (matByName.mat_mesh_bar) matByName.mat_mesh_bar.color.set(p.meshBar);
    if (matByName.mat_propane_tank) matByName.mat_propane_tank.color.set(p.tank);
    if (matByName.mat_valve_wheel) matByName.mat_valve_wheel.color.set(p.valve);
    if (matByName.mat_brass_hw) matByName.mat_brass_hw.color.set(p.brass);
    if (matByName.mat_beacon_lens) matByName.mat_beacon_lens.color.set(p.beacon);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(p.beacon);
      setDayEmissive(matByName.mat_beacon_core, p.beacon, 0.22);
      setNightEmissive(matByName.mat_beacon_core, p.beacon, 1.85);
    }
    if (matByName.mat_header_led) {
      setDayEmissive(matByName.mat_header_led, '#FFCC66', 0.12);
      setNightEmissive(matByName.mat_header_led, '#FFE08A', 1.55);
    }
  });

  // Base forklift skids, rubber feet, and lower floor deck
  const footGeo = makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.008 * S, 2, L.smooth);
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.skidH, L.cageD - 0.02 * S, 0.010 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    const skidX = sx * (L.cageW * 0.5 - 0.085 * S);
    const skid = makeMesh(`base_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matDarkSteel);
    skid.position.set(skidX, L.footH + L.skidH * 0.5, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const foot = makeMesh(`rubber_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(skidX, L.footH * 0.5, sz * (L.cageD * 0.5 - 0.085 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();
  skidGeo.dispose();

  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cageW, L.deckThick, L.cageD, 0.010 * S, 2, L.smooth));
  const floorDeck = markNamedPart(makeMesh('cage_floor_deck', deckGeo, matDarkSteel));
  floorDeck.position.set(0, L.baseY + L.deckThick * 0.5, 0);
  animGroup.add(floorDeck);
  deckGeo.dispose();

  // Four corner structural posts + gussets
  const postH = L.cageH - L.deckThick;
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postW, 0.010 * S, 2, L.smooth));
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.095 * S, 0], [0, 0.095 * S]],
    0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const px = sx * (L.cageW * 0.5 - L.postW * 0.5);
      const pz = sz * (L.cageD * 0.5 - L.postW * 0.5);
      const post = markNamedPart(makeMesh(`corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matFrame));
      post.position.set(px, L.baseY + L.deckThick + postH * 0.5, pz);
      animGroup.add(post);

      if (sz > 0) {
        const gus = makeMesh(`top_gusset_${sx > 0 ? 'l' : 'r'}`, gussetGeo, matDarkSteel);
        gus.position.set(px - sx * (L.postW * 0.45), L.roofY - L.headerH - 0.006 * S, pz + 0.004 * S);
        gus.rotation.z = sx > 0 ? Math.PI : -Math.PI * 0.5;
        animGroup.add(gus);
      }
    }
  }
  postGeo.dispose();
  gussetGeo.dispose();

  // Sloped corrugated roof overhang + top stiffening ribs + front header fascia
  const roofW = L.cageW + 0.08 * S;
  const roofD = L.cageD + 0.11 * S;
  const roofGeo = bakeConvexEdgeHighlight(makeRoundedBox(roofW, L.roofThick, roofD, 0.012 * S, 2, L.smooth));
  const roofMesh = markNamedPart(makeMesh('cage_roof', roofGeo, matFrame));
  roofMesh.position.set(0, L.roofY + L.roofThick * 0.5, 0.02 * S);
  roofMesh.rotation.x = -0.035;
  animGroup.add(roofMesh);
  roofGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.022 * S, roofD - 0.06 * S, 0.006 * S, 1, 2.8));
  const ribCount = 5;
  for (let i = 0; i < ribCount; i++) {
    const t = ribCount > 1 ? i / (ribCount - 1) - 0.5 : 0;
    const rib = makeMesh(`roof_rib_${i + 1}`, ribGeo, matDarkSteel);
    rib.position.set(t * (roofW - 0.16 * S), L.roofY + L.roofThick + 0.008 * S, 0.02 * S);
    rib.rotation.x = -0.035;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cageW - L.postW * 1.4, L.headerH, 0.044 * S, 0.009 * S, 2, L.smooth));
  const headerBar = markNamedPart(makeMesh('front_header_fascia', headerGeo, matDarkSteel));
  headerBar.position.set(0, L.roofY - L.headerH * 0.5, L.cageD * 0.5 - 0.022 * S);
  animGroup.add(headerBar);
  headerGeo.dispose();

  const ledGeo = makeRoundedBox(L.cageW * 0.52, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.5);
  const ledStrip = makeMesh('header_under_led', ledGeo, matLedStrip, false);
  ledStrip.position.set(0, L.roofY - L.headerH - 0.006 * S, L.cageD * 0.5 - 0.036 * S);
  animGroup.add(ledStrip);
  ledGeo.dispose();

  const matHeaderDecal = makeCanvasDecal('mat_header_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B830';
    for (let x = -h; x < w + h; x += 40) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 18, 0);
      ctx2d.lineTo(x + 2, 18);
      ctx2d.lineTo(x - 16, 18);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 18);
      ctx2d.lineTo(x + 18, h - 18);
      ctx2d.lineTo(x + 2, h);
      ctx2d.lineTo(x - 16, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PROPANE EXCHANGE', w * 0.5, h * 0.52, w - 48);
  }, { width: 512, height: 128, roughness: 0.34, metalness: 0.12 });

  mountSurfaceDecal('header_sign_decal', headerBar, matHeaderDecal, [(L.cageW - L.postW * 1.9), L.headerH * 0.80], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Middle steel shelf + front retention lips
  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.024 * S, L.shelfThick, L.innerD + 0.024 * S, 0.008 * S, 2, L.smooth));
  const midShelf = markNamedPart(makeMesh('cage_mid_shelf', shelfGeo, matDarkSteel));
  midShelf.position.set(0, L.midShelfY, 0);
  animGroup.add(midShelf);
  shelfGeo.dispose();

  const lipGeo = makeRoundedBox(L.innerW, 0.032 * S, 0.016 * S, 0.004 * S, 1, 2.8);
  for (const [idx, ly] of [[1, L.baseY + L.deckThick + 0.014 * S], [2, L.midShelfY + L.shelfThick * 0.5 + 0.014 * S]]) {
    const lip = makeMesh(`shelf_front_lip_${idx}`, lipGeo, matFrame);
    lip.position.set(0, ly, L.cageD * 0.5 - L.postW * 0.95);
    animGroup.add(lip);
  }
  lipGeo.dispose();

  // Back wall: kickplate, top rail, rear X-brace, vertical cage bars, and inspection plaque
  const kickH = 0.17 * S;
  const backKickGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.02 * S, kickH, 0.022 * S, 0.006 * S, 1, L.smooth));
  const backKick = makeMesh('back_kickplate', backKickGeo, matFrame);
  backKick.position.set(0, L.baseY + L.deckThick + kickH * 0.5, -L.cageD * 0.5 + L.postW * 0.5);
  animGroup.add(backKick);
  backKickGeo.dispose();

  const backRailGeo = makeRoundedBox(L.innerW + 0.02 * S, 0.032 * S, 0.024 * S, 0.006 * S, 1, L.smooth);
  const backTopRail = makeMesh('back_top_rail', backRailGeo, matFrame);
  backTopRail.position.set(0, L.roofY - 0.028 * S, -L.cageD * 0.5 + L.postW * 0.5);
  animGroup.add(backTopRail);
  const backMidRail = makeMesh('back_mid_rail', backRailGeo, matDarkSteel);
  backMidRail.position.set(0, L.midShelfY, -L.cageD * 0.5 + L.postW * 0.35);
  animGroup.add(backMidRail);
  backRailGeo.dispose();

  const backBarH = (L.roofY - 0.03 * S) - (L.baseY + L.deckThick + kickH);
  const backBarCount = Math.max(5, Math.round(L.innerW / (0.125 * S)));
  const backBarGeo = makeRoundedBox(0.014 * S, backBarH + 0.02 * S, 0.014 * S, 0.004 * S, 1, 2.5);
  for (let i = 0; i < backBarCount; i++) {
    const t = backBarCount > 1 ? i / (backBarCount - 1) - 0.5 : 0;
    const bar = makeMesh(`back_cage_bar_${i + 1}`, backBarGeo, matMeshBar);
    bar.position.set(t * (L.innerW - 0.08 * S), L.baseY + L.deckThick + kickH + backBarH * 0.5, -L.cageD * 0.5 + L.postW * 0.65);
    animGroup.add(bar);
  }
  backBarGeo.dispose();

  const braceZ = -L.cageD * 0.5 + 0.008 * S;
  const braceHalfX = L.cageW * 0.5 - L.postW * 0.55;
  makeStrutBetween('rear_brace_a', [-braceHalfX, L.baseY + L.deckThick + kickH, braceZ], [braceHalfX, L.roofY - 0.04 * S, braceZ], 0.011 * S, matDarkSteel, { embed: 0.015 * S, parent: animGroup });
  makeStrutBetween('rear_brace_b', [braceHalfX, L.baseY + L.deckThick + kickH, braceZ - 0.012 * S], [-braceHalfX, L.roofY - 0.04 * S, braceZ - 0.012 * S], 0.011 * S, matDarkSteel, { embed: 0.015 * S, parent: animGroup });

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.16 * S, 0.016 * S, 0.005 * S, 1, 2.8));
  const rearPlate = markNamedPart(makeMesh('rear_inspection_plate', rearPlateGeo, matDarkSteel));
  rearPlate.position.set(0, L.midShelfY, -L.cageD * 0.5 + 0.004 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#ECEFF2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C63D3B';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1E232A';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FLAMMABLE GAS 2.1', w * 0.5, h * 0.36, w - 36);
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillStyle = '#C63D3B';
    ctx2d.fillText('KEEP 3M CLEAR OF IGNITION', w * 0.5, h * 0.68, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.08 });

  mountSurfaceDecal('rear_spec_decal', rearPlate, matRearDecal, [0.24 * S, 0.125 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Side walls: kickplates, horizontal rub rails, vertical mesh bars
  const sideKickGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, kickH, L.innerD + 0.02 * S, 0.006 * S, 1, L.smooth));
  const sideRailGeo = makeRoundedBox(0.026 * S, 0.032 * S, L.innerD + 0.02 * S, 0.006 * S, 1, L.smooth);
  const rubRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.044 * S, L.cageD - 0.04 * S, 0.008 * S, 1, L.smooth));
  const sideBarCount = 4;
  const sideBarGeo = makeRoundedBox(0.014 * S, backBarH + 0.02 * S, 0.014 * S, 0.004 * S, 1, 2.5);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const wallX = sx * (L.cageW * 0.5 - L.postW * 0.5);
    const kick = makeMesh(`side_kick_${tag}`, sideKickGeo, matFrame);
    kick.position.set(wallX, L.baseY + L.deckThick + kickH * 0.5, 0);
    animGroup.add(kick);

    const topR = makeMesh(`side_top_rail_${tag}`, sideRailGeo, matFrame);
    topR.position.set(wallX, L.roofY - 0.028 * S, 0);
    animGroup.add(topR);

    const midR = makeMesh(`side_mid_rail_${tag}`, sideRailGeo, matDarkSteel);
    midR.position.set(wallX + sx * 0.008 * S, L.midShelfY, 0);
    animGroup.add(midR);

    const rub = makeMesh(`side_bumper_rail_${tag}`, rubRailGeo, matFrame);
    rub.position.set(sx * (L.cageW * 0.5 + 0.010 * S), L.midShelfY, 0);
    animGroup.add(rub);

    for (let i = 0; i < sideBarCount; i++) {
      const t = sideBarCount > 1 ? i / (sideBarCount - 1) - 0.5 : 0;
      const bar = makeMesh(`side_cage_bar_${tag}_${i + 1}`, sideBarGeo, matMeshBar);
      bar.position.set(wallX - sx * 0.008 * S, L.baseY + L.deckThick + kickH + backBarH * 0.5, t * (L.innerD - 0.08 * S));
      animGroup.add(bar);
    }
  }
  sideKickGeo.dispose();
  sideRailGeo.dispose();
  rubRailGeo.dispose();
  sideBarGeo.dispose();

  // Asymmetric left-side grounding lug + coiled earth cable
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.085 * S, 0.068 * S, 0.008 * S, 1, 2.8));
  const groundLug = markNamedPart(makeMesh('grounding_box_l', lugGeo, matDarkSteel));
  groundLug.position.set(L.cageW * 0.5 + 0.014 * S, L.baseY + 0.34 * S, L.cageD * 0.5 - 0.14 * S);
  animGroup.add(groundLug);
  lugGeo.dispose();

  const cablePts = [];
  for (let i = 0; i <= 14; i++) {
    const t = i / 14;
    const ang = t * Math.PI * 2.2;
    cablePts.push([
      L.cageW * 0.5 + 0.028 * S + Math.sin(ang) * 0.010 * S,
      L.baseY + 0.31 * S - t * 0.25 * S,
      L.cageD * 0.5 - 0.14 * S + Math.cos(ang) * 0.032 * S
    ]);
  }
  const cableGeo = makeTaperedTube(cablePts, 0.008 * S, 18, 6);
  const groundCable = makeMesh('grounding_cable_l', cableGeo, matRubber);
  animGroup.add(groundCable);
  cableGeo.dispose();

  // Optional roof-mounted industrial hazard strobe beacon (asymmetric front-right)
  if (hasSafetyBeacon) {
    const bx = -L.cageW * 0.30;
    const bz = L.cageD * 0.18;
    const bBaseY = L.roofY + L.roofThick - 0.004 * S;
    const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.056 * S, 0.11 * S, 0.010 * S, 2, L.smooth));
    const jBox = markNamedPart(makeMesh('beacon_junction_box', jBoxGeo, matDarkSteel));
    jBox.position.set(bx, bBaseY + 0.026 * S, bz);
    animGroup.add(jBox);
    jBoxGeo.dispose();

    const rBeacon = 0.044 * S;
    const beaconH = 0.105 * S;
    const lensGeo = makeLatheProfile([
      [0, 0], [rBeacon, 0], [rBeacon * 0.96, beaconH * 0.65],
      [rBeacon * 0.72, beaconH * 0.92], [0, beaconH]
    ], 14);
    const beaconLens = markNamedPart(makeMesh('safety_beacon_lens', lensGeo, matBeaconLens, false));
    beaconLens.position.set(bx, bBaseY + 0.052 * S, bz);
    animGroup.add(beaconLens);
    lensGeo.dispose();

    const coreGeo = makeLatheProfile([
      [0, 0], [rBeacon * 0.52, 0], [rBeacon * 0.48, beaconH * 0.62], [0, beaconH * 0.72]
    ], 10);
    const beaconCore = makeMesh('safety_beacon_core', coreGeo, matBeaconCore, false);
    beaconCore.position.set(bx, bBaseY + 0.056 * S, bz);
    animGroup.add(beaconCore);
    coreGeo.dispose();

    const guardRingGeo = new THREE.TorusGeometry(rBeacon + 0.010 * S, 0.0045 * S, 6, 14);
    const guardRing = makeMesh('beacon_guard_ring', guardRingGeo, matMeshBar);
    guardRing.rotation.x = Math.PI * 0.5;
    guardRing.position.set(bx, bBaseY + 0.052 * S + beaconH * 0.55, bz);
    animGroup.add(guardRing);
    guardRingGeo.dispose();
  }

  // Internal propane cylinders distributed cleanly across lower & upper shelves
  if (cylinderCount > 0) {
    const rT = L.rTank;
    const tH = L.tankH;
    const tankBodyGeo = makeLatheProfile([
      [0, 0], [rT * 0.78, 0], [rT * 0.80, tH * 0.07], [rT * 0.72, tH * 0.09],
      [rT * 0.98, tH * 0.16], [rT, tH * 0.44], [rT * 1.015, tH * 0.47], [rT, tH * 0.50],
      [rT * 0.98, tH * 0.72], [rT * 0.64, tH * 0.85], [rT * 0.24, tH * 0.89],
      [rT * 0.24, tH * 0.95], [0, tH * 0.95]
    ], 14);
    const collarGeo = makeLatheProfile([
      [rT * 0.52, 0], [rT * 0.58, 0], [rT * 0.58, tH * 0.16], [rT * 0.50, tH * 0.16], [rT * 0.50, 0.008 * S]
    ], 12);
    const stemGeo = makeLatheProfile([
      [0, 0], [0.014 * S, 0], [0.014 * S, 0.055 * S], [0, 0.055 * S]
    ], 8);
    const wheelGeo = new THREE.TorusGeometry(0.032 * S, 0.007 * S, 6, 12);

    const botCount = Math.ceil(cylinderCount / 2);
    const topCount = cylinderCount - botCount;
    const tiers = [
      { count: botCount, floorY: L.baseY + L.deckThick, tag: 'bot' },
      { count: topCount, floorY: L.midShelfY + L.shelfThick * 0.5, tag: 'top' }
    ];

    for (const tier of tiers) {
      if (tier.count <= 0) continue;
      const spanW = Math.min(L.innerW - rT * 2.25, (tier.count - 1) * (rT * 2 + 0.038 * S));
      for (let i = 0; i < tier.count; i++) {
        const u = tier.count > 1 ? i / (tier.count - 1) - 0.5 : 0;
        const tx = u * spanW;
        const tz = (rand() - 0.5) * 0.04 * S;
        const tankGrp = makeGroup(`propane_tank_${tier.tag}_${i + 1}`);
        tankGrp.position.set(tx, tier.floorY, tz);
        tankGrp.rotation.y = (rand() - 0.5) * 1.4;

        const body = makeMesh(`tank_body_${tier.tag}_${i + 1}`, tankBodyGeo, matTank);
        tankGrp.add(body);

        const collar = makeMesh(`tank_collar_${tier.tag}_${i + 1}`, collarGeo, matTank);
        collar.position.set(0, tH * 0.82, 0);
        tankGrp.add(collar);

        const stem = makeMesh(`tank_valve_stem_${tier.tag}_${i + 1}`, stemGeo, matBrass);
        stem.position.set(0, tH * 0.93, 0);
        tankGrp.add(stem);

        const wheel = makeMesh(`tank_handwheel_${tier.tag}_${i + 1}`, wheelGeo, matValve);
        wheel.rotation.x = Math.PI * 0.5;
        wheel.position.set(0, tH * 0.93 + 0.050 * S, 0);
        tankGrp.add(wheel);

        animGroup.add(tankGrp);
      }
    }

    tankBodyGeo.dispose();
    collarGeo.dispose();
    stemGeo.dispose();
    wheelGeo.dispose();
  }

  // Twin hinged mesh doors (door_l_pivot at +X swings +Y outward; door_r_pivot at -X swings -Y outward)
  const hingeZ = L.cageD * 0.5 - L.postW * 0.28;
  const hingeLeftX = L.cageW * 0.5 - L.postW * 0.55;
  const hingeRightX = -L.cageW * 0.5 + L.postW * 0.55;

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [hingeLeftX, L.doorBotY, hingeZ], {
    role: 'door_hinge_l',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 125] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, openAmount * 1.85, 0] });

  const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [hingeRightX, L.doorBotY, hingeZ], {
    role: 'door_hinge_r',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-125, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorROffset = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, -openAmount * 1.85, 0] });

  const matDangerDecal = makeCanvasDecal('mat_danger_placard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#C63D3B';
    ctx2d.fillRect(10, 10, w - 20, 62);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DANGER', w * 0.5, 42, w - 36);
    ctx2d.fillStyle = '#D94336';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 86);
    ctx2d.lineTo(w * 0.72, 146);
    ctx2d.lineTo(w * 0.5, 206);
    ctx2d.lineTo(w * 0.28, 146);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.strokeStyle = '#1E232A';
    ctx2d.lineWidth = 4;
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('FLAMMABLE', w * 0.5, 146, 102);
    ctx2d.fillStyle = '#1E232A';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('NO SMOKING', w * 0.5, 232, w - 32);
  }, { width: 256, height: 256, roughness: 0.34, metalness: 0.08 });

  const matInfoDecal = makeCanvasDecal('mat_info_placard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2B830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E232A';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#1E232A';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PROPANE', w * 0.5, 84, w - 40);
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('20 LB TANKS', w * 0.5, 134, w - 40);
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('LOCK WHEN CLOSED', w * 0.5, 188, w - 40);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.08 });

  const railThick = 0.036 * S;
  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(railThick, L.doorH, L.doorThick, 0.007 * S, 1, L.smooth));
  const hRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - railThick * 1.6, railThick, L.doorThick, 0.007 * S, 1, L.smooth));
  const doorBarGeo = makeRoundedBox(0.013 * S, L.doorH - railThick * 1.6, 0.013 * S, 0.0035 * S, 1, 2.5);
  const rHinge = 0.014 * S;
  const hingeGeo = makeLatheProfile([[0, -0.042 * S], [rHinge, -0.042 * S], [rHinge, 0.042 * S], [0, 0.042 * S]], 10);
  const signBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(Math.min(0.30 * S, L.doorW * 0.64), 0.30 * S, 0.014 * S, 0.005 * S, 1, 2.8));

  const buildDoorLeaf = (sideTag, dirX, host) => {
    const centerX = dirX * (L.doorW * 0.5);
    const hingeStile = makeMesh(`door_${sideTag}_stile_hinge`, stileGeo, matFrame);
    hingeStile.position.set(dirX * (railThick * 0.5), L.doorH * 0.5, 0);
    host.add(hingeStile);

    const meetStile = makeMesh(`door_${sideTag}_stile_meet`, stileGeo, matFrame);
    meetStile.position.set(dirX * (L.doorW - railThick * 0.5), L.doorH * 0.5, 0);
    host.add(meetStile);

    for (const [rTag, ry] of [['bot', railThick * 0.5], ['mid', L.doorH * 0.5], ['top', L.doorH - railThick * 0.5]]) {
      const hr = makeMesh(`door_${sideTag}_rail_${rTag}`, hRailGeo, matFrame);
      hr.position.set(centerX, ry, 0);
      host.add(hr);
    }

    const dBarCount = Math.max(3, Math.round((L.doorW - railThick * 2) / (0.115 * S)));
    for (let i = 0; i < dBarCount; i++) {
      const u = dBarCount > 1 ? i / (dBarCount - 1) - 0.5 : 0;
      const bar = makeMesh(`door_${sideTag}_bar_${i + 1}`, doorBarGeo, matMeshBar);
      bar.position.set(centerX + u * (L.doorW - railThick * 2.5), L.doorH * 0.5, -0.008 * S);
      host.add(bar);
    }

    for (const [hIdx, hy] of [[1, L.doorH * 0.18], [2, L.doorH * 0.82]]) {
      const kn = makeMesh(`door_${sideTag}_hinge_${hIdx}`, hingeGeo, matDarkSteel);
      kn.position.set(0, hy, 0.006 * S);
      host.add(kn);
    }

    const signPlate = markNamedPart(makeMesh(`door_${sideTag}_sign_plate`, signBackGeo, matDarkSteel));
    signPlate.position.set(centerX, L.doorH * 0.68, 0.016 * S);
    host.add(signPlate);

    const signW = Math.min(0.265 * S, L.doorW * 0.56);
    mountSurfaceDecal(`door_${sideTag}_decal`, signPlate, sideTag === 'l' ? matDangerDecal : matInfoDecal, [signW, 0.265 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: host
    });
  };

  buildDoorLeaf('l', -1, doorLOffset);
  buildDoorLeaf('r', 1, doorROffset);

  // Heavy padlock hasp, brass padlock + shackle, and pull handle on meeting stiles
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.068 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const haspPlate = markNamedPart(makeMesh('door_latch_hasp', haspGeo, matDarkSteel));
  haspPlate.position.set(L.doorW - 0.012 * S, L.doorH * 0.50, 0.022 * S);
  doorROffset.add(haspPlate);
  haspGeo.dispose();

  const lockBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.068 * S, 0.026 * S, 0.008 * S, 2, L.smooth));
  const padlock = markNamedPart(makeMesh('brass_padlock_body', lockBodyGeo, matBrass));
  padlock.position.set(L.doorW + 0.004 * S, L.doorH * 0.50 - 0.046 * S, 0.036 * S);
  doorROffset.add(padlock);
  lockBodyGeo.dispose();

  const shackleGeo = makeTaperedTube([
    [L.doorW - 0.014 * S, L.doorH * 0.50 - 0.014 * S, 0.036 * S],
    [L.doorW - 0.014 * S, L.doorH * 0.50 + 0.024 * S, 0.036 * S],
    [L.doorW + 0.004 * S, L.doorH * 0.50 + 0.036 * S, 0.036 * S],
    [L.doorW + 0.022 * S, L.doorH * 0.50 + 0.024 * S, 0.036 * S],
    [L.doorW + 0.022 * S, L.doorH * 0.50 - 0.014 * S, 0.036 * S]
  ], 0.0065 * S, 14, 6);
  const shackle = makeMesh('brass_padlock_shackle', shackleGeo, matMeshBar);
  doorROffset.add(shackle);
  shackleGeo.dispose();

  const handlePts = [
    [-L.doorW + 0.048 * S, L.doorH * 0.50 + 0.065 * S, 0.010 * S],
    [-L.doorW + 0.048 * S, L.doorH * 0.50 + 0.065 * S, 0.046 * S],
    [-L.doorW + 0.048 * S, L.doorH * 0.50 - 0.065 * S, 0.046 * S],
    [-L.doorW + 0.048 * S, L.doorH * 0.50 - 0.065 * S, 0.010 * S]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.009 * S, 12, 6);
  const doorHandleL = makeMesh('door_l_pull_handle', handleGeo, matDarkSteel);
  doorLOffset.add(doorHandleL);
  handleGeo.dispose();

  stileGeo.dispose();
  hRailGeo.dispose();
  doorBarGeo.dispose();
  hingeGeo.dispose();
  signBackGeo.dispose();

  // Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.baseY + L.deckThick + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.innerW * 0.26, L.baseY + L.deckThick + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [0, L.midShelfY + L.shelfThick * 0.5 + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.roofY + L.roofThick + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_locker_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorLOffset, {
    name: 'col_door_l',
    type: 'box',
    parentNode: doorLOffset,
    layer: 'prop'
  });
  addAutoCollider(doorROffset, {
    name: 'col_door_r',
    type: 'box',
    parentNode: doorROffset,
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