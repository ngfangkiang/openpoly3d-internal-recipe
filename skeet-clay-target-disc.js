// Asset: skeet_clay_target_disc | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'skeet_clay_target_disc',
  name: 'Skeet Clay Target Disc',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_target', 'spin_stabilized', 'customizable_colorway'],
  sceneTags: ['skeet', 'clay_target', 'shooting_range', 'destructible', 'minigame', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown center for stacking extra clay targets or mounting impact VFX',
    interior_socket: 'Underside center recess for launcher arm grip or flight trail VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'blaze_orange',
      options: ['blaze_orange', 'competition_black', 'neon_chartreuse']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    discDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.52,
      min: 0.42,
      max: 0.64,
      step: 0.02
    },
    rimNotchCount: {
      type: 'number',
      group: 'structure',
      default: 16,
      min: 12,
      max: 20,
      step: 4
    },
    hasFlashCore: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Blaze Competition Clay',
      values: { colorway: 'blaze_orange', accentColor: '', discDiameter: 0.52, rimNotchCount: 16, hasFlashCore: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Mini Training Pigeon',
      values: { colorway: 'competition_black', accentColor: '', discDiameter: 0.42, rimNotchCount: 12, hasFlashCore: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Jumbo Championship Disc',
      values: { colorway: 'neon_chartreuse', accentColor: '', discDiameter: 0.64, rimNotchCount: 20, hasFlashCore: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Tracer Flash Clay',
      values: { colorway: 'competition_black', accentColor: '#00E5FF', discDiameter: 0.54, rimNotchCount: 16, hasFlashCore: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Standard Solid Clay',
      values: { colorway: 'neon_chartreuse', accentColor: '#FF9E2C', discDiameter: 0.58, rimNotchCount: 20, hasFlashCore: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'automatic_clay_trap_launcher',
    'wooden_ammo_shell_crate',
    'shooting_range_stand_booth',
    'shattered_clay_debris_pile'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    mountPivotAtLocal, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['blaze_orange', 'competition_black', 'neon_chartreuse'], 'blaze_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const discDiameter = clamp(options.discDiameter, 0.42, 0.64, 0.52);
  const rimNotchCount = clampInt(options.rimNotchCount, 12, 20, 16);
  const hasFlashCore = options.hasFlashCore !== undefined ? Boolean(options.hasFlashCore) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, discDiameter, rimNotchCount, hasFlashCore, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    blaze_orange:      { body: '#2E333B', dome: '#F25C19', trim: '#FFF6E5', hardware: '#D4A24C', core: '#FF6B00', seam: '#1E2229' },
    competition_black: { body: '#262B33', dome: '#E84A27', trim: '#D4A24C', hardware: '#B8C4D0', core: '#FF3B6B', seam: '#171A20' },
    neon_chartreuse:   { body: '#313842', dome: '#A6E22E', trim: '#FFF6E5', hardware: '#C8A24A', core: '#00E5FF', seam: '#20252C' }
  };
  const pal = PALETTES[colorway] || PALETTES.blaze_orange;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const rOuter = discDiameter * 0.5 * S;
  const domeH = discDiameter * 0.28 * S;
  const rShoulder = rOuter * 0.84;
  const rCrown = rOuter * 0.54;
  const rDish = rOuter * 0.34;
  const innerBaseY = 0.022 * S;
  const dishFloorY = domeH - 0.015 * S;

  const L = strictLayout({
    S, rOuter, domeH, rShoulder, rCrown, rDish, innerBaseY, dishFloorY,
    rimNotchCount, hasFlashCore
  });

  const matBody = makeMat('mat_clay_body', 'stone_mineral', {
    color: pal.body, roughness: 0.86, metalness: 0.02, microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matDome = makeMat('mat_clay_dome', 'primary_surface', {
    color: pal.dome, roughness: 0.44, metalness: 0.04, surfaceFinish: 'satin'
  });
  const matTrim = makeMat('mat_clay_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.68, metalness: 0.04, microKind: 'rubber'
  });
  const matSeam = makeMat('mat_clay_seam', 'secondary_trim', {
    color: pal.seam, roughness: 0.88, metalness: 0.02
  });
  const matHardware = makeMat('mat_clay_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCore = makeMat('mat_clay_core', 'emissive_core', {
    color: coreHex, roughness: 0.14, metalness: 0.12,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.22,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLens = makeMat('mat_clay_lens', 'glass_clear', {
    color: '#D8F3FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.blaze_orange;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_clay_body) matByName.mat_clay_body.color.set(p.body);
    if (matByName.mat_clay_dome) matByName.mat_clay_dome.color.set(p.dome);
    if (matByName.mat_clay_trim) matByName.mat_clay_trim.color.set(p.trim);
    if (matByName.mat_clay_seam) matByName.mat_clay_seam.color.set(p.seam);
    if (matByName.mat_clay_hardware) matByName.mat_clay_hardware.color.set(p.hardware);
    if (matByName.mat_clay_core) {
      matByName.mat_clay_core.color.set(cHex);
      setDayEmissive(matByName.mat_clay_core, cHex, 0.22);
      setNightEmissive(matByName.mat_clay_core, cHex, 1.45);
    }
  });

  const spinPivot = markNamedPart(mountPivotAtLocal('spin_pivot', animGroup, [0, 0, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const radialSegs = lodSeg(32, 18);

  const bodyGeo = makeLatheProfile([
    [0, L.innerBaseY],
    [L.rOuter * 0.72, L.innerBaseY],
    [L.rOuter * 0.80, 0.004 * S],
    [L.rOuter * 0.86, 0],
    [L.rOuter * 0.96, 0],
    [L.rOuter, 0.009 * S],
    [L.rOuter, 0.028 * S],
    [L.rOuter * 0.94, 0.040 * S],
    [L.rShoulder, 0.046 * S],
    [L.rShoulder * 0.91, L.domeH * 0.58],
    [L.rCrown * 1.12, L.domeH * 0.88],
    [L.rCrown, L.domeH],
    [L.rDish, L.domeH],
    [L.rDish * 0.90, L.dishFloorY],
    [0, L.dishFloorY]
  ], radialSegs);
  const discBody = markNamedPart(makeMesh('clay_disc_body', bodyGeo, matBody));
  spinPivot.add(discBody);
  bodyGeo.dispose();

  const crownGeo = makeLatheProfile([
    [L.rDish + 0.006 * S, L.domeH + 0.005 * S],
    [L.rShoulder * 0.96, 0.052 * S],
    [L.rShoulder * 0.99, 0.056 * S],
    [L.rShoulder * 0.93, L.domeH * 0.60],
    [L.rCrown * 1.15, L.domeH * 0.90],
    [L.rCrown + 0.005 * S, L.domeH + 0.005 * S],
    [L.rDish + 0.006 * S, L.domeH + 0.005 * S]
  ], radialSegs);
  const domeCrown = markNamedPart(makeMesh('clay_dome_crown_ring', crownGeo, matDome));
  spinPivot.add(domeCrown);
  crownGeo.dispose();

  const outerRingGeo = new THREE.TorusGeometry(L.rShoulder * 0.98, 0.009 * S, 8, radialSegs);
  outerRingGeo.rotateX(Math.PI * 0.5);
  const outerRing = markNamedPart(makeMesh('clay_step_ring_outer', outerRingGeo, matTrim));
  outerRing.position.set(0, 0.047 * S, 0);
  spinPivot.add(outerRing);
  outerRingGeo.dispose();

  const innerRingGeo = new THREE.TorusGeometry(L.rCrown, 0.008 * S, 8, radialSegs);
  innerRingGeo.rotateX(Math.PI * 0.5);
  const innerRing = markNamedPart(makeMesh('clay_step_ring_inner', innerRingGeo, matTrim));
  innerRing.position.set(0, L.domeH + 0.004 * S, 0);
  spinPivot.add(innerRing);
  innerRingGeo.dispose();

  const notchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, 0.026 * S, 0.004 * S, 1, 2.4));
  for (let i = 0; i < L.rimNotchCount; i++) {
    const ang = (i / L.rimNotchCount) * Math.PI * 2;
    const notch = makeMesh(`clay_rim_serration_${i + 1}`, notchGeo, matBody);
    notch.position.set(Math.sin(ang) * (L.rOuter - 0.002 * S), 0.019 * S, Math.cos(ang) * (L.rOuter - 0.002 * S));
    notch.rotation.y = ang;
    spinPivot.add(notch);
  }
  notchGeo.dispose();

  const ribLen = Math.hypot(L.rShoulder - L.rCrown, L.domeH - 0.048 * S) * 0.92;
  const ribPitch = Math.atan2(L.domeH - 0.048 * S, L.rShoulder - L.rCrown);
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.012 * S, ribLen, 0.003 * S, 1, 2.4));
  const ribMidR = (L.rShoulder + L.rCrown) * 0.50;
  const ribMidY = (0.048 * S + L.domeH) * 0.52;
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const rib = makeMesh(`clay_dome_rib_${i + 1}`, ribGeo, matDome);
    rib.position.set(Math.sin(ang) * ribMidR, ribMidY, Math.cos(ang) * ribMidR);
    rib.rotation.order = 'YXZ';
    rib.rotation.set(ribPitch, ang, 0);
    spinPivot.add(rib);
  }
  ribGeo.dispose();

  const seamGeo = makeRoundedBox(0.007 * S, 0.007 * S, ribLen * 0.88, 0.002 * S, 1, 2.2);
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const seam = makeMesh(`clay_fracture_seam_${i + 1}`, seamGeo, matSeam);
    seam.position.set(Math.sin(ang) * (ribMidR + 0.004 * S), ribMidY + 0.003 * S, Math.cos(ang) * (ribMidR + 0.004 * S));
    seam.rotation.order = 'YXZ';
    seam.rotation.set(ribPitch, ang, 0);
    spinPivot.add(seam);
  }
  seamGeo.dispose();

  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.016 * S, 0.014 * S, 0.003 * S, 1, 2.4));
  for (const [bTag, sz] of [['f', 1], ['b', -1]]) {
    const badge = makeMesh(`clay_side_badge_${bTag}`, badgeGeo, matTrim);
    badge.position.set(0, 0.019 * S, sz * (L.rOuter + 0.001 * S));
    spinPivot.add(badge);
  }
  badgeGeo.dispose();

  const underRibGeo = makeRoundedBox(0.012 * S, 0.010 * S, L.rOuter * 1.42, 0.003 * S, 1, 2.2);
  for (let i = 0; i < 4; i++) {
    const uRib = makeMesh(`clay_under_rib_${i + 1}`, underRibGeo, matSeam);
    uRib.position.set(0, L.innerBaseY - 0.003 * S, 0);
    uRib.rotation.y = (i / 4) * Math.PI;
    spinPivot.add(uRib);
  }
  underRibGeo.dispose();

  const matBullseyeDecal = makeCanvasDecal('mat_clay_bullseye_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#242930';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.49, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#F25C19';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.30, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 4;
    for (let k = 0; k < 4; k++) {
      const a = (k * Math.PI) * 0.5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.24, cy + Math.sin(a) * w * 0.24);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.46, cy + Math.sin(a) * w * 0.46);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SKEET 110', cx, h * 0.19, w * 0.52);
    ctx2d.fillText('PRO CLAY', cx, h * 0.87, w * 0.52);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.06 });

  const decalDiam = L.rCrown * 1.72;
  mountSurfaceDecal('clay_top_bullseye_decal', domeCrown, matBullseyeDecal, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: spinPivot
  });

  if (L.hasFlashCore) {
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', spinPivot, [0, L.dishFloorY, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] }
    }));

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rDish * 0.54, 0],
      [L.rDish * 0.78, 0],
      [L.rDish * 0.78, 0.020 * S],
      [L.rDish * 0.66, 0.028 * S],
      [L.rDish * 0.54, 0.024 * S],
      [L.rDish * 0.54, 0]
    ], lodSeg(18, 12)));
    corePivot.add(markNamedPart(makeMesh('clay_flash_bezel', bezelGeo, matHardware)));
    bezelGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
      const riv = makeMesh(`clay_bezel_rivet_${i + 1}`, rivetGeo, matHardware);
      riv.position.set(Math.cos(a) * L.rDish * 0.69, 0.025 * S, Math.sin(a) * L.rDish * 0.69);
      corePivot.add(riv);
    }
    rivetGeo.dispose();

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rDish * 0.46, 0)));
    coreGeo.scale(1.0, 0.58, 1.0);
    const flashCore = markNamedPart(makeMesh('clay_flash_core', coreGeo, matCore, false));
    flashCore.position.set(0, 0.018 * S, 0);
    corePivot.add(flashCore);
    coreGeo.dispose();

    const lensGeo = makeLatheProfile([
      [0, 0.008 * S],
      [L.rDish * 0.58, 0.008 * S],
      [L.rDish * 0.54, 0.024 * S],
      [L.rDish * 0.34, 0.036 * S],
      [0, 0.040 * S]
    ], lodSeg(18, 12));
    const flashLens = markNamedPart(makeMesh('clay_flash_lens', lensGeo, matLens, false));
    corePivot.add(flashLens);
    lensGeo.dispose();
  } else {
    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rDish * 0.72, 0],
      [L.rDish * 0.66, 0.018 * S],
      [L.rDish * 0.32, 0.024 * S],
      [0, 0.024 * S]
    ], lodSeg(18, 12)));
    const boss = markNamedPart(makeMesh('clay_center_boss', bossGeo, matDome));
    boss.position.set(0, L.dishFloorY, 0);
    spinPivot.add(boss);
    bossGeo.dispose();

    const bossRingGeo = new THREE.TorusGeometry(L.rDish * 0.48, 0.005 * S, 8, lodSeg(18, 12));
    bossRingGeo.rotateX(Math.PI * 0.5);
    const bossRing = makeMesh('clay_boss_ring', bossRingGeo, matHardware);
    bossRing.position.set(0, L.dishFloorY + 0.022 * S, 0);
    spinPivot.add(bossRing);
    bossRingGeo.dispose();
  }

  addSocket('top_stack', spinPivot, [0, L.domeH + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_impact']
  });
  addSocket('interior_socket', spinPivot, [0, L.innerBaseY, 0], [Math.PI, 0, 0], {
    accepts: ['vfx_trail', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_clay_disc',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}