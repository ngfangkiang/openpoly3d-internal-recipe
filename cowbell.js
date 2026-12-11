// Asset: cowbell | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: hinge_mechanism | Pivot: bottom-center
// Flared hollow brass cowbell on a rustic oak yoke with swinging clapper, leather strap & striker mallet.

export const meta = {
  id: 'cowbell',
  name: 'Alpine Brass Cowbell',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'acoustic_prop', 'customizable_colorway'],
  sceneTags: ['cowbell', 'bell', 'brass', 'alpine', 'camp', 'percussion', 'farm', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the hollow bell mouth around the clapper for chime VFX or hanging charms',
    top_stack: 'Top center of the wooden yoke beam for stacking lanterns, ribbons, or small props',
    slot_1: 'Right plinth cradle for resting a percussion striker mallet or camp tool'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alpine_brass',
      options: ['alpine_brass', 'forged_iron', 'copper_heritage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bellFlare: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.25,
      step: 0.05
    },
    hasLeatherStrap: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    swingAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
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
      label: 'Alpine Brass Cowbell',
      values: { colorway: 'alpine_brass', accentColor: '', bellFlare: 1.0, hasLeatherStrap: true, swingAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Iron Camp Bell',
      values: { colorway: 'forged_iron', accentColor: '', bellFlare: 0.85, hasLeatherStrap: false, swingAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Heritage Copper Bell',
      values: { colorway: 'copper_heritage', accentColor: '', bellFlare: 1.20, hasLeatherStrap: true, swingAmount: 0.4, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Watch Bell',
      values: { colorway: 'forged_iron', accentColor: '#FF9E2C', bellFlare: 1.05, hasLeatherStrap: true, swingAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Minimal Percussion Bell',
      values: { colorway: 'copper_heritage', accentColor: '#00E5FF', bellFlare: 1.15, hasLeatherStrap: false, swingAmount: -0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'camp_wooden_lantern_post',
    'rustic_farm_water_trough',
    'alpine_leather_backpack',
    'wooden_camp_signpost'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeTaperedTube, makeLatheProfile, makeStrutBetween,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alpine_brass', 'forged_iron', 'copper_heritage'], 'alpine_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bellFlare = clamp(options.bellFlare, 0.80, 1.25, 1.0);
  const hasLeatherStrap = options.hasLeatherStrap !== undefined ? Boolean(options.hasLeatherStrap) : true;
  const swingAmount = clamp(options.swingAmount, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bellFlare, hasLeatherStrap, swingAmount, nightMode, scale: scaleVal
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
    alpine_brass:    { bell: '#D4A24C', band: '#E8BE68', iron: '#3A414A', wood: '#8B5A32', woodDark: '#5E3A1E', leather: '#6B3420', gem: '#FF9E2C' },
    forged_iron:     { bell: '#5A6370', band: '#9AA6B5', iron: '#2A3038', wood: '#6E4A2E', woodDark: '#472E1B', leather: '#4A2C22', gem: '#00E5FF' },
    copper_heritage: { bell: '#C87246', band: '#E59B6B', iron: '#3D3532', wood: '#7C4B2A', woodDark: '#502F19', leather: '#7A2E2E', gem: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.alpine_brass;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const smooth = roleProfile.smoothness || 2.35;
  const plinthW = (0.48 * bellFlare + 0.18) * S;
  const plinthH = 0.054 * S;
  const plinthD = 0.30 * S;
  const stepH = 0.022 * S;
  const postW = 0.052 * S;
  const postH = 0.56 * S;
  const postX = plinthW * 0.5 - 0.064 * S;
  const yokeY = plinthH + postH - 0.024 * S;
  const yokeW = postX * 2 + 0.11 * S;
  const bellPivotY = yokeY - 0.020 * S;
  const bellTopY = -0.056 * S;
  const bellH = 0.295 * S;
  const bellTopW = 0.156 * bellFlare * S;
  const bellBotW = 0.278 * bellFlare * S;
  const bellTopD = 0.098 * S;
  const bellBotD = 0.172 * S;
  const wallT = 0.014 * S;
  const tiltZ = Math.atan2((bellBotD - bellTopD) * 0.5, bellH);
  const tiltX = Math.atan2((bellBotW - bellTopW) * 0.5, bellH);
  const clapperPivotY = bellTopY - 0.026 * S;
  const clapperLen = bellH + 0.012 * S;
  const rClapper = 0.030 * S;
  const rMedallion = 0.044 * S;
  const rRivet = 0.009 * S;

  const L = strictLayout({
    S, smooth, plinthW, plinthH, plinthD, stepH, postW, postH, postX,
    yokeY, yokeW, bellPivotY, bellTopY, bellH, bellTopW, bellBotW,
    bellTopD, bellBotD, wallT, tiltZ, tiltX, clapperPivotY, clapperLen,
    rClapper, rMedallion, rRivet
  });

  const matBell = makeMat('mat_cowbell_brass', 'metal_hardware', {
    color: pal.bell, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matBand = makeMat('mat_cowbell_band', 'secondary_trim', {
    color: pal.band, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_cowbell_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matWood = makeMat('mat_cowbell_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02
  });
  const matWoodDark = makeMat('mat_cowbell_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.72, metalness: 0.03
  });
  const matLeather = makeMat('mat_cowbell_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.68, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matGem = makeMat('mat_cowbell_gem', 'emissive_core', {
    color: gemHex, roughness: 0.14, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alpine_brass;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_cowbell_brass) matByName.mat_cowbell_brass.color.set(p.bell);
    if (matByName.mat_cowbell_band) matByName.mat_cowbell_band.color.set(p.band);
    if (matByName.mat_cowbell_iron) matByName.mat_cowbell_iron.color.set(p.iron);
    if (matByName.mat_cowbell_wood) matByName.mat_cowbell_wood.color.set(p.wood);
    if (matByName.mat_cowbell_wood_dark) matByName.mat_cowbell_wood_dark.color.set(p.woodDark);
    if (matByName.mat_cowbell_leather) matByName.mat_cowbell_leather.color.set(p.leather);
    if (matByName.mat_cowbell_gem) {
      matByName.mat_cowbell_gem.color.set(gHex);
      setDayEmissive(matByName.mat_cowbell_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_cowbell_gem, gHex, 1.35);
    }
  });

  // ---- Primary Stand: Stepped Oak Plinth, Tapered Yoke Posts & Crossbar ----
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.012 * S, 2, L.smooth, 0.96);
  const plinthMesh = markNamedPart(makeMesh('cowbell_plinth', plinthGeo, matWoodDark));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const stepGeo = makeRoundedBox(L.plinthW - 0.048 * S, L.stepH, L.plinthD - 0.048 * S, 0.008 * S, 2, L.smooth);
  const stepMesh = makeMesh('cowbell_plinth_step', stepGeo, matWood);
  stepMesh.position.set(0, L.plinthH + L.stepH * 0.5, 0);
  animGroup.add(stepMesh);
  stepGeo.dispose();

  const postGeo = makeRoundedBox(L.postW, L.postH, L.postW * 1.15, 0.010 * S, 2, L.smooth, 0.86);
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.24, 0.026 * S, L.postW * 1.36, 0.007 * S, 1, 3.0));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.056 * S, 0.068 * S, 0.008 * S, 1, 3.0));
  for (const [idx, sx] of [-1, 1].entries()) {
    const tag = sx > 0 ? 'l' : 'r';
    const post = markNamedPart(makeMesh(`yoke_post_${tag}`, postGeo, matWood));
    post.position.set(sx * L.postX, L.plinthH + L.postH * 0.5 - 0.012 * S, 0);
    animGroup.add(post);

    const baseCollar = makeMesh(`yoke_base_collar_${tag}`, collarGeo, matIron);
    baseCollar.position.set(sx * L.postX, L.plinthH + L.stepH + 0.010 * S, 0);
    animGroup.add(baseCollar);

    makeStrutBetween(
      `yoke_brace_${tag}`,
      [sx * (L.postX - 0.088 * S), L.plinthH + L.stepH - 0.006 * S, 0],
      [sx * (L.postX - 0.010 * S), L.plinthH + L.stepH + 0.095 * S, 0],
      [0.014 * S, 0.012 * S],
      matWoodDark,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );

    const endCap = makeMesh(`yoke_end_cap_${tag}`, capGeo, matIron);
    endCap.position.set(sx * (L.yokeW * 0.5 - 0.010 * S), L.yokeY, 0);
    animGroup.add(endCap);
    void idx;
  }
  postGeo.dispose(); collarGeo.dispose(); capGeo.dispose();

  const yokeGeo = makeRoundedBox(L.yokeW, 0.048 * S, 0.058 * S, 0.012 * S, 2, L.smooth);
  const yokeMesh = markNamedPart(makeMesh('yoke_crossbar', yokeGeo, matWoodDark));
  yokeMesh.position.set(0, L.yokeY, 0);
  animGroup.add(yokeMesh);
  yokeGeo.dispose();

  // ---- Swinging Bell Pivot (Zeroed Rest Pose) ----
  const bellPivot = markNamedPart(mountPivotAtLocal('bell_pivot', animGroup, [0, L.bellPivotY, 0], {
    role: 'bell_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-28, 28] }
  }));
  const bellOffset = makeOffsetGroup(bellPivot, 'bell_swing_offset', { rot: [swingAmount * 0.28, 0, 0] });

  // Forged iron bail loop connecting crossbar to bell crown
  const bailPts = [
    [-0.036 * S, L.bellTopY - 0.008 * S, 0],
    [-0.044 * S, -0.022 * S, 0],
    [-0.024 * S, 0.012 * S, 0],
    [0, 0.018 * S, 0],
    [0.024 * S, 0.012 * S, 0],
    [0.044 * S, -0.022 * S, 0],
    [0.036 * S, L.bellTopY - 0.008 * S, 0]
  ];
  const bailGeo = bakeConvexEdgeHighlight(makeTaperedTube(bailPts, 0.010 * S, 14, 8, { profile: 'round' }));
  const bailMesh = markNamedPart(makeMesh('cowbell_suspension_bail', bailGeo, matIron));
  bellOffset.add(bailMesh);
  bailGeo.dispose();

  // ---- Hollow Flared Trapezoidal Cowbell Body ----
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bellTopW + 0.016 * S, 0.032 * S, L.bellTopD + 0.016 * S, 0.011 * S, 2, L.smooth
  ));
  const crownMesh = markNamedPart(makeMesh('cowbell_crown', crownGeo, matBell));
  crownMesh.position.set(0, L.bellTopY - 0.014 * S, 0);
  bellOffset.add(crownMesh);
  crownGeo.dispose();

  const fbPoly = [
    [-L.bellTopW * 0.5, L.bellH * 0.5],
    [L.bellTopW * 0.5, L.bellH * 0.5],
    [L.bellBotW * 0.5, -L.bellH * 0.5],
    [-L.bellBotW * 0.5, -L.bellH * 0.5]
  ];
  const fbWallGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(fbPoly, L.wallT, 0.004 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const midZ = (L.bellTopD + L.bellBotD) * 0.25;
  const bellMidY = L.bellTopY - L.bellH * 0.5;

  const frontWall = markNamedPart(makeMesh('cowbell_wall_front', fbWallGeo, matBell));
  frontWall.position.set(0, bellMidY, midZ);
  frontWall.rotation.x = -L.tiltZ;
  bellOffset.add(frontWall);

  const backWall = makeMesh('cowbell_wall_back', fbWallGeo, matBell);
  backWall.position.set(0, bellMidY, -midZ);
  backWall.rotation.x = L.tiltZ;
  bellOffset.add(backWall);
  fbWallGeo.dispose();

  const sidePoly = [
    [-L.bellTopD * 0.5, L.bellH * 0.5],
    [L.bellTopD * 0.5, L.bellH * 0.5],
    [L.bellBotD * 0.5, -L.bellH * 0.5],
    [-L.bellBotD * 0.5, -L.bellH * 0.5]
  ];
  const sideWallGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sidePoly, L.wallT, 0.004 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const midX = (L.bellTopW + L.bellBotW) * 0.25;

  const leftWall = makeMesh('cowbell_wall_l', sideWallGeo, matBell);
  leftWall.position.set(midX, bellMidY, 0);
  leftWall.rotation.z = L.tiltX;
  bellOffset.add(leftWall);

  const rightWall = makeMesh('cowbell_wall_r', sideWallGeo, matBell);
  rightWall.position.set(-midX, bellMidY, 0);
  rightWall.rotation.z = -L.tiltX;
  bellOffset.add(rightWall);
  sideWallGeo.dispose();

  // 4 Forged Corner Weld Seam Ribs (seals trapezoidal wall joints cleanly)
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const seamPts = [
        [sx * L.bellTopW * 0.5, L.bellTopY - 0.010 * S, sz * L.bellTopD * 0.5],
        [sx * midX, bellMidY, sz * midZ],
        [sx * L.bellBotW * 0.5, L.bellTopY - L.bellH, sz * L.bellBotD * 0.5]
      ];
      const seamGeo = bakeConvexEdgeHighlight(makeTaperedTube(seamPts, [0.010 * S, 0.011 * S, 0.012 * S], 8, 8, { profile: 'round' }));
      const seam = makeMesh(`cowbell_seam_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, seamGeo, matBand);
      bellOffset.add(seam);
      seamGeo.dispose();
    }
  }

  // Rolled Brass Mouth Lip & Mid-Body Embossed Trim Ring
  const mouthY = L.bellTopY - L.bellH;
  const mouthHw = L.bellBotW * 0.5;
  const mouthHd = L.bellBotD * 0.5;
  const lipPts = [
    [-mouthHw * 0.88, mouthY, mouthHd],
    [mouthHw * 0.88, mouthY, mouthHd],
    [mouthHw, mouthY, mouthHd * 0.72],
    [mouthHw, mouthY, -mouthHd * 0.72],
    [mouthHw * 0.88, mouthY, -mouthHd],
    [-mouthHw * 0.88, mouthY, -mouthHd],
    [-mouthHw, mouthY, -mouthHd * 0.72],
    [-mouthHw, mouthY, mouthHd * 0.72]
  ];
  const lipGeo = bakeConvexEdgeHighlight(makeTaperedTube(lipPts, 0.013 * S, 24, 8, { closed: true, profile: 'round' }));
  const lipMesh = markNamedPart(makeMesh('cowbell_mouth_lip', lipGeo, matBand));
  bellOffset.add(lipMesh);
  lipGeo.dispose();

  const bandT = 0.62;
  const bandY = L.bellTopY - L.bellH * bandT;
  const bandHw = (L.bellTopW + (L.bellBotW - L.bellTopW) * bandT) * 0.5 + 0.008 * S;
  const bandHd = (L.bellTopD + (L.bellBotD - L.bellTopD) * bandT) * 0.5 + 0.008 * S;
  const bandPts = [
    [-bandHw * 0.90, bandY, bandHd],
    [bandHw * 0.90, bandY, bandHd],
    [bandHw, bandY, bandHd * 0.74],
    [bandHw, bandY, -bandHd * 0.74],
    [bandHw * 0.90, bandY, -bandHd],
    [-bandHw * 0.90, bandY, -bandHd],
    [-bandHw, bandY, -bandHd * 0.74],
    [-bandHw, bandY, bandHd * 0.74]
  ];
  const bandGeo = bakeConvexEdgeHighlight(makeTaperedTube(bandPts, 0.0085 * S, 24, 8, { closed: true, profile: 'strap', aspect: 1.4 }));
  const bandMesh = makeMesh('cowbell_mid_band', bandGeo, matBand);
  bellOffset.add(bandMesh);
  bandGeo.dispose();

  // ---- Front Alpine Medallion + Circle-Clipped Crest Decal + Night Chime Gem ----
  const medallionGroup = makeGroup('cowbell_front_medallion_group');
  medallionGroup.position.set(0, L.bellTopY - L.bellH * 0.34, L.bellTopD * 0.5 + (L.bellBotD - L.bellTopD) * 0.5 * 0.34 + 0.008 * S);
  medallionGroup.rotation.x = -L.tiltZ;
  bellOffset.add(medallionGroup);

  const medPts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    medPts.push([Math.cos(a) * L.rMedallion, Math.sin(a) * L.rMedallion]);
  }
  const medGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(medPts, 0.012 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 }));
  const medMesh = markNamedPart(makeMesh('cowbell_front_medallion', medGeo, matBand));
  medallionGroup.add(medMesh);
  medGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_cowbell_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#3B2512';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E8BE68';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 8, 0, Math.PI * 2);
    ctx2d.stroke();
    // Stylized alpine peak motif
    ctx2d.fillStyle = '#F2D28B';
    ctx2d.beginPath();
    ctx2d.moveTo(cx - 46, cy + 28);
    ctx2d.lineTo(cx - 12, cy - 26);
    ctx2d.lineTo(cx + 8, cy + 2);
    ctx2d.lineTo(cx + 22, cy - 16);
    ctx2d.lineTo(cx + 48, cy + 28);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ALPS', cx, cy + 56, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.25 });

  mountSurfaceDecal('cowbell_crest_decal', medMesh, matCrestDecal, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: medallionGroup
  });

  // Localized night-glowing faceted chime gem at crown front clasp
  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)));
  const chimeGem = markNamedPart(makeMesh('cowbell_crown_gem', gemGeo, matGem, false));
  chimeGem.position.set(0, L.bellTopY - 0.014 * S, L.bellTopD * 0.5 + 0.014 * S);
  bellOffset.add(chimeGem);
  gemGeo.dispose();

  // Rear riveted maker's plate for back_34 polish
  const rearPlateGroup = makeGroup('cowbell_rear_plate_group');
  rearPlateGroup.position.set(0, L.bellTopY - L.bellH * 0.36, -(L.bellTopD * 0.5 + (L.bellBotD - L.bellTopD) * 0.5 * 0.36 + 0.008 * S));
  rearPlateGroup.rotation.x = L.tiltZ;
  bellOffset.add(rearPlateGroup);

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.042 * S, 0.010 * S, 0.004 * S, 1, 3.0));
  const rearPlate = makeMesh('cowbell_rear_stamp_plate', rearPlateGeo, matIron);
  rearPlateGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    const rv = makeMesh(`cowbell_rear_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBand);
    rv.position.set(sx * 0.024 * S, 0, -0.006 * S);
    rearPlateGroup.add(rv);
  }

  // ---- Swinging Clapper Mechanism (lever_pivot — hinge_mechanism SSOT) ----
  const clapperPivot = markNamedPart(mountPivotAtLocal('lever_pivot', bellOffset, [0, L.clapperPivotY, 0], {
    role: 'clapper_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-24, 24], z: [-18, 18] },
    defaultOpenRatio: Math.abs(swingAmount)
  }));
  const clapperOffset = makeOffsetGroup(clapperPivot, 'clapper_swing_offset', { rot: [swingAmount * 0.38, 0, 0] });

  const eyeLoop = makeMesh('clapper_eye_loop', new THREE.TorusGeometry(0.016 * S, 0.005 * S, 8, 12), matIron);
  eyeLoop.position.set(0, 0.002 * S, 0);
  clapperOffset.add(eyeLoop);

  const rodGeo = makeLatheProfile([
    [0, -L.clapperLen + 0.020 * S],
    [0.009 * S, -L.clapperLen + 0.020 * S],
    [0.008 * S, -L.clapperLen * 0.45],
    [0.006 * S, -0.012 * S],
    [0, -0.012 * S]
  ], 10);
  const clapperRod = makeMesh('clapper_rod', rodGeo, matIron);
  clapperOffset.add(clapperRod);
  rodGeo.dispose();

  const bobGeo = makeLatheProfile([
    [0, -L.clapperLen - L.rClapper],
    [L.rClapper * 0.65, -L.clapperLen - L.rClapper * 0.82],
    [L.rClapper, -L.clapperLen - L.rClapper * 0.15],
    [L.rClapper * 0.92, -L.clapperLen + L.rClapper * 0.45],
    [L.rClapper * 0.45, -L.clapperLen + L.rClapper * 0.88],
    [0, -L.clapperLen + L.rClapper * 0.95]
  ], 14);
  const clapperBob = markNamedPart(makeMesh('clapper_striker_bob', bobGeo, matBand));
  clapperOffset.add(clapperBob);
  bobGeo.dispose();

  // ---- Optional Structure: Leather Collar Strap, Buckle & Hardwood Striker Mallet ----
  if (hasLeatherStrap) {
    // Wide leather collar loop wrapping over yoke crossbar and through bell bail
    const strapLoopPts = [
      [0, L.bellTopY + 0.012 * S, 0.022 * S],
      [0, -0.008 * S, 0.044 * S],
      [0, 0.048 * S, 0.036 * S],
      [0, 0.056 * S, 0],
      [0, 0.048 * S, -0.036 * S],
      [0, -0.008 * S, -0.044 * S],
      [0, L.bellTopY + 0.012 * S, -0.022 * S]
    ];
    const strapGeo = makeTaperedTube(strapLoopPts, 0.016 * S, 18, 8, {
      profile: 'strap', aspect: 2.8, normalHint: [1, 0, 0]
    });
    const strapMesh = markNamedPart(makeMesh('cowbell_leather_strap', strapGeo, matLeather));
    bellOffset.add(strapMesh);
    strapGeo.dispose();

    // Brass collar buckle frame & keeper on the upper-left side of the strap
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.038 * S, 0.014 * S, 0.005 * S, 1, 3.0));
    const buckle = markNamedPart(makeMesh('strap_brass_buckle', buckleGeo, matBand));
    buckle.position.set(0, 0.012 * S, 0.046 * S);
    bellOffset.add(buckle);
    buckleGeo.dispose();

    const keeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 3.0));
    const keeper = makeMesh('strap_brass_keeper', keeperGeo, matBand);
    keeper.position.set(0, -0.018 * S, 0.042 * S);
    bellOffset.add(keeper);
    keeperGeo.dispose();

    for (const [ri, rx, ry, rz] of [
      [1, -0.016, 0.034, 0.044],
      [2,  0.016, 0.034, 0.044],
      [3, -0.016, 0.034, -0.044],
      [4,  0.016, 0.034, -0.044]
    ]) {
      const stud = makeMesh(`strap_stud_${ri}`, rivetGeo, matBand);
      stud.position.set(rx * S, ry * S, rz * S);
      bellOffset.add(stud);
    }

    // Asymmetric hero accent: Turned hardwood striker mallet resting on front-right plinth cradle
    const cradleX = -L.postX + 0.045 * S;
    const cradleZ = L.plinthD * 0.5 - 0.042 * S;
    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.028 * S, 0.034 * S, 0.005 * S, 1, 2.8));
    for (const [ci, dx] of [[1, -0.055 * S], [2, 0.055 * S]]) {
      const hook = makeMesh(`mallet_cradle_${ci}`, cradleGeo, matIron);
      hook.position.set(cradleX + dx, L.plinthH + L.stepH + 0.010 * S, cradleZ);
      animGroup.add(hook);
    }
    cradleGeo.dispose();

    const malletGeo = makeLatheProfile([
      [0, -0.115 * S],
      [0.011 * S, -0.112 * S],
      [0.013 * S, -0.095 * S],
      [0.009 * S, -0.065 * S],
      [0.009 * S, 0.052 * S],
      [0.022 * S, 0.060 * S],
      [0.024 * S, 0.088 * S],
      [0.020 * S, 0.112 * S],
      [0, 0.116 * S]
    ], 14);
    const mallet = markNamedPart(makeMesh('cowbell_striker_mallet', malletGeo, matWoodDark));
    mallet.position.set(cradleX, L.plinthH + L.stepH + 0.024 * S, cradleZ);
    mallet.rotation.z = -Math.PI * 0.5;
    mallet.rotation.y = 0.08;
    animGroup.add(mallet);
    malletGeo.dispose();
  }
  rivetGeo.dispose();

  // ---- Standard Sockets & Colliders ----
  addSocket('interior_socket', bellOffset, [0, L.bellTopY - L.bellH * 0.72, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.yokeY + 0.026 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.postX + 0.045 * S, L.plinthH + L.stepH + 0.026 * S, L.plinthD * 0.5 - 0.042 * S], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_cowbell_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(bellOffset, {
    name: 'col_cowbell_body',
    type: 'box',
    parentNode: bellOffset,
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