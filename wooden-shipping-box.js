// Asset: wooden_shipping_box | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'wooden_shipping_box',
  name: 'Wooden Shipping Box',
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
  affordances: ['placeable_floor', 'openable_container', 'stackable_prop', 'customizable_colorway'],
  sceneTags: ['crate', 'shipping', 'wooden', 'warehouse', 'cargo', 'freight', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow crate cavity for cargo parcels, tools, or loot drops',
    top_stack: 'Top center of lid for stacking smaller crates, manifests, or lanterns'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pine_freight',
      options: ['pine_freight', 'weathered_dock', 'export_cedar']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.72,
      max: 1.28,
      step: 0.04
    },
    hasPackingCargo: {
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
      label: 'Standard Pine Freight Crate',
      values: { colorway: 'pine_freight', accentColor: '', boxWidth: 0.96, hasPackingCargo: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Dock Box',
      values: { colorway: 'weathered_dock', accentColor: '', boxWidth: 0.72, hasPackingCargo: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Oversized Export Cargo Crate',
      values: { colorway: 'export_cedar', accentColor: '', boxWidth: 1.24, hasPackingCargo: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Customs Beacon Crate',
      values: { colorway: 'weathered_dock', accentColor: '#00E5FF', boxWidth: 1.00, hasPackingCargo: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Cedar Crate',
      values: { colorway: 'export_cedar', accentColor: '#FF9E2C', boxWidth: 1.12, hasPackingCargo: false, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'heavy_cargo_pallet',
    'wooden_crowbar_tool',
    'bound_freight_barrel',
    'warehouse_hand_truck'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pine_freight', 'weathered_dock', 'export_cedar'], 'pine_freight');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.72, 1.28, 0.96);
  const hasPackingCargo = options.hasPackingCargo !== undefined ? Boolean(options.hasPackingCargo) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasPackingCargo, openAmount, nightMode, scale: scaleVal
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
    pine_freight:   { wood: '#A97846', frame: '#7E5630', iron: '#3A414A', brass: '#D4A24C', packing: '#DEC48C', cargo: '#C93B4B', beacon: '#FF9E2C' },
    weathered_dock: { wood: '#7D634B', frame: '#594534', iron: '#2F3540', brass: '#B89B62', packing: '#C8B48A', cargo: '#2F6FD6', beacon: '#00E5FF' },
    export_cedar:   { wood: '#965A34', frame: '#6A3C20', iron: '#423935', brass: '#E2B24E', packing: '#E2CA96', cargo: '#3B8C5A', beacon: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.pine_freight;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const boxW = boxWidth * S;
  const boxD = 0.66 * S;
  const skidH = 0.068 * S;
  const baseH = 0.54 * S;
  const wallT = 0.048 * S;
  const lidH = 0.068 * S;
  const battenT = 0.024 * S;
  const battenW = 0.068 * S;
  const lidHingeY = skidH + baseH;
  const lidHingeZ = -boxD * 0.5;
  const cavityFloorY = lidHingeY - baseH * 0.84;
  const innerW = boxW - wallT * 2;
  const innerD = boxD - wallT * 2;
  const smooth = roleProfile.smoothness || 2.45;
  const weather = roleProfile.weatheringPreset || 'subtle';

  const L = strictLayout({
    S, boxW, boxD, skidH, baseH, wallT, lidH, battenT, battenW,
    lidHingeY, lidHingeZ, cavityFloorY, innerW, innerD, smooth
  });

  const matWood = makeMat('mat_box_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: weather
  });
  const matFrame = makeMat('mat_box_frame', 'wood_natural', {
    color: pal.frame, roughness: 0.72, metalness: 0.03, weathering: weather
  });
  const matIron = makeMat('mat_box_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: weather
  });
  const matBrass = makeMat('mat_box_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPacking = makeMat('mat_box_packing', 'cloth_accent', {
    color: pal.packing, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matCargo = makeMat('mat_box_cargo', 'secondary_trim', {
    color: pal.cargo, roughness: 0.54, metalness: 0.04, microTexture: true, microKind: 'cloth_fold'
  });
  const matBeacon = makeMat('mat_box_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.15,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.35 : 0.20,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.20,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pine_freight;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_box_wood) matByName.mat_box_wood.color.set(p.wood);
    if (matByName.mat_box_frame) matByName.mat_box_frame.color.set(p.frame);
    if (matByName.mat_box_iron) matByName.mat_box_iron.color.set(p.iron);
    if (matByName.mat_box_brass) matByName.mat_box_brass.color.set(p.brass);
    if (matByName.mat_box_packing) matByName.mat_box_packing.color.set(p.packing);
    if (matByName.mat_box_cargo) matByName.mat_box_cargo.color.set(p.cargo);
    if (matByName.mat_box_beacon) {
      matByName.mat_box_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_box_beacon, bHex, 0.20);
      setNightEmissive(matByName.mat_box_beacon, bHex, 1.35);
    }
  });

  // 1. Forklift Pallet Skids (3 runners resting flat on y = 0, embedded 10mm into crate bottom)
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.skidH + 0.010 * S, L.boxD - 0.044 * S, 0.010 * S, 2, L.smooth));
  const skidXs = [-(L.boxW * 0.5 - 0.086 * S), 0, L.boxW * 0.5 - 0.086 * S];
  const skidNames = ['box_skid_r', 'box_skid_c', 'box_skid_l'];
  for (let i = 0; i < skidXs.length; i++) {
    const skid = markNamedPart(makeMesh(skidNames[i], skidGeo, matFrame));
    skid.position.set(skidXs[i], (L.skidH + 0.010 * S) * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  // 2. Hollow Crate Body (Upward-opening recessed cavity, zero AO inversion)
  const baseGeo = makeRecessedPanel(L.boxW, L.baseH, L.boxD, L.wallT, L.baseH * 0.84, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('box_base', baseGeo, matWood));
  baseMesh.position.set(0, L.skidH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // 3. Perimeter Frame Battens (stepped thickness so rails & stiles never Z-fight)
  const fbRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.012 * S, L.battenW, L.battenT, 0.008 * S, 2, L.smooth));
  const fbStileH = L.baseH - L.battenW * 2 + 0.006 * S;
  const fbStileGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.battenW, fbStileH, L.battenT - 0.006 * S, 0.007 * S, 2, L.smooth));

  for (const sz of [-1, 1]) {
    const zTag = sz > 0 ? 'f' : 'b';
    const zRail = sz * (L.boxD * 0.5 + L.battenT * 0.5 - 0.006 * S);
    const zStile = sz * (L.boxD * 0.5 + (L.battenT - 0.006 * S) * 0.5 - 0.005 * S);

    const topRail = makeMesh(`box_rail_top_${zTag}`, fbRailGeo, matFrame);
    topRail.position.set(0, L.skidH + L.baseH - L.battenW * 0.5, zRail);
    animGroup.add(topRail);

    const botRail = makeMesh(`box_rail_bot_${zTag}`, fbRailGeo, matFrame);
    botRail.position.set(0, L.skidH + L.battenW * 0.5, zRail);
    animGroup.add(botRail);

    for (const sx of [-1, 1]) {
      const stile = makeMesh(`box_stile_${zTag}_${sx > 0 ? 'l' : 'r'}`, fbStileGeo, matFrame);
      stile.position.set(sx * (L.boxW * 0.5 - L.battenW * 0.5 + 0.004 * S), L.skidH + L.baseH * 0.5, zStile);
      animGroup.add(stile);
    }
  }
  fbRailGeo.dispose();
  fbStileGeo.dispose();

  // Side (+/-X) Rails, Stiles & Diagonal Bracing Planks
  const sideRailLen = L.boxD - 0.016 * S;
  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.battenT, L.battenW, sideRailLen, 0.008 * S, 2, L.smooth));
  const sideStileGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.battenT - 0.006 * S, fbStileH, L.battenW, 0.007 * S, 2, L.smooth));
  const diagSpanZ = L.boxD - L.battenW * 2.1;
  const diagSpanY = L.baseH - L.battenW * 2.1;
  const diagLen = Math.hypot(diagSpanZ, diagSpanY) + 0.02 * S;
  const diagAng = Math.atan2(diagSpanY, diagSpanZ);
  const diagGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.battenT - 0.009 * S, 0.056 * S, diagLen, 0.006 * S, 2, L.smooth));

  for (const sx of [-1, 1]) {
    const xTag = sx > 0 ? 'l' : 'r';
    const xRail = sx * (L.boxW * 0.5 + L.battenT * 0.5 - 0.006 * S);
    const xStile = sx * (L.boxW * 0.5 + (L.battenT - 0.006 * S) * 0.5 - 0.005 * S);
    const xDiag = sx * (L.boxW * 0.5 + (L.battenT - 0.009 * S) * 0.5 - 0.004 * S);

    const sTop = makeMesh(`box_side_top_${xTag}`, sideRailGeo, matFrame);
    sTop.position.set(xRail, L.skidH + L.baseH - L.battenW * 0.5, 0);
    animGroup.add(sTop);

    const sBot = makeMesh(`box_side_bot_${xTag}`, sideRailGeo, matFrame);
    sBot.position.set(xRail, L.skidH + L.battenW * 0.5, 0);
    animGroup.add(sBot);

    for (const sz of [-1, 1]) {
      const sStile = makeMesh(`box_side_stile_${xTag}_${sz > 0 ? 'f' : 'b'}`, sideStileGeo, matFrame);
      sStile.position.set(xStile, L.skidH + L.baseH * 0.5, sz * (L.boxD * 0.5 - L.battenW * 0.5 - 0.008 * S));
      animGroup.add(sStile);
    }

    const diag = markNamedPart(makeMesh(`box_side_brace_${xTag}`, diagGeo, matFrame));
    diag.position.set(xDiag, L.skidH + L.baseH * 0.5, 0);
    diag.rotation.x = sx * diagAng;
    animGroup.add(diag);
  }
  sideRailGeo.dispose();
  sideStileGeo.dispose();
  diagGeo.dispose();

  // 4. Forged Steel Corner Brackets, Chunky 1.5x Brass Rivets & Side Carry Handles
  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.082 * S, 0.064 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.078 * S, 0.16 * S, 0.006 * S, 1, 2.6));
  const handleLoopGeo = makeTaperedTube(
    [
      [0, 0, -0.056 * S],
      [0.036 * S, -0.016 * S, -0.048 * S],
      [0.044 * S, -0.024 * S, 0],
      [0.036 * S, -0.016 * S, 0.048 * S],
      [0, 0, 0.056 * S]
    ],
    0.011 * S, 14, 8, { profile: 'round' }
  );

  for (const sx of [-1, 1]) {
    const xTag = sx > 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      for (const [tierTag, yPos] of [['top', L.skidH + L.baseH - 0.042 * S], ['bot', L.skidH + 0.042 * S]]) {
        const bracket = makeMesh(`box_bracket_${tierTag}_${xTag}_${zTag}`, cornerBracketGeo, matIron);
        bracket.position.set(sx * (L.boxW * 0.5 - 0.004 * S), yPos, sz * (L.boxD * 0.5 - 0.004 * S));
        animGroup.add(bracket);

        const rFront = makeMesh(`box_rivet_z_${tierTag}_${xTag}_${zTag}`, rivetGeo, matBrass);
        rFront.position.set(sx * (L.boxW * 0.5 - 0.010 * S), yPos, sz * (L.boxD * 0.5 + 0.028 * S));
        animGroup.add(rFront);

        const rSide = makeMesh(`box_rivet_x_${tierTag}_${xTag}_${zTag}`, rivetGeo, matBrass);
        rSide.position.set(sx * (L.boxW * 0.5 + 0.028 * S), yPos, sz * (L.boxD * 0.5 - 0.010 * S));
        animGroup.add(rSide);
      }
    }

    const hPlate = makeMesh(`box_handle_plate_${xTag}`, handlePlateGeo, matIron);
    hPlate.position.set(sx * (L.boxW * 0.5 + 0.008 * S), L.skidH + L.baseH * 0.5, 0);
    animGroup.add(hPlate);

    const hLoop = markNamedPart(makeMesh(`box_handle_${xTag}`, handleLoopGeo, matIron));
    hLoop.position.set(sx * (L.boxW * 0.5 + 0.014 * S), L.skidH + L.baseH * 0.5, 0);
    if (sx < 0) hLoop.rotation.y = Math.PI;
    animGroup.add(hLoop);
  }
  cornerBracketGeo.dispose();
  rivetGeo.dispose();
  handlePlateGeo.dispose();
  handleLoopGeo.dispose();

  // 5. Front Heavy Latch Plate, Padlock & Smart Transit RFID Beacon (Focal Affordance)
  const latchPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.068 * S, 0.048 * S], [0.068 * S, 0.048 * S], [0.056 * S, -0.058 * S], [0, -0.082 * S], [-0.056 * S, -0.058 * S]],
    0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 1 }
  ));
  const latchPlate = markNamedPart(makeMesh('box_latch_plate', latchPlateGeo, matIron));
  latchPlate.position.set(0, L.lidHingeY - 0.056 * S, L.boxD * 0.5 + L.battenT - 0.002 * S);
  animGroup.add(latchPlate);
  latchPlateGeo.dispose();

  const padlockBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.056 * S, 0.026 * S, 0.008 * S, 2, 2.6));
  const padlockBody = markNamedPart(makeMesh('box_padlock', padlockBodyGeo, matBrass));
  padlockBody.position.set(0, L.lidHingeY - 0.088 * S, L.boxD * 0.5 + L.battenT + 0.016 * S);
  animGroup.add(padlockBody);
  padlockBodyGeo.dispose();

  const beaconHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.028 * S, 0.016 * S, 0.005 * S, 1, 2.6));
  const beaconHousing = makeMesh('box_seal_housing', beaconHousingGeo, matIron);
  beaconHousing.position.set(0.115 * S, L.lidHingeY - 0.036 * S, L.boxD * 0.5 + L.battenT - 0.001 * S);
  animGroup.add(beaconHousing);
  beaconHousingGeo.dispose();

  const beaconLensGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.014 * S, 0.010 * S, 0.004 * S, 1, 2.4));
  const beaconLens = markNamedPart(makeMesh('box_seal_beacon', beaconLensGeo, matBeacon, false));
  beaconLens.position.set(0.115 * S, L.lidHingeY - 0.036 * S, L.boxD * 0.5 + L.battenT + 0.007 * S);
  animGroup.add(beaconLens);
  beaconLensGeo.dispose();

  // Rear Steel Hinge Barrels & Base Straps (Back-3/4 Polish)
  const hingeBarrelGeo = makeLatheProfile(
    [[0, -0.042 * S], [0.016 * S, -0.042 * S], [0.016 * S, 0.042 * S], [0, 0.042 * S]],
    12
  );
  const hingeBaseStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.135 * S, 0.014 * S, 0.005 * S, 1, 2.6));
  for (const [hIdx, hx] of [[1, -L.boxW * 0.28], [2, L.boxW * 0.28]]) {
    const barrel = makeMesh(`box_hinge_barrel_${hIdx}`, hingeBarrelGeo, matIron);
    barrel.rotation.z = Math.PI * 0.5;
    barrel.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.010 * S);
    animGroup.add(barrel);

    const bStrap = makeMesh(`box_hinge_base_strap_${hIdx}`, hingeBaseStrapGeo, matIron);
    bStrap.position.set(hx, L.lidHingeY - 0.072 * S, L.lidHingeZ - L.battenT + 0.004 * S);
    animGroup.add(bStrap);
  }
  hingeBarrelGeo.dispose();
  hingeBaseStrapGeo.dispose();

  // 6. Shipping Stencils & Customs Barcode Decals (unobstructed outer wall panels)
  const matFrontStencil = makeCanvasDecal('mat_box_front_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B2219';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#2B2219';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FRAGILE', w * 0.5, 56, w - 36);
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('OP3D-FREIGHT // 042', w * 0.5, 92, w - 36);
    for (const ax of [42, w - 42]) {
      ctx2d.beginPath();
      ctx2d.moveTo(ax, 28);
      ctx2d.lineTo(ax - 12, 48);
      ctx2d.lineTo(ax + 12, 48);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.fillRect(ax - 4, 48, 8, 22);
    }
  }, { width: 256, height: 128, roughness: 0.78, metalness: 0.02 });

  mountSurfaceDecal('box_front_stencil', baseMesh, matFrontStencil, [L.boxW * 0.54, L.baseH * 0.42], {
    face: '+z',
    offsetUV: [0, -0.028 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRearLabel = makeCanvasDecal('mat_box_rear_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2EAD9';
    ctx2d.fillRect(4, 4, w - 8, h - 8);
    ctx2d.strokeStyle = '#2A2520';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#22201E';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('MANIFEST', 16, 30, w - 32);
    for (let bx = 18; bx < w - 22; bx += 7) {
      const bw = (bx % 3 === 0) ? 4 : 2;
      ctx2d.fillRect(bx, 44, bw, 46);
    }
    ctx2d.font = 'bold 14px monospace';
    ctx2d.fillText('LOT-884A', 16, 108, w - 32);
  }, { width: 128, height: 128, roughness: 0.64, metalness: 0.0 });

  mountSurfaceDecal('box_rear_label', baseMesh, matRearLabel, [0.18 * S, 0.18 * S], {
    face: '-z',
    offsetUV: [0.12 * S, -0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Optional Interior Packing Cargo (strictly inside cavity & below lid rim)
  if (hasPackingCargo) {
    const excelsiorGeo = makeSmoothBlob(L.innerW * 0.34, {
      wSeg: 12, hSeg: 8, amp: 0.07, freq: 3.2,
      scaleX: 1.24, scaleY: 0.24, scaleZ: (L.innerD / L.innerW) * 1.18, seed: 11
    });
    const excelsior = markNamedPart(makeMesh('box_packing_bed', excelsiorGeo, matPacking));
    excelsior.position.set(0, L.cavityFloorY + 0.065 * S, 0);
    animGroup.add(excelsior);
    excelsiorGeo.dispose();

    const parcelW = Math.min(0.28 * S, L.innerW * 0.42);
    const parcelH = 0.17 * S;
    const parcelD = Math.min(0.26 * S, L.innerD * 0.48);
    const parcelGeo = bakeConvexEdgeHighlight(makeRoundedBox(parcelW, parcelH, parcelD, 0.016 * S, 2, 2.2));
    const parcel = markNamedPart(makeMesh('box_cargo_parcel', parcelGeo, matCargo));
    parcel.position.set(-L.innerW * 0.22, L.cavityFloorY + 0.082 * S + parcelH * 0.5, 0.02 * S);
    parcel.rotation.y = (rand() - 0.5) * 0.14;
    animGroup.add(parcel);
    parcelGeo.dispose();

    const rCanister = Math.min(0.082 * S, L.innerW * 0.14);
    const canH = 0.24 * S;
    const canisterGeo = makeLatheProfile([
      [0, 0],
      [rCanister * 0.92, 0],
      [rCanister, 0.016 * S],
      [rCanister, canH - 0.036 * S],
      [rCanister * 0.78, canH - 0.018 * S],
      [rCanister * 0.78, canH],
      [0, canH]
    ], 14);
    const canister = markNamedPart(makeMesh('box_cargo_canister', canisterGeo, matBrass));
    canister.position.set(L.innerW * 0.22, L.cavityFloorY + 0.075 * S, -0.05 * S);
    animGroup.add(canister);
    canisterGeo.dispose();

    const subCrateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.12 * S, 0.15 * S, 0.010 * S, 2, 2.4));
    const subCrate = makeMesh('box_cargo_subbox', subCrateGeo, matFrame);
    subCrate.position.set(L.innerW * 0.16, L.cavityFloorY + 0.078 * S + 0.06 * S, L.innerD * 0.22);
    subCrate.rotation.y = 0.18;
    animGroup.add(subCrate);
    subCrateGeo.dispose();
  }

  // 8. Hinged Lid Assembly (Zeroed Rest Pose on lid_pivot; preview angle sunk into lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.016 * S, L.lidH, L.boxD + 0.016 * S, 0.014 * S, 2, L.smooth));
  const lidMesh = markNamedPart(makeMesh('box_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.boxD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidCleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.022 * S, L.boxD + 0.004 * S, 0.007 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    const cleat = makeMesh(`box_lid_cleat_${sx > 0 ? 'l' : 'r'}`, lidCleatGeo, matFrame);
    cleat.position.set(sx * (L.boxW * 0.5 - 0.036 * S), L.lidH + 0.008 * S, L.boxD * 0.5);
    lidOffset.add(cleat);
  }
  lidCleatGeo.dispose();

  const lidStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.lidH + 0.018 * S, L.boxD + 0.032 * S, 0.006 * S, 1, 2.8));
  for (const [bIdx, bx] of [[1, -L.boxW * 0.28], [2, L.boxW * 0.28]]) {
    const strap = makeMesh(`box_lid_strap_${bIdx}`, lidStrapGeo, matIron);
    strap.position.set(bx, L.lidH * 0.5 + 0.004 * S, L.boxD * 0.5);
    lidOffset.add(strap);
  }
  lidStrapGeo.dispose();

  const lidHaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.088 * S, 0.018 * S, 0.006 * S, 1, 2.6));
  const lidHasp = markNamedPart(makeMesh('box_lid_hasp', lidHaspGeo, matBrass));
  lidHasp.position.set(0, -0.012 * S, L.boxD + L.battenT + 0.004 * S);
  lidOffset.add(lidHasp);
  lidHaspGeo.dispose();

  const matLidStencil = makeCanvasDecal('mat_box_lid_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B2219';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#2B2219';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TOP LOAD', w * 0.5, 56, w - 40);
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('GROSS 45 KG', w * 0.5, 92, w - 40);
  }, { width: 256, height: 128, roughness: 0.78, metalness: 0.02 });

  mountSurfaceDecal('box_lid_stencil', lidMesh, matLidStencil, [L.boxW * 0.42, L.boxD * 0.36], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 9. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.skidH + L.baseH * 0.52, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.018 * S, L.boxD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_shipping_box',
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