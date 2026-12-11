// Asset: dual_recycling_bin | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Dual-compartment public recycling & organics sorting station with twin hinged lids,
// lower spare-bag slide drawer, recessed foot pedals, and optional overhead signage backboard.

export const meta = {
  id: 'dual_recycling_bin',
  name: 'Dual Recycling Bin',
  pack: 'school_campus',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.70,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'waste_sorting', 'customizable_colorway'],
  sceneTags: ['campus', 'recycling', 'bin', 'waste', 'eco', 'public', 'fixture', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Left recycling compartment cavity for bottle or paper drop-ins',
    slot_1: 'Right organics compartment cavity for compostable items',
    top_stack: 'Top surface of the left hinged lid for small props or trays'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'civic_blue_green',
      options: ['civic_blue_green', 'nordic_stainless', 'eco_timber_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    binWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.78,
      max: 1.16,
      step: 0.06
    },
    hasSignBackboard: {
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
      step: 0.2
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Campus Civic Station',
      values: { colorway: 'civic_blue_green', accentColor: '', binWidth: 0.96, hasSignBackboard: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Under-Counter Bin',
      values: { colorway: 'nordic_stainless', accentColor: '', binWidth: 0.78, hasSignBackboard: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Timber Eco Station',
      values: { colorway: 'eco_timber_slate', accentColor: '', binWidth: 1.16, hasSignBackboard: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Illuminated Station',
      values: { colorway: 'civic_blue_green', accentColor: '#00E5FF', binWidth: 1.02, hasSignBackboard: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Low-Profile Timber Bin',
      values: { colorway: 'eco_timber_slate', accentColor: '#3FB950', binWidth: 0.90, hasSignBackboard: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'campus_park_bench',
    'campus_wayfinding_kiosk',
    'drinking_water_fountain',
    'solar_campus_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['civic_blue_green', 'nordic_stainless', 'eco_timber_slate'], 'civic_blue_green');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binWidth = clamp(options.binWidth, 0.78, 1.16, 0.96);
  const hasSignBackboard = options.hasSignBackboard !== undefined ? Boolean(options.hasSignBackboard) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, binWidth, hasSignBackboard, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });
  const smoothVal = clamp(roleProfile.smoothness, 2.25, 2.60, 2.45);
  const bevelSeg = clamp(roleProfile.bevelSegments, 2, 3, 2);

  const PALETTES = {
    civic_blue_green: { body: '#DCE3EC', side: '#525B68', metal: '#B8C4D0', rubber: '#2C313A', recycle: '#2F6FD6', organic: '#3B8C5A', liner: '#363C46', glow: '#00E5FF' },
    nordic_stainless: { body: '#C6CFD9', side: '#7A8492', metal: '#D4DDE6', rubber: '#2A2E35', recycle: '#3478E0', organic: '#469B66', liner: '#323842', glow: '#FFF2A6' },
    eco_timber_slate: { body: '#464E5A', side: '#9C6B3F', metal: '#B5C0CC', rubber: '#282C33', recycle: '#2B7DE9', organic: '#3E9E5C', liner: '#2E343D', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.civic_blue_green;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalW = binWidth * S;
  const bodyH = 0.78 * S;
  const bodyD = 0.48 * S;
  const footH = 0.036 * S;
  const plinthH = 0.098 * S;
  const chamberBottomY = footH + plinthH;
  const chamberH = bodyH - plinthH;
  const topDeckY = footH + bodyH;
  const dividerW = 0.044 * S;
  const sideWallPad = 0.030 * S;
  const compW = (totalW - dividerW - sideWallPad * 2) * 0.5;
  const compOffsetX = dividerW * 0.5 + compW * 0.5;
  const lidH = 0.056 * S;
  const lidW = compW + 0.012 * S;
  const lidD = bodyD + 0.008 * S;
  const lidHingeY = topDeckY;
  const lidHingeZ = -bodyD * 0.5 + 0.006 * S;
  const drawerW = totalW * 0.36;
  const drawerH = plinthH * 0.64;
  const drawerD = bodyD * 0.66;
  const drawerStroke = 0.22 * S;
  const postZ = -bodyD * 0.5 - 0.070 * S;
  const signBoardH = 0.25 * S;
  const signBoardY = topDeckY + 0.29 * S;

  const L = strictLayout({
    S, totalW, bodyH, bodyD, footH, plinthH, chamberBottomY, chamberH, topDeckY,
    dividerW, sideWallPad, compW, compOffsetX, lidH, lidW, lidD, lidHingeY, lidHingeZ,
    drawerW, drawerH, drawerD, drawerStroke, postZ, signBoardH, signBoardY,
    hasSignBackboard: hasSignBackboard ? 1 : 0
  });

  const matBody = makeMat('mat_bin_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.16, hdrMetalness: 0.42, microKind: 'panel_lines'
  });
  const matSide = makeMat('mat_bin_side', 'wood_natural', {
    color: pal.side, roughness: 0.72, metalness: 0.04
  });
  const matMetal = makeMat('mat_bin_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_bin_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matRecycle = makeMat('mat_bin_recycle', 'cloth_accent', {
    color: pal.recycle, roughness: 0.42, metalness: 0.06
  });
  const matOrganic = makeMat('mat_bin_organic', 'secondary_trim', {
    color: pal.organic, roughness: 0.42, metalness: 0.06
  });
  const matLiner = makeMat('mat_bin_liner', 'stone_mineral', {
    color: pal.liner, roughness: 0.84, metalness: 0.04
  });
  const matBottle = makeMat('mat_bin_bottle', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.78, depthWrite: false
  });
  const matGlow = makeMat('mat_bin_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.civic_blue_green;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bin_body) matByName.mat_bin_body.color.set(p.body);
    if (matByName.mat_bin_side) matByName.mat_bin_side.color.set(p.side);
    if (matByName.mat_bin_metal) matByName.mat_bin_metal.color.set(p.metal);
    if (matByName.mat_bin_rubber) matByName.mat_bin_rubber.color.set(p.rubber);
    if (matByName.mat_bin_recycle) matByName.mat_bin_recycle.color.set(p.recycle);
    if (matByName.mat_bin_organic) matByName.mat_bin_organic.color.set(p.organic);
    if (matByName.mat_bin_liner) matByName.mat_bin_liner.color.set(p.liner);
    if (matByName.mat_bin_glow) {
      matByName.mat_bin_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bin_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_bin_glow, gHex, 1.40);
    }
  });

  // 1. Plinth base with recessed front bay + 4 rubberized leveling feet
  const plinthGeo = makeRecessedPanel(L.totalW, L.plinthH, L.bodyD, 0.036 * S, L.bodyD * 0.70, 0.010 * S, { upAxis: '+z' });
  const plinthMesh = markNamedPart(makeMesh('bin_plinth_base', plinthGeo, matRubber));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.034 * S, 0],
    [0.036 * S, 0.016 * S],
    [0.024 * S, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`bin_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.totalW * 0.5 - 0.068 * S), 0, sz * (L.bodyD * 0.5 - 0.068 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Lower spare-bag pull-out slide drawer (prismatic_slide) + flanking foot pedals
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_bag_pivot', animGroup, [0, L.footH + L.plinthH * 0.48, L.bodyD * 0.5 - 0.014 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_bag_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.014 * S, L.drawerH * 0.72, 0.005 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('bin_bag_drawer_box', drawerBoxGeo, matLiner));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.012 * S, L.drawerH + 0.008 * S, 0.018 * S, 0.006 * S, bevelSeg, smoothVal));
  const drawerFace = makeMesh('bin_bag_drawer_face', drawerFaceGeo, matBody);
  drawerFace.position.set(0, 0, 0.006 * S);
  const drawerPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW * 0.42, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.5));
  const drawerPull = makeMesh('bin_bag_drawer_pull', drawerPullGeo, matMetal);
  drawerPull.position.set(0, 0, 0.020 * S);
  drawerOff.add(drawerBox, drawerFace, drawerPull);
  drawerBoxGeo.dispose(); drawerFaceGeo.dispose(); drawerPullGeo.dispose();

  const pedalArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.022 * S, 0.072 * S, 0.006 * S, 1, 2.4));
  const pedalPadGeo = makeRoundedBox(0.082 * S, 0.008 * S, 0.044 * S, 0.003 * S, 1, 2.5);
  for (const sgn of [1, -1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * (L.totalW * 0.34);
    const pedal = markNamedPart(makeMesh(`bin_pedal_${tag}`, pedalArmGeo, matMetal));
    pedal.position.set(px, L.footH + 0.030 * S, L.bodyD * 0.5 + 0.018 * S);
    const pad = makeMesh(`bin_pedal_pad_${tag}`, pedalPadGeo, matRubber);
    pad.position.set(px, L.footH + 0.044 * S, L.bodyD * 0.5 + 0.026 * S);
    animGroup.add(pedal, pad);
  }
  pedalArmGeo.dispose(); pedalPadGeo.dispose();

  // 3. Dual hollow bin chambers (+Y open cavities) + center divider + side cladding
  const chamberGeo = makeRecessedPanel(L.compW, L.chamberH, L.bodyD - 0.018 * S, 0.026 * S, L.chamberH * 0.84, 0.010 * S, { upAxis: '+y' });
  const linerCollarGeo = makeRecessedPanel(L.compW - 0.036 * S, 0.042 * S, L.bodyD - 0.056 * S, 0.014 * S, 0.038 * S, 0.005 * S, { upAxis: '+y' });
  const frontPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.compW * 0.80, L.chamberH * 0.64, 0.016 * S, 0.006 * S, bevelSeg, smoothVal));

  const chamberMeshes = {};
  const frontPlates = {};
  for (const sgn of [1, -1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cx = sgn * L.compOffsetX;
    const chamber = markNamedPart(makeMesh(`bin_chamber_${tag}`, chamberGeo, matBody));
    chamber.position.set(cx, L.chamberBottomY + L.chamberH * 0.5, 0);
    animGroup.add(chamber);
    chamberMeshes[tag] = chamber;

    const collar = makeMesh(`bin_liner_collar_${tag}`, linerCollarGeo, matLiner);
    collar.position.set(cx, L.topDeckY - 0.024 * S, 0);
    animGroup.add(collar);

    const accentMat = sgn > 0 ? matRecycle : matOrganic;
    const plate = markNamedPart(makeMesh(`bin_front_plate_${tag}`, frontPlateGeo, accentMat));
    plate.position.set(cx, L.chamberBottomY + L.chamberH * 0.54, (L.bodyD - 0.018 * S) * 0.5 + 0.006 * S);
    animGroup.add(plate);
    frontPlates[tag] = plate;
  }
  chamberGeo.dispose(); linerCollarGeo.dispose(); frontPlateGeo.dispose();

  const dividerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.dividerW + 0.008 * S, L.chamberH + 0.008 * S, L.bodyD + 0.006 * S, 0.010 * S, bevelSeg, smoothVal));
  const dividerMesh = markNamedPart(makeMesh('bin_center_divider', dividerGeo, matMetal));
  dividerMesh.position.set(0, L.chamberBottomY + L.chamberH * 0.5, 0);
  animGroup.add(dividerMesh);
  dividerGeo.dispose();

  const statusLedGeo = makeRoundedBox(0.022 * S, 0.055 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const statusLed = makeMesh('bin_status_led', statusLedGeo, matGlow, false);
  statusLed.position.set(0, L.topDeckY - 0.075 * S, L.bodyD * 0.5 + 0.006 * S);
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  const sidePanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sideWallPad + 0.012 * S, L.chamberH + 0.010 * S, L.bodyD + 0.008 * S, 0.012 * S, bevelSeg, smoothVal));
  const sideGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.026 * S, 0.14 * S, 0.006 * S, 1, 2.4));
  for (const sgn of [1, -1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sidePanel = markNamedPart(makeMesh(`bin_side_panel_${tag}`, sidePanelGeo, matSide));
    sidePanel.position.set(sgn * (L.totalW * 0.5 - L.sideWallPad * 0.5), L.chamberBottomY + L.chamberH * 0.5, 0);
    const grip = makeMesh(`bin_side_grip_${tag}`, sideGripGeo, matMetal);
    grip.position.set(sgn * (L.totalW * 0.5 + 0.010 * S), L.topDeckY - 0.12 * S, 0);
    animGroup.add(sidePanel, grip);
  }
  sidePanelGeo.dispose(); sideGripGeo.dispose();

  // 4. Rear service detailing (-Z face: recessed service panel, louvers, bumper rail)
  const rearPanelGeo = makeRecessedPanel(L.totalW * 0.80, L.chamberH * 0.68, 0.024 * S, 0.028 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('bin_rear_service_panel', rearPanelGeo, matSide));
  rearPanel.position.set(0, L.chamberBottomY + L.chamberH * 0.50, -L.bodyD * 0.5 - 0.004 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const louverGeo = makeRoundedBox(L.totalW * 0.62, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const louver = makeMesh(`bin_rear_louver_${i + 1}`, louverGeo, matMetal);
    louver.position.set(0, L.chamberBottomY + L.chamberH * (0.30 + i * 0.11), -L.bodyD * 0.5 - 0.010 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const rearRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.totalW * 0.88, 0.026 * S, 0.024 * S, 0.006 * S, 1, 2.5));
  const rearRail = makeMesh('bin_rear_bumper_rail', rearRailGeo, matRubber);
  rearRail.position.set(0, L.chamberBottomY + 0.045 * S, -L.bodyD * 0.5 - 0.014 * S);
  animGroup.add(rearRail);
  rearRailGeo.dispose();

  // 5. Interior sorted items (cleanly below rim so closed lids never clip)
  const bottleGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.038 * S, 0.12 * S],
    [0.016 * S, 0.17 * S],
    [0.014 * S, 0.21 * S],
    [0, 0.21 * S]
  ], 10);
  const bottle1 = makeMesh('bin_inner_bottle_1', bottleGeo, matBottle, false);
  bottle1.position.set(L.compOffsetX - 0.05 * S, L.chamberBottomY + 0.14 * S, 0.03 * S);
  bottle1.rotation.set(0.18, 0.3, -0.22);
  const bottle2 = makeMesh('bin_inner_bottle_2', bottleGeo, matBottle, false);
  bottle2.position.set(L.compOffsetX + 0.06 * S, L.chamberBottomY + 0.16 * S, -0.04 * S);
  bottle2.rotation.set(-0.15, 0.8, 0.24);
  animGroup.add(bottle1, bottle2);
  bottleGeo.dispose();

  const organicBlobGeo = makeSmoothBlob(0.078 * S, {
    wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.8, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05, seed: 11
  });
  const organicPack = makeMesh('bin_inner_compost_bag', organicBlobGeo, matLiner);
  organicPack.position.set(-L.compOffsetX, L.chamberBottomY + 0.20 * S, 0);
  animGroup.add(organicPack);
  organicBlobGeo.dispose();

  // 6. Front sorting decals (crisp 256x256 icon + label with explicit maxWidth)
  const matRecycleDecal = makeCanvasDecal('mat_bin_decal_recycle', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D52B0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#E8F4FF';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.42, w * 0.20, 0.3, Math.PI * 1.85);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.70, h * 0.36);
    ctx2d.lineTo(w * 0.78, h * 0.50);
    ctx2d.lineTo(w * 0.62, h * 0.48);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RECYCLE', w * 0.5, h * 0.80, w - 44);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.05 });

  const matOrganicDecal = makeCanvasDecal('mat_bin_decal_organic', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#286E42';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#D7F9E0';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.42, w * 0.16, h * 0.22, 0.45, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#286E42';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.42, h * 0.54);
    ctx2d.lineTo(w * 0.58, h * 0.30);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 32px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ORGANICS', w * 0.5, h * 0.80, w - 44);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.05 });

  mountSurfaceDecal('bin_decal_recycle', frontPlates.l, matRecycleDecal, [L.compW * 0.68, L.chamberH * 0.52], {
    face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
  });
  mountSurfaceDecal('bin_decal_organic', frontPlates.r, matOrganicDecal, [L.compW * 0.68, L.chamberH * 0.52], {
    face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
  });

  // 7. Twin hinged top lids (Zeroed Rest Pose + preview angle sunk into makeOffsetGroup)
  const lidShellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidH, L.lidD, 0.014 * S, bevelSeg, smoothVal));
  const lidHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW * 0.36, 0.016 * S, 0.026 * S, 0.005 * S, 1, 2.5));
  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.044 * S, 8);
  hingeKnuckleGeo.rotateZ(Math.PI * 0.5);

  const openAngleRad = openAmount * 1.12;
  let lidOffsetL = null;

  for (const sgn of [1, -1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const lidPivot = markNamedPart(mountPivotAtLocal(`lid_${tag}_pivot`, animGroup, [sgn * L.compOffsetX, L.lidHingeY, L.lidHingeZ], {
      role: 'lid_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-72, 0] },
      defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, `lid_${tag}_open_offset`, { rot: [-openAngleRad, 0, 0] });
    if (sgn > 0) lidOffsetL = lidOff;

    const lidMat = sgn > 0 ? matRecycle : matOrganic;
    const lidShell = markNamedPart(makeMesh(`bin_lid_shell_${tag}`, lidShellGeo, lidMat));
    lidShell.position.set(0, L.lidH * 0.5, L.lidD * 0.5 - 0.004 * S);
    lidOff.add(lidShell);

    const lidHandle = makeMesh(`bin_lid_handle_${tag}`, lidHandleGeo, matMetal);
    lidHandle.position.set(0, L.lidH * 0.52, L.lidD + 0.006 * S);
    lidOff.add(lidHandle);

    if (sgn > 0) {
      const bottleRimGeo = new THREE.TorusGeometry(0.068 * S, 0.014 * S, 8, 16);
      bottleRimGeo.rotateX(Math.PI * 0.5);
      const bottleRim = makeMesh('bin_lid_chute_bottle_rim', bottleRimGeo, matMetal);
      bottleRim.position.set(0, L.lidH + 0.006 * S, L.lidD * 0.52);
      const bottleHoleGeo = new THREE.CylinderGeometry(0.056 * S, 0.056 * S, 0.012 * S, 12);
      const bottleHole = makeMesh('bin_lid_chute_bottle_hole', bottleHoleGeo, matLiner);
      bottleHole.position.set(0, L.lidH + 0.002 * S, L.lidD * 0.52);
      lidOff.add(bottleRim, bottleHole);
      bottleRimGeo.dispose(); bottleHoleGeo.dispose();
    } else {
      const slotRimGeo = makeRecessedPanel(L.lidW * 0.56, 0.018 * S, 0.11 * S, 0.018 * S, 0.014 * S, 0.004 * S, { upAxis: '+y' });
      const slotRim = makeMesh('bin_lid_chute_slot_rim', slotRimGeo, matMetal);
      slotRim.position.set(0, L.lidH + 0.006 * S, L.lidD * 0.52);
      const slotInsetGeo = makeRoundedBox(L.lidW * 0.44, 0.008 * S, 0.068 * S, 0.002 * S, 1, 2.4);
      const slotInset = makeMesh('bin_lid_chute_slot_inset', slotInsetGeo, matLiner);
      slotInset.position.set(0, L.lidH + 0.005 * S, L.lidD * 0.52);
      lidOff.add(slotRim, slotInset);
      slotRimGeo.dispose(); slotInsetGeo.dispose();
    }

    for (const hx of [-L.lidW * 0.30, L.lidW * 0.30]) {
      const knuckle = makeMesh(`bin_hinge_${tag}_${hx > 0 ? '1' : '2'}`, hingeKnuckleGeo, matMetal);
      knuckle.position.set(sgn * L.compOffsetX + hx, L.lidHingeY + 0.004 * S, L.lidHingeZ - 0.004 * S);
      animGroup.add(knuckle);
    }
  }
  lidShellGeo.dispose(); lidHandleGeo.dispose(); hingeKnuckleGeo.dispose();

  // 8. Optional overhead sorting signboard (strictly behind lid sweep arc)
  if (hasSignBackboard) {
    const postX = L.totalW * 0.5 - 0.055 * S;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.chamberH * 0.72 + 0.44 * S, 0.028 * S, 0.006 * S, 1, 2.5));
    for (const sgn of [1, -1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const px = sgn * postX;
      const post = markNamedPart(makeMesh(`bin_sign_post_${tag}`, postGeo, matMetal));
      post.position.set(px, L.chamberBottomY + L.chamberH * 0.28 + (L.chamberH * 0.72 + 0.44 * S) * 0.5, L.postZ);
      animGroup.add(post);

      makeStrutBetween(`bin_sign_brace_low_${tag}`, [px, L.chamberBottomY + L.chamberH * 0.38, -L.bodyD * 0.5 + 0.010 * S], [px, L.chamberBottomY + L.chamberH * 0.38, L.postZ], 0.012 * S, matMetal, { parent: animGroup, embed: 0.012 * S });
      makeStrutBetween(`bin_sign_brace_top_${tag}`, [px, L.topDeckY - 0.055 * S, -L.bodyD * 0.5 + 0.010 * S], [px, L.topDeckY - 0.055 * S, L.postZ], 0.012 * S, matMetal, { parent: animGroup, embed: 0.012 * S });
    }
    postGeo.dispose();

    const signFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.totalW * 0.96, L.signBoardH, 0.036 * S, 0.012 * S, bevelSeg, smoothVal));
    const signFrame = markNamedPart(makeMesh('bin_sign_backboard', signFrameGeo, matBody));
    signFrame.position.set(0, L.signBoardY, L.postZ + 0.008 * S);
    animGroup.add(signFrame);
    signFrameGeo.dispose();

    const signLedGeo = makeRoundedBox(L.totalW * 0.86, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.4);
    const signLed = makeMesh('bin_sign_led_strip', signLedGeo, matGlow, false);
    signLed.position.set(0, L.signBoardY + L.signBoardH * 0.5 + 0.006 * S, L.postZ + 0.014 * S);
    animGroup.add(signLed);
    signLedGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_bin_sign_header', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#26303D';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#2F6FD6';
      ctx2d.fillRect(14, 14, w * 0.5 - 22, h - 28);
      ctx2d.fillStyle = '#3B8C5A';
      ctx2d.fillRect(w * 0.5 + 8, 14, w * 0.5 - 22, h - 28);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('RECYCLE', w * 0.25, h * 0.42, w * 0.42);
      ctx2d.fillText('ORGANICS', w * 0.75, h * 0.42, w * 0.42);
      ctx2d.font = 'bold 22px sans-serif';
      ctx2d.fillStyle = '#E6F2FF';
      ctx2d.fillText('BOTTLES · CANS · PAPER', w * 0.25, h * 0.72, w * 0.42);
      ctx2d.fillText('COMPOST · FOOD WASTE', w * 0.75, h * 0.72, w * 0.42);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.06 });

    mountSurfaceDecal('bin_sign_header_decal', signFrame, matSignDecal, [L.totalW * 0.88, L.signBoardH * 0.82], {
      face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });
  }

  // 9. Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [L.compOffsetX, L.topDeckY - 0.12 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [-L.compOffsetX, L.topDeckY - 0.12 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffsetL || animGroup, [0, L.lidH + 0.018 * S, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_recycling_bin_body',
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