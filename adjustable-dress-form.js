// Asset: adjustable_dress_form | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Sculpted 8-panel dial-adjustable tailor's dress form with telescoping pedestal, articulated height-lock lever, rotating torso, and studio accessories.
export const meta = {
  id: 'adjustable_dress_form',
  name: 'Adjustable Dress Form',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'height_adjustable', 'rotatable_display', 'customizable_colorway'],
  sceneTags: ['tailor', 'dress_form', 'mannequin', 'sewing', 'atelier', 'retail', 'boutique', 'fashion'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown of turned neck finial for hats, fascinators, or display headwear',
    back_mount: 'Upper back torso anchor for draping capes, shawls, or wearable accessories',
    slot_1: 'Pedestal hub tray ledge for small sewing tools or chalk boxes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'atelier_linen',
      options: ['atelier_linen', 'couture_burgundy', 'studio_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    torsoSize: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.20,
      step: 0.05
    },
    hasAccessories: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    heightAdjust: {
      type: 'number',
      group: 'state',
      default: 0.25,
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
      label: 'Atelier Linen Form',
      values: { colorway: 'atelier_linen', accentColor: '', torsoSize: 1.0, hasAccessories: true, heightAdjust: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Petite Studio Form',
      values: { colorway: 'studio_slate', accentColor: '', torsoSize: 0.85, hasAccessories: false, heightAdjust: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Couture Form',
      values: { colorway: 'couture_burgundy', accentColor: '', torsoSize: 1.20, hasAccessories: true, heightAdjust: 1.0, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Laser Hem-Guide Mode',
      values: { colorway: 'studio_slate', accentColor: '#00E5FF', torsoSize: 1.05, hasAccessories: true, heightAdjust: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Burgundy Mannequin',
      values: { colorway: 'couture_burgundy', accentColor: '#FF9E2C', torsoSize: 1.10, hasAccessories: false, heightAdjust: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'tailor_cutting_table',
    'vintage_sewing_machine',
    'boutique_garment_rack',
    'atelier_thread_cabinet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeStrutBetween, makeSmoothBlob, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['atelier_linen', 'couture_burgundy', 'studio_slate'], 'atelier_linen');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const torsoSize = clamp(options.torsoSize, 0.85, 1.20, 1.0);
  const hasAccessories = options.hasAccessories !== undefined ? Boolean(options.hasAccessories) : true;
  const heightAdjust = clamp(options.heightAdjust, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, torsoSize, hasAccessories, heightAdjust, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    atelier_linen:    { cloth: '#E8DEC8', wood: '#7A4F2B', metal: '#D4A24C', iron: '#353B45', tape: '#C93B4B', measure: '#F2C94C', glow: '#FF9E2C' },
    couture_burgundy: { cloth: '#8C2D3C', wood: '#3B2B23', metal: '#E0B85C', iron: '#2C313A', tape: '#F2E7D5', measure: '#E8C568', glow: '#FF8A65' },
    studio_slate:     { cloth: '#4C5563', wood: '#D6B88D', metal: '#BCC8D4', iron: '#282D36', tape: '#2F6FD6', measure: '#F5F7FA', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.atelier_linen;
  const glowHex = resolveHex(accentColor, pal.glow);

  const L = strictLayout({
    S,
    torsoSize,
    footPadH: 0.024 * S,
    rBaseSpan: 0.285 * S,
    hubBotY: 0.145 * S,
    hubH: 0.135 * S,
    rHub: 0.056 * S,
    rPoleOuter: 0.021 * S,
    rPoleInner: 0.015 * S,
    collarY: 0.68 * S,
    liftStroke: 0.22 * S,
    torsoBaseY: 0.82 * S,
    torsoH: 0.74 * S,
    neckH: 0.095 * S,
    finialH: 0.085 * S,
    rNeck: 0.062 * S * (0.94 + 0.06 * torsoSize),
    rDial: 0.021 * S,
    rArmhole: 0.068 * S
  });

  const matCloth = makeMat('mat_form_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_form_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.02
  });
  const matMetal = makeMat('mat_form_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_form_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matTape = makeMat('mat_form_tape', 'secondary_trim', {
    color: pal.tape, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matMeasure = makeMat('mat_form_measure', 'primary_surface', {
    color: pal.measure, roughness: 0.52, metalness: 0.02
  });
  const matPearl = makeMat('mat_form_pearl', 'glass_clear', {
    color: '#FFF8EC', roughness: 0.12, metalness: 0.12
  });
  const matGlow = makeMat('mat_form_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.atelier_linen;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_form_cloth) matByName.mat_form_cloth.color.set(p.cloth);
    if (matByName.mat_form_wood) matByName.mat_form_wood.color.set(p.wood);
    if (matByName.mat_form_metal) matByName.mat_form_metal.color.set(p.metal);
    if (matByName.mat_form_iron) matByName.mat_form_iron.color.set(p.iron);
    if (matByName.mat_form_tape) matByName.mat_form_tape.color.set(p.tape);
    if (matByName.mat_form_measure) matByName.mat_form_measure.color.set(p.measure);
    if (matByName.mat_form_glow) {
      matByName.mat_form_glow.color.set(g);
      setDayEmissive(matByName.mat_form_glow, g, 0.16);
      setNightEmissive(matByName.mat_form_glow, g, 1.45);
    }
  });

  // 1. Pedestal Base & Splayed Quad-Pod Legs
  const hubGeo = makeLatheProfile([
    [0, 0],
    [L.rHub * 0.65, 0],
    [L.rHub * 0.92, L.hubH * 0.18],
    [L.rHub, L.hubH * 0.45],
    [L.rHub * 0.88, L.hubH * 0.78],
    [L.rHub * 0.62, L.hubH],
    [0, L.hubH]
  ], 16);
  const hubMesh = markNamedPart(makeMesh('pedestal_hub', hubGeo, matWood));
  hubMesh.position.set(0, L.hubBotY, 0);
  animGroup.add(hubMesh);
  hubGeo.dispose();

  const hubCollarGeo = makeLatheProfile([
    [0, 0], [L.rHub * 0.68, 0], [L.rHub * 0.72, 0.016 * S], [L.rPoleOuter * 1.45, 0.032 * S], [0, 0.032 * S]
  ], 14);
  const hubTopCollar = makeMesh('pedestal_hub_collar', hubCollarGeo, matMetal);
  hubTopCollar.position.set(0, L.hubBotY + L.hubH - 0.004 * S, 0);
  animGroup.add(hubTopCollar);
  hubCollarGeo.dispose();

  const hubFinialBotGeo = makeLatheProfile([
    [0, -0.045 * S], [0.018 * S, -0.032 * S], [0.026 * S, -0.012 * S], [L.rHub * 0.62, 0.006 * S], [0, 0.006 * S]
  ], 12);
  const hubFinialBot = makeMesh('pedestal_hub_drop', hubFinialBotGeo, matMetal);
  hubFinialBot.position.set(0, L.hubBotY, 0);
  animGroup.add(hubFinialBot);
  hubFinialBotGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.028 * S, L.footPadH * 0.55],
    [0.021 * S, L.footPadH],
    [0.018 * S, L.footPadH * 1.45],
    [0, L.footPadH * 1.45]
  ], 12);

  for (let i = 0; i < 4; i++) {
    const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
    const ca = Math.cos(ang), sa = Math.sin(ang);
    const legPts = [
      [ca * (L.rHub * 0.55), L.hubBotY + L.hubH * 0.58, sa * (L.rHub * 0.55)],
      [ca * (L.rBaseSpan * 0.44), L.hubBotY + L.hubH * 0.34, sa * (L.rBaseSpan * 0.44)],
      [ca * (L.rBaseSpan * 0.78), L.hubBotY * 0.52, sa * (L.rBaseSpan * 0.78)],
      [ca * L.rBaseSpan, L.footPadH * 0.95, sa * L.rBaseSpan]
    ];
    const legGeo = makeTaperedTube(legPts, [0.024 * S, 0.021 * S, 0.017 * S, 0.015 * S], 12, 8, {
      profile: 'd_trim', aspect: 1.25, normalHint: [0, 1, 0]
    });
    const legMesh = markNamedPart(makeMesh(`pedestal_leg_${i + 1}`, legGeo, matWood));
    animGroup.add(legMesh);
    legGeo.dispose();

    const footMesh = makeMesh(`pedestal_foot_${i + 1}`, footGeo, matMetal);
    footMesh.position.set(ca * L.rBaseSpan, 0, sa * L.rBaseSpan);
    animGroup.add(footMesh);
  }
  footGeo.dispose();

  // Outer Stationary Pole & Height-Lock Collar
  const outerPoleH = L.collarY - (L.hubBotY + L.hubH * 0.6);
  const outerPoleGeo = makeLatheProfile([
    [0, 0], [L.rPoleOuter, 0], [L.rPoleOuter, outerPoleH], [0, outerPoleH]
  ], 14);
  const outerPole = markNamedPart(makeMesh('pedestal_outer_pole', outerPoleGeo, matIron));
  outerPole.position.set(0, L.hubBotY + L.hubH * 0.6, 0);
  animGroup.add(outerPole);
  outerPoleGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, -0.028 * S],
    [L.rPoleOuter * 1.42, -0.024 * S],
    [L.rPoleOuter * 1.56, 0],
    [L.rPoleOuter * 1.48, 0.028 * S],
    [L.rPoleInner * 1.32, 0.036 * S],
    [0, 0.036 * S]
  ], 14);
  const clampCollar = markNamedPart(makeMesh('height_clamp_collar', collarGeo, matMetal));
  clampCollar.position.set(0, L.collarY, 0);
  animGroup.add(clampCollar);
  collarGeo.dispose();

  // Articulated Height-Lock Lever (hinge_mechanism)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.rPoleOuter * 1.48, L.collarY, 0], {
    role: 'clamp_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-45, 15] },
    defaultOpenRatio: heightAdjust
  }));
  const leverOff = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [0, 0, -heightAdjust * 0.42] });
  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.016 * S, 0.018 * S, 0.005 * S, 2, 2.4));
  const leverArm = makeMesh('clamp_lever_arm', leverArmGeo, matMetal);
  leverArm.position.set(-0.028 * S, 0, 0);
  const leverKnob = makeMesh('clamp_lever_knob', new THREE.SphereGeometry(0.015 * S, 10, 8), matWood);
  leverKnob.position.set(-0.064 * S, 0, 0);
  leverOff.add(leverArm, leverKnob);
  leverArmGeo.dispose();

  // 2. Telescoping Pole Lift & Rotating Torso Assembly
  const liftOffsetY = heightAdjust * L.liftStroke;
  const poleLiftPivot = markNamedPart(mountPivotAtLocal('pole_lift_pivot', animGroup, [0, L.collarY, 0], {
    role: 'height_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.liftStroke] },
    defaultOpenRatio: heightAdjust
  }));
  const poleLiftOff = makeOffsetGroup(poleLiftPivot, 'pole_lift_offset', { pos: [0, liftOffsetY, 0] });

  const innerPoleTopLocal = (L.torsoBaseY - L.collarY) + 0.08 * S;
  const innerPoleBotLocal = -(L.liftStroke + 0.14 * S);
  const innerPoleGeo = makeLatheProfile([
    [0, innerPoleBotLocal],
    [L.rPoleInner, innerPoleBotLocal],
    [L.rPoleInner, innerPoleTopLocal],
    [0, innerPoleTopLocal]
  ], 14);
  const innerPole = markNamedPart(makeMesh('telescoping_inner_pole', innerPoleGeo, matMetal));
  poleLiftOff.add(innerPole);
  innerPoleGeo.dispose();

  const torsoLocalY = L.torsoBaseY - L.collarY;
  const torsoYawPivot = markNamedPart(mountPivotAtLocal('torso_yaw_pivot', poleLiftOff, [0, torsoLocalY, 0], {
    role: 'turntable_spin',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  // Parametric Hourglass Dress Form Torso Evaluator (Local to torsoYawPivot, y in [0, L.torsoH])
  const sz = L.torsoSize;
  const TORSO_STATIONS = [
    { t: 0.00, rx: 0.158 * S * sz, rz: 0.114 * S * sz, cz: -0.004 * S },
    { t: 0.10, rx: 0.184 * S * sz, rz: 0.132 * S * sz, cz: -0.006 * S },
    { t: 0.24, rx: 0.172 * S * sz, rz: 0.122 * S * sz, cz: -0.004 * S },
    { t: 0.40, rx: 0.126 * S * sz, rz: 0.094 * S * sz, cz:  0.004 * S },
    { t: 0.54, rx: 0.144 * S * sz, rz: 0.112 * S * sz, cz:  0.012 * S },
    { t: 0.68, rx: 0.174 * S * sz, rz: 0.138 * S * sz, cz:  0.018 * S },
    { t: 0.80, rx: 0.168 * S * sz, rz: 0.114 * S * sz, cz:  0.006 * S },
    { t: 0.91, rx: 0.142 * S * sz, rz: 0.086 * S * sz, cz:  0.000 * S },
    { t: 1.00, rx: L.rNeck,        rz: L.rNeck * 0.94, cz:  0.000 * S }
  ];

  const evalTorsoSlice = (tVal) => {
    const t = clamp(tVal, 0, 1, 0);
    for (let i = 0; i < TORSO_STATIONS.length - 1; i++) {
      const a = TORSO_STATIONS[i], b = TORSO_STATIONS[i + 1];
      if (t >= a.t && t <= b.t) {
        const u = (t - a.t) / Math.max(1e-5, b.t - a.t);
        const s = u * u * (3 - 2 * u);
        return {
          y: t * L.torsoH,
          rx: a.rx + (b.rx - a.rx) * s,
          rz: a.rz + (b.rz - a.rz) * s,
          cz: a.cz + (b.cz - a.cz) * s
        };
      }
    }
    const last = TORSO_STATIONS[TORSO_STATIONS.length - 1];
    return { y: L.torsoH, rx: last.rx, rz: last.rz, cz: last.cz };
  };

  const evalTorsoSurface = (tVal, angRad, offset = 0) => {
    const sl = evalTorsoSlice(tVal);
    const nx = Math.cos(angRad), nz = Math.sin(angRad);
    return [
      nx * (sl.rx + offset),
      sl.y,
      sl.cz + nz * (sl.rz + offset)
    ];
  };

  // Sculpted Torso Loft (8-panel adjustable body silhouette)
  const torsoPath = TORSO_STATIONS.map((st) => [0, st.t * L.torsoH, st.cz]);
  const torsoStations = TORSO_STATIONS.map((st) => ({
    t: st.t, profile: 'circle', scaleX: st.rx, scaleY: st.rz
  }));
  const torsoGeo = makeLoftSurface(torsoPath, torsoStations, {
    tubularSeg: 24, radialSeg: 24, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
  });
  const torsoMesh = markNamedPart(makeMesh('dress_form_torso', torsoGeo, matCloth));
  torsoYawPivot.add(torsoMesh);
  torsoGeo.dispose();

  // Hip Base Cap Plate & Neck Cylinder + Turned Wood Finial
  const hipCapGeo = makeLatheProfile([
    [0, -0.022 * S],
    [0.142 * S * sz, -0.022 * S],
    [0.158 * S * sz, -0.008 * S],
    [0.156 * S * sz, 0.010 * S],
    [0, 0.010 * S]
  ], 20, [1.0, 1.0, 0.72]);
  const hipCapMesh = markNamedPart(makeMesh('torso_hip_cap', hipCapGeo, matWood));
  hipCapMesh.position.set(0, 0, -0.004 * S);
  torsoYawPivot.add(hipCapMesh);
  hipCapGeo.dispose();

  const neckGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rNeck * 1.04, -0.012 * S],
    [L.rNeck * 0.96, L.neckH * 0.55],
    [L.rNeck * 0.98, L.neckH],
    [0, L.neckH]
  ], 16, [1.0, 1.0, 0.94]);
  const neckMesh = markNamedPart(makeMesh('torso_neck', neckGeo, matCloth));
  neckMesh.position.set(0, L.torsoH, 0);
  torsoYawPivot.add(neckMesh);
  neckGeo.dispose();

  const neckCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rNeck * 1.16, 0],
    [L.rNeck * 1.18, 0.018 * S],
    [L.rNeck * 1.04, 0.026 * S],
    [0, 0.026 * S]
  ], 16);
  const neckCollar = makeMesh('neck_brass_collar', neckCollarGeo, matMetal);
  neckCollar.position.set(0, L.torsoH + L.neckH - 0.006 * S, 0);
  torsoYawPivot.add(neckCollar);
  neckCollarGeo.dispose();

  const neckGlowRingGeo = makeLatheProfile([
    [0, 0], [L.rNeck * 1.19, 0], [L.rNeck * 1.19, 0.005 * S], [0, 0.005 * S]
  ], 16);
  const neckGlowRing = makeMesh('neck_scale_indicator', neckGlowRingGeo, matGlow, false);
  neckGlowRing.position.set(0, L.torsoH + L.neckH + 0.004 * S, 0);
  torsoYawPivot.add(neckGlowRing);
  neckGlowRingGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0],
    [L.rNeck * 0.96, 0],
    [L.rNeck * 1.12, L.finialH * 0.24],
    [L.rNeck * 0.62, L.finialH * 0.56],
    [L.rNeck * 0.78, L.finialH * 0.78],
    [L.rNeck * 0.34, L.finialH * 0.94],
    [0, L.finialH]
  ], 16);
  const finialMesh = markNamedPart(makeMesh('neck_wood_finial', finialGeo, matWood));
  finialMesh.position.set(0, L.torsoH + L.neckH + 0.016 * S, 0);
  torsoYawPivot.add(finialMesh);
  finialGeo.dispose();

  // Armhole End-Caps (Left & Right Shoulder Silhouettes)
  const armCapGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rArmhole * 0.92, -0.012 * S],
    [L.rArmhole, 0.004 * S],
    [L.rArmhole * 0.86, 0.012 * S],
    [0, 0.012 * S]
  ], 14, [1.0, 1.0, 0.82]);
  const slShoulder = evalTorsoSlice(0.84);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const armCap = makeMesh(`shoulder_armhole_${tag}`, armCapGeo, matWood);
    armCap.position.set(sgn * (slShoulder.rx - 0.006 * S), slShoulder.y, slShoulder.cz);
    armCap.rotation.z = -sgn * (Math.PI * 0.44);
    torsoYawPivot.add(armCap);
  }
  armCapGeo.dispose();

  // 3. Signature Adjustable Expansion Seams, Horizontal Tailor Tapes & 12 Sizing Dials
  const seamAngles = [
    Math.PI * 0.5, -Math.PI * 0.5, 0, Math.PI,
    Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.25, -Math.PI * 0.75
  ];
  for (let si = 0; si < seamAngles.length; si++) {
    const ang = seamAngles[si];
    const isMajor = si < 4;
    const tMax = isMajor ? 0.96 : 0.88;
    const pts = [];
    for (let k = 0; k <= 10; k++) {
      pts.push(evalTorsoSurface(0.02 + (tMax - 0.02) * (k / 10), ang, isMajor ? 0.002 * S : 0.0015 * S));
    }
    const seamGeo = makeTaperedTube(pts, isMajor ? 0.0048 * S : 0.0026 * S, 12, 6, {
      profile: 'strap', aspect: 0.45
    });
    const seamMesh = makeMesh(`torso_expansion_seam_${si + 1}`, seamGeo, isMajor ? matIron : matTape);
    torsoYawPivot.add(seamMesh);
    seamGeo.dispose();
  }

  // Horizontal Bust, Waist & Hip Tailor's Ribbon Tapes
  for (const [bName, bT] of [['hip', 0.14], ['waist', 0.40], ['bust', 0.68]]) {
    const ringPts = [];
    const ringN = 24;
    for (let k = 0; k < ringN; k++) {
      ringPts.push(evalTorsoSurface(bT, (k / ringN) * Math.PI * 2, 0.0025 * S));
    }
    const bandGeo = makeTaperedTube(ringPts, 0.0046 * S, 24, 6, {
      closed: true, profile: 'strap', aspect: 0.42, normalHint: [0, 1, 0]
    });
    const bandMesh = makeMesh(`torso_tape_${bName}`, bandGeo, matTape);
    torsoYawPivot.add(bandMesh);
    bandGeo.dispose();
  }

  // 12 Knurled Sizing Dials (Bust, Waist, Hip x Front/Back/Left/Right)
  const dialGeo = makeLatheProfile([
    [0, -0.009 * S],
    [L.rDial, -0.009 * S],
    [L.rDial * 1.06, -0.003 * S],
    [L.rDial * 1.06, 0.005 * S],
    [L.rDial * 0.86, 0.009 * S],
    [0, 0.009 * S]
  ], 12);
  const dialPinGeo = makeLatheProfile([
    [0, 0], [L.rDial * 0.42, 0], [L.rDial * 0.42, 0.012 * S], [0, 0.012 * S]
  ], 10);

  const dialRows = [['hip', 0.14], ['waist', 0.40], ['bust', 0.68]];
  const dialDirs = [
    ['front', Math.PI * 0.5, [Math.PI * 0.5, 0, 0]],
    ['back', -Math.PI * 0.5, [-Math.PI * 0.5, 0, 0]],
    ['left', 0, [0, 0, -Math.PI * 0.5]],
    ['right', Math.PI, [0, 0, Math.PI * 0.5]]
  ];
  for (const [rTag, rT] of dialRows) {
    for (const [dTag, dAng, dRot] of dialDirs) {
      const pSurf = evalTorsoSurface(rT, dAng, 0.004 * S);
      const dial = makeMesh(`sizing_dial_${rTag}_${dTag}`, dialGeo, matMetal);
      dial.position.set(pSurf[0], pSurf[1], pSurf[2]);
      dial.rotation.set(dRot[0], dRot[1], dRot[2]);
      const hubPin = makeMesh(`sizing_dial_cap_${rTag}_${dTag}`, dialPinGeo, matIron);
      hubPin.position.set(pSurf[0], pSurf[1], pSurf[2]);
      hubPin.rotation.set(dRot[0], dRot[1], dRot[2]);
      torsoYawPivot.add(dial, hubPin);
    }
  }
  dialGeo.dispose();
  dialPinGeo.dispose();

  // 4. Optional Tailor's Studio Accessories (hasAccessories)
  if (hasAccessories) {
    // A. Asymmetric Draped Measuring Tape over Left Shoulder (+X)
    const tapePts = [
      evalTorsoSurface(0.28, Math.PI * 0.36, 0.009 * S),
      evalTorsoSurface(0.46, Math.PI * 0.34, 0.010 * S),
      evalTorsoSurface(0.68, Math.PI * 0.32, 0.011 * S),
      evalTorsoSurface(0.86, Math.PI * 0.24, 0.012 * S),
      [0.095 * S * sz, L.torsoH * 0.96, 0.006 * S],
      evalTorsoSurface(0.84, -Math.PI * 0.26, 0.012 * S),
      evalTorsoSurface(0.64, -Math.PI * 0.34, 0.010 * S),
      evalTorsoSurface(0.42, -Math.PI * 0.36, 0.009 * S)
    ];
    const measureGeo = makeTaperedTube(tapePts, 0.011 * S, 22, 6, {
      profile: 'ribbon', aspect: 0.22
    });
    const measureMesh = markNamedPart(makeMesh('draped_measuring_tape', measureGeo, matMeasure));
    torsoYawPivot.add(measureMesh);
    measureGeo.dispose();

    const tipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.016 * S, 0.007 * S, 0.002 * S, 1, 2.4));
    for (const [ti, tp] of [[1, tapePts[0]], [2, tapePts[tapePts.length - 1]]]) {
      const tip = makeMesh(`measure_tape_tip_${ti}`, tipGeo, matMetal);
      tip.position.set(tp[0], tp[1], tp[2]);
      torsoYawPivot.add(tip);
    }
    tipGeo.dispose();

    // B. Pincushion + Pearl-Headed Tailor Pins on Upper Right Collar (-X)
    const pinPos = evalTorsoSurface(0.82, Math.PI * 0.72, 0.016 * S);
    const cushionGeo = makeSmoothBlob(0.032 * S, {
      wSeg: 12, hSeg: 8, amp: 0.06, freq: 5.0, scaleX: 1.0, scaleY: 0.68, scaleZ: 1.0, seed: 11
    });
    const cushionMesh = markNamedPart(makeMesh('shoulder_pincushion', cushionGeo, matTape));
    cushionMesh.position.set(pinPos[0], pinPos[1], pinPos[2]);
    cushionMesh.rotation.set(0.35, -0.3, 0.55);
    torsoYawPivot.add(cushionMesh);
    cushionGeo.dispose();

    const pinHeadGeo = new THREE.SphereGeometry(0.0058 * S, 8, 6);
    const pinOffsets = [
      [-0.016, 0.026, 0.014],
      [-0.028, 0.018, 0.004],
      [-0.006, 0.030, 0.022],
      [-0.022, 0.024, -0.008]
    ];
    for (let pi = 0; pi < pinOffsets.length; pi++) {
      const po = pinOffsets[pi];
      const pEnd = [pinPos[0] + po[0] * S, pinPos[1] + po[1] * S, pinPos[2] + po[2] * S];
      makeStrutBetween(`tailor_pin_shaft_${pi + 1}`, pinPos, pEnd, 0.0014 * S, matMetal, {
        parent: torsoYawPivot, embed: 0.004 * S, radialSeg: 6
      });
      const pHead = makeMesh(`tailor_pin_head_${pi + 1}`, pinHeadGeo, matPearl);
      pHead.position.set(pEnd[0], pEnd[1], pEnd[2]);
      torsoYawPivot.add(pHead);
    }
    pinHeadGeo.dispose();

    // C. Hanging Tailor's Size Chart Tag (Right Hip) with 256px Decal
    const tagAnchor = evalTorsoSurface(0.34, Math.PI * 0.88, 0.014 * S);
    const tagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.034 * S, 0.048 * S], [0.034 * S, 0.048 * S], [0.034 * S, -0.048 * S], [-0.034 * S, -0.048 * S]],
      0.006 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
    ));
    const tagMesh = markNamedPart(makeMesh('tailor_size_tag', tagGeo, matWood));
    tagMesh.position.set(tagAnchor[0] - 0.012 * S, tagAnchor[1] - 0.042 * S, tagAnchor[2] + 0.008 * S);
    tagMesh.rotation.set(0.08, -Math.PI * 0.32, 0.06);
    torsoYawPivot.add(tagMesh);
    tagGeo.dispose();

    makeStrutBetween('tailor_tag_cord', evalTorsoSurface(0.40, Math.PI * 0.92, 0.004 * S),
      [tagAnchor[0] - 0.012 * S, tagAnchor[1] + 0.004 * S, tagAnchor[2] + 0.008 * S],
      0.0018 * S, matMetal, { parent: torsoYawPivot, radialSeg: 6 });

    const matTagDecal = makeCanvasDecal('mat_tailor_tag_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F6EFE0';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#7A4F2B';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#353B45';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('ATELIER', w * 0.5, 48, w - 28);
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.fillText('M / 38', w * 0.5, 106, w - 28);
      ctx2d.fillStyle = '#525964';
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.fillText('B:92 W:70 H:98', w * 0.5, 150, w - 24);
      ctx2d.fillText('ADJUSTABLE', w * 0.5, 182, w - 24);
    }, { width: 192, height: 224, roughness: 0.55, metalness: 0.02 });
    mountSurfaceDecal('tailor_tag_face', tagMesh, matTagDecal, [0.058 * S, 0.082 * S], {
      face: '+z', surfaceOffset: 0.0025 * S, parent: torsoYawPivot
    });

    // D. Pole-Mounted Hem-Marker Gauge Arm & Laser Sight (Right Side +X)
    const hemY = 0.52 * S;
    const hemArmX = 0.165 * S;
    const hemClampGeo = makeLatheProfile([
      [0, -0.016 * S], [L.rPoleOuter * 1.48, -0.016 * S], [L.rPoleOuter * 1.48, 0.016 * S], [0, 0.016 * S]
    ], 12);
    const hemClamp = makeMesh('hem_marker_clamp', hemClampGeo, matIron);
    hemClamp.position.set(0, hemY, 0);
    animGroup.add(hemClamp);
    hemClampGeo.dispose();

    makeStrutBetween('hem_marker_arm', [0, hemY, 0], [hemArmX, hemY, 0.03 * S], 0.008 * S, matMetal, {
      parent: animGroup, embed: 0.010 * S
    });
    makeStrutBetween('hem_marker_rod', [hemArmX, hemY - 0.22 * S, 0.03 * S], [hemArmX, hemY + 0.24 * S, 0.03 * S],
      0.0055 * S, matMetal, { parent: animGroup, embed: 0.008 * S });

    const hemSlideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.038 * S, 0.007 * S, 2, 2.5));
    const hemSlide = markNamedPart(makeMesh('hem_marker_head', hemSlideGeo, matIron));
    hemSlide.position.set(hemArmX, hemY + 0.06 * S, 0.03 * S);
    animGroup.add(hemSlide);
    hemSlideGeo.dispose();

    const hemLedGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    const hemLed = makeMesh('hem_marker_laser_sight', hemLedGeo, matGlow, false);
    hemLed.position.set(hemArmX - 0.022 * S, hemY + 0.06 * S, 0.03 * S);
    animGroup.add(hemLed);
    hemLedGeo.dispose();

    const bulbGeo = makeSmoothBlob(0.026 * S, {
      wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.5, scaleX: 0.85, scaleY: 1.25, scaleZ: 0.85, seed: 5
    });
    const chalkBulb = makeMesh('hem_chalk_bulb', bulbGeo, matTape);
    chalkBulb.position.set(hemArmX + 0.032 * S, hemY - 0.02 * S, 0.03 * S);
    animGroup.add(chalkBulb);
    bulbGeo.dispose();

    makeStrutBetween('hem_chalk_tube', [hemArmX + 0.015 * S, hemY + 0.052 * S, 0.03 * S],
      [hemArmX + 0.032 * S, hemY + 0.006 * S, 0.03 * S], 0.0045 * S, matIron, { parent: animGroup, radialSeg: 6 });
  }

  // 5. Sockets & Analytical Colliders
  const finialTopLocalY = L.torsoH + L.neckH + 0.016 * S + L.finialH;
  const slBust = evalTorsoSlice(0.68);
  addSocket('top_stack', torsoYawPivot, [0, finialTopLocalY, 0], [0, 0, 0], {
    accepts: ['hat', 'helmet', 'prop_small']
  });
  addSocket('back_mount', torsoYawPivot, [0, slBust.y, slBust.cz - slBust.rz - 0.012 * S], [0, Math.PI, 0], {
    accepts: ['cape_gear', 'backpack', 'wings']
  });
  addSocket('slot_1', animGroup, [0, L.hubBotY + L.hubH + 0.028 * S, L.rHub * 0.45], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addCollider({
    name: 'col_dress_form_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.collarY * 0.5, 0],
    halfExtents: [L.rBaseSpan * 0.92, L.collarY * 0.5, L.rBaseSpan * 0.92],
    layer: 'prop'
  });
  addAutoCollider(torsoYawPivot, {
    name: 'col_dress_form_torso',
    type: 'capsule',
    parentNode: torsoYawPivot,
    axis: 'y',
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