// Asset: warehouse_cardboard_box | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'warehouse_cardboard_box',
  name: 'Warehouse Cardboard Box',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'stackable_cargo', 'destructible_prop', 'customizable_colorway'],
  sceneTags: ['warehouse', 'logistics', 'cardboard', 'box', 'shipping', 'cargo', 'crate', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside corrugated box cavity for packed parcels, foam inserts, or loot drops',
    top_stack: 'Top center of rear closed flap for stacking secondary parcels or clipboards',
    slot_1: 'Front-left interior cargo bay anchor for small consumables'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'kraft_standard',
      options: ['kraft_standard', 'hazmat_amber', 'coldchain_white']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.74,
      min: 0.54,
      max: 0.94,
      step: 0.04
    },
    hasCargoAndGuards: {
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
      values: { colorway: 'kraft_standard', accentColor: '', boxWidth: 0.74, hasCargoAndGuards: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Unstrapped Carton',
      values: { colorway: 'kraft_standard', accentColor: '', boxWidth: 0.54, hasCargoAndGuards: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Hazmat Freight',
      values: { colorway: 'hazmat_amber', accentColor: '', boxWidth: 0.94, hasCargoAndGuards: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Cold-Chain Smart Cargo',
      values: { colorway: 'coldchain_white', accentColor: '#00E5FF', boxWidth: 0.78, hasCargoAndGuards: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Wide Utility Box',
      values: { colorway: 'hazmat_amber', accentColor: '#FF9E2C', boxWidth: 0.86, hasCargoAndGuards: false, openAmount: 0.8, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'wooden_shipping_pallet',
    'warehouse_hand_truck',
    'heavy_storage_crate',
    'barcode_scanner_terminal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['kraft_standard', 'hazmat_amber', 'coldchain_white'], 'kraft_standard');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.54, 0.94, 0.74);
  const hasCargoAndGuards = options.hasCargoAndGuards !== undefined ? Boolean(options.hasCargoAndGuards) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasCargoAndGuards, openAmount, nightMode, scale: scaleVal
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
    kraft_standard: {
      cardboard: '#B88958',
      inner: '#9A6F42',
      tape: '#D9BC8C',
      strap: '#2E3B4E',
      guard: '#4A525E',
      metal: '#B8C4D0',
      parcelA: '#E6D5B8',
      parcelB: '#4D7EA8',
      foam: '#E8ECF0',
      led: '#3FB950'
    },
    hazmat_amber: {
      cardboard: '#C28A3C',
      inner: '#9B6B28',
      tape: '#E5A922',
      strap: '#2B2F36',
      guard: '#D98A1E',
      metal: '#9CA6B2',
      parcelA: '#D96B27',
      parcelB: '#3A414A',
      foam: '#D5DCE4',
      led: '#FF9E2C'
    },
    coldchain_white: {
      cardboard: '#DCE4EC',
      inner: '#B8C4D0',
      tape: '#3A86C8',
      strap: '#1E4E79',
      guard: '#58728C',
      metal: '#C4D0DC',
      parcelA: '#78B7E2',
      parcelB: '#2F5D8A',
      foam: '#F2F6FA',
      led: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.kraft_standard;
  const ledHex = resolveHex(accentColor, pal.led);
  const strapHex = resolveHex(accentColor, pal.strap);

  const S = scaleVal;
  const boxW = boxWidth * S;
  const boxH = 0.54 * S;
  const boxD = 0.58 * S;
  const wallT = 0.024 * S;
  const flapT = 0.016 * S;
  const floorT = 0.032 * S;
  const recessDepth = boxH - floorT;
  const innerW = boxW - wallT * 2.2;
  const innerD = boxD - wallT * 2.2;
  const strapOffsetX = boxW * 0.28;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.8, 2.45);

  const L = strictLayout({
    S, boxW, boxH, boxD, wallT, flapT, floorT, recessDepth,
    innerW, innerD, strapOffsetX, smooth
  });

  const matCardboard = makeMat('mat_cardboard_outer', 'primary_surface', {
    color: pal.cardboard, roughness: 0.86, metalness: 0.01,
    microTexture: true, microKind: 'cork', normalScale: 0.42,
    weathering: roleProfile.weatheringPreset
  });
  const matInner = makeMat('mat_cardboard_inner', 'wood_natural', {
    color: pal.inner, roughness: 0.88, metalness: 0.01,
    microTexture: true, microKind: 'cork', normalScale: 0.35
  });
  const matTape = makeMat('mat_packing_tape', 'secondary_trim', {
    color: pal.tape, roughness: 0.34, metalness: 0.04
  });
  const matStrap = makeMat('mat_poly_strap', 'cloth_accent', {
    color: strapHex, roughness: 0.54, metalness: 0.04,
    microTexture: true, microKind: 'cloth', normalScale: 0.35
  });
  const matGuard = makeMat('mat_corner_guard', 'secondary_trim', {
    color: pal.guard, roughness: 0.48, metalness: 0.08
  });
  const matMetal = makeMat('mat_metal_buckle', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matParcelA = makeMat('mat_parcel_a', 'cloth_accent', {
    color: pal.parcelA, roughness: 0.74, metalness: 0.02
  });
  const matParcelB = makeMat('mat_parcel_b', 'cloth_accent', {
    color: pal.parcelB, roughness: 0.62, metalness: 0.05
  });
  const matFoam = makeMat('mat_foam_pad', 'stone_mineral', {
    color: pal.foam, roughness: 0.90, metalness: 0.0
  });
  const matRfidLed = makeMat('mat_rfid_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.40 : 0.18,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.kraft_standard;
    const lHex = rHex(applied.accentColor, p.led);
    const sHex = rHex(applied.accentColor, p.strap);
    if (matByName.mat_cardboard_outer) matByName.mat_cardboard_outer.color.set(p.cardboard);
    if (matByName.mat_cardboard_inner) matByName.mat_cardboard_inner.color.set(p.inner);
    if (matByName.mat_packing_tape) matByName.mat_packing_tape.color.set(p.tape);
    if (matByName.mat_poly_strap) matByName.mat_poly_strap.color.set(sHex);
    if (matByName.mat_corner_guard) matByName.mat_corner_guard.color.set(p.guard);
    if (matByName.mat_metal_buckle) matByName.mat_metal_buckle.color.set(p.metal);
    if (matByName.mat_parcel_a) matByName.mat_parcel_a.color.set(p.parcelA);
    if (matByName.mat_parcel_b) matByName.mat_parcel_b.color.set(p.parcelB);
    if (matByName.mat_foam_pad) matByName.mat_foam_pad.color.set(p.foam);
    if (matByName.mat_rfid_led) {
      matByName.mat_rfid_led.color.set(lHex);
      setDayEmissive(matByName.mat_rfid_led, lHex, 0.18);
      setNightEmissive(matByName.mat_rfid_led, lHex, 1.40);
    }
  });

  const baseGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.wallT, L.recessDepth, 0.011 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('cardboard_box_base', baseGeo, matCardboard));
  baseMesh.position.set(0, L.boxH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const floorLinerGeo = makeRoundedBox(L.innerW - 0.008 * S, 0.012 * S, L.innerD - 0.008 * S, 0.004 * S, 1, 2.4);
  const floorLiner = makeMesh('box_inner_liner', floorLinerGeo, matInner);
  floorLiner.position.set(0, L.floorT + 0.006 * S, 0);
  animGroup.add(floorLiner);
  floorLinerGeo.dispose();

  for (const sx of [-1, 1]) {
    const gripGeo = makeRecessedPanel(0.018 * S, 0.056 * S, 0.15 * S, 0.011 * S, 0.009 * S, 0.004 * S, {
      upAxis: sx > 0 ? '+x' : '-x'
    });
    const grip = markNamedPart(makeMesh(`box_handhold_${sx > 0 ? 'l' : 'r'}`, gripGeo, matInner));
    grip.position.set(sx * (L.boxW * 0.5 + 0.004 * S), L.boxH * 0.72, 0);
    animGroup.add(grip);
    gripGeo.dispose();
  }

  const botTapeGeo = makeRoundedBox(0.068 * S, 0.072 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  for (const sz of [-1, 1]) {
    const botTape = makeMesh(`tape_bottom_${sz > 0 ? 'front' : 'back'}`, botTapeGeo, matTape);
    botTape.position.set(0, 0.038 * S, sz * (L.boxD * 0.5 + 0.003 * S));
    animGroup.add(botTape);
  }
  botTapeGeo.dispose();

  const seamStapleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.6));
  for (let i = 0; i < 4; i++) {
    const sy = L.boxH * (0.18 + i * 0.20);
    const staple = makeMesh(`rear_seam_staple_${i + 1}`, seamStapleGeo, matMetal);
    staple.position.set(-L.boxW * 0.41, sy, -L.boxD * 0.5 - 0.003 * S);
    animGroup.add(staple);
  }
  seamStapleGeo.dispose();

  const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.052 * S, 0.020 * S, 0.007 * S, 2, 2.6));
  const rfidPod = markNamedPart(makeMesh('smart_rfid_pod', podGeo, matGuard));
  rfidPod.position.set(-L.boxW * 0.30, L.boxH * 0.80, L.boxD * 0.5 + 0.008 * S);
  animGroup.add(rfidPod);
  podGeo.dispose();

  const rLed = 0.010 * S;
  const ledGeo = new THREE.SphereGeometry(rLed, 10, 8);
  const rfidLed = markNamedPart(makeMesh('smart_rfid_led', ledGeo, matRfidLed, false));
  rfidLed.position.set(-L.boxW * 0.30 + 0.022 * S, L.boxH * 0.80, L.boxD * 0.5 + 0.017 * S);
  animGroup.add(rfidLed);
  ledGeo.dispose();

  const matWaybillDecal = makeCanvasDecal('mat_shipping_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F4EC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#22262C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#22262C';
    ctx2d.fillRect(18, 18, w - 36, 44);
    ctx2d.fillStyle = '#F7F4EC';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('PRIORITY CARGO // WH-04', 28, 49, w - 56);
    ctx2d.fillStyle = '#1E232A';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('DEST: KUL-09   WT: 12.4 KG', 24, 96, w - 48);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(w - 156, 114, 134, 42);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('FRAGILE', w - 140, 143, 104);
    ctx2d.fillStyle = '#1A1D22';
    const barWidths = [6, 3, 9, 4, 3, 8, 5, 3, 10, 4, 6, 3, 8, 4, 3, 7, 5, 9, 3, 6, 4, 8, 3, 6];
    let bx = 24;
    for (let i = 0; i < barWidths.length && bx < w - 178; i++) {
      const bw = barWidths[i];
      if (i % 2 === 0) ctx2d.fillRect(bx, 114, bw, 112);
      bx += bw + 4;
    }
    ctx2d.fillStyle = '#22262C';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('OP3D-8842-019', 24, 240, w - 48);
  }, { width: 512, height: 256, roughness: 0.68, metalness: 0.02 });

  mountSurfaceDecal('decal_shipping_label', baseMesh, matWaybillDecal, [Math.min(0.28 * S, L.boxW * 0.42), 0.14 * S], {
    face: '+z',
    offsetUV: [L.boxW * 0.14, 0.05 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matHandlingDecal = makeCanvasDecal('mat_handling_icons', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2A221B';
    ctx2d.fillStyle = '#2A221B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    for (const ax of [48, 84]) {
      ctx2d.beginPath();
      ctx2d.moveTo(ax, 92);
      ctx2d.lineTo(ax, 38);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.moveTo(ax, 24);
      ctx2d.lineTo(ax - 12, 44);
      ctx2d.lineTo(ax + 12, 44);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillRect(32, 98, 68, 7);
    ctx2d.beginPath();
    ctx2d.arc(166, 56, 26, Math.PI, 0);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.moveTo(166, 56);
    ctx2d.lineTo(166, 98);
    ctx2d.arc(158, 98, 8, 0, Math.PI);
    ctx2d.stroke();
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('DRY', 202, 72, 44);
  }, { width: 256, height: 128, roughness: 0.84, metalness: 0.01 });

  mountSurfaceDecal('decal_handling_icons', baseMesh, matHandlingDecal, [0.20 * S, 0.10 * S], {
    face: '+x',
    offsetUV: [0, -0.09 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRearStencil = makeCanvasDecal('mat_rear_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2A221B';
    ctx2d.fillStyle = '#2A221B';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(10, 14, w - 20, h - 28);
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('LOT 882-B', 26, 62, w - 52);
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('STACK MAX: 4', 26, 98, w - 52);
  }, { width: 256, height: 128, roughness: 0.84, metalness: 0.01 });

  mountSurfaceDecal('decal_rear_stencil', baseMesh, matRearStencil, [Math.min(0.24 * S, L.boxW * 0.40), 0.11 * S], {
    face: '-z',
    offsetUV: [0.04 * S, -0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.boxH, -L.boxD * 0.5 + L.wallT * 0.5], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-125, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.92, 0, 0] });

  const mainFlapW = L.boxW - 0.008 * S;
  const mainFlapD = L.boxD * 0.5 - 0.006 * S;
  const mainFlapGeo = makeRoundedBox(mainFlapW, L.flapT, mainFlapD, 0.005 * S, 1, L.smooth);

  const rearFlap = markNamedPart(makeMesh('flap_rear', mainFlapGeo, matCardboard));
  rearFlap.position.set(0, L.flapT * 0.5, mainFlapD * 0.5 - L.wallT * 0.45);
  lidOffset.add(rearFlap);

  const topTapeHalfGeo = makeRoundedBox(0.068 * S, 0.006 * S, mainFlapD - 0.004 * S, 0.002 * S, 1, 2.2);
  const tapeTopRear = makeMesh('tape_top_rear', topTapeHalfGeo, matTape);
  tapeTopRear.position.set(0, L.flapT + 0.003 * S, mainFlapD * 0.5 - L.wallT * 0.45);
  lidOffset.add(tapeTopRear);

  const lipTapeGeo = makeRoundedBox(0.068 * S, 0.064 * S, 0.007 * S, 0.002 * S, 1, 2.2);
  const tapeLipRear = makeMesh('tape_lip_rear', lipTapeGeo, matTape);
  tapeLipRear.position.set(0, -0.026 * S, -L.wallT * 0.5 - 0.004 * S);
  lidOffset.add(tapeLipRear);

  const flapFrontPivot = markNamedPart(mountPivotAtLocal('flap_front_pivot', animGroup, [0, L.boxH, L.boxD * 0.5 - L.wallT * 0.5], {
    role: 'flap_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 125] },
    defaultOpenRatio: openAmount
  }));
  const flapFrontOffset = makeOffsetGroup(flapFrontPivot, 'flap_front_offset', { rot: [openAmount * 1.92, 0, 0] });

  const frontFlap = markNamedPart(makeMesh('flap_front', mainFlapGeo, matCardboard));
  frontFlap.position.set(0, L.flapT * 0.5, -(mainFlapD * 0.5 - L.wallT * 0.45));
  flapFrontOffset.add(frontFlap);

  const tapeTopFront = makeMesh('tape_top_front', topTapeHalfGeo, matTape);
  tapeTopFront.position.set(0, L.flapT + 0.003 * S, -(mainFlapD * 0.5 - L.wallT * 0.45));
  flapFrontOffset.add(tapeTopFront);

  const tapeLipFront = makeMesh('tape_lip_front', lipTapeGeo, matTape);
  tapeLipFront.position.set(0, -0.026 * S, L.wallT * 0.5 + 0.004 * S);
  flapFrontOffset.add(tapeLipFront);

  mainFlapGeo.dispose();
  topTapeHalfGeo.dispose();
  lipTapeGeo.dispose();

  const dustFlapW = L.boxW * 0.34;
  const dustFlapT = L.flapT * 0.80;
  const dustFlapD = L.innerD - 0.016 * S;
  const dustFlapGeo = makeRoundedBox(dustFlapW, dustFlapT, dustFlapD, 0.004 * S, 1, L.smooth);

  const flapLPivot = markNamedPart(mountPivotAtLocal('flap_l_pivot', animGroup, [L.boxW * 0.5 - L.wallT * 0.5, L.boxH - L.flapT * 1.15, 0], {
    role: 'dust_flap_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const flapLOffset = makeOffsetGroup(flapLPivot, 'flap_l_offset', { rot: [0, 0, -openAmount * 1.45] });
  const dustFlapL = makeMesh('flap_dust_l', dustFlapGeo, matInner);
  dustFlapL.position.set(-dustFlapW * 0.5, 0, 0);
  flapLOffset.add(dustFlapL);

  const flapRPivot = markNamedPart(mountPivotAtLocal('flap_r_pivot', animGroup, [-(L.boxW * 0.5 - L.wallT * 0.5), L.boxH - L.flapT * 1.15, 0], {
    role: 'dust_flap_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [0, 105] },
    defaultOpenRatio: openAmount
  }));
  const flapROffset = makeOffsetGroup(flapRPivot, 'flap_r_offset', { rot: [0, 0, openAmount * 1.45] });
  const dustFlapR = makeMesh('flap_dust_r', dustFlapGeo, matInner);
  dustFlapR.position.set(dustFlapW * 0.5, 0, 0);
  flapROffset.add(dustFlapR);
  dustFlapGeo.dispose();

  if (hasCargoAndGuards) {
    const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.boxH - 0.018 * S, 0.036 * S, 0.008 * S, 1, 2.8));
    const cornerRivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const guard = makeMesh(`corner_guard_${tag}`, guardGeo, matGuard);
        guard.position.set(sx * (L.boxW * 0.5 - 0.008 * S), L.boxH * 0.5, sz * (L.boxD * 0.5 - 0.008 * S));
        animGroup.add(guard);

        for (const ry of [0.16, 0.84]) {
          const rivet = makeMesh(`guard_rivet_${tag}_${ry > 0.5 ? 't' : 'b'}`, cornerRivetGeo, matMetal);
          rivet.position.set(sx * (L.boxW * 0.5 + 0.009 * S), L.boxH * ry, sz * (L.boxD * 0.5 - 0.006 * S));
          animGroup.add(rivet);
        }
      }
    }
    guardGeo.dispose();
    cornerRivetGeo.dispose();

    const strapW = 0.022 * S;
    const strapT = 0.007 * S;
    const vertStrapGeo = makeRoundedBox(strapW, L.boxH - 0.012 * S, strapT, 0.002 * S, 1, 2.4);
    const topStrapGeo = makeRoundedBox(strapW, strapT, L.boxD + 0.014 * S, 0.002 * S, 1, 2.4);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.014 * S, 0.044 * S, 0.004 * S, 1, 2.8));

    for (const sx of [-1, 1]) {
      const xPos = sx * L.strapOffsetX;
      const sideTag = sx > 0 ? 'l' : 'r';

      const frontBand = makeMesh(`strap_front_${sideTag}`, vertStrapGeo, matStrap);
      frontBand.position.set(xPos, L.boxH * 0.5, L.boxD * 0.5 + 0.006 * S);
      animGroup.add(frontBand);

      const backBand = makeMesh(`strap_back_${sideTag}`, vertStrapGeo, matStrap);
      backBand.position.set(xPos, L.boxH * 0.5, -(L.boxD * 0.5 + 0.006 * S));
      animGroup.add(backBand);

      if (openAmount <= 0.05) {
        const topBand = makeMesh(`strap_top_${sideTag}`, topStrapGeo, matStrap);
        topBand.position.set(xPos, L.boxH + L.flapT + 0.006 * S, 0);
        animGroup.add(topBand);

        const buckle = markNamedPart(makeMesh(`strap_buckle_${sideTag}`, buckleGeo, matMetal));
        buckle.position.set(xPos, L.boxH + L.flapT + 0.011 * S, L.boxD * 0.18);
        animGroup.add(buckle);
      } else {
        const buckle = markNamedPart(makeMesh(`strap_buckle_${sideTag}`, buckleGeo, matMetal));
        buckle.rotation.x = Math.PI * 0.5;
        buckle.position.set(xPos, L.boxH * 0.88, L.boxD * 0.5 + 0.011 * S);
        animGroup.add(buckle);
      }
    }
    vertStrapGeo.dispose();
    topStrapGeo.dispose();
    buckleGeo.dispose();

    const foamH = 0.042 * S;
    const foamGeo = makeRoundedBox(L.innerW - 0.018 * S, foamH, L.innerD - 0.018 * S, 0.010 * S, 2, 2.2);
    const foamPad = markNamedPart(makeMesh('interior_foam_pad', foamGeo, matFoam));
    foamPad.position.set(0, L.floorT + 0.012 * S + foamH * 0.5, 0);
    animGroup.add(foamPad);
    foamGeo.dispose();

    const cargoBaseY = L.floorT + 0.012 * S + foamH;
    const parcelAW = L.innerW * 0.44;
    const parcelAH = L.boxH * 0.46;
    const parcelAD = L.innerD * 0.46;
    const parcelAGeo = makeRoundedBox(parcelAW, parcelAH, parcelAD, 0.012 * S, 2, 2.5);
    const parcelA = markNamedPart(makeMesh('cargo_parcel_main', parcelAGeo, matParcelA));
    parcelA.position.set(-L.innerW * 0.22, cargoBaseY + parcelAH * 0.5, -L.innerD * 0.16);
    parcelA.rotation.y = (rand() - 0.5) * 0.08;
    animGroup.add(parcelA);
    parcelAGeo.dispose();

    const parcelBW = L.innerW * 0.36;
    const parcelBH = L.boxH * 0.36;
    const parcelBD = L.innerD * 0.42;
    const parcelBGeo = makeRoundedBox(parcelBW, parcelBH, parcelBD, 0.010 * S, 2, 2.5);
    const parcelB = makeMesh('cargo_parcel_secondary', parcelBGeo, matParcelB);
    parcelB.position.set(L.innerW * 0.24, cargoBaseY + parcelBH * 0.5, -L.innerD * 0.12);
    parcelB.rotation.y = (rand() - 0.5) * 0.09;
    animGroup.add(parcelB);
    parcelBGeo.dispose();

    const rCanister = Math.min(0.082 * S, L.innerD * 0.18);
    const canisterH = L.boxH * 0.42;
    const canisterGeo = makeLatheProfile([
      [0, 0],
      [rCanister * 0.92, 0],
      [rCanister, 0.014 * S],
      [rCanister, canisterH - 0.022 * S],
      [rCanister * 0.78, canisterH - 0.008 * S],
      [rCanister * 0.78, canisterH],
      [0, canisterH]
    ], 16);
    const canister = markNamedPart(makeMesh('cargo_supply_canister', canisterGeo, matMetal));
    canister.position.set(L.innerW * 0.16, cargoBaseY, L.innerD * 0.24);
    animGroup.add(canister);
    canisterGeo.dispose();

    const parcelCW = L.innerW * 0.34;
    const parcelCH = L.boxH * 0.28;
    const parcelCD = L.innerD * 0.30;
    const parcelCGeo = makeRoundedBox(parcelCW, parcelCH, parcelCD, 0.008 * S, 2, 2.4);
    const parcelC = makeMesh('cargo_parcel_front', parcelCGeo, matTape);
    parcelC.position.set(-L.innerW * 0.24, cargoBaseY + parcelCH * 0.5, L.innerD * 0.24);
    parcelC.rotation.y = (rand() - 0.5) * 0.07;
    animGroup.add(parcelC);
    parcelCGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.floorT + L.boxH * 0.48, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.flapT + 0.004 * S, mainFlapD * 0.5 - L.wallT * 0.45], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.22, L.floorT + L.boxH * 0.38, L.innerD * 0.22], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_cardboard_box',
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