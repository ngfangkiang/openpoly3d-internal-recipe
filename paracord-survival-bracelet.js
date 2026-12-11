// Asset: paracord_survival_bracelet | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Sculpted cobra-weave 550 paracord survival bracelet with sliding ferrocerium clasp,
// flip-up serrated fire-striker lever, integrated whistle, stainless D-ring, and compass pod.

export const meta = {
  id: 'paracord_survival_bracelet',
  name: 'Paracord Survival Bracelet',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_clasp', 'survival_gear', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'survival', 'paracord', 'bracelet', 'compass', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the bracelet loop for resting small camp pickups or fire-tinder bundles',
    slot_1: 'Side stainless D-ring shackle anchor for clipping mini carabiner or survival tags',
    top_stack: 'Rear crown plate anchor for stacking small camp props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ranger_olive',
      options: ['ranger_olive', 'rescue_orange', 'midnight_tactical']
    },
    bandWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.11,
      min: 0.08,
      max: 0.15,
      step: 0.01
    },
    knotCount: {
      type: 'number',
      group: 'structure',
      default: 14,
      min: 10,
      max: 18,
      step: 2
    },
    hasCompassModule: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ranger Olive Survival',
      values: { colorway: 'ranger_olive', bandWidth: 0.11, knotCount: 14, hasCompassModule: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Slim Cord',
      values: { colorway: 'midnight_tactical', bandWidth: 0.08, knotCount: 10, hasCompassModule: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Rescue Expedition',
      values: { colorway: 'rescue_orange', bandWidth: 0.15, knotCount: 18, hasCompassModule: true, openAmount: 0.5, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Tactical Lume',
      values: { colorway: 'midnight_tactical', bandWidth: 0.12, knotCount: 16, hasCompassModule: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Fire-Starter Mode',
      values: { colorway: 'rescue_orange', bandWidth: 0.10, knotCount: 12, hasCompassModule: false, openAmount: 0.7, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'brass_pocket_compass',
    'camping_storm_lantern',
    'flint_firestarter_kit',
    'canvas_expedition_pack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, strictLayout,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ranger_olive', 'rescue_orange', 'midnight_tactical'], 'ranger_olive');
  const bandWidth = clamp(options.bandWidth, 0.08, 0.15, 0.11);
  const knotCount = clampInt(options.knotCount, 10, 18, 14);
  const hasCompassModule = options.hasCompassModule !== undefined ? Boolean(options.hasCompassModule) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, bandWidth, knotCount, hasCompassModule, openAmount, nightMode, scale: S
  });

  const PALETTES = {
    ranger_olive:      { cord: '#3F6342', tracer: '#9C7A4C', polymer: '#2E333B', metal: '#B8C4D0', ferro: '#3A3E46', lume: '#6BFF9E' },
    rescue_orange:     { cord: '#D95D2B', tracer: '#2E333B', polymer: '#2B3038', metal: '#C6D0DA', ferro: '#3A3E46', lume: '#FF9E2C' },
    midnight_tactical: { cord: '#323A46', tracer: '#4F6D8A', polymer: '#232830', metal: '#9AA7B5', ferro: '#2E323A', lume: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.ranger_olive;
  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const bandH = bandWidth * S;
  const midY = bandH * 0.5;
  const rX = 0.205 * S;
  const rZ = 0.165 * S;
  const cordThick = 0.038 * S;
  const rCore = 0.014 * S;
  const buckleHalfAng = 0.42;
  const buckleW = 0.152 * S;
  const buckleH = bandH * 1.04;
  const buckleD = 0.072 * S;
  const claspSlideMax = 0.068 * S;
  const rCompass = 0.056 * S;
  const rFerro = 0.011 * S;
  const L = strictLayout({
    S, bandH, midY, rX, rZ, cordThick, rCore, buckleHalfAng,
    buckleW, buckleH, buckleD, claspSlideMax, rCompass, rFerro,
    knotCount, hasCompassModule: hasCompassModule ? 1 : 0
  });

  const matCord = makeMat('mat_paracord_primary', 'primary_surface', {
    color: pal.cord, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket', weathering: roleProfile.weatheringPreset
  });
  const matTracer = makeMat('mat_paracord_tracer', 'cloth_accent', {
    color: pal.tracer, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matPolymer = makeMat('mat_buckle_polymer', 'secondary_trim', {
    color: pal.polymer, roughness: 0.52, metalness: 0.06, microKind: 'knurled_grip'
  });
  const matMetal = makeMat('mat_survival_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matFerro = makeMat('mat_ferro_flint', 'stone_mineral', {
    color: pal.ferro, roughness: 0.88, metalness: 0.04, microKind: 'stone'
  });
  const matGlass = makeMat('mat_compass_glass', 'glass_clear', {
    color: '#D8F3FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
  });
  const matLume = makeMat('mat_tritium_lume', 'emissive_core', {
    color: pal.lume, roughness: 0.14, metalness: 0.08,
    emissive: pal.lume, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: pal.lume, dayEmissiveIntensity: 0.16,
    nightEmissive: pal.lume, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matCompassDial = makeCanvasDecal('mat_compass_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.46;
    ctx2d.fillStyle = '#181E26';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#6BFF9E';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.88, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const major = i % 6 === 0;
      const r0 = rOuter * (major ? 0.68 : 0.78);
      const r1 = rOuter * 0.86;
      ctx2d.strokeStyle = major ? '#FFF6E5' : '#8A98A8';
      ctx2d.lineWidth = major ? 4 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx2d.stroke();
    }

    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillStyle = '#FF5252';
    ctx2d.fillText('N', cx, cy - rOuter * 0.48, 36);
    ctx2d.fillStyle = '#E6EDF5';
    ctx2d.fillText('S', cx, cy + rOuter * 0.50, 36);
    ctx2d.fillText('E', cx + rOuter * 0.50, cy, 36);
    ctx2d.fillText('W', cx - rOuter * 0.50, cy, 36);

    ctx2d.fillStyle = '#FF5252';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - rOuter * 0.34);
    ctx2d.lineTo(cx + 10, cy);
    ctx2d.lineTo(cx - 10, cy);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#E6EDF5';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy + rOuter * 0.34);
    ctx2d.lineTo(cx + 10, cy);
    ctx2d.lineTo(cx - 10, cy);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 9, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, transparent: true,
    roughness: 0.34, metalness: 0.12,
    dayEmissive: pal.lume, dayEmissiveIntensity: 0.06,
    nightEmissive: pal.lume, nightEmissiveIntensity: 0.78,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ranger_olive;
    if (matByName.mat_paracord_primary) matByName.mat_paracord_primary.color.set(p.cord);
    if (matByName.mat_paracord_tracer) matByName.mat_paracord_tracer.color.set(p.tracer);
    if (matByName.mat_buckle_polymer) matByName.mat_buckle_polymer.color.set(p.polymer);
    if (matByName.mat_survival_metal) matByName.mat_survival_metal.color.set(p.metal);
    if (matByName.mat_ferro_flint) matByName.mat_ferro_flint.color.set(p.ferro);
    if (matByName.mat_tritium_lume) {
      matByName.mat_tritium_lume.color.set(p.lume);
      setDayEmissive(matByName.mat_tritium_lume, p.lume, 0.16);
      setNightEmissive(matByName.mat_tritium_lume, p.lume, 1.35);
    }
    if (matByName.mat_compass_dial) {
      setDayEmissive(matByName.mat_compass_dial, p.lume, 0.06);
      setNightEmissive(matByName.mat_compass_dial, p.lume, 0.78);
    }
  });

  const evalOvalFrame = (th) => {
    const x = L.rX * Math.sin(th);
    const z = L.rZ * Math.cos(th);
    const nxRaw = Math.sin(th) / L.rX;
    const nzRaw = Math.cos(th) / L.rZ;
    const nLen = Math.hypot(nxRaw, nzRaw) || 1;
    const nx = nxRaw / nLen;
    const nz = nzRaw / nLen;
    return { x, z, nx, nz, yaw: Math.atan2(nx, nz) };
  };

  // 1. Twin continuous inner paracord core strands embedding into the front buckle bars
  const corePtsTop = [];
  const corePtsBot = [];
  const coreSamples = 32;
  const startTh = L.buckleHalfAng - 0.16;
  const endTh = Math.PI * 2 - L.buckleHalfAng + 0.16;
  for (let i = 0; i <= coreSamples; i++) {
    const th = startTh + (i / coreSamples) * (endTh - startTh);
    const f = evalOvalFrame(th);
    corePtsTop.push([f.x, L.midY + L.bandH * 0.23, f.z]);
    corePtsBot.push([f.x, L.midY - L.bandH * 0.23, f.z]);
  }
  const coreTopGeo = makeTaperedTube(corePtsTop, L.rCore, 30, 8);
  const coreBotGeo = makeTaperedTube(corePtsBot, L.rCore, 30, 8);
  animGroup.add(markNamedPart(makeMesh('paracord_core_top', coreTopGeo, matTracer)));
  animGroup.add(markNamedPart(makeMesh('paracord_core_bot', coreBotGeo, matTracer)));
  coreTopGeo.dispose();
  coreBotGeo.dispose();

  // 2. Sculpted cobra-weave paracord knots around the oval perimeter
  const weaveStart = L.buckleHalfAng + 0.05;
  const weaveSpan = (Math.PI * 2 - L.buckleHalfAng * 2) - 0.10;
  const arcPerKnot = (weaveSpan * ((L.rX + L.rZ) * 0.5)) / L.knotCount;
  const knotW = Math.min(0.058 * S, arcPerKnot * 0.94);

  const knotBodyGeo = makeRoundedBox(knotW, L.bandH * 0.96, L.cordThick, 0.012 * S, 1, 2.35);
  const knotRidgeGeo = makeRoundedBox(knotW * 0.86, L.bandH * 0.64, L.cordThick * 0.44, 0.008 * S, 1, 2.4);
  const edgeBightGeo = makeRoundedBox(knotW * 0.72, 0.018 * S, L.cordThick * 0.88, 0.006 * S, 1, 2.4);

  for (let i = 0; i < L.knotCount; i++) {
    const th = weaveStart + ((i + 0.5) / L.knotCount) * weaveSpan;
    const f = evalOvalFrame(th);
    const knotMat = i % 2 === 0 ? matCord : matCord;
    const ridgeMat = i % 2 === 0 ? matCord : matTracer;

    const knot = makeMesh(`paracord_knot_${i + 1}`, knotBodyGeo, knotMat);
    knot.position.set(f.x, L.midY, f.z);
    knot.rotation.y = f.yaw;
    animGroup.add(knot);

    const ridge = makeMesh(`paracord_chevron_${i + 1}`, knotRidgeGeo, ridgeMat);
    ridge.position.set(f.x + f.nx * (L.cordThick * 0.36), L.midY, f.z + f.nz * (L.cordThick * 0.36));
    ridge.rotation.order = 'YXZ';
    ridge.rotation.y = f.yaw;
    ridge.rotation.z = (i % 2 === 0 ? 1 : -1) * 0.24;
    animGroup.add(ridge);

    const bightTop = makeMesh(`paracord_bight_top_${i + 1}`, edgeBightGeo, matTracer);
    bightTop.position.set(f.x, L.bandH - 0.008 * S, f.z);
    bightTop.rotation.y = f.yaw;
    animGroup.add(bightTop);
  }
  knotBodyGeo.dispose();
  knotRidgeGeo.dispose();
  edgeBightGeo.dispose();

  // 3. Front Quick-Release Tactical Buckle Housing (+Z) with Whistle & Anchor Bars
  const buckleBodyGeo = makeRecessedPanel(L.buckleW, L.buckleH, L.buckleD, 0.018 * S, 0.044 * S, 0.010 * S, { upAxis: '+z' });
  const buckleBody = markNamedPart(makeMesh('buckle_female_housing', buckleBodyGeo, matPolymer));
  buckleBody.position.set(0, L.buckleH * 0.5, L.rZ + 0.006 * S);
  animGroup.add(buckleBody);
  buckleBodyGeo.dispose();

  const anchorBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.buckleH * 0.92, 0.030 * S, 0.006 * S, 1, 2.8));
  const latchTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, L.buckleH * 0.56, 0.036 * S, 0.006 * S, 1, 2.5));
  const lumePipGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const anchor = makeMesh(`buckle_anchor_bar_${tag}`, anchorBarGeo, matMetal);
    anchor.position.set(sx * (L.buckleW * 0.5 + 0.008 * S), L.midY, L.rZ - 0.006 * S);
    animGroup.add(anchor);

    const latch = makeMesh(`buckle_release_latch_${tag}`, latchTabGeo, matPolymer);
    latch.position.set(sx * (L.buckleW * 0.5 + 0.006 * S), L.midY, L.rZ + 0.022 * S);
    animGroup.add(latch);

    const pip = makeMesh(`buckle_lume_pip_${tag}`, lumePipGeo, matLume, false);
    pip.position.set(sx * (L.buckleW * 0.5 + 0.015 * S), L.midY, L.rZ + 0.024 * S);
    animGroup.add(pip);
  }
  anchorBarGeo.dispose();
  latchTabGeo.dispose();
  lumePipGeo.dispose();

  // Asymmetric emergency rescue whistle integrated onto upper-left front buckle shoulder
  const whistleBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.034 * S, 0.048 * S, 0.007 * S, 1, 2.6));
  const whistleBody = markNamedPart(makeMesh('buckle_whistle_chamber', whistleBodyGeo, matPolymer));
  whistleBody.position.set(L.buckleW * 0.34, L.buckleH + 0.012 * S, L.rZ + 0.002 * S);
  animGroup.add(whistleBody);
  whistleBodyGeo.dispose();

  const whistleSlotGeo = makeRoundedBox(0.024 * S, 0.014 * S, 0.016 * S, 0.003 * S, 1, 2.6);
  const whistleSlot = makeMesh('buckle_whistle_port', whistleSlotGeo, matMetal);
  whistleSlot.position.set(L.buckleW * 0.34, L.buckleH + 0.024 * S, L.rZ + 0.016 * S);
  animGroup.add(whistleSlot);
  whistleSlotGeo.dispose();

  // 4. Articulated Prismatic Slide: Male Clasp Cap + Twin Prongs + Ferrocerium Fire-Starter Rod
  const claspPivot = markNamedPart(mountPivotAtLocal('drawer_clasp_pivot', animGroup, [0, L.midY, L.rZ + L.buckleD * 0.5 + 0.006 * S], {
    role: 'clasp_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.claspSlideMax] },
    defaultOpenRatio: openAmount
  }));
  const claspOffset = makeOffsetGroup(claspPivot, 'drawer_clasp_offset', { rot: [0, 0, 0], pos: [0, 0, openAmount * L.claspSlideMax] });

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.buckleW * 0.88, L.buckleH * 0.90, 0.028 * S, 0.009 * S, 2, 2.5));
  const capMesh = markNamedPart(makeMesh('clasp_male_cap', capGeo, matPolymer));
  capMesh.position.set(0, 0, 0.012 * S);
  claspOffset.add(capMesh);
  capGeo.dispose();

  const capPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.buckleW * 0.56, L.buckleH * 0.52, 0.010 * S, 0.004 * S, 1, 2.8));
  const capPlate = makeMesh('clasp_front_emblem', capPlateGeo, matMetal);
  capPlate.position.set(0, 0, 0.025 * S);
  claspOffset.add(capPlate);
  capPlateGeo.dispose();

  const prongGeo = makeRoundedBox(0.016 * S, L.buckleH * 0.44, 0.058 * S, 0.004 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    const prong = makeMesh(`clasp_prong_${sx > 0 ? 'l' : 'r'}`, prongGeo, matPolymer);
    prong.position.set(sx * (L.buckleW * 0.28), 0, -0.022 * S);
    claspOffset.add(prong);
  }
  prongGeo.dispose();

  const ferroGeo = makeLatheProfile([
    [0, -0.056 * S], [L.rFerro, -0.056 * S], [L.rFerro, 0.006 * S], [0, 0.006 * S]
  ], 12);
  const ferroMesh = markNamedPart(makeMesh('clasp_ferro_rod', ferroGeo, matFerro));
  ferroMesh.rotation.x = Math.PI * 0.5;
  claspOffset.add(ferroMesh);
  ferroGeo.dispose();

  // 5. Articulated Hinged Lever: Fold-Out Serrated Stainless Fire-Striker Blade
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.buckleW * 0.14, L.buckleH + 0.004 * S, L.rZ - 0.016 * S], {
    role: 'striker_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const knuckleGeo = makeLatheProfile([
    [0, -0.026 * S], [0.012 * S, -0.026 * S], [0.012 * S, 0.026 * S], [0, 0.026 * S]
  ], 10);
  const knuckleMesh = makeMesh('striker_hinge_knuckle', knuckleGeo, matMetal);
  knuckleMesh.rotation.z = Math.PI * 0.5;
  leverOffset.add(knuckleMesh);
  knuckleGeo.dispose();

  const bladePts = [
    [-0.024 * S, 0], [0.024 * S, 0],
    [0.022 * S, 0.022 * S], [0.014 * S, 0.028 * S],
    [0.020 * S, 0.036 * S], [0.012 * S, 0.044 * S],
    [0.018 * S, 0.052 * S], [0.0, 0.062 * S],
    [-0.022 * S, 0.054 * S]
  ];
  const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.009 * S, 0.0025 * S, {
    axis: 'y', cornerRadius: 0.002 * S, bevelSegments: 1
  }));
  const bladeMesh = markNamedPart(makeMesh('striker_serrated_blade', bladeGeo, matMetal));
  bladeMesh.position.set(0, 0.008 * S, 0.004 * S);
  leverOffset.add(bladeMesh);
  bladeGeo.dispose();

  // 6. Asymmetric Right-Flank Stainless Survival D-Ring Shackle (-X)
  const shackleFrame = evalOvalFrame(-Math.PI * 0.52);
  const shackleGroup = makeGroup('survival_shackle_assembly');
  shackleGroup.position.set(shackleFrame.x, L.midY, shackleFrame.z);
  shackleGroup.rotation.y = shackleFrame.yaw;
  animGroup.add(shackleGroup);

  const keeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.bandH * 0.86, L.cordThick + 0.016 * S, 0.008 * S, 1, 2.5));
  shackleGroup.add(makeMesh('shackle_keeper_collar', keeperGeo, matPolymer));
  keeperGeo.dispose();

  const dRingPts = [
    [-0.018 * S, 0, L.cordThick * 0.35],
    [-0.026 * S, 0, L.cordThick * 0.5 + 0.026 * S],
    [-0.014 * S, 0, L.cordThick * 0.5 + 0.046 * S],
    [0.014 * S, 0, L.cordThick * 0.5 + 0.046 * S],
    [0.026 * S, 0, L.cordThick * 0.5 + 0.026 * S],
    [0.018 * S, 0, L.cordThick * 0.35]
  ];
  const dRingGeo = makeTaperedTube(dRingPts, 0.0085 * S, 14, 8);
  shackleGroup.add(markNamedPart(makeMesh('survival_dring_shackle', dRingGeo, matMetal)));
  dRingGeo.dispose();

  const pinGeo = makeLatheProfile([
    [0, -0.028 * S], [0.008 * S, -0.028 * S], [0.008 * S, 0.028 * S], [0, 0.028 * S]
  ], 10);
  const pinMesh = makeMesh('survival_dring_pin', pinGeo, matMetal);
  pinMesh.rotation.z = Math.PI * 0.5;
  pinMesh.position.set(0, 0, L.cordThick * 0.42);
  shackleGroup.add(pinMesh);
  pinGeo.dispose();

  // 7. Rear Engraved Survival Spec Plate (-Z, Back-3/4 Detail)
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, L.bandH * 0.72, 0.016 * S, 0.005 * S, 1, 2.8));
  const rearPlate = markNamedPart(makeMesh('rear_spec_plate', rearPlateGeo, matMetal));
  rearPlate.position.set(0, L.midY, -(L.rZ + L.cordThick * 0.52));
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const rv = makeMesh(`rear_plate_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matPolymer);
      rv.position.set(sx * 0.044 * S, L.midY + sy * (L.bandH * 0.22), -(L.rZ + L.cordThick * 0.52 + 0.008 * S));
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  // 8. Toggleable Top-Left Survival Compass Pod (+X Saddle, Structure Knob)
  if (hasCompassModule) {
    const compFrame = evalOvalFrame(Math.PI * 0.48);
    const compassGroup = makeGroup('survival_compass_module');
    compassGroup.position.set(compFrame.x, L.bandH, compFrame.z);
    animGroup.add(compassGroup);

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cordThick + 0.032 * S, 0.036 * S, L.rCompass * 1.92, 0.009 * S, 1, 2.5));
    const cradle = makeMesh('compass_saddle_cradle', cradleGeo, matPolymer);
    cradle.position.set(0, 0.002 * S, 0);
    compassGroup.add(cradle);
    cradleGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.010 * S], [L.rCompass * 1.04, 0.010 * S],
      [L.rCompass * 1.06, 0.028 * S], [L.rCompass * 0.96, 0.036 * S],
      [L.rCompass * 0.84, 0.036 * S], [L.rCompass * 0.84, 0.024 * S],
      [0, 0.024 * S]
    ], 20));
    const bezel = markNamedPart(makeMesh('compass_metal_bezel', bezelGeo, matMetal));
    compassGroup.add(bezel);
    bezelGeo.dispose();

    const dialDiskGeo = makeLatheProfile([
      [0, 0.020 * S], [L.rCompass * 0.82, 0.020 * S],
      [L.rCompass * 0.82, 0.026 * S], [0, 0.026 * S]
    ], 18);
    const dialDisk = makeMesh('compass_dial_disk', dialDiskGeo, matPolymer);
    compassGroup.add(dialDisk);
    dialDiskGeo.dispose();

    const dialSize = L.rCompass * 1.48;
    mountSurfaceDecal('compass_dial_face', dialDisk, matCompassDial, [dialSize, dialSize], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: compassGroup
    });

    const domeGeo = makeLatheProfile([
      [L.rCompass * 0.85, 0.033 * S], [L.rCompass * 0.72, 0.044 * S],
      [L.rCompass * 0.40, 0.050 * S], [0, 0.052 * S]
    ], 18);
    const domeMesh = makeMesh('compass_glass_dome', domeGeo, matGlass, false);
    compassGroup.add(domeMesh);
    domeGeo.dispose();

    const northPipGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
    const northPip = makeMesh('compass_north_lume', northPipGeo, matLume, false);
    northPip.position.set(0, 0.037 * S, L.rCompass * 0.92);
    compassGroup.add(northPip);
    northPipGeo.dispose();

    const screwGeo = new THREE.SphereGeometry(0.0055 * S, 6, 6);
    for (let k = 0; k < 4; k++) {
      const a = (k * 0.5 + 0.25) * Math.PI;
      const scr = makeMesh(`compass_bezel_screw_${k + 1}`, screwGeo, matPolymer);
      scr.position.set(Math.cos(a) * L.rCompass * 0.94, 0.036 * S, Math.sin(a) * L.rCompass * 0.94);
      compassGroup.add(scr);
    }
    screwGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.midY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [shackleFrame.x + shackleFrame.nx * (L.cordThick * 0.5 + 0.044 * S), L.midY, shackleFrame.z + shackleFrame.nz * (L.cordThick * 0.5 + 0.044 * S)], [0, shackleFrame.yaw, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.bandH + 0.004 * S, -L.rZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_bracelet_main',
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