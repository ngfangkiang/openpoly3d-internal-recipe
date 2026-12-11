// Asset: wooden_weapon_crate_open | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Blueprint: Openable military-style wooden weapon crate with hollow cavity, dual skids, hinged plank lid,
// foam weapon cradle, stylized rifle + magazines + combat knife loadout, brass latches, and military stencils.

export const meta = {
  id: 'wooden_weapon_crate_open',
  name: 'Open Wooden Weapon Crate',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'destructible_cover', 'customizable_colorway'],
  sceneTags: ['crate', 'weapon', 'wooden', 'military', 'armory', 'supply', 'open', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of hollow foam-lined weapon bay for rifles, launchers, or relic loot',
    slot_1: 'Front-left interior tray bay for spare ammo magazines or grenades',
    slot_2: 'Front-right interior tray bay for sidearms, combat knives, or medkits',
    top_stack: 'Top center of lid for stacking small ammo tins or supply props when closed'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'military_pine',
      options: ['military_pine', 'tactical_olive', 'weathered_cedar']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crateWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.86,
      max: 1.36,
      step: 0.05
    },
    hasWeaponLoadout: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.78,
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
      label: 'Open Military Weapon Crate',
      values: { colorway: 'military_pine', accentColor: '', crateWidth: 1.12, hasWeaponLoadout: true, openAmount: 0.78, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Closed Empty Crate',
      values: { colorway: 'tactical_olive', accentColor: '', crateWidth: 0.86, hasWeaponLoadout: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Armory Supply Crate',
      values: { colorway: 'weathered_cedar', accentColor: '#FF9E2C', crateWidth: 1.36, hasWeaponLoadout: true, openAmount: 0.90, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Ops Beacon Crate',
      values: { colorway: 'tactical_olive', accentColor: '#00E5FF', crateWidth: 1.16, hasWeaponLoadout: true, openAmount: 0.72, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Empty Open Field Crate',
      values: { colorway: 'weathered_cedar', accentColor: '#FF3B6B', crateWidth: 1.02, hasWeaponLoadout: false, openAmount: 0.55, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'military_ammo_box',
    'wooden_explosive_barrel',
    'tactical_supply_pallet',
    'armory_weapon_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeDiamondBlade,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['military_pine', 'tactical_olive', 'weathered_cedar'], 'military_pine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.86, 1.36, 1.12);
  const hasWeaponLoadout = options.hasWeaponLoadout !== undefined ? Boolean(options.hasWeaponLoadout) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.78);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, crateWidth, hasWeaponLoadout, openAmount, nightMode, scale: scaleVal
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
    military_pine:   { wood: '#9C6B3F', batten: '#754C29', foam: '#2E333B', steel: '#3A414A', brass: '#D4A24C', grip: '#4A3828', beacon: '#FF9E2C' },
    tactical_olive:  { wood: '#5A6B47', batten: '#3F4D32', foam: '#262B30', steel: '#323942', brass: '#C8A24A', grip: '#2D3136', beacon: '#00E5FF' },
    weathered_cedar: { wood: '#7D4F32', batten: '#56331E', foam: '#302D2C', steel: '#464E59', brass: '#E0AC48', grip: '#5A3A22', beacon: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.military_pine;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const baseW = crateWidth * S;
  const baseH = 0.36 * S;
  const baseD = 0.52 * S;
  const skidH = 0.048 * S;
  const wallThick = 0.044 * S;
  const cavityDepth = baseH * 0.78;
  const cavityFloorY = skidH + baseH - cavityDepth;
  const innerW = baseW - wallThick * 2;
  const innerD = baseD - wallThick * 2;
  const lidH = 0.068 * S;
  const lidHingeY = skidH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.8, 2.5);

  const L = strictLayout({
    S, baseW, baseH, baseD, skidH, wallThick, cavityDepth, cavityFloorY,
    innerW, innerD, lidH, lidHingeY, lidHingeZ, smoothVal
  });

  const matWood = makeMat('mat_crate_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matBatten = makeMat('mat_crate_batten', 'wood_natural', {
    color: pal.batten, roughness: 0.78, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matFoam = makeMat('mat_crate_foam', 'cloth_accent', {
    color: pal.foam, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth'
  });
  const matSteel = makeMat('mat_crate_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_crate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGrip = makeMat('mat_crate_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.62, metalness: 0.04, microTexture: true, microKind: 'knurled_grip'
  });
  const matBeacon = makeMat('mat_crate_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.12, metalness: 0.14,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.military_pine;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_crate_wood) matByName.mat_crate_wood.color.set(p.wood);
    if (matByName.mat_crate_batten) matByName.mat_crate_batten.color.set(p.batten);
    if (matByName.mat_crate_foam) matByName.mat_crate_foam.color.set(p.foam);
    if (matByName.mat_crate_steel) matByName.mat_crate_steel.color.set(p.steel);
    if (matByName.mat_crate_brass) matByName.mat_crate_brass.color.set(p.brass);
    if (matByName.mat_crate_grip) matByName.mat_crate_grip.color.set(p.grip);
    if (matByName.mat_crate_beacon) {
      matByName.mat_crate_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_crate_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_crate_beacon, bHex, 1.45);
    }
  });

  // Primary hollow crate body
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.cavityDepth, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('crate_base', baseGeo, matWood));
  baseMesh.position.set(0, L.skidH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Bottom forklift skids (embedded 0.010*S into base bottom, resting cleanly at y = 0)
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.skidH + 0.010 * S, L.baseD * 0.94, 0.010 * S, 1, L.smoothVal));
  for (const [si, sx] of [-1, 1].entries()) {
    const skid = markNamedPart(makeMesh(`crate_skid_${si === 0 ? 'l' : 'r'}`, skidGeo, matBatten));
    skid.position.set(sx * (L.baseW * 0.5 - 0.14 * S), (L.skidH + 0.010 * S) * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  // Horizontal front/back perimeter battens (proud of crate wall, no coplanar overlap)
  const hBattenGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.09 * S, 0.046 * S, 0.022 * S, 0.006 * S, 1, L.smoothVal));
  const vBattenGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.baseH - 0.084 * S, 0.016 * S, 0.005 * S, 1, L.smoothVal));
  for (const sz of [-1, 1]) {
    const zTag = sz > 0 ? 'f' : 'b';
    for (const [yi, yOff] of [L.skidH + 0.032 * S, L.lidHingeY - 0.032 * S].entries()) {
      const hb = makeMesh(`crate_hbatten_${zTag}_${yi}`, hBattenGeo, matBatten);
      hb.position.set(0, yOff, sz * (L.baseD * 0.5 + 0.008 * S));
      animGroup.add(hb);
    }
    for (const [xi, bx] of [-L.baseW * 0.34, L.baseW * 0.34].entries()) {
      const vb = makeMesh(`crate_vbatten_${zTag}_${xi}`, vBattenGeo, matBatten);
      vb.position.set(bx, L.skidH + L.baseH * 0.5, sz * (L.baseD * 0.5 + 0.005 * S));
      animGroup.add(vb);
    }
  }
  hBattenGeo.dispose();
  vBattenGeo.dispose();

  // Corner steel brackets, domed brass rivets & side carry handles
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, L.baseH + 0.008 * S, 0.054 * S, 0.009 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.095 * S, 0.19 * S, 0.005 * S, 1, 2.6));
  const handleBarGeo = makeTaperedTube(
    [[0, 0, -0.072 * S], [0.038 * S, -0.014 * S, -0.055 * S], [0.042 * S, -0.018 * S, 0], [0.038 * S, -0.014 * S, 0.055 * S], [0, 0, 0.072 * S]],
    0.012 * S, 12, 8
  );

  for (const sx of [-1, 1]) {
    const xTag = sx > 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const corner = makeMesh(`crate_corner_${xTag}_${zTag}`, cornerGeo, matSteel);
      corner.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.skidH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.014 * S));
      animGroup.add(corner);

      for (const [ri, ry] of [L.skidH + 0.06 * S, L.lidHingeY - 0.06 * S].entries()) {
        const rivet = makeMesh(`crate_rivet_${xTag}_${zTag}_${ri}`, rivetGeo, matBrass);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.012 * S), ry, sz * (L.baseD * 0.5 + 0.014 * S));
        animGroup.add(rivet);
      }
    }

    const plate = makeMesh(`crate_handle_plate_${xTag}`, handlePlateGeo, matSteel);
    plate.position.set(sx * (L.baseW * 0.5 + 0.006 * S), L.skidH + L.baseH * 0.54, 0);
    animGroup.add(plate);

    const handleBar = markNamedPart(makeMesh(`crate_handle_${xTag}`, handleBarGeo, matGrip));
    handleBar.position.set(sx * (L.baseW * 0.5 + 0.008 * S), L.skidH + L.baseH * 0.54, 0);
    if (sx < 0) handleBar.rotation.y = Math.PI;
    animGroup.add(handleBar);
  }
  cornerGeo.dispose();
  rivetGeo.dispose();
  handlePlateGeo.dispose();
  handleBarGeo.dispose();

  // Front brass toggle latches + electronic armory beacon lock
  const latchBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.088 * S, 0.024 * S, 0.007 * S, 1, 2.8));
  const latchBailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.014 * S, 0.004 * S, 1, 2.5));
  for (const [li, lx] of [-L.baseW * 0.28, L.baseW * 0.28].entries()) {
    const lTag = li === 0 ? 'l' : 'r';
    const lBase = markNamedPart(makeMesh(`crate_latch_base_${lTag}`, latchBaseGeo, matBrass));
    lBase.position.set(lx, L.lidHingeY - 0.044 * S, L.baseD * 0.5 + 0.014 * S);
    animGroup.add(lBase);

    const lBail = makeMesh(`crate_latch_bail_${lTag}`, latchBailGeo, matSteel);
    lBail.position.set(lx, L.lidHingeY - 0.020 * S, L.baseD * 0.5 + 0.024 * S);
    lBail.rotation.x = openAmount > 0.08 ? 0.42 : 0.0;
    animGroup.add(lBail);
  }
  latchBaseGeo.dispose();
  latchBailGeo.dispose();

  const lockHouseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.052 * S, 0.022 * S, 0.007 * S, 1, 2.8));
  const lockHouse = markNamedPart(makeMesh('crate_lock_housing', lockHouseGeo, matSteel));
  lockHouse.position.set(0, L.lidHingeY - 0.032 * S, L.baseD * 0.5 + 0.016 * S);
  animGroup.add(lockHouse);
  lockHouseGeo.dispose();

  const beaconGeo = makeRoundedBox(0.044 * S, 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.2);
  const beaconMesh = markNamedPart(makeMesh('crate_lock_beacon', beaconGeo, matBeacon, false));
  beaconMesh.position.set(0, L.lidHingeY - 0.032 * S, L.baseD * 0.5 + 0.026 * S);
  animGroup.add(beaconMesh);
  beaconGeo.dispose();

  // Rear heavy-duty steel strap hinges (back_34 detail)
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.115 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const hingePinGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.072 * S, 8);
  for (const [hi, hx] of [-L.baseW * 0.28, L.baseW * 0.28].entries()) {
    const hTag = hi === 0 ? 'l' : 'r';
    const strap = makeMesh(`crate_hinge_strap_${hTag}`, hingeStrapGeo, matSteel);
    strap.position.set(hx, L.lidHingeY - 0.056 * S, L.lidHingeZ - 0.008 * S);
    animGroup.add(strap);

    const pin = makeMesh(`crate_hinge_pin_${hTag}`, hingePinGeo, matBrass);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.010 * S);
    animGroup.add(pin);
  }
  hingeStrapGeo.dispose();
  hingePinGeo.dispose();

  // Front military stencil decal
  const matFrontStencil = makeCanvasDecal('mat_crate_front_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2C94C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2C94C';
    ctx2d.fillRect(18, 18, w - 36, 12);
    ctx2d.fillRect(18, h - 30, w - 36, 12);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ORDNANCE // 04', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 128, roughness: 0.72, metalness: 0.04 });

  mountSurfaceDecal('crate_front_stencil', baseMesh, matFrontStencil, [L.baseW * 0.38, L.baseH * 0.42], {
    face: '+z',
    offsetUV: [0, -0.012 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Interior dark protective foam liner + notched weapon cradles
  const foamFloorH = 0.022 * S;
  const foamFloorGeo = makeRoundedBox(L.innerW - 0.014 * S, foamFloorH, L.innerD - 0.014 * S, 0.005 * S, 1, 2.2);
  const foamFloor = markNamedPart(makeMesh('crate_foam_floor', foamFloorGeo, matFoam));
  foamFloor.position.set(0, L.cavityFloorY + foamFloorH * 0.5, 0);
  animGroup.add(foamFloor);
  foamFloorGeo.dispose();

  const cradleH = 0.11 * S;
  const cradlePts = [
    [-L.innerD * 0.44, 0],
    [L.innerD * 0.44, 0],
    [L.innerD * 0.44, cradleH],
    [L.innerD * 0.14, cradleH],
    [L.innerD * 0.06, cradleH * 0.46],
    [-L.innerD * 0.16, cradleH * 0.46],
    [-L.innerD * 0.24, cradleH],
    [-L.innerD * 0.44, cradleH]
  ];
  const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cradlePts, 0.032 * S, 0.005 * S, {
    axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1
  }));
  for (const [ci, cx] of [-L.innerW * 0.24, L.innerW * 0.24].entries()) {
    const cradle = markNamedPart(makeMesh(`crate_weapon_cradle_${ci === 0 ? 'l' : 'r'}`, cradleGeo, matBatten));
    cradle.position.set(cx, L.cavityFloorY + foamFloorH - 0.004 * S, 0);
    animGroup.add(cradle);
  }
  cradleGeo.dispose();

  // Interior weapon loadout (adds/removes meshes via hasWeaponLoadout)
  if (hasWeaponLoadout) {
    const rifleY = L.cavityFloorY + foamFloorH + 0.095 * S;
    const rifleZ = -L.innerD * 0.08;
    const rLenScale = clamp(L.innerW / (1.032 * S), 0.76, 1.20, 1.0);

    // Stylized tactical rifle resting horizontally across cradles
    const recGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S * rLenScale, 0.068 * S, 0.048 * S, 0.009 * S, 1, 2.6));
    const rifleRec = markNamedPart(makeMesh('weapon_rifle_receiver', recGeo, matSteel));
    rifleRec.position.set(-0.04 * S * rLenScale, rifleY, rifleZ);
    animGroup.add(rifleRec);
    recGeo.dispose();

    const hgGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S * rLenScale, 0.056 * S, 0.044 * S, 0.008 * S, 1, 2.5));
    const rifleHg = makeMesh('weapon_rifle_handguard', hgGeo, matGrip);
    rifleHg.position.set(0.19 * S * rLenScale, rifleY + 0.004 * S, rifleZ);
    animGroup.add(rifleHg);
    hgGeo.dispose();

    // Watertight capped tapered barrel + muzzle brake along +X
    const rBarrel = 0.013 * S;
    const barrelLen = 0.20 * S * rLenScale;
    const barrelGeo = makeLatheProfile([
      [0, 0], [rBarrel * 1.15, 0], [rBarrel, barrelLen * 0.78],
      [rBarrel * 1.38, barrelLen * 0.80], [rBarrel * 1.38, barrelLen], [0, barrelLen]
    ], 12);
    const rifleBarrel = markNamedPart(makeMesh('weapon_rifle_barrel', barrelGeo, matSteel));
    rifleBarrel.rotation.z = -Math.PI * 0.5;
    rifleBarrel.position.set(0.27 * S * rLenScale, rifleY + 0.008 * S, rifleZ);
    animGroup.add(rifleBarrel);
    barrelGeo.dispose();

    // Buttstock toward -X
    const stockPts = [
      [0, 0.028 * S], [-0.20 * S * rLenScale, 0.036 * S],
      [-0.21 * S * rLenScale, -0.056 * S], [-0.14 * S * rLenScale, -0.052 * S], [0, -0.024 * S]
    ];
    const stockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stockPts, 0.040 * S, 0.006 * S, {
      axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
    }));
    const rifleStock = makeMesh('weapon_rifle_stock', stockGeo, matGrip);
    rifleStock.position.set(-0.17 * S * rLenScale, rifleY - 0.004 * S, rifleZ);
    animGroup.add(rifleStock);
    stockGeo.dispose();

    // Angled pistol grip & curved magazine (embedded into receiver bottom)
    const pGripGeo = makeRoundedBox(0.036 * S, 0.072 * S, 0.032 * S, 0.006 * S, 1, 2.4);
    const rifleGrip = makeMesh('weapon_rifle_grip', pGripGeo, matGrip);
    rifleGrip.position.set(-0.11 * S * rLenScale, rifleY - 0.048 * S, rifleZ);
    rifleGrip.rotation.z = -0.32;
    animGroup.add(rifleGrip);
    pGripGeo.dispose();

    const magGeo = makeTaperedTube(
      [[0, 0.008 * S, 0], [0.008 * S, -0.032 * S, 0], [0.024 * S, -0.064 * S, 0]],
      0.017 * S, 8, 8, { profile: 'rect', aspect: 1.45 }
    );
    const rifleMag = makeMesh('weapon_rifle_mag', magGeo, matBrass);
    rifleMag.position.set(0.03 * S * rLenScale, rifleY - 0.024 * S, rifleZ);
    animGroup.add(rifleMag);
    magGeo.dispose();

    // Top optic scope with glowing lens
    const rScope = 0.018 * S;
    const scopeLen = 0.13 * S * rLenScale;
    const scopeGeo = makeLatheProfile([
      [0, 0], [rScope * 0.92, 0], [rScope * 0.78, scopeLen * 0.32],
      [rScope * 0.78, scopeLen * 0.68], [rScope * 1.12, scopeLen * 0.82],
      [rScope * 1.12, scopeLen], [0, scopeLen]
    ], 12);
    const rifleScope = markNamedPart(makeMesh('weapon_rifle_scope', scopeGeo, matSteel));
    rifleScope.rotation.z = -Math.PI * 0.5;
    rifleScope.position.set(-0.10 * S * rLenScale, rifleY + 0.056 * S, rifleZ);
    animGroup.add(rifleScope);
    scopeGeo.dispose();

    const mountGeo = makeRoundedBox(0.075 * S, 0.022 * S, 0.024 * S, 0.004 * S, 1, 2.4);
    const scopeMount = makeMesh('weapon_rifle_scope_mount', mountGeo, matBrass);
    scopeMount.position.set(-0.035 * S * rLenScale, rifleY + 0.040 * S, rifleZ);
    animGroup.add(scopeMount);
    mountGeo.dispose();

    const lensGeo = new THREE.SphereGeometry(rScope * 0.85, 10, 8);
    const scopeLens = makeMesh('weapon_rifle_optic_lens', lensGeo, matBeacon, false);
    scopeLens.position.set(-0.10 * S * rLenScale + scopeLen - 0.004 * S, rifleY + 0.056 * S, rifleZ);
    animGroup.add(scopeLens);
    lensGeo.dispose();

    // Front-left bay: twin spare magazines resting on foam
    const spareMagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.024 * S, 0.118 * S, 0.005 * S, 1, 2.5));
    for (const [mi, mx] of [-L.innerW * 0.34, -L.innerW * 0.24].entries()) {
      const sMag = makeMesh(`weapon_spare_mag_${mi + 1}`, spareMagGeo, matSteel);
      sMag.position.set(mx, L.cavityFloorY + foamFloorH + 0.010 * S, L.innerD * 0.25);
      sMag.rotation.y = (rand() - 0.5) * 0.08 + (mi === 0 ? 0.06 : -0.05);
      animGroup.add(sMag);
    }
    spareMagGeo.dispose();

    // Front-right bay: stylized tactical combat knife
    const knifeX = L.innerW * 0.22;
    const knifeZ = L.innerD * 0.25;
    const knifeY = L.cavityFloorY + foamFloorH + 0.014 * S;

    const kBladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.155 * S, 0.028 * S, 0.032 * S, 0.008 * S, 0.72));
    const kBlade = markNamedPart(makeMesh('weapon_knife_blade', kBladeGeo, matSteel));
    kBlade.rotation.set(Math.PI * 0.5, 0, -Math.PI * 0.5);
    kBlade.position.set(knifeX, knifeY, knifeZ);
    animGroup.add(kBlade);
    kBladeGeo.dispose();

    const kGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.018 * S, 0.056 * S, 0.004 * S, 1, 2.6));
    const kGuard = makeMesh('weapon_knife_guard', kGuardGeo, matBrass);
    kGuard.position.set(knifeX - 0.004 * S, knifeY, knifeZ);
    animGroup.add(kGuard);
    kGuardGeo.dispose();

    const kHandleGeo = makeRoundedBox(0.095 * S, 0.022 * S, 0.026 * S, 0.007 * S, 1, 2.4);
    const kHandle = makeMesh('weapon_knife_handle', kHandleGeo, matGrip);
    kHandle.position.set(knifeX - 0.054 * S, knifeY, knifeZ);
    animGroup.add(kHandle);
    kHandleGeo.dispose();
  }

  // Hinged lid assembly (Zeroed Rest Pose on lid_pivot; preview openAmount sunk into lidOffset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidSlabGeo = makeRoundedBox(L.baseW + 0.018 * S, L.lidH, L.baseD + 0.018 * S, 0.012 * S, 1, L.smoothVal);
  const lidMesh = markNamedPart(makeMesh('crate_lid', lidSlabGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidSlabGeo.dispose();

  // Underside protective foam pad on open lid interior
  const lidFoamGeo = makeRoundedBox(L.innerW - 0.024 * S, 0.016 * S, L.innerD - 0.024 * S, 0.004 * S, 1, 2.2);
  const lidFoam = makeMesh('crate_lid_foam', lidFoamGeo, matFoam);
  lidFoam.position.set(0, 0.002 * S, L.baseD * 0.5);
  lidOffset.add(lidFoam);
  lidFoamGeo.dispose();

  // Top lid reinforcing battens (3 cross ribs for top-down silhouette)
  const lidRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.022 * S, L.baseD + 0.008 * S, 0.006 * S, 1, L.smoothVal));
  for (const [ri, rx] of [-L.baseW * 0.36, 0, L.baseW * 0.36].entries()) {
    const rib = makeMesh(`crate_lid_rib_${ri}`, lidRibGeo, matBatten);
    rib.position.set(rx, L.lidH + 0.006 * S, L.baseD * 0.5);
    lidOffset.add(rib);
  }
  lidRibGeo.dispose();

  // Lid steel corner caps & front brass clasp hooks
  const lidCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, L.lidH + 0.014 * S, 0.062 * S, 0.009 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [0, 1]) {
      const cap = makeMesh(`crate_lid_cap_${sx > 0 ? 'l' : 'r'}_${sz === 1 ? 'f' : 'b'}`, lidCapGeo, matSteel);
      cap.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.lidH * 0.5, sz === 1 ? L.baseD - 0.014 * S : 0.014 * S);
      lidOffset.add(cap);
    }
  }
  lidCapGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.056 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  for (const [ci, cx] of [-L.baseW * 0.28, L.baseW * 0.28].entries()) {
    const clasp = makeMesh(`crate_lid_clasp_${ci === 0 ? 'l' : 'r'}`, claspGeo, matBrass);
    clasp.position.set(cx, L.lidH * 0.42, L.baseD + 0.014 * S);
    lidOffset.add(clasp);
  }
  claspGeo.dispose();

  // Lid top-surface military stencil decal (positioned between left and center ribs)
  const matLidStencil = makeCanvasDecal('mat_crate_lid_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2C94C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARMORY', w * 0.5, h * 0.36, w - 32);
    ctx2d.fillStyle = '#F2C94C';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('CLASS-A', w * 0.5, h * 0.68, w - 32);
  }, { width: 256, height: 128, roughness: 0.72, metalness: 0.04 });

  mountSurfaceDecal('crate_lid_stencil', lidMesh, matLidStencil, [L.baseW * 0.24, L.baseD * 0.48], {
    face: '+y',
    offsetUV: [L.baseW * 0.18, 0],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Strongly-bound sockets
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + foamFloorH + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['weapon_ranged', 'weapon_melee', 'pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.28, L.cavityFloorY + foamFloorH + 0.02 * S, L.innerD * 0.25], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.innerW * 0.22, L.cavityFloorY + foamFloorH + 0.02 * S, L.innerD * 0.25], [0, 0, 0], {
    accepts: ['weapon_melee', 'pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.020 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  // Analytical colliders (base body + moving lid)
  addAutoCollider(baseMesh, {
    name: 'col_crate_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_crate_lid',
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