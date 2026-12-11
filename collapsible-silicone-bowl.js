// Asset: collapsible_silicone_bowl | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Collapsible accordion silicone camp bowl with prismatic fold slide, hinged snap-on lid, and optional carabiner clip.

export const meta = {
  id: 'collapsible_silicone_bowl',
  name: 'Collapsible Silicone Bowl',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'openable_container',
    'collapsible_accordion',
    'customizable_colorway'
  ],
  sceneTags: ['camping', 'outdoor', 'silicone', 'bowl', 'cookware', 'portable', 'gear'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow silicone bowl cavity for food, soup, or small camp items',
    top_stack: 'Top center of closed snap-on lid for stacking camp mugs or small gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alpine_teal',
      options: ['alpine_teal', 'campfire_coral', 'forest_moss', 'midnight_slate']
    },
    bowlDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.44,
      step: 0.02
    },
    tierCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasCarabinerClip: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    collapseRatio: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
    }
  },
  presets: {
    default_hero: {
      label: 'Alpine Teal Camp Bowl',
      values: {
        colorway: 'alpine_teal',
        bowlDiameter: 0.34,
        tierCount: 3,
        hasCarabinerClip: true,
        collapseRatio: 0.0,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Flat-Packed Pocket Bowl',
      values: {
        colorway: 'midnight_slate',
        bowlDiameter: 0.26,
        tierCount: 2,
        hasCarabinerClip: false,
        collapseRatio: 1.0,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Deep Family Camp Bowl',
      values: {
        colorway: 'campfire_coral',
        bowlDiameter: 0.44,
        tierCount: 4,
        hasCarabinerClip: true,
        collapseRatio: 0.0,
        openAmount: 0.65,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Trail Glow Bowl',
      values: {
        colorway: 'forest_moss',
        bowlDiameter: 0.36,
        tierCount: 3,
        hasCarabinerClip: true,
        collapseRatio: 0.0,
        openAmount: 0.45,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Wide Half-Fold Prep Dish',
      values: {
        colorway: 'campfire_coral',
        bowlDiameter: 0.40,
        tierCount: 2,
        hasCarabinerClip: false,
        collapseRatio: 0.5,
        openAmount: 0.25,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'titanium_camp_spork',
    'insulated_trail_thermos',
    'foldable_camp_stove',
    'enamel_campfire_mug'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, lodSeg, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(
    options.colorway,
    ['alpine_teal', 'campfire_coral', 'forest_moss', 'midnight_slate'],
    'alpine_teal'
  );
  const bowlDiameter = clamp(options.bowlDiameter, 0.26, 0.44, 0.34);
  const tierCount = clampInt(options.tierCount, 2, 4, 3);
  const hasCarabinerClip = options.hasCarabinerClip !== undefined ? Boolean(options.hasCarabinerClip) : true;
  const collapseRatio = clamp(options.collapseRatio, 0.0, 1.0, 0.0);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway,
    bowlDiameter,
    tierCount,
    hasCarabinerClip,
    collapseRatio,
    openAmount,
    nightMode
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
    alpine_teal: {
      silicone: '#2E9E95',
      siliconeRib: '#237B74',
      rim: '#F2EADF',
      rubber: '#383F47',
      steel: '#BCC6D0',
      carabiner: '#E07A3B',
      glow: '#00E5FF',
      badgeBg: '#1D4D4A'
    },
    campfire_coral: {
      silicone: '#E06348',
      siliconeRib: '#B84A33',
      rim: '#EAE4D3',
      rubber: '#3B342E',
      steel: '#B8C2CC',
      carabiner: '#3B8C5A',
      glow: '#FF9E2C',
      badgeBg: '#5C271C'
    },
    forest_moss: {
      silicone: '#4A8C5C',
      siliconeRib: '#356B44',
      rim: '#E8DEC8',
      rubber: '#363D44',
      steel: '#B6C0CA',
      carabiner: '#D4A24C',
      glow: '#7CFF6B',
      badgeBg: '#23452C'
    },
    midnight_slate: {
      silicone: '#435A75',
      siliconeRib: '#304257',
      rim: '#DCE4EC',
      rubber: '#2A3038',
      steel: '#C2CCD6',
      carabiner: '#C93B4B',
      glow: '#00E5FF',
      badgeBg: '#1E2A38'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.alpine_teal;

  const S = bowlDiameter / 0.34;
  const rRimOuter = bowlDiameter * 0.5;
  const rRimInner = rRimOuter - 0.018 * S;
  const rBaseOuter = rRimOuter * 0.66;
  const rBaseInner = rBaseOuter - 0.014 * S;
  const baseH = 0.022 * S;
  const wallThick = 0.010 * S;
  const expandedTierH = 0.036 * S;
  const collapsedTierH = 0.008 * S;
  const expandedBodyH = tierCount * expandedTierH;
  const collapsedBodyH = tierCount * collapsedTierH;
  const maxCollapseDrop = expandedBodyH - collapsedBodyH;
  const currentBodyH = expandedBodyH - collapseRatio * maxCollapseDrop;
  const rimH = 0.024 * S;
  const expandedRimY = baseH + expandedBodyH + rimH * 0.5;
  const currentRimBotY = baseH + currentBodyH;
  const innerFloorY = baseH + 0.006 * S;
  const lidCenterZ = rRimOuter + 0.006 * S;
  const lidH = 0.022 * S;
  const lidTopY = lidH - 0.004 * S;
  const rLidCap = rRimOuter * 0.66;
  const latheSeg = lodSeg(28, 16);
  const smoothVal = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S,
    rRimOuter,
    rRimInner,
    rBaseOuter,
    rBaseInner,
    baseH,
    wallThick,
    expandedBodyH,
    collapsedBodyH,
    maxCollapseDrop,
    currentBodyH,
    rimH,
    expandedRimY,
    currentRimBotY,
    innerFloorY,
    lidCenterZ,
    lidH,
    lidTopY,
    rLidCap,
    latheSeg,
    smoothVal,
    tierCount,
    hasCarabinerClip
  });

  const matSilicone = makeMat('mat_bowl_silicone', 'primary_surface', {
    color: pal.silicone,
    roughness: 0.62,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.24,
    aoMode: 'warm',
    weathering: roleProfile.weatheringPreset
  });
  const matSiliconeRib = makeMat('mat_bowl_silicone_rib', 'secondary_trim', {
    color: pal.siliconeRib,
    roughness: 0.50,
    metalness: 0.03,
    aoMode: 'warm'
  });
  const matRim = makeMat('mat_bowl_rim', 'secondary_trim', {
    color: pal.rim,
    roughness: 0.42,
    metalness: 0.04,
    aoMode: 'warm'
  });
  const matRubber = makeMat('mat_bowl_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.32
  });
  const matSteel = makeMat('mat_bowl_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matCarabiner = makeMat('mat_bowl_carabiner', 'metal_hardware', {
    color: pal.carabiner,
    roughness: 0.30,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matGlow = makeMat('mat_bowl_glow', 'emissive_core', {
    color: pal.glow,
    roughness: 0.16,
    metalness: 0.10,
    emissive: pal.glow,
    emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: pal.glow,
    dayEmissiveIntensity: 0.14,
    nightEmissive: pal.glow,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alpine_teal;
    if (matByName.mat_bowl_silicone) matByName.mat_bowl_silicone.color.set(p.silicone);
    if (matByName.mat_bowl_silicone_rib) matByName.mat_bowl_silicone_rib.color.set(p.siliconeRib);
    if (matByName.mat_bowl_rim) matByName.mat_bowl_rim.color.set(p.rim);
    if (matByName.mat_bowl_rubber) matByName.mat_bowl_rubber.color.set(p.rubber);
    if (matByName.mat_bowl_steel) matByName.mat_bowl_steel.color.set(p.steel);
    if (matByName.mat_bowl_carabiner) matByName.mat_bowl_carabiner.color.set(p.carabiner);
    if (matByName.mat_bowl_glow) {
      matByName.mat_bowl_glow.color.set(p.glow);
      setDayEmissive(matByName.mat_bowl_glow, p.glow, 0.14);
      setNightEmissive(matByName.mat_bowl_glow, p.glow, 1.45);
    }
  });

  // 1. Rigid Base Plinth & Anti-Slip Foot Assembly
  const basePlinthGeo = makeLatheProfile([
    [0, 0.004 * S],
    [L.rBaseOuter - 0.008 * S, 0.004 * S],
    [L.rBaseOuter, 0.010 * S],
    [L.rBaseOuter + 0.003 * S, L.baseH - 0.004 * S],
    [L.rBaseOuter - 0.004 * S, L.baseH],
    [0, L.baseH]
  ], L.latheSeg);
  const basePlinth = markNamedPart(makeMesh('bowl_base_plinth', basePlinthGeo, matRim));
  animGroup.add(basePlinth);
  basePlinthGeo.dispose();

  const footRingGeo = makeLatheProfile([
    [L.rBaseInner - 0.006 * S, 0],
    [L.rBaseOuter + 0.005 * S, 0],
    [L.rBaseOuter + 0.008 * S, 0.005 * S],
    [L.rBaseOuter + 0.005 * S, 0.011 * S],
    [L.rBaseInner - 0.004 * S, 0.011 * S],
    [L.rBaseInner - 0.006 * S, 0]
  ], L.latheSeg);
  const footRing = markNamedPart(makeMesh('bowl_base_foot_ring', footRingGeo, matRubber));
  animGroup.add(footRing);
  footRingGeo.dispose();

  const nubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.012 * S, 0.014 * S, 0.004 * S, 2, L.smoothVal));
  for (const [idx, ang] of [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5].entries()) {
    const nub = makeMesh(`bowl_base_grip_nub_${idx + 1}`, nubGeo, matRubber);
    nub.position.set(
      Math.sin(ang) * (L.rBaseOuter + 0.003 * S),
      0.011 * S,
      Math.cos(ang) * (L.rBaseOuter + 0.003 * S)
    );
    nub.rotation.y = ang;
    animGroup.add(nub);
  }
  nubGeo.dispose();

  const floorBadgeGeo = makeLatheProfile([
    [0, L.innerFloorY],
    [L.rBaseInner * 0.58, L.innerFloorY],
    [L.rBaseInner * 0.56, L.innerFloorY + 0.005 * S],
    [0, L.innerFloorY + 0.005 * S]
  ], lodSeg(24, 14));
  const floorBadge = markNamedPart(makeMesh('bowl_base_heat_badge', floorBadgeGeo, matSteel));
  animGroup.add(floorBadge);
  floorBadgeGeo.dispose();

  const matFloorDecal = makeCanvasDecal('mat_bowl_floor_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#4A5868';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.39, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#334150';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.28, h * 0.62);
    ctx2d.lineTo(w * 0.44, h * 0.36);
    ctx2d.lineTo(w * 0.56, h * 0.52);
    ctx2d.lineTo(w * 0.66, h * 0.40);
    ctx2d.lineTo(w * 0.76, h * 0.62);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BPA FREE', w * 0.5, h * 0.78, w * 0.65);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.35 });
  const floorDecalDiam = L.rBaseInner * 0.56 * 1.72;
  mountSurfaceDecal('bowl_floor_emblem_decal', floorBadge, matFloorDecal, [floorDecalDiam, floorDecalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Collapsible Accordion Silicone Bellows Body
  const bellowsPairs = [];
  const pleatMidpoints = [];
  bellowsPairs.push([0, L.baseH - 0.006 * S]);
  bellowsPairs.push([L.rBaseOuter - 0.008 * S, L.baseH - 0.006 * S]);
  bellowsPairs.push([L.rBaseOuter - 0.004 * S, L.baseH]);

  for (let i = 0; i < L.tierCount; i++) {
    const t0 = i / L.tierCount;
    const t1 = (i + 1) / L.tierCount;
    const r0 = L.rBaseOuter + (L.rRimInner - L.rBaseOuter) * t0;
    const r1 = L.rBaseOuter + (L.rRimInner - L.rBaseOuter) * t1;
    const y0 = L.baseH + L.currentBodyH * t0;
    const y1 = L.baseH + L.currentBodyH * t1;
    const yMid = (y0 + y1) * 0.5;
    const rPeak = (r0 + r1) * 0.5 + 0.009 * S * (1 - collapseRatio * 0.55);
    const rValley = r1 - 0.004 * S * (1 - collapseRatio * 0.5);
    bellowsPairs.push([rPeak, yMid]);
    bellowsPairs.push([rValley, y1]);
    pleatMidpoints.push({ idx: i + 1, rPeak, yMid, r0, r1, y0, y1, rValley });
  }

  const bellowsTopY = L.currentRimBotY + 0.008 * S;
  bellowsPairs.push([L.rRimInner, bellowsTopY]);
  bellowsPairs.push([L.rRimInner - L.wallThick, bellowsTopY]);

  for (let i = pleatMidpoints.length - 1; i >= 0; i--) {
    const p = pleatMidpoints[i];
    bellowsPairs.push([p.rValley - L.wallThick, p.y1]);
    bellowsPairs.push([p.rPeak - L.wallThick, p.yMid]);
    bellowsPairs.push([p.r0 - L.wallThick, p.y0]);
  }

  bellowsPairs.push([L.rBaseInner - L.wallThick, L.innerFloorY]);
  bellowsPairs.push([0, L.innerFloorY]);

  const bellowsGeo = makeLatheProfile(bellowsPairs, L.latheSeg);
  const bellowsMesh = markNamedPart(makeMesh('silicone_bellows_body', bellowsGeo, matSilicone));
  animGroup.add(bellowsMesh);
  bellowsGeo.dispose();

  for (const p of pleatMidpoints) {
    const ribGeo = new THREE.TorusGeometry(p.rPeak + 0.0012 * S, 0.0040 * S, 8, L.latheSeg);
    const ribMesh = makeMesh(`silicone_pleat_rib_${p.idx}`, ribGeo, matSiliconeRib);
    ribMesh.rotation.x = Math.PI * 0.5;
    ribMesh.position.set(0, p.yMid, 0);
    animGroup.add(ribMesh);
    ribGeo.dispose();
  }

  // 3. Prismatic Slide Rim Assembly
  const rimCollapsePivot = markNamedPart(mountPivotAtLocal('rim_collapse_pivot', animGroup, [0, L.expandedRimY, 0], {
    role: 'bowl_collapse_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-L.maxCollapseDrop, 0] },
    defaultOpenRatio: collapseRatio
  }));
  const rimCollapseOffset = makeOffsetGroup(rimCollapsePivot, 'rim_collapse_offset', {
    pos: [0, -collapseRatio * L.maxCollapseDrop, 0]
  });

  const rimGeo = makeLatheProfile([
    [L.rRimInner - 0.008 * S, -L.rimH * 0.5],
    [L.rRimOuter, -L.rimH * 0.5],
    [L.rRimOuter + 0.004 * S, -L.rimH * 0.2],
    [L.rRimOuter + 0.004 * S, L.rimH * 0.35],
    [L.rRimOuter - 0.004 * S, L.rimH * 0.5],
    [L.rRimInner - 0.004 * S, L.rimH * 0.5],
    [L.rRimInner - 0.010 * S, L.rimH * 0.25],
    [L.rRimInner - 0.010 * S, -L.rimH * 0.35],
    [L.rRimInner - 0.008 * S, -L.rimH * 0.5]
  ], L.latheSeg);
  const rimMesh = markNamedPart(makeMesh('bowl_rigid_rim', rimGeo, matRim));
  rimCollapseOffset.add(rimMesh);
  rimGeo.dispose();

  const metalBandGeo = makeLatheProfile([
    [L.rRimOuter + 0.002 * S, -L.rimH * 0.26],
    [L.rRimOuter + 0.008 * S, -L.rimH * 0.22],
    [L.rRimOuter + 0.008 * S, L.rimH * 0.22],
    [L.rRimOuter + 0.002 * S, L.rimH * 0.26],
    [L.rRimOuter + 0.002 * S, -L.rimH * 0.26]
  ], L.latheSeg);
  const metalBand = markNamedPart(makeMesh('bowl_rim_metal_band', metalBandGeo, matSteel));
  rimCollapseOffset.add(metalBand);
  metalBandGeo.dispose();

  const frontBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, L.rimH * 1.18, 0.026 * S, 0.006 * S, 2, L.smoothVal));
  const frontBoss = markNamedPart(makeMesh('bowl_front_latch_boss', frontBossGeo, matRim));
  frontBoss.position.set(0, -0.002 * S, L.rRimOuter + 0.006 * S);
  rimCollapseOffset.add(frontBoss);
  frontBossGeo.dispose();

  const glowStripGeo = makeRoundedBox(0.044 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.5);
  const glowStrip = markNamedPart(makeMesh('bowl_front_glow_strip', glowStripGeo, matGlow, false));
  glowStrip.position.set(0, -L.rimH * 0.36, L.rRimOuter + 0.017 * S);
  rimCollapseOffset.add(glowStrip);
  glowStripGeo.dispose();

  const matFrontBadge = makeCanvasDecal('mat_bowl_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2EADF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#F2EADF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FOLD-X', w * 0.5, h * 0.64, w - 20);
  }, { width: 192, height: 64, roughness: 0.35, metalness: 0.15 });
  mountSurfaceDecal('bowl_front_badge_decal', frontBoss, matFrontBadge, [0.056 * S, 0.014 * S], {
    face: '+z',
    offsetUV: [0, 0.004 * S],
    surfaceOffset: 0.0045 * S,
    parent: rimCollapseOffset
  });

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.rimH * 0.92, 0.024 * S, 0.005 * S, 2, L.smoothVal));
  const hingeKnuckle = markNamedPart(makeMesh('bowl_rear_hinge_knuckle', hingeKnuckleGeo, matRim));
  hingeKnuckle.position.set(0, 0.002 * S, -(L.rRimOuter + 0.004 * S));
  rimCollapseOffset.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.0048 * S, 0.0048 * S, 0.078 * S, 10);
  const hingePin = makeMesh('bowl_rear_hinge_pin', hingePinGeo, matSteel);
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.rimH * 0.5, -L.lidCenterZ);
  rimCollapseOffset.add(hingePin);
  hingePinGeo.dispose();

  // Asymmetric Side Hang Ear (+X) & Opposite Thumb Grip (-X)
  const earShape = [
    [-0.014 * S, -0.026 * S],
    [0.036 * S, -0.020 * S],
    [0.046 * S, 0],
    [0.036 * S, 0.020 * S],
    [-0.014 * S, 0.026 * S]
  ];
  const earHole = [];
  const rEarHole = 0.010 * S;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    earHole.push([0.022 * S + Math.cos(a) * rEarHole, Math.sin(a) * rEarHole]);
  }
  const hangEarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(earShape, 0.014 * S, 0.003 * S, {
    axis: 'y',
    cornerRadius: 0.006 * S,
    bevelSegments: 2,
    holes: [earHole]
  }));
  const hangEar = markNamedPart(makeMesh('bowl_side_hang_ear', hangEarGeo, matRim));
  hangEar.position.set(L.rRimOuter + 0.002 * S, 0.002 * S, 0);
  rimCollapseOffset.add(hangEar);
  hangEarGeo.dispose();

  const thumbRestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.rimH * 0.86, 0.068 * S, 0.006 * S, 2, L.smoothVal));
  const thumbRest = markNamedPart(makeMesh('bowl_side_thumb_grip', thumbRestGeo, matRubber));
  thumbRest.position.set(-(L.rRimOuter + 0.004 * S), 0, 0);
  rimCollapseOffset.add(thumbRest);
  thumbRestGeo.dispose();

  if (L.hasCarabinerClip) {
    const carabinerPivot = markNamedPart(mountPivotAtLocal('carabiner_pivot', rimCollapseOffset, [L.rRimOuter + 0.024 * S, 0.002 * S, 0], {
      role: 'carabiner_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-45, 45] }
    }));
    const carabinerOffset = makeOffsetGroup(carabinerPivot, 'carabiner_hang_offset', { rot: [0, 0, -0.22] });

    const cPts = [
      [0, 0, -0.004 * S],
      [0.028 * S, -0.004 * S, -0.006 * S],
      [0.056 * S, -0.018 * S, -0.002 * S],
      [0.058 * S, -0.036 * S, 0.002 * S],
      [0.028 * S, -0.044 * S, 0.005 * S],
      [0.002 * S, -0.028 * S, 0.004 * S]
    ];
    const carabinerGeo = makeTaperedTube(cPts, 0.0048 * S, 20, 8, { closed: true, profile: 'round' });
    const carabinerBody = markNamedPart(makeMesh('bowl_carabiner_body', carabinerGeo, matCarabiner));
    carabinerOffset.add(carabinerBody);
    carabinerGeo.dispose();

    const gateMesh = makeStrutBetween(
      'bowl_carabiner_gate',
      [0.006 * S, -0.024 * S, 0.004 * S],
      [0.046 * S, -0.016 * S, -0.001 * S],
      0.0036 * S,
      matSteel,
      { embed: 0.006 * S, radialSeg: 8, parent: carabinerOffset }
    );
    markNamedPart(gateMesh);

    const gateSleeveGeo = new THREE.CylinderGeometry(0.0052 * S, 0.0052 * S, 0.016 * S, 10);
    const gateSleeve = makeMesh('bowl_carabiner_sleeve', gateSleeveGeo, matRubber);
    gateSleeve.position.set(0.026 * S, -0.020 * S, 0.0015 * S);
    gateSleeve.rotation.z = Math.PI * 0.5 + 0.19;
    carabinerOffset.add(gateSleeve);
    gateSleeveGeo.dispose();

    const pullBeadGeo = makeLatheProfile([
      [0, -0.010 * S],
      [0.008 * S, -0.008 * S],
      [0.010 * S, 0],
      [0.008 * S, 0.008 * S],
      [0, 0.010 * S]
    ], 12);
    const pullBead = markNamedPart(makeMesh('bowl_carabiner_glow_bead', pullBeadGeo, matGlow, false));
    pullBead.position.set(0.062 * S, -0.028 * S, 0);
    carabinerOffset.add(pullBead);
    pullBeadGeo.dispose();
  }

  // 4. Hinged Snap-On Travel Lid
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', rimCollapseOffset, [0, L.rimH * 0.5, -L.lidCenterZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  const lidShellGeo = makeLatheProfile([
    [0, 0.004 * S],
    [L.rRimOuter - 0.004 * S, 0.004 * S],
    [L.rRimOuter + 0.002 * S, -0.005 * S],
    [L.rRimOuter + 0.010 * S, -0.005 * S],
    [L.rRimOuter + 0.011 * S, L.lidH * 0.62],
    [L.rRimOuter - 0.005 * S, L.lidH],
    [L.rLidCap + 0.012 * S, L.lidH],
    [L.rLidCap, L.lidTopY],
    [0, L.lidTopY]
  ], L.latheSeg);
  const lidShell = markNamedPart(makeMesh('bowl_lid_shell', lidShellGeo, matRim));
  lidShell.position.set(0, 0, L.lidCenterZ);
  lidOffset.add(lidShell);
  lidShellGeo.dispose();

  const gasketGeo = new THREE.TorusGeometry(L.rRimInner + 0.004 * S, 0.0045 * S, 8, L.latheSeg);
  const gasketMesh = makeMesh('bowl_lid_gasket_ring', gasketGeo, matSiliconeRib);
  gasketMesh.rotation.x = Math.PI * 0.5;
  gasketMesh.position.set(0, 0.002 * S, L.lidCenterZ);
  lidOffset.add(gasketMesh);
  gasketGeo.dispose();

  const lidClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.022 * S, 0.018 * S, 0.005 * S, 2, L.smoothVal));
  const lidClasp = markNamedPart(makeMesh('bowl_lid_latch_clasp', lidClaspGeo, matSilicone));
  lidClasp.position.set(0, -0.004 * S, L.lidCenterZ + L.rRimOuter + 0.009 * S);
  lidOffset.add(lidClasp);
  lidClaspGeo.dispose();

  const ventBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.009 * S, 0.022 * S, 0.004 * S, 2, L.smoothVal));
  const ventBase = markNamedPart(makeMesh('bowl_lid_vent_plug', ventBaseGeo, matSilicone));
  ventBase.position.set(L.rRimOuter * 0.56, L.lidTopY + 0.003 * S, L.lidCenterZ + L.rRimOuter * 0.26);
  ventBase.rotation.y = 0.42;
  lidOffset.add(ventBase);
  ventBaseGeo.dispose();

  const ventTabGeo = makeRoundedBox(0.014 * S, 0.012 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const ventTab = makeMesh('bowl_lid_vent_tab', ventTabGeo, matSiliconeRib);
  ventTab.position.set(L.rRimOuter * 0.58, L.lidTopY + 0.010 * S, L.lidCenterZ + L.rRimOuter * 0.28);
  ventTab.rotation.y = 0.42;
  lidOffset.add(ventTab);
  ventTabGeo.dispose();

  const handlePts = [
    [-0.044 * S, L.lidH - 0.003 * S, L.lidCenterZ - L.rRimOuter * 0.62],
    [-0.030 * S, L.lidH + 0.014 * S, L.lidCenterZ - L.rRimOuter * 0.64],
    [0, L.lidH + 0.018 * S, L.lidCenterZ - L.rRimOuter * 0.65],
    [0.030 * S, L.lidH + 0.014 * S, L.lidCenterZ - L.rRimOuter * 0.64],
    [0.044 * S, L.lidH - 0.003 * S, L.lidCenterZ - L.rRimOuter * 0.62]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.0055 * S, 14, 8, { profile: 'round' });
  const lidHandle = markNamedPart(makeMesh('bowl_lid_handle_arc', handleGeo, matSteel));
  lidOffset.add(lidHandle);
  handleGeo.dispose();

  const matLidDecal = makeCanvasDecal('mat_bowl_lid_emblem', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#F2EADF';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.silicone;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.24, h * 0.60);
    ctx2d.lineTo(w * 0.44, h * 0.30);
    ctx2d.lineTo(w * 0.58, h * 0.48);
    ctx2d.lineTo(w * 0.68, h * 0.36);
    ctx2d.lineTo(w * 0.78, h * 0.60);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#F2EADF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CAMP BOWL', w * 0.5, h * 0.78, w * 0.68);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.40, metalness: 0.08 });
  const lidDecalDiam = L.rLidCap * 1.30;
  mountSurfaceDecal('bowl_lid_emblem_decal', lidShell, matLidDecal, [lidDecalDiam, lidDecalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 5. Sockets & Physics Collider
  addSocket('interior_socket', animGroup, [0, L.innerFloorY + 0.014 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidTopY, L.lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_bowl_body',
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