// Asset: card_box | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized corrugated cardboard shipping box with dual hinged top flaps, recessed carry handles, shipping decals, smart RFID beacon, and toggleable packed interior contents.

export const meta = {
  id: 'card_box',
  name: 'Cardboard Shipping Box',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'stackable_prop', 'customizable_colorway'],
  sceneTags: ['cardboard', 'box', 'parcel', 'shipping', 'delivery', 'crate', 'warehouse', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of hollow box cavity for parcels, loot drops, or status VFX',
    slot_1: 'Front-left interior packing slot for small secondary items',
    top_stack: 'Top surface of rear lid flap for stacking smaller parcels or props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'kraft_brown',
      options: ['kraft_brown', 'express_white', 'hazard_crate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.56,
      max: 1.04,
      step: 0.04
    },
    hasContents: {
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
      label: 'Standard Kraft Parcel',
      values: { colorway: 'kraft_brown', accentColor: '', boxWidth: 0.76, hasContents: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Mailer',
      values: { colorway: 'express_white', accentColor: '', boxWidth: 0.56, hasContents: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Cargo Carton',
      values: { colorway: 'hazard_crate', accentColor: '', boxWidth: 1.04, hasContents: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active RFID Night Parcel',
      values: { colorway: 'hazard_crate', accentColor: '#00E5FF', boxWidth: 0.84, hasContents: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Express Box',
      values: { colorway: 'express_white', accentColor: '#FF9E2C', boxWidth: 0.96, hasContents: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'packing_tape_dispenser',
    'warehouse_hand_truck',
    'wooden_shipping_pallet',
    'bubble_wrap_parcel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['kraft_brown', 'express_white', 'hazard_crate'], 'kraft_brown');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.56, 1.04, 0.76);
  const hasContents = options.hasContents !== undefined ? Boolean(options.hasContents) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasContents, openAmount, nightMode, scale: scaleVal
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
    kraft_brown:   { card: '#B68653', inner: '#93663B', tape: '#D9B47E', strap: '#3B424D', guard: '#4C5563', parcel: '#2F6FD6', foam: '#EFE9DC', beacon: '#FF9E2C' },
    express_white: { card: '#E8E3D9', inner: '#C7BEB0', tape: '#2F6FD6', strap: '#2A3342', guard: '#525C6B', parcel: '#C93B4B', foam: '#F6F2EA', beacon: '#00E5FF' },
    hazard_crate:  { card: '#A87C4B', inner: '#7E5933', tape: '#E0A82E', strap: '#2B3038', guard: '#3B424D', parcel: '#3B8C5A', foam: '#E6DFD2', beacon: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.kraft_brown;
  const beaconHex = resolveHex(accentColor, pal.beacon);
  const tapeHex = accentColor ? resolveHex(accentColor, pal.tape) : pal.tape;

  const S = scaleVal;
  const baseW = boxWidth * S;
  const baseH = 0.52 * S;
  const baseD = 0.58 * S;
  const skidH = 0.016 * S;
  const wallThick = 0.028 * S;
  const cavityFloorY = 0.044 * S;
  const cavityW = baseW - wallThick * 2;
  const cavityD = baseD - wallThick * 2;
  const flapThick = 0.022 * S;
  const flapDepth = baseD * 0.5 - 0.006 * S;
  const lidHingeY = skidH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const frontHingeZ = baseD * 0.5;
  const strapX = baseW * 0.34;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, baseW, baseH, baseD, skidH, wallThick, cavityFloorY,
    cavityW, cavityD, flapThick, flapDepth, lidHingeY, lidHingeZ,
    frontHingeZ, strapX, smoothness
  });

  const matCard = makeMat('mat_card_outer', 'wood_natural', {
    color: pal.card,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cork',
    normalScale: 0.45,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matCardInner = makeMat('mat_card_inner', 'secondary_trim', {
    color: pal.inner,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cork',
    normalScale: 0.35
  });
  const matTape = makeMat('mat_packing_tape', 'cloth_accent', {
    color: tapeHex,
    roughness: 0.34,
    metalness: 0.06
  });
  const matStrap = makeMat('mat_poly_strap', 'secondary_trim', {
    color: pal.strap,
    roughness: 0.46,
    metalness: 0.12
  });
  const matHardware = makeMat('mat_box_hardware', 'metal_hardware', {
    color: pal.guard,
    roughness: 0.28,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matParcel = makeMat('mat_inner_parcel', 'primary_surface', {
    color: pal.parcel,
    roughness: 0.52,
    metalness: 0.04
  });
  const matFoam = makeMat('mat_packing_foam', 'cloth_accent', {
    color: pal.foam,
    roughness: 0.72,
    metalness: 0.02
  });
  const matBeacon = makeMat('mat_rfid_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.4 : 0.18,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.kraft_brown;
    const bHex = rHex(applied.accentColor, p.beacon);
    const tHex = applied.accentColor ? rHex(applied.accentColor, p.tape) : p.tape;
    if (matByName.mat_card_outer) matByName.mat_card_outer.color.set(p.card);
    if (matByName.mat_card_inner) matByName.mat_card_inner.color.set(p.inner);
    if (matByName.mat_packing_tape) matByName.mat_packing_tape.color.set(tHex);
    if (matByName.mat_poly_strap) matByName.mat_poly_strap.color.set(p.strap);
    if (matByName.mat_box_hardware) matByName.mat_box_hardware.color.set(p.guard);
    if (matByName.mat_inner_parcel) matByName.mat_inner_parcel.color.set(p.parcel);
    if (matByName.mat_packing_foam) matByName.mat_packing_foam.color.set(p.foam);
    if (matByName.mat_rfid_beacon) {
      matByName.mat_rfid_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_rfid_beacon, bHex, 0.18);
      setNightEmissive(matByName.mat_rfid_beacon, bHex, 1.4);
    }
  });

  const baseGeo = makeRecessedPanel(
    L.baseW,
    L.baseH,
    L.baseD,
    L.wallThick,
    L.baseH - L.cavityFloorY,
    0.012 * S,
    { upAxis: '+y' }
  );
  const baseMesh = markNamedPart(makeMesh('card_box_base', baseGeo, matCard));
  baseMesh.position.set(0, L.skidH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const innerRimGeo = makeRoundedBox(L.cavityW - 0.008 * S, 0.016 * S, L.cavityD - 0.008 * S, 0.004 * S, 1, L.smoothness);
  const innerFloorPad = makeMesh('card_box_floor_pad', innerRimGeo, matCardInner);
  innerFloorPad.position.set(0, L.skidH + L.cavityFloorY + 0.008 * S, 0);
  animGroup.add(innerFloorPad);
  innerRimGeo.dispose();

  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.095 * S, 0.068 * S, 0.012 * S, 2, L.smoothness));
  const stapleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.007 * S, 0.010 * S, 0.002 * S, 1, 2.4));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const guard = makeMesh(`corner_guard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGuardGeo, matHardware);
      guard.position.set(
        sx * (L.baseW * 0.5 - 0.024 * S),
        0.0475 * S,
        sz * (L.baseD * 0.5 - 0.024 * S)
      );
      animGroup.add(guard);
    }

    const handleGeo = makeRecessedPanel(
      0.020 * S,
      0.068 * S,
      0.165 * S,
      0.014 * S,
      0.012 * S,
      0.005 * S,
      { upAxis: sx > 0 ? '+x' : '-x' }
    );
    const handleBay = markNamedPart(makeMesh(`side_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matCardInner));
    handleBay.position.set(sx * (L.baseW * 0.5 + 0.006 * S), L.skidH + L.baseH * 0.68, 0);
    animGroup.add(handleBay);
    handleGeo.dispose();

    for (let st = 0; st < 3; st++) {
      const staple = makeMesh(`box_staple_${sx > 0 ? 'l' : 'r'}_${st + 1}`, stapleGeo, matHardware);
      staple.rotation.y = Math.PI * 0.5;
      staple.position.set(
        sx * (L.baseW * 0.5 + 0.004 * S),
        L.skidH + L.baseH * (0.24 + st * 0.16),
        L.baseD * 0.32
      );
      animGroup.add(staple);
    }
  }
  cornerGuardGeo.dispose();
  stapleGeo.dispose();

  const strapVertGeo = makeRoundedBox(0.026 * S, L.baseH + 0.010 * S, 0.008 * S, 0.002 * S, 1, 2.5);
  const strapBotGeo = makeRoundedBox(0.028 * S, L.skidH, L.baseD + 0.018 * S, 0.003 * S, 1, 2.5);
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.048 * S, 0.016 * S, 0.005 * S, 1, 2.6));

  for (const [bIdx, bx] of [[1, -L.strapX], [2, L.strapX]]) {
    const strapBot = makeMesh(`strap_bottom_${bIdx}`, strapBotGeo, matStrap);
    strapBot.position.set(bx, L.skidH * 0.5, 0);
    animGroup.add(strapBot);

    for (const sz of [-1, 1]) {
      const strapSide = makeMesh(`strap_wall_${bIdx}_${sz > 0 ? 'f' : 'b'}`, strapVertGeo, matStrap);
      strapSide.position.set(bx, L.skidH + L.baseH * 0.5, sz * (L.baseD * 0.5 + 0.007 * S));
      animGroup.add(strapSide);
    }

    const buckle = makeMesh(`strap_buckle_${bIdx}`, buckleGeo, matHardware);
    buckle.position.set(bx, L.skidH + L.baseH * 0.72, L.baseD * 0.5 + 0.012 * S);
    animGroup.add(buckle);
  }
  strapVertGeo.dispose();
  strapBotGeo.dispose();
  buckleGeo.dispose();

  const tapeDropGeo = makeRoundedBox(0.095 * S, 0.115 * S, 0.006 * S, 0.002 * S, 1, 2.4);
  for (const sz of [-1, 1]) {
    const tapeDrop = makeMesh(`tape_drop_${sz > 0 ? 'front' : 'back'}`, tapeDropGeo, matTape);
    tapeDrop.position.set(0, L.lidHingeY - 0.062 * S, sz * (L.baseD * 0.5 + 0.006 * S));
    animGroup.add(tapeDrop);
  }
  tapeDropGeo.dispose();

  const trackerBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.056 * S, 0.022 * S, 0.008 * S, 2, L.smoothness));
  const trackerBody = markNamedPart(makeMesh('rfid_tracker_pod', trackerBodyGeo, matHardware));
  trackerBody.position.set(-L.baseW * 0.21, L.lidHingeY - 0.075 * S, L.baseD * 0.5 + 0.012 * S);
  animGroup.add(trackerBody);
  trackerBodyGeo.dispose();

  const beaconGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
  const beaconMesh = markNamedPart(makeMesh('rfid_beacon_led', beaconGeo, matBeacon, false));
  beaconMesh.position.set(-L.baseW * 0.19, L.lidHingeY - 0.075 * S, L.baseD * 0.5 + 0.024 * S);
  animGroup.add(beaconMesh);
  beaconGeo.dispose();

  const matShippingDecal = makeCanvasDecal('mat_shipping_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F3EA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#242933';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(18, 18, w - 36, 56);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('PRIORITY PARCEL', 32, 58, w - 64);
    ctx2d.fillStyle = '#1E242E';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('BOX-KL-01 · FRAGILE', 32, 114, w - 64);
    ctx2d.fillStyle = '#525964';
    ctx2d.font = '20px monospace';
    ctx2d.fillText('WT: 4.8 KG  ZONE: A-12', 32, 148, w - 64);
    ctx2d.fillStyle = '#14181F';
    for (let bx = 34; bx < w - 42; bx += 14) {
      const bw = (bx % 28 === 0) ? 7 : 3;
      ctx2d.fillRect(bx, 174, bw, 76);
    }
  }, { width: 384, height: 272, roughness: 0.42, metalness: 0.02 });
  mountSurfaceDecal('shipping_label_front', baseMesh, matShippingDecal, [L.baseW * 0.42, L.baseH * 0.44], {
    face: '+z',
    offsetUV: [0.02 * S, -0.065 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matBackIcons = makeCanvasDecal('mat_handling_icons_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242933';
    ctx2d.strokeStyle = '#242933';
    ctx2d.lineWidth = 7;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.beginPath();
    ctx2d.moveTo(58, 92); ctx2d.lineTo(58, 36);
    ctx2d.moveTo(42, 52); ctx2d.lineTo(58, 32); ctx2d.lineTo(74, 52);
    ctx2d.moveTo(96, 92); ctx2d.lineTo(96, 36);
    ctx2d.moveTo(80, 52); ctx2d.lineTo(96, 32); ctx2d.lineTo(112, 52);
    ctx2d.moveTo(38, 102); ctx2d.lineTo(116, 102);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(194, 58, 28, Math.PI, 0, false);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.moveTo(194, 58); ctx2d.lineTo(194, 100);
    ctx2d.stroke();
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('KEEP DRY', 142, 114, 104);
  }, { width: 256, height: 128, roughness: 0.65, metalness: 0.02 });
  mountSurfaceDecal('handling_icons_back', baseMesh, matBackIcons, [L.baseW * 0.40, L.baseH * 0.30], {
    face: '-z',
    offsetUV: [0, -0.055 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const dustLipGeo = makeRoundedBox(0.055 * S, L.flapThick * 0.72, L.cavityD - 0.024 * S, 0.004 * S, 1, L.smoothness);
  for (const sx of [-1, 1]) {
    const dustLip = makeMesh(`dust_flap_${sx > 0 ? 'l' : 'r'}`, dustLipGeo, matCardInner);
    dustLip.position.set(sx * (L.cavityW * 0.5 - 0.026 * S), L.lidHingeY - L.flapThick * 0.75, 0);
    dustLip.rotation.z = sx * (0.14 - openAmount * 0.22);
    animGroup.add(dustLip);
  }
  dustLipGeo.dispose();

  if (hasContents) {
    const cushionGeo = makeRoundedBox(L.cavityW * 0.88, 0.038 * S, L.cavityD * 0.84, 0.012 * S, 2, L.smoothness);
    const cushionMesh = markNamedPart(makeMesh('inner_foam_bed', cushionGeo, matFoam));
    cushionMesh.position.set(0, L.skidH + L.cavityFloorY + 0.036 * S, 0);
    animGroup.add(cushionMesh);
    cushionGeo.dispose();

    const innerBoxW = L.cavityW * 0.46;
    const innerBoxH = L.baseH * 0.42;
    const innerBoxD = L.cavityD * 0.48;
    const parcelGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerBoxW, innerBoxH, innerBoxD, 0.014 * S, 2, L.smoothness));
    const parcelMesh = markNamedPart(makeMesh('inner_wrapped_parcel', parcelGeo, matParcel));
    parcelMesh.position.set(-L.cavityW * 0.16, L.skidH + L.cavityFloorY + 0.055 * S + innerBoxH * 0.5, -L.cavityD * 0.10);
    parcelMesh.rotation.y = (rand() - 0.5) * 0.14;
    animGroup.add(parcelMesh);
    parcelGeo.dispose();

    const ribbonGeo = makeRoundedBox(innerBoxW + 0.010 * S, 0.026 * S, innerBoxD * 0.26, 0.004 * S, 1, 2.4);
    const ribbonMesh = makeMesh('inner_parcel_band', ribbonGeo, matTape);
    ribbonMesh.position.set(parcelMesh.position.x, parcelMesh.position.y + innerBoxH * 0.5 + 0.004 * S, parcelMesh.position.z);
    ribbonMesh.rotation.y = parcelMesh.rotation.y;
    animGroup.add(ribbonMesh);
    ribbonGeo.dispose();

    const tubeLen = L.cavityD * 0.62;
    const rTube = 0.044 * S;
    const tubeGeo = makeLatheProfile(
      [[0, -tubeLen * 0.5], [rTube, -tubeLen * 0.5], [rTube, tubeLen * 0.5], [0, tubeLen * 0.5]],
      12
    );
    const tubeMesh = markNamedPart(makeMesh('inner_mail_tube', tubeGeo, matCard));
    tubeMesh.rotation.x = Math.PI * 0.5;
    tubeMesh.rotation.z = 0.08;
    tubeMesh.position.set(L.cavityW * 0.24, L.skidH + L.cavityFloorY + 0.056 * S + rTube, L.cavityD * 0.04);
    animGroup.add(tubeMesh);
    tubeGeo.dispose();

    const peanutGeo = makeSmoothBlob(0.034 * S, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.6, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.85, seed: 19
    });
    const peanutCoords = [
      [1, 0.14, 0.24],
      [2, -0.22, 0.28],
      [3, 0.24, -0.26],
      [4, 0.04, 0.20]
    ];
    for (const [pi, px, pz] of peanutCoords) {
      const peanut = makeMesh(`packing_peanut_${pi}`, peanutGeo, matFoam);
      peanut.position.set(
        px * L.cavityW,
        L.skidH + L.cavityFloorY + 0.082 * S,
        pz * L.cavityD
      );
      peanut.rotation.set(0.2 * pi, 0.85 * pi, 0.15 * pi);
      animGroup.add(peanut);
    }
    peanutGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-135, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.92, 0, 0] });

  const flapGeo = makeRoundedBox(L.baseW - 0.010 * S, L.flapThick, L.flapDepth, 0.007 * S, 2, L.smoothness);
  const flapRearMesh = markNamedPart(makeMesh('card_box_flap_rear', flapGeo, matCard));
  flapRearMesh.position.set(0, L.flapThick * 0.5, L.flapDepth * 0.5 + 0.002 * S);
  lidOffset.add(flapRearMesh);

  const topTapeGeo = makeRoundedBox(L.baseW - 0.030 * S, 0.006 * S, 0.072 * S, 0.002 * S, 1, 2.4);
  const rearTopTape = makeMesh('flap_rear_tape', topTapeGeo, matTape);
  rearTopTape.position.set(0, L.flapThick + 0.004 * S, L.flapDepth - 0.036 * S);
  lidOffset.add(rearTopTape);

  const flapFrontPivot = markNamedPart(mountPivotAtLocal('flap_front_pivot', animGroup, [0, L.lidHingeY, L.frontHingeZ], {
    role: 'flap_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 135] },
    defaultOpenRatio: openAmount
  }));
  const flapFrontOffset = makeOffsetGroup(flapFrontPivot, 'flap_front_offset', { rot: [openAmount * 1.92, 0, 0] });

  const flapFrontMesh = markNamedPart(makeMesh('card_box_flap_front', flapGeo, matCard));
  flapFrontMesh.position.set(0, L.flapThick * 0.5, -(L.flapDepth * 0.5 + 0.002 * S));
  flapFrontOffset.add(flapFrontMesh);

  const frontTopTape = makeMesh('flap_front_tape', topTapeGeo, matTape);
  frontTopTape.position.set(0, L.flapThick + 0.004 * S, -(L.flapDepth - 0.036 * S));
  flapFrontOffset.add(frontTopTape);

  flapGeo.dispose();
  topTapeGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.skidH + L.cavityFloorY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.cavityW * 0.24, L.skidH + L.cavityFloorY + 0.08 * S, L.cavityD * 0.18], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.flapThick + 0.008 * S, L.flapDepth * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseMesh, {
    name: 'col_card_box_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(flapRearMesh, {
    name: 'col_card_box_lid',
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