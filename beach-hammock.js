// Asset: beach_hammock | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Coastal freestanding arc-stand beach hammock with woven sling, optional sun canopy & lantern, and clamped side drink caddy.

export const meta = {
  id: 'beach_hammock',
  name: 'Beach Hammock',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'seating_lounge', 'swaying_hammock', 'night_lantern', 'customizable_colorway'],
  sceneTags: ['beach', 'hammock', 'camping', 'outdoor', 'tropical', 'lounge', 'wood', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Center of the woven hammock sling for a resting character or plush prop',
    tabletop_center: 'Top of the side drink caddy tray or center cradle for tropical beverages and small props',
    top_stack: 'Upper canopy ridge or stand crest for hanging charms or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'coral_teak',
      options: ['coral_teak', 'lagoon_bamboo', 'sunset_driftwood']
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
    hasSunCanopy: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideCaddy: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Coral Teak Resort Hammock',
      values: { colorway: 'coral_teak', accentColor: '', spanWidth: 2.50, hasSunCanopy: true, hasSideCaddy: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bamboo Open Hammock',
      values: { colorway: 'lagoon_bamboo', accentColor: '', spanWidth: 2.10, hasSunCanopy: false, hasSideCaddy: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Sunset Cabana Lounge',
      values: { colorway: 'sunset_driftwood', accentColor: '', spanWidth: 2.90, hasSunCanopy: true, hasSideCaddy: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Lantern-Lit Twilight Hammock',
      values: { colorway: 'coral_teak', accentColor: '#FF9E2C', spanWidth: 2.50, hasSunCanopy: true, hasSideCaddy: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Lagoon Drink Lounge',
      values: { colorway: 'lagoon_bamboo', accentColor: '#00E5FF', spanWidth: 2.70, hasSunCanopy: false, hasSideCaddy: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'beach_sun_umbrella',
    'tropical_cooler_box',
    'wooden_tiki_torch',
    'woven_picnic_basket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['coral_teak', 'lagoon_bamboo', 'sunset_driftwood'], 'coral_teak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spanWidth = clamp(options.spanWidth, 2.10, 2.90, 2.50);
  const hasSunCanopy = options.hasSunCanopy !== undefined ? Boolean(options.hasSunCanopy) : true;
  const hasSideCaddy = options.hasSideCaddy !== undefined ? Boolean(options.hasSideCaddy) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, spanWidth, hasSunCanopy, hasSideCaddy, nightMode, scale: S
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
    coral_teak: {
      wood: '#9C6B3F',
      darkWood: '#6E4726',
      fabric: '#FFF6E5',
      stripe: '#E05A47',
      pillow: '#2F8F9D',
      rope: '#D9C39E',
      brass: '#D4A24C',
      canopy: '#FAF0DC',
      glow: '#FF9E2C'
    },
    lagoon_bamboo: {
      wood: '#C8A364',
      darkWood: '#8E6D3B',
      fabric: '#F4FAFC',
      stripe: '#2691B8',
      pillow: '#F29F3D',
      rope: '#E2D2B0',
      brass: '#C4B38A',
      canopy: '#E8F6FA',
      glow: '#FFE082'
    },
    sunset_driftwood: {
      wood: '#85715E',
      darkWood: '#594A3E',
      fabric: '#FFF1DE',
      stripe: '#D96B27',
      pillow: '#C93B4B',
      rope: '#D4BFA0',
      brass: '#D89B42',
      canopy: '#FCE5C8',
      glow: '#FF8A3D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.coral_teak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const halfSpan = spanWidth * 0.5 * S;
  const L = strictLayout({
    S,
    halfSpan,
    standD: 0.96 * S,
    skidX: halfSpan * 0.60,
    skidW: 0.088 * S,
    skidH: 0.068 * S,
    hookX: halfSpan * 0.96,
    hookY: 1.14 * S,
    barX: halfSpan * 0.64,
    barDrop: 0.30 * S,
    slingDrop: 0.66 * S,
    slingW: 0.86 * S,
    canopyW: spanWidth * 0.80 * S,
    canopyH: 1.90 * S,
    caddyX: halfSpan * 0.56,
    caddyY: 0.52 * S,
    caddyZ: 0.38 * S,
    smooth: roleProfile.smoothness || 2.35
  });

  const matWood = makeMat('mat_hammock_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matDarkWood = makeMat('mat_hammock_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.76, metalness: 0.02
  });
  const matFabric = makeMat('mat_hammock_fabric', 'cloth_accent', {
    color: pal.fabric, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matStripe = makeMat('mat_hammock_stripe', 'primary_surface', {
    color: pal.stripe, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matPillow = makeMat('mat_hammock_pillow', 'cloth_accent', {
    color: pal.pillow, roughness: 0.82, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matCanopy = makeMat('mat_hammock_canopy', 'cloth_accent', {
    color: pal.canopy, roughness: 0.85, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matRope = makeMat('mat_hammock_rope', 'secondary_trim', {
    color: pal.rope, roughness: 0.88, metalness: 0.01, microKind: 'woven_basket'
  });
  const matBrass = makeMat('mat_hammock_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF2FA', roughness: 0.12, metalness: 0.14, transparent: true, opacity: 0.38, depthWrite: false
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.coral_teak;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_hammock_wood) matByName.mat_hammock_wood.color.set(p.wood);
    if (matByName.mat_hammock_dark_wood) matByName.mat_hammock_dark_wood.color.set(p.darkWood);
    if (matByName.mat_hammock_fabric) matByName.mat_hammock_fabric.color.set(p.fabric);
    if (matByName.mat_hammock_stripe) matByName.mat_hammock_stripe.color.set(p.stripe);
    if (matByName.mat_hammock_pillow) matByName.mat_hammock_pillow.color.set(p.pillow);
    if (matByName.mat_hammock_canopy) matByName.mat_hammock_canopy.color.set(p.canopy);
    if (matByName.mat_hammock_rope) matByName.mat_hammock_rope.color.set(p.rope);
    if (matByName.mat_hammock_brass) matByName.mat_hammock_brass.color.set(p.brass);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(g);
      setDayEmissive(matByName.mat_lantern_glow, g, 0.20);
      setNightEmissive(matByName.mat_lantern_glow, g, 1.65);
    }
  });

  // ---- 1. PRIMARY STAND: Sweeping Laminated Arc Beam & Floor Skids ----
  const evalArcY = (x) => {
    const u = Math.min(1, Math.abs(x) / L.halfSpan);
    return 0.085 * S + (L.hookY - 0.085 * S) * Math.pow(u, 2.15);
  };

  const arcPts = [];
  const arcSamples = 16;
  for (let i = 0; i <= arcSamples; i++) {
    const t = -1 + (2 * i) / arcSamples;
    const x = t * L.halfSpan;
    arcPts.push([x, evalArcY(x), 0]);
  }

  const arcBeamGeo = makeLoftSurface(arcPts, [
    { t: 0.0, profile: 'rect', scaleX: 0.068 * S, scaleY: 0.088 * S },
    { t: 0.25, profile: 'rect', scaleX: 0.082 * S, scaleY: 0.102 * S },
    { t: 0.5, profile: 'rect', scaleX: 0.092 * S, scaleY: 0.112 * S },
    { t: 0.75, profile: 'rect', scaleX: 0.082 * S, scaleY: 0.102 * S },
    { t: 1.0, profile: 'rect', scaleX: 0.068 * S, scaleY: 0.088 * S }
  ], { tubularSeg: 24, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] });
  const arcBeam = markNamedPart(makeMesh('hammock_arc_beam', arcBeamGeo, matWood));
  animGroup.add(arcBeam);
  arcBeamGeo.dispose();

  const centerCradle = markNamedPart(makeMesh(
    'stand_center_cradle',
    makeRoundedBox(0.38 * S, 0.092 * S, 0.22 * S, 0.018 * S, 2, L.smooth),
    matDarkWood
  ));
  centerCradle.position.set(0, 0.046 * S, 0);
  animGroup.add(centerCradle);

  const matBadgeDecal = makeCanvasDecal('mat_hammock_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4B321C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#FAF0DC';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(26, h * 0.42);
    ctx2d.quadraticCurveTo(w * 0.35, h * 0.22, w * 0.50, h * 0.42);
    ctx2d.quadraticCurveTo(w * 0.65, h * 0.62, w - 26, h * 0.42);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2C97D';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('COASTAL CRAFT', w * 0.5, h * 0.78, w - 36);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.22 });

  mountSurfaceDecal('stand_front_badge', centerCradle, matBadgeDecal, [0.18 * S, 0.064 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('stand_rear_badge', centerCradle, matBadgeDecal, [0.18 * S, 0.064 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const skidGeo = makeRoundedBox(L.skidW, L.skidH, L.standD, 0.020 * S, 2, L.smooth);
  const footPadGeo = makeRoundedBox(L.skidW + 0.016 * S, 0.024 * S, 0.14 * S, 0.008 * S, 1, 2.6);
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.10 * S, 0.13 * S, 0.014 * S, 2, 2.5));
  const rRivet = 0.013 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.095 * S, 0.105 * S, 0.016 * S, 2, 2.5));
  const ringGeo = new THREE.TorusGeometry(0.042 * S, 0.011 * S, 8, 16);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sx = sgn * L.skidX;
    const skid = markNamedPart(makeMesh(`stand_skid_${tag}`, skidGeo, matDarkWood));
    skid.position.set(sx, L.skidH * 0.5, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const fTag = sz > 0 ? 'f' : 'b';
      const footPad = makeMesh(`stand_foot_${tag}_${fTag}`, footPadGeo, matBrass);
      footPad.position.set(sx, 0.012 * S, sz * (L.standD * 0.5 - 0.08 * S));
      animGroup.add(footPad);

      const braceTargetX = sgn * L.halfSpan * 0.72;
      makeStrutBetween(
        `stand_brace_${tag}_${fTag}`,
        [sx, L.skidH * 0.65, sz * (L.standD * 0.36)],
        [braceTargetX, evalArcY(braceTargetX), 0],
        [0.024 * S, 0.020 * S],
        matWood,
        { parent: animGroup, embed: 0.016 * S }
      );
    }

    const skidArcY = evalArcY(sx);
    makeStrutBetween(
      `stand_riser_${tag}`,
      [sx, L.skidH * 0.5, 0],
      [sx, skidArcY, 0],
      0.036 * S,
      matDarkWood,
      { parent: animGroup, embed: 0.018 * S }
    );

    const collar = makeMesh(`stand_collar_${tag}`, collarGeo, matBrass);
    collar.position.set(sx, skidArcY, 0);
    animGroup.add(collar);

    for (const sz of [-1, 1]) {
      const rivet = makeMesh(`stand_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx, skidArcY, sz * 0.068 * S);
      animGroup.add(rivet);
    }

    const tipX = sgn * L.halfSpan;
    const endCap = markNamedPart(makeMesh(`stand_hook_cap_${tag}`, endCapGeo, matBrass));
    endCap.position.set(tipX, L.hookY, 0);
    endCap.rotation.z = sgn * -0.58;
    animGroup.add(endCap);

    const hookRing = markNamedPart(makeMesh(`stand_hook_ring_${tag}`, ringGeo, matBrass));
    hookRing.position.set(sgn * L.hookX, L.hookY - 0.025 * S, 0);
    hookRing.rotation.y = Math.PI * 0.5;
    animGroup.add(hookRing);
  }
  skidGeo.dispose(); footPadGeo.dispose(); collarGeo.dispose(); rivetGeo.dispose(); endCapGeo.dispose(); ringGeo.dispose();

  // ---- 2. ARTICULATED SWINGING HAMMOCK SLING (Zeroed Rest Pose) ----
  const hammockSwingPivot = markNamedPart(mountPivotAtLocal('hammock_swing_pivot', animGroup, [0, L.hookY - 0.025 * S, 0], {
    role: 'hammock_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-28, 28] },
    idleMotion: { swayAmpDeg: 4.5, swayHz: 0.45 }
  }));

  const evalSlingY = (x) => {
    const u = Math.min(1, Math.abs(x) / L.barX);
    return -L.slingDrop + (L.slingDrop - L.barDrop) * Math.pow(u, 1.85);
  };

  const slingPath = [];
  const slingSteps = 14;
  for (let i = 0; i <= slingSteps; i++) {
    const t = -1 + (2 * i) / slingSteps;
    const x = t * L.barX;
    slingPath.push([x, evalSlingY(x), 0]);
  }

  const halfW = L.slingW * 0.5;
  const cupLift = 0.075 * S;
  const slingThick = 0.022 * S;
  const slingProfile = [
    [cupLift, -halfW],
    [cupLift * 0.35, -halfW * 0.55],
    [slingThick * 0.5, 0],
    [cupLift * 0.35, halfW * 0.55],
    [cupLift, halfW],
    [cupLift - slingThick, halfW],
    [cupLift * 0.35 - slingThick, halfW * 0.55],
    [-slingThick * 0.5, 0],
    [cupLift * 0.35 - slingThick, -halfW * 0.55],
    [cupLift - slingThick, -halfW]
  ];
  const slingStations = [
    { t: 0.0, profile: slingProfile, scaleX: 0.72, scaleY: 0.96 },
    { t: 0.25, profile: slingProfile, scaleX: 0.96, scaleY: 1.02 },
    { t: 0.50, profile: slingProfile, scaleX: 1.08, scaleY: 1.04 },
    { t: 0.75, profile: slingProfile, scaleX: 0.96, scaleY: 1.02 },
    { t: 1.0, profile: slingProfile, scaleX: 0.72, scaleY: 0.96 }
  ];
  const slingGeo = makeLoftSurface(slingPath, slingStations, {
    tubularSeg: 22, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1]
  });
  const slingMesh = markNamedPart(makeMesh('hammock_sling_bed', slingGeo, matFabric));
  hammockSwingPivot.add(slingMesh);
  slingGeo.dispose();

  for (const sz of [-1, 1]) {
    const eTag = sz > 0 ? 'f' : 'b';
    const pipePts = [];
    for (let i = 0; i <= 10; i++) {
      const t = -1 + (2 * i) / 10;
      const x = t * L.barX;
      const sagFactor = 1.0 - 0.24 * t * t;
      pipePts.push([x, evalSlingY(x) + cupLift * sagFactor, sz * halfW * (1.02 - 0.04 * t * t)]);
    }
    const pipeGeo = makeTaperedTube(pipePts, 0.015 * S, 16, 8);
    const pipeMesh = makeMesh(`hammock_edge_piping_${eTag}`, pipeGeo, matStripe);
    hammockSwingPivot.add(pipeMesh);
    pipeGeo.dispose();

    const tasselGeo = makeLatheProfile([
      [0, -0.075 * S], [0.016 * S, -0.055 * S], [0.008 * S, -0.012 * S], [0.014 * S, 0], [0, 0.008 * S]
    ], 8);
    for (let ti = 0; ti < 5; ti++) {
      const frac = -0.72 + ti * 0.36;
      const tx = frac * L.barX;
      const ty = evalSlingY(tx) + cupLift * (1.0 - 0.24 * frac * frac) - 0.012 * S;
      const tassel = makeMesh(`hammock_tassel_${eTag}_${ti + 1}`, tasselGeo, ti % 2 === 0 ? matStripe : matRope);
      tassel.position.set(tx, ty, sz * (halfW + 0.014 * S));
      tassel.rotation.x = sz * (0.14 + (rand() - 0.5) * 0.08);
      hammockSwingPivot.add(tassel);
    }
    tasselGeo.dispose();
  }

  for (let si = -2; si <= 2; si++) {
    const sx = si * L.barX * 0.30;
    const stripePts = [
      [sx, evalSlingY(sx) + cupLift * 0.92, -halfW * 0.94],
      [sx, evalSlingY(sx) + cupLift * 0.34, -halfW * 0.52],
      [sx, evalSlingY(sx) + 0.015 * S, 0],
      [sx, evalSlingY(sx) + cupLift * 0.34, halfW * 0.52],
      [sx, evalSlingY(sx) + cupLift * 0.92, halfW * 0.94]
    ];
    const stripeGeo = makeTaperedTube(stripePts, 0.016 * S, 10, 6, { profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0] });
    const stripeMesh = makeMesh(`hammock_weave_band_${si + 3}`, stripeGeo, si % 2 === 0 ? matStripe : matPillow);
    hammockSwingPivot.add(stripeMesh);
    stripeGeo.dispose();
  }

  const rBar = 0.022 * S;
  const barHalfLen = halfW + 0.055 * S;
  const barGeo = makeLatheProfile([
    [0, -barHalfLen],
    [rBar * 1.25, -barHalfLen + 0.022 * S],
    [rBar * 0.92, -barHalfLen + 0.055 * S],
    [rBar, 0],
    [rBar * 0.92, barHalfLen - 0.055 * S],
    [rBar * 1.25, barHalfLen - 0.022 * S],
    [0, barHalfLen]
  ], 10);

  const rRope = 0.0085 * S;
  const thimbleGeo = new THREE.TorusGeometry(0.028 * S, 0.009 * S, 8, 12);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const spreader = markNamedPart(makeMesh(`spreader_bar_${tag}`, barGeo, matDarkWood));
    spreader.rotation.x = Math.PI * 0.5;
    spreader.position.set(sgn * L.barX, -L.barDrop, 0);
    hammockSwingPivot.add(spreader);

    const thimble = makeMesh(`hammock_thimble_${tag}`, thimbleGeo, matRope);
    thimble.position.set(sgn * (L.hookX - 0.028 * S), -0.012 * S, 0);
    hammockSwingPivot.add(thimble);

    for (let ri = 0; ri < 5; ri++) {
      const rz = (-0.82 + ri * 0.41) * halfW;
      makeStrutBetween(
        `rope_clew_${tag}_${ri + 1}`,
        [sgn * (L.hookX - 0.025 * S), -0.012 * S, 0],
        [sgn * L.barX, -L.barDrop, rz],
        rRope,
        matRope,
        { parent: hammockSwingPivot, embed: 0.014 * S, radialSeg: 6 }
      );
    }
  }
  barGeo.dispose(); thimbleGeo.dispose();

  const pillow = markNamedPart(makeMesh(
    'hammock_pillow',
    makeRoundedBox(0.32 * S, 0.13 * S, 0.44 * S, 0.058 * S, 3, 2.2),
    matPillow
  ));
  pillow.position.set(-L.barX * 0.56, evalSlingY(-L.barX * 0.56) + 0.068 * S, -0.03 * S);
  pillow.rotation.set(0.04, 0.12 + (rand() - 0.5) * 0.06, -0.34);
  hammockSwingPivot.add(pillow);

  const throwBlanket = markNamedPart(makeMesh(
    'hammock_throw_blanket',
    makeRoundedBox(0.36 * S, 0.045 * S, L.slingW * 0.76, 0.018 * S, 2, 2.3),
    matStripe
  ));
  throwBlanket.position.set(L.barX * 0.48, evalSlingY(L.barX * 0.48) + 0.045 * S, 0.02 * S);
  throwBlanket.rotation.set(0, -0.08, 0.28);
  hammockSwingPivot.add(throwBlanket);

  // ---- 3. STRUCTURE TOGGLE 1: Curved Sun Canopy & Hanging Beach Lantern ----
  if (hasSunCanopy) {
    const rPole = 0.026 * S;
    const poleRearZ = -L.standD * 0.40;
    const poleCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.064 * S, 0.082 * S, 0.010 * S, 1, 2.6));

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const px = sgn * L.skidX;
      const polePts = [
        [px, L.skidH * 0.55, poleRearZ],
        [px, L.hookY * 0.72, poleRearZ - 0.08 * S],
        [px, L.canopyH - 0.18 * S, -0.26 * S],
        [px, L.canopyH, -0.04 * S]
      ];
      const poleGeo = makeTaperedTube(polePts, [rPole * 1.15, rPole, rPole * 0.92, rPole * 0.85], 16, 10);
      const poleMesh = markNamedPart(makeMesh(`canopy_pole_${tag}`, poleGeo, matWood));
      animGroup.add(poleMesh);
      poleGeo.dispose();

      const pCollar = makeMesh(`canopy_pole_collar_${tag}`, poleCollarGeo, matBrass);
      pCollar.position.set(px, L.skidH + 0.024 * S, poleRearZ);
      animGroup.add(pCollar);
    }
    poleCollarGeo.dispose();

    makeStrutBetween('canopy_ridge_bar', [-L.canopyW * 0.48, L.canopyH, -0.04 * S], [L.canopyW * 0.48, L.canopyH, -0.04 * S], 0.022 * S, matDarkWood, { parent: animGroup, embed: 0.018 * S });
    makeStrutBetween('canopy_purlin_f', [-L.canopyW * 0.48, L.canopyH - 0.12 * S, 0.44 * S], [L.canopyW * 0.48, L.canopyH - 0.12 * S, 0.44 * S], 0.016 * S, matDarkWood, { parent: animGroup, embed: 0.014 * S });
    makeStrutBetween('canopy_purlin_b', [-L.canopyW * 0.48, L.canopyH - 0.12 * S, -0.52 * S], [L.canopyW * 0.48, L.canopyH - 0.12 * S, -0.52 * S], 0.016 * S, matDarkWood, { parent: animGroup, embed: 0.014 * S });

    const canopyProfile = [
      [-0.12 * S, -0.54 * S],
      [-0.02 * S, -0.28 * S],
      [0.028 * S, -0.04 * S],
      [-0.02 * S, 0.22 * S],
      [-0.12 * S, 0.46 * S],
      [-0.145 * S, 0.46 * S],
      [-0.045 * S, 0.22 * S],
      [0.002 * S, -0.04 * S],
      [-0.045 * S, -0.28 * S],
      [-0.145 * S, -0.54 * S]
    ];
    const canopyGeo = makeLoftSurface(
      [[-L.canopyW * 0.5, L.canopyH, 0], [0, L.canopyH + 0.03 * S, 0], [L.canopyW * 0.5, L.canopyH, 0]],
      [
        { t: 0.0, profile: canopyProfile, scaleX: 1, scaleY: 1 },
        { t: 0.5, profile: canopyProfile, scaleX: 1, scaleY: 1 },
        { t: 1.0, profile: canopyProfile, scaleX: 1, scaleY: 1 }
      ],
      { tubularSeg: 14, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
    );
    const canopyMesh = markNamedPart(makeMesh('canopy_awning', canopyGeo, matCanopy));
    animGroup.add(canopyMesh);
    canopyGeo.dispose();

    const valanceGeo = makeRoundedBox(L.canopyW * 0.98, 0.095 * S, 0.024 * S, 0.008 * S, 2, 2.4);
    for (const [vTag, vz] of [['f', 0.45 * S], ['b', -0.53 * S]]) {
      const valance = makeMesh(`canopy_valance_${vTag}`, valanceGeo, matStripe);
      valance.position.set(0, L.canopyH - 0.165 * S, vz);
      animGroup.add(valance);
    }
    valanceGeo.dispose();

    // Asymmetric focal hanging beach lantern on +X front canopy corner
    const lanX = L.canopyW * 0.44;
    const lanTopY = L.canopyH - 0.12 * S;
    const lanY = lanTopY - 0.24 * S;
    const lanZ = 0.42 * S;
    const rLantern = 0.068 * S;

    makeStrutBetween('lantern_chain', [lanX, lanTopY, lanZ], [lanX, lanY + 0.095 * S, lanZ], 0.007 * S, matBrass, { parent: animGroup, embed: 0.012 * S });

    const lanCapGeo = makeLatheProfile([
      [0, 0.105 * S], [0.024 * S, 0.098 * S], [rLantern * 1.12, 0.062 * S], [rLantern * 1.04, 0.048 * S], [0, 0.048 * S]
    ], 12);
    const lanBaseGeo = makeLatheProfile([
      [0, -0.095 * S], [rLantern * 0.92, -0.092 * S], [rLantern * 1.05, -0.062 * S], [0, -0.062 * S]
    ], 12);
    const lanCap = markNamedPart(makeMesh('lantern_cap', lanCapGeo, matBrass));
    lanCap.position.set(lanX, lanY, lanZ);
    const lanBase = makeMesh('lantern_base', lanBaseGeo, matBrass);
    lanBase.position.set(lanX, lanY, lanZ);

    const lanGlassGeo = makeLatheProfile([
      [0, -0.065 * S], [rLantern * 0.86, -0.060 * S], [rLantern * 0.95, 0], [rLantern * 0.84, 0.052 * S], [0, 0.055 * S]
    ], 12);
    const lanGlass = makeMesh('lantern_glass', lanGlassGeo, matGlass, false);
    lanGlass.position.set(lanX, lanY, lanZ);

    const lanBulb = makeMesh('lantern_glow_core', new THREE.SphereGeometry(0.032 * S, 10, 8), matGlow, false);
    lanBulb.position.set(lanX, lanY - 0.005 * S, lanZ);
    animGroup.add(lanCap, lanBase, lanGlass, lanBulb);
    lanCapGeo.dispose(); lanBaseGeo.dispose(); lanGlassGeo.dispose();

    for (let li = 0; li < 4; li++) {
      const ang = li * (Math.PI * 0.5) + Math.PI * 0.25;
      const rx = lanX + Math.cos(ang) * (rLantern * 0.98);
      const rz = lanZ + Math.sin(ang) * (rLantern * 0.98);
      makeStrutBetween(`lantern_rib_${li + 1}`, [rx, lanY - 0.068 * S, rz], [rx, lanY + 0.058 * S, rz], 0.006 * S, matBrass, { parent: animGroup, embed: 0.008 * S, radialSeg: 6 });
    }
  }

  // ---- 4. STRUCTURE TOGGLE 2: Clamped Side Drink Caddy + Coconut Drink + Rolled Towel ----
  if (hasSideCaddy) {
    const cx = L.caddyX;
    const cy = L.caddyY;
    const cz = L.caddyZ;

    makeStrutBetween('caddy_leg_l', [cx - 0.11 * S, L.skidH * 0.5, cz - 0.05 * S], [cx - 0.11 * S, cy - 0.015 * S, cz - 0.05 * S], 0.018 * S, matDarkWood, { parent: animGroup, embed: 0.014 * S });
    makeStrutBetween('caddy_leg_r', [cx + 0.11 * S, L.skidH * 0.5, cz - 0.05 * S], [cx + 0.11 * S, cy - 0.015 * S, cz - 0.05 * S], 0.018 * S, matDarkWood, { parent: animGroup, embed: 0.014 * S });
    makeStrutBetween('caddy_skid_bridge', [L.skidX, L.skidH * 0.65, cz - 0.05 * S], [cx + 0.11 * S, L.skidH * 0.65, cz - 0.05 * S], 0.020 * S, matBrass, { parent: animGroup, embed: 0.014 * S });

    const trayGeo = makeRecessedPanel(0.34 * S, 0.044 * S, 0.26 * S, 0.022 * S, 0.024 * S, 0.008 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('caddy_drink_tray', trayGeo, matWood));
    trayMesh.position.set(cx, cy, cz);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const lowerSlat = makeMesh('caddy_towel_shelf', makeRoundedBox(0.30 * S, 0.024 * S, 0.20 * S, 0.006 * S, 1, 2.5), matWood);
    lowerSlat.position.set(cx, 0.20 * S, cz - 0.03 * S);
    animGroup.add(lowerSlat);

    const rTowel = 0.058 * S;
    const towelGeo = makeLatheProfile([
      [0, -0.11 * S], [rTowel, -0.105 * S], [rTowel, 0.105 * S], [0, 0.11 * S]
    ], 12);
    const towel = markNamedPart(makeMesh('caddy_rolled_towel', towelGeo, matPillow));
    towel.rotation.z = Math.PI * 0.5;
    towel.position.set(cx, 0.212 * S + rTowel, cz - 0.03 * S);
    const towelBand = makeMesh('caddy_towel_strap', new THREE.TorusGeometry(rTowel + 0.004 * S, 0.008 * S, 6, 14), matRope);
    towelBand.rotation.y = Math.PI * 0.5;
    towelBand.position.set(cx, 0.212 * S + rTowel, cz - 0.03 * S);
    animGroup.add(towel, towelBand);
    towelGeo.dispose();

    const rCoconut = 0.056 * S;
    const cocoGeo = makeLatheProfile([
      [0, 0], [rCoconut * 0.72, 0.012 * S], [rCoconut, 0.052 * S], [rCoconut * 0.88, 0.095 * S], [rCoconut * 0.58, 0.108 * S], [0, 0.105 * S]
    ], 12);
    const coco = markNamedPart(makeMesh('caddy_coconut_drink', cocoGeo, matDarkWood));
    coco.position.set(cx - 0.06 * S, cy + 0.002 * S, cz);
    animGroup.add(coco);
    cocoGeo.dispose();

    const strawGeo = makeTaperedTube([
      [cx - 0.05 * S, cy + 0.085 * S, cz],
      [cx - 0.035 * S, cy + 0.175 * S, cz + 0.01 * S],
      [cx + 0.005 * S, cy + 0.195 * S, cz + 0.03 * S]
    ], 0.006 * S, 10, 6);
    const straw = makeMesh('caddy_drink_straw', strawGeo, matStripe);
    animGroup.add(straw);
    strawGeo.dispose();

    const paraCone = makeMesh('caddy_drink_parasol', bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.048 * S, 0.028 * S, 7))), matStripe);
    paraCone.position.set(cx - 0.088 * S, cy + 0.152 * S, cz - 0.018 * S);
    paraCone.rotation.set(-0.22, 0.3, 0.32);
    animGroup.add(paraCone);
    makeStrutBetween('caddy_parasol_pick', [cx - 0.068 * S, cy + 0.090 * S, cz - 0.005 * S], [cx - 0.088 * S, cy + 0.150 * S, cz - 0.018 * S], 0.0035 * S, matRope, { parent: animGroup, radialSeg: 5 });
  }

  // ---- 5. SOCKETS & ANALYTICAL COLLIDERS ----
  addSocket('seat_point', hammockSwingPivot, [0, -L.slingDrop + 0.035 * S, 0], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small', 'pickup']
  });
  addSocket(
    'tabletop_center',
    animGroup,
    hasSideCaddy ? [L.caddyX + 0.05 * S, L.caddyY + 0.010 * S, L.caddyZ] : [0, 0.095 * S, 0],
    [0, 0, 0],
    { accepts: ['prop_small', 'pickup'] }
  );
  addSocket(
    'top_stack',
    animGroup,
    [0, hasSunCanopy ? L.canopyH + 0.035 * S : L.hookY + 0.04 * S, 0],
    [0, 0, 0],
    { accepts: ['prop_small', 'vfx_status'] }
  );

  addAutoCollider(animGroup, {
    name: 'col_hammock_stand',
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