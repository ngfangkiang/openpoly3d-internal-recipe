// Asset: folding_camp_table | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Modular folding camp table with X-brace legs, hinged prep cubby, slide-out tray, and clamp lantern.

export const meta = {
  id: 'folding_camp_table',
  name: 'Folding Camp Table',
  pack: 'camping_outdoor',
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
  affordances: ['placeable_floor', 'surface_placement', 'openable_container', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'table', 'folding', 'camp_station', 'wood', 'aluminum', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Primary tabletop surface for camp stoves, cookware, or trail gear',
    top_stack: 'Hinged right prep-lid surface for stacking small bowls or supplies',
    interior_socket: 'Recessed utensil and spice cubby inside the right tabletop compartment',
    slot_1: 'Under-table slide-out utility tray for flat camp tools or plates'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cedar_ranger',
      options: ['cedar_ranger', 'anodized_alpine', 'desert_canvas']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tableWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.88,
      max: 1.36,
      step: 0.08
    },
    hasLanternAndGear: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cedar Ranger Camp Table',
      values: { colorway: 'cedar_ranger', accentColor: '', tableWidth: 1.12, hasLanternAndGear: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Ultralight Alpine Table',
      values: { colorway: 'anodized_alpine', accentColor: '', tableWidth: 0.88, hasLanternAndGear: false, openAmount: 0.0, nightMode: false, scale: 0.88 }
    },
    grand_max: {
      label: 'Basecamp Open Prep Table',
      values: { colorway: 'desert_canvas', accentColor: '', tableWidth: 1.36, hasLanternAndGear: true, openAmount: 0.6, nightMode: false, scale: 1.12 }
    },
    night_or_state: {
      label: 'Lantern Lit Night Camp',
      values: { colorway: 'cedar_ranger', accentColor: '#FF9E2C', tableWidth: 1.16, hasLanternAndGear: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Open Utility Table',
      values: { colorway: 'anodized_alpine', accentColor: '#00E5FF', tableWidth: 1.24, hasLanternAndGear: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'folding_camp_chair',
    'portable_camp_stove',
    'insulated_camp_cooler',
    'canvas_dome_tent'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cedar_ranger', 'anodized_alpine', 'desert_canvas'], 'cedar_ranger');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tableWidth = clamp(options.tableWidth, 0.88, 1.36, 1.12);
  const hasLanternAndGear = options.hasLanternAndGear !== undefined ? Boolean(options.hasLanternAndGear) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, tableWidth, hasLanternAndGear, openAmount, nightMode, scale: S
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
    cedar_ranger: {
      wood: '#9C6B3F', frame: '#B8C4D0', brass: '#D4A24C', canvas: '#3B6E4C',
      rubber: '#2E333B', enamel: '#C93B4B', glow: '#FF9E2C'
    },
    anodized_alpine: {
      wood: '#D6B88C', frame: '#6F7B8A', brass: '#C8D2DC', canvas: '#2F6FD6',
      rubber: '#252A32', enamel: '#F2A541', glow: '#FFF2A6'
    },
    desert_canvas: {
      wood: '#B07D4F', frame: '#4A4E54', brass: '#C9963B', canvas: '#C49A62',
      rubber: '#342E2A', enamel: '#3B8C5A', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cedar_ranger;
  const glowHex = resolveHex(accentColor, pal.glow);

  const tableW = tableWidth * S;
  const tableH = 0.70 * S;
  const tableD = 0.64 * S;
  const topThick = 0.036 * S;
  const railThick = 0.032 * S;
  const railH = 0.044 * S;
  const legTopY = tableH - railH * 0.55;
  const legFootY = 0.022 * S;
  const legInsetX = 0.085 * S;
  const legInsetZ = 0.075 * S;
  const legSplayX = 0.035 * S;
  const legSplayZ = 0.030 * S;
  const xHubY = 0.36 * S;
  const shelfY = 0.21 * S;
  const cubbyW = tableW * 0.38;
  const cubbyD = tableD - railThick * 2 - 0.024 * S;
  const cubbyH = 0.115 * S;
  const cubbyX = tableW * 0.5 - railThick - cubbyW * 0.5 - 0.012 * S;
  const leftSpanW = tableW - railThick * 2 - cubbyW - 0.034 * S;
  const leftCenterX = -tableW * 0.5 + railThick + leftSpanW * 0.5 + 0.010 * S;
  const trayW = Math.max(0.28 * S, leftSpanW * 0.82);
  const trayH = 0.075 * S;
  const trayD = tableD * 0.68;
  const trayY = tableH - railH - trayH * 0.5 - 0.010 * S;
  const trayStroke = 0.26 * S;

  const L = strictLayout({
    S, tableW, tableH, tableD, topThick, railThick, railH,
    legTopY, legFootY, legInsetX, legInsetZ, legSplayX, legSplayZ, xHubY, shelfY,
    cubbyW, cubbyD, cubbyH, cubbyX, leftSpanW, leftCenterX,
    trayW, trayH, trayD, trayY, trayStroke,
    rLeg: 0.013 * S, rBrace: 0.010 * S, rHub: 0.026 * S, rFoot: 0.020 * S,
    rMug: 0.042 * S, rSpice: 0.026 * S, rLantern: 0.056 * S
  });

  const smoothVal = roleProfile.smoothness || 2.4;
  const matWood = makeMat('mat_camp_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
  const matFrame = makeMat('mat_camp_frame', 'metal_hardware', { color: pal.frame, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
  const matBrass = makeMat('mat_camp_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
  const matCanvas = makeMat('mat_camp_canvas', 'cloth_accent', { color: pal.canvas, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold' });
  const matRubber = makeMat('mat_camp_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
  const matEnamel = makeMat('mat_camp_enamel', 'primary_surface', { color: pal.enamel, roughness: 0.36, metalness: 0.08 });
  const matGlass = makeMat('mat_camp_glass', 'glass_clear', {
    color: '#DDF4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_camp_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cedar_ranger;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_camp_wood) matByName.mat_camp_wood.color.set(p.wood);
    if (matByName.mat_camp_frame) matByName.mat_camp_frame.color.set(p.frame);
    if (matByName.mat_camp_brass) matByName.mat_camp_brass.color.set(p.brass);
    if (matByName.mat_camp_canvas) matByName.mat_camp_canvas.color.set(p.canvas);
    if (matByName.mat_camp_rubber) matByName.mat_camp_rubber.color.set(p.rubber);
    if (matByName.mat_camp_enamel) matByName.mat_camp_enamel.color.set(p.enamel);
    if (matByName.mat_camp_glow) {
      matByName.mat_camp_glow.color.set(g);
      setDayEmissive(matByName.mat_camp_glow, g, 0.22);
      setNightEmissive(matByName.mat_camp_glow, g, 1.55);
    }
  });

  // 1. Tabletop Perimeter Frame & Corner Bumpers
  const frameY = L.tableH - L.railH * 0.5;
  const frontRail = markNamedPart(makeMesh('table_rail_front', bakeConvexEdgeHighlight(makeRoundedBox(L.tableW - 0.04 * S, L.railH, L.railThick, 0.008 * S, 2, smoothVal)), matFrame));
  frontRail.position.set(0, frameY, L.tableD * 0.5 - L.railThick * 0.5);
  const backRail = markNamedPart(makeMesh('table_rail_back', bakeConvexEdgeHighlight(makeRoundedBox(L.tableW - 0.04 * S, L.railH, L.railThick, 0.008 * S, 2, smoothVal)), matFrame));
  backRail.position.set(0, frameY, -L.tableD * 0.5 + L.railThick * 0.5);
  animGroup.add(frontRail, backRail);

  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railThick, L.railH, L.tableD - L.railThick * 2 + 0.012 * S, 0.008 * S, 2, smoothVal));
  for (const sgn of [-1, 1]) {
    const sideRail = markNamedPart(makeMesh(`table_rail_side_${sgn > 0 ? 'l' : 'r'}`, sideRailGeo, matFrame));
    sideRail.position.set(sgn * (L.tableW * 0.5 - L.railThick * 0.5), frameY, 0);
    animGroup.add(sideRail);
  }
  sideRailGeo.dispose();

  const centerDivider = makeMesh('table_center_divider', makeRoundedBox(0.022 * S, L.railH * 0.85, L.tableD - L.railThick * 2, 0.006 * S, 1, 2.5), matFrame);
  centerDivider.position.set(L.cubbyX - L.cubbyW * 0.5 - 0.011 * S, frameY - 0.003 * S, 0);
  animGroup.add(centerDivider);

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.railH + 0.008 * S, 0.056 * S, 0.012 * S, 2, 2.4));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`table_corner_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.tableW * 0.5 - 0.022 * S), frameY, sz * (L.tableD * 0.5 - 0.022 * S));
      animGroup.add(bumper);
    }
  }
  bumperGeo.dispose();

  // Brand Nameplate Decal on Front Rail
  const matBadge = makeCanvasDecal('mat_camp_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAMP-X OUTPOST', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('table_brand_plaque', frontRail, matBadge, [0.22 * S, 0.032 * S], {
    face: '+z',
    offsetUV: [-L.tableW * 0.20, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Back-3/4 Briefcase Folding Carry Handle on Rear Rail (-Z)
  const carryGrip = markNamedPart(makeMesh('table_carry_handle_grip', makeRoundedBox(0.15 * S, 0.024 * S, 0.026 * S, 0.009 * S, 2, 2.3), matRubber));
  carryGrip.position.set(0, frameY, -L.tableD * 0.5 - 0.038 * S);
  animGroup.add(carryGrip);
  for (const sgn of [-1, 1]) {
    makeStrutBetween(`table_carry_bracket_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.062 * S, frameY, -L.tableD * 0.5 + 0.006 * S], [sgn * 0.062 * S, frameY, -L.tableD * 0.5 - 0.036 * S], 0.007 * S, matFrame, { parent: animGroup, embed: 0.008 * S });
  }

  // 2. Left Slatted Wood Tabletop
  const slatCount = 5;
  const slatGap = 0.008 * S;
  const slatD = (L.cubbyD - slatGap * (slatCount - 1)) / slatCount;
  const slatGeo = makeRoundedBox(L.leftSpanW, L.topThick * 0.65, slatD, 0.006 * S, 2, 2.4);
  for (let i = 0; i < slatCount; i++) {
    const sz = -L.cubbyD * 0.5 + slatD * 0.5 + i * (slatD + slatGap);
    const slat = markNamedPart(makeMesh(`table_slat_${i + 1}`, slatGeo, matWood));
    slat.position.set(L.leftCenterX, L.tableH - L.topThick * 0.32, sz);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  for (const sgn of [-1, 1]) {
    makeStrutBetween(`table_subrail_left_${sgn > 0 ? 'f' : 'b'}`, [L.leftCenterX - L.leftSpanW * 0.48, L.tableH - L.topThick * 0.85, sgn * L.cubbyD * 0.34], [L.leftCenterX + L.leftSpanW * 0.48, L.tableH - L.topThick * 0.85, sgn * L.cubbyD * 0.34], 0.009 * S, matFrame, { parent: animGroup, embed: 0.010 * S });
  }

  // 3. Right Recessed Camp Utensil Cubby & Interior Supplies
  const cubbyBox = markNamedPart(makeMesh('table_cubby_basin', makeRecessedPanel(L.cubbyW, L.cubbyH, L.cubbyD, 0.022 * S, L.cubbyH * 0.78, 0.007 * S, { upAxis: '+y' }), matFrame));
  cubbyBox.position.set(L.cubbyX, L.tableH - L.topThick * 0.65 - L.cubbyH * 0.5 + 0.004 * S, 0);
  animGroup.add(cubbyBox);

  const cubbyFloorY = L.tableH - L.topThick * 0.65 - L.cubbyH * 0.76;
  const spiceGeo = makeLatheProfile([[0, 0], [L.rSpice, 0], [L.rSpice, 0.068 * S], [L.rSpice * 0.82, 0.072 * S], [L.rSpice * 0.82, 0.084 * S], [0, 0.084 * S]], 10);
  for (const [idx, sx, sz] of [[1, -0.055 * S, -0.06 * S], [2, 0.045 * S, -0.04 * S]]) {
    const tin = makeMesh(`cubby_spice_tin_${idx}`, spiceGeo, idx === 1 ? matEnamel : matBrass);
    tin.position.set(L.cubbyX + sx, cubbyFloorY, sz);
    animGroup.add(tin);
  }
  spiceGeo.dispose();

  const utensilRoll = makeMesh('cubby_utensil_roll', makeRoundedBox(L.cubbyW * 0.58, 0.036 * S, 0.078 * S, 0.014 * S, 2, 2.2), matCanvas);
  utensilRoll.position.set(L.cubbyX, cubbyFloorY + 0.018 * S, 0.095 * S);
  utensilRoll.rotation.y = 0.08;
  animGroup.add(utensilRoll);

  // 4. Hinged Tabletop Prep Lid (lid_pivot at upper-rear rim, Z <= 0, opens -X)
  const lidHingeZ = -L.cubbyD * 0.5;
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.cubbyX, L.tableH, lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidPanel = markNamedPart(makeMesh('table_prep_lid', makeRoundedBox(L.cubbyW, L.topThick * 0.65, L.cubbyD, 0.007 * S, 2, 2.4), matWood));
  lidPanel.position.set(0, -L.topThick * 0.32, L.cubbyD * 0.5);
  const lidTrimF = makeMesh('table_lid_trim_front', bakeConvexEdgeHighlight(makeRoundedBox(L.cubbyW + 0.006 * S, L.topThick * 0.72, 0.016 * S, 0.005 * S, 1, 2.5)), matBrass);
  lidTrimF.position.set(0, -L.topThick * 0.32, L.cubbyD - 0.006 * S);
  const lidClasp = makeMesh('table_lid_clasp', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.5)), matBrass);
  lidClasp.position.set(0, 0.005 * S, L.cubbyD - 0.024 * S);
  lidOffset.add(lidPanel, lidTrimF, lidClasp);

  const hingeKnuckleGeo = makeRoundedBox(0.036 * S, 0.016 * S, 0.024 * S, 0.005 * S, 1, 2.5);
  for (const sgn of [-1, 1]) {
    const knuckle = makeMesh(`table_lid_hinge_${sgn > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matBrass);
    knuckle.position.set(L.cubbyX + sgn * L.cubbyW * 0.32, L.tableH - 0.006 * S, lidHingeZ - 0.008 * S);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // 5. Under-Table Slide-Out Utility Tray (prismatic_slide on +Z)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [L.leftCenterX, L.trayY, L.tableD * 0.5 - 0.045 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.trayStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.trayStroke] });

  const trayBox = markNamedPart(makeMesh('table_slide_tray', makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.016 * S, L.trayH * 0.78, 0.005 * S, { upAxis: '+y' }), matFrame));
  trayBox.position.set(0, 0, -L.trayD * 0.5);
  const trayPull = makeMesh('table_tray_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.018 * S, 0.022 * S, 0.006 * S, 1, 2.5)), matBrass);
  trayPull.position.set(0, 0, 0.010 * S);
  drawerOff.add(trayBox, trayPull);

  for (const sgn of [-1, 1]) {
    const rx = L.leftCenterX + sgn * (L.trayW * 0.5 + 0.010 * S);
    makeStrutBetween(`table_tray_rail_${sgn > 0 ? 'l' : 'r'}`, [rx, L.trayY + L.trayH * 0.42, -L.tableD * 0.42], [rx, L.trayY + L.trayH * 0.42, L.tableD * 0.42], 0.008 * S, matFrame, { parent: animGroup, embed: 0.012 * S });
  }

  // 6. Folding X-Brace Tubular Legs, Pivot Hubs, Feet & Lower Canvas Shelf
  const footGeo = makeLatheProfile([[0, 0], [L.rFoot, 0], [L.rFoot * 0.92, 0.022 * S], [L.rLeg * 1.15, 0.048 * S], [0, 0.048 * S]], 10);
  const collarGeo = makeLatheProfile([[0, 0], [L.rLeg * 1.48, 0], [L.rLeg * 1.48, 0.032 * S], [0, 0.032 * S]], 10);
  const hubGeo = makeLatheProfile([[0, -0.014 * S], [L.rHub, -0.014 * S], [L.rHub, 0.014 * S], [0, 0.014 * S]], 12);

  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    const topX = sx * (L.tableW * 0.5 - L.legInsetX);
    const botX = sx * (L.tableW * 0.5 - L.legInsetX + L.legSplayX);
    const topZF = L.tableD * 0.5 - L.legInsetZ;
    const topZB = -L.tableD * 0.5 + L.legInsetZ;
    const botZF = L.tableD * 0.5 - L.legInsetZ + L.legSplayZ;
    const botZB = -L.tableD * 0.5 + L.legInsetZ - L.legSplayZ;

    // Twin vertical-splayed legs per side
    for (const sz of [-1, 1]) {
      const fTag = sz > 0 ? 'f' : 'b';
      const tz = sz > 0 ? topZF : topZB;
      const bz = sz > 0 ? botZF : botZB;
      makeStrutBetween(`table_leg_${sTag}_${fTag}`, [topX, L.legTopY, tz], [botX, L.legFootY, bz], L.rLeg, matFrame, { parent: animGroup, embedA: 0.016 * S, embedB: 0.012 * S });

      const foot = markNamedPart(makeMesh(`table_foot_${sTag}_${fTag}`, footGeo, matRubber));
      foot.position.set(botX, 0, bz);
      animGroup.add(foot);

      const collar = makeMesh(`table_leg_collar_${sTag}_${fTag}`, collarGeo, matBrass);
      collar.position.set((topX + botX) * 0.5, (L.legTopY + L.legFootY) * 0.42, (tz + bz) * 0.5);
      animGroup.add(collar);
    }

    // X-Cross Braces (offset in X by ±0.008*S to prevent Z-fighting at crossing)
    const midX = (topX + botX) * 0.5;
    makeStrutBetween(`table_xbrace_a_${sTag}`, [topX + 0.008 * S, L.legTopY - 0.04 * S, topZF], [botX + 0.008 * S, L.shelfY - 0.04 * S, botZB], L.rBrace, matFrame, { parent: animGroup, embed: 0.015 * S });
    makeStrutBetween(`table_xbrace_b_${sTag}`, [topX - 0.008 * S, L.legTopY - 0.04 * S, topZB], [botX - 0.008 * S, L.shelfY - 0.04 * S, botZF], L.rBrace, matFrame, { parent: animGroup, embed: 0.015 * S });

    // Machined Center X-Pivot Hub
    const hub = markNamedPart(makeMesh(`table_xhub_${sTag}`, hubGeo, matBrass));
    hub.rotation.z = Math.PI / 2;
    hub.position.set(midX, L.xHubY, 0);
    animGroup.add(hub);
  }

  // Longitudinal Folding Spreader Bar connecting Left & Right X-Hubs
  const hubSpanX = L.tableW * 0.5 - L.legInsetX + L.legSplayX * 0.5;
  makeStrutBetween('table_center_spreader', [-hubSpanX, L.xHubY, 0], [hubSpanX, L.xHubY, 0], L.rBrace, matFrame, { parent: animGroup, embed: 0.018 * S });
  const centerLock = makeMesh('table_spreader_lock', hubGeo, matBrass);
  centerLock.rotation.z = Math.PI / 2;
  centerLock.scale.set(1.0, 2.2, 1.0);
  centerLock.position.set(0, L.xHubY, 0);
  animGroup.add(centerLock);

  // Suspended Lower Canvas Gear Hammock Shelf
  const shelfW = L.tableW - L.legInsetX * 2 - 0.08 * S;
  const shelfD = L.tableD - L.legInsetZ * 2 - 0.06 * S;
  const shelfMesh = markNamedPart(makeMesh('table_lower_canvas_shelf', makeRoundedBox(shelfW, 0.016 * S, shelfD, 0.007 * S, 2, 2.2), matCanvas));
  shelfMesh.position.set(0, L.shelfY, 0);
  animGroup.add(shelfMesh);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const legX = sx * (L.tableW * 0.5 - L.legInsetX + L.legSplayX * 0.68);
      const legZ = sz * (L.tableD * 0.5 - L.legInsetZ + L.legSplayZ * 0.68);
      makeStrutBetween(`table_shelf_strap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, [sx * (shelfW * 0.46), L.shelfY, sz * (shelfD * 0.46)], [legX, L.shelfY + 0.010 * S, legZ], 0.008 * S, matRubber, { parent: animGroup, embed: 0.015 * S });
    }
  }
  footGeo.dispose(); collarGeo.dispose(); hubGeo.dispose();

  // Right-Side Utensil & Towel Bar
  const barX = L.tableW * 0.5 + 0.048 * S;
  makeStrutBetween('table_side_utensil_bar', [barX, frameY, -L.tableD * 0.28], [barX, frameY, L.tableD * 0.28], 0.008 * S, matFrame, { parent: animGroup, embed: 0.008 * S });
  for (const sz of [-1, 1]) {
    makeStrutBetween(`table_side_bar_mount_${sz > 0 ? 'f' : 'b'}`, [L.tableW * 0.5 - 0.006 * S, frameY, sz * L.tableD * 0.26], [barX, frameY, sz * L.tableD * 0.26], 0.007 * S, matBrass, { parent: animGroup, embed: 0.010 * S });
  }

  // 7. Optional Camp Lantern Pole, Glowing Lantern, Enamel Mug & Trail Map
  if (hasLanternAndGear) {
    const poleX = -L.tableW * 0.5 + 0.036 * S;
    const poleZ = -L.tableD * 0.5 + 0.036 * S;
    const poleTopY = L.tableH + 0.56 * S;

    const clampBody = markNamedPart(makeMesh('lantern_pole_clamp', makeRoundedBox(0.052 * S, 0.068 * S, 0.052 * S, 0.010 * S, 2, 2.5), matRubber));
    clampBody.position.set(poleX, frameY, poleZ);
    const clampKnob = makeMesh('lantern_clamp_knob', makeRoundedBox(0.034 * S, 0.020 * S, 0.020 * S, 0.006 * S, 1, 2.5), matBrass);
    clampKnob.position.set(poleX - 0.032 * S, frameY, poleZ);
    animGroup.add(clampBody, clampKnob);

    makeStrutBetween('lantern_pole_shaft', [poleX, frameY, poleZ], [poleX, poleTopY, poleZ], 0.009 * S, matFrame, { parent: animGroup, embedA: 0.018 * S, embedB: 0.010 * S });
    const hookGeo = makeTaperedTube([
      [poleX, poleTopY - 0.01 * S, poleZ],
      [poleX + 0.04 * S, poleTopY + 0.06 * S, poleZ + 0.04 * S],
      [poleX + 0.12 * S, poleTopY + 0.07 * S, poleZ + 0.09 * S],
      [poleX + 0.16 * S, poleTopY + 0.02 * S, poleZ + 0.12 * S]
    ], 0.007 * S, 12, 8);
    const hookMesh = markNamedPart(makeMesh('lantern_pole_hook', hookGeo, matFrame));
    animGroup.add(hookMesh);
    hookGeo.dispose();

    const lx = poleX + 0.16 * S;
    const lz = poleZ + 0.12 * S;
    const lyTop = poleTopY + 0.01 * S;
    const lanternTankGeo = makeLatheProfile([[0, 0], [L.rLantern, 0], [L.rLantern * 1.05, 0.038 * S], [L.rLantern * 0.84, 0.054 * S], [0, 0.054 * S]], 12);
    const lanternHoodGeo = makeLatheProfile([[0, 0.055 * S], [0.024 * S, 0.050 * S], [L.rLantern * 1.18, 0.010 * S], [L.rLantern * 1.18, 0], [0, 0]], 12);
    const lanternGlobeGeo = makeLatheProfile([[L.rLantern * 0.72, 0], [L.rLantern * 0.84, 0.045 * S], [L.rLantern * 0.72, 0.092 * S]], 12);

    const lanternBase = markNamedPart(makeMesh('camp_lantern_tank', lanternTankGeo, matEnamel));
    lanternBase.position.set(lx, lyTop - 0.195 * S, lz);
    const lanternHood = markNamedPart(makeMesh('camp_lantern_hood', lanternHoodGeo, matBrass));
    lanternHood.position.set(lx, lyTop - 0.055 * S, lz);
    const lanternGlobe = makeMesh('camp_lantern_globe', lanternGlobeGeo, matGlass, false);
    lanternGlobe.position.set(lx, lyTop - 0.145 * S, lz);
    const lanternCore = markNamedPart(makeMesh('camp_lantern_core', new THREE.SphereGeometry(0.022 * S, 10, 8), matGlow, false));
    lanternCore.position.set(lx, lyTop - 0.100 * S, lz);
    animGroup.add(lanternBase, lanternHood, lanternGlobe, lanternCore);
    lanternTankGeo.dispose(); lanternHoodGeo.dispose(); lanternGlobeGeo.dispose();

    for (let i = 0; i < 3; i++) {
      const ang = (i / 3) * Math.PI * 2;
      const cx = lx + Math.cos(ang) * L.rLantern * 0.88;
      const cz = lz + Math.sin(ang) * L.rLantern * 0.88;
      makeStrutBetween(`camp_lantern_cage_${i + 1}`, [cx, lyTop - 0.145 * S, cz], [cx, lyTop - 0.050 * S, cz], 0.0035 * S, matBrass, { parent: animGroup, embed: 0.008 * S });
    }

    // Enamel Camp Mug on Left Tabletop
    const mugX = L.leftCenterX - L.leftSpanW * 0.24;
    const mugZ = L.tableD * 0.16;
    const mugGeo = makeLatheProfile([[0, 0], [L.rMug, 0], [L.rMug, 0.088 * S], [L.rMug * 0.86, 0.088 * S], [L.rMug * 0.86, 0.014 * S], [0, 0.014 * S]], 12);
    const mugMesh = markNamedPart(makeMesh('camp_enamel_mug', mugGeo, matEnamel));
    mugMesh.position.set(mugX, L.tableH, mugZ);
    const mugHandleGeo = makeTaperedTube([
      [mugX + L.rMug * 0.88, L.tableH + 0.072 * S, mugZ],
      [mugX + L.rMug * 1.55, L.tableH + 0.068 * S, mugZ],
      [mugX + L.rMug * 1.55, L.tableH + 0.022 * S, mugZ],
      [mugX + L.rMug * 0.88, L.tableH + 0.018 * S, mugZ]
    ], 0.006 * S, 10, 6);
    const mugHandle = makeMesh('camp_mug_handle', mugHandleGeo, matEnamel);
    animGroup.add(mugMesh, mugHandle);
    mugGeo.dispose(); mugHandleGeo.dispose();

    // Folded Trail Map on Left Tabletop
    const mapMesh = markNamedPart(makeMesh('camp_trail_map', makeRoundedBox(0.20 * S, 0.008 * S, 0.16 * S, 0.003 * S, 1, 2.6), matCanvas));
    mapMesh.position.set(L.leftCenterX + L.leftSpanW * 0.12, L.tableH + 0.004 * S, -L.tableD * 0.08);
    mapMesh.rotation.y = 0.14;
    animGroup.add(mapMesh);

    const matMapDecal = makeCanvasDecal('mat_camp_map_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#EFE3C8';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#9C7E54';
      ctx2d.lineWidth = 4;
      for (const r of [28, 52, 78]) {
        ctx2d.beginPath();
        ctx2d.ellipse(w * 0.45, h * 0.52, r * 1.2, r * 0.8, 0.25, 0, Math.PI * 2);
        ctx2d.stroke();
      }
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 5;
      ctx2d.setLineDash([10, 8]);
      ctx2d.beginPath();
      ctx2d.moveTo(26, h - 26);
      ctx2d.quadraticCurveTo(w * 0.5, h * 0.4, w - 28, 30);
      ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.78, metalness: 0.0 });
    mountSurfaceDecal('camp_map_graphic', mapMesh, matMapDecal, [0.18 * S, 0.14 * S], {
      face: '+y',
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });
  }

  // 8. Standard Sockets & Collider
  addSocket('tabletop_center', animGroup, [L.leftCenterX, L.tableH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', lidOffset, [0, 0, L.cubbyD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [L.cubbyX, cubbyFloorY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', drawerOff, [0, 0.01 * S, -L.trayD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_folding_camp_table',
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