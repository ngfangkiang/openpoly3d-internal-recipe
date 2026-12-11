// Asset: gym_towel_bin | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Commercial stylized gym towel disposal bin with hinged chute lid, interior used towels, and optional side sanitizer/fresh-towel caddy.
// Rig: hinge_mechanism (lid_pivot, -X upward sweep, Zeroed Rest Pose via lid_open_offset).

export const meta = {
  id: 'gym_towel_bin',
  name: 'Gym Towel Bin',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'towel_disposal', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'towel', 'bin', 'hamper', 'locker_room', 'furniture', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside bin cavity for dropped gym towels or liner bags',
    top_stack: 'Top lid deck for stacking fresh towel packs or small gym accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'graphite_steel',
      options: ['graphite_steel', 'arctic_spa', 'cobalt_club']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    binHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.72,
      max: 1.08,
      step: 0.06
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Graphite Club Bin',
      values: { colorway: 'graphite_steel', accentColor: '', binHeight: 0.88, hasSideCaddy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Locker Bin',
      values: { colorway: 'arctic_spa', accentColor: '', binHeight: 0.72, hasSideCaddy: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Open Studio Bin',
      values: { colorway: 'cobalt_club', accentColor: '', binHeight: 1.08, hasSideCaddy: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: '24H Night Gym Bin',
      values: { colorway: 'graphite_steel', accentColor: '#00E5FF', binHeight: 0.94, hasSideCaddy: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Slim Spa Hamper',
      values: { colorway: 'arctic_spa', accentColor: '#FF9E2C', binHeight: 0.82, hasSideCaddy: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'gym_dumbbell_rack',
    'gym_locker_bank',
    'gym_water_dispenser',
    'gym_weight_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSmoothBlob, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['graphite_steel', 'arctic_spa', 'cobalt_club'], 'graphite_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binHeight = clamp(options.binHeight, 0.72, 1.08, 0.88);
  const hasSideCaddy = options.hasSideCaddy !== undefined ? Boolean(options.hasSideCaddy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, binHeight, hasSideCaddy, openAmount, nightMode, scale: S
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
    graphite_steel: {
      body: '#464E59',
      lid: '#343B44',
      trim: '#B8C4D0',
      rubber: '#252930',
      liner: '#2E343D',
      towelClean: '#EEF5FB',
      towelUsed: '#6A8CAF',
      liquid: '#56D4E8',
      glow: '#00E5FF',
      badgeBg: '#262C35'
    },
    arctic_spa: {
      body: '#E4E9EF',
      lid: '#CED6E0',
      trim: '#A8B6C4',
      rubber: '#4A525E',
      liner: '#56606E',
      towelClean: '#FFF6E5',
      towelUsed: '#7EA88E',
      liquid: '#7DE2B8',
      glow: '#3FB950',
      badgeBg: '#37424F'
    },
    cobalt_club: {
      body: '#2C5AA0',
      lid: '#23467D',
      trim: '#C6D1DC',
      rubber: '#222831',
      liner: '#2B323D',
      towelClean: '#F4F7FA',
      towelUsed: '#D67B5A',
      liquid: '#66C2FF',
      glow: '#FF9E2C',
      badgeBg: '#1B345E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.graphite_steel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const totalH = binHeight * S;
  const footH = 0.042 * S;
  const plinthH = 0.072 * S;
  const lidH = 0.092 * S;
  const bodyH = totalH - footH - plinthH - lidH;
  const binW = 0.48 * S;
  const binD = 0.44 * S;
  const wallT = 0.036 * S;
  const cavityDepth = bodyH * 0.78;
  const bodyCenterY = footH + plinthH - 0.008 * S + bodyH * 0.5;
  const lidHingeY = footH + plinthH - 0.008 * S + bodyH;
  const lidHingeZ = -binD * 0.5 + 0.012 * S;
  const rFoot = 0.032 * S;
  const rHinge = 0.015 * S;
  const rTowel = 0.046 * S;
  const rBottle = 0.038 * S;

  const L = strictLayout({
    S, totalH, footH, plinthH, lidH, bodyH, binW, binD, wallT,
    cavityDepth, bodyCenterY, lidHingeY, lidHingeZ,
    rFoot, rHinge, rTowel, rBottle,
    hasSideCaddy: hasSideCaddy ? 1 : 0
  });

  const smooth = roleProfile.smoothness || 2.55;
  const matBody = makeMat('mat_bin_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.14, weathering: roleProfile.weatheringPreset
  });
  const matLid = makeMat('mat_bin_lid', 'primary_surface', {
    color: pal.lid, roughness: 0.40, metalness: 0.16, weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_bin_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_bin_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matLiner = makeMat('mat_bin_liner', 'secondary_trim', {
    color: pal.liner, roughness: 0.74, metalness: 0.04
  });
  const matTowelClean = makeMat('mat_towel_clean', 'cloth_accent', {
    color: pal.towelClean, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matTowelUsed = makeMat('mat_towel_used', 'cloth_accent', {
    color: pal.towelUsed, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBottle = makeMat('mat_sanitizer_glass', 'glass_clear', {
    color: '#DDF4FF', roughness: 0.12, metalness: 0.08, transparent: true, opacity: 0.62, depthWrite: false, side: THREE.FrontSide
  });
  const matLiquid = makeMat('mat_sanitizer_liquid', 'secondary_trim', {
    color: pal.liquid, roughness: 0.16, metalness: 0.04
  });
  const matGlow = makeMat('mat_bin_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.graphite_steel;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bin_body) matByName.mat_bin_body.color.set(p.body);
    if (matByName.mat_bin_lid) matByName.mat_bin_lid.color.set(p.lid);
    if (matByName.mat_bin_trim) matByName.mat_bin_trim.color.set(p.trim);
    if (matByName.mat_bin_rubber) matByName.mat_bin_rubber.color.set(p.rubber);
    if (matByName.mat_bin_liner) matByName.mat_bin_liner.color.set(p.liner);
    if (matByName.mat_towel_clean) matByName.mat_towel_clean.color.set(p.towelClean);
    if (matByName.mat_towel_used) matByName.mat_towel_used.color.set(p.towelUsed);
    if (matByName.mat_sanitizer_liquid) matByName.mat_sanitizer_liquid.color.set(p.liquid);
    if (matByName.mat_bin_glow) {
      matByName.mat_bin_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bin_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_bin_glow, gHex, 1.45);
    }
  });

  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.92, 0],
    [L.rFoot, L.footH * 0.35],
    [L.rFoot * 0.85, L.footH * 0.78],
    [L.rFoot * 0.65, L.footH + 0.010 * S],
    [0, L.footH + 0.010 * S]
  ], 12);
  const footCollarGeo = makeLatheProfile([
    [0, L.footH * 0.55],
    [L.rFoot * 0.92, L.footH * 0.55],
    [L.rFoot * 0.86, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 10);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.binW * 0.5 - 0.055 * S);
      const fz = sz * (L.binD * 0.5 - 0.055 * S);
      const foot = markNamedPart(makeMesh(`bin_foot_${tag}`, footGeo, matRubber));
      foot.position.set(fx, 0, fz);
      const collar = makeMesh(`bin_foot_collar_${tag}`, footCollarGeo, matTrim);
      collar.position.set(fx, 0, fz);
      animGroup.add(foot, collar);
    }
  }
  footGeo.dispose();
  footCollarGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.binW + 0.026 * S, L.plinthH, L.binD + 0.026 * S, 0.018 * S, 2, smooth));
  const plinthMesh = markNamedPart(makeMesh('bin_plinth_bumper', plinthGeo, matRubber));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const bodyGeo = makeRecessedPanel(L.binW, L.bodyH, L.binD, L.wallT, L.cavityDepth, 0.016 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('bin_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const linerRimGeo = makeRecessedPanel(L.binW - 0.018 * S, 0.036 * S, L.binD - 0.018 * S, 0.022 * S, 0.030 * S, 0.006 * S, { upAxis: '+y' });
  const linerRim = markNamedPart(makeMesh('bin_liner_rim', linerRimGeo, matLiner));
  linerRim.position.set(0, L.lidHingeY - 0.012 * S, 0);
  animGroup.add(linerRim);
  linerRimGeo.dispose();

  const cornerRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, L.bodyH - 0.024 * S, 0.030 * S, 0.008 * S, 2, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const rail = makeMesh(`bin_corner_rail_${tag}`, cornerRailGeo, matTrim);
      rail.position.set(sx * (L.binW * 0.5 - 0.008 * S), L.bodyCenterY, sz * (L.binD * 0.5 - 0.008 * S));
      animGroup.add(rail);
    }
  }
  cornerRailGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.binW * 0.68, 0.14 * S, 0.018 * S, 0.006 * S, 2, 2.6));
  const frontPlaque = markNamedPart(makeMesh('bin_front_plaque', plaqueGeo, matTrim));
  mountOnBounds(frontPlaque, bodyMesh, '+z', 0.004 * S, [0, L.bodyH * 0.18, 0], animGroup);
  plaqueGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_bin_front_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('USED TOWELS', w * 0.5, h * 0.42, w - 72);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('DROP & RETURN HERE', w * 0.5, h * 0.72, w - 72);
  }, { width: 512, height: 224, roughness: 0.34, metalness: 0.10 });
  mountSurfaceDecal('bin_front_decal', frontPlaque, matFrontDecal, [L.binW * 0.62, 0.118 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.binW * 0.58, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.6));
  for (let i = 0; i < 3; i++) {
    const fy = L.footH + L.plinthH + 0.09 * S + i * 0.044 * S;
    const fLouver = makeMesh(`bin_front_louver_${i + 1}`, louverGeo, matRubber);
    fLouver.position.set(0, fy, L.binD * 0.5 + 0.004 * S);
    fLouver.rotation.x = 0.22;
    animGroup.add(fLouver);

    const rLouver = makeMesh(`bin_rear_louver_${i + 1}`, louverGeo, matRubber);
    rLouver.position.set(0, fy, -L.binD * 0.5 - 0.004 * S);
    rLouver.rotation.x = -0.22;
    animGroup.add(rLouver);
  }
  louverGeo.dispose();

  const rearPanelGeo = makeRecessedPanel(L.binW * 0.72, L.bodyH * 0.42, 0.022 * S, 0.020 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('bin_rear_panel', rearPanelGeo, matLid));
  rearPanel.position.set(0, L.bodyCenterY + L.bodyH * 0.14, -L.binD * 0.5 - 0.007 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const pushY = L.lidHingeY - 0.075 * S;
  const pushZ = -L.binD * 0.5 - 0.068 * S;
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    makeStrutBetween(`bin_rear_push_post_${tag}`,
      [sgn * L.binW * 0.30, pushY, -L.binD * 0.5 + 0.012 * S],
      [sgn * L.binW * 0.30, pushY, pushZ],
      0.012 * S, matTrim, { parent: animGroup, embed: 0.008 * S });
  }
  makeStrutBetween('bin_rear_push_bar',
    [-L.binW * 0.30 - 0.010 * S, pushY, pushZ],
    [L.binW * 0.30 + 0.010 * S, pushY, pushZ],
    0.016 * S, matRubber, { parent: animGroup, embed: 0.004 * S });

  const hingeGeo = makeLatheProfile([
    [0, -0.026 * S],
    [L.rHinge, -0.026 * S],
    [L.rHinge, 0.026 * S],
    [0, 0.026 * S]
  ], 10);
  for (const sgn of [-1, 1]) {
    const hinge = makeMesh(`bin_hinge_${sgn > 0 ? 'l' : 'r'}`, hingeGeo, matTrim);
    hinge.rotation.z = Math.PI * 0.5;
    hinge.position.set(sgn * L.binW * 0.30, L.lidHingeY, -L.binD * 0.5 - 0.006 * S);
    animGroup.add(hinge);
  }
  hingeGeo.dispose();

  const handleMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.048 * S, 0.16 * S, 0.006 * S, 1, 2.6));
  const handleMountR = makeMesh('bin_side_handle_mount_r', handleMountGeo, matTrim);
  handleMountR.position.set(-L.binW * 0.5 - 0.007 * S, L.lidHingeY - 0.14 * S, 0);
  animGroup.add(handleMountR);
  makeStrutBetween('bin_side_handle_r',
    [-L.binW * 0.5 - 0.032 * S, L.lidHingeY - 0.14 * S, -0.062 * S],
    [-L.binW * 0.5 - 0.032 * S, L.lidHingeY - 0.14 * S, 0.062 * S],
    0.013 * S, matRubber, { parent: animGroup, embed: 0.006 * S });
  makeStrutBetween('bin_side_handle_arm_rf',
    [-L.binW * 0.5 - 0.005 * S, L.lidHingeY - 0.14 * S, 0.056 * S],
    [-L.binW * 0.5 - 0.032 * S, L.lidHingeY - 0.14 * S, 0.056 * S],
    0.010 * S, matTrim, { parent: animGroup, embed: 0.008 * S });
  makeStrutBetween('bin_side_handle_arm_rb',
    [-L.binW * 0.5 - 0.005 * S, L.lidHingeY - 0.14 * S, -0.056 * S],
    [-L.binW * 0.5 - 0.032 * S, L.lidHingeY - 0.14 * S, -0.056 * S],
    0.010 * S, matTrim, { parent: animGroup, embed: 0.008 * S });
  handleMountGeo.dispose();

  const cavityFloorY = L.lidHingeY - L.cavityDepth + 0.02 * S;
  const towelMoundY = cavityFloorY + L.cavityDepth * 0.58;
  const usedBlobGeo = makeSmoothBlob(0.115 * S, {
    wSeg: 12, hSeg: 8, amp: 0.11, freq: 2.8, scaleX: 1.25, scaleY: 0.62, scaleZ: 1.05, seed: 19
  });
  const usedTowelBase = markNamedPart(makeMesh('bin_used_towel_pile', usedBlobGeo, matTowelUsed));
  usedTowelBase.position.set(-0.02 * S, towelMoundY, 0.01 * S);
  animGroup.add(usedTowelBase);
  usedBlobGeo.dispose();

  const usedRollGeo = makeLatheProfile([
    [0, -0.09 * S],
    [L.rTowel * 0.96, -0.09 * S],
    [L.rTowel * 1.04, -0.04 * S],
    [L.rTowel * 0.98, 0.04 * S],
    [L.rTowel * 0.94, 0.09 * S],
    [0, 0.09 * S]
  ], 12);
  for (const [idx, tx, ty, tz, rx, ry, rz, isLight] of [
    [1, 0.06 * S, towelMoundY + 0.062 * S, -0.03 * S, 0.28, 0.45, 1.38, true],
    [2, -0.06 * S, towelMoundY + 0.055 * S, 0.04 * S, -0.22, -0.62, 1.48, false]
  ]) {
    const tr = makeMesh(`bin_used_towel_roll_${idx}`, usedRollGeo, isLight ? matTowelClean : matTowelUsed);
    tr.position.set(tx, ty, tz);
    tr.rotation.set(rx + (rand() - 0.5) * 0.08, ry, rz);
    animGroup.add(tr);
  }
  usedRollGeo.dispose();

  if (hasSideCaddy) {
    const caddyW = 0.145 * S;
    const caddyH = 0.085 * S;
    const caddyD = 0.30 * S;
    const caddyX = L.binW * 0.5 + caddyW * 0.5 + 0.010 * S;
    const caddyY = L.lidHingeY - 0.21 * S;

    const caddyGeo = makeRecessedPanel(caddyW, caddyH, caddyD, 0.014 * S, caddyH * 0.72, 0.008 * S, { upAxis: '+y' });
    const caddyTray = markNamedPart(makeMesh('bin_caddy_tray', caddyGeo, matTrim));
    caddyTray.position.set(caddyX, caddyY, 0);
    animGroup.add(caddyTray);
    caddyGeo.dispose();

    for (const sz of [-1, 1]) {
      makeStrutBetween(`bin_caddy_bracket_${sz > 0 ? 'f' : 'b'}`,
        [L.binW * 0.5 - 0.012 * S, caddyY - 0.015 * S, sz * 0.095 * S],
        [caddyX - 0.015 * S, caddyY - 0.015 * S, sz * 0.095 * S],
        0.012 * S, matRubber, { parent: animGroup, embed: 0.008 * S });
    }

    const trayFloorY = caddyY - caddyH * 0.5 + caddyH * 0.28;
    const bottleH = 0.145 * S;
    const bottleGeo = makeLatheProfile([
      [0, 0],
      [L.rBottle, 0],
      [L.rBottle, bottleH * 0.72],
      [L.rBottle * 0.52, bottleH * 0.90],
      [L.rBottle * 0.42, bottleH],
      [0, bottleH]
    ], 14);
    const liquidGeo = makeLatheProfile([
      [0, 0.008 * S],
      [L.rBottle * 0.84, 0.008 * S],
      [L.rBottle * 0.84, bottleH * 0.62],
      [0, bottleH * 0.62]
    ], 12);
    const bottleZ = 0.082 * S;
    const bottleMesh = markNamedPart(makeMesh('bin_sanitizer_bottle', bottleGeo, matBottle, false));
    bottleMesh.position.set(caddyX, trayFloorY, bottleZ);
    const liquidMesh = makeMesh('bin_sanitizer_liquid', liquidGeo, matLiquid);
    liquidMesh.position.set(caddyX, trayFloorY, bottleZ);
    const pumpStem = makeMesh('bin_sanitizer_pump_collar', makeRoundedBox(0.032 * S, 0.036 * S, 0.032 * S, 0.008 * S, 1, 2.4), matRubber);
    pumpStem.position.set(caddyX, trayFloorY + bottleH + 0.012 * S, bottleZ);
    const pumpNozzle = makeMesh('bin_sanitizer_pump_nozzle', makeRoundedBox(0.022 * S, 0.016 * S, 0.056 * S, 0.005 * S, 1, 2.4), matTrim);
    pumpNozzle.position.set(caddyX, trayFloorY + bottleH + 0.032 * S, bottleZ + 0.016 * S);
    animGroup.add(bottleMesh, liquidMesh, pumpStem, pumpNozzle);
    bottleGeo.dispose();
    liquidGeo.dispose();

    const cleanRollH = 0.165 * S;
    const cleanRollGeo = makeLatheProfile([
      [0, 0],
      [L.rTowel * 0.80, 0],
      [L.rTowel * 0.84, cleanRollH * 0.5],
      [L.rTowel * 0.80, cleanRollH],
      [0, cleanRollH]
    ], 12);
    for (const [ci, cz, tiltZ] of [[1, -0.020 * S, 0.04], [2, -0.098 * S, -0.05]]) {
      const ct = makeMesh(`bin_clean_towel_${ci}`, cleanRollGeo, matTowelClean);
      ct.position.set(caddyX, trayFloorY, cz);
      ct.rotation.set((rand() - 0.5) * 0.05, 0, tiltZ);
      animGroup.add(ct);
    }
    cleanRollGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidCenterZ = -L.lidHingeZ;
  const lidW = L.binW + 0.022 * S;
  const lidD = L.binD + 0.022 * S;
  const lidShellGeo = makeRecessedPanel(lidW, L.lidH, lidD, 0.068 * S, L.lidH * 0.42, 0.018 * S, { upAxis: '+y' });
  const lidShell = markNamedPart(makeMesh('bin_lid_shell', lidShellGeo, matLid));
  lidShell.position.set(0, L.lidH * 0.5, lidCenterZ);
  lidOffset.add(lidShell);
  lidShellGeo.dispose();

  const chutePadGeo = bakeConvexEdgeHighlight(makeRoundedBox(lidW - 0.148 * S, 0.016 * S, lidD - 0.148 * S, 0.006 * S, 2, 2.6));
  const chutePad = markNamedPart(makeMesh('bin_lid_chute_flap', chutePadGeo, matRubber));
  chutePad.position.set(0, L.lidH * 0.58 + 0.008 * S, lidCenterZ);
  lidOffset.add(chutePad);
  chutePadGeo.dispose();

  const matTopDecal = makeCanvasDecal('mat_bin_top_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.24);
    ctx2d.lineTo(w * 0.66, h * 0.48);
    ctx2d.lineTo(w * 0.56, h * 0.48);
    ctx2d.lineTo(w * 0.56, h * 0.66);
    ctx2d.lineTo(w * 0.44, h * 0.66);
    ctx2d.lineTo(w * 0.44, h * 0.48);
    ctx2d.lineTo(w * 0.34, h * 0.48);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LIFT / DROP', w * 0.5, h * 0.80, w - 64);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.08 });
  mountSurfaceDecal('bin_lid_top_decal', chutePad, matTopDecal, [lidW - 0.175 * S, lidD - 0.175 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const lidHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.binW * 0.42, 0.022 * S, 0.036 * S, 0.008 * S, 2, 2.6));
  const lidHandle = markNamedPart(makeMesh('bin_lid_handle', lidHandleGeo, matTrim));
  lidHandle.position.set(0, L.lidH * 0.48, lidCenterZ + lidD * 0.5 + 0.014 * S);
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  const ledGeo = makeRoundedBox(L.binW * 0.34, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const ledBar = markNamedPart(makeMesh('bin_lid_led_bar', ledGeo, matGlow, false));
  ledBar.position.set(0, L.lidH * 0.78, lidCenterZ + lidD * 0.5 + 0.003 * S);
  lidOffset.add(ledBar);
  ledGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.lidHingeY - L.cavityDepth * 0.35, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_gym_towel_bin',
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