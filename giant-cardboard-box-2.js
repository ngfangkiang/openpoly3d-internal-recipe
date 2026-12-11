// Asset: giant_cardboard_box | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Blueprint: Oversized articulated corrugated shipping box with 4 zeroed hinged top flaps,
// recessed hollow cavity, nylon cinch straps, RFID tracker beacon, and interior packing cargo.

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
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'destructible_cover', 'customizable_colorway'],
  sceneTags: ['cardboard', 'box', 'giant', 'crate', 'shipping', 'logistics', 'stealth', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside giant box cavity for hidden characters, loot drops, or cargo props',
    top_stack: 'Top surface of rear major flap for stacking smaller parcels or tools',
    slot_1: 'Secondary interior packing slot offset beside the mystery parcel'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'kraft_shipping',
      options: ['kraft_shipping', 'retro_appliance', 'hazard_freight']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.15,
      max: 2.05,
      step: 0.05
    },
    hasPackingContents: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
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
      label: 'Classic Kraft Giant Box',
      values: { colorway: 'kraft_shipping', accentColor: '', boxWidth: 1.55, hasPackingContents: true, openAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Sealed Compact Carton',
      values: { colorway: 'kraft_shipping', accentColor: '', boxWidth: 1.15, hasPackingContents: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Oversized Hazard Freight',
      values: { colorway: 'hazard_freight', accentColor: '', boxWidth: 2.05, hasPackingContents: true, openAmount: 0.75, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Smart-Tracked Cargo',
      values: { colorway: 'retro_appliance', accentColor: '#00E5FF', boxWidth: 1.65, hasPackingContents: true, openAmount: 0.50, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Empty Box',
      values: { colorway: 'retro_appliance', accentColor: '#FF9E2C', boxWidth: 1.85, hasPackingContents: false, openAmount: 0.85, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_shipping_pallet',
    'packing_tape_dispenser',
    'heavy_duty_hand_truck',
    'industrial_cargo_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['kraft_shipping', 'retro_appliance', 'hazard_freight'], 'kraft_shipping');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 1.15, 2.05, 1.55);
  const hasPackingContents = options.hasPackingContents !== undefined ? Boolean(options.hasPackingContents) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasPackingContents, openAmount, nightMode, scale: scaleVal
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
    kraft_shipping: {
      cardboard: '#C2935E',
      inner: '#9A6F40',
      tape: '#D9BC8C',
      strap: '#2F6FD6',
      bumper: '#3A414A',
      metal: '#B8C4D0',
      foam: '#EEF5FB',
      parcel: '#C93B4B',
      ribbon: '#F2C14E',
      led: '#FF9E2C'
    },
    retro_appliance: {
      cardboard: '#D8CCB8',
      inner: '#A89B86',
      tape: '#C93B4B',
      strap: '#3A414A',
      bumper: '#2F6FD6',
      metal: '#C4CFD8',
      foam: '#FFF6E5',
      parcel: '#3B8C5A',
      ribbon: '#FF9E2C',
      led: '#00E5FF'
    },
    hazard_freight: {
      cardboard: '#B38049',
      inner: '#865B2F',
      tape: '#E6B83A',
      strap: '#2B3038',
      bumper: '#2E333B',
      metal: '#A6B2BE',
      foam: '#DCE5EE',
      parcel: '#2F6FD6',
      ribbon: '#FF3B6B',
      led: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.kraft_shipping;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const boxW = boxWidth * S;
  const boxH = 1.32 * S;
  const boxD = 1.24 * S;
  const footH = 0.055 * S;
  const wallT = 0.058 * S;
  const recessD = boxH * 0.84;
  const rimY = footH + boxH;
  const interiorFloorY = rimY - recessD;
  const flapT = 0.032 * S;
  const majorFlapW = boxW - 0.020 * S;
  const majorFlapD = boxD * 0.5 - 0.012 * S;
  const minorFlapW = boxW * 0.34;
  const minorFlapD = boxD - wallT * 2 - 0.028 * S;
  const strapX = boxW * 0.36;
  const strapW = 0.052 * S;
  const strapT = 0.016 * S;
  const smoothK = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S, boxW, boxH, boxD, footH, wallT, recessD, rimY, interiorFloorY,
    flapT, majorFlapW, majorFlapD, minorFlapW, minorFlapD, strapX, strapW, strapT, smoothK
  });

  const matCardboard = makeMat('mat_box_cardboard', 'primary_surface', {
    color: pal.cardboard,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cork',
    normalScale: 0.45,
    weathering: 'subtle',
    aoMode: 'warm'
  });
  const matInner = makeMat('mat_box_inner', 'secondary_trim', {
    color: pal.inner,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cork',
    normalScale: 0.35,
    aoMode: 'warm'
  });
  const matTape = makeMat('mat_packing_tape', 'cloth_accent', {
    color: pal.tape,
    roughness: 0.28,
    metalness: 0.06,
    aoMode: 'warm'
  });
  const matStrap = makeMat('mat_strap_nylon', 'secondary_trim', {
    color: pal.strap,
    roughness: 0.54,
    metalness: 0.04,
    microTexture: true,
    microKind: 'cloth',
    normalScale: 0.35
  });
  const matBumper = makeMat('mat_corner_bumper', 'secondary_trim', {
    color: pal.bumper,
    roughness: 0.62,
    metalness: 0.05,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.3
  });
  const matMetal = makeMat('mat_metal_buckle', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matFoam = makeMat('mat_foam_pillow', 'cloth_accent', {
    color: pal.foam,
    roughness: 0.44,
    metalness: 0.03
  });
  const matParcel = makeMat('mat_parcel_wrap', 'cloth_accent', {
    color: pal.parcel,
    roughness: 0.66,
    metalness: 0.03,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.3
  });
  const matRibbon = makeMat('mat_parcel_ribbon', 'cloth_accent', {
    color: pal.ribbon,
    roughness: 0.34,
    metalness: 0.12
  });
  const matLed = makeMat('mat_tracker_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.15,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.4 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.kraft_shipping;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_box_cardboard) matByName.mat_box_cardboard.color.set(p.cardboard);
    if (matByName.mat_box_inner) matByName.mat_box_inner.color.set(p.inner);
    if (matByName.mat_packing_tape) matByName.mat_packing_tape.color.set(p.tape);
    if (matByName.mat_strap_nylon) matByName.mat_strap_nylon.color.set(p.strap);
    if (matByName.mat_corner_bumper) matByName.mat_corner_bumper.color.set(p.bumper);
    if (matByName.mat_metal_buckle) matByName.mat_metal_buckle.color.set(p.metal);
    if (matByName.mat_foam_pillow) matByName.mat_foam_pillow.color.set(p.foam);
    if (matByName.mat_parcel_wrap) matByName.mat_parcel_wrap.color.set(p.parcel);
    if (matByName.mat_parcel_ribbon) matByName.mat_parcel_ribbon.color.set(p.ribbon);
    if (matByName.mat_tracker_led) {
      matByName.mat_tracker_led.color.set(lHex);
      setDayEmissive(matByName.mat_tracker_led, lHex, 0.22);
      setNightEmissive(matByName.mat_tracker_led, lHex, 1.4);
    }
  });

  const baseGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.wallT, L.recessD, 0.022 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('box_main_body', baseGeo, matCardboard));
  baseMesh.position.set(0, L.footH + L.boxH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.footH, L.boxD - 0.14 * S, 0.014 * S, 2, L.smoothK));
  for (const [idx, sx] of [-1, 1].entries()) {
    const skid = makeMesh(`box_bottom_skid_${idx + 1}`, skidGeo, matBumper);
    skid.position.set(sx * (L.boxW * 0.5 - 0.16 * S), L.footH * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.boxH - 0.06 * S, 0.082 * S, 0.016 * S, 2, L.smoothK));
  const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.075 * S, 0.105 * S, 0.016 * S, 2, L.smoothK));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const corner = makeMesh(`box_corner_guard_${tag}`, cornerGeo, matInner);
      corner.position.set(sx * (L.boxW * 0.5 - 0.024 * S), L.footH + L.boxH * 0.5, sz * (L.boxD * 0.5 - 0.024 * S));
      animGroup.add(corner);

      const cap = makeMesh(`box_corner_bumper_${tag}`, cornerCapGeo, matBumper);
      cap.position.set(sx * (L.boxW * 0.5 - 0.020 * S), L.footH + 0.042 * S, sz * (L.boxD * 0.5 - 0.020 * S));
      animGroup.add(cap);
    }
  }
  cornerGeo.dispose();
  cornerCapGeo.dispose();

  const sideTapeGeo = makeRoundedBox(0.014 * S, L.boxH * 0.78, 0.085 * S, 0.004 * S, 1, 2.2);
  for (const sx of [-1, 1]) {
    const sideTape = makeMesh(`box_side_tape_${sx > 0 ? 'l' : 'r'}`, sideTapeGeo, matTape);
    sideTape.position.set(sx * (L.boxW * 0.5 + 0.004 * S), L.footH + L.boxH * 0.44, 0);
    animGroup.add(sideTape);

    const handleGeo = makeRecessedPanel(0.036 * S, 0.135 * S, 0.34 * S, 0.026 * S, 0.018 * S, 0.008 * S, {
      upAxis: sx > 0 ? '+x' : '-x'
    });
    const handleFrame = markNamedPart(makeMesh(`box_handle_recess_${sx > 0 ? 'l' : 'r'}`, handleGeo, matInner));
    handleFrame.position.set(sx * (L.boxW * 0.5 + 0.014 * S), L.footH + L.boxH * 0.72, 0);
    animGroup.add(handleFrame);
    handleGeo.dispose();
  }
  sideTapeGeo.dispose();

  const strapVertGeo = makeRoundedBox(L.strapW, L.boxH + 0.02 * S, L.strapT, 0.004 * S, 1, 2.5);
  const strapBotGeo = makeRoundedBox(L.strapW, L.strapT, L.boxD + 0.02 * S, 0.004 * S, 1, 2.5);
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.strapW + 0.024 * S, 0.068 * S, 0.028 * S, 0.006 * S, 1, 2.8));
  const stapleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.5));

  for (const [sIdx, sx] of [-1, 1].entries()) {
    const xPos = sx * L.strapX;
    for (const sz of [-1, 1]) {
      const sTag = `${sIdx + 1}_${sz > 0 ? 'f' : 'b'}`;
      const strapV = makeMesh(`box_strap_vert_${sTag}`, strapVertGeo, matStrap);
      strapV.position.set(xPos, L.footH + L.boxH * 0.5, sz * (L.boxD * 0.5 + L.strapT * 0.45));
      animGroup.add(strapV);

      const buckle = makeMesh(`box_strap_buckle_${sTag}`, buckleGeo, matMetal);
      buckle.position.set(xPos, L.footH + L.boxH * 0.56, sz * (L.boxD * 0.5 + L.strapT + 0.006 * S));
      animGroup.add(buckle);
    }
    const strapB = makeMesh(`box_strap_bottom_${sIdx + 1}`, strapBotGeo, matStrap);
    strapB.position.set(xPos, L.footH - L.strapT * 0.35, 0);
    animGroup.add(strapB);
  }

  for (let i = 0; i < 4; i++) {
    const ySt = L.footH + L.boxH * (0.18 + i * 0.20);
    const stF = makeMesh(`box_staple_f_${i + 1}`, stapleGeo, matMetal);
    stF.position.set(L.boxW * 0.5 - 0.11 * S, ySt, L.boxD * 0.5 + 0.006 * S);
    stF.rotation.z = (rand() - 0.5) * 0.06;
    animGroup.add(stF);

    const stB = makeMesh(`box_staple_b_${i + 1}`, stapleGeo, matMetal);
    stB.position.set(-L.boxW * 0.5 + 0.11 * S, ySt, -L.boxD * 0.5 - 0.006 * S);
    stB.rotation.z = (rand() - 0.5) * 0.06;
    animGroup.add(stB);
  }
  strapVertGeo.dispose();
  strapBotGeo.dispose();
  buckleGeo.dispose();
  stapleGeo.dispose();

  const trackerBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.11 * S, 0.036 * S, 0.010 * S, 2, 2.6));
  const trackerBody = markNamedPart(makeMesh('box_rfid_tracker', trackerBodyGeo, matBumper));
  trackerBody.position.set(L.boxW * 0.21, L.footH + L.boxH * 0.78, L.boxD * 0.5 + 0.014 * S);
  animGroup.add(trackerBody);
  trackerBodyGeo.dispose();

  const trackerClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.024 * S, 0.022 * S, 0.005 * S, 1, 2.5));
  const trackerClip = makeMesh('box_rfid_clip', trackerClipGeo, matMetal);
  trackerClip.position.set(L.boxW * 0.21, L.footH + L.boxH * 0.78 + 0.048 * S, L.boxD * 0.5 + 0.018 * S);
  animGroup.add(trackerClip);
  trackerClipGeo.dispose();

  const trackerLedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.024 * S, 0.016 * S, 0.006 * S, 1, 2.4));
  const trackerLed = markNamedPart(makeMesh('box_rfid_led', trackerLedGeo, matLed, false));
  trackerLed.position.set(L.boxW * 0.21, L.footH + L.boxH * 0.78 - 0.014 * S, L.boxD * 0.5 + 0.031 * S);
  animGroup.add(trackerLed);
  trackerLedGeo.dispose();

  const matShipLabel = makeCanvasDecal('mat_box_shipping_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F3E9';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B2B2B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(18, 18, w - 36, 56);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('PRIORITY GIANT CARGO', 32, 56, w - 64);
    ctx2d.fillStyle = '#22262C';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('UNIT: OP3D-042-XL', 32, 118, w - 64);
    ctx2d.font = '22px monospace';
    ctx2d.fillText('SECTOR 7 // HEAVY PROP', 32, 152, w - 64);
    ctx2d.strokeStyle = '#22262C';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(24, 174);
    ctx2d.lineTo(w - 24, 174);
    ctx2d.stroke();
    let bx = 36;
    const widths = [10, 4, 14, 6, 4, 12, 8, 4, 16, 6, 10, 4, 8, 14, 6, 4, 12, 10, 4, 14, 6, 8];
    for (let i = 0; i < widths.length && bx < w - 50; i++) {
      ctx2d.fillStyle = '#181C20';
      ctx2d.fillRect(bx, 194, widths[i], 108);
      bx += widths[i] + ((i % 3) * 4 + 5);
    }
    ctx2d.fillStyle = '#181C20';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('0042 9810 7731 2026', 92, 336, w - 120);
  }, { width: 512, height: 384, roughness: 0.72, metalness: 0.02 });
  mountSurfaceDecal('box_front_shipping_label', baseMesh, matShipLabel, [L.boxW * 0.36, L.boxH * 0.30], {
    face: '+z',
    offsetUV: [-L.boxW * 0.08, L.boxH * 0.18],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const matHandlingFront = makeCanvasDecal('mat_box_handling_front', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2E2318';
    ctx2d.fillStyle = '#2E2318';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.beginPath();
    ctx2d.moveTo(64, 96); ctx2d.lineTo(64, 34);
    ctx2d.moveTo(44, 54); ctx2d.lineTo(64, 34); ctx2d.lineTo(84, 54);
    ctx2d.moveTo(116, 96); ctx2d.lineTo(116, 34);
    ctx2d.moveTo(96, 54); ctx2d.lineTo(116, 34); ctx2d.lineTo(136, 54);
    ctx2d.stroke();
    ctx2d.fillRect(42, 104, 96, 10);
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('THIS SIDE UP', 168, 66, w - 190);
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('FRAGILE // KEEP DRY', 168, 104, w - 190);
  }, { width: 512, height: 140, roughness: 0.84, metalness: 0.02 });
  mountSurfaceDecal('box_front_handling_stamp', baseMesh, matHandlingFront, [L.boxW * 0.44, L.boxH * 0.15], {
    face: '+z',
    offsetUV: [0, -L.boxH * 0.22],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const matBackStencil = makeCanvasDecal('mat_box_back_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2E2318';
    ctx2d.fillStyle = '#2E2318';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText('HEAVY FREIGHT', 38, 86, w - 76);
    ctx2d.fillRect(36, 108, w - 72, 10);
    ctx2d.font = 'bold 30px monospace';
    ctx2d.fillText('MAX STACK: 4 UNITS', 38, 162, w - 76);
    ctx2d.font = '26px monospace';
    ctx2d.fillText('CORRUGATED DOUBLE-WALL', 38, 208, w - 76);
  }, { width: 512, height: 256, roughness: 0.84, metalness: 0.02 });
  mountSurfaceDecal('box_back_stencil', baseMesh, matBackStencil, [L.boxW * 0.46, L.boxH * 0.26], {
    face: '-z',
    offsetUV: [0, L.boxH * 0.06],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const matSideStamp = makeCanvasDecal('mat_box_side_stamp', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2E2318';
    ctx2d.fillStyle = '#2E2318';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('GROSS WT: 240 KG', 28, 68, w - 56);
    ctx2d.font = '24px monospace';
    ctx2d.fillText('TEAM LIFT RECOMMENDED', 28, 106, w - 56);
  }, { width: 384, height: 136, roughness: 0.84, metalness: 0.02 });
  mountSurfaceDecal('box_side_weight_stamp', baseMesh, matSideStamp, [L.boxD * 0.48, L.boxH * 0.16], {
    face: '+x',
    offsetUV: [0, -L.boxH * 0.16],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  if (hasPackingContents) {
    const innerW = L.boxW - L.wallT * 2 - 0.08 * S;
    const innerD = L.boxD - L.wallT * 2 - 0.08 * S;
    const parcelW = innerW * 0.46;
    const parcelH = L.recessD * 0.56;
    const parcelD = innerD * 0.48;

    const parcelGeo = makeRoundedBox(parcelW, parcelH, parcelD, 0.024 * S, 2, 2.4);
    const parcel = markNamedPart(makeMesh('box_inner_parcel', parcelGeo, matParcel));
    parcel.position.set(-innerW * 0.16, L.interiorFloorY + parcelH * 0.5 + 0.006 * S, -innerD * 0.08);
    parcel.rotation.y = 0.18;
    animGroup.add(parcel);
    parcelGeo.dispose();

    const ribAGeo = makeRoundedBox(parcelW + 0.016 * S, parcelH + 0.016 * S, 0.055 * S, 0.006 * S, 1, 2.4);
    const ribA = makeMesh('box_parcel_ribbon_a', ribAGeo, matRibbon);
    ribA.position.copy(parcel.position);
    ribA.rotation.copy(parcel.rotation);
    animGroup.add(ribA);
    ribAGeo.dispose();

    const ribBGeo = makeRoundedBox(0.055 * S, parcelH + 0.016 * S, parcelD + 0.016 * S, 0.006 * S, 1, 2.4);
    const ribB = makeMesh('box_parcel_ribbon_b', ribBGeo, matRibbon);
    ribB.position.copy(parcel.position);
    ribB.rotation.copy(parcel.rotation);
    animGroup.add(ribB);
    ribBGeo.dispose();

    const pillowGeo = makeSmoothBlob(0.18 * S, {
      wSeg: 10, hSeg: 8, amp: 0.07, freq: 2.8, scaleX: 1.35, scaleY: 0.65, scaleZ: 0.95, seed: 19
    });
    const pillowSpots = [
      [innerW * 0.24, L.interiorFloorY + 0.13 * S, innerD * 0.18, 0.4],
      [innerW * 0.22, L.interiorFloorY + 0.13 * S, -innerD * 0.20, -0.5],
      [-innerW * 0.18, L.interiorFloorY + 0.13 * S, innerD * 0.28, 0.8],
      [innerW * 0.16, L.interiorFloorY + 0.34 * S, innerD * 0.02, 1.1]
    ];
    for (const [pIdx, [px, py, pz, ry]] of pillowSpots.entries()) {
      const pillow = makeMesh(`box_packing_pillow_${pIdx + 1}`, pillowGeo, matFoam);
      pillow.position.set(px, py, pz);
      pillow.rotation.set((rand() - 0.5) * 0.16, ry, (rand() - 0.5) * 0.16);
      animGroup.add(pillow);
    }
    pillowGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.rimY, -L.boxD * 0.5 + L.wallT * 0.45], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-135, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 2.02, 0, 0] });

  const majorFlapGeo = makeRoundedBox(L.majorFlapW, L.flapT, L.majorFlapD, 0.010 * S, 2, L.smoothK);
  const rearFlapMesh = markNamedPart(makeMesh('box_flap_rear', majorFlapGeo, matCardboard));
  rearFlapMesh.position.set(0, L.flapT * 0.5, L.majorFlapD * 0.5);
  lidOffset.add(rearFlapMesh);

  const flapTapeGeo = makeRoundedBox(L.majorFlapW - 0.06 * S, 0.008 * S, 0.095 * S, 0.003 * S, 1, 2.2);
  const rearTape = makeMesh('box_flap_rear_tape', flapTapeGeo, matTape);
  rearTape.position.set(0, L.flapT + 0.003 * S, L.majorFlapD - 0.048 * S);
  lidOffset.add(rearTape);

  const flapFrontPivot = markNamedPart(mountPivotAtLocal('flap_front_pivot', animGroup, [0, L.rimY, L.boxD * 0.5 - L.wallT * 0.45], {
    role: 'flap_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 135] },
    defaultOpenRatio: openAmount
  }));
  const flapFrontOffset = makeOffsetGroup(flapFrontPivot, 'flap_front_offset', { rot: [openAmount * 1.92, 0, 0] });
  const frontFlapMesh = markNamedPart(makeMesh('box_flap_front', majorFlapGeo, matCardboard));
  frontFlapMesh.position.set(0, L.flapT * 0.5, -L.majorFlapD * 0.5);
  flapFrontOffset.add(frontFlapMesh);

  const frontTape = makeMesh('box_flap_front_tape', flapTapeGeo, matTape);
  frontTape.position.set(0, L.flapT + 0.003 * S, -(L.majorFlapD - 0.048 * S));
  flapFrontOffset.add(frontTape);
  majorFlapGeo.dispose();
  flapTapeGeo.dispose();

  const minorFlapGeo = makeRoundedBox(L.minorFlapW, L.flapT * 0.85, L.minorFlapD, 0.009 * S, 2, L.smoothK);
  const minorY = L.rimY - L.flapT - 0.008 * S;

  const flapLPivot = markNamedPart(mountPivotAtLocal('flap_l_pivot', animGroup, [L.boxW * 0.5 - L.wallT * 0.5, minorY, 0], {
    role: 'flap_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-125, 0] },
    defaultOpenRatio: openAmount
  }));
  const flapLOffset = makeOffsetGroup(flapLPivot, 'flap_l_offset', { rot: [0, 0, -openAmount * 1.65] });
  const flapLMesh = markNamedPart(makeMesh('box_flap_left', minorFlapGeo, matInner));
  flapLMesh.position.set(-L.minorFlapW * 0.5, 0, 0);
  flapLOffset.add(flapLMesh);

  const flapRPivot = markNamedPart(mountPivotAtLocal('flap_r_pivot', animGroup, [-(L.boxW * 0.5 - L.wallT * 0.5), minorY, 0], {
    role: 'flap_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [0, 125] },
    defaultOpenRatio: openAmount
  }));
  const flapROffset = makeOffsetGroup(flapRPivot, 'flap_r_offset', { rot: [0, 0, openAmount * 1.72] });
  const flapRMesh = markNamedPart(makeMesh('box_flap_right', minorFlapGeo, matInner));
  flapRMesh.position.set(L.minorFlapW * 0.5, 0, 0);
  flapROffset.add(flapRMesh);
  minorFlapGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.interiorFloorY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.boxW * 0.20, L.interiorFloorY + 0.02 * S, L.boxD * 0.16], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.flapT + 0.01 * S, L.majorFlapD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseMesh, {
    name: 'col_box_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(rearFlapMesh, {
    name: 'col_box_rear_flap',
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