// Asset: wooden_crate_pallet | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'wooden_crate_pallet',
  name: 'Wooden Crate Pallet',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'destructible_cover', 'customizable_colorway'],
  sceneTags: ['pallet', 'crate', 'wooden', 'cargo', 'warehouse', 'supply', 'destructible', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside primary crate cavity for supply pickups or loot items',
    top_stack: 'Top center of primary crate lid for stacking small props or lanterns',
    slot_1: 'Secondary pallet deck cargo slot for extra boxes, kegs, or tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pine_freight',
      options: ['pine_freight', 'weathered_dock', 'hazard_military']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    palletWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.20,
      min: 0.96,
      max: 1.44,
      step: 0.06
    },
    hasSideCrate: {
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
      label: 'Pine Freight Pallet',
      values: { colorway: 'pine_freight', accentColor: '', palletWidth: 1.20, hasSideCrate: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Dock Crate',
      values: { colorway: 'weathered_dock', accentColor: '', palletWidth: 0.96, hasSideCrate: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Military Cargo',
      values: { colorway: 'hazard_military', accentColor: '', palletWidth: 1.44, hasSideCrate: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Beacon Freight',
      values: { colorway: 'hazard_military', accentColor: '#FF9E2C', palletWidth: 1.26, hasSideCrate: true, openAmount: 0.6, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Single Supply Crate',
      values: { colorway: 'weathered_dock', accentColor: '#00E5FF', palletWidth: 1.32, hasSideCrate: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_cargo_barrel',
    'industrial_hand_truck',
    'metal_supply_drum',
    'hazard_warning_cone'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pine_freight', 'weathered_dock', 'hazard_military'], 'pine_freight');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const palletWidth = clamp(options.palletWidth, 0.96, 1.44, 1.20);
  const hasSideCrate = options.hasSideCrate !== undefined ? Boolean(options.hasSideCrate) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, palletWidth, hasSideCrate, openAmount, nightMode, scale: scaleVal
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
    pine_freight: {
      wood: '#A67546', woodDark: '#754E2A', iron: '#3A414A', brass: '#D4A24C',
      strap: '#5A3A22', canister: '#3B6E8C', beacon: '#FF9E2C'
    },
    weathered_dock: {
      wood: '#856B52', woodDark: '#594635', iron: '#353C45', brass: '#B89458',
      strap: '#473A2E', canister: '#4E7A65', beacon: '#00E5FF'
    },
    hazard_military: {
      wood: '#6F684A', woodDark: '#4D4832', iron: '#2E333B', brass: '#D9A742',
      strap: '#3A3E36', canister: '#C46E28', beacon: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.pine_freight;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const palW = palletWidth * S;
  const palD = 0.92 * S;
  const runnerH = 0.024 * S;
  const blockH = 0.088 * S;
  const deckH = 0.026 * S;
  const palletTopY = runnerH + blockH + deckH;
  const crateW = (hasSideCrate ? palW * 0.54 : palW * 0.72);
  const crateH = 0.50 * S;
  const crateD = 0.64 * S;
  const crateX = hasSideCrate ? -palW * 0.19 : 0;
  const crateZ = 0.02 * S;
  const crateBaseY = palletTopY - 0.006 * S;
  const lidH = 0.068 * S;
  const lidHingeY = crateBaseY + crateH;
  const lidHingeZ = crateZ - crateD * 0.5;
  const sideW = palW * 0.30;
  const sideH = 0.36 * S;
  const sideD = 0.46 * S;
  const sideX = crateX + crateW * 0.5 + sideW * 0.5 + 0.045 * palW;
  const sideZ = -0.04 * S;
  const rCanister = 0.062 * S;
  const rRivet = 0.011 * S;
  const rBeacon = 0.032 * S;
  const rRope = 0.075 * S;

  const L = strictLayout({
    S, palW, palD, runnerH, blockH, deckH, palletTopY,
    crateW, crateH, crateD, crateX, crateZ, crateBaseY,
    lidH, lidHingeY, lidHingeZ,
    sideW, sideH, sideD, sideX, sideZ,
    rCanister, rRivet, rBeacon, rRope
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
  const matWood = makeMat('mat_crate_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.75, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_pallet_wood', 'wood_natural', {
    color: pal.woodDark, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_crate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_crate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matStrap = makeMat('mat_cargo_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matCanister = makeMat('mat_supply_canister', 'secondary_trim', {
    color: pal.canister, roughness: 0.42, metalness: 0.22
  });
  const matBeacon = makeMat('mat_cargo_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pine_freight;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_crate_wood) matByName.mat_crate_wood.color.set(p.wood);
    if (matByName.mat_pallet_wood) matByName.mat_pallet_wood.color.set(p.woodDark);
    if (matByName.mat_crate_iron) matByName.mat_crate_iron.color.set(p.iron);
    if (matByName.mat_crate_brass) matByName.mat_crate_brass.color.set(p.brass);
    if (matByName.mat_cargo_strap) matByName.mat_cargo_strap.color.set(p.strap);
    if (matByName.mat_supply_canister) matByName.mat_supply_canister.color.set(p.canister);
    if (matByName.mat_cargo_beacon) {
      matByName.mat_cargo_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_cargo_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_cargo_beacon, bHex, 1.45);
    }
  });

  // 1. Heavy-duty wooden pallet base (runners, spacer blocks, top deck slats)
  const palletGroup = markNamedPart(new THREE.Group());
  palletGroup.name = 'pallet_base_group';
  animGroup.add(palletGroup);

  const runnerGeo = makeRoundedBox(L.palW, L.runnerH, 0.11 * S, 0.008 * S, 1, smooth);
  const runnerZs = [-L.palD * 0.5 + 0.068 * S, 0, L.palD * 0.5 - 0.068 * S];
  for (const [ri, rz] of runnerZs.entries()) {
    const runner = makeMesh(`pallet_runner_${ri + 1}`, runnerGeo, matWoodDark);
    runner.position.set(0, L.runnerH * 0.5, rz);
    palletGroup.add(runner);
  }
  runnerGeo.dispose();

  const blockGeo = makeRoundedBox(0.115 * S, L.blockH + 0.008 * S, 0.115 * S, 0.010 * S, 1, smooth);
  const blockXs = [-L.palW * 0.5 + 0.075 * S, 0, L.palW * 0.5 - 0.075 * S];
  for (const [xi, bx] of blockXs.entries()) {
    for (const [zi, bz] of runnerZs.entries()) {
      const blk = makeMesh(`pallet_block_${xi + 1}_${zi + 1}`, blockGeo, matWoodDark);
      blk.position.set(bx, L.runnerH + L.blockH * 0.5, bz);
      palletGroup.add(blk);
    }
  }
  blockGeo.dispose();

  const deckSlatCount = 6;
  const slatD = 0.116 * S;
  const slatGeo = makeRoundedBox(L.palW + 0.012 * S, L.deckH, slatD, 0.008 * S, 1, smooth);
  const nailGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.008 * S, 6);
  for (let i = 0; i < deckSlatCount; i++) {
    const t = i / (deckSlatCount - 1);
    const sz = -L.palD * 0.5 + slatD * 0.5 + 0.012 * S + t * (L.palD - slatD - 0.024 * S);
    const slat = makeMesh(`pallet_deck_slat_${i + 1}`, slatGeo, i % 2 === 0 ? matWood : matWoodDark);
    slat.position.set(0, L.runnerH + L.blockH + L.deckH * 0.5, sz);
    slat.rotation.y = (rand() - 0.5) * 0.014;
    palletGroup.add(slat);

    for (const sx of [-1, 1]) {
      const nail = makeMesh(`pallet_nail_${i + 1}_${sx > 0 ? 'l' : 'r'}`, nailGeo, matIron, false);
      nail.position.set(sx * (L.palW * 0.5 - 0.065 * S), L.palletTopY + 0.001 * S, sz);
      palletGroup.add(nail);
    }
  }
  slatGeo.dispose();
  nailGeo.dispose();

  // 2. Primary hero wooden crate (hollow upward-opening cavity)
  const crateGroup = markNamedPart(new THREE.Group());
  crateGroup.name = 'primary_crate_group';
  animGroup.add(crateGroup);

  const crateBaseGeo = makeRecessedPanel(L.crateW, L.crateH, L.crateD, 0.052 * S, L.crateH * 0.76, 0.014 * S, { upAxis: '+y' });
  const crateBaseMesh = markNamedPart(makeMesh('primary_crate_body', crateBaseGeo, matWood));
  crateBaseMesh.position.set(L.crateX, L.crateBaseY + L.crateH * 0.5, L.crateZ);
  crateGroup.add(crateBaseMesh);
  crateBaseGeo.dispose();

  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, L.crateH + 0.008 * S, 0.054 * S, 0.010 * S, 1, smooth));
  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.072 * S, 0.068 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const px = L.crateX + sx * (L.crateW * 0.5 - 0.014 * S);
      const pz = L.crateZ + sz * (L.crateD * 0.5 - 0.014 * S);
      const post = makeMesh(`crate_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matWoodDark);
      post.position.set(px, L.crateBaseY + L.crateH * 0.5, pz);
      crateGroup.add(post);

      for (const [bi, by] of [[1, L.crateBaseY + 0.044 * S], [2, L.crateBaseY + L.crateH - 0.044 * S]]) {
        const brk = makeMesh(`crate_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${bi}`, cornerBracketGeo, matIron);
        brk.position.set(px + sx * 0.006 * S, by, pz + sz * 0.006 * S);
        crateGroup.add(brk);

        const riv = makeMesh(`crate_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${bi}`, rivetGeo, matBrass, false);
        riv.position.set(px + sx * 0.016 * S, by, pz + sz * 0.036 * S);
        crateGroup.add(riv);
      }
    }
  }
  postGeo.dispose();
  cornerBracketGeo.dispose();
  rivetGeo.dispose();

  const hRailGeo = makeRoundedBox(L.crateW - 0.072 * S, 0.046 * S, 0.020 * S, 0.006 * S, 1, smooth);
  for (const sz of [-1, 1]) {
    for (const [ri, ry] of [[1, L.crateBaseY + 0.036 * S], [2, L.crateBaseY + L.crateH - 0.036 * S]]) {
      const rail = makeMesh(`crate_rail_${sz > 0 ? 'f' : 'b'}_${ri}`, hRailGeo, matWoodDark);
      rail.position.set(L.crateX, ry, L.crateZ + sz * (L.crateD * 0.5 + 0.006 * S));
      crateGroup.add(rail);
    }
  }
  hRailGeo.dispose();

  const sideSpan = Math.hypot(L.crateD - 0.14 * S, L.crateH - 0.14 * S);
  const sideBraceAngle = Math.atan2(L.crateH - 0.14 * S, L.crateD - 0.14 * S);
  const sideBraceGeo = makeRoundedBox(0.018 * S, 0.048 * S, sideSpan, 0.006 * S, 1, smooth);
  for (const sx of [-1, 1]) {
    const brace = makeMesh(`crate_side_brace_${sx > 0 ? 'l' : 'r'}`, sideBraceGeo, matWoodDark);
    brace.position.set(L.crateX + sx * (L.crateW * 0.5 + 0.007 * S), L.crateBaseY + L.crateH * 0.5, L.crateZ);
    brace.rotation.x = sx * sideBraceAngle;
    crateGroup.add(brace);
  }
  sideBraceGeo.dispose();

  // Front & back unobstructed stencil plaques
  const plaqueW = L.crateW * 0.58;
  const plaqueH = L.crateH * 0.42;
  const plaqueGeo = makeRoundedBox(plaqueW, plaqueH, 0.018 * S, 0.006 * S, 1, smooth);
  const frontPlaque = markNamedPart(makeMesh('crate_front_plaque', plaqueGeo, matWood));
  frontPlaque.position.set(L.crateX, L.crateBaseY + L.crateH * 0.46, L.crateZ + L.crateD * 0.5 + 0.008 * S);
  crateGroup.add(frontPlaque);

  const backPlaque = makeMesh('crate_back_plaque', plaqueGeo, matWood);
  backPlaque.position.set(L.crateX, L.crateBaseY + L.crateH * 0.48, L.crateZ - L.crateD * 0.5 - 0.008 * S);
  crateGroup.add(backPlaque);
  plaqueGeo.dispose();

  const matStencilDecal = makeCanvasDecal('mat_crate_stencil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B2118';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#D99B26';
    ctx2d.fillRect(18, 18, w - 36, 26);
    ctx2d.fillStyle = '#1E1A16';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FREIGHT // 04', w * 0.5, 31, w - 48);
    ctx2d.fillStyle = '#2B2118';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('SUPPLY', w * 0.5, h * 0.66, w - 40);
  }, { width: 256, height: 128, roughness: 0.72, metalness: 0.04 });

  mountSurfaceDecal('crate_front_stencil', frontPlaque, matStencilDecal, [plaqueW * 0.88, plaqueH * 0.82], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('crate_back_stencil', backPlaque, matStencilDecal, [plaqueW * 0.88, plaqueH * 0.82], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Front forged iron latch plate & brass padlock
  const latchPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.045 * S, 0.036 * S], [0.045 * S, 0.036 * S], [0.038 * S, -0.042 * S], [0, -0.056 * S], [-0.038 * S, -0.042 * S]],
    0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const latchPlate = markNamedPart(makeMesh('crate_latch_plate', latchPlateGeo, matIron));
  latchPlate.position.set(L.crateX, L.lidHingeY - 0.042 * S, L.crateZ + L.crateD * 0.5 + 0.016 * S);
  crateGroup.add(latchPlate);
  latchPlateGeo.dispose();

  const padlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.044 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const padlock = makeMesh('crate_padlock', padlockGeo, matBrass);
  padlock.position.set(L.crateX, L.lidHingeY - 0.058 * S, L.crateZ + L.crateD * 0.5 + 0.032 * S);
  crateGroup.add(padlock);
  padlockGeo.dispose();

  // Interior liner & packed supply canisters (visible when lid opens)
  const cavityFloorY = L.crateBaseY + L.crateH * 0.24;
  const linerGeo = makeRoundedBox(L.crateW - 0.12 * S, 0.036 * S, L.crateD - 0.12 * S, 0.010 * S, 1, 2.6);
  const liner = makeMesh('crate_interior_liner', linerGeo, matStrap);
  liner.position.set(L.crateX, cavityFloorY + 0.014 * S, L.crateZ);
  crateGroup.add(liner);
  linerGeo.dispose();

  const canH = L.crateH * 0.54;
  const canGeo = makeLatheProfile([
    [0, 0], [L.rCanister * 0.92, 0], [L.rCanister, 0.018 * S],
    [L.rCanister, canH - 0.024 * S], [L.rCanister * 0.78, canH - 0.008 * S],
    [L.rCanister * 0.78, canH], [0, canH]
  ], 12);
  const canCapGeo = new THREE.CylinderGeometry(L.rCanister * 0.58, L.rCanister * 0.62, 0.022 * S, 10);
  const canOffsets = [
    [-L.rCanister * 1.25, -L.rCanister * 0.95],
    [L.rCanister * 1.25, -L.rCanister * 0.95],
    [0, L.rCanister * 1.15]
  ];
  for (const [ci, [ox, oz]] of canOffsets.entries()) {
    const can = makeMesh(`crate_canister_${ci + 1}`, canGeo, matCanister);
    can.position.set(L.crateX + ox, cavityFloorY + 0.026 * S, L.crateZ + oz);
    crateGroup.add(can);

    const cap = makeMesh(`crate_canister_cap_${ci + 1}`, canCapGeo, matBrass, false);
    cap.position.set(L.crateX + ox, cavityFloorY + 0.026 * S + canH + 0.008 * S, L.crateZ + oz);
    crateGroup.add(cap);
  }
  canGeo.dispose();
  canCapGeo.dispose();

  // 3. Hinged crate lid (Zeroed Rest Pose + makeOffsetGroup preview sink)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.crateX, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidW = L.crateW + 0.018 * S;
  const lidD = L.crateD + 0.018 * S;
  const lidGeo = makeRoundedBox(lidW, L.lidH, lidD, 0.012 * S, 2, smooth);
  const lidMesh = markNamedPart(makeMesh('primary_crate_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.crateD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const battenGeo = makeRoundedBox(0.064 * S, 0.024 * S, lidD - 0.024 * S, 0.006 * S, 1, smooth);
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.018 * S, 0.14 * S, 0.005 * S, 1, 2.8));
  for (const [bi, bx] of [[1, -L.crateW * 0.34], [2, L.crateW * 0.34]]) {
    const batten = makeMesh(`crate_lid_batten_${bi}`, battenGeo, matWoodDark);
    batten.position.set(bx, L.lidH + 0.008 * S, L.crateD * 0.5);
    lidOffset.add(batten);

    const strap = makeMesh(`crate_hinge_strap_${bi}`, hingeStrapGeo, matIron);
    strap.position.set(bx, L.lidH + 0.014 * S, 0.055 * S);
    lidOffset.add(strap);
  }
  battenGeo.dispose();
  hingeStrapGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.068 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const hasp = makeMesh('crate_lid_hasp', haspGeo, matIron);
  hasp.position.set(0, 0.006 * S, L.crateD + 0.016 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  const matTopDecal = makeCanvasDecal('mat_crate_top_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B2118';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#2B2118';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 24);
    ctx2d.lineTo(w * 0.72, 62);
    ctx2d.lineTo(w * 0.58, 62);
    ctx2d.lineTo(w * 0.58, 96);
    ctx2d.lineTo(w * 0.42, 96);
    ctx2d.lineTo(w * 0.42, 62);
    ctx2d.lineTo(w * 0.28, 62);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('THIS SIDE UP', w * 0.5, h - 18, w - 32);
  }, { width: 192, height: 144, roughness: 0.72, metalness: 0.04 });

  mountSurfaceDecal('crate_lid_top_stencil', lidMesh, matTopDecal, [L.crateW * 0.44, L.crateD * 0.44], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 4. Optional secondary side crate + tie-down straps + coiled rope
  let sideCrateGroup = null;
  if (hasSideCrate) {
    sideCrateGroup = markNamedPart(new THREE.Group());
    sideCrateGroup.name = 'secondary_crate_group';
    sideCrateGroup.position.set(L.sideX, L.palletTopY - 0.005 * S, L.sideZ);
    sideCrateGroup.rotation.y = -0.055;
    animGroup.add(sideCrateGroup);

    const sideBodyGeo = makeRoundedBox(L.sideW, L.sideH, L.sideD, 0.014 * S, 2, smooth, 0.97);
    const sideBody = makeMesh('side_crate_body', sideBodyGeo, matWood);
    sideBody.position.set(0, L.sideH * 0.5, 0);
    sideCrateGroup.add(sideBody);
    sideBodyGeo.dispose();

    const sPostGeo = makeRoundedBox(0.036 * S, L.sideH + 0.006 * S, 0.036 * S, 0.008 * S, 1, smooth);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const sp = makeMesh(`side_crate_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, sPostGeo, matWoodDark);
        sp.position.set(sx * (L.sideW * 0.5 - 0.010 * S), L.sideH * 0.5, sz * (L.sideD * 0.5 - 0.010 * S));
        sideCrateGroup.add(sp);
      }
    }
    sPostGeo.dispose();

    const strapGeo = makeRoundedBox(L.sideW + 0.022 * S, L.sideH + 0.018 * S, 0.034 * S, 0.006 * S, 1, 2.8);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.020 * S, 0.044 * S, 0.005 * S, 1, 2.8));
    for (const [si, sz] of [[1, -L.sideD * 0.25], [2, L.sideD * 0.25]]) {
      const strap = makeMesh(`side_crate_strap_${si}`, strapGeo, matStrap);
      strap.position.set(0, L.sideH * 0.5, sz);
      sideCrateGroup.add(strap);

      const buckle = makeMesh(`side_crate_buckle_${si}`, buckleGeo, matBrass);
      buckle.position.set(0, L.sideH + 0.012 * S, sz);
      sideCrateGroup.add(buckle);
    }
    strapGeo.dispose();
    buckleGeo.dispose();

    const ropeGeo = new THREE.TorusGeometry(L.rRope, 0.022 * S, 8, 16);
    const rope = makeMesh('side_crate_rope_coil', ropeGeo, matStrap);
    rope.rotation.x = Math.PI / 2;
    rope.position.set(0.01 * S, L.sideH + 0.020 * S, 0);
    sideCrateGroup.add(rope);
    ropeGeo.dispose();
  }

  // 5. Corner industrial cargo beacon lamp (focal affordance + day/night emissive)
  const beaconX = -L.palW * 0.5 + 0.075 * S;
  const beaconZ = L.palD * 0.5 - 0.072 * S;
  const beaconBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.038 * S, 0.082 * S, 0.008 * S, 1, 2.8));
  const beaconBase = markNamedPart(makeMesh('cargo_beacon_base', beaconBaseGeo, matIron));
  beaconBase.position.set(beaconX, L.palletTopY + 0.014 * S, beaconZ);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconLensGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(L.rBeacon * 0.85, L.rBeacon, 0.064 * S, 8)));
  const beaconLens = makeMesh('cargo_beacon_lens', beaconLensGeo, matBeacon, false);
  beaconLens.position.set(beaconX, L.palletTopY + 0.060 * S, beaconZ);
  animGroup.add(beaconLens);
  beaconLensGeo.dispose();

  const beaconCapGeo = new THREE.CylinderGeometry(L.rBeacon * 0.92, L.rBeacon * 0.95, 0.016 * S, 8);
  const beaconCap = makeMesh('cargo_beacon_cap', beaconCapGeo, matIron);
  beaconCap.position.set(beaconX, L.palletTopY + 0.096 * S, beaconZ);
  animGroup.add(beaconCap);
  beaconCapGeo.dispose();

  // 6. Standard sockets & analytical colliders
  addSocket('interior_socket', animGroup, [L.crateX, cavityFloorY + 0.04 * S, L.crateZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.020 * S, L.crateD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [hasSideCrate ? L.sideX : L.palW * 0.36, hasSideCrate ? L.palletTopY + L.sideH + 0.04 * S : L.palletTopY, L.sideZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(palletGroup, {
    name: 'col_pallet_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(crateGroup, {
    name: 'col_primary_crate',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (sideCrateGroup) {
    addAutoCollider(sideCrateGroup, {
      name: 'col_side_crate',
      type: 'box',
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