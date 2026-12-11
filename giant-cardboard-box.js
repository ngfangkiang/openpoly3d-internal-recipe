// Asset: giant_cardboard_box | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Four-flap articulated giant shipping box

export const meta = {
  id: 'giant_cardboard_box',
  name: 'Giant Cardboard Box',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.92,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'destructible_prop', 'customizable_colorway'],
  sceneTags: ['cardboard', 'box', 'shipping', 'parcel', 'warehouse', 'crate', 'prop', 'container'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow cardboard box cavity for packing items, loot, or hidden characters',
    top_stack: 'Top surface of rear cardboard flap for stacking smaller parcels or props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'kraft_classic',
      options: ['kraft_classic', 'heavy_freight', 'express_white']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.25,
      min: 0.90,
      max: 1.60,
      step: 0.05
    },
    hasPalletAndContents: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Kraft Cargo Box',
      values: { colorway: 'kraft_classic', accentColor: '', boxWidth: 1.25, hasPalletAndContents: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Sealed Express Parcel',
      values: { colorway: 'express_white', accentColor: '', boxWidth: 0.90, hasPalletAndContents: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Oversized Freight Crate',
      values: { colorway: 'heavy_freight', accentColor: '', boxWidth: 1.60, hasPalletAndContents: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Logistics Tracker Box',
      values: { colorway: 'heavy_freight', accentColor: '#00E5FF', boxWidth: 1.30, hasPalletAndContents: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Floor Storage Box',
      values: { colorway: 'express_white', accentColor: '#FF9E2C', boxWidth: 1.45, hasPalletAndContents: false, openAmount: 0.20, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_shipping_pallet',
    'hand_truck_dolly',
    'packing_tape_dispenser',
    'stacked_parcel_bundle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['kraft_classic', 'heavy_freight', 'express_white'], 'kraft_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.90, 1.60, 1.25);
  const hasPalletAndContents = options.hasPalletAndContents !== undefined ? Boolean(options.hasPalletAndContents) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasPalletAndContents, openAmount, nightMode, scale: scaleVal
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
    kraft_classic: {
      outer: '#C49562',
      inner: '#9B7043',
      tape: '#D9B878',
      pallet: '#8E6238',
      strap: '#3A434F',
      metal: '#B8C4D0',
      foam: '#F2ECE1',
      parcel: '#B37D4E',
      beacon: '#FF9E2C'
    },
    heavy_freight: {
      outer: '#AE7D4B',
      inner: '#825932',
      tape: '#C9443A',
      pallet: '#6F4A28',
      strap: '#2B313B',
      metal: '#9AA7B5',
      foam: '#E4DFD3',
      parcel: '#8E643B',
      beacon: '#00E5FF'
    },
    express_white: {
      outer: '#E7E0D3',
      inner: '#C2B49E',
      tape: '#2F6FD6',
      pallet: '#9C7044',
      strap: '#2458A8',
      metal: '#C5CFD9',
      foam: '#FFF8EB',
      parcel: '#C89B6E',
      beacon: '#3FB950'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.kraft_classic;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const boxW = boxWidth * S;
  const boxH = 1.08 * S;
  const boxD = Math.max(0.86, boxWidth * 0.84) * S;
  const wallT = 0.042 * S;
  const flapT = 0.024 * S;
  const palletH = 0.145 * S;
  const stringerH = 0.112 * S;
  const slatH = palletH - stringerH;
  const palletW = boxW + 0.12 * S;
  const palletD = boxD + 0.10 * S;
  const baseY = hasPalletAndContents ? palletH : 0;
  const rimY = baseY + boxH;
  const innerRimY = rimY - flapT - 0.008 * S;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, boxW, boxH, boxD, wallT, flapT,
    palletH, stringerH, slatH, palletW, palletD,
    baseY, rimY, innerRimY, smoothness
  });

  const matCardboard = makeMat('mat_cardboard_outer', 'primary_surface', {
    color: pal.outer,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cork',
    weathering: 'subtle',
    aoMode: 'warm'
  });
  const matCardboardInner = makeMat('mat_cardboard_inner', 'secondary_trim', {
    color: pal.inner,
    roughness: 0.90,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cork',
    aoMode: 'warm'
  });
  const matTape = makeMat('mat_packing_tape', 'secondary_trim', {
    color: pal.tape,
    roughness: 0.24,
    metalness: 0.04,
    clearcoat: 0.35,
    clearcoatRoughness: 0.22
  });
  const matPallet = makeMat('mat_pallet_wood', 'wood_natural', {
    color: pal.pallet,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matStrap = makeMat('mat_strap_band', 'cloth_accent', {
    color: pal.strap,
    roughness: 0.56,
    metalness: 0.04,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matMetal = makeMat('mat_metal_buckle', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matFoam = makeMat('mat_foam_packing', 'cloth_accent', {
    color: pal.foam,
    roughness: 0.84,
    metalness: 0.0
  });
  const matInnerParcel = makeMat('mat_inner_parcel', 'wood_natural', {
    color: pal.parcel,
    roughness: 0.82,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cork'
  });
  const matBeacon = makeMat('mat_tracker_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.15,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.kraft_classic;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_cardboard_outer) matByName.mat_cardboard_outer.color.set(p.outer);
    if (matByName.mat_cardboard_inner) matByName.mat_cardboard_inner.color.set(p.inner);
    if (matByName.mat_packing_tape) matByName.mat_packing_tape.color.set(p.tape);
    if (matByName.mat_pallet_wood) matByName.mat_pallet_wood.color.set(p.pallet);
    if (matByName.mat_strap_band) matByName.mat_strap_band.color.set(p.strap);
    if (matByName.mat_metal_buckle) matByName.mat_metal_buckle.color.set(p.metal);
    if (matByName.mat_foam_packing) matByName.mat_foam_packing.color.set(p.foam);
    if (matByName.mat_inner_parcel) matByName.mat_inner_parcel.color.set(p.parcel);
    if (matByName.mat_tracker_beacon) {
      matByName.mat_tracker_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_tracker_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_tracker_beacon, bHex, 1.45);
    }
  });

  // 1. Optional Wooden Shipping Pallet Base
  if (hasPalletAndContents) {
    const stringerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.stringerH, L.palletD, 0.010 * S, 1, 2.5));
    for (const [idx, sx] of [-L.palletW * 0.42, 0, L.palletW * 0.42].entries()) {
      const st = makeMesh(`pallet_stringer_${idx + 1}`, stringerGeo, matPallet);
      st.position.set(sx, L.stringerH * 0.5, 0);
      animGroup.add(st);
    }
    stringerGeo.dispose();

    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.palletW, L.slatH, 0.145 * S, 0.008 * S, 1, 2.5));
    const slatCount = 5;
    for (let i = 0; i < slatCount; i++) {
      const t = i / (slatCount - 1) - 0.5;
      const slat = makeMesh(`pallet_slat_${i + 1}`, slatGeo, matPallet);
      slat.position.set(0, L.stringerH + L.slatH * 0.5, t * (L.palletD - 0.165 * S));
      slat.rotation.y = (rand() - 0.5) * 0.012;
      animGroup.add(slat);
    }
    slatGeo.dispose();
  }

  // 2. Primary Hollow Cardboard Box Shell
  const bodyGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.wallT, L.boxH * 0.84, 0.018 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('cardboard_box_body', bodyGeo, matCardboard));
  bodyMesh.position.set(0, L.baseY + L.boxH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Corrugated Vertical Corner Reinforcements & Side Hand-Hold Cutouts
  const cornerStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, L.boxH - 0.03 * S, 0.046 * S, 0.010 * S, 1, L.smoothness));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const corner = makeMesh(`box_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerStripGeo, matCardboardInner);
      corner.position.set(sx * (L.boxW * 0.5 - 0.014 * S), L.baseY + L.boxH * 0.5, sz * (L.boxD * 0.5 - 0.014 * S));
      animGroup.add(corner);
    }

    const handleGeo = makeRecessedPanel(0.028 * S, 0.095 * S, 0.24 * S, 0.018 * S, 0.020 * S, 0.008 * S, {
      upAxis: sx > 0 ? '+x' : '-x'
    });
    const handle = markNamedPart(makeMesh(`box_handhold_${sx > 0 ? 'l' : 'r'}`, handleGeo, matCardboardInner));
    handle.position.set(sx * (L.boxW * 0.5 + 0.006 * S), L.baseY + L.boxH * 0.66, 0);
    animGroup.add(handle);
    handleGeo.dispose();
  }
  cornerStripGeo.dispose();

  // Industrial Steel Manufacturer Seam Staples (Back-Right Edge Detail for back_34)
  const stapleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.8));
  for (let i = 0; i < 6; i++) {
    const frac = 0.14 + (i / 5) * 0.72;
    const staple = makeMesh(`box_seam_staple_${i + 1}`, stapleGeo, matMetal);
    staple.position.set(-L.boxW * 0.5 + 0.075 * S, L.baseY + L.boxH * frac, -L.boxD * 0.5 - 0.004 * S);
    staple.rotation.z = (rand() - 0.5) * 0.06;
    animGroup.add(staple);
  }
  stapleGeo.dispose();

  // Glossy Packing Tape Seams (Front & Back Lower/Upper Strips)
  const tapeVertGeo = makeRoundedBox(0.092 * S, 0.16 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'front' : 'back';
    const tapeLow = makeMesh(`box_tape_low_${tag}`, tapeVertGeo, matTape);
    tapeLow.position.set(0, L.baseY + 0.095 * S, sz * (L.boxD * 0.5 + 0.004 * S));
    animGroup.add(tapeLow);

    const tapeTop = makeMesh(`box_tape_top_${tag}`, tapeVertGeo, matTape);
    tapeTop.position.set(0, L.rimY - 0.095 * S, sz * (L.boxD * 0.5 + 0.004 * S));
    animGroup.add(tapeTop);
  }
  tapeVertGeo.dispose();

  // Smart RFID Logistics Tracker Puck (Focal Affordance + Night Glow)
  const rfidBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.075 * S, 0.026 * S, 0.008 * S, 1, 2.6));
  const rfidBody = markNamedPart(makeMesh('rfid_tracker_housing', rfidBodyGeo, matMetal));
  rfidBody.position.set(L.boxW * 0.32, L.rimY - 0.13 * S, L.boxD * 0.5 + 0.010 * S);
  animGroup.add(rfidBody);
  rfidBodyGeo.dispose();

  const rfidLedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.024 * S, 0.014 * S, 0.006 * S, 1, 2.6));
  const rfidLed = markNamedPart(makeMesh('rfid_tracker_beacon', rfidLedGeo, matBeacon, false));
  rfidLed.position.set(L.boxW * 0.32, L.rimY - 0.125 * S, L.boxD * 0.5 + 0.022 * S);
  animGroup.add(rfidLed);
  rfidLedGeo.dispose();

  // 3. Optional Heavy Shipping Straps & Interior Packing Cargo
  if (hasPalletAndContents) {
    const strapWallZGeo = makeRoundedBox(0.036 * S, L.boxH - 0.06 * S, 0.014 * S, 0.003 * S, 1, 2.4);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.066 * S, 0.022 * S, 0.005 * S, 1, 2.8));
    for (const [idx, sx] of [-L.boxW * 0.27, L.boxW * 0.27].entries()) {
      for (const sz of [-1, 1]) {
        const strap = makeMesh(`shipping_strap_${idx + 1}_${sz > 0 ? 'f' : 'b'}`, strapWallZGeo, matStrap);
        strap.position.set(sx, L.baseY + L.boxH * 0.48, sz * (L.boxD * 0.5 + 0.006 * S));
        animGroup.add(strap);
      }
      const buckle = makeMesh(`shipping_buckle_${idx + 1}`, buckleGeo, matMetal);
      buckle.position.set(sx, L.baseY + L.boxH * 0.52, L.boxD * 0.5 + 0.012 * S);
      animGroup.add(buckle);
    }
    strapWallZGeo.dispose();
    buckleGeo.dispose();

    // Interior Packing Cushion & Inner Parcels (Safely Inside Hollow Cavity)
    const innerW = L.boxW - L.wallT * 2;
    const innerD = L.boxD - L.wallT * 2;
    const bedGeo = makeSmoothBlob(Math.min(innerW, innerD) * 0.36, {
      wSeg: 12, hSeg: 8, amp: 0.09, freq: 3.2,
      scaleX: (innerW * 0.44) / (Math.min(innerW, innerD) * 0.36),
      scaleY: 0.42,
      scaleZ: (innerD * 0.42) / (Math.min(innerW, innerD) * 0.36),
      seed: 19
    });
    const bedMesh = markNamedPart(makeMesh('packing_peanut_bed', bedGeo, matFoam));
    bedMesh.position.set(0, L.baseY + L.boxH * 0.46, 0);
    animGroup.add(bedMesh);
    bedGeo.dispose();

    const parcelAGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerW * 0.40, L.boxH * 0.24, innerD * 0.36, 0.014 * S, 1, 2.4));
    const parcelA = markNamedPart(makeMesh('inner_parcel_1', parcelAGeo, matInnerParcel));
    parcelA.position.set(-innerW * 0.18, L.baseY + L.boxH * 0.60, -innerD * 0.14);
    parcelA.rotation.set(0.06, 0.22, -0.05);
    animGroup.add(parcelA);
    parcelAGeo.dispose();

    const parcelBGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerW * 0.34, L.boxH * 0.20, innerD * 0.34, 0.014 * S, 1, 2.4));
    const parcelB = makeMesh('inner_parcel_2', parcelBGeo, matTape);
    parcelB.position.set(innerW * 0.20, L.baseY + L.boxH * 0.58, innerD * 0.15);
    parcelB.rotation.set(-0.05, -0.30, 0.04);
    animGroup.add(parcelB);
    parcelBGeo.dispose();

    const foamBlockGeo = makeRoundedBox(innerW * 0.18, L.boxH * 0.22, innerD * 0.18, 0.012 * S, 1, 2.3);
    const foam1 = makeMesh('inner_foam_block_1', foamBlockGeo, matFoam);
    foam1.position.set(innerW * 0.24, L.baseY + L.boxH * 0.56, -innerD * 0.22);
    foam1.rotation.y = 0.4;
    animGroup.add(foam1);
    foamBlockGeo.dispose();
  }

  // 4. Shipping Labels & Handling Stencil Decals (Front +Z and Back -Z)
  const matWaybill = makeCanvasDecal('mat_shipping_waybill', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F4EC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E232B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(16, 16, w - 32, 46);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PRIORITY CARGO', w * 0.5, 48, w - 48);
    ctx2d.fillStyle = '#1E232B';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('ZONE: KL-08 · HEAVY 25KG', 24, 96, w - 48);
    ctx2d.fillText('ID: OP3D-9042-XL', 24, 126, w - 48);
    // Crisp barcode bars
    for (let bx = 26; bx < w - 28; bx += 11) {
      const bw = ((bx * 7) % 3 === 0) ? 6 : 3;
      ctx2d.fillRect(bx, 148, bw, 76);
    }
  }, { width: 384, height: 256, roughness: 0.55, metalness: 0.0 });
  mountSurfaceDecal('box_shipping_waybill', bodyMesh, matWaybill, [0.36 * S, 0.24 * S], {
    face: '+z',
    offsetUV: [-L.boxW * 0.16, L.boxH * 0.22],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const matHandling = makeCanvasDecal('mat_handling_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B2118';
    ctx2d.fillStyle = '#2B2118';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    // Twin Up Arrows
    for (const ax of [58, 98]) {
      ctx2d.beginPath();
      ctx2d.moveTo(ax, 28);
      ctx2d.lineTo(ax - 14, 52);
      ctx2d.lineTo(ax + 14, 52);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.fillRect(ax - 5, 52, 10, 38);
    }
    ctx2d.fillRect(42, 96, 72, 8);
    // Fragile text
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('THIS SIDE UP', w * 0.68, 56, 128);
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('HANDLE CARE', w * 0.68, 92, 128);
  }, { width: 256, height: 128, roughness: 0.85, metalness: 0.0 });
  mountSurfaceDecal('box_handling_stencil', bodyMesh, matHandling, [0.34 * S, 0.17 * S], {
    face: '+z',
    offsetUV: [L.boxW * 0.18, -L.boxH * 0.24],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const matBackStencil = makeCanvasDecal('mat_back_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B2118';
    ctx2d.fillStyle = '#2B2118';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CARGO #04-B', w * 0.5, 62, w - 40);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('CORRUGATED HEAVY DUTY', w * 0.5, 98, w - 40);
  }, { width: 256, height: 128, roughness: 0.86, metalness: 0.0 });
  mountSurfaceDecal('box_back_stencil', bodyMesh, matBackStencil, [0.42 * S, 0.21 * S], {
    face: '-z',
    offsetUV: [0, 0.04 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 5. Four Articulated Cardboard Flaps (Zeroed Rest Pose + Offset Groups)
  const majorFlapD = L.boxD * 0.492;
  const majorFlapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW - 0.016 * S, L.flapT, majorFlapD, 0.008 * S, 1, L.smoothness));
  const flapTapeGeo = makeRoundedBox(L.boxW - 0.024 * S, 0.008 * S, 0.068 * S, 0.002 * S, 1, 2.4);

  // Rear Major Flap (Primary lid_pivot per hinge_mechanism contract)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.rimY, -L.boxD * 0.5], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-135, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.95, 0, 0] });
  const rearFlap = markNamedPart(makeMesh('cardboard_flap_rear', majorFlapGeo, matCardboard));
  rearFlap.position.set(0, L.flapT * 0.5, majorFlapD * 0.5);
  lidOffset.add(rearFlap);
  const rearTape = makeMesh('cardboard_flap_rear_tape', flapTapeGeo, matTape);
  rearTape.position.set(0, L.flapT + 0.003 * S, majorFlapD - 0.038 * S);
  lidOffset.add(rearTape);

  // Front Major Flap
  const flapFrontPivot = markNamedPart(mountPivotAtLocal('flap_front_pivot', animGroup, [0, L.rimY, L.boxD * 0.5], {
    role: 'flap_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 135] },
    defaultOpenRatio: openAmount
  }));
  const flapFrontOffset = makeOffsetGroup(flapFrontPivot, 'flap_front_offset', { rot: [openAmount * 1.85, 0, 0] });
  const frontFlap = markNamedPart(makeMesh('cardboard_flap_front', majorFlapGeo, matCardboard));
  frontFlap.position.set(0, L.flapT * 0.5, -majorFlapD * 0.5);
  flapFrontOffset.add(frontFlap);
  const frontTape = makeMesh('cardboard_flap_front_tape', flapTapeGeo, matTape);
  frontTape.position.set(0, L.flapT + 0.003 * S, -(majorFlapD - 0.038 * S));
  flapFrontOffset.add(frontTape);

  majorFlapGeo.dispose();
  flapTapeGeo.dispose();

  // Left & Right Inner Dust Flaps (Seated Cleanly Below Major Flaps)
  const innerFlapW = L.boxW * 0.34;
  const innerFlapD = L.boxD - L.wallT * 2 - 0.036 * S;
  const innerFlapGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerFlapW, L.flapT * 0.9, innerFlapD, 0.007 * S, 1, L.smoothness));

  const flapLPivot = markNamedPart(mountPivotAtLocal('flap_l_pivot', animGroup, [L.boxW * 0.5 - L.wallT * 0.45, L.innerRimY, 0], {
    role: 'flap_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const flapLOffset = makeOffsetGroup(flapLPivot, 'flap_l_offset', { rot: [0, 0, -openAmount * 1.45] });
  const flapLMesh = markNamedPart(makeMesh('cardboard_flap_l', innerFlapGeo, matCardboardInner));
  flapLMesh.position.set(-innerFlapW * 0.5, L.flapT * 0.45, 0);
  flapLOffset.add(flapLMesh);

  const flapRPivot = markNamedPart(mountPivotAtLocal('flap_r_pivot', animGroup, [-(L.boxW * 0.5 - L.wallT * 0.45), L.innerRimY, 0], {
    role: 'flap_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [0, 115] },
    defaultOpenRatio: openAmount
  }));
  const flapROffset = makeOffsetGroup(flapRPivot, 'flap_r_offset', { rot: [0, 0, openAmount * 1.45] });
  const flapRMesh = markNamedPart(makeMesh('cardboard_flap_r', innerFlapGeo, matCardboardInner));
  flapRMesh.position.set(innerFlapW * 0.5, L.flapT * 0.45, 0);
  flapROffset.add(flapRMesh);

  innerFlapGeo.dispose();

  // 6. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.baseY + L.boxH * 0.52, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.flapT + 0.006 * S, majorFlapD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_giant_cardboard_box',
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