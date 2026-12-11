// Asset: warehouse_large_box | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'warehouse_large_box',
  name: 'Warehouse Large Cargo Box',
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
  affordances: ['placeable_floor', 'openable_container', 'stackable_cargo', 'customizable_colorway'],
  sceneTags: ['warehouse', 'logistics', 'crate', 'box', 'cargo', 'industrial', 'prop', 'shipping'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow cargo crate cavity for industrial parts, parcels, or loot pickups',
    top_stack: 'Top center of closed cargo lid for stacking smaller boxes, clipboards, or beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'kraft_logistics',
      options: ['kraft_logistics', 'hazard_timber', 'military_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.85,
      max: 1.45,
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Kraft Pallet Cargo Box',
      values: { colorway: 'kraft_logistics', accentColor: '', boxWidth: 1.12, hasPalletBase: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Floor Parcel Crate',
      values: { colorway: 'kraft_logistics', accentColor: '', boxWidth: 0.85, hasPalletBase: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Open Timber Freight',
      values: { colorway: 'hazard_timber', accentColor: '', boxWidth: 1.45, hasPalletBase: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night RFID Supply Crate',
      values: { colorway: 'military_olive', accentColor: '#00E5FF', boxWidth: 1.18, hasPalletBase: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Hazard Shipping Box',
      values: { colorway: 'hazard_timber', accentColor: '#FF9E2C', boxWidth: 1.30, hasPalletBase: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'warehouse_wooden_pallet',
    'industrial_steel_barrel',
    'warehouse_hand_truck',
    'logistics_barcode_scanner'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['kraft_logistics', 'hazard_timber', 'military_olive'], 'kraft_logistics');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.85, 1.45, 1.12);
  const hasPalletBase = options.hasPalletBase !== undefined ? Boolean(options.hasPalletBase) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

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
    kraft_logistics: { body: '#C49A6C', frame: '#9C6B3F', tape: '#D9A74A', steel: '#4A525D', rubber: '#2E333B', cargo: '#B07D4F', led: '#FF9E2C' },
    hazard_timber:   { body: '#A87844', frame: '#6E4726', tape: '#E6B830', steel: '#3A414A', rubber: '#252A30', cargo: '#8C6239', led: '#FF9E2C' },
    military_olive:  { body: '#5A6648', frame: '#3F4A33', tape: '#7D8768', steel: '#363C42', rubber: '#23282E', cargo: '#7A6848', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.kraft_logistics;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const boxW = boxWidth * S;
  const boxH = 0.76 * S;
  const boxD = 0.88 * S;
  const palletH = hasPalletBase ? 0.125 * S : 0.026 * S;
  const wallThick = 0.056 * S;
  const lidThick = 0.064 * S;
  const lidOverhang = 0.018 * S;
  const battenThick = 0.018 * S;
  const battenW = 0.072 * S;
  const lidHingeY = palletH + boxH;
  const lidHingeZ = -boxD * 0.5;
  const innerW = boxW - wallThick * 2 - 0.024 * S;
  const innerD = boxD - wallThick * 2 - 0.024 * S;
  const cavityFloorY = palletH + boxH * 0.18;

  const L = strictLayout({
    S, boxW, boxH, boxD, palletH, wallThick, lidThick, lidOverhang,
    battenThick, battenW, lidHingeY, lidHingeZ, innerW, innerD, cavityFloorY,
    smoothness: roleProfile.smoothness || 2.5
  });

  const matBody = makeMat('mat_box_body', 'primary_surface', {
    color: pal.body, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_box_frame', 'wood_natural', {
    color: pal.frame, roughness: 0.76, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matTape = makeMat('mat_box_tape', 'secondary_trim', {
    color: pal.tape, roughness: 0.44, metalness: 0.06
  });
  const matSteel = makeMat('mat_box_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_box_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.72, metalness: 0.04,
    microTexture: true, microKind: 'rubber'
  });
  const matFoam = makeMat('mat_box_foam', 'cloth_accent', {
    color: '#343942', roughness: 0.90, metalness: 0.0
  });
  const matCargo = makeMat('mat_box_cargo', 'primary_surface', {
    color: pal.cargo, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matLed = makeMat('mat_box_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.kraft_logistics;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_box_body) matByName.mat_box_body.color.set(p.body);
    if (matByName.mat_box_frame) matByName.mat_box_frame.color.set(p.frame);
    if (matByName.mat_box_tape) matByName.mat_box_tape.color.set(p.tape);
    if (matByName.mat_box_steel) matByName.mat_box_steel.color.set(p.steel);
    if (matByName.mat_box_rubber) matByName.mat_box_rubber.color.set(p.rubber);
    if (matByName.mat_box_cargo) matByName.mat_box_cargo.color.set(p.cargo);
    if (matByName.mat_box_led) {
      matByName.mat_box_led.color.set(lHex);
      setDayEmissive(matByName.mat_box_led, lHex, 0.22);
      setNightEmissive(matByName.mat_box_led, lHex, 1.45);
    }
  });

  if (hasPalletBase) {
    const palletW = L.boxW + 0.06 * S;
    const palletD = L.boxD + 0.05 * S;
    const deckThick = 0.026 * S;
    const runnerH = L.palletH - deckThick;
    const stringerGeo = makeRoundedBox(0.088 * S, runnerH, palletD, 0.010 * S, 1, 2.5);
    for (const [si, sx] of [[-1, -palletW * 0.42], [0, 0], [1, palletW * 0.42]]) {
      const sTag = si < 0 ? 'r' : si > 0 ? 'l' : 'c';
      const beam = markNamedPart(makeMesh(`pallet_stringer_${sTag}`, stringerGeo, matFrame));
      beam.position.set(sx, runnerH * 0.5, 0);
      animGroup.add(beam);
    }
    stringerGeo.dispose();

    const deckCount = 5;
    const deckBoardD = (palletD - 0.06 * S) / deckCount - 0.014 * S;
    const deckGeo = makeRoundedBox(palletW, deckThick + 0.008 * S, deckBoardD, 0.008 * S, 1, 2.5);
    for (let i = 0; i < deckCount; i++) {
      const t = deckCount > 1 ? i / (deckCount - 1) - 0.5 : 0;
      const slat = makeMesh(`pallet_deck_${i + 1}`, deckGeo, matFrame);
      slat.position.set(0, runnerH + deckThick * 0.5 - 0.004 * S, t * (palletD - deckBoardD - 0.02 * S));
      animGroup.add(slat);
    }
    deckGeo.dispose();
  } else {
    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.palletH + 0.008 * S, 0.14 * S, 0.012 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const pad = makeMesh(`box_skid_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
        pad.position.set(sx * (L.boxW * 0.5 - 0.09 * S), L.palletH * 0.5, sz * (L.boxD * 0.5 - 0.09 * S));
        animGroup.add(pad);
      }
    }
    padGeo.dispose();
  }

  const bodyGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.wallThick, L.boxH * 0.82, 0.016 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('crate_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.palletH + L.boxH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const hBarFrontGeo = makeRoundedBox(L.boxW + 0.016 * S, L.battenW, L.battenThick, 0.007 * S, 1, 2.6);
  const hBarSideGeo = makeRoundedBox(L.battenThick, L.battenW, L.boxD - L.battenW * 1.4, 0.007 * S, 1, 2.6);
  const vPostGeo = makeRoundedBox(L.battenW, L.boxH - L.battenW * 1.8, L.battenThick, 0.007 * S, 1, 2.6);
  const vSidePostGeo = makeRoundedBox(L.battenThick, L.boxH - L.battenW * 1.8, L.battenW, 0.007 * S, 1, 2.6);

  for (const sz of [-1, 1]) {
    const fTag = sz > 0 ? 'f' : 'b';
    for (const [ri, ry] of [['bot', L.palletH + L.battenW * 0.55], ['top', L.lidHingeY - L.battenW * 0.55]]) {
      const bar = makeMesh(`crate_rail_${fTag}_${ri}`, hBarFrontGeo, matFrame);
      bar.position.set(0, ry, sz * (L.boxD * 0.5 + L.battenThick * 0.42));
      animGroup.add(bar);
    }
    for (const sx of [-1, 1]) {
      const post = makeMesh(`crate_post_${fTag}_${sx > 0 ? 'l' : 'r'}`, vPostGeo, matFrame);
      post.position.set(sx * (L.boxW * 0.5 - L.battenW * 0.48), L.palletH + L.boxH * 0.5, sz * (L.boxD * 0.5 + L.battenThick * 0.42));
      animGroup.add(post);
    }
  }
  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    for (const [ri, ry] of [['bot', L.palletH + L.battenW * 0.55], ['top', L.lidHingeY - L.battenW * 0.55]]) {
      const sBar = makeMesh(`crate_siderail_${sTag}_${ri}`, hBarSideGeo, matFrame);
      sBar.position.set(sx * (L.boxW * 0.5 + L.battenThick * 0.42), ry, 0);
      animGroup.add(sBar);
    }
    for (const sz of [-1, 1]) {
      const sPost = makeMesh(`crate_sidepost_${sTag}_${sz > 0 ? 'f' : 'b'}`, vSidePostGeo, matFrame);
      sPost.position.set(sx * (L.boxW * 0.5 + L.battenThick * 0.42), L.palletH + L.boxH * 0.5, sz * (L.boxD * 0.5 - L.battenW * 0.48));
      animGroup.add(sPost);
    }
  }
  hBarFrontGeo.dispose(); hBarSideGeo.dispose(); vPostGeo.dispose(); vSidePostGeo.dispose();

  const diagSideLen = Math.hypot(L.boxD - L.battenW * 2.4, L.boxH - L.battenW * 2.4);
  const diagSideAng = Math.atan2(L.boxH - L.battenW * 2.4, L.boxD - L.battenW * 2.4);
  const diagSideGeo = makeRoundedBox(L.battenThick * 0.9, L.battenW * 0.74, diagSideLen, 0.006 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const brace = makeMesh(`crate_side_brace_${sx > 0 ? 'l' : 'r'}`, diagSideGeo, matFrame);
    brace.position.set(sx * (L.boxW * 0.5 + L.battenThick * 0.36), L.palletH + L.boxH * 0.5, 0);
    brace.rotation.x = sx * diagSideAng;
    animGroup.add(brace);
  }
  diagSideGeo.dispose();

  const diagBackLen = Math.hypot(L.boxW - L.battenW * 2.4, L.boxH - L.battenW * 2.4);
  const diagBackAng = Math.atan2(L.boxH - L.battenW * 2.4, L.boxW - L.battenW * 2.4);
  const diagBackGeo = makeRoundedBox(diagBackLen, L.battenW * 0.74, L.battenThick * 0.9, 0.006 * S, 1, 2.5);
  const backBrace = markNamedPart(makeMesh('crate_back_brace', diagBackGeo, matFrame));
  backBrace.position.set(0, L.palletH + L.boxH * 0.5, -(L.boxD * 0.5 + L.battenThick * 0.36));
  backBrace.rotation.z = diagBackAng;
  animGroup.add(backBrace);
  diagBackGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.088 * S, 0.088 * S, 0.012 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      for (const [cyTag, cyPos] of [['bot', L.palletH + 0.044 * S], ['top', L.lidHingeY - 0.044 * S]]) {
        const bumper = makeMesh(`corner_guard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${cyTag}`, cornerGeo, matSteel);
        bumper.position.set(sx * (L.boxW * 0.5 - 0.022 * S), cyPos, sz * (L.boxD * 0.5 - 0.022 * S));
        animGroup.add(bumper);

        const riv = makeMesh(`corner_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${cyTag}`, rivetGeo, matSteel);
        riv.position.set(sx * (L.boxW * 0.5 - 0.018 * S), cyPos, sz * (L.boxD * 0.5 + 0.024 * S));
        animGroup.add(riv);
      }
    }
  }
  cornerGeo.dispose(); rivetGeo.dispose();

  const strapFrontGeo = makeRoundedBox(0.032 * S, L.boxH + 0.006 * S, 0.010 * S, 0.003 * S, 1, 2.6);
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.056 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  for (const [bi, bx] of [[1, -L.boxW * 0.27], [2, L.boxW * 0.27]]) {
    for (const sz of [-1, 1]) {
      const strap = makeMesh(`tension_strap_${bi}_${sz > 0 ? 'f' : 'b'}`, strapFrontGeo, matTape);
      strap.position.set(bx, L.palletH + L.boxH * 0.5, sz * (L.boxD * 0.5 + L.battenThick + 0.004 * S));
      animGroup.add(strap);
    }
    const buckle = makeMesh(`strap_buckle_${bi}`, buckleGeo, matSteel);
    buckle.position.set(bx, L.palletH + L.boxH * 0.52, L.boxD * 0.5 + L.battenThick + 0.009 * S);
    animGroup.add(buckle);
  }
  strapFrontGeo.dispose(); buckleGeo.dispose();

  const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.095 * S, 0.19 * S, 0.006 * S, 1, 2.8));
  const handleGripGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.13 * S, 10);
  handleGripGeo.rotateX(Math.PI * 0.5);
  const handleArmGeo = makeRoundedBox(0.038 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hPlate = markNamedPart(makeMesh(`side_handle_plate_${tag}`, handlePlateGeo, matSteel));
    hPlate.position.set(sx * (L.boxW * 0.5 + L.battenThick * 0.52), L.palletH + L.boxH * 0.62, 0);
    animGroup.add(hPlate);

    const hGrip = makeMesh(`side_handle_grip_${tag}`, handleGripGeo, matRubber);
    hGrip.position.set(sx * (L.boxW * 0.5 + L.battenThick * 0.52 + 0.032 * S), L.palletH + L.boxH * 0.59, 0);
    animGroup.add(hGrip);

    for (const sz of [-1, 1]) {
      const hArm = makeMesh(`side_handle_arm_${tag}_${sz > 0 ? 'f' : 'b'}`, handleArmGeo, matSteel);
      hArm.position.set(sx * (L.boxW * 0.5 + L.battenThick * 0.52 + 0.018 * S), L.palletH + L.boxH * 0.59, sz * 0.064 * S);
      animGroup.add(hArm);
    }
  }
  handlePlateGeo.dispose(); handleGripGeo.dispose(); handleArmGeo.dispose();

  const latchPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.072 * S, 0.052 * S], [0.072 * S, 0.052 * S], [0.062 * S, -0.068 * S], [-0.062 * S, -0.068 * S]],
    0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const latchPlate = markNamedPart(makeMesh('front_latch_plate', latchPlateGeo, matSteel));
  latchPlate.position.set(0, L.lidHingeY - 0.058 * S, L.boxD * 0.5 + L.battenThick + 0.008 * S);
  animGroup.add(latchPlate);
  latchPlateGeo.dispose();

  const rfidBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.056 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  const rfidBox = markNamedPart(makeMesh('front_rfid_module', rfidBoxGeo, matRubber));
  rfidBox.position.set(L.boxW * 0.14, L.lidHingeY - 0.058 * S, L.boxD * 0.5 + L.battenThick + 0.010 * S);
  animGroup.add(rfidBox);
  rfidBoxGeo.dispose();

  const ledGeo = makeRoundedBox(0.044 * S, 0.018 * S, 0.012 * S, 0.004 * S, 1, 2.6);
  const rfidLed = markNamedPart(makeMesh('front_rfid_led', ledGeo, matLed, false));
  rfidLed.position.set(L.boxW * 0.14, L.lidHingeY - 0.058 * S, L.boxD * 0.5 + L.battenThick + 0.022 * S);
  animGroup.add(rfidLed);
  ledGeo.dispose();

  const matManifestDecal = makeCanvasDecal('mat_box_manifest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2EAD9';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#242930';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#242930';
    ctx2d.fillRect(24, 24, w - 48, 44);
    ctx2d.fillStyle = '#F2EAD9';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('FREIGHT BAY 04 // HEAVY', 38, 55, w - 76);
    ctx2d.fillStyle = '#242930';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('SKU: WH-8840-LG   WT: 240 KG', 32, 104, w - 64);
    ctx2d.fillText('DEST: SECTOR-7 LOGISTICS HUB', 32, 134, w - 64);
    for (let i = 0; i < 34; i++) {
      const bw = (i % 3 === 0) ? 7 : (i % 2 === 0 ? 4 : 2);
      ctx2d.fillRect(34 + i * 11, 158, bw, 66);
    }
  }, { width: 512, height: 256, roughness: 0.58, metalness: 0.02 });
  mountSurfaceDecal('box_front_manifest', bodyMesh, matManifestDecal, [L.boxW * 0.34, L.boxH * 0.28], {
    face: '+z',
    offsetUV: [-L.boxW * 0.02, -0.02 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const matStencilDecal = makeCanvasDecal('mat_box_stencil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#23272D';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#23272D';
    for (const ax of [w * 0.32, w * 0.68]) {
      ctx2d.beginPath();
      ctx2d.moveTo(ax, 44);
      ctx2d.lineTo(ax - 24, 92);
      ctx2d.lineTo(ax - 10, 92);
      ctx2d.lineTo(ax - 10, 152);
      ctx2d.lineTo(ax + 10, 152);
      ctx2d.lineTo(ax + 10, 92);
      ctx2d.lineTo(ax + 24, 92);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillRect(46, 168, w - 92, 14);
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('THIS SIDE UP', w * 0.5, 224, w - 48);
  }, { width: 256, height: 256, roughness: 0.74, metalness: 0.02 });
  for (const [sFace, sName] of [['+x', 'box_side_stencil_l'], ['-x', 'box_side_stencil_r']]) {
    mountSurfaceDecal(sName, bodyMesh, matStencilDecal, [0.24 * S, 0.24 * S], {
      face: sFace,
      offsetUV: [0, -0.05 * S],
      surfaceOffset: 0.005 * S,
      parent: animGroup
    });
  }

  const foamPadGeo = makeRoundedBox(L.innerW, 0.036 * S, L.innerD, 0.008 * S, 1, 2.5);
  const foamPad = markNamedPart(makeMesh('interior_foam_pad', foamPadGeo, matFoam));
  foamPad.position.set(0, L.cavityFloorY + 0.018 * S, 0);
  animGroup.add(foamPad);
  foamPadGeo.dispose();

  const cargoBaseY = L.cavityFloorY + 0.036 * S;
  const maxCargoH = L.lidHingeY - cargoBaseY - 0.035 * S;
  const pkg1W = L.innerW * 0.44;
  const pkg1H = Math.min(0.28 * S, maxCargoH * 0.62);
  const pkg1D = L.innerD * 0.46;
  const pkg1Mesh = markNamedPart(makeMesh('interior_parcel_a', makeRoundedBox(pkg1W, pkg1H, pkg1D, 0.012 * S, 1, 2.5), matCargo));
  pkg1Mesh.position.set(-L.innerW * 0.24, cargoBaseY + pkg1H * 0.5, L.innerD * 0.20);
  animGroup.add(pkg1Mesh);

  const pkg2W = L.innerW * 0.38;
  const pkg2H = Math.min(0.22 * S, maxCargoH * 0.52);
  const pkg2D = L.innerD * 0.40;
  const pkg2Mesh = makeMesh('interior_parcel_b', makeRoundedBox(pkg2W, pkg2H, pkg2D, 0.012 * S, 1, 2.5), matBody);
  pkg2Mesh.position.set(L.innerW * 0.24, cargoBaseY + pkg2H * 0.5, -L.innerD * 0.22);
  pkg2Mesh.rotation.y = 0.08;
  animGroup.add(pkg2Mesh);

  const pkg3W = pkg1W * 0.84;
  const pkg3H = Math.min(0.16 * S, maxCargoH - pkg1H - 0.01 * S);
  const pkg3D = pkg1D * 0.82;
  const pkg3Mesh = makeMesh('interior_parcel_c', makeRoundedBox(pkg3W, pkg3H, pkg3D, 0.010 * S, 1, 2.5), matTape);
  pkg3Mesh.position.set(-L.innerW * 0.24, cargoBaseY + pkg1H + pkg3H * 0.5 - 0.004 * S, L.innerD * 0.20);
  pkg3Mesh.rotation.y = -0.06;
  animGroup.add(pkg3Mesh);

  const rCanister = Math.min(0.11 * S, L.innerW * 0.16, L.innerD * 0.18);
  const canH = Math.min(0.32 * S, maxCargoH * 0.78);
  const canGeo = makeLatheProfile([
    [0, 0], [rCanister * 0.92, 0], [rCanister, 0.02 * S],
    [rCanister, canH - 0.03 * S], [rCanister * 0.82, canH], [0, canH]
  ], 14);
  const canister = markNamedPart(makeMesh('interior_steel_canister', canGeo, matSteel));
  canister.position.set(L.innerW * 0.24, cargoBaseY, L.innerD * 0.22);
  animGroup.add(canister);
  canGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidW = L.boxW + L.lidOverhang * 2;
  const lidD = L.boxD + L.lidOverhang * 2;
  const lidSlabGeo = makeRoundedBox(lidW, L.lidThick, lidD, 0.014 * S, 2, L.smoothness);
  const lidSlab = markNamedPart(makeMesh('crate_lid_slab', lidSlabGeo, matBody));
  lidSlab.position.set(0, L.lidThick * 0.5, L.boxD * 0.5);
  lidOffset.add(lidSlab);
  lidSlabGeo.dispose();

  const lidRimFrontGeo = makeRoundedBox(lidW + 0.012 * S, 0.032 * S, L.battenW * 0.9, 0.007 * S, 1, 2.6);
  for (const sz of [-1, 1]) {
    const rim = makeMesh(`lid_rim_${sz > 0 ? 'f' : 'b'}`, lidRimFrontGeo, matFrame);
    rim.position.set(0, L.lidThick + 0.012 * S, L.boxD * 0.5 + sz * (lidD * 0.5 - L.battenW * 0.45));
    lidOffset.add(rim);
  }
  lidRimFrontGeo.dispose();

  const lidRimSideGeo = makeRoundedBox(L.battenW * 0.9, 0.032 * S, lidD - L.battenW * 1.7, 0.007 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    const sRim = makeMesh(`lid_siderim_${sx > 0 ? 'l' : 'r'}`, lidRimSideGeo, matFrame);
    sRim.position.set(sx * (lidW * 0.5 - L.battenW * 0.45), L.lidThick + 0.012 * S, L.boxD * 0.5);
    lidOffset.add(sRim);
  }
  lidRimSideGeo.dispose();

  const topTapeGeo = makeRoundedBox(lidW - L.battenW * 1.9, 0.008 * S, 0.082 * S, 0.002 * S, 1, 2.5);
  const topTape = makeMesh('lid_center_tape', topTapeGeo, matTape);
  topTape.position.set(0, L.lidThick + 0.004 * S, L.boxD * 0.5);
  lidOffset.add(topTape);
  topTapeGeo.dispose();

  const lidStrapGeo = makeRoundedBox(0.032 * S, 0.010 * S, lidD + 0.008 * S, 0.003 * S, 1, 2.6);
  for (const [ti, tx] of [[1, -L.boxW * 0.27], [2, L.boxW * 0.27]]) {
    const tStrap = makeMesh(`lid_strap_${ti}`, lidStrapGeo, matTape);
    tStrap.position.set(tx, L.lidThick + 0.018 * S, L.boxD * 0.5);
    lidOffset.add(tStrap);
  }
  lidStrapGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.088 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const lidHasp = markNamedPart(makeMesh('lid_front_hasp', haspGeo, matSteel));
  lidHasp.position.set(0, -0.010 * S, L.boxD + L.lidOverhang + 0.012 * S);
  lidOffset.add(lidHasp);
  haspGeo.dispose();

  const hingeBarrelGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.11 * S, 10);
  hingeBarrelGeo.rotateZ(Math.PI * 0.5);
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.014 * S, 0.058 * S, 0.004 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const hTag = sx > 0 ? 'l' : 'r';
    const barrel = makeMesh(`lid_hinge_barrel_${hTag}`, hingeBarrelGeo, matSteel);
    barrel.position.set(sx * L.boxW * 0.32, 0.006 * S, -L.lidOverhang - 0.006 * S);
    lidOffset.add(barrel);

    const leaf = makeMesh(`lid_hinge_leaf_${hTag}`, hingeLeafGeo, matSteel);
    leaf.position.set(sx * L.boxW * 0.32, L.lidThick + 0.010 * S, 0.024 * S);
    lidOffset.add(leaf);
  }
  hingeBarrelGeo.dispose(); hingeLeafGeo.dispose();

  const matTopDecal = makeCanvasDecal('mat_box_top_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#242930';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#242930';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('STACK MAX 3 HIGH · 250 KG', w * 0.5, h * 0.62, w - 44);
  }, { width: 512, height: 128, roughness: 0.72, metalness: 0.02 });
  mountSurfaceDecal('lid_top_stencil', lidSlab, matTopDecal, [L.boxW * 0.56, 0.14 * S], {
    face: '+y',
    offsetUV: [0, -L.boxD * 0.22],
    surfaceOffset: 0.006 * S,
    parent: lidOffset
  });

  addSocket('interior_socket', animGroup, [0, L.palletH + L.boxH * 0.54, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.028 * S, L.boxD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_warehouse_box',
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