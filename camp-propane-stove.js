// Asset: camp_propane_stove | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Dual-burner folding camp propane stove with clamshell lid, folding windscreens, and side regulator tank.

export const meta = {
  id: 'camp_propane_stove',
  name: 'Camp Propane Stove',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'cooking_station', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'stove', 'propane', 'cooking', 'prop', 'survival'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left burner grate center for skillets, kettles, or camp cookware',
    slot_2: 'Right burner grate center for pots, mugs, or coffee percolators',
    interior_socket: 'Center of cooking deck for griddles or flame VFX',
    top_stack: 'Top center of closed stove lid for stacking compact camp gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ranger_green',
      options: ['ranger_green', 'vintage_crimson', 'expedition_ochre']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stoveWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.46,
      max: 0.72,
      step: 0.02
    },
    hasPropaneTank: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.9,
      min: 0.0,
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Ranger Camp Stove',
      values: { colorway: 'ranger_green', accentColor: '', stoveWidth: 0.56, hasPropaneTank: true, openAmount: 0.9, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Folded Carry Suitcase',
      values: { colorway: 'vintage_crimson', accentColor: '', stoveWidth: 0.46, hasPropaneTank: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Expedition Basecamp Grill',
      values: { colorway: 'expedition_ochre', accentColor: '', stoveWidth: 0.72, hasPropaneTank: true, openAmount: 1.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Campfire Burners',
      values: { colorway: 'ranger_green', accentColor: '#00E5FF', stoveWidth: 0.60, hasPropaneTank: true, openAmount: 0.95, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Compact Stove (No Tank)',
      values: { colorway: 'vintage_crimson', accentColor: '#FF9E2C', stoveWidth: 0.52, hasPropaneTank: false, openAmount: 0.75, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'cast_iron_camping_skillet',
    'enamel_camp_coffee_pot',
    'camping_propane_lantern',
    'folding_camp_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ranger_green', 'vintage_crimson', 'expedition_ochre'], 'ranger_green');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stoveWidth = clamp(options.stoveWidth, 0.46, 0.72, 0.56);
  const hasPropaneTank = options.hasPropaneTank !== undefined ? Boolean(options.hasPropaneTank) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.9);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, stoveWidth, hasPropaneTank, openAmount, nightMode, scale: scaleVal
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
    ranger_green:     { body: '#2E6F40', drip: '#BCC6D1', grate: '#C8D2DC', iron: '#353C45', brass: '#D4A24C', tank: '#265938', accent: '#D6453A', flame: '#00E5FF' },
    vintage_crimson:  { body: '#B5383E', drip: '#C6CFD8', grate: '#D0D8E0', iron: '#343A42', brass: '#DCAA4A', tank: '#D9C7A6', accent: '#E89B2D', flame: '#00E5FF' },
    expedition_ochre: { body: '#C6882E', drip: '#B6C0CA', grate: '#C2CCD6', iron: '#39404A', brass: '#D6A648', tank: '#2B5B63', accent: '#C93B4B', flame: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.ranger_green;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const caseW = stoveWidth * S;
  const caseD = 0.34 * S;
  const footH = 0.024 * S;
  const baseH = 0.092 * S;
  const lidH = 0.044 * S;
  const rimY = footH + baseH;
  const cavityDepth = baseH * 0.62;
  const cavityFloorY = rimY - cavityDepth;
  const lidHingeY = rimY;
  const lidHingeZ = -caseD * 0.5;
  const burnerOffsetX = caseW * 0.255;
  const rBurner = 0.052 * S;
  const burnerTopY = rimY - 0.015 * S;
  const grateY = rimY + 0.002 * S;
  const rKnob = 0.020 * S;
  const rTank = 0.048 * S;
  const tankLen = 0.196 * S;
  const tankX = caseW * 0.5 + 0.096 * S + rTank * 0.92;
  const tankZ = 0.010 * S;
  const rGauge = 0.021 * S;
  const wingOpenRatio = clamp((openAmount - 0.35) / 0.55, 0.0, 1.0, 0.0);
  const wingReach = Math.min(caseW * 0.39, caseD * 0.66);
  const wingSpanZ = caseD * 0.76;

  const L = strictLayout({
    S, caseW, caseD, footH, baseH, lidH, rimY, cavityDepth, cavityFloorY,
    lidHingeY, lidHingeZ, burnerOffsetX, rBurner, burnerTopY, grateY,
    rKnob, rTank, tankLen, tankX, tankZ, rGauge, wingOpenRatio, wingReach, wingSpanZ
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const matBody = makeMat('mat_stove_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.18, hdrMetalness: 0.36,
    clearcoat: 0.24, clearcoatRoughness: 0.28, weathering: 'subtle'
  });
  const matDripPan = makeMat('mat_stove_drip_pan', 'secondary_trim', {
    color: pal.drip, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matGrate = makeMat('mat_stove_grate', 'metal_hardware', {
    color: pal.grate, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_stove_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.78, metalness: 0.10, microTexture: true, microKind: 'rubber'
  });
  const matBrass = makeMat('mat_stove_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matTank = makeMat('mat_stove_tank', 'primary_surface', {
    color: pal.tank, roughness: 0.48, metalness: 0.14, hdrMetalness: 0.30, weathering: 'subtle'
  });
  const matAccent = makeMat('mat_stove_accent', 'secondary_trim', {
    color: pal.accent, roughness: 0.36, metalness: 0.16
  });
  const matFlame = makeMat('mat_stove_flame', 'emissive_core', {
    color: flameHex, roughness: 0.12, metalness: 0.04,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.85 : 0.22,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.22,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matGaugeGlass = makeMat('mat_gauge_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.34, depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ranger_green;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_stove_body) matByName.mat_stove_body.color.set(p.body);
    if (matByName.mat_stove_drip_pan) matByName.mat_stove_drip_pan.color.set(p.drip);
    if (matByName.mat_stove_grate) matByName.mat_stove_grate.color.set(p.grate);
    if (matByName.mat_stove_iron) matByName.mat_stove_iron.color.set(p.iron);
    if (matByName.mat_stove_brass) matByName.mat_stove_brass.color.set(p.brass);
    if (matByName.mat_stove_tank) matByName.mat_stove_tank.color.set(p.tank);
    if (matByName.mat_stove_accent) matByName.mat_stove_accent.color.set(p.accent);
    if (matByName.mat_stove_flame) {
      matByName.mat_stove_flame.color.set(fHex);
      setDayEmissive(matByName.mat_stove_flame, fHex, 0.22);
      setNightEmissive(matByName.mat_stove_flame, fHex, 1.85);
    }
  });

  // 1. Primary lower stove tub (hollow cavity via +y recessed panel) & stainless drip pan
  const baseGeo = makeRecessedPanel(L.caseW, L.baseH, L.caseD, 0.026 * S, L.cavityDepth, 0.011 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('stove_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const dripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caseW - 0.064 * S, 0.010 * S, L.caseD - 0.064 * S, 0.003 * S, 1, smoothVal));
  const dripPan = markNamedPart(makeMesh('stove_drip_pan', dripGeo, matDripPan));
  dripPan.position.set(0, L.cavityFloorY + 0.005 * S, 0);
  animGroup.add(dripPan);
  dripGeo.dispose();

  // 2. Corner rubberized anti-slip feet & side bumper trim
  const footGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.028 * S, 0.007 * S],
    [0.021 * S, L.footH], [0.018 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`stove_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.caseW * 0.5 - 0.048 * S), 0, sz * (L.caseD * 0.5 - 0.046 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.018 * S, L.caseD * 0.72, 0.004 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const sideRib = makeMesh(`stove_side_bumper_${sx > 0 ? 'l' : 'r'}`, sideRibGeo, matIron);
    sideRib.position.set(sx * (L.caseW * 0.5 + 0.003 * S), L.footH + L.baseH * 0.28, 0);
    animGroup.add(sideRib);
  }
  sideRibGeo.dispose();

  // 3. Rear hinge knuckles & rear carry handle (back-3/4 visual polish)
  const knuckleGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.056 * S, 10);
  knuckleGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`rear_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matGrate);
    knuckle.position.set(sx * L.caseW * 0.31, L.lidHingeY, L.lidHingeZ - 0.004 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const handleHalfW = 0.072 * S;
  const handleY = L.footH + L.baseH * 0.46;
  const handleZ = -L.caseD * 0.5;
  const handleCurveGeo = makeTaperedTube([
    [-handleHalfW, handleY, handleZ + 0.008 * S],
    [-handleHalfW, handleY, handleZ - 0.028 * S],
    [handleHalfW, handleY, handleZ - 0.028 * S],
    [handleHalfW, handleY, handleZ + 0.008 * S]
  ], 0.0055 * S, 18, 8);
  const rearHandle = markNamedPart(makeMesh('rear_carry_handle', handleCurveGeo, matGrate));
  animGroup.add(rearHandle);
  handleCurveGeo.dispose();

  const gripGeo = makeRoundedBox(handleHalfW * 1.15, 0.020 * S, 0.020 * S, 0.008 * S, 2, 2.3);
  const rearGrip = makeMesh('rear_handle_grip', gripGeo, matIron);
  rearGrip.position.set(0, handleY, handleZ - 0.028 * S);
  animGroup.add(rearGrip);
  gripGeo.dispose();

  // 4. Front control panel, rotatable burner knobs, piezo igniter & front clasp latches
  const panelW = L.caseW * 0.78;
  const panelH = L.baseH * 0.54;
  const panelGeo = bakeConvexEdgeHighlight(makeRoundedBox(panelW, panelH, 0.014 * S, 0.004 * S, 1, 2.5));
  const controlPanel = markNamedPart(makeMesh('front_control_panel', panelGeo, matIron));
  controlPanel.position.set(0, L.footH + L.baseH * 0.50, L.caseD * 0.5 + 0.004 * S);
  animGroup.add(controlPanel);
  panelGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0], [L.rKnob * 0.65, 0], [L.rKnob * 0.72, 0.008 * S],
    [L.rKnob, 0.010 * S], [L.rKnob, 0.022 * S], [L.rKnob * 0.86, 0.025 * S], [0, 0.025 * S]
  ], 16);
  knobGeo.rotateX(Math.PI * 0.5);
  const knobFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rKnob * 1.75, 0.008 * S, 0.011 * S, 0.003 * S, 1, 2.4));
  const collarGeo = new THREE.CylinderGeometry(L.rKnob * 1.15, L.rKnob * 1.22, 0.006 * S, 14);
  collarGeo.rotateX(Math.PI * 0.5);

  for (const [side, sx] of [['l', -1], ['r', 1]]) {
    const kx = sx * L.burnerOffsetX;
    const ky = L.footH + L.baseH * 0.52;
    const kz = L.caseD * 0.5 + 0.011 * S;
    const bezel = makeMesh(`knob_bezel_${side}`, collarGeo, matBrass);
    bezel.position.set(kx, ky, kz);
    animGroup.add(bezel);

    const knobPivot = markNamedPart(mountPivotAtLocal(`knob_${side}_pivot`, animGroup, [kx, ky, kz + 0.002 * S], {
      role: 'burner_valve_knob',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-180, 180] }
    }));
    const knobOffset = makeOffsetGroup(knobPivot, `knob_${side}_offset`, { rot: [0, 0, nightMode ? 0.85 * sx : 0] });
    const kMesh = makeMesh(`burner_knob_${side}`, knobGeo, matAccent);
    knobOffset.add(kMesh);
    const kFin = makeMesh(`burner_knob_fin_${side}`, knobFinGeo, matIron);
    kFin.position.set(0, 0, 0.023 * S);
    knobOffset.add(kFin);
  }
  knobGeo.dispose(); knobFinGeo.dispose(); collarGeo.dispose();

  const igniterCollarGeo = new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.010 * S, 12);
  igniterCollarGeo.rotateX(Math.PI * 0.5);
  const igniterCollar = makeMesh('piezo_igniter_collar', igniterCollarGeo, matGrate);
  igniterCollar.position.set(0, L.footH + L.baseH * 0.58, L.caseD * 0.5 + 0.012 * S);
  animGroup.add(igniterCollar);
  igniterCollarGeo.dispose();

  const igniterBtnGeo = new THREE.CylinderGeometry(0.010 * S, 0.011 * S, 0.012 * S, 12);
  igniterBtnGeo.rotateX(Math.PI * 0.5);
  const igniterBtn = markNamedPart(makeMesh('piezo_igniter_btn', igniterBtnGeo, matAccent));
  igniterBtn.position.set(0, L.footH + L.baseH * 0.58, L.caseD * 0.5 + 0.019 * S);
  animGroup.add(igniterBtn);
  igniterBtnGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.032 * S, 0.014 * S, 0.004 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const latch = makeMesh(`front_latch_${sx > 0 ? 'l' : 'r'}`, latchGeo, matGrate);
    latch.position.set(sx * (L.caseW * 0.43), L.rimY - 0.018 * S, L.caseD * 0.5 + 0.006 * S);
    animGroup.add(latch);
  }
  latchGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_stove_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAMP PRO 20K', w * 0.5, h * 0.5, w - 24);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.18 });
  mountSurfaceDecal('stove_front_nameplate', controlPanel, matBrandDecal, [0.115 * S, 0.024 * S], {
    face: '+z',
    offsetUV: [0, -0.012 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Twin burners, internal brass manifold tube, flame rings & chrome wire cooking grate
  const burnerBowlGeo = makeLatheProfile([
    [0, 0], [L.rBurner * 0.42, 0], [L.rBurner * 0.55, 0.016 * S],
    [L.rBurner * 0.96, 0.028 * S], [L.rBurner * 0.90, 0.036 * S], [0, 0.036 * S]
  ], 18);
  const burnerCapGeo = makeLatheProfile([
    [0, 0], [L.rBurner * 1.04, 0], [L.rBurner * 1.06, 0.008 * S],
    [L.rBurner * 0.88, 0.015 * S], [L.rBurner * 0.38, 0.017 * S], [0, 0.017 * S]
  ], 18);
  const flameRingGeo = new THREE.TorusGeometry(L.rBurner * 0.96, 0.0065 * S, 8, 22);
  flameRingGeo.rotateX(Math.PI * 0.5);

  for (const [side, sx] of [['l', -1], ['r', 1]]) {
    const bx = sx * L.burnerOffsetX;
    const bowl = markNamedPart(makeMesh(`burner_bowl_${side}`, burnerBowlGeo, matBrass));
    bowl.position.set(bx, L.cavityFloorY + 0.006 * S, 0);
    animGroup.add(bowl);

    const cap = makeMesh(`burner_cap_${side}`, burnerCapGeo, matIron);
    cap.position.set(bx, L.burnerTopY - 0.010 * S, 0);
    animGroup.add(cap);

    const flame = markNamedPart(makeMesh(`burner_flame_${side}`, flameRingGeo, matFlame, false));
    flame.position.set(bx, L.burnerTopY + 0.001 * S, 0);
    animGroup.add(flame);
  }
  burnerBowlGeo.dispose(); burnerCapGeo.dispose(); flameRingGeo.dispose();

  const manifoldY = L.cavityFloorY + 0.018 * S;
  const manifoldGeo = makeTaperedTube([
    [-L.burnerOffsetX, manifoldY, 0],
    [0, manifoldY, 0.035 * S],
    [L.burnerOffsetX, manifoldY, 0],
    [L.caseW * 0.5 - 0.010 * S, manifoldY + 0.008 * S, L.tankZ]
  ], 0.0065 * S, 18, 8);
  const manifoldMesh = makeMesh('brass_gas_manifold', manifoldGeo, matBrass);
  animGroup.add(manifoldMesh);
  manifoldGeo.dispose();

  // Cooking grate perimeter & burner spider bars
  const grateW = L.caseW - 0.056 * S;
  const grateD = L.caseD - 0.058 * S;
  const grateWireR = 0.0042 * S;
  const grateCorners = [
    [-grateW * 0.5, L.grateY, -grateD * 0.5],
    [grateW * 0.5, L.grateY, -grateD * 0.5],
    [grateW * 0.5, L.grateY, grateD * 0.5],
    [-grateW * 0.5, L.grateY, grateD * 0.5]
  ];
  for (let i = 0; i < 4; i++) {
    makeStrutBetween(`grate_frame_${i}`, grateCorners[i], grateCorners[(i + 1) % 4], grateWireR, matGrate, {
      embed: 0.002 * S, radialSeg: 8, parent: animGroup
    });
  }
  const grateRingGeo = new THREE.TorusGeometry(L.rBurner * 1.48, grateWireR * 0.92, 8, 22);
  grateRingGeo.rotateX(Math.PI * 0.5);
  for (const [side, sx] of [['l', -1], ['r', 1]]) {
    const bx = sx * L.burnerOffsetX;
    const gRing = makeMesh(`grate_ring_${side}`, grateRingGeo, matGrate);
    gRing.position.set(bx, L.grateY + 0.001 * S, 0);
    animGroup.add(gRing);

    makeStrutBetween(`grate_bar_z_${side}`, [bx, L.grateY - 0.001 * S, -grateD * 0.5], [bx, L.grateY - 0.001 * S, grateD * 0.5], grateWireR * 0.85, matGrate, {
      embed: 0.002 * S, radialSeg: 8, parent: animGroup
    });
  }
  grateRingGeo.dispose();

  for (const [idx, gz] of [[1, -grateD * 0.24], [2, 0], [3, grateD * 0.24]]) {
    makeStrutBetween(`grate_cross_x_${idx}`, [-grateW * 0.5, L.grateY + 0.002 * S, gz], [grateW * 0.5, L.grateY + 0.002 * S, gz], grateWireR * 0.82, matGrate, {
      embed: 0.002 * S, radialSeg: 8, parent: animGroup
    });
  }

  // 6. Hinged clamshell lid & folding windscreen wings
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-98, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * (Math.PI * 0.52), 0, 0] });

  const lidGeo = makeRecessedPanel(L.caseW, L.lidH, L.caseD, 0.022 * S, L.lidH * 0.72, 0.011 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('stove_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.caseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caseW * 0.76, 0.008 * S, 0.020 * S, 0.003 * S, 1, 2.4));
  for (const [rIdx, rz] of [[1, L.caseD * 0.26], [2, L.caseD * 0.50], [3, L.caseD * 0.74]]) {
    const rib = makeMesh(`lid_stiffener_rib_${rIdx}`, lidRibGeo, matBody);
    rib.position.set(0, L.lidH + 0.002 * S, rz);
    lidOffset.add(rib);
  }
  lidRibGeo.dispose();

  const strikerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.014 * S, 0.012 * S, 0.003 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const striker = makeMesh(`lid_latch_striker_${sx > 0 ? 'l' : 'r'}`, strikerGeo, matGrate);
    striker.position.set(sx * (L.caseW * 0.43), 0.010 * S, L.caseD + 0.004 * S);
    lidOffset.add(striker);
  }
  strikerGeo.dispose();

  const matLidBadge = makeCanvasDecal('mat_stove_lid_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TRAILMASTER', w * 0.5, h * 0.38, w - 32);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('DUAL PROPANE', w * 0.5, h * 0.70, w - 32);
  }, { width: 256, height: 112, roughness: 0.34, metalness: 0.22 });
  mountSurfaceDecal('stove_lid_emblem', lidMesh, matLidBadge, [0.165 * S, 0.068 * S], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.0075 * S,
    parent: lidOffset
  });

  // Folding windscreen wings inside lid (zero clipping when closed, swing forward when open)
  const wingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wingReach, 0.008 * S, L.wingSpanZ, 0.003 * S, 1, 2.5));
  for (const [side, sx] of [['l', -1], ['r', 1]]) {
    const wingPivot = markNamedPart(mountPivotAtLocal(`windscreen_${side}_pivot`, lidOffset, [
      sx * (L.caseW * 0.5 - 0.032 * S),
      L.lidH * 0.22,
      L.caseD * 0.5
    ], {
      role: 'windscreen_wing',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: side === 'l' ? { z: [-92, 0] } : { z: [0, 92] },
      defaultOpenRatio: L.wingOpenRatio
    }));
    const wingAngle = (side === 'l' ? -1 : 1) * L.wingOpenRatio * 1.48;
    const wingOffset = makeOffsetGroup(wingPivot, `windscreen_${side}_offset`, { rot: [0, 0, wingAngle] });
    const wingMesh = makeMesh(`windscreen_panel_${side}`, wingGeo, matDripPan);
    wingMesh.position.set(-sx * L.wingReach * 0.5, 0, 0);
    wingOffset.add(wingMesh);
  }
  wingGeo.dispose();

  // 7. Side-mounted 16oz propane canister, brass regulator, pressure gauge & curved supply tube
  let tankMesh = null;
  if (hasPropaneTank) {
    const regY = L.footH + L.baseH * 0.54;
    const regBodyGeo = makeLatheProfile([
      [0, 0], [0.015 * S, 0], [0.016 * S, 0.022 * S],
      [0.021 * S, 0.030 * S], [0.021 * S, 0.068 * S],
      [0.013 * S, 0.078 * S], [0.013 * S, 0.098 * S], [0, 0.098 * S]
    ], 14);
    regBodyGeo.rotateZ(-Math.PI * 0.5);
    const regBody = markNamedPart(makeMesh('propane_regulator', regBodyGeo, matBrass));
    regBody.position.set(L.caseW * 0.5 - 0.010 * S, regY, L.tankZ);
    animGroup.add(regBody);
    regBodyGeo.dispose();

    const gaugeX = L.caseW * 0.5 + 0.044 * S;
    const gaugeY = regY + 0.036 * S;
    makeStrutBetween('pressure_gauge_stem', [gaugeX, regY + 0.012 * S, L.tankZ], [gaugeX, gaugeY - L.rGauge * 0.75, L.tankZ], 0.006 * S, matBrass, {
      embed: 0.004 * S, radialSeg: 8, parent: animGroup
    });

    const gaugeCaseGeo = makeLatheProfile([
      [0, -0.008 * S], [L.rGauge, -0.008 * S], [L.rGauge * 1.04, 0],
      [L.rGauge * 1.04, 0.008 * S], [L.rGauge * 0.90, 0.011 * S], [0, 0.011 * S]
    ], 18);
    gaugeCaseGeo.rotateX(Math.PI * 0.5);
    const gaugeCase = markNamedPart(makeMesh('pressure_gauge_case', gaugeCaseGeo, matBrass));
    gaugeCase.position.set(gaugeX, gaugeY, L.tankZ);
    animGroup.add(gaugeCase);
    gaugeCaseGeo.dispose();

    const matGaugeDial = makeCanvasDecal('mat_pressure_gauge_dial', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#3B8C5A';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.34, Math.PI * 0.8, Math.PI * 1.65);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.34, Math.PI * 1.65, Math.PI * 2.2);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#252B33';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + w * 0.24, cy - h * 0.16);
      ctx2d.stroke();
      ctx2d.fillStyle = '#252B33';
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('PSI', cx, cy + h * 0.28, w * 0.5);
    }, { width: 128, height: 128, clipCircle: true, roughness: 0.30, metalness: 0.05 });
    mountSurfaceDecal('pressure_gauge_face', gaugeCase, matGaugeDial, [L.rGauge * 1.72, L.rGauge * 1.72], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0025 * S,
      parent: animGroup
    });

    const gaugeGlassGeo = new THREE.CylinderGeometry(L.rGauge * 0.88, L.rGauge * 0.88, 0.003 * S, 16);
    gaugeGlassGeo.rotateX(Math.PI * 0.5);
    const gaugeGlass = makeMesh('pressure_gauge_glass', gaugeGlassGeo, matGaugeGlass, false);
    gaugeGlass.position.set(gaugeX, gaugeY, L.tankZ + 0.013 * S);
    animGroup.add(gaugeGlass);
    gaugeGlassGeo.dispose();

    const tankGeo = makeLatheProfile([
      [0, 0], [L.rTank * 0.94, 0], [L.rTank, 0.010 * S],
      [L.rTank, L.tankLen * 0.76], [L.rTank * 0.90, L.tankLen * 0.87],
      [L.rTank * 0.56, L.tankLen * 0.96], [L.rTank * 0.28, L.tankLen], [0, L.tankLen]
    ], 22);
    tankMesh = markNamedPart(makeMesh('propane_canister', tankGeo, matTank));
    tankMesh.position.set(L.tankX, 0, L.tankZ);
    animGroup.add(tankMesh);
    tankGeo.dispose();

    const tankCollarGeo = makeLatheProfile([
      [0, 0], [L.rTank * 0.30, 0], [L.rTank * 0.32, 0.022 * S],
      [L.rTank * 0.22, 0.028 * S], [0, 0.028 * S]
    ], 14);
    const tankCollar = makeMesh('propane_tank_collar', tankCollarGeo, matBrass);
    tankCollar.position.set(L.tankX, L.tankLen - 0.004 * S, L.tankZ);
    animGroup.add(tankCollar);
    tankCollarGeo.dispose();

    const supplyTubeGeo = makeTaperedTube([
      [L.tankX, L.tankLen + 0.018 * S, L.tankZ],
      [L.tankX, L.tankLen + 0.040 * S, L.tankZ],
      [L.caseW * 0.5 + 0.088 * S, regY + 0.048 * S, L.tankZ],
      [L.caseW * 0.5 + 0.072 * S, regY, L.tankZ]
    ], 0.007 * S, 18, 8);
    const supplyTube = markNamedPart(makeMesh('propane_supply_tube', supplyTubeGeo, matBrass));
    animGroup.add(supplyTube);
    supplyTubeGeo.dispose();

    const matTankDecal = makeCanvasDecal('mat_propane_tank_label', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F2C14E';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#252B33';
      ctx2d.fillRect(0, 0, w, h * 0.30);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PROPANE', w * 0.5, h * 0.16, w - 16);
      ctx2d.fillStyle = '#B5383E';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.fillText('16 OZ FUEL', w * 0.5, h * 0.62, w - 16);
      ctx2d.fillStyle = '#252B33';
      ctx2d.font = 'bold 15px sans-serif';
      ctx2d.fillText('CAMPING GAS', w * 0.5, h * 0.86, w - 16);
    }, { width: 192, height: 192, roughness: 0.44, metalness: 0.08 });
    mountSurfaceDecal('propane_tank_label', tankMesh, matTankDecal, [L.rTank * 1.15, L.tankLen * 0.42], {
      face: '+z',
      offsetUV: [0, -0.010 * S],
      surfaceOffset: 0.0035 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  // 8. Sockets & Colliders
  addSocket('slot_1', animGroup, [-L.burnerOffsetX, L.grateY + 0.006 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.burnerOffsetX, L.grateY + 0.006 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.grateY + 0.006 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.006 * S, L.caseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseMesh, {
    name: 'col_stove_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_stove_lid',
    type: 'box',
    parentNode: lidOffset,
    layer: 'prop'
  });
  if (tankMesh) {
    addAutoCollider(tankMesh, {
      name: 'col_propane_tank',
      type: 'capsule',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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