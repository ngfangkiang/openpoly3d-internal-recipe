// Asset: wall_jump_grip_panel | Pack: platformer | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'wall_jump_grip_panel',
  name: 'Wall Jump Grip Panel',
  pack: 'platformer',
  archetype: 'modular_2m_kit',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'wall_jump_surface', 'tiling_wall', 'customizable_colorway'],
  sceneTags: ['platformer', 'parkour', 'wall_jump', 'grip_panel', 'modular', 'traversal'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular wall snap seam (-X)',
    snap_right: 'Right 2.0m modular wall snap seam (+X)',
    wall_mount: 'Front grip zone center for parkour bounce VFX or status signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'parkour_orange',
      options: ['parkour_orange', 'cyber_cyan', 'dojo_jade']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wallHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.0,
      min: 2.6,
      max: 3.6,
      step: 0.2
    },
    gripRows: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    hasSideRails: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Parkour Orange Grip Panel',
      values: { colorway: 'parkour_orange', accentColor: '', wallHeight: 3.0, gripRows: 5, hasSideRails: true, nightMode: false }
    },
    compact_min: {
      label: 'Compact Bare Grip Wall',
      values: { colorway: 'parkour_orange', accentColor: '', wallHeight: 2.6, gripRows: 3, hasSideRails: false, nightMode: false }
    },
    grand_max: {
      label: 'Tall Cyber Ascent Wall',
      values: { colorway: 'cyber_cyan', accentColor: '', wallHeight: 3.6, gripRows: 7, hasSideRails: true, nightMode: false }
    },
    night_or_state: {
      label: 'Neon Night Parkour Panel',
      values: { colorway: 'cyber_cyan', accentColor: '#00E5FF', wallHeight: 3.0, gripRows: 6, hasSideRails: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Dojo Jade Training Wall',
      values: { colorway: 'dojo_jade', accentColor: '#FF9E2C', wallHeight: 3.2, gripRows: 4, hasSideRails: false, nightMode: false }
    }
  },
  relatedAssets: [
    'spring_bounce_pad',
    'moving_gear_platform',
    'checkpoint_flag_post',
    'hazard_spike_strip'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['parkour_orange', 'cyber_cyan', 'dojo_jade'], 'parkour_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wallHeight = clamp(options.wallHeight, 2.6, 3.6, 3.0);
  const gripRows = clampInt(options.gripRows, 3, 7, 5);
  const hasSideRails = options.hasSideRails !== undefined ? Boolean(options.hasSideRails) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({ colorway, accentColor, wallHeight, gripRows, hasSideRails, nightMode });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    parkour_orange: { frame: '#D95B2B', trim: '#3D444E', grip: '#2B3038', steel: '#B4C0CC', glow: '#FF9E2C' },
    cyber_cyan:     { frame: '#2E5B9A', trim: '#2E3440', grip: '#252A33', steel: '#BCC8D6', glow: '#00E5FF' },
    dojo_jade:      { frame: '#367A5B', trim: '#464C54', grip: '#32363D', steel: '#C9B47E', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.parkour_orange;
  const glowHex = resolveHex(accentColor, pal.glow);

  const wallW = 2.0;
  const wallD = 0.34;
  const dadoH = 0.34;
  const corniceH = 0.22;
  const headerPlateH = 0.28;
  const bayBotY = dadoH + 0.08;
  const bayTopY = wallHeight - corniceH - headerPlateH - 0.08;
  const bayH = bayTopY - bayBotY;
  const bayCenterY = (bayBotY + bayTopY) * 0.5;
  const bayW = 1.54;
  const frontRecessD = 0.09;
  const frontRecessDepth = 0.052;
  const frontBayBackZ = wallD * 0.5 + frontRecessD - frontRecessDepth;
  const rearBayH = wallHeight - dadoH - corniceH - 0.16;
  const rearBayCenterY = dadoH + 0.08 + rearBayH * 0.5;
  const L = strictLayout({
    wallW, wallH: wallHeight, wallD, dadoH, corniceH, headerPlateH,
    bayBotY, bayTopY, bayH, bayCenterY, bayW,
    frontRecessD, frontRecessDepth, frontBayBackZ,
    rearBayH, rearBayCenterY,
    gripRows, hasSideRails: hasSideRails ? 1 : 0,
    rBolt: 0.018, rRail: 0.024, rPipe: 0.020, rLens: 0.036
  });

  const smooth = roleProfile.smoothness || 2.45;
  const matFrame = makeMat('mat_panel_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.44, metalness: 0.12,
    microKind: 'panel_lines', weathering: 'subtle', aoYRange: [0, L.wallH]
  });
  const matTrim = makeMat('mat_panel_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.86, metalness: 0.04,
    weathering: 'subtle', aoYRange: [0, L.wallH]
  });
  const matGrip = makeMat('mat_grip_rubber', 'primary_surface', {
    color: pal.grip, roughness: 0.78, metalness: 0.02,
    microKind: 'knurled_grip', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_hardware_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    aoYRange: [0, L.wallH]
  });
  const matGlow = makeMat('mat_accent_chevron', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.parkour_orange;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_panel_frame) matByName.mat_panel_frame.color.set(p.frame);
    if (matByName.mat_panel_trim) matByName.mat_panel_trim.color.set(p.trim);
    if (matByName.mat_grip_rubber) matByName.mat_grip_rubber.color.set(p.grip);
    if (matByName.mat_hardware_steel) matByName.mat_hardware_steel.color.set(p.steel);
    if (matByName.mat_accent_chevron) {
      matByName.mat_accent_chevron.color.set(gHex);
      setDayEmissive(matByName.mat_accent_chevron, gHex, 0.28);
      setNightEmissive(matByName.mat_accent_chevron, gHex, 1.45);
    }
  });

  // Primary 2.000m seamless modular wall tiers (flat X mating faces at x = ±1.000m)
  const dadoGeo = makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.04, 0.014, { segments: 2, smoothness: smooth, flatAxes: ['x'] });
  const dadoMesh = markNamedPart(makeMesh('panel_dado_base', dadoGeo, matTrim));
  dadoMesh.position.set(0, L.dadoH * 0.5, 0);
  animGroup.add(dadoMesh);
  dadoGeo.dispose();

  const coreH = L.wallH - L.dadoH - L.corniceH;
  const coreGeo = makeRoundedBox(L.wallW, coreH, L.wallD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
  const coreMesh = markNamedPart(makeMesh('panel_wall_core', coreGeo, matFrame));
  coreMesh.position.set(0, L.dadoH + coreH * 0.5, 0);
  animGroup.add(coreMesh);
  coreGeo.dispose();

  const corniceGeo = makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.06, 0.016, { segments: 2, smoothness: smooth, flatAxes: ['x'] });
  const corniceMesh = markNamedPart(makeMesh('panel_cornice_cap', corniceGeo, matTrim));
  corniceMesh.position.set(0, L.wallH - L.corniceH * 0.5, 0);
  animGroup.add(corniceMesh);
  corniceGeo.dispose();

  // Front recessed grip bay (proud of solid wall core, zero coplanar overlap)
  const frontRecessGeo = makeRecessedPanel(L.bayW, L.bayH, L.frontRecessD, 0.072, L.frontRecessDepth, 0.014, { face: '+z' });
  const frontRecess = markNamedPart(makeMesh('grip_recess_bay', frontRecessGeo, matTrim));
  frontRecess.position.set(0, L.bayCenterY, L.wallD * 0.5 + L.frontRecessD * 0.5);
  animGroup.add(frontRecess);
  frontRecessGeo.dispose();

  // Front unobstructed header signage plate + crisp 512x128 graphic decal
  const headerPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW, L.headerPlateH, 0.044, 0.012, 2, smooth));
  const headerPlate = markNamedPart(makeMesh('panel_header_plate', headerPlateGeo, matTrim));
  headerPlate.position.set(0, L.bayTopY + 0.04 + L.headerPlateH * 0.5, L.wallD * 0.5 + 0.022);
  animGroup.add(headerPlate);
  headerPlateGeo.dispose();

  const matHeaderDecal = makeCanvasDecal('mat_grip_header_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    for (let x = -h; x < 92; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 14, h);
      ctx2d.lineTo(x + 14 + h * 0.55, 0);
      ctx2d.lineTo(x + h * 0.55, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    for (let x = w - 92; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 14, h);
      ctx2d.lineTo(x + 14 + h * 0.55, 0);
      ctx2d.lineTo(x + h * 0.55, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#B4C0CC';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WALL GRIP // 01', w * 0.5, h * 0.52, w - 210);
  }, { width: 512, height: 128, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('grip_header_sign', headerPlate, matHeaderDecal, [L.bayW * 0.90, L.headerPlateH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Left & Right front structural pilasters (strictly inboard of ±1.000m)
  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, coreH - 0.04, 0.056, 0.014, 2, smooth));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.022, 6);
  boltGeo.rotateX(Math.PI * 0.5);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const pilaster = markNamedPart(makeMesh(`panel_pilaster_${tag}`, pilasterGeo, matSteel));
    pilaster.position.set(sgn * 0.88, L.dadoH + coreH * 0.5, L.wallD * 0.5 + 0.026);
    animGroup.add(pilaster);

    for (const [bi, by] of [[1, L.dadoH + 0.18], [2, L.wallH - L.corniceH - 0.18]]) {
      const bolt = makeMesh(`pilaster_bolt_${tag}_${bi}`, boltGeo, matTrim);
      bolt.position.set(sgn * 0.88, by, L.wallD * 0.5 + 0.056);
      animGroup.add(bolt);
    }
  }
  pilasterGeo.dispose();

  // Split Left & Right rubberized grip slats + metal end-clamps + central 3D glowing chevrons
  const innerBayH = L.bayH - 0.18;
  const rowPitch = innerBayH / L.gripRows;
  const slatH = Math.min(0.135, rowPitch * 0.56);
  const slatW = 0.48;
  const slatGeo = makeRoundedBox(slatW, slatH, 0.052, 0.014, 2, 2.25);
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, slatH + 0.022, 0.064, 0.009, 1, 2.8));
  const chevronPts = [
    [0, 0.052], [0.095, -0.018], [0.095, -0.052],
    [0, 0.014], [-0.095, -0.052], [-0.095, -0.018]
  ];
  const chevronGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chevronPts, 0.026, 0.005, {
    axis: 'z', cornerRadius: 0.006, bevelSegments: 1
  }));

  for (let i = 0; i < L.gripRows; i++) {
    const rowY = L.bayBotY + 0.09 + (i + 0.5) * rowPitch;
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const slat = makeMesh(`grip_slat_${i + 1}_${tag}`, slatGeo, matGrip);
      slat.position.set(sgn * 0.42, rowY, L.frontBayBackZ + 0.024);
      animGroup.add(slat);

      const endClamp = makeMesh(`grip_clamp_${i + 1}_${tag}`, clampGeo, matSteel);
      endClamp.position.set(sgn * 0.67, rowY, L.frontBayBackZ + 0.028);
      animGroup.add(endClamp);
    }
    const chevron = makeMesh(`grip_chevron_${i + 1}`, chevronGeo, matGlow, false);
    chevron.position.set(0, rowY, L.frontBayBackZ + 0.016);
    animGroup.add(chevron);
  }
  slatGeo.dispose();
  clampGeo.dispose();
  chevronGeo.dispose();

  // Optional heavy side grab rails, top rubber bumper, and corner beacon pods
  if (hasSideRails) {
    const railBotY = L.dadoH + 0.34;
    const railTopY = L.bayTopY - 0.14;
    const railZ = L.wallD * 0.5 + 0.135;
    const mountZ = L.wallD * 0.5 + 0.042;
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.068, 0.072, 0.010, 1, 2.8));
    const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12, 0.12, 0.078, 0.014, 1, 2.6));
    const lensGeo = new THREE.SphereGeometry(L.rLens, 12, 8);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const rx = sgn * 0.88;
      const railPts = [
        [rx, railBotY, mountZ],
        [rx, railBotY, railZ],
        [rx, (railBotY + railTopY) * 0.5, railZ],
        [rx, railTopY, railZ],
        [rx, railTopY, mountZ]
      ];
      const railGeo = makeTaperedTube(railPts, L.rRail, 18, 10, { profile: 'round', capEnds: true });
      const railMesh = markNamedPart(makeMesh(`side_grab_rail_${tag}`, railGeo, matSteel));
      animGroup.add(railMesh);
      railGeo.dispose();

      for (const [bi, by] of [[1, railBotY], [2, (railBotY + railTopY) * 0.5], [3, railTopY]]) {
        const brk = makeMesh(`rail_bracket_${tag}_${bi}`, bracketGeo, matTrim);
        brk.position.set(rx, by, L.wallD * 0.5 + 0.074);
        animGroup.add(brk);
      }

      const shroud = makeMesh(`beacon_shroud_${tag}`, shroudGeo, matTrim);
      shroud.position.set(rx, L.bayTopY + 0.04 + L.headerPlateH * 0.5, L.wallD * 0.5 + 0.056);
      animGroup.add(shroud);

      const lens = makeMesh(`beacon_lens_${tag}`, lensGeo, matGlow, false);
      lens.scale.set(1.0, 1.0, 0.65);
      lens.position.set(rx, L.bayTopY + 0.04 + L.headerPlateH * 0.5, L.wallD * 0.5 + 0.092);
      animGroup.add(lens);
    }
    bracketGeo.dispose();
    shroudGeo.dispose();
    lensGeo.dispose();

    const bumperGeo = makeRoundedBox(1.66, 0.088, 0.074, 0.022, 2, 2.3);
    const topBumper = markNamedPart(makeMesh('top_shock_bumper', bumperGeo, matGrip));
    topBumper.position.set(0, L.wallH - L.corniceH * 0.5, L.wallD * 0.5 + 0.048);
    animGroup.add(topBumper);
    bumperGeo.dispose();
  }

  // Front kickplate rubber bumper pads
  const kickPadGeo = makeRoundedBox(0.68, 0.14, 0.036, 0.012, 2, 2.3);
  for (const sgn of [-1, 1]) {
    const pad = makeMesh(`dado_kick_pad_${sgn > 0 ? 'l' : 'r'}`, kickPadGeo, matGrip);
    pad.position.set(sgn * 0.46, L.dadoH * 0.5, L.wallD * 0.5 + 0.028);
    animGroup.add(pad);
  }
  kickPadGeo.dispose();

  // Rear architectural & service detail (back_34 view polish)
  const rearRecessGeo = makeRecessedPanel(1.64, L.rearBayH, 0.08, 0.08, 0.048, 0.012, { face: '-z' });
  const rearRecess = markNamedPart(makeMesh('rear_service_bay', rearRecessGeo, matTrim));
  rearRecess.position.set(0, L.rearBayCenterY, -(L.wallD * 0.5 + 0.04));
  animGroup.add(rearRecess);
  rearRecessGeo.dispose();

  const rearZ = -(L.wallD * 0.5 + 0.042);
  const rearBot = L.dadoH + 0.18;
  const rearTop = L.wallH - L.corniceH - 0.18;
  makeStrutBetween('rear_brace_a', [-0.70, rearBot, rearZ], [0.70, rearTop, rearZ], 0.028, matSteel, { embed: 0.02, parent: animGroup });
  makeStrutBetween('rear_brace_b', [0.70, rearBot, rearZ], [-0.70, rearTop, rearZ], 0.028, matSteel, { embed: 0.02, parent: animGroup });

  const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.36, 0.09, 0.014, 2, smooth));
  const jBox = markNamedPart(makeMesh('rear_junction_box', jBoxGeo, matFrame));
  jBox.position.set(-0.38, L.dadoH + 0.62, -(L.wallD * 0.5 + 0.068));
  animGroup.add(jBox);
  jBoxGeo.dispose();

  const pipePts = [
    [-0.38, L.dadoH + 0.78, -(L.wallD * 0.5 + 0.064)],
    [-0.38, L.wallH - L.corniceH - 0.28, -(L.wallD * 0.5 + 0.064)],
    [0.24, L.wallH - L.corniceH - 0.28, -(L.wallD * 0.5 + 0.064)],
    [0.24, L.wallH - L.corniceH - 0.08, -(L.wallD * 0.5 + 0.03)]
  ];
  const conduitGeo = makeTaperedTube(pipePts, L.rPipe, 18, 8, { profile: 'round', capEnds: true });
  const conduit = makeMesh('rear_power_conduit', conduitGeo, matSteel);
  animGroup.add(conduit);
  conduitGeo.dispose();

  // Top-down cornice detail (tie-down rings & alignment rib strictly inside ±0.98m)
  const topRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.76, 0.032, 0.12, 0.008, 1, 2.8));
  const topRib = makeMesh('cornice_top_rib', topRibGeo, matSteel);
  topRib.position.set(0, L.wallH + 0.012, 0);
  animGroup.add(topRib);
  topRibGeo.dispose();

  const anchorGeo = new THREE.TorusGeometry(0.044, 0.012, 8, 14);
  for (const sgn of [-1, 1]) {
    const anchor = makeMesh(`top_anchor_ring_${sgn > 0 ? 'l' : 'r'}`, anchorGeo, matSteel);
    anchor.position.set(sgn * 0.72, L.wallH + 0.036, 0);
    animGroup.add(anchor);
  }
  anchorGeo.dispose();
  boltGeo.dispose();

  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('wall_mount', animGroup, [0, L.bayCenterY, L.frontBayBackZ + 0.052], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_grip_panel_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}