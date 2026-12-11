// Asset: camping_folding_table | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Role: Foldable roll-top camping table with X-brace aluminum legs, slide-out utensil tray, fold-down side leaf & camp gear
// Rig: hinge_mechanism (drawer_utensil_pivot prismatic_slide + side_leaf_pivot Z-hinge, bottom-only alignment)

export const meta = {
  id: 'camping_folding_table',
  name: 'Camping Folding Table',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.80,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'foldable_table', 'surface_placement', 'camping_station', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'table', 'folding', 'wood', 'lantern', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of the slatted tabletop for camp stoves, dishes, or gear',
    slot_1: 'Back-left tabletop zone for camp lantern or lighting props',
    slot_2: 'Front-right tabletop zone for enamel mugs or provisions',
    interior_socket: 'Inside the slide-out front utensil tray for small tools or maps'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pine_olive',
      options: ['pine_olive', 'walnut_brass', 'alpine_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tableWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.08,
      min: 0.84,
      max: 1.32,
      step: 0.08
    },
    hasCampGear: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Pine & Olive Camp Table',
      values: { colorway: 'pine_olive', accentColor: '', tableWidth: 1.08, hasCampGear: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Solo Table',
      values: { colorway: 'alpine_slate', accentColor: '', tableWidth: 0.84, hasCampGear: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Basecamp Station',
      values: { colorway: 'walnut_brass', accentColor: '', tableWidth: 1.32, hasCampGear: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Lantern Lit Campsite',
      values: { colorway: 'pine_olive', accentColor: '#FF9E2C', tableWidth: 1.16, hasCampGear: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Alpine Prep Table',
      values: { colorway: 'alpine_slate', accentColor: '#00E5FF', tableWidth: 1.24, hasCampGear: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'camping_folding_chair',
    'vintage_brass_lantern',
    'canvas_aframe_tent',
    'campground_cooler_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pine_olive', 'walnut_brass', 'alpine_slate'], 'pine_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tableWidth = clamp(options.tableWidth, 0.84, 1.32, 1.08);
  const hasCampGear = options.hasCampGear !== undefined ? Boolean(options.hasCampGear) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, tableWidth, hasCampGear, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    pine_olive:   { wood: '#B58450', frame: '#4B5B44', brass: '#D4A24C', canvas: '#5E6E52', leather: '#6A4226', rubber: '#2B3036', mug: '#C93B4B', glow: '#FF9E2C' },
    walnut_brass: { wood: '#7A4E2D', frame: '#363C45', brass: '#E2B24C', canvas: '#8E7454', leather: '#52321C', rubber: '#262A30', mug: '#3B8C5A', glow: '#FFB347' },
    alpine_slate: { wood: '#C9B193', frame: '#4A5666', brass: '#B8C4D0', canvas: '#3B5C78', leather: '#5A3A22', rubber: '#282E36', mug: '#2F6FD6', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.pine_olive;
  const glowHex = resolveHex(accentColor, pal.glow);

  const L = strictLayout({
    S,
    tableW: tableWidth * S,
    tableD: 0.66 * S,
    tableH: 0.68 * S,
    slatThick: 0.024 * S,
    slatGap: 0.008 * S,
    slatCount: 6,
    frameH: 0.036 * S,
    frameThick: 0.028 * S,
    footH: 0.038 * S,
    rFoot: 0.024 * S,
    rLeg: 0.015 * S,
    rHub: 0.026 * S,
    legInsetX: 0.085 * S,
    legInsetZ: 0.075 * S,
    leafW: 0.24 * S,
    leafD: 0.56 * S,
    drawerW: 0.34 * S,
    drawerH: 0.068 * S,
    drawerD: 0.42 * S,
    drawerStroke: 0.24 * S,
    rLantern: 0.068 * S,
    rMug: 0.044 * S
  });

  const smooth = roleProfile.smoothness || 2.4;
  const matWood = makeMat('mat_table_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle' });
  const matFrame = makeMat('mat_table_frame', 'metal_hardware', { color: pal.frame, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86 });
  const matBrass = makeMat('mat_table_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
  const matCanvas = makeMat('mat_table_canvas', 'cloth_accent', { color: pal.canvas, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
  const matLeather = makeMat('mat_table_leather', 'secondary_trim', { color: pal.leather, roughness: 0.78, metalness: 0.02, microKind: 'leather' });
  const matRubber = makeMat('mat_table_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
  const matMug = makeMat('mat_table_mug', 'primary_surface', { color: pal.mug, roughness: 0.32, metalness: 0.08 });
  const matCoffee = makeMat('mat_table_coffee', 'organic_skin', { color: '#3E2514', roughness: 0.14, metalness: 0.04 });
  const matPaper = makeMat('mat_table_paper', 'secondary_trim', { color: '#EFE2C4', roughness: 0.84, metalness: 0.0 });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.10, transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pine_olive;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_table_wood) matByName.mat_table_wood.color.set(p.wood);
    if (matByName.mat_table_frame) matByName.mat_table_frame.color.set(p.frame);
    if (matByName.mat_table_brass) matByName.mat_table_brass.color.set(p.brass);
    if (matByName.mat_table_canvas) matByName.mat_table_canvas.color.set(p.canvas);
    if (matByName.mat_table_leather) matByName.mat_table_leather.color.set(p.leather);
    if (matByName.mat_table_mug) matByName.mat_table_mug.color.set(p.mug);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.55);
    }
  });

  const frameY = L.tableH - L.slatThick - L.frameH * 0.5 + 0.004 * S;
  const slatY = L.tableH - L.slatThick * 0.5;
  const slatDepth = (L.tableD - L.slatGap * (L.slatCount - 1)) / L.slatCount;
  const slatGeo = makeRoundedBox(L.tableW, L.slatThick, slatDepth, 0.007 * S, 2, smooth);
  for (let i = 0; i < L.slatCount; i++) {
    const sz = -L.tableD * 0.5 + slatDepth * 0.5 + i * (slatDepth + L.slatGap);
    const slat = markNamedPart(makeMesh(`table_slat_${i + 1}`, slatGeo, matWood));
    slat.position.set(0, slatY, sz);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const railLongGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tableW - 0.04 * S, L.frameH, L.frameThick, 0.006 * S, 2, 2.5));
  const railFront = markNamedPart(makeMesh('table_frame_front', railLongGeo, matFrame));
  railFront.position.set(0, frameY, L.tableD * 0.5 - 0.045 * S);
  const railBack = markNamedPart(makeMesh('table_frame_back', railLongGeo, matFrame));
  railBack.position.set(0, frameY, -L.tableD * 0.5 + 0.045 * S);
  animGroup.add(railFront, railBack);
  railLongGeo.dispose();

  const railSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameThick, L.frameH, L.tableD - 0.09 * S, 0.006 * S, 2, 2.5));
  const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.frameH + 0.008 * S, 0.048 * S, 0.010 * S, 2, 2.4));
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const sideRail = markNamedPart(makeMesh(`table_frame_side_${sideTag}`, railSideGeo, matFrame));
    sideRail.position.set(sx * (L.tableW * 0.5 - L.legInsetX), frameY, 0);
    animGroup.add(sideRail);

    for (const sz of [-1, 1]) {
      const cap = makeMesh(`table_corner_cap_${sideTag}_${sz > 0 ? 'f' : 'b'}`, cornerCapGeo, matBrass);
      cap.position.set(sx * (L.tableW * 0.5 - L.legInsetX), frameY, sz * (L.tableD * 0.5 - 0.045 * S));
      animGroup.add(cap);

      const rivet = makeMesh(`table_corner_rivet_${sideTag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.tableW * 0.5 - L.legInsetX), frameY, sz * (L.tableD * 0.5 - 0.018 * S));
      animGroup.add(rivet);
    }
  }
  railSideGeo.dispose();
  cornerCapGeo.dispose();
  rivetGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_camp_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3328';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F6E8C6';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAMP CRAFT', w * 0.5, h * 0.5, w - 28);
  }, { width: 256, height: 64, roughness: 0.36, metalness: 0.20, transparent: false });
  mountSurfaceDecal('table_front_badge', railFront, matBadgeDecal, [0.16 * S, 0.028 * S], {
    face: '+z', offsetUV: [L.tableW * 0.22, 0], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot * 0.96, L.footH * 0.35],
    [L.rLeg * 1.18, L.footH], [0, L.footH]
  ], 12);
  const hubGeo = makeLatheProfile([
    [0, -0.022 * S], [L.rHub, -0.022 * S], [L.rHub, 0.022 * S], [0, 0.022 * S]
  ], 12);
  const legTopY = frameY - L.frameH * 0.25;
  const legBotY = L.footH * 0.65;
  const hubY = (legTopY + legBotY) * 0.5;
  const legXSpan = L.tableW * 0.5 - L.legInsetX;
  const legZSpan = L.tableD * 0.5 - L.legInsetZ;

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const lx = sx * legXSpan;
    const xOff = 0.011 * S;

    const legA = markNamedPart(makeStrutBetween(
      `table_xleg_${sideTag}_a`,
      [lx - xOff, legBotY, -legZSpan],
      [lx - xOff, legTopY, legZSpan],
      L.rLeg, matFrame, { parent: animGroup, embed: 0.016 * S }
    ));
    const legB = markNamedPart(makeStrutBetween(
      `table_xleg_${sideTag}_b`,
      [lx + xOff, legBotY, legZSpan],
      [lx + xOff, legTopY, -legZSpan],
      L.rLeg, matFrame, { parent: animGroup, embed: 0.016 * S }
    ));
    void legA; void legB;

    const footF = makeMesh(`table_foot_${sideTag}_f`, footGeo, matRubber);
    footF.position.set(lx + xOff, 0, legZSpan);
    const footB = makeMesh(`table_foot_${sideTag}_b`, footGeo, matRubber);
    footB.position.set(lx - xOff, 0, -legZSpan);
    animGroup.add(footF, footB);

    const hub = markNamedPart(makeMesh(`table_xhub_${sideTag}`, hubGeo, matBrass));
    hub.rotation.z = Math.PI * 0.5;
    hub.position.set(lx, hubY, 0);
    animGroup.add(hub);
  }
  footGeo.dispose();
  hubGeo.dispose();

  makeStrutBetween(
    'table_lower_crossbar',
    [-legXSpan, hubY, 0],
    [legXSpan, hubY, 0],
    0.014 * S, matFrame, { parent: animGroup, embed: 0.018 * S }
  );

  const collarGeo = makeLatheProfile([
    [0, -0.024 * S], [0.022 * S, -0.024 * S], [0.022 * S, 0.024 * S], [0, 0.024 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const collar = makeMesh(`table_crossbar_collar_${sx > 0 ? 'l' : 'r'}`, collarGeo, matBrass);
    collar.rotation.z = Math.PI * 0.5;
    collar.position.set(sx * (legXSpan - 0.06 * S), hubY, 0);
    animGroup.add(collar);
  }
  collarGeo.dispose();

  const strapZ = -L.tableD * 0.5 + 0.032 * S;
  const carryStrapGeo = makeTaperedTube([
    [-0.12 * S, frameY, strapZ],
    [-0.08 * S, frameY - 0.018 * S, strapZ - 0.026 * S],
    [0, frameY - 0.024 * S, strapZ - 0.034 * S],
    [0.08 * S, frameY - 0.018 * S, strapZ - 0.026 * S],
    [0.12 * S, frameY, strapZ]
  ], 0.012 * S, 16, 8, { profile: 'strap', aspect: 0.35, normalHint: [0, 1, 0] });
  const carryStrap = markNamedPart(makeMesh('table_rear_carry_strap', carryStrapGeo, matLeather));
  animGroup.add(carryStrap);
  carryStrapGeo.dispose();

  const dRingGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12);
  for (const sx of [-1, 1]) {
    const ring = makeMesh(`table_rear_dring_${sx > 0 ? 'l' : 'r'}`, dRingGeo, matBrass);
    ring.position.set(sx * 0.12 * S, frameY, strapZ - 0.008 * S);
    animGroup.add(ring);
  }
  dRingGeo.dispose();

  const drawerX = -L.tableW * 0.18;
  const drawerY = frameY - L.frameH * 0.5 - L.drawerH * 0.5 + 0.006 * S;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_utensil_pivot', animGroup, [drawerX, drawerY, L.tableD * 0.5 - 0.05 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_utensil_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('table_utensil_tray', drawerBoxGeo, matFrame));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  drawerOff.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFront = makeMesh('table_utensil_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.012 * S, L.drawerH + 0.008 * S, 0.018 * S, 0.005 * S, 2, 2.5)), matWood);
  drawerFront.position.set(0, 0, 0.006 * S);
  const drawerPull = makeMesh('table_utensil_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.6)), matBrass);
  drawerPull.position.set(0, 0, 0.020 * S);
  drawerOff.add(drawerFront, drawerPull);

  const mapRollGeo = makeLatheProfile([
    [0, -0.10 * S], [0.018 * S, -0.10 * S], [0.019 * S, 0.10 * S], [0, 0.10 * S]
  ], 10);
  const mapRoll = makeMesh('table_tray_map_roll', mapRollGeo, matPaper);
  mapRoll.rotation.z = Math.PI * 0.5;
  mapRoll.rotation.y = 0.08;
  mapRoll.position.set(0, -L.drawerH * 0.14, -L.drawerD * 0.42);
  drawerOff.add(mapRoll);
  mapRollGeo.dispose();

  const sideLeafPivot = markNamedPart(mountPivotAtLocal('side_leaf_pivot', animGroup, [L.tableW * 0.5 + 0.006 * S, slatY, 0], {
    role: 'side_leaf_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-90, 0] },
    defaultOpenRatio: openAmount
  }));
  const sideLeafOff = makeOffsetGroup(sideLeafPivot, 'side_leaf_offset', { rot: [0, 0, -openAmount * 1.48] });

  const leafSlatW = (L.leafW - 0.008 * S) * 0.5;
  const leafSlatGeo = makeRoundedBox(leafSlatW, L.slatThick, L.leafD, 0.006 * S, 2, smooth);
  for (let i = 0; i < 2; i++) {
    const ls = markNamedPart(makeMesh(`side_leaf_slat_${i + 1}`, leafSlatGeo, matWood));
    ls.position.set(leafSlatW * 0.5 + i * (leafSlatW + 0.008 * S), 0, 0);
    sideLeafOff.add(ls);
  }
  leafSlatGeo.dispose();

  const leafBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW - 0.016 * S, 0.018 * S, 0.020 * S, 0.004 * S, 1, 2.5));
  for (const sz of [-1, 1]) {
    const bar = makeMesh(`side_leaf_cleat_${sz > 0 ? 'f' : 'b'}`, leafBarGeo, matFrame);
    bar.position.set(L.leafW * 0.5, -L.slatThick * 0.5 - 0.007 * S, sz * (L.leafD * 0.34));
    sideLeafOff.add(bar);
  }
  leafBarGeo.dispose();

  const hingePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.008 * S, 0.036 * S, 0.003 * S, 1, 2.5));
  for (const sz of [-1, 1]) {
    const hinge = makeMesh(`side_leaf_hinge_${sz > 0 ? 'f' : 'b'}`, hingePlateGeo, matBrass);
    hinge.position.set(0.006 * S, L.slatThick * 0.5 + 0.002 * S, sz * (L.leafD * 0.32));
    sideLeafOff.add(hinge);
  }
  hingePlateGeo.dispose();

  if (hasCampGear) {
    const slingW = (legXSpan - 0.025 * S) * 2;
    const slingD = L.tableD * 0.62;
    const slingGeo = makeSubdividedSheet(slingW, slingD, 0.010 * S, {
      segX: 12, segY: 8, curveZ: 0.045 * S, pleatAmp: 0.004 * S, pleatCount: 4, centered: true
    });
    const slingMesh = markNamedPart(makeMesh('table_canvas_sling', slingGeo, matCanvas));
    slingMesh.rotation.x = Math.PI * 0.5;
    slingMesh.position.set(0, hubY + 0.14 * S, 0);
    animGroup.add(slingMesh);
    slingGeo.dispose();

    const slingStrapGeo = makeRoundedBox(0.024 * S, 0.16 * S, 0.022 * S, 0.005 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const st = makeMesh(`sling_strap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, slingStrapGeo, matLeather);
        st.position.set(sx * (legXSpan - 0.012 * S), hubY + 0.22 * S, sz * (slingD * 0.44));
        animGroup.add(st);
      }
    }
    slingStrapGeo.dispose();

    const lanX = -L.tableW * 0.28;
    const lanZ = -L.tableD * 0.14;
    const lanBaseY = L.tableH - 0.002 * S;
    const lanBaseGeo = makeLatheProfile([
      [0, 0], [L.rLantern, 0], [L.rLantern * 1.04, 0.022 * S],
      [L.rLantern * 0.84, 0.056 * S], [L.rLantern * 0.68, 0.068 * S], [0, 0.068 * S]
    ], 14);
    const lanBase = markNamedPart(makeMesh('camp_lantern_base', lanBaseGeo, matBrass));
    lanBase.position.set(lanX, lanBaseY, lanZ);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanGlassGeo = makeLatheProfile([
      [0, 0.064 * S], [L.rLantern * 0.64, 0.064 * S], [L.rLantern * 0.72, 0.115 * S],
      [L.rLantern * 0.60, 0.165 * S], [0, 0.165 * S]
    ], 14);
    const lanGlass = makeMesh('camp_lantern_glass', lanGlassGeo, matGlass, false);
    lanGlass.position.set(lanX, lanBaseY, lanZ);
    animGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const lanCore = makeMesh('camp_lantern_core', new THREE.SphereGeometry(0.022 * S, 10, 8), matGlow, false);
    lanCore.position.set(lanX, lanBaseY + 0.112 * S, lanZ);
    animGroup.add(lanCore);

    const lanCapGeo = makeLatheProfile([
      [0, 0.160 * S], [L.rLantern * 0.86, 0.160 * S], [L.rLantern * 0.56, 0.195 * S],
      [L.rLantern * 0.30, 0.215 * S], [0, 0.222 * S]
    ], 14);
    const lanCap = markNamedPart(makeMesh('camp_lantern_cap', lanCapGeo, matBrass));
    lanCap.position.set(lanX, lanBaseY, lanZ);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const bailGeo = makeTaperedTube([
      [lanX - L.rLantern * 0.74, lanBaseY + 0.168 * S, lanZ],
      [lanX - L.rLantern * 0.66, lanBaseY + 0.255 * S, lanZ],
      [lanX, lanBaseY + 0.282 * S, lanZ],
      [lanX + L.rLantern * 0.66, lanBaseY + 0.255 * S, lanZ],
      [lanX + L.rLantern * 0.74, lanBaseY + 0.168 * S, lanZ]
    ], 0.0055 * S, 14, 6);
    const lanBail = makeMesh('camp_lantern_bail', bailGeo, matFrame);
    animGroup.add(lanBail);
    bailGeo.dispose();

    const mugX = L.tableW * 0.24;
    const mugZ = L.tableD * 0.12;
    const coaster = makeMesh('camp_mug_coaster', makeRoundedBox(0.115 * S, 0.008 * S, 0.115 * S, 0.012 * S, 2, 2.6), matLeather);
    coaster.position.set(mugX, L.tableH + 0.003 * S, mugZ);
    coaster.rotation.y = (rand() - 0.5) * 0.14;
    animGroup.add(coaster);

    const mugY = L.tableH + 0.006 * S;
    const mugGeo = makeLatheProfile([
      [0, 0], [L.rMug * 0.92, 0], [L.rMug, 0.014 * S],
      [L.rMug, 0.088 * S], [L.rMug * 1.06, 0.095 * S],
      [L.rMug * 0.88, 0.095 * S], [L.rMug * 0.86, 0.072 * S], [0, 0.072 * S]
    ], 14);
    const mugMesh = markNamedPart(makeMesh('camp_enamel_mug', mugGeo, matMug));
    mugMesh.position.set(mugX, mugY, mugZ);
    animGroup.add(mugMesh);
    mugGeo.dispose();

    const coffeeMesh = makeMesh('camp_mug_coffee', new THREE.CylinderGeometry(L.rMug * 0.85, L.rMug * 0.85, 0.008 * S, 12), matCoffee, false);
    coffeeMesh.position.set(mugX, mugY + 0.076 * S, mugZ);
    animGroup.add(coffeeMesh);

    const mugHandleGeo = makeTaperedTube([
      [mugX + L.rMug * 0.90, mugY + 0.076 * S, mugZ],
      [mugX + L.rMug * 1.56, mugY + 0.070 * S, mugZ],
      [mugX + L.rMug * 1.56, mugY + 0.026 * S, mugZ],
      [mugX + L.rMug * 0.90, mugY + 0.020 * S, mugZ]
    ], 0.0065 * S, 12, 6);
    const mugHandle = makeMesh('camp_mug_handle', mugHandleGeo, matMug);
    animGroup.add(mugHandle);
    mugHandleGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
  addSocket('slot_1', animGroup, [-L.tableW * 0.28, L.tableH, -L.tableD * 0.14], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
  addSocket('slot_2', animGroup, [L.tableW * 0.24, L.tableH, L.tableD * 0.12], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
  addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

  addAutoCollider(animGroup, { name: 'col_camping_table', type: 'box', parentNode: animGroup, layer: 'prop' });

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