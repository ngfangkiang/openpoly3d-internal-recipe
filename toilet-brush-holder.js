// Asset: toilet_brush_holder | Pack: interior | OpenPoly3D V1.0 Recipe
// Stylized ceramic & brushed-metal bathroom toilet brush holder with hinged C-lid,
// lifting brush assembly, rear ventilation louvers, UV-C LED indicator, and optional side caddy.

export const meta = {
  id: 'toilet_brush_holder',
  name: 'Toilet Brush Holder',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.22,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'bathroom_fixture', 'openable_lid', 'removable_brush', 'customizable_colorway'],
  sceneTags: ['bathroom', 'toilet_brush', 'holder', 'interior', 'ceramic', 'sanitary', 'fixture'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside canister drip-cup cavity where the brush head rests',
    top_stack: 'Top surface of the hinged dust lid for small bathroom accessories',
    brush_grip: 'Ergonomic handle grip point for picking up the toilet brush',
    side_caddy_slot: 'Optional side utility caddy slot for sanitizer bottle or spare head'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'nordic_ceramic',
      options: ['nordic_ceramic', 'brushed_chrome', 'matte_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    canisterHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.18,
      max: 0.30,
      step: 0.02
    },
    hasSideCaddy: {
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Nordic Ceramic Set',
      values: { colorway: 'nordic_ceramic', accentColor: '', canisterHeight: 0.24, hasSideCaddy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Chrome Cylinder',
      values: { colorway: 'brushed_chrome', accentColor: '', canisterHeight: 0.18, hasSideCaddy: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Obsidian Caddy Open',
      values: { colorway: 'matte_obsidian', accentColor: '', canisterHeight: 0.30, hasSideCaddy: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night UV-C Sanitize Mode',
      values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', canisterHeight: 0.26, hasSideCaddy: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Solo Brushed Open Brush',
      values: { colorway: 'brushed_chrome', accentColor: '#FF9E2C', canisterHeight: 0.22, hasSideCaddy: false, openAmount: 0.6, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'bathroom_vanity_mirror',
    'ceramic_soap_dispenser',
    'heated_towel_rack',
    'bathroom_pedal_bin'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['nordic_ceramic', 'brushed_chrome', 'matte_obsidian'], 'nordic_ceramic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const canisterHeight = clamp(options.canisterHeight, 0.18, 0.30, 0.24);
  const hasSideCaddy = options.hasSideCaddy !== undefined ? Boolean(options.hasSideCaddy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, canisterHeight, hasSideCaddy, openAmount, nightMode, scale: scaleVal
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
    nordic_ceramic: {
      body: '#F2EFE9', trim: '#D4A24C', rubber: '#3A4049', wood: '#9C6B3F',
      bristle: '#E3DFD6', liner: '#525964', bottle: '#8FD3F4', led: '#00E5FF'
    },
    brushed_chrome: {
      body: '#C6D0DA', trim: '#B8C4D0', rubber: '#2E333B', wood: '#6E4726',
      bristle: '#DDE4EC', liner: '#3E4652', bottle: '#56A846', led: '#00E5FF'
    },
    matte_obsidian: {
      body: '#353B45', trim: '#D4A24C', rubber: '#22262D', wood: '#8B5A32',
      bristle: '#5C6470', liner: '#262B33', bottle: '#2F6FD6', led: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.nordic_ceramic;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const padH = 0.012 * S;
  const plinthH = 0.022 * S;
  const canisterBotY = padH + plinthH - 0.004 * S;
  const canisterH = canisterHeight * S;
  const canisterTopY = canisterBotY + canisterH;
  const rBase = 0.088 * S;
  const rBody = 0.082 * S;
  const rTop = 0.078 * S;
  const rInner = 0.064 * S;
  const rShaft = 0.009 * S;
  const rBristle = 0.046 * S;
  const rCaddy = 0.046 * S;
  const caddyX = rBase + rCaddy + 0.022 * S;
  const caddyH = canisterH * 0.46;
  const lidThick = 0.012 * S;
  const brushOriginY = canisterBotY + 0.024 * S;
  const liftStroke = canisterH * 0.72;
  const handleBotLocalY = (canisterTopY - brushOriginY) + 0.052 * S;
  const handleLen = 0.132 * S;
  const handleTopLocalY = handleBotLocalY + handleLen;
  const smoothK = roleProfile && roleProfile.smoothness ? roleProfile.smoothness : 2.4;

  const L = strictLayout({
    S, padH, plinthH, canisterBotY, canisterH, canisterTopY,
    rBase, rBody, rTop, rInner, rShaft, rBristle, rCaddy,
    caddyX, caddyH, lidThick, brushOriginY, liftStroke,
    handleBotLocalY, handleLen, handleTopLocalY, smoothK
  });

  const isMetalBody = colorway === 'brushed_chrome';
  const matBody = makeMat('mat_canister_body', 'primary_surface', {
    color: pal.body,
    roughness: isMetalBody ? 0.28 : 0.42,
    metalness: isMetalBody ? 0.54 : 0.06,
    hdrMetalness: isMetalBody ? 0.88 : 0.08
  });
  const matTrim = makeMat('mat_metal_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_base_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matWood = makeMat('mat_wood_grip', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matBristle = makeMat('mat_brush_bristle', 'cloth_accent', {
    color: pal.bristle, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matLiner = makeMat('mat_drip_liner', 'stone_mineral', {
    color: pal.liner, roughness: 0.68, metalness: 0.04
  });
  const matBottle = makeMat('mat_caddy_bottle', 'glass_clear', {
    color: pal.bottle, roughness: 0.14, metalness: 0.08
  });
  const matLed = makeMat('mat_uv_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.nordic_ceramic;
    const gHex = rHex(applied.accentColor, p.led);
    const metalB = applied.colorway === 'brushed_chrome';
    if (matByName.mat_canister_body) {
      matByName.mat_canister_body.color.set(p.body);
      setBasePbr(matByName.mat_canister_body, {
        roughness: metalB ? 0.28 : 0.42,
        metalness: metalB ? 0.54 : 0.06,
        hdrMetalness: metalB ? 0.88 : 0.08
      });
    }
    if (matByName.mat_metal_trim) matByName.mat_metal_trim.color.set(p.trim);
    if (matByName.mat_base_rubber) matByName.mat_base_rubber.color.set(p.rubber);
    if (matByName.mat_wood_grip) matByName.mat_wood_grip.color.set(p.wood);
    if (matByName.mat_brush_bristle) matByName.mat_brush_bristle.color.set(p.bristle);
    if (matByName.mat_drip_liner) matByName.mat_drip_liner.color.set(p.liner);
    if (matByName.mat_caddy_bottle) matByName.mat_caddy_bottle.color.set(p.bottle);
    if (matByName.mat_uv_led) {
      matByName.mat_uv_led.color.set(gHex);
      setDayEmissive(matByName.mat_uv_led, gHex, 0.16);
      setNightEmissive(matByName.mat_uv_led, gHex, 1.45);
    }
  });

  const segMain = lodSeg(20, 12);
  const segSub = lodSeg(14, 10);

  // 1. Weighted Floor Base & Anti-Slip Feet
  const padGeo = makeLatheProfile([
    [0, 0], [L.rBase * 0.96, 0], [L.rBase, L.padH * 0.45],
    [L.rBase * 0.98, L.padH], [0, L.padH]
  ], segMain);
  const padMesh = markNamedPart(makeMesh('holder_rubber_pad', padGeo, matRubber));
  animGroup.add(padMesh);
  padGeo.dispose();

  const plinthGeo = makeLatheProfile([
    [0, L.padH - 0.002 * S], [L.rBase * 1.02, L.padH - 0.002 * S],
    [L.rBase * 1.03, L.padH + L.plinthH * 0.55], [L.rBody * 1.02, L.padH + L.plinthH],
    [0, L.padH + L.plinthH]
  ], segMain);
  const plinthMesh = markNamedPart(makeMesh('holder_base_plinth', plinthGeo, matBody));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const baseRingMesh = makeMesh('holder_base_trim_ring', new THREE.TorusGeometry(L.rBody * 1.02, 0.0045 * S, 8, segMain), matTrim);
  baseRingMesh.rotation.x = Math.PI / 2;
  baseRingMesh.position.set(0, L.padH + L.plinthH, 0);
  animGroup.add(baseRingMesh);

  const footGeo = makeRoundedBox(0.024 * S, 0.010 * S, 0.024 * S, 0.004 * S, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + Math.PI / 4;
    const foot = makeMesh(`holder_foot_${i + 1}`, footGeo, matWood);
    foot.position.set(Math.cos(a) * L.rBase * 0.86, 0.005 * S, Math.sin(a) * L.rBase * 0.86);
    foot.rotation.y = -a;
    animGroup.add(foot);
  }
  footGeo.dispose();

  // 2. Hollow Double-Walled Canister Shell & Hygienic Drip Liner
  const shellGeo = makeLatheProfile([
    [0, L.canisterBotY],
    [L.rBody * 0.99, L.canisterBotY],
    [L.rBody * 1.04, L.canisterBotY + L.canisterH * 0.28],
    [L.rBody * 1.02, L.canisterBotY + L.canisterH * 0.68],
    [L.rTop, L.canisterTopY - 0.008 * S],
    [L.rTop - 0.005 * S, L.canisterTopY],
    [L.rInner + 0.004 * S, L.canisterTopY],
    [L.rInner, L.canisterTopY - 0.008 * S],
    [L.rInner, L.canisterBotY + 0.020 * S],
    [0, L.canisterBotY + 0.020 * S]
  ], segMain);
  const shellMesh = markNamedPart(makeMesh('holder_canister_shell', shellGeo, matBody));
  shellMesh.userData.aoOccluder = false;
  animGroup.add(shellMesh);
  shellGeo.dispose();

  const dripCupGeo = makeLatheProfile([
    [0, L.canisterBotY + 0.021 * S],
    [L.rInner - 0.004 * S, L.canisterBotY + 0.021 * S],
    [L.rInner - 0.004 * S, L.canisterBotY + 0.072 * S],
    [L.rInner - 0.009 * S, L.canisterBotY + 0.072 * S],
    [L.rInner - 0.009 * S, L.canisterBotY + 0.026 * S],
    [0, L.canisterBotY + 0.026 * S]
  ], segSub);
  const dripCupMesh = markNamedPart(makeMesh('holder_inner_drip_cup', dripCupGeo, matLiner));
  dripCupMesh.userData.aoOccluder = false;
  animGroup.add(dripCupMesh);
  dripCupGeo.dispose();

  const rimCollarMesh = makeMesh('holder_rim_collar', new THREE.TorusGeometry((L.rTop + L.rInner) * 0.5, (L.rTop - L.rInner) * 0.52, 8, segMain), matTrim);
  rimCollarMesh.rotation.x = Math.PI / 2;
  rimCollarMesh.position.set(0, L.canisterTopY, 0);
  animGroup.add(rimCollarMesh);

  // 3. Front Emblem Plate, Decal & UV-C Sanitize LED
  const emblemY = L.canisterBotY + L.canisterH * 0.58;
  const emblemZ = L.rBody * 1.02;
  const emblemPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.032 * S, 0.012 * S, 0.004 * S, 2, L.smoothK));
  const emblemPlate = markNamedPart(makeMesh('holder_front_emblem_plate', emblemPlateGeo, matTrim));
  emblemPlate.position.set(0, emblemY, emblemZ);
  animGroup.add(emblemPlate);
  emblemPlateGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2EFE9';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PURE UV', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('holder_front_emblem_decal', emblemPlate, matBadgeDecal, [0.056 * S, 0.024 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const ledY = emblemY + 0.032 * S;
  const uvBezel = makeMesh('holder_uv_bezel', bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.6)), matRubber);
  uvBezel.position.set(0, ledY, L.rBody * 1.015);
  const uvPill = markNamedPart(makeMesh('holder_uv_led_pill', makeRoundedBox(0.022 * S, 0.006 * S, 0.008 * S, 0.0025 * S, 1, 2.4), matLed, false));
  uvPill.position.set(0, ledY, L.rBody * 1.015 + 0.005 * S);
  animGroup.add(uvBezel, uvPill);

  // 4. Rear (-Z) Ventilation Louvers & Hinge Mounting Block (Back-3/4 Polish)
  const ventY = L.canisterBotY + L.canisterH * 0.44;
  const ventPanel = markNamedPart(makeMesh(
    'holder_rear_vent_plate',
    makeRecessedPanel(0.064 * S, 0.072 * S, 0.016 * S, 0.008 * S, 0.008 * S, 0.003 * S, { upAxis: '-z' }),
    matRubber
  ));
  ventPanel.position.set(0, ventY, -L.rBody * 1.005);
  animGroup.add(ventPanel);

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.5));
  for (let i = 0; i < 3; i++) {
    const slat = makeMesh(`holder_rear_louver_${i + 1}`, louverGeo, matTrim);
    slat.position.set(0, ventY + (i - 1) * 0.018 * S, -L.rBody * 1.005 - 0.005 * S);
    slat.rotation.x = 0.28;
    animGroup.add(slat);
  }
  louverGeo.dispose();

  const hingeBlock = markNamedPart(makeMesh(
    'holder_rear_hinge_block',
    bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, 0.026 * S, 0.022 * S, 0.005 * S, 2, L.smoothK)),
    matTrim
  ));
  hingeBlock.position.set(0, L.canisterTopY - 0.006 * S, -L.rTop);
  animGroup.add(hingeBlock);

  // 5. Articulated C-Notched Dust Lid (Zeroed Rest Pose -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.canisterTopY + 0.007 * S, -L.rTop], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-92, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const knuckleMesh = makeMesh('lid_hinge_knuckle', new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.046 * S, 10), matTrim);
  knuckleMesh.rotation.z = Math.PI / 2;
  lidOffset.add(knuckleMesh);

  const rLid = L.rTop + 0.002 * S;
  const rSlot = L.rShaft + 0.011 * S;
  const dA = Math.asin(rSlot / rLid);
  const cy = L.rTop;
  const hFront = Math.sqrt(Math.max(0.0001, rLid * rLid - rSlot * rSlot));
  const lidPts = [];
  const outerSteps = 18;
  const aStart = Math.PI * 0.5 + dA;
  const aEnd = Math.PI * 2.5 - dA;
  for (let i = 0; i <= outerSteps; i++) {
    const a = aStart + (aEnd - aStart) * (i / outerSteps);
    lidPts.push([Math.cos(a) * rLid, cy + Math.sin(a) * rLid]);
  }
  const innerSteps = 8;
  for (let i = 0; i <= innerSteps; i++) {
    const a = -Math.PI * (i / innerSteps);
    lidPts.push([Math.cos(a) * rSlot, cy + Math.sin(a) * rSlot]);
  }

  const lidCoverGeo = makeBeveledExtrude(lidPts, L.lidThick, 0.003 * S, {
    axis: 'z',
    bevelSegments: 2,
    smoothBevel: true
  });
  const lidCoverMesh = markNamedPart(makeMesh('lid_cover_plate', lidCoverGeo, matBody));
  lidCoverMesh.rotation.x = Math.PI / 2;
  lidCoverMesh.position.set(0, L.lidThick * 0.5, 0);
  lidOffset.add(lidCoverMesh);
  lidCoverGeo.dispose();

  const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.009 * S, 0.018 * S, 0.003 * S, 1, 2.5));
  for (const sgn of [-1, 1]) {
    const tab = makeMesh(`lid_front_tab_${sgn > 0 ? 'l' : 'r'}`, tabGeo, matTrim);
    tab.position.set(sgn * (rSlot + 0.016 * S), L.lidThick * 0.55, cy + hFront * 0.94);
    lidOffset.add(tab);
  }
  tabGeo.dispose();

  const sealMesh = makeMesh('lid_inner_seal', new THREE.TorusGeometry(rLid * 0.84, 0.0035 * S, 6, segSub, Math.PI * 1.4), matRubber);
  sealMesh.rotation.x = Math.PI / 2;
  sealMesh.rotation.z = Math.PI * 0.8;
  sealMesh.position.set(0, 0.001 * S, cy);
  lidOffset.add(sealMesh);

  // 6. Articulated Removable Toilet Brush (prismatic_slide on +Y -> brush_lift_offset)
  const brushLiftPivot = markNamedPart(mountPivotAtLocal('brush_lift_pivot', animGroup, [0, L.brushOriginY, 0], {
    role: 'brush_lift',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.liftStroke] },
    defaultOpenRatio: openAmount
  }));
  const brushOffset = makeOffsetGroup(brushLiftPivot, 'brush_lift_offset', { pos: [0, openAmount * L.liftStroke, 0] });

  const coreGeo = makeLatheProfile([
    [0, 0.006 * S], [0.018 * S, 0.012 * S], [0.022 * S, 0.048 * S],
    [0.016 * S, 0.088 * S], [L.rShaft * 1.15, 0.098 * S], [0, 0.098 * S]
  ], segSub);
  const coreMesh = markNamedPart(makeMesh('brush_head_core', coreGeo, matRubber));
  brushOffset.add(coreMesh);
  coreGeo.dispose();

  const tierSpecs = [
    { y: 0.018 * S, r: L.rBristle * 0.94, h: 0.022 * S },
    { y: 0.042 * S, r: L.rBristle, h: 0.024 * S },
    { y: 0.068 * S, r: L.rBristle * 0.88, h: 0.022 * S }
  ];
  for (let i = 0; i < tierSpecs.length; i++) {
    const ts = tierSpecs[i];
    const tGeo = makeLatheProfile([
      [0, ts.y], [ts.r * 0.86, ts.y], [ts.r, ts.y + ts.h * 0.45],
      [ts.r * 0.92, ts.y + ts.h], [0, ts.y + ts.h]
    ], segSub);
    const tierMesh = makeMesh(`brush_bristle_tier_${i + 1}`, tGeo, matBristle);
    brushOffset.add(tierMesh);
    tGeo.dispose();
  }

  const capBristleGeo = makeLatheProfile([
    [0, 0.003 * S], [L.rBristle * 0.56, 0.006 * S],
    [L.rBristle * 0.72, 0.018 * S], [0, 0.018 * S]
  ], segSub);
  const capBristle = makeMesh('brush_bristle_cap', capBristleGeo, matBristle);
  brushOffset.add(capBristle);
  capBristleGeo.dispose();

  const shaftGeo = makeLatheProfile([
    [0, 0.090 * S], [L.rShaft, 0.090 * S],
    [L.rShaft, L.handleBotLocalY + 0.006 * S], [0, L.handleBotLocalY + 0.006 * S]
  ], segSub);
  const shaftMesh = markNamedPart(makeMesh('brush_shaft_stem', shaftGeo, matTrim));
  brushOffset.add(shaftMesh);
  shaftGeo.dispose();

  const splashY = (L.canisterTopY + L.lidThick + 0.011 * S) - L.brushOriginY;
  const splashGeo = makeLatheProfile([
    [0, splashY], [0.044 * S, splashY], [0.040 * S, splashY + 0.009 * S],
    [L.rShaft * 1.65, splashY + 0.022 * S], [L.rShaft * 1.25, splashY + 0.028 * S],
    [0, splashY + 0.028 * S]
  ], segSub);
  const splashMesh = markNamedPart(makeMesh('brush_splash_disc', splashGeo, matTrim));
  brushOffset.add(splashMesh);
  splashGeo.dispose();

  const ferruleGeo = makeLatheProfile([
    [0, L.handleBotLocalY - 0.008 * S], [L.rShaft * 1.25, L.handleBotLocalY - 0.008 * S],
    [0.017 * S, L.handleBotLocalY + 0.014 * S], [0, L.handleBotLocalY + 0.014 * S]
  ], segSub);
  const ferruleMesh = makeMesh('brush_grip_ferrule', ferruleGeo, matTrim);
  brushOffset.add(ferruleMesh);
  ferruleGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, L.handleBotLocalY + 0.010 * S],
    [0.016 * S, L.handleBotLocalY + 0.010 * S],
    [0.021 * S, L.handleBotLocalY + L.handleLen * 0.42],
    [0.020 * S, L.handleBotLocalY + L.handleLen * 0.78],
    [0.016 * S, L.handleTopLocalY],
    [0, L.handleTopLocalY]
  ], segMain);
  const gripMesh = markNamedPart(makeMesh('brush_handle_grip', gripGeo, matWood));
  brushOffset.add(gripMesh);
  gripGeo.dispose();

  const pommelGeo = makeLatheProfile([
    [0, L.handleTopLocalY - 0.002 * S], [0.0165 * S, L.handleTopLocalY - 0.002 * S],
    [0.0155 * S, L.handleTopLocalY + 0.010 * S], [0.009 * S, L.handleTopLocalY + 0.017 * S],
    [0, L.handleTopLocalY + 0.019 * S]
  ], segSub);
  const pommelMesh = markNamedPart(makeMesh('brush_handle_pommel', pommelGeo, matTrim));
  brushOffset.add(pommelMesh);
  pommelGeo.dispose();

  const hangLoop = makeMesh('brush_hang_loop', new THREE.TorusGeometry(0.014 * S, 0.0036 * S, 8, 16), matTrim);
  hangLoop.position.set(0, L.handleTopLocalY + 0.028 * S, 0);
  brushOffset.add(hangLoop);

  // 7. Optional Side Utility Caddy & Disinfectant Pump Bottle
  if (hasSideCaddy) {
    const caddyPadGeo = makeLatheProfile([
      [0, 0], [L.rCaddy * 0.96, 0], [L.rCaddy, L.padH * 0.5],
      [L.rCaddy * 0.98, L.padH], [0, L.padH]
    ], segSub);
    const caddyPad = makeMesh('caddy_rubber_pad', caddyPadGeo, matRubber);
    caddyPad.position.set(L.caddyX, 0, 0);
    animGroup.add(caddyPad);
    caddyPadGeo.dispose();

    const bridgeSpan = L.caddyX - L.rBody * 0.62;
    const bridgeBar = makeMesh(
      'caddy_bridge_bar',
      bakeConvexEdgeHighlight(makeRoundedBox(bridgeSpan, L.plinthH * 0.92, 0.044 * S, 0.006 * S, 2, L.smoothK)),
      matBody
    );
    bridgeBar.position.set(L.caddyX * 0.52, L.padH + L.plinthH * 0.48, 0);
    animGroup.add(bridgeBar);

    const rCaddyIn = L.rCaddy - 0.009 * S;
    const caddyBotY = L.padH - 0.002 * S;
    const caddyTopY = caddyBotY + L.caddyH;
    const caddyShellGeo = makeLatheProfile([
      [0, caddyBotY],
      [L.rCaddy * 1.02, caddyBotY],
      [L.rCaddy * 1.03, caddyBotY + L.caddyH * 0.45],
      [L.rCaddy, caddyTopY - 0.005 * S],
      [rCaddyIn + 0.003 * S, caddyTopY],
      [rCaddyIn, caddyTopY - 0.005 * S],
      [rCaddyIn, caddyBotY + 0.014 * S],
      [0, caddyBotY + 0.014 * S]
    ], segSub);
    const caddyShell = markNamedPart(makeMesh('caddy_cup_shell', caddyShellGeo, matBody));
    caddyShell.position.set(L.caddyX, 0, 0);
    caddyShell.userData.aoOccluder = false;
    animGroup.add(caddyShell);
    caddyShellGeo.dispose();

    const caddyRim = makeMesh('caddy_rim_ring', new THREE.TorusGeometry((L.rCaddy + rCaddyIn) * 0.5, 0.0042 * S, 8, segSub), matTrim);
    caddyRim.rotation.x = Math.PI / 2;
    caddyRim.position.set(L.caddyX, caddyTopY, 0);
    animGroup.add(caddyRim);

    const bottleBaseY = caddyBotY + 0.015 * S;
    const rBottle = rCaddyIn * 0.72;
    const bottleH = L.caddyH * 1.24;
    const bottleGeo = makeLatheProfile([
      [0, bottleBaseY], [rBottle * 0.92, bottleBaseY], [rBottle, bottleBaseY + 0.014 * S],
      [rBottle, bottleBaseY + bottleH * 0.78], [rBottle * 0.56, bottleBaseY + bottleH],
      [0, bottleBaseY + bottleH]
    ], segSub);
    const bottleMesh = markNamedPart(makeMesh('caddy_bottle_body', bottleGeo, matBottle));
    bottleMesh.position.set(L.caddyX, 0, 0);
    animGroup.add(bottleMesh);
    bottleGeo.dispose();

    const bottleNeckY = bottleBaseY + bottleH;
    const pumpCollarGeo = makeLatheProfile([
      [0, bottleNeckY - 0.002 * S], [rBottle * 0.58, bottleNeckY - 0.002 * S],
      [rBottle * 0.56, bottleNeckY + 0.014 * S], [rBottle * 0.28, bottleNeckY + 0.016 * S],
      [rBottle * 0.28, bottleNeckY + 0.030 * S], [0, bottleNeckY + 0.030 * S]
    ], segSub);
    const pumpCollar = makeMesh('caddy_bottle_collar', pumpCollarGeo, matTrim);
    pumpCollar.position.set(L.caddyX, 0, 0);
    animGroup.add(pumpCollar);
    pumpCollarGeo.dispose();

    const nozzleMesh = makeMesh(
      'caddy_bottle_nozzle',
      bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.010 * S, 0.034 * S, 0.003 * S, 1, 2.5)),
      matTrim
    );
    nozzleMesh.position.set(L.caddyX, bottleNeckY + 0.032 * S, 0.011 * S);
    animGroup.add(nozzleMesh);

    addSocket('side_caddy_slot', animGroup, [L.caddyX, caddyBotY + 0.016 * S, 0], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  }

  // 8. Standard Hardware Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.brushOriginY + 0.035 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick, L.rTop], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('brush_grip', brushOffset, [0, L.handleBotLocalY + L.handleLen * 0.55, 0], [0, 0, 0], {
    provides: 'tool',
    accepts: ['tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_holder_body',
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