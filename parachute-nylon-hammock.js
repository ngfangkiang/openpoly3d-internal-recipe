// Asset: parachute_nylon_hammock | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Blueprint: Portable tubular A-frame stand + catenary ripstop parachute nylon hammock sling on zeroed X-sway hinge,
// contrasting triple-stitched edge borders, attached side stuff-sack pouch with brand decal, camp pillow, optional rain tarp, and hanging camp lantern.

export const meta = {
  id: 'parachute_nylon_hammock',
  name: 'Parachute Nylon Hammock',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'seating_lounge', 'swaying_hammock', 'camping_shelter', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'hammock', 'parachute', 'nylon', 'tarp', 'lantern', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
  socketDescriptions: {
    seat_point: 'Catenary lounging center inside the swaying parachute nylon sling',
    interior_socket: 'Side stuff-sack pocket for water bottles, flashlights, or small camp pickups',
    top_stack: 'Apex ridgeline anchor above the stand or rain tarp for status signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forest_citrus',
      options: ['forest_citrus', 'sunset_coral', 'midnight_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spanWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.50,
      min: 2.10,
      max: 2.90,
      step: 0.10
    },
    hasRainTarp: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    swayAngle: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
      max: 1.0,
      step: 0.25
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
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Forest Trail Shelter',
      values: { colorway: 'forest_citrus', accentColor: '', spanWidth: 2.50, hasRainTarp: true, swayAngle: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Ultralight Open Sling',
      values: { colorway: 'sunset_coral', accentColor: '', spanWidth: 2.10, hasRainTarp: false, swayAngle: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Expedition Basecamp',
      values: { colorway: 'midnight_slate', accentColor: '', spanWidth: 2.90, hasRainTarp: true, swayAngle: 0.5, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Campfire Twilight Glow',
      values: { colorway: 'forest_citrus', accentColor: '#FF9E2C', spanWidth: 2.50, hasRainTarp: true, swayAngle: -0.25, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Sunlit Coral Lounger',
      values: { colorway: 'sunset_coral', accentColor: '#00E5FF', spanWidth: 2.70, hasRainTarp: false, swayAngle: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'folding_camp_chair',
    'portable_gas_lantern',
    'insulated_camp_cooler',
    'rolled_sleeping_pad'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeFlaredRoof, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forest_citrus', 'sunset_coral', 'midnight_slate'], 'forest_citrus');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spanWidth = clamp(options.spanWidth, 2.10, 2.90, 2.50);
  const hasRainTarp = options.hasRainTarp !== undefined ? Boolean(options.hasRainTarp) : true;
  const swayAngle = clamp(options.swayAngle, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.20, 1.0);

  setAppliedOptions({ colorway, accentColor, spanWidth, hasRainTarp, swayAngle, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    forest_citrus: {
      nylonMain: '#2E6F40',
      nylonTrim: '#E8962C',
      tarp: '#486B52',
      pillow: '#F0E4CC',
      blanket: '#C94A38',
      frame: '#353C46',
      hardware: '#D4A24C',
      rubber: '#262B32',
      cord: '#D8C5A0',
      glow: '#FF9E2C'
    },
    sunset_coral: {
      nylonMain: '#D45348',
      nylonTrim: '#E8C988',
      tarp: '#6E5A4C',
      pillow: '#FFF4E2',
      blanket: '#3B6E8C',
      frame: '#433830',
      hardware: '#B8C4D0',
      rubber: '#2B2522',
      cord: '#E0D0B8',
      glow: '#FF9E2C'
    },
    midnight_slate: {
      nylonMain: '#2F6FD6',
      nylonTrim: '#3AB5B0',
      tarp: '#3A4658',
      pillow: '#E6EEF8',
      blanket: '#E07A3C',
      frame: '#2A303A',
      hardware: '#D4A24C',
      rubber: '#1E2228',
      cord: '#C6D2DE',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.forest_citrus;
  const glowHex = resolveHex(accentColor, pal.glow);

  const standSpan = spanWidth * S;
  const standTopX = standSpan * 0.5;
  const standTopY = 1.16 * S;
  const baseHalfX = standSpan * 0.34;
  const footX = baseHalfX * 0.92;
  const footHalfZ = 0.54 * S;
  const baseRailY = 0.085 * S;
  const anchorX = standTopX - 0.10 * S;
  const anchorY = standTopY - 0.04 * S;
  const slingHalfX = anchorX - 0.16 * S;
  const sagY = 0.64 * S;
  const slingHalfW = 0.44 * S;
  const slingDepth = 0.24 * S;
  const rTube = 0.026 * S;
  const rRope = 0.011 * S;
  const tarpRidgeY = standTopY + 0.68 * S;
  const tarpSpanX = standSpan + 0.36 * S;
  const tarpDepthZ = 1.62 * S;
  const tarpPitchH = 0.34 * S;

  const L = strictLayout({
    S, standSpan, standTopX, standTopY, baseHalfX, footX, footHalfZ, baseRailY,
    anchorX, anchorY, slingHalfX, sagY, slingHalfW, slingDepth,
    rTube, rRope, tarpRidgeY, tarpSpanX, tarpDepthZ, tarpPitchH,
    hasRainTarp
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matNylonMain = makeMat('mat_nylon_main', 'cloth_accent', {
    color: pal.nylonMain, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matNylonTrim = makeMat('mat_nylon_trim', 'primary_surface', {
    color: pal.nylonTrim, roughness: 0.66, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matTarp = makeMat('mat_tarp_shell', 'cloth_accent', {
    color: pal.tarp, roughness: 0.62, metalness: 0.03, microKind: 'cloth_fold'
  });
  const matPillow = makeMat('mat_camp_pillow', 'cloth_accent', {
    color: pal.pillow, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matBlanket = makeMat('mat_camp_blanket', 'cloth_accent', {
    color: pal.blanket, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matFrame = makeMat('mat_stand_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.86, microKind: 'metal'
  });
  const matHardware = makeMat('mat_hardware_metal', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_rubber_caps', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matCord = makeMat('mat_braided_cord', 'secondary_trim', {
    color: pal.cord, roughness: 0.82, metalness: 0.01, microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forest_citrus;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_nylon_main) matByName.mat_nylon_main.color.set(p.nylonMain);
    if (matByName.mat_nylon_trim) matByName.mat_nylon_trim.color.set(p.nylonTrim);
    if (matByName.mat_tarp_shell) matByName.mat_tarp_shell.color.set(p.tarp);
    if (matByName.mat_camp_pillow) matByName.mat_camp_pillow.color.set(p.pillow);
    if (matByName.mat_camp_blanket) matByName.mat_camp_blanket.color.set(p.blanket);
    if (matByName.mat_stand_frame) matByName.mat_stand_frame.color.set(p.frame);
    if (matByName.mat_hardware_metal) matByName.mat_hardware_metal.color.set(p.hardware);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.65);
    }
  });

  // ---- 1. Portable Tubular Steel Hammock Stand (Grounded at y = 0) ----
  const baseRailGeo = makeTaperedTube(
    [[-L.baseHalfX, L.baseRailY, 0], [-L.baseHalfX * 0.45, L.baseRailY, 0], [L.baseHalfX * 0.45, L.baseRailY, 0], [L.baseHalfX, L.baseRailY, 0]],
    L.rTube * 1.12, lodSeg(14, 8), lodSeg(10, 6), { capEnds: true }
  );
  const baseRail = markNamedPart(makeMesh('stand_base_rail', baseRailGeo, matFrame));
  animGroup.add(baseRail);
  baseRailGeo.dispose();

  const centerHub = markNamedPart(makeMesh(
    'stand_center_coupler',
    bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.rTube * 3.1, L.rTube * 3.1, 0.012 * S, 2, smoothVal)),
    matFrame
  ));
  centerHub.position.set(0, L.baseRailY, 0);
  animGroup.add(centerHub);

  const pinGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, L.rTube * 3.8, 8);
  pinGeo.rotateX(Math.PI * 0.5);
  for (const [idx, px] of [-0.055 * S, 0.055 * S].entries()) {
    const pin = makeMesh(`stand_lock_pin_${idx + 1}`, pinGeo, matHardware);
    pin.position.set(px, L.baseRailY, 0);
    animGroup.add(pin);
  }
  pinGeo.dispose();

  const footCapGeo = makeLatheProfile([
    [0, 0], [L.rTube * 1.38, 0], [L.rTube * 1.44, 0.028 * S], [L.rTube * 1.24, 0.075 * S], [0, 0.075 * S]
  ], lodSeg(10, 6));
  const hookRingGeo = new THREE.TorusGeometry(0.036 * S, 0.009 * S, 8, 14);
  const carabinerGeo = new THREE.TorusGeometry(0.034 * S, 0.0085 * S, 8, 16);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const fx = sgn * L.footX;

    const footBarGeo = makeTaperedTube(
      [
        [fx, 0.034 * S, -L.footHalfZ],
        [fx, 0.068 * S, -L.footHalfZ * 0.52],
        [fx, L.baseRailY, 0],
        [fx, 0.068 * S, L.footHalfZ * 0.52],
        [fx, 0.034 * S, L.footHalfZ]
      ],
      L.rTube * 1.05, lodSeg(16, 8), lodSeg(10, 6), { capEnds: true }
    );
    const footBar = markNamedPart(makeMesh(`stand_foot_bar_${tag}`, footBarGeo, matFrame));
    animGroup.add(footBar);
    footBarGeo.dispose();

    const footJunction = makeMesh(
      `stand_foot_junction_${tag}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.095 * S, 0.11 * S, 0.014 * S, 2, smoothVal)),
      matFrame
    );
    footJunction.position.set(fx, L.baseRailY, 0);
    animGroup.add(footJunction);

    for (const sz of [-1, 1]) {
      const pad = makeMesh(`stand_rubber_foot_${tag}_${sz > 0 ? 'f' : 'b'}`, footCapGeo, matRubber);
      pad.position.set(fx, 0, sz * L.footHalfZ);
      animGroup.add(pad);
    }

    const armPts = [
      [fx, L.baseRailY, 0],
      [sgn * (L.footX + (L.standTopX - L.footX) * 0.34), L.baseRailY + (L.standTopY - L.baseRailY) * 0.38, 0],
      [sgn * (L.footX + (L.standTopX - L.footX) * 0.70), L.baseRailY + (L.standTopY - L.baseRailY) * 0.74, 0],
      [sgn * L.standTopX, L.standTopY, 0]
    ];
    const armGeo = makeTaperedTube(armPts, [L.rTube * 1.15, L.rTube * 1.05, L.rTube * 0.96, L.rTube * 0.90], lodSeg(18, 10), lodSeg(10, 6), { capEnds: true });
    const armMesh = markNamedPart(makeMesh(`stand_arm_${tag}`, armGeo, matFrame));
    animGroup.add(armMesh);
    armGeo.dispose();

    makeStrutBetween(
      `stand_gusset_${tag}`,
      [sgn * (L.footX - 0.24 * S), L.baseRailY, 0],
      [sgn * (L.footX + (L.standTopX - L.footX) * 0.38), L.baseRailY + (L.standTopY - L.baseRailY) * 0.42, 0],
      L.rTube * 0.72, matFrame, { parent: animGroup, embed: 0.018 * S }
    );

    const topCap = makeMesh(`stand_top_cap_${tag}`, makeRoundedBox(0.064 * S, 0.064 * S, 0.064 * S, 0.018 * S, 2, 2.2), matRubber);
    topCap.position.set(sgn * L.standTopX, L.standTopY + 0.012 * S, 0);
    animGroup.add(topCap);

    const hookCollar = makeMesh(`stand_hook_collar_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.068 * S, 0.072 * S, 0.012 * S, 2, smoothVal)), matHardware);
    hookCollar.position.set(sgn * (L.standTopX - 0.04 * S), L.standTopY - 0.04 * S, 0);
    animGroup.add(hookCollar);

    const hookRing = makeMesh(`stand_hook_ring_${tag}`, hookRingGeo, matHardware);
    hookRing.position.set(sgn * L.anchorX, L.anchorY, 0);
    animGroup.add(hookRing);

    const carabiner = markNamedPart(makeMesh(`hammock_carabiner_${tag}`, carabinerGeo, matHardware));
    carabiner.position.set(sgn * (L.anchorX - 0.032 * S), L.anchorY - 0.012 * S, 0);
    carabiner.rotation.y = Math.PI * 0.5;
    animGroup.add(carabiner);
  }
  footCapGeo.dispose();
  hookRingGeo.dispose();
  carabinerGeo.dispose();

  // ---- 2. Swinging Parachute Nylon Hammock Sling (Zeroed Pivot + Offset Group) ----
  const swayPivot = markNamedPart(mountPivotAtLocal('hammock_sway_pivot', animGroup, [0, L.anchorY, 0], {
    role: 'sway_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-28, 28] },
    idleMotion: { swayAmpDeg: 5.5, swayHz: 0.42 }
  }));
  const swayRad = swayAngle * 0.30;
  const swayOffset = makeOffsetGroup(swayPivot, 'hammock_sway_offset', { rot: [swayRad, 0, 0] });

  const catenaryPoints = [];
  const stations = [];
  const rimPtsFront = [];
  const rimPtsBack = [];
  const nPath = 12;

  const makeUProfile = (halfW, depth, thick) => {
    const pts = [];
    const seg = 10;
    for (let i = 0; i <= seg; i++) {
      const u = -1 + (2 * i) / seg;
      const py = u * halfW;
      const px = depth * (u * u - 0.65) + thick * 0.5;
      pts.push([px, py]);
    }
    for (let i = seg; i >= 0; i--) {
      const u = -1 + (2 * i) / seg;
      const py = u * halfW;
      const px = depth * (u * u - 0.65) - thick * 0.5;
      pts.push([px, py]);
    }
    return pts;
  };
  const baseCradleProfile = makeUProfile(L.slingHalfW, L.slingDepth, 0.018 * S);

  for (let i = 0; i <= nPath; i++) {
    const t = i / nPath;
    const u = t * 2 - 1;
    const px = u * L.slingHalfX;
    const sagFactor = 1 - u * u;
    const py = -L.sagY * Math.pow(sagFactor, 0.82);
    catenaryPoints.push([px, py, 0]);

    const openEnv = 0.14 + 0.86 * Math.sin(t * Math.PI);
    const sx = 0.18 + 0.82 * Math.sin(t * Math.PI);
    stations.push({ t, profile: baseCradleProfile, scaleX: sx, scaleY: openEnv });

    const rimY = py + sx * L.slingDepth * 0.35;
    const rimZ = openEnv * L.slingHalfW;
    rimPtsFront.push([px, rimY, rimZ]);
    rimPtsBack.push([px, rimY, -rimZ]);
  }

  const slingGeo = makeLoftSurface(catenaryPoints, stations, {
    tubularSeg: lodSeg(28, 14),
    radialSeg: baseCradleProfile.length,
    normalHint: [0, 1, 0],
    binormalHint: [0, 0, 1],
    smoothStep: true,
    smoothCapNormals: true
  });
  const slingMesh = markNamedPart(makeMesh('hammock_nylon_body', slingGeo, matNylonMain));
  swayOffset.add(slingMesh);
  slingGeo.dispose();

  const borderFrontGeo = makeTaperedTube(rimPtsFront, 0.032 * S, lodSeg(24, 12), 8, {
    profile: 'ribbon', aspect: 0.32, normalHint: [0, 1, 0], capEnds: true
  });
  const borderBackGeo = makeTaperedTube(rimPtsBack, 0.032 * S, lodSeg(24, 12), 8, {
    profile: 'ribbon', aspect: 0.32, normalHint: [0, 1, 0], capEnds: true
  });
  const borderFront = markNamedPart(makeMesh('hammock_trim_front', borderFrontGeo, matNylonTrim));
  const borderBack = markNamedPart(makeMesh('hammock_trim_back', borderBackGeo, matNylonTrim));
  swayOffset.add(borderFront, borderBack);
  borderFrontGeo.dispose();
  borderBackGeo.dispose();

  const whipGeo = makeLatheProfile([
    [0, -0.05 * S], [0.026 * S, -0.05 * S], [0.034 * S, -0.02 * S], [0.036 * S, 0.02 * S], [0.028 * S, 0.05 * S], [0, 0.05 * S]
  ], 10);
  whipGeo.rotateZ(-Math.PI * 0.5);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const whip = makeMesh(`hammock_whipping_${tag}`, whipGeo, matCord);
    whip.position.set(sgn * (L.slingHalfX + 0.01 * S), -0.012 * S, 0);
    swayOffset.add(whip);

    const ropeUpperGeo = makeTaperedTube(
      [[sgn * (L.anchorX - 0.032 * S), -0.008 * S, 0], [sgn * (L.slingHalfX + 0.02 * S), -0.010 * S, 0.014 * S]],
      L.rRope, 8, 6, { capEnds: true }
    );
    const ropeLowerGeo = makeTaperedTube(
      [[sgn * (L.anchorX - 0.032 * S), -0.016 * S, 0], [sgn * (L.slingHalfX + 0.02 * S), -0.016 * S, -0.014 * S]],
      L.rRope, 8, 6, { capEnds: true }
    );
    swayOffset.add(
      makeMesh(`hammock_rope_f_${tag}`, ropeUpperGeo, matCord),
      makeMesh(`hammock_rope_b_${tag}`, ropeLowerGeo, matCord)
    );
    ropeUpperGeo.dispose();
    ropeLowerGeo.dispose();
  }
  whipGeo.dispose();

  // Structural structural ridgeline cord + overhead gear organizer pouch
  const ridgelineGeo = makeTaperedTube(
    [[-L.anchorX + 0.03 * S, -0.012 * S, 0], [0, -0.045 * S, 0], [L.anchorX - 0.03 * S, -0.012 * S, 0]],
    0.006 * S, 14, 6, { capEnds: true }
  );
  swayOffset.add(makeMesh('hammock_ridgeline_cord', ridgelineGeo, matCord));
  ridgelineGeo.dispose();

  const ridgeBag = markNamedPart(makeMesh(
    'hammock_ridgeline_organizer',
    makeRoundedBox(0.24 * S, 0.11 * S, 0.055 * S, 0.018 * S, 2, 2.2),
    matNylonTrim
  ));
  ridgeBag.position.set(0.32 * S, -0.092 * S, 0);
  swayOffset.add(ridgeBag);
  for (const bx of [0.23 * S, 0.41 * S]) {
    makeStrutBetween(`ridge_bag_clip_${bx > 0.3 ? 'l' : 'r'}`, [bx, -0.036 * S, 0], [bx, -0.052 * S, 0], 0.007 * S, matHardware, { parent: swayOffset, embed: 0.008 * S });
  }

  // Hero asymmetric detail: attached side parachute stuff-sack pouch on front-right rim (+Z)
  const pouchX = -0.34 * S;
  const pouchU = pouchX / L.slingHalfX;
  const pouchSagY = -L.sagY * Math.pow(1 - pouchU * pouchU, 0.82);
  const pouchRimY = pouchSagY + (0.18 + 0.82 * Math.cos(pouchU * Math.PI * 0.5)) * L.slingDepth * 0.35;
  const pouchRimZ = (0.14 + 0.86 * Math.cos(pouchU * Math.PI * 0.5)) * L.slingHalfW;

  const pouchBody = markNamedPart(makeMesh(
    'hammock_stuff_sack',
    makeRoundedBox(0.18 * S, 0.21 * S, 0.085 * S, 0.028 * S, 2, 2.15),
    matNylonTrim
  ));
  pouchBody.position.set(pouchX, pouchRimY - 0.085 * S, pouchRimZ + 0.024 * S);
  pouchBody.rotation.set(0.18, 0, -0.10);
  swayOffset.add(pouchBody);

  const pouchCinch = makeMesh('hammock_pouch_cinch', makeRoundedBox(0.19 * S, 0.026 * S, 0.092 * S, 0.010 * S, 1, 2.4), matNylonMain);
  pouchCinch.position.set(pouchX + 0.006 * S, pouchRimY - 0.004 * S, pouchRimZ + 0.016 * S);
  pouchCinch.rotation.set(0.18, 0, -0.10);
  swayOffset.add(pouchCinch);

  const matPatchDecal = makeCanvasDecal('mat_hammock_brand_patch', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A333C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8C988';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E8962C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.22, h * 0.62);
    ctx2d.lineTo(w * 0.42, h * 0.26);
    ctx2d.lineTo(w * 0.56, h * 0.48);
    ctx2d.lineTo(w * 0.66, h * 0.34);
    ctx2d.lineTo(w * 0.80, h * 0.62);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF4E2';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('RIPSTOP 210T', w * 0.5, h * 0.84, w - 36);
  }, { width: 256, height: 160, roughness: 0.62, metalness: 0.04 });
  mountSurfaceDecal('hammock_brand_patch', pouchBody, matPatchDecal, [0.11 * S, 0.068 * S], {
    face: '+z',
    surfaceOffset: 0.005 * S,
    parent: swayOffset
  });

  // Ergonomic camp pillow & folded camp blanket nestled inside the catenary cradle
  const pillowX = 0.54 * S;
  const pillowU = pillowX / L.slingHalfX;
  const pillowY = -L.sagY * Math.pow(1 - pillowU * pillowU, 0.82) - L.slingDepth * 0.28 + 0.068 * S;
  const campPillow = markNamedPart(makeMesh(
    'hammock_camp_pillow',
    makeRoundedBox(0.32 * S, 0.13 * S, 0.36 * S, 0.052 * S, 3, 2.15),
    matPillow
  ));
  campPillow.position.set(pillowX, pillowY, 0);
  campPillow.rotation.set(0, 0.06, 0.34);
  swayOffset.add(campPillow);

  const blanketX = -0.38 * S;
  const blanketU = blanketX / L.slingHalfX;
  const blanketY = -L.sagY * Math.pow(1 - blanketU * blanketU, 0.82) - L.slingDepth * 0.36 + 0.052 * S;
  const campBlanket = markNamedPart(makeMesh(
    'hammock_camp_blanket',
    makeRoundedBox(0.46 * S, 0.088 * S, 0.42 * S, 0.032 * S, 2, 2.2),
    matBlanket
  ));
  campBlanket.position.set(blanketX, blanketY, -0.02 * S);
  campBlanket.rotation.set(0.05, -0.08, -0.24);
  swayOffset.add(campBlanket);

  // ---- 3. Hanging Camp Lantern on Right Stand Post (Day/Night Emissive Focal) ----
  const lx = -L.standTopX + 0.02 * S;
  const ly = L.standTopY - 0.14 * S;
  const lz = 0.22 * S;
  makeStrutBetween('lantern_hanger_arm', [-L.standTopX + 0.03 * S, L.standTopY - 0.05 * S, 0], [lx, ly + 0.12 * S, lz], 0.009 * S, matHardware, { parent: animGroup, embed: 0.015 * S });
  makeStrutBetween('lantern_bail_drop', [lx, ly + 0.12 * S, lz], [lx, ly + 0.055 * S, lz], 0.006 * S, matHardware, { parent: animGroup, embed: 0.010 * S });

  const lanternCapGeo = makeLatheProfile([
    [0, 0.068 * S], [0.024 * S, 0.068 * S], [0.054 * S, 0.044 * S], [0.048 * S, 0.036 * S], [0, 0.036 * S]
  ], 10);
  const lanternBaseGeo = makeLatheProfile([
    [0, -0.072 * S], [0.046 * S, -0.072 * S], [0.052 * S, -0.042 * S], [0, -0.042 * S]
  ], 10);
  const lanternCap = markNamedPart(makeMesh('camp_lantern_cap', lanternCapGeo, matFrame));
  lanternCap.position.set(lx, ly, lz);
  const lanternBase = makeMesh('camp_lantern_base', lanternBaseGeo, matFrame);
  lanternBase.position.set(lx, ly, lz);
  const lanternGlobe = makeMesh('camp_lantern_globe', new THREE.CylinderGeometry(0.042 * S, 0.042 * S, 0.082 * S, 12), matGlass, false);
  lanternGlobe.position.set(lx, ly - 0.003 * S, lz);
  const lanternCore = markNamedPart(makeMesh('camp_lantern_core', new THREE.SphereGeometry(0.022 * S, 10, 8), matGlow, false));
  lanternCore.position.set(lx, ly - 0.004 * S, lz);
  animGroup.add(lanternCap, lanternBase, lanternGlobe, lanternCore);
  lanternCapGeo.dispose();
  lanternBaseGeo.dispose();

  for (let ci = 0; ci < 3; ci++) {
    const ang = (ci / 3) * Math.PI * 2 + 0.35;
    const gx = lx + Math.cos(ang) * 0.046 * S;
    const gz = lz + Math.sin(ang) * 0.046 * S;
    makeStrutBetween(`lantern_cage_bar_${ci + 1}`, [gx, ly - 0.046 * S, gz], [gx, ly + 0.042 * S, gz], 0.004 * S, matHardware, { parent: animGroup, embed: 0.006 * S });
  }

  // ---- 4. Optional Overhead Diamond Rain-Fly Tarp + Poles + Grounded Guy-Lines ----
  if (L.hasRainTarp) {
    const stakeGeo = makeLatheProfile([
      [0, 0], [0.006 * S, 0.008 * S], [0.012 * S, 0.095 * S], [0.018 * S, 0.11 * S], [0, 0.115 * S]
    ], 6);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const poleX = sgn * L.standTopX;
      makeStrutBetween(`tarp_pole_${tag}`, [poleX, L.standTopY, 0], [poleX, L.tarpRidgeY, 0], 0.014 * S, matHardware, { parent: animGroup, embed: 0.022 * S });

      const poleFerrule = makeMesh(`tarp_pole_ferrule_${tag}`, makeRoundedBox(0.042 * S, 0.056 * S, 0.042 * S, 0.008 * S, 1, 2.4), matFrame);
      poleFerrule.position.set(poleX, L.standTopY + (L.tarpRidgeY - L.standTopY) * 0.5, 0);
      animGroup.add(poleFerrule);
    }

    const tarpGeo = makeFlaredRoof(L.tarpSpanX, L.tarpPitchH, L.tarpDepthZ, 0.016 * S, 0.045 * S, { ridgeAxis: 'x' });
    const tarpMesh = markNamedPart(makeMesh('hammock_rain_tarp', tarpGeo, matTarp));
    tarpMesh.position.set(0, L.tarpRidgeY - L.tarpPitchH, 0);
    animGroup.add(tarpMesh);
    tarpGeo.dispose();

    const ridgeSeam = makeMesh('tarp_ridge_tape', makeRoundedBox(L.tarpSpanX + 0.01 * S, 0.020 * S, 0.036 * S, 0.006 * S, 1, 2.4), matNylonTrim);
    ridgeSeam.position.set(0, L.tarpRidgeY + 0.004 * S, 0);
    animGroup.add(ridgeSeam);

    const eaveY = L.tarpRidgeY - L.tarpPitchH + 0.01 * S;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const ex = sx * (L.tarpSpanX * 0.5 - 0.04 * S);
        const ez = sz * (L.tarpDepthZ * 0.5 - 0.03 * S);
        const gx = sx * (L.tarpSpanX * 0.5 + 0.20 * S);
        const gz = sz * (L.tarpDepthZ * 0.5 + 0.28 * S);

        makeStrutBetween(`tarp_guyline_${tag}`, [ex, eaveY, ez], [gx, 0.075 * S, gz], 0.005 * S, matCord, { parent: animGroup, embed: 0.010 * S });

        const stake = makeMesh(`tarp_ground_stake_${tag}`, stakeGeo, matHardware);
        stake.position.set(gx, 0, gz);
        animGroup.add(stake);
      }
    }
    stakeGeo.dispose();
  }

  // ---- 5. Standard Hardware Sockets & Colliders ----
  addSocket('seat_point', swayOffset, [0, -L.sagY + 0.05 * S, 0], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small', 'pickup']
  });
  addSocket('interior_socket', swayOffset, [pouchX, pouchRimY - 0.04 * S, pouchRimZ + 0.03 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.hasRainTarp ? L.tarpRidgeY + 0.04 * S : L.standTopY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(animGroup, { name: 'col_hammock_stand', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(swayOffset, { name: 'col_hammock_sling', type: 'box', parentNode: swayOffset, layer: 'prop' });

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