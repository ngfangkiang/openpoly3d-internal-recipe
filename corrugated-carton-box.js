// Asset: corrugated_carton_box | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Hollow corrugated shipping carton with 4-flap hinge rig, die-cut hand-holds, strapping, decals, and RFID tag.
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'corrugated_carton_box',
  name: 'Corrugated Carton Box',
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
  affordances: ['placeable_floor', 'openable_container', 'destructible_prop', 'stackable_prop', 'customizable_colorway'],
  sceneTags: ['warehouse', 'logistics', 'cardboard', 'carton', 'shipping', 'box', 'parcel', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow carton cavity for packed items, pickups, or loot',
    top_stack: 'Top center of closed carton for stacking smaller parcels or supplies'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'kraft_brown',
      options: ['kraft_brown', 'bleached_white', 'hazmat_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.44,
      max: 0.86,
      step: 0.04
    },
    hasPackingStuffing: {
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
      values: { colorway: 'kraft_brown', accentColor: '', boxWidth: 0.62, hasPackingStuffing: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact White Mailer',
      values: { colorway: 'bleached_white', accentColor: '', boxWidth: 0.44, hasPackingStuffing: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Open Freight Carton',
      values: { colorway: 'kraft_brown', accentColor: '', boxWidth: 0.86, hasPackingStuffing: true, openAmount: 0.7, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Priority Hazmat',
      values: { colorway: 'hazmat_amber', accentColor: '#00E5FF', boxWidth: 0.66, hasPackingStuffing: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Empty Archive Box',
      values: { colorway: 'bleached_white', accentColor: '#FF9E2C', boxWidth: 0.78, hasPackingStuffing: false, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'wooden_shipping_pallet',
    'packing_tape_dispenser',
    'warehouse_hand_truck',
    'plastic_storage_tote'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['kraft_brown', 'bleached_white', 'hazmat_amber'], 'kraft_brown');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.44, 0.86, 0.62);
  const hasPackingStuffing = options.hasPackingStuffing !== undefined ? Boolean(options.hasPackingStuffing) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasPackingStuffing, openAmount, nightMode, scale: scaleVal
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
    kraft_brown:    { kraft: '#B98A58', inner: '#8F6438', tape: '#D9C29C', strap: '#2F5FA7', metal: '#B8C4D0', trim: '#3A414A', wrap: '#4FA3C7', foam: '#F5F0E4', led: '#3FB950' },
    bleached_white: { kraft: '#E5E1D8', inner: '#BDB6A8', tape: '#C9B38C', strap: '#384659', metal: '#B8C4D0', trim: '#2E343E', wrap: '#5B8FD9', foam: '#FAF8F2', led: '#00E5FF' },
    hazmat_amber:   { kraft: '#C99642', inner: '#8C6223', tape: '#363C45', strap: '#C93B4B', metal: '#9AA6B2', trim: '#282D34', wrap: '#E07A38', foam: '#EFE8D8', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.kraft_brown;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const boxW = boxWidth * S;
  const boxH = 0.44 * S;
  const boxD = Math.max(0.38 * S, boxW * 0.74);
  const wallT = 0.022 * S;
  const flapT = 0.015 * S;
  const rBevel = 0.010 * S;
  const hingeY = boxH;
  const handW = Math.min(0.14 * S, boxD * 0.34);
  const handH = 0.056 * S;
  const handD = 0.018 * S;
  const tapeW = 0.072 * S;
  const tapeT = 0.006 * S;
  const strapT = 0.008 * S;
  const strapW = 0.020 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const L = strictLayout({
    S, boxW, boxH, boxD, wallT, flapT, rBevel, hingeY,
    handW, handH, handD, tapeW, tapeT, strapT, strapW, smooth
  });

  const matKraft = makeMat('mat_carton_kraft', 'primary_surface', {
    color: pal.kraft, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'cork', normalScale: 0.32,
    weathering: 'subtle'
  });
  const matInner = makeMat('mat_carton_inner', 'secondary_trim', {
    color: pal.inner, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.38
  });
  const matRecess = makeMat('mat_carton_recess', 'stone_mineral', {
    color: '#3B2A1A', roughness: 0.90, metalness: 0.0
  });
  const matTape = makeMat('mat_carton_tape', 'secondary_trim', {
    color: pal.tape, roughness: 0.24, metalness: 0.04,
    clearcoat: 0.32, clearcoatRoughness: 0.22
  });
  const matStrap = makeMat('mat_carton_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.42, metalness: 0.04
  });
  const matMetal = makeMat('mat_carton_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matTrim = makeMat('mat_carton_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.38, metalness: 0.08
  });
  const matFoam = makeMat('mat_carton_foam', 'cloth_accent', {
    color: pal.foam, roughness: 0.88, metalness: 0.0
  });
  const matWrap = makeMat('mat_carton_wrap', 'cloth_accent', {
    color: pal.wrap, roughness: 0.36, metalness: 0.06,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.35
  });
  const matLed = makeMat('mat_carton_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.15,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.kraft_brown;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_carton_kraft) matByName.mat_carton_kraft.color.set(p.kraft);
    if (matByName.mat_carton_inner) matByName.mat_carton_inner.color.set(p.inner);
    if (matByName.mat_carton_tape) matByName.mat_carton_tape.color.set(p.tape);
    if (matByName.mat_carton_strap) matByName.mat_carton_strap.color.set(p.strap);
    if (matByName.mat_carton_metal) matByName.mat_carton_metal.color.set(p.metal);
    if (matByName.mat_carton_trim) matByName.mat_carton_trim.color.set(p.trim);
    if (matByName.mat_carton_wrap) matByName.mat_carton_wrap.color.set(p.wrap);
    if (matByName.mat_carton_foam) matByName.mat_carton_foam.color.set(p.foam);
    if (matByName.mat_carton_led) {
      matByName.mat_carton_led.color.set(lHex);
      setDayEmissive(matByName.mat_carton_led, lHex, 0.18);
      setNightEmissive(matByName.mat_carton_led, lHex, 1.45);
    }
  });

  // 1. Primary hollow corrugated carton body
  const baseGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.wallT, L.boxH * 0.86, L.rBevel, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('carton_base', baseGeo, matKraft));
  baseMesh.position.set(0, L.boxH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Bottom reinforcement crease & packing tape wrap
  const botTapeGeo = makeRoundedBox(L.tapeW, L.tapeT, L.boxD + 0.012 * S, 0.002 * S, 1, 2.6);
  const botTape = makeMesh('carton_bottom_tape', botTapeGeo, matTape);
  botTape.position.set(0, L.tapeT * 0.5, 0);
  animGroup.add(botTape);
  botTapeGeo.dispose();

  const endTapeGeo = makeRoundedBox(L.tapeW, 0.075 * S, L.tapeT, 0.002 * S, 1, 2.6);
  for (const [idx, sz] of [[1, 1], [2, -1]]) {
    const endTape = makeMesh(`carton_lower_tape_${idx}`, endTapeGeo, matTape);
    endTape.position.set(0, 0.042 * S, sz * (L.boxD * 0.5 + L.tapeT * 0.5 + 0.002 * S));
    animGroup.add(endTape);
  }
  endTapeGeo.dispose();

  // Die-cut recessed side carry hand-holds (+X and -X)
  for (const [side, sx, face] of [['l', 1, '+x'], ['r', -1, '-x']]) {
    const handGeo = makeRecessedPanel(L.handD, L.handH, L.handW, 0.009 * S, L.handD * 0.55, 0.005 * S, { upAxis: face });
    const handMesh = markNamedPart(makeMesh(`carton_handhold_${side}`, handGeo, matInner));
    handMesh.position.set(sx * (L.boxW * 0.5 + L.handD * 0.5 - 0.004 * S), L.boxH * 0.72, 0);
    animGroup.add(handMesh);
    handGeo.dispose();

    const slotGeo = makeRoundedBox(0.006 * S, L.handH * 0.52, L.handW * 0.68, 0.002 * S, 1, 2.6);
    const slotMesh = makeMesh(`carton_handslot_${side}`, slotGeo, matRecess);
    slotMesh.position.set(sx * (L.boxW * 0.5 + 0.006 * S), L.boxH * 0.72, 0);
    animGroup.add(slotMesh);
    slotGeo.dispose();
  }

  // Corrugated corner reinforcement strips (structural edge definition)
  const cornerEdgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.boxH - 0.024 * S, 0.022 * S, 0.006 * S, 1, L.smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const edge = makeMesh(`carton_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerEdgeGeo, matInner);
      edge.position.set(sx * (L.boxW * 0.5 - 0.004 * S), L.boxH * 0.5, sz * (L.boxD * 0.5 - 0.004 * S));
      animGroup.add(edge);
    }
  }
  cornerEdgeGeo.dispose();

  // Smart logistics RFID tracker pod + localized emissive status LED (front upper-right corner)
  const rfidX = -L.boxW * 0.34;
  const rfidY = L.boxH * 0.80;
  const rfidZ = L.boxD * 0.5 + 0.008 * S;
  const podGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.042 * S, 0.026 * S], [0.042 * S, 0.026 * S], [0.048 * S, 0], [0.042 * S, -0.026 * S], [-0.042 * S, -0.026 * S], [-0.048 * S, 0]],
    0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const rfidPod = markNamedPart(makeMesh('carton_rfid_pod', podGeo, matTrim));
  rfidPod.position.set(rfidX, rfidY, rfidZ);
  animGroup.add(rfidPod);
  podGeo.dispose();

  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.032 * S, 0.008 * S, 0.003 * S, 1, 2.8));
  const rfidClip = makeMesh('carton_rfid_clip', clipGeo, matMetal);
  rfidClip.position.set(rfidX - 0.020 * S, rfidY, rfidZ + 0.009 * S);
  animGroup.add(rfidClip);
  clipGeo.dispose();

  const rLed = 0.011 * S;
  const ledGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rLed, 0)));
  const rfidLed = markNamedPart(makeMesh('carton_rfid_led', ledGeo, matLed, false));
  rfidLed.position.set(rfidX + 0.022 * S, rfidY, rfidZ + 0.011 * S);
  animGroup.add(rfidLed);
  ledGeo.dispose();

  // 2. Canvas Decals (Front Waybill + Handling Stencil, Back Recycling Stamp, Side Warning)
  const matWaybillDecal = makeCanvasDecal('mat_carton_waybill', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F5EE';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#252A30';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(10, 10, w - 20, 44);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PRIORITY CARGO', w * 0.5, 40, w - 32);
    ctx2d.fillStyle = '#252A30';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('ZONE: KL-04  WT: 12.4KG', 20, 82, w - 40);
    ctx2d.fillRect(20, 96, w - 40, 3);
    // Barcode lines
    let bx = 24;
    const widths = [6, 3, 9, 4, 2, 7, 5, 3, 8, 4, 6, 2, 9, 3, 5, 7, 4, 6];
    for (let i = 0; i < widths.length && bx < w - 34; i++) {
      ctx2d.fillRect(bx, 114, widths[i], 86);
      bx += widths[i] + (i % 2 === 0 ? 5 : 4);
    }
    ctx2d.font = 'bold 15px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('OP3D-9042-8817', w * 0.5, 228, w - 36);
  }, { width: 256, height: 256, roughness: 0.72, metalness: 0.0 });
  mountSurfaceDecal('carton_waybill_decal', baseMesh, matWaybillDecal, [0.16 * S, 0.16 * S], {
    face: '+z',
    offsetUV: [L.boxW * 0.22, 0.04 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const matHandlingDecal = makeCanvasDecal('mat_carton_handling', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B2118';
    ctx2d.fillStyle = '#2B2118';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    // Up arrows
    for (const ax of [48, 86]) {
      ctx2d.beginPath();
      ctx2d.moveTo(ax, 28);
      ctx2d.lineTo(ax - 12, 48);
      ctx2d.lineTo(ax + 12, 48);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.fillRect(ax - 4, 48, 8, 36);
    }
    ctx2d.fillRect(32, 92, 70, 7);
    // Fragile glass icon
    ctx2d.beginPath();
    ctx2d.moveTo(154, 28);
    ctx2d.lineTo(192, 28);
    ctx2d.lineTo(186, 62);
    ctx2d.lineTo(160, 62);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillRect(170, 62, 6, 26);
    ctx2d.fillRect(156, 88, 34, 7);
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('THIS SIDE UP', w * 0.5, 114, w - 28);
  }, { width: 256, height: 128, roughness: 0.85, metalness: 0.0 });
  mountSurfaceDecal('carton_handling_decal', baseMesh, matHandlingDecal, [0.16 * S, 0.08 * S], {
    face: '+z',
    offsetUV: [-L.boxW * 0.22, -0.095 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const matBackStamp = makeCanvasDecal('mat_carton_back_stamp', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B2118';
    ctx2d.fillStyle = '#2B2118';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('32 ECT CORRUGATED', w * 0.5, 52, w - 32);
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('RECYCLABLE · LOT 26-B', w * 0.5, 92, w - 32);
  }, { width: 256, height: 128, roughness: 0.85, metalness: 0.0 });
  mountSurfaceDecal('carton_back_stamp', baseMesh, matBackStamp, [0.22 * S, 0.11 * S], {
    face: '-z',
    offsetUV: [0, 0.02 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const matSideWarning = makeCanvasDecal('mat_carton_side_warn', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#D94336';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FRAGILE', w * 0.5, 76, w - 28);
  }, { width: 256, height: 128, roughness: 0.72, metalness: 0.0 });
  mountSurfaceDecal('carton_side_warning', baseMesh, matSideWarning, [0.16 * S, 0.08 * S], {
    face: '+x',
    offsetUV: [0, -0.095 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 3. Optional Structural Kit: Polypropylene Strapping Bands, Metal Crimps, & Interior Packing Stuffing
  if (hasPackingStuffing) {
    const strapOffsets = [-L.boxW * 0.30, L.boxW * 0.30];
    const crimpGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.strapW * 1.35, 0.034 * S, 0.012 * S, 0.003 * S, 1, 2.8));
    for (const [sIdx, sx] of strapOffsets.entries()) {
      const zOut = L.boxD * 0.5 + L.strapT * 0.5 + 0.004 * S;
      const yTop = L.boxH - 0.010 * S;
      const yBot = 0.006 * S;
      const strapPts = [
        [sx, yBot, zOut],
        [sx, yTop, zOut],
        [sx, yTop, -zOut],
        [sx, yBot, -zOut]
      ];
      const strapGeo = makeTaperedTube(strapPts, L.strapT * 0.65, 24, 6, {
        closed: true,
        profile: 'strap',
        aspect: L.strapW / L.strapT,
        normalHint: [1, 0, 0]
      });
      const strapMesh = markNamedPart(makeMesh(`carton_strap_${sIdx + 1}`, strapGeo, matStrap));
      animGroup.add(strapMesh);
      strapGeo.dispose();

      for (const [cIdx, sz] of [[1, 1], [2, -1]]) {
        const crimp = makeMesh(`carton_crimp_${sIdx + 1}_${cIdx}`, crimpGeo, matMetal);
        crimp.position.set(sx, L.boxH * 0.42, sz * (L.boxD * 0.5 + 0.011 * S));
        animGroup.add(crimp);
      }
    }
    crimpGeo.dispose();

    // Interior corrugated cross-divider (stepped in Y to prevent coplanar overlap)
    const innerW = L.boxW - L.wallT * 2.4;
    const innerD = L.boxD - L.wallT * 2.4;
    const divH = L.boxH * 0.58;
    const divXGeo = makeRoundedBox(innerW, divH, 0.012 * S, 0.003 * S, 1, 2.6);
    const divX = markNamedPart(makeMesh('carton_divider_x', divXGeo, matInner));
    divX.position.set(0, L.boxH * 0.16 + divH * 0.5, 0);
    animGroup.add(divX);
    divXGeo.dispose();

    const divZGeo = makeRoundedBox(0.012 * S, divH - 0.010 * S, innerD, 0.003 * S, 1, 2.6);
    const divZ = makeMesh('carton_divider_z', divZGeo, matInner);
    divZ.position.set(0, L.boxH * 0.16 + (divH - 0.010 * S) * 0.5, 0);
    animGroup.add(divZ);
    divZGeo.dispose();

    // Bubble-wrapped inner parcel + stylized packing cushions
    const parcelW = innerW * 0.40;
    const parcelH = L.boxH * 0.36;
    const parcelD = innerD * 0.38;
    const parcelGeo = makeRoundedBox(parcelW, parcelH, parcelD, 0.016 * S, 2, 2.3);
    const parcelMesh = markNamedPart(makeMesh('carton_inner_parcel', parcelGeo, matWrap));
    parcelMesh.position.set(-innerW * 0.24, L.boxH * 0.16 + parcelH * 0.5, innerD * 0.22);
    parcelMesh.rotation.y = 0.08;
    animGroup.add(parcelMesh);
    parcelGeo.dispose();

    const foamR = Math.min(innerW, innerD) * 0.15;
    const foamGeo = makeSmoothBlob(foamR, {
      wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.6, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05, seed: 11
    });
    const foamCoords = [
      [innerW * 0.24, L.boxH * 0.56, innerD * 0.20, 0.2],
      [innerW * 0.22, L.boxH * 0.54, -innerD * 0.22, 1.1],
      [-innerW * 0.24, L.boxH * 0.54, -innerD * 0.20, 2.0],
      [-innerW * 0.16, L.boxH * 0.62, innerD * 0.16, 0.7]
    ];
    for (const [fIdx, [fx, fy, fz, fRot]] of foamCoords.entries()) {
      const foam = makeMesh(`carton_packing_foam_${fIdx + 1}`, foamGeo, matFoam);
      foam.position.set(fx, fy, fz);
      foam.rotation.set(0.15 * fIdx, fRot, 0.1 * fIdx);
      animGroup.add(foam);
    }
    foamGeo.dispose();
  }

  // 4. Articulated 4-Flap Hinge Rig (Zeroed Rest Pose + Offset Groups)
  const majorOpenRad = openAmount * 1.95;
  const minorOpenRad = openAmount * 1.42;
  const majorFlapD = L.boxD * 0.490;
  const majorFlapW = L.boxW - 0.008 * S;
  const minorFlapW = Math.min(L.boxW * 0.30, L.boxD * 0.42);
  const minorFlapD = L.boxD - L.wallT * 2.2;

  // Primary rear major flap (`lid_pivot` at upper-rear rim Z <= baseCenter.z)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, -L.boxD * 0.5], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-135, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-majorOpenRad, 0, 0] });

  const majorFlapGeo = makeRoundedBox(majorFlapW, L.flapT, majorFlapD, 0.005 * S, 1, L.smooth);
  const rearFlapMesh = markNamedPart(makeMesh('carton_flap_rear', majorFlapGeo, matKraft));
  rearFlapMesh.position.set(0, L.flapT * 0.5, majorFlapD * 0.5);
  lidOffset.add(rearFlapMesh);

  const topTapeHalfGeo = makeRoundedBox(L.boxW + 0.006 * S, L.tapeT, L.tapeW * 0.46, 0.002 * S, 1, 2.6);
  const rearTapeMesh = makeMesh('carton_top_tape_rear', topTapeHalfGeo, matTape);
  rearTapeMesh.position.set(0, L.flapT + L.tapeT * 0.5, majorFlapD - L.tapeW * 0.22);
  lidOffset.add(rearTapeMesh);

  // Front major flap (`flap_front_pivot` at upper-front rim +Z)
  const frontFlapPivot = markNamedPart(mountPivotAtLocal('flap_front_pivot', animGroup, [0, L.hingeY, L.boxD * 0.5], {
    role: 'flap_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 135] },
    defaultOpenRatio: openAmount
  }));
  const frontFlapOffset = makeOffsetGroup(frontFlapPivot, 'flap_front_offset', { rot: [majorOpenRad, 0, 0] });

  const frontFlapMesh = markNamedPart(makeMesh('carton_flap_front', majorFlapGeo, matKraft));
  frontFlapMesh.position.set(0, L.flapT * 0.5, -majorFlapD * 0.5);
  frontFlapOffset.add(frontFlapMesh);

  const frontTapeMesh = makeMesh('carton_top_tape_front', topTapeHalfGeo, matTape);
  frontTapeMesh.position.set(0, L.flapT + L.tapeT * 0.5, -(majorFlapD - L.tapeW * 0.22));
  frontFlapOffset.add(frontTapeMesh);

  const pullTabGeo = makeRoundedBox(0.044 * S, 0.008 * S, 0.032 * S, 0.002 * S, 1, 2.6);
  const pullTab = makeMesh('carton_tape_pull_tab', pullTabGeo, matTape);
  pullTab.position.set(L.boxW * 0.42, L.flapT + L.tapeT + 0.003 * S, -(majorFlapD - L.tapeW * 0.20));
  pullTab.rotation.z = 0.22;
  frontFlapOffset.add(pullTab);

  majorFlapGeo.dispose();
  topTapeHalfGeo.dispose();
  pullTabGeo.dispose();

  // Left & right inner dust flaps (tucked cleanly below major flaps when closed)
  const dustFlapY = L.hingeY - L.flapT * 1.45;
  const dustFlapGeo = makeRoundedBox(minorFlapW, L.flapT * 0.85, minorFlapD, 0.004 * S, 1, L.smooth);

  const dustLPivot = markNamedPart(mountPivotAtLocal('flap_l_pivot', animGroup, [L.boxW * 0.5 - L.wallT * 0.5, dustFlapY, 0], {
    role: 'dust_flap_l',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const dustLOffset = makeOffsetGroup(dustLPivot, 'flap_l_offset', { rot: [0, 0, -minorOpenRad] });
  const dustLMesh = makeMesh('carton_dust_flap_l', dustFlapGeo, matInner);
  dustLMesh.position.set(-minorFlapW * 0.5, L.flapT * 0.42, 0);
  dustLOffset.add(dustLMesh);

  const dustRPivot = markNamedPart(mountPivotAtLocal('flap_r_pivot', animGroup, [-(L.boxW * 0.5 - L.wallT * 0.5), dustFlapY, 0], {
    role: 'dust_flap_r',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [0, 110] },
    defaultOpenRatio: openAmount
  }));
  const dustROffset = makeOffsetGroup(dustRPivot, 'flap_r_offset', { rot: [0, 0, minorOpenRad] });
  const dustRMesh = makeMesh('carton_dust_flap_r', dustFlapGeo, matInner);
  dustRMesh.position.set(minorFlapW * 0.5, L.flapT * 0.42, 0);
  dustROffset.add(dustRMesh);
  dustFlapGeo.dispose();

  // 5. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.boxH * 0.45, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.flapT + L.tapeT, L.boxD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(baseMesh, {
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