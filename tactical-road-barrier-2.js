// Asset: tactical_road_barrier | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Primary: Jersey concrete core + rubber pads | Secondary: bolted armor, rear braces, hinged blast shield | Tertiary: beacons, decals, shackles

export const meta = {
  id: 'tactical_road_barrier',
  name: 'Tactical Road Barrier',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'deployable_cover', 'destructible_prop', 'customizable_colorway'],
  sceneTags: ['tactical', 'barrier', 'roadblock', 'military', 'cover', 'hazard', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Recessed top utility bay beneath deployable blast shield for sensor or beacon modules',
    top_stack: 'Top mounting rail on the deployable ballistic shield for auxiliary lamps or signifiers',
    slot_1: 'Front-left mounting point for sandbags, ammo cans, or hazard flares',
    slot_2: 'Front-right mounting point for tactical gear or portable floodlights'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'urban_hazard',
      options: ['urban_hazard', 'olive_tactical', 'arctic_checkpoint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrierWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.80,
      min: 1.30,
      max: 2.40,
      step: 0.10
    },
    hasSideBeacons: {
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
      label: 'Urban Hazard Roadblock',
      values: { colorway: 'urban_hazard', accentColor: '', barrierWidth: 1.80, hasSideBeacons: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Barricade',
      values: { colorway: 'olive_tactical', accentColor: '', barrierWidth: 1.30, hasSideBeacons: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Checkpoint Barrier',
      values: { colorway: 'urban_hazard', accentColor: '', barrierWidth: 2.40, hasSideBeacons: true, openAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Alert Checkpoint',
      values: { colorway: 'arctic_checkpoint', accentColor: '#FF9E2C', barrierWidth: 1.80, hasSideBeacons: true, openAmount: 0.9, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Deployed Olive Blast Wall',
      values: { colorway: 'olive_tactical', accentColor: '#00E5FF', barrierWidth: 2.10, hasSideBeacons: false, openAmount: 1.0, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'tactical_sandbag_stack',
    'roadblock_spike_strip',
    'portable_floodlight_tower',
    'armored_checkpoint_booth'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeTaperedTube, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['urban_hazard', 'olive_tactical', 'arctic_checkpoint'], 'urban_hazard');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrierWidth = clamp(options.barrierWidth, 1.30, 2.40, 1.80);
  const hasSideBeacons = options.hasSideBeacons !== undefined ? Boolean(options.hasSideBeacons) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrierWidth, hasSideBeacons, openAmount, nightMode, scale: scaleVal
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
    urban_hazard: {
      concrete: '#7E858E',
      armor: '#4A525D',
      steel: '#333942',
      trim: '#E5A823',
      rubber: '#2B2F36',
      beacon: '#FF9E2C',
      stripeBg: '#2A2E34',
      stripeFg: '#F2B82E'
    },
    olive_tactical: {
      concrete: '#777B72',
      armor: '#4F5D46',
      steel: '#323834',
      trim: '#B89B58',
      rubber: '#282C2A',
      beacon: '#FF5A36',
      stripeBg: '#2F362C',
      stripeFg: '#D8B458'
    },
    arctic_checkpoint: {
      concrete: '#9CA6B0',
      armor: '#5C6C7D',
      steel: '#353F4B',
      trim: '#D95338',
      rubber: '#2A3038',
      beacon: '#00E5FF',
      stripeBg: '#2B343E',
      stripeFg: '#E66745'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.urban_hazard;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const w = barrierWidth * S;
  const dBot = 0.68 * S;
  const dMid = 0.46 * S;
  const dTop = 0.32 * S;
  const padH = 0.045 * S;
  const bodyH = 0.86 * S;
  const topBayH = 0.105 * S;
  const bayW = Math.max(0.68 * S, w - 0.38 * S);
  const shieldW = Math.max(0.76 * S, w - 0.34 * S);
  const shieldDepth = dTop + 0.09 * S;
  const shieldThick = 0.056 * S;
  const shieldHingeY = padH + bodyH - 0.010 * S + topBayH;
  const shieldHingeZ = -dTop * 0.5 + 0.015 * S;
  const slopeAngle = Math.atan2((dMid - dTop) * 0.5, bodyH * 0.58);
  const L = strictLayout({
    S, w, dBot, dMid, dTop, padH, bodyH, topBayH,
    bayW, shieldW, shieldDepth, shieldThick,
    shieldHingeY, shieldHingeZ, slopeAngle, hasSideBeacons
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.25, 2.65, 2.52);
  const weatherMode = roleProfile.weatheringPreset || 'subtle';

  const matConcrete = makeMat('mat_barrier_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: weatherMode
  });
  const matArmor = makeMat('mat_barrier_armor', 'primary_surface', {
    color: pal.armor, roughness: 0.44, metalness: 0.24,
    microTexture: true, microKind: 'panel_lines', weathering: weatherMode
  });
  const matSteel = makeMat('mat_barrier_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matTrim = makeMat('mat_barrier_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.46, metalness: 0.14
  });
  const matRubber = makeMat('mat_barrier_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_barrier_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.56, depthWrite: false
  });
  const matBeacon = makeMat('mat_barrier_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.urban_hazard;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_barrier_concrete) matByName.mat_barrier_concrete.color.set(p.concrete);
    if (matByName.mat_barrier_armor) matByName.mat_barrier_armor.color.set(p.armor);
    if (matByName.mat_barrier_steel) matByName.mat_barrier_steel.color.set(p.steel);
    if (matByName.mat_barrier_trim) matByName.mat_barrier_trim.color.set(p.trim);
    if (matByName.mat_barrier_rubber) matByName.mat_barrier_rubber.color.set(p.rubber);
    if (matByName.mat_barrier_beacon) {
      matByName.mat_barrier_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_barrier_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_barrier_beacon, bHex, 1.55);
    }
  });

  // 1. Primary: Heavy Jersey concrete barrier core + rubber foot pads
  const jerseyProfile = [
    [-L.dBot * 0.5, 0],
    [L.dBot * 0.5, 0],
    [L.dBot * 0.5, L.bodyH * 0.24],
    [L.dMid * 0.5, L.bodyH * 0.42],
    [L.dTop * 0.5, L.bodyH],
    [-L.dTop * 0.5, L.bodyH],
    [-L.dMid * 0.5, L.bodyH * 0.42],
    [-L.dBot * 0.5, L.bodyH * 0.24]
  ];
  const coreGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    jerseyProfile, L.w - 0.044 * S, 0.020 * S,
    { axis: 'x', cornerRadius: 0.022 * S, bevelSegments: 2 }
  ));
  const concreteCore = markNamedPart(makeMesh('barrier_concrete_core', coreGeo, matConcrete));
  concreteCore.position.set(0, L.padH - 0.008 * S, 0);
  animGroup.add(concreteCore);
  coreGeo.dispose();

  const padW = Math.min(0.32 * S, L.w * 0.20);
  const padGeo = makeRoundedBox(padW, L.padH, L.dBot + 0.036 * S, 0.012 * S, 2, smoothVal);
  const padPositions = [-L.w * 0.36, 0, L.w * 0.36];
  const padTags = ['l', 'c', 'r'];
  for (let i = 0; i < padPositions.length; i++) {
    const pad = makeMesh(`barrier_foot_pad_${padTags[i]}`, padGeo, matRubber);
    pad.position.set(padPositions[i], L.padH * 0.5, 0);
    animGroup.add(pad);
  }
  padGeo.dispose();

  // 2. Recessed Top Utility Bay + Tactical Sensor Core
  const bayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.bayW, L.topBayH, L.dTop + 0.016 * S, 0.042 * S, L.topBayH * 0.68, 0.010 * S, { upAxis: '+y' }
  ));
  const topBay = markNamedPart(makeMesh('barrier_top_bay', bayGeo, matSteel));
  topBay.position.set(0, L.padH + L.bodyH - 0.010 * S + L.topBayH * 0.5, 0);
  animGroup.add(topBay);
  bayGeo.dispose();

  const commsGeo = makeRoundedBox(L.bayW * 0.46, L.topBayH * 0.46, L.dTop * 0.56, 0.010 * S, 2, smoothVal);
  const commsCore = makeMesh('barrier_comms_core', commsGeo, matArmor);
  commsCore.position.set(0, L.padH + L.bodyH - 0.010 * S + L.topBayH * 0.48, 0);
  animGroup.add(commsCore);
  commsGeo.dispose();

  const ledGeo = makeRoundedBox(L.bayW * 0.32, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.4);
  const statusLed = markNamedPart(makeMesh('barrier_status_led', ledGeo, matBeacon, false));
  statusLed.position.set(0, L.padH + L.bodyH - 0.010 * S + L.topBayH * 0.72, L.dTop * 0.14);
  animGroup.add(statusLed);
  ledGeo.dispose();

  const finGeo = makeRoundedBox(0.022 * S, L.topBayH * 0.40, L.dTop * 0.48, 0.005 * S, 1, 2.4);
  for (const [idx, sx] of [-1, 1].entries()) {
    const fin = makeMesh(`barrier_bay_fin_${idx + 1}`, finGeo, matTrim);
    fin.position.set(sx * (L.bayW * 0.31), L.padH + L.bodyH - 0.010 * S + L.topBayH * 0.46, 0);
    animGroup.add(fin);
  }
  finGeo.dispose();

  // 3. Secondary: Front & Rear Bolted Ballistic Armor Skirt Plates + Bolts
  const plateW = L.w * 0.78;
  const plateH = L.bodyH * 0.46;
  const plateD = 0.044 * S;
  const plateY = L.padH - 0.008 * S + L.bodyH * 0.68;
  const slopeMidZ = (L.dMid * 0.5 + L.dTop * 0.5) * 0.5;
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW, plateH, plateD, 0.012 * S, 2, smoothVal));

  const frontPlate = markNamedPart(makeMesh('barrier_armor_front', plateGeo, matArmor));
  frontPlate.position.set(0, plateY, slopeMidZ + 0.014 * S);
  frontPlate.rotation.x = -L.slopeAngle;
  animGroup.add(frontPlate);

  const rearPlate = markNamedPart(makeMesh('barrier_armor_rear', plateGeo, matArmor));
  rearPlate.position.set(0, plateY, -(slopeMidZ + 0.014 * S));
  rearPlate.rotation.x = L.slopeAngle;
  animGroup.add(rearPlate);
  plateGeo.dispose();

  const rBolt = 0.016 * S;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.020 * S, 6);
  boltGeo.rotateX(Math.PI / 2);
  const boltX = plateW * 0.44;
  const boltY = plateH * 0.36;
  for (const [pTag, hostPlate, zDir] of [['f', frontPlate, 1], ['b', rearPlate, -1]]) {
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const bolt = makeMesh(`barrier_bolt_${pTag}_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matSteel);
        bolt.position.set(sx * boltX, sy * boltY, zDir * (plateD * 0.5 + 0.004 * S));
        hostPlate.add(bolt);
      }
    }
  }
  boltGeo.dispose();

  // 4. Interlocking Steel End-Cap Bumpers & Front Tow Shackles
  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.bodyH * 0.66, L.dMid + 0.02 * S, 0.014 * S, 2, smoothVal));
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.14 * S, 0.12 * S, 0.010 * S, 1, 2.6));
  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.064 * S, 0.055 * S, 0.010 * S, 1, 2.5));
  const shackleGeo = new THREE.TorusGeometry(0.044 * S, 0.012 * S, 8, 14);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const endCap = markNamedPart(makeMesh(`barrier_endcap_${tag}`, endCapGeo, matSteel));
    endCap.position.set(sx * (L.w * 0.5 - 0.018 * S), L.padH + L.bodyH * 0.36, 0);
    animGroup.add(endCap);

    const lug = makeMesh(`barrier_interlock_lug_${tag}`, lugGeo, matTrim);
    lug.position.set(sx * (L.w * 0.5 + 0.022 * S), L.padH + L.bodyH * 0.34, 0);
    animGroup.add(lug);

    const clevis = makeMesh(`barrier_tow_clevis_${tag}`, clevisGeo, matSteel);
    clevis.position.set(sx * (L.w * 0.30), L.padH + L.bodyH * 0.14, L.dBot * 0.5 + 0.012 * S);
    animGroup.add(clevis);

    const shackle = makeMesh(`barrier_tow_shackle_${tag}`, shackleGeo, matTrim);
    shackle.rotation.x = Math.PI * 0.38;
    shackle.position.set(sx * (L.w * 0.30), L.padH + L.bodyH * 0.11, L.dBot * 0.5 + 0.042 * S);
    animGroup.add(shackle);
  }
  endCapGeo.dispose();
  lugGeo.dispose();
  clevisGeo.dispose();
  shackleGeo.dispose();

  // 5. Rear Diagonal Stabilizer Braces & Anchor Footplates (Back-3/4 Hero Silhouette)
  const anchorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.048 * S, 0.18 * S, 0.010 * S, 2, smoothVal));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bx = sx * (L.w * 0.31);
    const anchorZ = -(L.dBot * 0.5 + 0.14 * S);

    const anchorPad = makeMesh(`barrier_rear_anchor_${tag}`, anchorGeo, matSteel);
    anchorPad.position.set(bx, 0.024 * S, anchorZ);
    animGroup.add(anchorPad);

    makeStrutBetween(
      `barrier_rear_brace_${tag}`,
      [bx, L.padH + L.bodyH * 0.62, -(slopeMidZ - 0.015 * S)],
      [bx, 0.032 * S, anchorZ],
      [0.024 * S, 0.028 * S],
      matSteel,
      { embed: 0.020 * S, radialSeg: 8, parent: animGroup }
    );
  }
  anchorGeo.dispose();

  // 6. Hinged Deployable Ballistic Blast Shield (lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.shieldHingeY, L.shieldHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const rHinge = 0.026 * S;
  const hingeGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.11 * S, 10);
  hingeGeo.rotateZ(Math.PI / 2);
  for (const sx of [-1, 1]) {
    const hinge = makeMesh(`barrier_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matSteel);
    hinge.position.set(sx * (L.shieldW * 0.34), 0, 0);
    lidOffset.add(hinge);
  }
  hingeGeo.dispose();

  const shieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.shieldW, L.shieldThick, L.shieldDepth, 0.014 * S, 2, smoothVal
  ));
  const blastShield = markNamedPart(makeMesh('barrier_blast_shield', shieldGeo, matArmor));
  blastShield.position.set(0, L.shieldThick * 0.5 + 0.006 * S, L.shieldDepth * 0.5 - 0.015 * S);
  lidOffset.add(blastShield);
  shieldGeo.dispose();

  const viewportW = L.shieldW * 0.34;
  const viewportD = L.shieldDepth * 0.32;
  const viewportFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    viewportW, 0.024 * S, viewportD, 0.026 * S, 0.014 * S, 0.006 * S, { upAxis: '+y' }
  ));
  const viewportFrame = makeMesh('barrier_shield_viewport', viewportFrameGeo, matSteel);
  viewportFrame.position.set(0, L.shieldThick + 0.012 * S, L.shieldDepth * 0.52);
  lidOffset.add(viewportFrame);
  viewportFrameGeo.dispose();

  const viewportGlassGeo = makeRoundedBox(viewportW - 0.056 * S, 0.010 * S, viewportD - 0.056 * S, 0.003 * S, 1, 2.2);
  const viewportGlass = makeMesh('barrier_viewport_glass', viewportGlassGeo, matGlass, false);
  viewportGlass.position.set(0, L.shieldThick + 0.014 * S, L.shieldDepth * 0.52);
  lidOffset.add(viewportGlass);
  viewportGlassGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.024 * S, L.shieldDepth * 0.82, 0.008 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`barrier_shield_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matTrim);
    rib.position.set(sx * (L.shieldW * 0.34), L.shieldThick + 0.012 * S, L.shieldDepth * 0.48);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.028 * S, 0.036 * S, 0.008 * S, 1, 2.5));
  const latch = makeMesh('barrier_shield_latch', latchGeo, matTrim);
  latch.position.set(0, L.shieldThick * 0.5 + 0.006 * S, L.shieldDepth - 0.004 * S);
  lidOffset.add(latch);
  latchGeo.dispose();

  // 7. High-Contrast Hazard Chevron & Stencil Decals
  const matFrontDecal = makeCanvasDecal('mat_barrier_front_decal', (ctx2d, cw, ch) => {
    ctx2d.fillStyle = pal.stripeBg;
    ctx2d.fillRect(0, 0, cw, ch);
    ctx2d.fillStyle = pal.stripeFg;
    const stripeW = 36;
    for (let x = -ch; x < cw + ch; x += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, ch);
      ctx2d.lineTo(x + stripeW, ch);
      ctx2d.lineTo(x + stripeW + ch * 0.65, 0);
      ctx2d.lineTo(x + ch * 0.65, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1D2127';
    ctx2d.fillRect(cw * 0.16, ch * 0.24, cw * 0.68, ch * 0.52);
    ctx2d.strokeStyle = pal.stripeFg;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(cw * 0.16 + 4, ch * 0.24 + 4, cw * 0.68 - 8, ch * 0.52 - 8);
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SEC-04 // HALT', cw * 0.5, ch * 0.52, cw * 0.60);
  }, { width: 512, height: 160, roughness: 0.42, metalness: 0.10 });

  mountSurfaceDecal('barrier_front_stencil', frontPlate, matFrontDecal, [plateW * 0.78, plateH * 0.68], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: frontPlate
  });

  const matRearDecal = makeCanvasDecal('mat_barrier_rear_decal', (ctx2d, cw, ch) => {
    ctx2d.fillStyle = pal.stripeBg;
    ctx2d.fillRect(0, 0, cw, ch);
    ctx2d.strokeStyle = pal.stripeFg;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, cw - 20, ch - 20);
    ctx2d.fillStyle = pal.stripeFg;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION: BLAST SHIELD', cw * 0.5, ch * 0.5, cw - 48);
  }, { width: 512, height: 128, roughness: 0.46, metalness: 0.08 });

  mountSurfaceDecal('barrier_rear_stencil', rearPlate, matRearDecal, [plateW * 0.72, plateH * 0.54], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: rearPlate
  });

  // 8. Structure Knob: Twin Shoulder-Mounted Armored Strobe Beacons + Asymmetric Whip Antenna
  if (L.hasSideBeacons) {
    const rBeacon = 0.048 * S;
    const beaconBaseY = L.padH + L.bodyH - 0.012 * S;
    const beaconBaseGeo = makeLatheProfile([
      [0, 0],
      [rBeacon * 1.24, 0],
      [rBeacon * 1.18, 0.032 * S],
      [rBeacon * 0.96, 0.052 * S],
      [0, 0.052 * S]
    ], 12);
    const beaconCoreGeo = makeLatheProfile([
      [0, 0],
      [rBeacon * 0.58, 0],
      [rBeacon * 0.52, 0.056 * S],
      [rBeacon * 0.32, 0.078 * S],
      [0, 0.082 * S]
    ], 10);
    const beaconDomeGeo = makeLatheProfile([
      [0, 0],
      [rBeacon * 0.90, 0],
      [rBeacon * 0.88, 0.052 * S],
      [rBeacon * 0.68, 0.088 * S],
      [rBeacon * 0.34, 0.106 * S],
      [0, 0.112 * S]
    ], 12);

    const cagePtsA = [
      [-rBeacon * 1.15, 0.025 * S, 0],
      [-rBeacon * 1.12, 0.115 * S, 0],
      [0, 0.165 * S, 0],
      [rBeacon * 1.12, 0.115 * S, 0],
      [rBeacon * 1.15, 0.025 * S, 0]
    ];
    const cageGeo = makeTaperedTube(cagePtsA, 0.008 * S, 12, 6);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const bx = sx * (L.w * 0.5 - 0.075 * S);

      const bBase = markNamedPart(makeMesh(`barrier_beacon_base_${tag}`, beaconBaseGeo, matSteel));
      bBase.position.set(bx, beaconBaseY, 0);
      animGroup.add(bBase);

      const bCore = makeMesh(`barrier_beacon_core_${tag}`, beaconCoreGeo, matBeacon, false);
      bCore.position.set(bx, beaconBaseY + 0.046 * S, 0);
      animGroup.add(bCore);

      const bDome = makeMesh(`barrier_beacon_dome_${tag}`, beaconDomeGeo, matGlass, false);
      bDome.position.set(bx, beaconBaseY + 0.044 * S, 0);
      animGroup.add(bDome);

      const cage1 = makeMesh(`barrier_beacon_cage_${tag}_1`, cageGeo, matSteel);
      cage1.position.set(bx, beaconBaseY, 0);
      animGroup.add(cage1);

      const cage2 = makeMesh(`barrier_beacon_cage_${tag}_2`, cageGeo, matSteel);
      cage2.position.set(bx, beaconBaseY, 0);
      cage2.rotation.y = Math.PI / 2;
      animGroup.add(cage2);
    }
    beaconBaseGeo.dispose();
    beaconCoreGeo.dispose();
    beaconDomeGeo.dispose();
    cageGeo.dispose();

    // Asymmetric focal detail: left-shoulder tactical comms whip antenna
    const antX = L.w * 0.5 - 0.068 * S;
    const antZ = -L.dTop * 0.36;
    const antPts = [
      [antX, beaconBaseY + 0.01 * S, antZ],
      [antX + 0.012 * S, beaconBaseY + 0.24 * S, antZ - 0.025 * S],
      [antX + 0.026 * S, beaconBaseY + 0.48 * S, antZ - 0.068 * S]
    ];
    const antGeo = makeTaperedTube(antPts, [0.011 * S, 0.007 * S, 0.004 * S], 10, 6);
    const antMesh = markNamedPart(makeMesh('barrier_comms_antenna', antGeo, matSteel));
    animGroup.add(antMesh);
    antGeo.dispose();

    const rAntTip = 0.014 * S;
    const antTipGeo = new THREE.SphereGeometry(rAntTip, 8, 6);
    const antTip = makeMesh('barrier_antenna_tip', antTipGeo, matBeacon, false);
    antTip.position.set(antX + 0.026 * S, beaconBaseY + 0.48 * S, antZ - 0.068 * S);
    animGroup.add(antTip);
    antTipGeo.dispose();
  }

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.padH + L.bodyH + L.topBayH * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.shieldThick + 0.024 * S, L.shieldDepth * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.w * 0.30, L.padH + 0.02 * S, L.dBot * 0.5 + 0.08 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [-L.w * 0.30, L.padH + 0.02 * S, L.dBot * 0.5 + 0.08 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_barrier_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_blast_shield',
    type: 'box',
    parentNode: lidOffset,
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