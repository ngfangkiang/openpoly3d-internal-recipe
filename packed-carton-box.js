// Asset: packed_carton_box | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'packed_carton_box',
  name: 'Packed Carton Box',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'stackable', 'customizable_colorway'],
  sceneTags: ['carton', 'box', 'shipping', 'logistics', 'parcel', 'cardboard', 'warehouse', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside carton cavity for packed goods, pickups, or cushioning inserts',
    top_stack: 'Top surface of rear carton flap for stacking smaller parcels or clipboards'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'kraft_standard',
      options: ['kraft_standard', 'heavy_export', 'express_white']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.64,
      min: 0.48,
      max: 0.88,
      step: 0.04
    },
    hasHeavyStrapping: {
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
      values: { colorway: 'kraft_standard', accentColor: '', boxWidth: 0.64, hasHeavyStrapping: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Express Mailer',
      values: { colorway: 'express_white', accentColor: '', boxWidth: 0.48, hasHeavyStrapping: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Export Cargo Box',
      values: { colorway: 'heavy_export', accentColor: '', boxWidth: 0.88, hasHeavyStrapping: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Smart-Tracked Crate',
      values: { colorway: 'heavy_export', accentColor: '#00E5FF', boxWidth: 0.68, hasHeavyStrapping: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Unstrapped Parcel',
      values: { colorway: 'express_white', accentColor: '#FF9E2C', boxWidth: 0.76, hasHeavyStrapping: false, openAmount: 0.7, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_shipping_pallet',
    'hand_truck_dolly',
    'packing_tape_dispenser',
    'barcode_scanner_handheld'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['kraft_standard', 'heavy_export', 'express_white'], 'kraft_standard');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.48, 0.88, 0.64);
  const hasHeavyStrapping = options.hasHeavyStrapping !== undefined ? Boolean(options.hasHeavyStrapping) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasHeavyStrapping, openAmount, nightMode, scale: scaleVal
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
      inner: '#91663B',
      tape: '#D9BC8C',
      strap: '#2E3A47',
      guard: '#3A414A',
      metal: '#B8C4D0',
      foam: '#EAE6DF',
      parcel: '#5A7A9C',
      led: '#FF9E2C'
    },
    heavy_export: {
      cardboard: '#8F643A',
      inner: '#6A4726',
      tape: '#C99E5C',
      strap: '#D4A24C',
      guard: '#2C3138',
      metal: '#A6B2BE',
      foam: '#DFDBD2',
      parcel: '#3B6E52',
      led: '#00E5FF'
    },
    express_white: {
      cardboard: '#E5E0D8',
      inner: '#B59B7E',
      tape: '#2F6FD6',
      strap: '#C93B4B',
      guard: '#424954',
      metal: '#C2CDD8',
      foam: '#F6F3ED',
      parcel: '#D48A42',
      led: '#3FB950'
    }
  };

  const pal = PALETTES[colorway] || PALETTES.kraft_standard;
  const ledHex = resolveHex(accentColor, pal.led);
  const tapeHex = resolveHex(accentColor, pal.tape);

  const S = scaleVal;
  const boxW = boxWidth * S;
  const boxH = 0.46 * S;
  const boxD = 0.50 * S;
  const wallT = 0.022 * S;
  const flapT = 0.018 * S;
  const skidH = 0.014 * S;
  const lidHingeY = skidH + boxH;
  const lidHingeZ = -boxD * 0.5;
  const frontHingeZ = boxD * 0.5;
  const strapOffsetX = boxW * 0.28;
  const strapW = 0.026 * S;
  const strapT = 0.008 * S;

  const L = strictLayout({
    S, boxW, boxH, boxD, wallT, flapT, skidH,
    lidHingeY, lidHingeZ, frontHingeZ, strapOffsetX, strapW, strapT
  });

  const matCardboard = makeMat('mat_carton_cardboard', 'primary_surface', {
    color: pal.cardboard,
    roughness: 0.86,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cork',
    normalScale: 0.24,
    weathering: roleProfile.weatheringPreset
  });
  const matInner = makeMat('mat_carton_inner', 'secondary_trim', {
    color: pal.inner,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cork',
    normalScale: 0.28
  });
  const matTape = makeMat('mat_carton_tape', 'cloth_accent', {
    color: tapeHex,
    roughness: 0.36,
    metalness: 0.04
  });
  const matStrap = makeMat('mat_carton_strap', 'secondary_trim', {
    color: pal.strap,
    roughness: 0.44,
    metalness: 0.05,
    microTexture: true,
    microKind: 'knurled_grip',
    normalScale: 0.32
  });
  const matGuard = makeMat('mat_carton_guard', 'stone_mineral', {
    color: pal.guard,
    roughness: 0.62,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.26
  });
  const matMetal = makeMat('mat_carton_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matFoam = makeMat('mat_carton_foam', 'cloth_accent', {
    color: pal.foam,
    roughness: 0.80,
    metalness: 0.0
  });
  const matParcel = makeMat('mat_carton_inner_parcel', 'wood_natural', {
    color: pal.parcel,
    roughness: 0.72,
    metalness: 0.02
  });
  const matLed = makeMat('mat_carton_rfid_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.15,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.kraft_standard;
    const lHex = rHex(applied.accentColor, p.led);
    const tHex = rHex(applied.accentColor, p.tape);
    if (matByName.mat_carton_cardboard) matByName.mat_carton_cardboard.color.set(p.cardboard);
    if (matByName.mat_carton_inner) matByName.mat_carton_inner.color.set(p.inner);
    if (matByName.mat_carton_tape) matByName.mat_carton_tape.color.set(tHex);
    if (matByName.mat_carton_strap) matByName.mat_carton_strap.color.set(p.strap);
    if (matByName.mat_carton_guard) matByName.mat_carton_guard.color.set(p.guard);
    if (matByName.mat_carton_metal) matByName.mat_carton_metal.color.set(p.metal);
    if (matByName.mat_carton_foam) matByName.mat_carton_foam.color.set(p.foam);
    if (matByName.mat_carton_inner_parcel) matByName.mat_carton_inner_parcel.color.set(p.parcel);
    if (matByName.mat_carton_rfid_led) {
      matByName.mat_carton_rfid_led.color.set(lHex);
      setDayEmissive(matByName.mat_carton_rfid_led, lHex, 0.18);
      setNightEmissive(matByName.mat_carton_rfid_led, lHex, 1.35);
    }
  });

  const basePadGeo = makeRoundedBox(L.boxW * 0.985, L.skidH, L.boxD * 0.985, 0.006 * S, { segments: 2, smoothness: 2.35 });
  const basePad = markNamedPart(makeMesh('carton_base_pad', basePadGeo, matInner));
  basePad.position.set(0, L.skidH * 0.5, 0);
  animGroup.add(basePad);
  basePadGeo.dispose();

  const bodyGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.wallT, L.boxH * 0.84, 0.011 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('carton_body', bodyGeo, matCardboard));
  bodyMesh.position.set(0, L.skidH + L.boxH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const innerW = L.boxW - L.wallT * 2 - 0.018 * S;
  const innerD = L.boxD - L.wallT * 2 - 0.018 * S;
  const linerGeo = makeRoundedBox(innerW, 0.014 * S, innerD, 0.004 * S, { segments: 1, smoothness: 2.4 });
  const linerMesh = makeMesh('carton_inner_liner', linerGeo, matInner);
  linerMesh.position.set(0, L.skidH + L.boxH * 0.18, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const cushionGeo = makeSmoothBlob(Math.min(innerW, innerD) * 0.34, {
    wSeg: 12, hSeg: 8, amp: 0.07, freq: 2.8,
    scaleX: (innerW / Math.min(innerW, innerD)) * 1.15,
    scaleY: 0.38,
    scaleZ: (innerD / Math.min(innerW, innerD)) * 1.15,
    seed: 19
  });
  const cushionMesh = markNamedPart(makeMesh('carton_packing_cushion', cushionGeo, matFoam));
  cushionMesh.position.set(0, L.skidH + L.boxH * 0.34, 0);
  animGroup.add(cushionMesh);
  cushionGeo.dispose();

  const parcelW = innerW * 0.66;
  const parcelH = L.boxH * 0.34;
  const parcelD = innerD * 0.62;
  const parcelGeo = bakeConvexEdgeHighlight(makeRoundedBox(parcelW, parcelH, parcelD, 0.012 * S, { segments: 2, smoothness: 2.3 }));
  const parcelMesh = markNamedPart(makeMesh('carton_inner_parcel', parcelGeo, matParcel));
  parcelMesh.position.set(-0.02 * S, L.skidH + L.boxH * 0.56, 0.01 * S);
  parcelMesh.rotation.y = 0.06;
  animGroup.add(parcelMesh);
  parcelGeo.dispose();

  const bumperGeo = makeRoundedBox(0.055 * S, L.boxH * 0.30, innerD * 0.72, 0.010 * S, { segments: 1, smoothness: 2.3 });
  for (const sx of [-1, 1]) {
    const bumper = makeMesh(`carton_inner_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matFoam);
    bumper.position.set(sx * (innerW * 0.5 - 0.036 * S), L.skidH + L.boxH * 0.55, 0);
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  const dustFlapW = L.boxW * 0.24;
  const dustFlapGeo = makeRoundedBox(dustFlapW, L.flapT * 0.82, innerD * 0.94, 0.004 * S, { segments: 1, smoothness: 2.4 });
  for (const sx of [-1, 1]) {
    const dustFlap = makeMesh(`carton_dust_flap_${sx > 0 ? 'l' : 'r'}`, dustFlapGeo, matInner);
    dustFlap.position.set(sx * (L.boxW * 0.5 - L.wallT - dustFlapW * 0.46), L.lidHingeY - L.flapT * 1.15, 0);
    dustFlap.rotation.z = sx * 0.14;
    animGroup.add(dustFlap);
  }
  dustFlapGeo.dispose();

  for (const sx of [-1, 1]) {
    const face = sx > 0 ? '+x' : '-x';
    const handleGeo = makeRecessedPanel(0.016 * S, 0.052 * S, 0.125 * S, 0.009 * S, 0.009 * S, 0.004 * S, { upAxis: face });
    const handle = markNamedPart(makeMesh(`carton_handle_recess_${sx > 0 ? 'l' : 'r'}`, handleGeo, matInner));
    handle.position.set(sx * (L.boxW * 0.5 + 0.004 * S), L.skidH + L.boxH * 0.68, 0);
    animGroup.add(handle);
    handleGeo.dispose();
  }

  const tapeDropGeo = makeRoundedBox(0.068 * S, 0.11 * S, 0.006 * S, 0.002 * S, { segments: 1, smoothness: 2.6 });
  for (const sz of [1, -1]) {
    const drop = makeMesh(`carton_tape_drop_${sz > 0 ? 'front' : 'rear'}`, tapeDropGeo, matTape);
    drop.position.set(0, L.lidHingeY - 0.058 * S, sz * (L.boxD * 0.5 + 0.004 * S));
    animGroup.add(drop);
  }
  tapeDropGeo.dispose();

  const tapeEdgeGeo = makeRoundedBox(0.006 * S, 0.032 * S, L.boxD * 0.94, 0.002 * S, { segments: 1, smoothness: 2.6 });
  for (const sx of [-1, 1]) {
    const edge = makeMesh(`carton_tape_edge_${sx > 0 ? 'l' : 'r'}`, tapeEdgeGeo, matTape);
    edge.position.set(sx * (L.boxW * 0.5 + 0.004 * S), L.lidHingeY - 0.020 * S, 0);
    animGroup.add(edge);
  }
  tapeEdgeGeo.dispose();

  const rfidTagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.054 * S, 0.018 * S, 0.006 * S, { segments: 2, smoothness: 2.4 }));
  const rfidTag = markNamedPart(makeMesh('carton_rfid_tag', rfidTagGeo, matGuard));
  rfidTag.position.set(L.boxW * 0.34, L.lidHingeY - 0.075 * S, L.boxD * 0.5 + 0.008 * S);
  animGroup.add(rfidTag);
  rfidTagGeo.dispose();

  const rfidClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.064 * S, 0.022 * S, 0.004 * S, { segments: 1, smoothness: 2.5 }));
  const rfidClip = makeMesh('carton_rfid_clip', rfidClipGeo, matMetal);
  rfidClip.position.set(L.boxW * 0.34 - 0.024 * S, L.lidHingeY - 0.075 * S, L.boxD * 0.5 + 0.010 * S);
  animGroup.add(rfidClip);
  rfidClipGeo.dispose();

  const rfidLedGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
  const rfidLed = markNamedPart(makeMesh('carton_rfid_led', rfidLedGeo, matLed, false));
  rfidLed.position.set(L.boxW * 0.34 + 0.018 * S, L.lidHingeY - 0.075 * S, L.boxD * 0.5 + 0.019 * S);
  animGroup.add(rfidLed);
  rfidLedGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-125, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const lidFrontPivot = markNamedPart(mountPivotAtLocal('lid_front_pivot', animGroup, [0, L.lidHingeY, L.frontHingeZ], {
    role: 'flap_front_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 125] },
    defaultOpenRatio: openAmount
  }));
  const lidFrontOffset = makeOffsetGroup(lidFrontPivot, 'lid_front_open_offset', { rot: [openAmount * 1.65, 0, 0] });

  const flapDepth = L.boxD * 0.490;
  const flapGeo = makeRoundedBox(L.boxW - 0.008 * S, L.flapT, flapDepth, 0.005 * S, { segments: 2, smoothness: 2.4 });
  const rearFlap = markNamedPart(makeMesh('carton_flap_rear', flapGeo, matCardboard));
  rearFlap.position.set(0, L.flapT * 0.5, flapDepth * 0.5 + 0.002 * S);
  lidOffset.add(rearFlap);

  const frontFlap = markNamedPart(makeMesh('carton_flap_front', flapGeo, matCardboard));
  frontFlap.position.set(0, L.flapT * 0.5, -(flapDepth * 0.5 + 0.002 * S));
  lidFrontOffset.add(frontFlap);
  flapGeo.dispose();

  const tapeTopGeo = makeRoundedBox(L.boxW - 0.016 * S, 0.005 * S, 0.044 * S, 0.002 * S, { segments: 1, smoothness: 2.6 });
  const tapeTopRear = makeMesh('carton_tape_top_rear', tapeTopGeo, matTape);
  tapeTopRear.position.set(0, L.flapT + 0.003 * S, flapDepth - 0.022 * S);
  lidOffset.add(tapeTopRear);

  const tapeTopFront = makeMesh('carton_tape_top_front', tapeTopGeo, matTape);
  tapeTopFront.position.set(0, L.flapT + 0.003 * S, -(flapDepth - 0.022 * S));
  lidFrontOffset.add(tapeTopFront);
  tapeTopGeo.dispose();

  if (hasHeavyStrapping) {
    const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.062 * S, 0.058 * S, 0.008 * S, { segments: 2, smoothness: 2.4 }));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const gBot = makeMesh(`carton_guard_bot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, guardGeo, matGuard);
        gBot.position.set(sx * (L.boxW * 0.5 - 0.020 * S), L.skidH + 0.026 * S, sz * (L.boxD * 0.5 - 0.020 * S));
        animGroup.add(gBot);

        const gTop = makeMesh(`carton_guard_top_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, guardGeo, matGuard);
        gTop.position.set(sx * (L.boxW * 0.5 - 0.020 * S), L.lidHingeY - 0.038 * S, sz * (L.boxD * 0.5 - 0.020 * S));
        animGroup.add(gTop);
      }
    }
    guardGeo.dispose();

    const strapVertGeo = makeRoundedBox(L.strapW, L.boxH + 0.006 * S, L.strapT, 0.002 * S, { segments: 1, smoothness: 2.5 });
    const strapBotGeo = makeRoundedBox(L.strapW, L.strapT, L.boxD + 0.012 * S, 0.002 * S, { segments: 1, smoothness: 2.5 });
    const strapFlapGeo = makeRoundedBox(L.strapW, L.strapT, flapDepth - 0.008 * S, 0.002 * S, { segments: 1, smoothness: 2.5 });
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.strapW * 1.38, 0.044 * S, 0.015 * S, 0.004 * S, { segments: 1, smoothness: 2.4 }));

    for (const [sIdx, sx] of [-1, 1].entries()) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const xPos = sx * L.strapOffsetX;

      const sFront = makeMesh(`carton_strap_front_${sideTag}`, strapVertGeo, matStrap);
      sFront.position.set(xPos, L.skidH + L.boxH * 0.5, L.boxD * 0.5 + 0.006 * S);
      animGroup.add(sFront);

      const sRear = makeMesh(`carton_strap_rear_${sideTag}`, strapVertGeo, matStrap);
      sRear.position.set(xPos, L.skidH + L.boxH * 0.5, -(L.boxD * 0.5 + 0.006 * S));
      animGroup.add(sRear);

      const sBot = makeMesh(`carton_strap_bot_${sideTag}`, strapBotGeo, matStrap);
      sBot.position.set(xPos, L.skidH * 0.5, 0);
      animGroup.add(sBot);

      const sFlapRear = makeMesh(`carton_strap_flap_rear_${sideTag}`, strapFlapGeo, matStrap);
      sFlapRear.position.set(xPos, L.flapT + 0.008 * S, flapDepth * 0.5 + 0.002 * S);
      lidOffset.add(sFlapRear);

      const sFlapFront = makeMesh(`carton_strap_flap_front_${sideTag}`, strapFlapGeo, matStrap);
      sFlapFront.position.set(xPos, L.flapT + 0.008 * S, -(flapDepth * 0.5 + 0.002 * S));
      lidFrontOffset.add(sFlapFront);

      const buckle = markNamedPart(makeMesh(`carton_buckle_${sIdx + 1}`, buckleGeo, matMetal));
      buckle.position.set(xPos, L.skidH + L.boxH * 0.52, L.boxD * 0.5 + 0.011 * S);
      animGroup.add(buckle);
    }

    strapVertGeo.dispose();
    strapBotGeo.dispose();
    strapFlapGeo.dispose();
    buckleGeo.dispose();
  }

  const matShippingLabel = makeCanvasDecal('mat_carton_shipping_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FAF8F4';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E242B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(14, 14, w - 28, 66);
    ctx2d.fillStyle = '#FAF8F4';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('PRIORITY CARGO', 28, 58, w - 56);
    ctx2d.fillStyle = '#1E242B';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('OP3D-4829-MY  WT: 12.4KG', 28, 118, w - 56);
    ctx2d.fillRect(24, 134, w - 48, 4);
    for (let i = 0; i < 36; i++) {
      const bw = (i % 3 === 0 ? 6 : 3);
      ctx2d.fillRect(30 + i * 12, 152, bw, 92);
    }
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('00 8492 1044 7721 09', 30, 278, w - 60);
  }, { width: 512, height: 320, roughness: 0.62, metalness: 0.0 });
  mountSurfaceDecal('carton_shipping_label', bodyMesh, matShippingLabel, [0.22 * S, 0.14 * S], {
    face: '+z',
    offsetUV: [-0.04 * S, 0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matHandlingIcons = makeCanvasDecal('mat_carton_handling_icons', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B2219';
    ctx2d.fillStyle = '#2B2219';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.beginPath();
    ctx2d.moveTo(46, 86);
    ctx2d.lineTo(46, 36);
    ctx2d.moveTo(32, 50);
    ctx2d.lineTo(46, 34);
    ctx2d.lineTo(60, 50);
    ctx2d.moveTo(86, 86);
    ctx2d.lineTo(86, 36);
    ctx2d.moveTo(72, 50);
    ctx2d.lineTo(86, 34);
    ctx2d.lineTo(100, 50);
    ctx2d.stroke();
    ctx2d.fillRect(30, 96, 72, 8);
    ctx2d.beginPath();
    ctx2d.arc(176, 56, 26, Math.PI, 0);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.moveTo(176, 56);
    ctx2d.lineTo(176, 98);
    ctx2d.arc(168, 98, 8, 0, Math.PI);
    ctx2d.stroke();
  }, { width: 256, height: 128, roughness: 0.84, metalness: 0.0 });
  mountSurfaceDecal('carton_handling_icons', bodyMesh, matHandlingIcons, [0.14 * S, 0.072 * S], {
    face: '+z',
    offsetUV: [0.06 * S, -0.125 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matBackStencil = makeCanvasDecal('mat_carton_back_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B2219';
    ctx2d.fillStyle = '#2B2219';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.font = 'bold 30px monospace';
    ctx2d.fillText('LOT #409-B', 26, 62, w - 52);
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('MAX STACK: 4', 26, 108, w - 52);
    ctx2d.fillText('KEEP DRY · FRAGILE', 26, 152, w - 52);
  }, { width: 256, height: 192, roughness: 0.84, metalness: 0.0 });
  mountSurfaceDecal('carton_back_stencil', bodyMesh, matBackStencil, [0.19 * S, 0.14 * S], {
    face: '-z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matTopSealDecal = makeCanvasDecal('mat_carton_top_seal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8DFCF';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 32px sans-serif';
    ctx2d.fillText('INSPECTED', 26, 56, w - 52);
    ctx2d.fillStyle = '#2B2219';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('QC PASS · SEAL OK', 24, 98, w - 48);
  }, { width: 256, height: 128, roughness: 0.70, metalness: 0.0 });
  mountSurfaceDecal('carton_top_seal_decal', rearFlap, matTopSealDecal, [0.16 * S, 0.08 * S], {
    face: '+y',
    offsetUV: [0, 0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  addSocket('interior_socket', animGroup, [0, L.skidH + L.boxH * 0.52, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.flapT, flapDepth * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_carton_body',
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