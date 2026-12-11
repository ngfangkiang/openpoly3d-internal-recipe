// Asset: tactical_ration_crate | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'tactical_ration_crate',
  name: 'Tactical Ration Crate',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'stackable_top', 'customizable_colorway'],
  sceneTags: ['tactical', 'ration', 'crate', 'supply', 'container', 'survival', 'military', 'outdoor'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the interior ration bay for MRE packs, canteens, or survival pickups',
    top_stack: 'Top center of the closed lid for stacking additional crates or field gear',
    slot_1: 'Left interior compartment slot for ration pouches',
    slot_2: 'Right interior compartment slot for hydration canteens or medkits'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_drab',
      options: ['olive_drab', 'desert_tan', 'arctic_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crateWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.72,
      max: 1.16,
      step: 0.04
    },
    hasRationPacks: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Olive Field Ration Crate',
      values: { colorway: 'olive_drab', accentColor: '', crateWidth: 0.94, hasRationPacks: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Field Case',
      values: { colorway: 'arctic_slate', accentColor: '', crateWidth: 0.72, hasRationPacks: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Desert Supply Locker',
      values: { colorway: 'desert_tan', accentColor: '', crateWidth: 1.16, hasRationPacks: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Drop Beacon Crate',
      values: { colorway: 'arctic_slate', accentColor: '#00E5FF', crateWidth: 0.98, hasRationPacks: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Tactical Case',
      values: { colorway: 'desert_tan', accentColor: '#FF9E2C', crateWidth: 1.10, hasRationPacks: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'field_water_canteen',
    'tactical_medkit_case',
    'portable_camp_lantern',
    'military_fuel_jerrycan'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_drab', 'desert_tan', 'arctic_slate'], 'olive_drab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.72, 1.16, 0.94);
  const hasRationPacks = options.hasRationPacks !== undefined ? Boolean(options.hasRationPacks) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, crateWidth, hasRationPacks, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway,
    roleHint: 'industrial_heavy_hazard'
  });

  const PALETTES = {
    olive_drab:   { body: '#4D5D42', rubber: '#2B3036', steel: '#5B6570', brass: '#D4A24C', pouch: '#9E8B5C', canteen: '#3B6E4C', beacon: '#FF9E2C' },
    desert_tan:   { body: '#B59A72', rubber: '#332F2B', steel: '#545A62', brass: '#C9963B', pouch: '#6E7A56', canteen: '#7D6344', beacon: '#FF6B2B' },
    arctic_slate: { body: '#6D7E8C', rubber: '#272E36', steel: '#8B98A6', brass: '#D8B458', pouch: '#4C6478', canteen: '#395A75', beacon: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_drab;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const baseW = crateWidth * S;
  const baseH = 0.36 * S;
  const baseD = 0.54 * S;
  const footH = 0.038 * S;
  const lidH = 0.115 * S;
  const wallT = 0.054 * S;
  const cavityDepth = baseH * 0.74;
  const innerFloorY = footH + baseH - cavityDepth;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.60, 2.45);
  const L = strictLayout({
    S, baseW, baseH, baseD, footH, lidH, wallT, cavityDepth,
    innerFloorY, lidHingeY, lidHingeZ, innerW, innerD, smooth
  });

  const matBody = makeMat('mat_crate_body', 'primary_surface', {
    color: pal.body, roughness: 0.62, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matRubber = makeMat('mat_crate_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_crate_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_crate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matPouch = makeMat('mat_ration_pouch', 'cloth_accent', {
    color: pal.pouch, roughness: 0.48, metalness: 0.24,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matCanteen = makeMat('mat_ration_canteen', 'secondary_trim', {
    color: pal.canteen, roughness: 0.42, metalness: 0.06
  });
  const matBeacon = makeMat('mat_crate_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.12, metalness: 0.14,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_crate_body) matByName.mat_crate_body.color.set(p.body);
    if (matByName.mat_crate_rubber) matByName.mat_crate_rubber.color.set(p.rubber);
    if (matByName.mat_crate_steel) matByName.mat_crate_steel.color.set(p.steel);
    if (matByName.mat_crate_brass) matByName.mat_crate_brass.color.set(p.brass);
    if (matByName.mat_ration_pouch) matByName.mat_ration_pouch.color.set(p.pouch);
    if (matByName.mat_ration_canteen) matByName.mat_ration_canteen.color.set(p.canteen);
    if (matByName.mat_crate_beacon) {
      matByName.mat_crate_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_crate_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_crate_beacon, bHex, 1.40);
    }
  });

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('crate_base_tub', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, L.footH, 0.13 * S, 0.012 * S, 2, L.smooth));
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.baseH * 0.92, 0.068 * S, 0.014 * S, 2, L.smooth));
  const rRivet = 0.010 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const railGeo = makeRoundedBox(0.056 * S, L.footH * 0.72, L.baseD - 0.08 * S, 0.009 * S, 1, L.smooth);
    const rail = makeMesh(`crate_skid_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matRubber);
    rail.position.set(sx * (L.baseW * 0.5 - 0.08 * S), L.footH * 0.36, 0);
    animGroup.add(rail);
    railGeo.dispose();

    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const skid = makeMesh(`crate_skid_${tag}`, skidGeo, matRubber);
      skid.position.set(sx * (L.baseW * 0.5 - 0.068 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.068 * S));
      animGroup.add(skid);

      const bumper = makeMesh(`crate_corner_bumper_${tag}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.018 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.018 * S));
      animGroup.add(bumper);

      const rivet = makeMesh(`crate_corner_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.015 * S), L.footH + L.baseH * 0.84, sz * (L.baseD * 0.5 + 0.016 * S));
      animGroup.add(rivet);
    }

    const handleBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.052 * S, 0.036 * S, 0.006 * S, 1, L.smooth));
    const hY = L.footH + L.baseH * 0.56;
    const hZSpan = 0.095 * S;
    for (const sz of [-1, 1]) {
      const brk = makeMesh(`crate_handle_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, handleBracketGeo, matSteel);
      brk.position.set(sx * (L.baseW * 0.5 + 0.006 * S), hY, sz * hZSpan);
      animGroup.add(brk);
    }
    handleBracketGeo.dispose();

    const gripX = sx * (L.baseW * 0.5 + 0.038 * S);
    const gripY = hY - 0.022 * S;
    makeStrutBetween(`crate_handle_arm_f_${sx > 0 ? 'l' : 'r'}`, [sx * (L.baseW * 0.5 + 0.004 * S), hY, hZSpan], [gripX, gripY, hZSpan], 0.009 * S, matSteel, { parent: animGroup, embed: 0.008 * S });
    makeStrutBetween(`crate_handle_arm_b_${sx > 0 ? 'l' : 'r'}`, [sx * (L.baseW * 0.5 + 0.004 * S), hY, -hZSpan], [gripX, gripY, -hZSpan], 0.009 * S, matSteel, { parent: animGroup, embed: 0.008 * S });
    const gripBar = markNamedPart(makeStrutBetween(`crate_side_handle_${sx > 0 ? 'l' : 'r'}`, [gripX, gripY, -hZSpan], [gripX, gripY, hZSpan], 0.015 * S, matRubber, { parent: animGroup, embed: 0.004 * S }));
    gripBar.castShadow = true;
  }
  skidGeo.dispose(); bumperGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.baseH * 0.78, 0.020 * S, 0.007 * S, 1, L.smooth));
  const latchOffsetX = L.baseW * 0.27;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rib = makeMesh(`crate_wall_rib_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, ribGeo, matBody);
      rib.position.set(sx * latchOffsetX, L.footH + L.baseH * 0.48, sz * (L.baseD * 0.5 + 0.006 * S));
      animGroup.add(rib);
    }

    const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.056 * S, 0.026 * S, 0.007 * S, 1, L.smooth));
    const catchPlate = makeMesh(`crate_latch_catch_${sx > 0 ? 'l' : 'r'}`, catchGeo, matSteel);
    catchPlate.position.set(sx * latchOffsetX, L.lidHingeY - 0.044 * S, L.baseD * 0.5 + 0.010 * S);
    animGroup.add(catchPlate);
    catchGeo.dispose();

    const rHinge = 0.016 * S;
    const hingeProfile = [[0, -0.042 * S], [rHinge, -0.042 * S], [rHinge, 0.042 * S], [0, 0.042 * S]];
    const hingeGeo = makeLatheProfile(hingeProfile, 12);
    const hingeKnuckle = makeMesh(`crate_rear_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matSteel);
    hingeKnuckle.rotation.z = Math.PI * 0.5;
    hingeKnuckle.position.set(sx * latchOffsetX, L.lidHingeY, L.lidHingeZ - 0.008 * S);
    animGroup.add(hingeKnuckle);
    hingeGeo.dispose();

    const rearRing = makeMesh(`crate_rear_tie_ring_${sx > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(0.028 * S, 0.007 * S, 8, 12), matSteel);
    rearRing.position.set(sx * (L.baseW * 0.16), L.footH + L.baseH * 0.36, L.lidHingeZ - 0.012 * S);
    animGroup.add(rearRing);
  }
  ribGeo.dispose();

  const beaconBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.042 * S, 0.022 * S, 0.006 * S, 1, L.smooth));
  const beaconBezel = markNamedPart(makeMesh('crate_status_bezel', beaconBezelGeo, matSteel));
  beaconBezel.position.set(0, L.lidHingeY - 0.042 * S, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(beaconBezel);
  beaconBezelGeo.dispose();

  const beaconLedGeo = makeRoundedBox(0.068 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.2);
  const beaconLed = markNamedPart(makeMesh('crate_status_led', beaconLedGeo, matBeacon, false));
  beaconLed.position.set(0, L.lidHingeY - 0.042 * S, L.baseD * 0.5 + 0.018 * S);
  animGroup.add(beaconLed);
  beaconLedGeo.dispose();

  const matFrontStencil = makeCanvasDecal('mat_crate_front_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8B84B';
    for (let i = 0; i < 6; i++) {
      ctx2d.fillRect(16 + i * 38, h - 26, 22, 12);
    }
    ctx2d.fillStyle = '#F2EFE6';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RATION-04', w * 0.5, h * 0.42, w - 32);
  }, { width: 256, height: 128, roughness: 0.46, metalness: 0.12 });
  mountSurfaceDecal('crate_front_stencil', baseMesh, matFrontStencil, [0.28 * S, 0.13 * S], {
    face: '+z',
    offsetUV: [0, -0.055 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRearSpec = makeCanvasDecal('mat_crate_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#23282C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA4AD';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#D8DDE2';
    for (let i = 0; i < 14; i++) {
      const bw = (i % 3 === 0) ? 7 : 3;
      ctx2d.fillRect(20 + i * 15, 22, bw, 46);
    }
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('LOT 88-MRE // 12KG', w * 0.5, h - 24, w - 24);
  }, { width: 256, height: 128, roughness: 0.52, metalness: 0.08 });
  mountSurfaceDecal('crate_rear_spec', baseMesh, matRearSpec, [0.24 * S, 0.11 * S], {
    face: '-z',
    offsetUV: [0, 0.04 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (hasRationPacks) {
    const trayPadGeo = makeRoundedBox(L.innerW - 0.020 * S, 0.022 * S, L.innerD - 0.020 * S, 0.006 * S, 1, 2.2);
    const trayPad = markNamedPart(makeMesh('ration_foam_liner', trayPadGeo, matRubber));
    trayPad.position.set(0, L.innerFloorY + 0.011 * S, 0);
    animGroup.add(trayPad);
    trayPadGeo.dispose();

    const divGeo = makeRoundedBox(0.018 * S, L.cavityDepth * 0.56, L.innerD - 0.028 * S, 0.005 * S, 1, 2.2);
    for (const [dIdx, dx] of [[-1, -L.innerW * 0.12], [1, L.innerW * 0.22]]) {
      const div = makeMesh(`ration_divider_${dIdx > 0 ? 'r' : 'l'}`, divGeo, matRubber);
      div.position.set(dx, L.innerFloorY + 0.022 * S + L.cavityDepth * 0.28, 0);
      animGroup.add(div);
    }
    divGeo.dispose();

    const pouchH = Math.min(0.18 * S, L.cavityDepth * 0.72);
    const pouchW = Math.max(0.14 * S, L.innerW * 0.28);
    const pouchGeo = makeRoundedBox(pouchW, pouchH, 0.048 * S, 0.012 * S, 2, 2.3);
    const leftBayX = -L.innerW * 0.31;
    for (let i = 0; i < 3; i++) {
      const pouch = makeMesh(`ration_mre_pouch_${i + 1}`, pouchGeo, matPouch);
      const pz = (-0.095 + i * 0.095) * S;
      pouch.position.set(leftBayX, L.innerFloorY + 0.022 * S + pouchH * 0.5, pz);
      pouch.rotation.set((rand() - 0.5) * 0.08, (rand() - 0.5) * 0.06, (rand() - 0.5) * 0.05);
      animGroup.add(pouch);
    }
    pouchGeo.dispose();

    const rTin = Math.min(0.062 * S, L.innerW * 0.11);
    const tinH = 0.072 * S;
    const tinProfile = [
      [0, 0], [rTin * 0.96, 0], [rTin, 0.008 * S], [rTin, tinH - 0.008 * S],
      [rTin * 1.04, tinH - 0.003 * S], [rTin * 0.94, tinH], [0, tinH]
    ];
    const tinGeo = makeLatheProfile(tinProfile, 16);
    const centerBayX = L.innerW * 0.05;
    for (let t = 0; t < 2; t++) {
      const tin = makeMesh(`ration_food_tin_${t + 1}`, tinGeo, matSteel);
      tin.position.set(centerBayX, L.innerFloorY + 0.022 * S + t * (tinH + 0.004 * S), -0.05 * S + t * 0.02 * S);
      animGroup.add(tin);
    }
    tinGeo.dispose();

    const canteenW = Math.min(0.11 * S, L.innerW * 0.18);
    const canteenH = Math.min(0.17 * S, L.cavityDepth * 0.68);
    const canteenGeo = makeRoundedBox(canteenW, canteenH, 0.082 * S, 0.022 * S, 2, 2.35);
    const rightBayX = L.innerW * 0.35;
    const canteen = markNamedPart(makeMesh('ration_canteen', canteenGeo, matCanteen));
    canteen.position.set(rightBayX, L.innerFloorY + 0.022 * S + canteenH * 0.5, -0.05 * S);
    animGroup.add(canteen);
    canteenGeo.dispose();

    const rCap = 0.020 * S;
    const capProfile = [[0, 0], [rCap, 0], [rCap, 0.026 * S], [rCap * 0.88, 0.032 * S], [0, 0.032 * S]];
    const capGeo = makeLatheProfile(capProfile, 12);
    const canteenCap = makeMesh('ration_canteen_cap', capGeo, matRubber);
    canteenCap.position.set(rightBayX, L.innerFloorY + 0.022 * S + canteenH - 0.004 * S, -0.05 * S);
    animGroup.add(canteenCap);
    capGeo.dispose();

    const rGlow = 0.013 * S;
    const glowProfile = [[0, -0.075 * S], [rGlow, -0.070 * S], [rGlow, 0.070 * S], [0, 0.075 * S]];
    const glowGeo = makeLatheProfile(glowProfile, 10);
    const chemLight = markNamedPart(makeMesh('ration_chemlight', glowGeo, matBeacon, false));
    chemLight.position.set(rightBayX, L.innerFloorY + 0.038 * S, 0.085 * S);
    chemLight.rotation.set(0, 0.25, Math.PI * 0.48);
    animGroup.add(chemLight);
    glowGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidW = L.baseW + 0.016 * S;
  const lidD = L.baseD + 0.016 * S;
  const lidGeo = makeRecessedPanel(lidW, L.lidH, lidD, 0.052 * S, L.lidH * 0.58, 0.018 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('crate_lid_shell', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(lidW * 0.84, 0.022 * S, 0.044 * S, 0.007 * S, 1, L.smooth));
  for (const [rIdx, rz] of [[1, L.baseD * 0.22], [2, L.baseD * 0.78]]) {
    const lidRib = makeMesh(`crate_lid_rib_${rIdx}`, lidRibGeo, matRubber);
    lidRib.position.set(0, L.lidH + 0.007 * S, rz);
    lidOffset.add(lidRib);
  }
  lidRibGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.020 * S, 0.082 * S, 0.008 * S, 1, L.smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [0, 1]) {
      const lug = makeMesh(`crate_stack_lug_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lugGeo, matRubber);
      lug.position.set(sx * (lidW * 0.5 - 0.064 * S), L.lidH + 0.006 * S, sz === 0 ? 0.064 * S : L.baseD - 0.064 * S);
      lidOffset.add(lug);
    }

    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.092 * S, 0.028 * S, 0.008 * S, 1, L.smooth));
    const latch = markNamedPart(makeMesh(`crate_lid_latch_${sx > 0 ? 'l' : 'r'}`, latchGeo, matSteel));
    latch.position.set(sx * latchOffsetX, 0.012 * S, L.baseD + 0.018 * S);
    lidOffset.add(latch);
    latchGeo.dispose();

    const pin = makeMesh(`crate_latch_pin_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    pin.position.set(sx * latchOffsetX, 0.036 * S, L.baseD + 0.032 * S);
    lidOffset.add(pin);
  }
  lugGeo.dispose();
  rivetGeo.dispose();

  const rValve = 0.028 * S;
  const valveProfile = [[0, 0], [rValve, 0], [rValve, 0.016 * S], [rValve * 0.72, 0.022 * S], [0, 0.022 * S]];
  const valveGeo = makeLatheProfile(valveProfile, 14);
  const valveDial = markNamedPart(makeMesh('crate_pressure_valve', valveGeo, matBrass));
  valveDial.position.set(lidW * 0.34, L.lidH - 0.004 * S, L.baseD * 0.5);
  lidOffset.add(valveDial);
  valveGeo.dispose();

  const matTopStencil = makeCanvasDecal('mat_crate_top_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2EFE6';
    ctx2d.font = 'bold 38px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MRE // RATIONS', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = '#E8B84B';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('FIELD SUPPLY UNIT', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 128, roughness: 0.48, metalness: 0.10 });
  mountSurfaceDecal('crate_top_stencil', lidMesh, matTopStencil, [0.36 * S, 0.16 * S], {
    face: '+y',
    offsetUV: [-0.04 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  addSocket('interior_socket', animGroup, [0, L.innerFloorY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.31, L.innerFloorY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.innerW * 0.35, L.innerFloorY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.018 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_crate_body',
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