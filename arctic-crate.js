// Asset: arctic_crate | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'arctic_crate',
  name: 'Arctic Expedition Crate',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['arctic', 'polar', 'expedition', 'crate', 'supply', 'snow', 'container', 'outdoor'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside insulated arctic crate cavity for thermal rations, flares, or survival pickups',
    slot_1: 'Left interior thermal bay for cylindrical fuel or oxygen canisters',
    slot_2: 'Right interior thermal bay for ration bricks or field radio kits',
    top_stack: 'Top center of closed lid for stacking secondary supply boxes, lanterns, or snowshoes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'polar_orange',
      options: ['polar_orange', 'glacier_navy', 'frost_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crateWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.72,
      max: 1.24,
      step: 0.04
    },
    hasSupplyLoad: {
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
      label: 'Polar Orange Supply Crate',
      values: { colorway: 'polar_orange', accentColor: '', crateWidth: 0.96, hasSupplyLoad: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Field Case',
      values: { colorway: 'glacier_navy', accentColor: '', crateWidth: 0.72, hasSupplyLoad: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Tundra Cargo Crate',
      values: { colorway: 'frost_olive', accentColor: '', crateWidth: 1.24, hasSupplyLoad: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arctic Night Beacon Crate',
      values: { colorway: 'glacier_navy', accentColor: '#00E5FF', crateWidth: 1.00, hasSupplyLoad: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Outpost Box',
      values: { colorway: 'polar_orange', accentColor: '#FF9E2C', crateWidth: 1.12, hasSupplyLoad: false, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'arctic_fuel_canister',
    'polar_signal_lantern',
    'expedition_snow_sled',
    'ice_core_drill_case'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['polar_orange', 'glacier_navy', 'frost_olive'], 'polar_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.72, 1.24, 0.96);
  const hasSupplyLoad = options.hasSupplyLoad !== undefined ? Boolean(options.hasSupplyLoad) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, crateWidth, hasSupplyLoad, openAmount, nightMode, scale: scaleVal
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
    polar_orange: {
      body: '#D8642A',
      frame: '#353F4B',
      metal: '#B4C2CE',
      liner: '#5B6B7C',
      snow: '#EDF5FC',
      canister: '#C93B4B',
      ration: '#E2C285',
      beacon: '#00E5FF'
    },
    glacier_navy: {
      body: '#2E5B88',
      frame: '#43505F',
      metal: '#C0CEDB',
      liner: '#4C5D70',
      snow: '#EFF7FD',
      canister: '#D8642A',
      ration: '#D6C4A0',
      beacon: '#00E5FF'
    },
    frost_olive: {
      body: '#4A6B53',
      frame: '#333A42',
      metal: '#D4A24C',
      liner: '#56625B',
      snow: '#ECF4FA',
      canister: '#C93B4B',
      ration: '#DFC592',
      beacon: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.polar_orange;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const baseW = crateWidth * S;
  const baseH = 0.40 * S;
  const baseD = 0.58 * S;
  const skidH = 0.044 * S;
  const lidH = 0.105 * S;
  const archH = 0.068 * S;
  const wallT = 0.056 * S;
  const cavityFloorY = skidH + baseH * 0.27;
  const lidHingeY = skidH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const rRivet = 0.011 * S;
  const rCanister = 0.068 * S;
  const rBeacon = 0.022 * S;
  const L = strictLayout({
    S, baseW, baseH, baseD, skidH, lidH, archH, wallT,
    cavityFloorY, lidHingeY, lidHingeZ, rRivet, rCanister, rBeacon,
    hasSupplyLoad
  });

  const matBody = makeMat('mat_crate_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.62,
    metalness: 0.04,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matFrame = makeMat('mat_crate_frame', 'secondary_trim', {
    color: pal.frame,
    roughness: 0.48,
    metalness: 0.34,
    hdrMetalness: 0.72,
    weathering: 'subtle'
  });
  const matMetal = makeMat('mat_crate_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matLiner = makeMat('mat_crate_liner', 'cloth_accent', {
    color: pal.liner,
    roughness: 0.86,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matSnow = makeMat('mat_crate_snow', 'stone_mineral', {
    color: pal.snow,
    roughness: 0.90,
    metalness: 0.0,
    aoMode: 'cool'
  });
  const matCanister = makeMat('mat_supply_canister', 'primary_surface', {
    color: pal.canister,
    roughness: 0.36,
    metalness: 0.24,
    hdrMetalness: 0.55
  });
  const matRation = makeMat('mat_supply_ration', 'cloth_accent', {
    color: pal.ration,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matBeacon = makeMat('mat_crate_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.42 : 0.20,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.42,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.polar_orange;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_crate_body) matByName.mat_crate_body.color.set(p.body);
    if (matByName.mat_crate_frame) matByName.mat_crate_frame.color.set(p.frame);
    if (matByName.mat_crate_metal) matByName.mat_crate_metal.color.set(p.metal);
    if (matByName.mat_crate_liner) matByName.mat_crate_liner.color.set(p.liner);
    if (matByName.mat_crate_snow) matByName.mat_crate_snow.color.set(p.snow);
    if (matByName.mat_supply_canister) matByName.mat_supply_canister.color.set(p.canister);
    if (matByName.mat_supply_ration) matByName.mat_supply_ration.color.set(p.ration);
    if (matByName.mat_crate_beacon) {
      matByName.mat_crate_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_crate_beacon, bHex, 0.20);
      setNightEmissive(matByName.mat_crate_beacon, bHex, 1.42);
    }
  });

  // Base sled skids resting flat on y = 0
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.skidH, L.baseD + 0.048 * S, 0.012 * S, 2, 2.45));
  for (const sx of [-1, 1]) {
    const skid = markNamedPart(makeMesh(`crate_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matFrame));
    skid.position.set(sx * (L.baseW * 0.5 - 0.075 * S), L.skidH * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  const crossTieGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.14 * S, L.skidH * 0.62, 0.052 * S, 0.008 * S, 1, 2.6));
  for (const sz of [-1, 1]) {
    const tie = makeMesh(`crate_skid_tie_${sz > 0 ? 'f' : 'b'}`, crossTieGeo, matFrame);
    tie.position.set(0, L.skidH * 0.58, sz * (L.baseD * 0.5 - 0.09 * S));
    animGroup.add(tie);
  }
  crossTieGeo.dispose();

  // Hollow insulated crate body
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.baseH * 0.73, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('crate_base', baseGeo, matBody));
  baseMesh.position.set(0, L.skidH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Interior thermal foam floor pad
  const linerPadGeo = makeRoundedBox(L.baseW - L.wallT * 2.18, 0.022 * S, L.baseD - L.wallT * 2.18, 0.006 * S, 1, 2.4);
  const linerPad = markNamedPart(makeMesh('crate_thermal_liner', linerPadGeo, matLiner));
  linerPad.position.set(0, L.cavityFloorY + 0.011 * S, 0);
  animGroup.add(linerPad);
  linerPadGeo.dispose();

  // Reinforced corner bumpers, rivets, and side grab handles
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.baseH + 0.014 * S, 0.064 * S, 0.012 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.042 * S, L.baseD - 0.11 * S, 0.006 * S, 1, 2.6));
  const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.072 * S, 0.145 * S, 0.005 * S, 1, 2.6));
  const handleRingGeo = new THREE.TorusGeometry(0.046 * S, 0.011 * S, 8, 14);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const corner = makeMesh(`crate_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matFrame);
      corner.position.set(sx * (L.baseW * 0.5 - 0.018 * S), L.skidH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.018 * S));
      animGroup.add(corner);

      for (const [ri, ry] of [[1, 0.18], [2, 0.82]]) {
        const rivet = makeMesh(`crate_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${ri}`, rivetGeo, matMetal);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.016 * S), L.skidH + L.baseH * ry, sz * (L.baseD * 0.5 + 0.014 * S));
        animGroup.add(rivet);
      }
    }

    const sideRib = makeMesh(`crate_side_rib_${sx > 0 ? 'l' : 'r'}`, sideRibGeo, matFrame);
    sideRib.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.skidH + L.baseH * 0.24, 0);
    animGroup.add(sideRib);

    const hPlate = makeMesh(`crate_handle_plate_${sx > 0 ? 'l' : 'r'}`, handlePlateGeo, matFrame);
    hPlate.position.set(sx * (L.baseW * 0.5 + 0.006 * S), L.skidH + L.baseH * 0.62, 0);
    animGroup.add(hPlate);

    const handle = markNamedPart(makeMesh(`crate_handle_${sx > 0 ? 'l' : 'r'}`, handleRingGeo, matMetal));
    handle.rotation.y = Math.PI * 0.5;
    handle.position.set(sx * (L.baseW * 0.5 + 0.020 * S), L.skidH + L.baseH * 0.58, 0);
    animGroup.add(handle);
  }
  cornerGeo.dispose();
  rivetGeo.dispose();
  sideRibGeo.dispose();
  handlePlateGeo.dispose();
  handleRingGeo.dispose();

  // Front lower scuff guard & rear stiffening rail + twin rear hinge knuckles (back_34 detail)
  const frontRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.11 * S, 0.036 * S, 0.018 * S, 0.006 * S, 1, 2.6));
  const frontRail = makeMesh('crate_front_scuff_rail', frontRailGeo, matFrame);
  frontRail.position.set(0, L.skidH + 0.032 * S, L.baseD * 0.5 + 0.005 * S);
  animGroup.add(frontRail);

  const rearRail = makeMesh('crate_rear_stiff_rail', frontRailGeo, matFrame);
  rearRail.position.set(0, L.skidH + L.baseH * 0.36, -L.baseD * 0.5 - 0.005 * S);
  animGroup.add(rearRail);
  frontRailGeo.dispose();

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.072 * S, 0.032 * S, 0.008 * S, 1, 2.5));
  const hingePinGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.084 * S, 8);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`crate_rear_hinge_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matMetal);
    knuckle.position.set(sx * (L.baseW * 0.28), L.lidHingeY - 0.022 * S, L.lidHingeZ - 0.012 * S);
    animGroup.add(knuckle);

    const pin = makeMesh(`crate_hinge_pin_${sx > 0 ? 'l' : 'r'}`, hingePinGeo, matFrame);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(sx * (L.baseW * 0.28), L.lidHingeY, L.lidHingeZ - 0.014 * S);
    animGroup.add(pin);
  }
  hingeKnuckleGeo.dispose();
  hingePinGeo.dispose();

  // Front twin latch housings & central thermal beacon affordance
  const latchBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.095 * S, 0.026 * S, 0.008 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const lBase = markNamedPart(makeMesh(`crate_latch_base_${sx > 0 ? 'l' : 'r'}`, latchBaseGeo, matMetal));
    lBase.position.set(sx * (L.baseW * 0.27), L.lidHingeY - 0.056 * S, L.baseD * 0.5 + 0.011 * S);
    animGroup.add(lBase);
  }
  latchBaseGeo.dispose();

  const beaconHouseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.072 * S, 0.028 * S, 0.010 * S, 2, 2.4));
  const beaconHouse = markNamedPart(makeMesh('crate_beacon_housing', beaconHouseGeo, matFrame));
  beaconHouse.position.set(0, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.011 * S);
  animGroup.add(beaconHouse);
  beaconHouseGeo.dispose();

  const beaconLensGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBeacon, 0)));
  const beaconLens = markNamedPart(makeMesh('crate_beacon_lens', beaconLensGeo, matBeacon, false));
  beaconLens.scale.set(1.25, 0.85, 0.65);
  beaconLens.position.set(0, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.026 * S);
  animGroup.add(beaconLens);
  beaconLensGeo.dispose();

  // Crisp polar expedition stencil decal on unobstructed front lower-center panel
  const matStencilDecal = makeCanvasDecal('mat_arctic_stencil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(24, 32, 42, 0.88)';
    ctx2d.fillRect(6, 6, w - 12, h - 12);
    ctx2d.strokeStyle = '#EEF5FB';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);

    // Polar hazard corner bars
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(18, 18, 28, h - 36);
    ctx2d.fillRect(w - 46, 18, 28, h - 36);

    // Snowflake emblem left-center
    const cx = 104;
    const cy = h * 0.5;
    ctx2d.strokeStyle = '#8FD3F4';
    ctx2d.lineWidth = 5;
    for (let k = 0; k < 3; k++) {
      const ang = (k * Math.PI) / 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx - Math.cos(ang) * 28, cy - Math.sin(ang) * 28);
      ctx2d.lineTo(cx + Math.cos(ang) * 28, cy + Math.sin(ang) * 28);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARCTIC-07', 152, h * 0.39, w - 214);

    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('POLAR THERMAL', 152, h * 0.68, w - 214);
  }, { width: 512, height: 192, roughness: 0.42, metalness: 0.12 });

  const stencilW = Math.min(0.36 * S, L.baseW * 0.46);
  mountSurfaceDecal('crate_front_stencil', baseMesh, matStencilDecal, [stencilW, 0.135 * S], {
    face: '+z',
    offsetUV: [0, -0.048 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Interior expedition supplies (structure knob)
  if (L.hasSupplyLoad) {
    const canH = 0.22 * S;
    const canGeo = makeLatheProfile([
      [0, 0],
      [L.rCanister * 0.94, 0],
      [L.rCanister, 0.015 * S],
      [L.rCanister, canH * 0.78],
      [L.rCanister * 0.86, canH * 0.88],
      [L.rCanister * 0.42, canH * 0.92],
      [L.rCanister * 0.42, canH],
      [0, canH]
    ], 14);
    const capGeo = new THREE.CylinderGeometry(L.rCanister * 0.34, L.rCanister * 0.34, 0.028 * S, 10);

    const canX = -L.baseW * 0.23;
    for (const [ci, cz] of [[1, -0.095 * S], [2, 0.095 * S]]) {
      const can = markNamedPart(makeMesh(`supply_canister_${ci}`, canGeo, matCanister));
      can.position.set(canX, L.cavityFloorY + 0.020 * S, cz);
      animGroup.add(can);

      const cap = makeMesh(`supply_canister_cap_${ci}`, capGeo, matMetal);
      cap.position.set(canX, L.cavityFloorY + 0.020 * S + canH + 0.010 * S, cz);
      animGroup.add(cap);
    }
    canGeo.dispose();
    capGeo.dispose();

    const rationW = Math.min(0.24 * S, L.baseW * 0.28);
    const rationH = 0.072 * S;
    const rationD = 0.18 * S;
    const rationGeo = makeRoundedBox(rationW, rationH, rationD, 0.012 * S, 2, 2.3);
    const rationBandGeo = makeRoundedBox(rationW + 0.008 * S, rationH + 0.008 * S, 0.032 * S, 0.004 * S, 1, 2.5);
    const rationX = L.baseW * 0.17;
    for (const [ri, ry, yaw] of [[1, 0, 0.04], [2, rationH + 0.004 * S, -0.06]]) {
      const rBox = markNamedPart(makeMesh(`supply_ration_${ri}`, rationGeo, matRation));
      rBox.position.set(rationX, L.cavityFloorY + 0.022 * S + rationH * 0.5 + ry, -0.04 * S);
      rBox.rotation.y = yaw;
      animGroup.add(rBox);

      const rBand = makeMesh(`supply_ration_band_${ri}`, rationBandGeo, matFrame);
      rBand.position.copy(rBox.position);
      rBand.rotation.y = yaw;
      animGroup.add(rBand);
    }
    rationGeo.dispose();
    rationBandGeo.dispose();

    const flareGeo = new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.18 * S, 10);
    const flare = markNamedPart(makeMesh('supply_beacon_flare', flareGeo, matBeacon, false));
    flare.rotation.z = Math.PI * 0.5;
    flare.rotation.y = 0.14;
    flare.position.set(L.baseW * 0.12, L.cavityFloorY + 0.046 * S, 0.13 * S);
    animGroup.add(flare);
    flareGeo.dispose();
  }

  // Zeroed Rest Pose articulated lid
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 0.96, L.lidH, L.baseD, L.baseD * 0.94, L.archH, {
    hollow: true,
    wallThickness: 0.036 * S
  });
  const lidMesh = markNamedPart(makeMesh('crate_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Twin armored lid ribs (hollow to match vaulted lid clearance)
  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.072 * S, 0.068 * S, L.lidH + 0.016 * S, L.baseD + 0.026 * S, L.baseD * 0.94 + 0.026 * S, L.archH + 0.014 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  for (const [bi, bx] of [[1, -L.baseW * 0.27], [2, L.baseW * 0.27]]) {
    const band = makeMesh(`crate_lid_band_${bi}`, lidBandGeo, matFrame);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  // Twin front lid clasps aligning with base latches
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.076 * S, 0.024 * S, 0.007 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const clasp = makeMesh(`crate_lid_clasp_${sx > 0 ? 'l' : 'r'}`, claspGeo, matMetal);
    clasp.position.set(sx * (L.baseW * 0.27), -0.010 * S, L.baseD + 0.016 * S);
    lidOffset.add(clasp);
  }
  claspGeo.dispose();

  // Asymmetric vinyl snow drift cap on left-rear lid crown (leaves top_stack center clear)
  const snowMainGeo = makeSmoothBlob(0.145 * S, {
    wSeg: 14, hSeg: 10, amp: 0.10, freq: 2.6, scaleX: 1.55, scaleY: 0.30, scaleZ: 1.15, seed: 19
  });
  const snowMain = markNamedPart(makeMesh('crate_snow_drift_main', snowMainGeo, matSnow));
  snowMain.position.set(-L.baseW * 0.22, L.lidH + L.archH * 0.86, L.baseD * 0.36);
  snowMain.rotation.y = (rand() - 0.5) * 0.10;
  lidOffset.add(snowMain);
  snowMainGeo.dispose();

  const snowSubGeo = makeSmoothBlob(0.088 * S, {
    wSeg: 12, hSeg: 8, amp: 0.09, freq: 3.1, scaleX: 1.35, scaleY: 0.28, scaleZ: 1.05, seed: 37
  });
  const snowSub = makeMesh('crate_snow_drift_corner', snowSubGeo, matSnow);
  snowSub.position.set(L.baseW * 0.32, L.lidH + L.archH * 0.78, L.baseD * 0.22);
  lidOffset.add(snowSub);
  snowSubGeo.dispose();

  // Standard sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.baseW * 0.23, L.cavityFloorY + 0.03 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.baseW * 0.17, L.cavityFloorY + 0.03 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.008 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_arctic_crate_body',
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