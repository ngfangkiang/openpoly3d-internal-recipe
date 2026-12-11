// Asset: giant_shipping_box | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'giant_shipping_box',
  name: 'Giant Shipping Box',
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
  affordances: ['placeable_floor', 'openable_container', 'stackable_top', 'customizable_colorway'],
  sceneTags: ['shipping', 'box', 'cardboard', 'parcel', 'warehouse', 'logistics', 'crate', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside giant shipping box cavity for cargo items, loot drops, or props',
    top_stack: 'Top surface of the closed shipping box for stacking smaller parcels or props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'kraft_express',
      options: ['kraft_express', 'heavy_freight', 'priority_air']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.35,
      min: 1.00,
      max: 1.80,
      step: 0.05
    },
    hasPalletBase: {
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
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Kraft Express Pallet Box',
      values: { colorway: 'kraft_express', accentColor: '', boxWidth: 1.35, hasPalletBase: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Floor Parcel',
      values: { colorway: 'kraft_express', accentColor: '', boxWidth: 1.00, hasPalletBase: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Oversized Open Freight',
      values: { colorway: 'heavy_freight', accentColor: '', boxWidth: 1.80, hasPalletBase: true, openAmount: 0.7, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Smart-Tracked Cargo',
      values: { colorway: 'priority_air', accentColor: '#00E5FF', boxWidth: 1.40, hasPalletBase: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Air-Mail Box',
      values: { colorway: 'priority_air', accentColor: '#FF9E2C', boxWidth: 1.60, hasPalletBase: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_shipping_pallet',
    'hand_truck_dolly',
    'stacked_parcel_cluster',
    'barcode_scanner_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['kraft_express', 'heavy_freight', 'priority_air'], 'kraft_express');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 1.00, 1.80, 1.35);
  const hasPalletBase = options.hasPalletBase !== undefined ? Boolean(options.hasPalletBase) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasPalletBase, openAmount, nightMode, scale: scaleVal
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
    kraft_express: {
      cardboard: '#C29563',
      inner: '#9B7144',
      pallet: '#8C6239',
      tape: '#D9B67A',
      strap: '#2F3640',
      hardware: '#4B5563',
      innerParcel: '#D8C7A8',
      foam: '#EAECEF',
      led: '#22C55E'
    },
    heavy_freight: {
      cardboard: '#A67C52',
      inner: '#7C5A38',
      pallet: '#6E4726',
      tape: '#E09F3E',
      strap: '#2B303A',
      hardware: '#3A414A',
      innerParcel: '#B8C4D0',
      foam: '#D6DCE2',
      led: '#FF9E2C'
    },
    priority_air: {
      cardboard: '#D1B38A',
      inner: '#A88961',
      pallet: '#7D5A38',
      tape: '#2F6FD6',
      strap: '#1E293B',
      hardware: '#525964',
      innerParcel: '#C93B4B',
      foam: '#F1F5F9',
      led: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.kraft_express;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const boxW = boxWidth * S;
  const boxH = 1.10 * S;
  const boxD = 1.06 * S;
  const palletH = hasPalletBase ? 0.148 * S : 0;
  const wallThick = 0.038 * S;
  const flapThick = 0.024 * S;
  const rimY = palletH + boxH;
  const halfW = boxW * 0.5;
  const halfD = boxD * 0.5;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.7, 2.45);

  const L = strictLayout({
    S, boxW, boxH, boxD, palletH, wallThick, flapThick, rimY, halfW, halfD, smooth
  });

  const matCardboard = makeMat('mat_box_cardboard', 'primary_surface', {
    color: pal.cardboard,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cork',
    normalScale: 0.28,
    weathering: 'subtle'
  });
  const matInner = makeMat('mat_box_inner', 'secondary_trim', {
    color: pal.inner,
    roughness: 0.88,
    metalness: 0.01,
    microTexture: true,
    microKind: 'cork',
    normalScale: 0.22
  });
  const matPallet = makeMat('mat_pallet_wood', 'wood_natural', {
    color: pal.pallet,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matTape = makeMat('mat_packing_tape', 'cloth_accent', {
    color: pal.tape,
    roughness: 0.34,
    metalness: 0.04
  });
  const matStrap = makeMat('mat_cargo_strap', 'secondary_trim', {
    color: pal.strap,
    roughness: 0.52,
    metalness: 0.08,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matHardware = makeMat('mat_box_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matFoam = makeMat('mat_packing_foam', 'stone_mineral', {
    color: pal.foam,
    roughness: 0.86,
    metalness: 0.01
  });
  const matInnerParcel = makeMat('mat_inner_parcel', 'cloth_accent', {
    color: pal.innerParcel,
    roughness: 0.72,
    metalness: 0.02
  });
  const matLed = makeMat('mat_tracker_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.15,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.kraft_express;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_box_cardboard) matByName.mat_box_cardboard.color.set(p.cardboard);
    if (matByName.mat_box_inner) matByName.mat_box_inner.color.set(p.inner);
    if (matByName.mat_pallet_wood) matByName.mat_pallet_wood.color.set(p.pallet);
    if (matByName.mat_packing_tape) matByName.mat_packing_tape.color.set(p.tape);
    if (matByName.mat_cargo_strap) matByName.mat_cargo_strap.color.set(p.strap);
    if (matByName.mat_box_hardware) matByName.mat_box_hardware.color.set(p.hardware);
    if (matByName.mat_packing_foam) matByName.mat_packing_foam.color.set(p.foam);
    if (matByName.mat_inner_parcel) matByName.mat_inner_parcel.color.set(p.innerParcel);
    if (matByName.mat_tracker_led) {
      matByName.mat_tracker_led.color.set(lHex);
      setDayEmissive(matByName.mat_tracker_led, lHex, 0.22);
      setNightEmissive(matByName.mat_tracker_led, lHex, 1.45);
    }
  });

  // 1. Primary Hollow Shipping Box Body
  const bodyGeo = makeRecessedPanel(
    L.boxW, L.boxH, L.boxD,
    L.wallThick, L.boxH - L.wallThick, 0.015 * S,
    { upAxis: '+y' }
  );
  const bodyMesh = markNamedPart(makeMesh('shipping_box_body', bodyGeo, matCardboard));
  bodyMesh.position.set(0, L.palletH + L.boxH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Corner vertical kraft-tape reinforcement strips
  const cornerTapeGeo = makeRoundedBox(0.052 * S, L.boxH - 0.032 * S, 0.052 * S, 0.009 * S, 1, L.smooth);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cTape = makeMesh(`box_corner_tape_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerTapeGeo, matTape);
      cTape.position.set(
        sx * (L.halfW - 0.016 * S),
        L.palletH + L.boxH * 0.5,
        sz * (L.halfD - 0.016 * S)
      );
      animGroup.add(cTape);
    }
  }
  cornerTapeGeo.dispose();

  // Bottom center sealing tape strips (front & back)
  const botTapeGeo = makeRoundedBox(0.11 * S, 0.14 * S, 0.014 * S, 0.004 * S, 1, 2.8);
  for (const sz of [-1, 1]) {
    const bTape = makeMesh(`box_bottom_tape_${sz > 0 ? 'f' : 'b'}`, botTapeGeo, matTape);
    bTape.position.set(0, L.palletH + 0.078 * S, sz * (L.halfD + 0.003 * S));
    animGroup.add(bTape);
  }
  botTapeGeo.dispose();

  // Recessed side carry hand-holds (+X and -X)
  const handleGeoL = makeRecessedPanel(0.024 * S, 0.095 * S, 0.24 * S, 0.022 * S, 0.016 * S, 0.006 * S, { upAxis: '+x' });
  const handleL = markNamedPart(makeMesh('side_handle_l', handleGeoL, matInner));
  handleL.position.set(L.halfW + 0.004 * S, L.palletH + L.boxH * 0.72, 0);
  animGroup.add(handleL);
  handleGeoL.dispose();

  const handleGeoR = makeRecessedPanel(0.024 * S, 0.095 * S, 0.24 * S, 0.022 * S, 0.016 * S, 0.006 * S, { upAxis: '-x' });
  const handleR = markNamedPart(makeMesh('side_handle_r', handleGeoR, matInner));
  handleR.position.set(-L.halfW - 0.004 * S, L.palletH + L.boxH * 0.72, 0);
  animGroup.add(handleR);
  handleGeoR.dispose();

  // Hero Asymmetry: Smart RFID Logistics Tracker on front-left (+X, +Z) upper corner
  const trackerHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.095 * S, 0.032 * S, 0.009 * S, 1, 2.6));
  const trackerHousing = markNamedPart(makeMesh('rfid_tracker_housing', trackerHousingGeo, matHardware));
  trackerHousing.position.set(L.halfW - 0.16 * S, L.palletH + L.boxH * 0.80, L.halfD + 0.010 * S);
  animGroup.add(trackerHousing);
  trackerHousingGeo.dispose();

  const trackerLedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.4));
  const trackerLed = markNamedPart(makeMesh('rfid_tracker_led', trackerLedGeo, matLed, false));
  trackerLed.position.set(L.halfW - 0.16 * S, L.palletH + L.boxH * 0.812, L.halfD + 0.022 * S);
  animGroup.add(trackerLed);
  trackerLedGeo.dispose();

  // Back-3/4 detail: Plastic shipping manifest pouch on -Z wall
  const pouchGeo = makeRoundedBox(0.32 * S, 0.22 * S, 0.016 * S, 0.006 * S, 1, 2.5);
  const backPouch = makeMesh('back_manifest_pouch', pouchGeo, matFoam);
  backPouch.position.set(-L.halfW * 0.32, L.palletH + L.boxH * 0.68, -L.halfD - 0.003 * S);
  animGroup.add(backPouch);
  pouchGeo.dispose();

  // 2. Optional Heavy-Duty Wooden Pallet Base, Corner Bumpers & Girth Straps
  if (hasPalletBase) {
    const palletW = L.boxW + 0.12 * S;
    const palletD = L.boxD + 0.10 * S;
    const deckH = 0.028 * S;
    const runnerH = 0.024 * S;
    const stringerH = L.palletH - deckH - runnerH;

    const stringerGeo = makeRoundedBox(0.085 * S, stringerH + 0.010 * S, palletD - 0.024 * S, 0.008 * S, 1, 2.6);
    const stringerXs = [-(palletW * 0.5 - 0.065 * S), 0, palletW * 0.5 - 0.065 * S];
    for (const [si, sx] of stringerXs.entries()) {
      const st = makeMesh(`pallet_stringer_${si + 1}`, stringerGeo, matPallet);
      st.position.set(sx, runnerH + stringerH * 0.5, 0);
      animGroup.add(st);
    }
    stringerGeo.dispose();

    const deckBoardGeo = makeRoundedBox(palletW, deckH, 0.155 * S, 0.007 * S, 1, 2.6);
    for (let di = 0; di < 5; di++) {
      const zFrac = -0.5 + (di + 0.5) / 5;
      const db = makeMesh(`pallet_deck_${di + 1}`, deckBoardGeo, matPallet);
      db.position.set(0, L.palletH - deckH * 0.5, zFrac * (palletD - 0.04 * S));
      db.rotation.y = (rand() - 0.5) * 0.012;
      animGroup.add(db);
    }
    deckBoardGeo.dispose();

    const runnerGeo = makeRoundedBox(palletW - 0.016 * S, runnerH, 0.14 * S, 0.006 * S, 1, 2.6);
    for (const [ri, rz] of [-(palletD * 0.5 - 0.085 * S), 0, palletD * 0.5 - 0.085 * S].entries()) {
      const rn = makeMesh(`pallet_runner_${ri + 1}`, runnerGeo, matPallet);
      rn.position.set(0, runnerH * 0.5, rz);
      animGroup.add(rn);
    }
    runnerGeo.dispose();

    // Heavy bottom corner bumpers
    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.13 * S, 0.11 * S, 0.014 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const bp = makeMesh(`corner_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matHardware);
        bp.position.set(sx * (L.halfW - 0.035 * S), L.palletH + 0.062 * S, sz * (L.halfD - 0.035 * S));
        animGroup.add(bp);
      }
    }
    bumperGeo.dispose();

    // Horizontal girth retention straps (keep below top rim so open flaps never clip)
    const girthStrapGeo = makeRoundedBox(L.boxW + 0.028 * S, 0.032 * S, L.boxD + 0.028 * S, 0.006 * S, 1, 2.8);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.048 * S, 0.026 * S, 0.006 * S, 1, 2.8));
    for (const [bi, by] of [L.palletH + L.boxH * 0.28, L.palletH + L.boxH * 0.60].entries()) {
      const strap = makeMesh(`cargo_girth_strap_${bi + 1}`, girthStrapGeo, matStrap);
      strap.position.set(0, by, 0);
      animGroup.add(strap);

      const buckle = makeMesh(`strap_buckle_${bi + 1}`, buckleGeo, matHardware);
      buckle.position.set(L.halfW * 0.44, by, L.halfD + 0.016 * S);
      animGroup.add(buckle);
    }
    girthStrapGeo.dispose();
    buckleGeo.dispose();
  }

  // 3. Interior Protective Foam & Cargo Parcel (strictly below dust-flap clearance)
  const innerW = L.boxW - L.wallThick * 2.3;
  const innerD = L.boxD - L.wallThick * 2.3;
  const cavityFloorY = L.palletH + L.wallThick + 0.004 * S;

  const floorPadGeo = makeRoundedBox(innerW, 0.042 * S, innerD, 0.010 * S, 1, 2.4);
  const floorPad = makeMesh('interior_foam_pad', floorPadGeo, matFoam);
  floorPad.position.set(0, cavityFloorY + 0.021 * S, 0);
  animGroup.add(floorPad);
  floorPadGeo.dispose();

  const parcelW = innerW * 0.56;
  const parcelH = L.boxH * 0.48;
  const parcelD = innerD * 0.58;
  const parcelY = cavityFloorY + 0.040 * S + parcelH * 0.5;
  const innerParcelGeo = makeRoundedBox(parcelW, parcelH, parcelD, 0.024 * S, 2, 2.4);
  const innerParcel = markNamedPart(makeMesh('interior_inner_parcel', innerParcelGeo, matInnerParcel));
  innerParcel.position.set(-innerW * 0.06, parcelY, 0.02 * S);
  innerParcel.rotation.y = 0.09;
  animGroup.add(innerParcel);
  innerParcelGeo.dispose();

  const innerBandGeo = makeRoundedBox(parcelW + 0.016 * S, parcelH + 0.016 * S, 0.055 * S, 0.008 * S, 1, 2.6);
  const innerBand = makeMesh('interior_parcel_band', innerBandGeo, matTape);
  innerBand.position.copy(innerParcel.position);
  innerBand.rotation.copy(innerParcel.rotation);
  animGroup.add(innerBand);
  innerBandGeo.dispose();

  const foamCornerGeo = makeRoundedBox(0.12 * S, 0.22 * S, 0.12 * S, 0.018 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fc = makeMesh(`interior_foam_block_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, foamCornerGeo, matFoam);
      fc.position.set(
        sx * (innerW * 0.5 - 0.068 * S),
        cavityFloorY + 0.040 * S + 0.11 * S,
        sz * (innerD * 0.5 - 0.068 * S)
      );
      animGroup.add(fc);
    }
  }
  foamCornerGeo.dispose();

  const peanutGeo = makeSmoothBlob(0.11 * S, {
    wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.2, scaleX: 1.45, scaleY: 0.72, scaleZ: 1.15, seed: 19
  });
  for (const [pi, px, pz] of [[1, innerW * 0.24, -innerD * 0.16], [2, innerW * 0.22, innerD * 0.18]]) {
    const pCluster = makeMesh(`interior_packing_cluster_${pi}`, peanutGeo, matFoam);
    pCluster.position.set(px, cavityFloorY + 0.040 * S + 0.085 * S, pz);
    pCluster.rotation.y = pi * 0.85;
    animGroup.add(pCluster);
  }
  peanutGeo.dispose();

  // 4. Hinged Cardboard Flaps (4-Flap Zeroed Rest Pose Rig)
  // Primary rear outer flap (mandatory lid_pivot at Z <= baseCenter.z)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.rimY, -L.halfD + 0.008 * S], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-135, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 2.05, 0, 0] });

  const outerFlapW = L.boxW - 0.016 * S;
  const outerFlapD = L.halfD - 0.014 * S;
  const outerFlapGeo = makeRoundedBox(outerFlapW, L.flapThick, outerFlapD, 0.007 * S, 1, L.smooth);
  const rearFlap = markNamedPart(makeMesh('box_flap_rear', outerFlapGeo, matCardboard));
  rearFlap.position.set(0, L.flapThick * 0.5, outerFlapD * 0.5);
  lidOffset.add(rearFlap);

  const topTapeGeo = makeRoundedBox(outerFlapW + 0.008 * S, 0.010 * S, 0.056 * S, 0.003 * S, 1, 2.8);
  const rearTopTape = makeMesh('flap_tape_rear', topTapeGeo, matTape);
  rearTopTape.position.set(0, L.flapThick + 0.003 * S, outerFlapD - 0.024 * S);
  lidOffset.add(rearTopTape);

  // Secondary front outer flap
  const lidFrontPivot = markNamedPart(mountPivotAtLocal('lid_front_pivot', animGroup, [0, L.rimY, L.halfD - 0.008 * S], {
    role: 'lid_hinge_front',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 135] },
    defaultOpenRatio: openAmount
  }));
  const lidFrontOffset = makeOffsetGroup(lidFrontPivot, 'lid_front_open_offset', { rot: [openAmount * 2.05, 0, 0] });

  const frontFlap = markNamedPart(makeMesh('box_flap_front', outerFlapGeo, matCardboard));
  frontFlap.position.set(0, L.flapThick * 0.5, -outerFlapD * 0.5);
  lidFrontOffset.add(frontFlap);

  const frontTopTape = makeMesh('flap_tape_front', topTapeGeo, matTape);
  frontTopTape.position.set(0, L.flapThick + 0.003 * S, -(outerFlapD - 0.024 * S));
  lidFrontOffset.add(frontTopTape);

  const pullTabGeo = makeRoundedBox(0.095 * S, 0.010 * S, 0.042 * S, 0.003 * S, 1, 2.6);
  const pullTab = makeMesh('tape_pull_tab', pullTabGeo, matTape);
  pullTab.position.set(L.halfW * 0.28, L.flapThick + 0.008 * S, -(outerFlapD - 0.016 * S));
  pullTab.rotation.x = 0.22;
  lidFrontOffset.add(pullTab);

  outerFlapGeo.dispose();
  topTapeGeo.dispose();
  pullTabGeo.dispose();

  // Inner left & right dust flaps (tucked cleanly beneath outer flaps when closed)
  const dustW = Math.min(L.halfW * 0.62, 0.42 * S);
  const dustD = L.boxD - L.wallThick * 2.6;
  const dustThick = 0.018 * S;
  const dustFlapGeo = makeRoundedBox(dustW, dustThick, dustD, 0.005 * S, 1, 2.6);

  const dustPivotL = markNamedPart(mountPivotAtLocal('dust_flap_l_pivot', animGroup, [L.halfW - L.wallThick * 0.5, L.rimY - dustThick * 0.9, 0], {
    role: 'dust_flap_l',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const dustOffsetL = makeOffsetGroup(dustPivotL, 'dust_flap_l_offset', { rot: [0, 0, -openAmount * 1.42] });
  const dustMeshL = makeMesh('box_dust_flap_l', dustFlapGeo, matInner);
  dustMeshL.position.set(-dustW * 0.5, -dustThick * 0.5, 0);
  dustOffsetL.add(dustMeshL);

  const dustPivotR = markNamedPart(mountPivotAtLocal('dust_flap_r_pivot', animGroup, [-L.halfW + L.wallThick * 0.5, L.rimY - dustThick * 0.9, 0], {
    role: 'dust_flap_r',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [0, 110] },
    defaultOpenRatio: openAmount
  }));
  const dustOffsetR = makeOffsetGroup(dustPivotR, 'dust_flap_r_offset', { rot: [0, 0, openAmount * 1.42] });
  const dustMeshR = makeMesh('box_dust_flap_r', dustFlapGeo, matInner);
  dustMeshR.position.set(dustW * 0.5, -dustThick * 0.5, 0);
  dustOffsetR.add(dustMeshR);
  dustFlapGeo.dispose();

  // 5. Procedural 512px Logistics Decals (Front Label, Handling Stencil, Back Manifest, Side Stencil)
  const matWaybillDecal = makeCanvasDecal('mat_waybill_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F8F9FA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E293B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#1E293B';
    ctx2d.fillRect(10, 10, w - 20, 68);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('EXPRESS FREIGHT', 28, 56, w - 56);
    ctx2d.fillStyle = '#111827';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('ID: OP3D-8842-MY', 28, 118, w - 56);
    ctx2d.font = '22px sans-serif';
    ctx2d.fillText('WT: 48.5 KG  |  ZONE A-04', 28, 156, w - 56);
    ctx2d.strokeStyle = '#334155';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(24, 178);
    ctx2d.lineTo(w - 24, 178);
    ctx2d.stroke();
    let bx = 30;
    const bars = [8, 4, 12, 4, 6, 10, 4, 8, 14, 4, 6, 8, 4, 12, 6, 4, 10, 8, 4, 12, 6, 8];
    for (let i = 0; i < bars.length && bx < w - 34; i++) {
      const bw = bars[i];
      if (i % 2 === 0) ctx2d.fillRect(bx, 196, bw, 96);
      bx += bw + 4;
    }
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('* 8 8 4 2 0 1 9 5 *', 96, 326, w - 120);
  }, { width: 384, height: 352, roughness: 0.55, metalness: 0.02 });

  mountSurfaceDecal('box_shipping_label', bodyMesh, matWaybillDecal, [0.36 * S, 0.33 * S], {
    face: '+z',
    offsetUV: [-L.halfW * 0.40, L.boxH * 0.24],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matHandlingDecal = makeCanvasDecal('mat_handling_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B2118';
    ctx2d.fillStyle = '#2B2118';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    // Up arrows (This Side Up)
    for (const ax of [74, 126]) {
      ctx2d.beginPath();
      ctx2d.moveTo(ax, 38);
      ctx2d.lineTo(ax - 18, 70);
      ctx2d.lineTo(ax + 18, 70);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.fillRect(ax - 6, 70, 12, 44);
    }
    ctx2d.fillRect(52, 122, 96, 10);
    // Fragile icon box
    ctx2d.beginPath();
    ctx2d.arc(248, 66, 28, 0, Math.PI, false);
    ctx2d.fill();
    ctx2d.fillRect(244, 92, 8, 28);
    ctx2d.fillRect(226, 120, 44, 8);
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('FRAGILE - HEAVY', 32, 174, w - 64);
  }, { width: 340, height: 200, roughness: 0.82, metalness: 0.01 });

  mountSurfaceDecal('box_handling_stencil', bodyMesh, matHandlingDecal, [0.36 * S, 0.21 * S], {
    face: '+z',
    offsetUV: [L.halfW * 0.36, -L.boxH * 0.24],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matBackDecal = makeCanvasDecal('mat_back_manifest_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B2118';
    ctx2d.fillStyle = '#2B2118';
    ctx2d.lineWidth = 7;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('DOUBLE-WALL 275 ECT', 28, 64, w - 56);
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('MAX GROSS: 120 KG', 28, 108, w - 56);
    ctx2d.fillText('RECYCLABLE KRAFT', 28, 146, w - 56);
  }, { width: 384, height: 176, roughness: 0.82, metalness: 0.01 });

  mountSurfaceDecal('box_back_manifest', bodyMesh, matBackDecal, [0.42 * S, 0.19 * S], {
    face: '-z',
    offsetUV: [L.halfW * 0.22, -L.boxH * 0.24],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matSideDecal = makeCanvasDecal('mat_side_stencil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B2118';
    ctx2d.fillRect(14, 18, w - 28, 10);
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('2-PERSON LIFT', 44, 76, w - 88);
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('KEEP DRY  |  DO NOT DROP', 36, 114, w - 72);
    ctx2d.fillRect(14, 132, w - 28, 10);
  }, { width: 384, height: 160, roughness: 0.82, metalness: 0.01 });

  mountSurfaceDecal('box_side_stencil_l', bodyMesh, matSideDecal, [0.42 * S, 0.18 * S], {
    face: '+x',
    offsetUV: [0, -L.boxH * 0.24],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.palletH + L.boxH * 0.54, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.flapThick + 0.004 * S, outerFlapD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_giant_shipping_box',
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