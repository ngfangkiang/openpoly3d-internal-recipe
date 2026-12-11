// Asset: wader_boots | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi waterproof fishing wader boots with lugged soles, knee pads, harness straps, clip-on beacon, and cedar drying duckboard.
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'wader_boots',
  name: 'Fishing Wader Boots',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'cozy_fishing_gear', 'customizable_colorway', 'night_beacon'],
  sceneTags: ['fishing', 'cozy', 'waders', 'boots', 'outdoor', 'dock', 'river', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Inside left boot top collar for tucked tackle, rolled maps, or small fishing gear',
    slot_2: 'Inside right boot top collar for tucked gear or spare rod handles',
    top_stack: 'Front-center resting spot beside the boot toes for a lantern, bait tin, or small prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'marsh_olive',
      options: ['marsh_olive', 'angler_ochre', 'deep_navy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shaftHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.42,
      max: 0.78,
      step: 0.04
    },
    hasHarnessStraps: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDuckboardMat: {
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
      label: 'Marsh Angler Waders',
      values: { colorway: 'marsh_olive', accentColor: '', shaftHeight: 0.62, hasHarnessStraps: true, hasDuckboardMat: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Short Stream Boots',
      values: { colorway: 'angler_ochre', accentColor: '', shaftHeight: 0.42, hasHarnessStraps: false, hasDuckboardMat: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Hip Waders & Dock',
      values: { colorway: 'deep_navy', accentColor: '', shaftHeight: 0.78, hasHarnessStraps: true, hasDuckboardMat: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Pier Waders',
      values: { colorway: 'deep_navy', accentColor: '#00E5FF', shaftHeight: 0.66, hasHarnessStraps: true, hasDuckboardMat: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Dockside Knee Waders',
      values: { colorway: 'angler_ochre', accentColor: '#FF9E2C', shaftHeight: 0.54, hasHarnessStraps: false, hasDuckboardMat: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_tackle_box',
    'bamboo_fishing_rod_rack',
    'cozy_dock_lantern',
    'wicker_fish_creel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeLoftSurface, makeTaperedTube, makeCurvedPatch,
    makeSmoothBlob, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['marsh_olive', 'angler_ochre', 'deep_navy'], 'marsh_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shaftHeight = clamp(options.shaftHeight, 0.42, 0.78, 0.62);
  const hasHarnessStraps = options.hasHarnessStraps !== undefined ? Boolean(options.hasHarnessStraps) : true;
  const hasDuckboardMat = options.hasDuckboardMat !== undefined ? Boolean(options.hasDuckboardMat) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, shaftHeight, hasHarnessStraps, hasDuckboardMat, nightMode, scale: scaleVal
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
    marsh_olive:  { rubber: '#4E6544', pad: '#394B32', sole: '#382B22', liner: '#EFE3CD', leather: '#8C5B34', wood: '#9C6B3F', metal: '#D4A24C', stripe: '#C94B3C', beacon: '#FF9E2C', floatTop: '#D9433B' },
    angler_ochre: { rubber: '#D49630', pad: '#A87022', sole: '#2F353F', liner: '#F2E8D5', leather: '#5E3A22', wood: '#946238', metal: '#B8C4D0', stripe: '#2E4D73', beacon: '#00E5FF', floatTop: '#C93B4B' },
    deep_navy:    { rubber: '#2F4868', pad: '#22354E', sole: '#2B3038', liner: '#E8DFCF', leather: '#9B653B', wood: '#8B5C36', metal: '#DFB054', stripe: '#C94A3E', beacon: '#FF9E2C', floatTop: '#E2563C' }
  };
  const pal = PALETTES[colorway] || PALETTES.marsh_olive;
  const beaconHex = resolveHex(accentColor, pal.beacon);
  const stripeHex = resolveHex(accentColor, pal.stripe);

  const S = scaleVal;
  const matRunnerH = 0.018 * S;
  const matSlatH = 0.026 * S;
  const duckboardH = hasDuckboardMat ? (matRunnerH + matSlatH) : 0;
  const duckboardW = 0.68 * S;
  const duckboardD = 0.48 * S;
  const lugH = 0.016 * S;
  const midsoleH = 0.024 * S;
  const soleTotalH = lugH + midsoleH;
  const footLen = 0.295 * S;
  const footHalfW = 0.068 * S;
  const heelHalfW = 0.056 * S;
  const ankleY = soleTotalH + 0.095 * S;
  const shaftTopY = soleTotalH + shaftHeight * S;
  const rAnkle = 0.056 * S;
  const rCalf = 0.072 * S;
  const rKnee = 0.078 * S;
  const rTop = 0.086 * S;
  const bootSpacingX = 0.148 * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, matRunnerH, matSlatH, duckboardH, duckboardW, duckboardD,
    lugH, midsoleH, soleTotalH, footLen, footHalfW, heelHalfW,
    ankleY, shaftTopY, rAnkle, rCalf, rKnee, rTop, bootSpacingX,
    smoothness, hasHarnessStraps, hasDuckboardMat
  });

  const matRubber = makeMat('mat_wader_rubber', 'primary_surface', {
    color: pal.rubber, roughness: 0.50, metalness: 0.04,
    microTexture: true, microKind: 'rubber', normalScale: 0.32,
    weathering: roleProfile.weatheringPreset
  });
  const matKneePad = makeMat('mat_wader_pad', 'secondary_trim', {
    color: pal.pad, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'rubber', normalScale: 0.48,
    weathering: 'subtle'
  });
  const matSole = makeMat('mat_wader_sole', 'secondary_trim', {
    color: pal.sole, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.55,
    weathering: 'subtle'
  });
  const matLiner = makeMat('mat_wader_liner', 'cloth_accent', {
    color: pal.liner, roughness: 0.90, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.40
  });
  const matStripe = makeMat('mat_wader_stripe', 'cloth_accent', {
    color: stripeHex, roughness: 0.56, metalness: 0.04
  });
  const matLeather = makeMat('mat_wader_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.74, metalness: 0.04,
    microTexture: true, microKind: 'leather', normalScale: 0.45
  });
  const matWood = makeMat('mat_duckboard_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02,
    weathering: 'subtle'
  });
  const matMetal = makeMat('mat_wader_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#D6F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false,
    renderOrder: 12
  });
  const matBeacon = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matReflector = makeMat('mat_heel_reflector', 'emissive_core', {
    color: beaconHex, roughness: 0.22, metalness: 0.18,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.15 : 0.08,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.08,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  const matFloatTop = makeMat('mat_bobber_red', 'cloth_accent', {
    color: pal.floatTop, roughness: 0.34, metalness: 0.04
  });

  const matBadgeDecal = makeCanvasDecal('mat_wader_badge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#2B3A2C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#8FD3F4';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.22, h * 0.62);
    ctx2d.quadraticCurveTo(w * 0.36, h * 0.50, w * 0.50, h * 0.62);
    ctx2d.quadraticCurveTo(w * 0.64, h * 0.74, w * 0.78, h * 0.62);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2E5C9';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WADER', cx, h * 0.36, w * 0.66);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.14 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.marsh_olive;
    const bHex = rHex(applied.accentColor, p.beacon);
    const sHex = rHex(applied.accentColor, p.stripe);
    if (matByName.mat_wader_rubber) matByName.mat_wader_rubber.color.set(p.rubber);
    if (matByName.mat_wader_pad) matByName.mat_wader_pad.color.set(p.pad);
    if (matByName.mat_wader_sole) matByName.mat_wader_sole.color.set(p.sole);
    if (matByName.mat_wader_liner) matByName.mat_wader_liner.color.set(p.liner);
    if (matByName.mat_wader_stripe) matByName.mat_wader_stripe.color.set(sHex);
    if (matByName.mat_wader_leather) matByName.mat_wader_leather.color.set(p.leather);
    if (matByName.mat_duckboard_wood) matByName.mat_duckboard_wood.color.set(p.wood);
    if (matByName.mat_wader_metal) matByName.mat_wader_metal.color.set(p.metal);
    if (matByName.mat_bobber_red) matByName.mat_bobber_red.color.set(p.floatTop);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.22);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.45);
    }
    if (matByName.mat_heel_reflector) {
      matByName.mat_heel_reflector.color.set(bHex);
      setDayEmissive(matByName.mat_heel_reflector, bHex, 0.08);
      setNightEmissive(matByName.mat_heel_reflector, bHex, 1.15);
    }
  });

  // 1. Optional Cedar Dock Drying Duckboard Mat
  if (L.hasDuckboardMat) {
    const matGroup = markNamedPart(makeGroup('dock_duckboard_mat'));
    const runnerGeo = makeRoundedBox(0.056 * S, L.matRunnerH, L.duckboardD - 0.04 * S, 0.006 * S, 1, 2.4);
    for (const [ri, rx] of [-L.duckboardW * 0.34, L.duckboardW * 0.34].entries()) {
      const runner = makeMesh(`duckboard_runner_${ri + 1}`, runnerGeo, matSole);
      runner.position.set(rx, L.matRunnerH * 0.5, 0);
      matGroup.add(runner);
    }
    runnerGeo.dispose();

    const slatCount = 5;
    const slatGap = 0.012 * S;
    const slatD = (L.duckboardD - slatGap * (slatCount - 1)) / slatCount;
    const slatGeo = makeRoundedBox(L.duckboardW, L.matSlatH, slatD, 0.007 * S, 2, L.smoothness);
    const screwGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    for (let i = 0; i < slatCount; i++) {
      const sz = -L.duckboardD * 0.5 + slatD * 0.5 + i * (slatD + slatGap);
      const slat = makeMesh(`duckboard_slat_${i + 1}`, slatGeo, matWood);
      slat.position.set(0, L.matRunnerH + L.matSlatH * 0.5, sz);
      slat.rotation.z = (rand() - 0.5) * 0.014;
      matGroup.add(slat);
      for (const sx of [-1, 1]) {
        const screw = makeMesh(`duckboard_screw_${i + 1}_${sx > 0 ? 'l' : 'r'}`, screwGeo, matMetal);
        screw.position.set(sx * (L.duckboardW * 0.34), L.duckboardH + 0.001 * S, sz);
        screw.scale.set(1, 0.45, 1);
        matGroup.add(screw);
      }
    }
    slatGeo.dispose();
    screwGeo.dispose();
    animGroup.add(matGroup);
  }

  // Shared boot geometry builders
  const solePts = [
    [-L.heelHalfW * 0.85, -L.footLen * 0.44],
    [L.heelHalfW * 0.85, -L.footLen * 0.44],
    [L.heelHalfW, -L.footLen * 0.24],
    [L.heelHalfW * 0.86, -L.footLen * 0.04],
    [L.footHalfW, L.footLen * 0.24],
    [L.footHalfW * 0.78, L.footLen * 0.48],
    [0, L.footLen * 0.55],
    [-L.footHalfW * 0.78, L.footLen * 0.48],
    [-L.footHalfW, L.footLen * 0.24],
    [-L.heelHalfW * 0.86, -L.footLen * 0.04],
    [-L.heelHalfW, -L.footLen * 0.24]
  ];
  const midsoleGeo = makeBeveledExtrude(solePts, L.midsoleH, 0.006 * S, {
    axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 2
  });
  const foxingPts = solePts.map(([x, z]) => [x * 1.06, z * 1.03]);
  const foxingGeo = makeBeveledExtrude(foxingPts, 0.028 * S, 0.006 * S, {
    axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 2
  });
  const heelLugGeo = makeRoundedBox(L.heelHalfW * 1.72, L.lugH + 0.004 * S, 0.072 * S, 0.006 * S, 1, 2.3);
  const foreLugGeo = makeRoundedBox(L.footHalfW * 1.66, L.lugH + 0.004 * S, 0.024 * S, 0.005 * S, 1, 2.3);
  const kickSpurGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.024 * S, 0.028 * S, 0.007 * S, 1, 2.5));

  const vampGeo = makeLoftSurface(
    [
      [0, L.soleTotalH + 0.058 * S, -L.footLen * 0.34],
      [0, L.soleTotalH + 0.064 * S, -L.footLen * 0.10],
      [0, L.soleTotalH + 0.056 * S, L.footLen * 0.14],
      [0, L.soleTotalH + 0.040 * S, L.footLen * 0.36],
      [0, L.soleTotalH + 0.026 * S, L.footLen * 0.50]
    ],
    [
      { t: 0.0, profile: 'circle', scaleX: L.heelHalfW * 0.96, scaleY: 0.058 * S },
      { t: 0.30, profile: 'circle', scaleX: L.heelHalfW * 0.94, scaleY: 0.062 * S },
      { t: 0.62, profile: 'circle', scaleX: L.footHalfW * 0.98, scaleY: 0.052 * S },
      { t: 0.86, profile: 'circle', scaleX: L.footHalfW * 0.86, scaleY: 0.038 * S },
      { t: 1.0, profile: 'circle', scaleX: L.footHalfW * 0.44, scaleY: 0.024 * S }
    ],
    { tubularSeg: lodSeg(14, 10), radialSeg: lodSeg(14, 10), normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
  );

  const toeCapGeo = makeSmoothBlob(L.footHalfW * 0.84, {
    wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8), amp: 0.02, freq: 2.0,
    scaleX: 1.08, scaleY: 0.54, scaleZ: 1.18, seed: 11
  });

  const shaftSpan = L.shaftTopY - L.ankleY;
  const shaftGeo = makeLoftSurface(
    [
      [0, L.soleTotalH + 0.042 * S, -0.022 * S],
      [0, L.ankleY, -0.026 * S],
      [0, L.ankleY + shaftSpan * 0.36, -0.036 * S],
      [0, L.ankleY + shaftSpan * 0.68, -0.024 * S],
      [0, L.shaftTopY - 0.012 * S, -0.020 * S]
    ],
    [
      { t: 0.0, profile: 'circle', scaleX: L.heelHalfW * 0.96, scaleY: L.heelHalfW * 1.10 },
      { t: 0.22, profile: 'circle', scaleX: L.rAnkle, scaleY: L.rAnkle * 1.08 },
      { t: 0.54, profile: 'circle', scaleX: L.rCalf, scaleY: L.rCalf * 1.12 },
      { t: 0.82, profile: 'circle', scaleX: L.rKnee, scaleY: L.rKnee * 1.06 },
      { t: 1.0, profile: 'circle', scaleX: L.rTop, scaleY: L.rTop * 1.04 }
    ],
    { tubularSeg: lodSeg(18, 12), radialSeg: lodSeg(16, 12), normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
  );

  // Hollow top opening rim + concave recessed fleece interior dish
  const rimPts = [];
  const rimSteps = lodSeg(18, 12);
  for (let i = 0; i < rimSteps; i++) {
    const a = (i / rimSteps) * Math.PI * 2;
    rimPts.push([Math.cos(a) * L.rTop * 1.02, L.shaftTopY - 0.008 * S, -0.020 * S + Math.sin(a) * L.rTop * 1.06]);
  }
  const topRimGeo = makeTaperedTube(rimPts, 0.014 * S, { closed: true, tubularSeg: lodSeg(20, 14), radialSeg: 8 });

  const stripePts = [];
  for (let i = 0; i < rimSteps; i++) {
    const a = (i / rimSteps) * Math.PI * 2;
    stripePts.push([Math.cos(a) * L.rTop * 1.03, L.shaftTopY - 0.036 * S, -0.020 * S + Math.sin(a) * L.rTop * 1.07]);
  }
  const stripeGeo = makeTaperedTube(stripePts, 0.009 * S, { closed: true, tubularSeg: lodSeg(20, 14), radialSeg: 8 });

  const cavityGeo = makeLatheProfile(
    [
      [0, -0.048 * S],
      [L.rTop * 0.45, -0.046 * S],
      [L.rTop * 0.82, -0.024 * S],
      [L.rTop * 0.94, 0.0],
      [L.rTop * 0.82, 0.004 * S],
      [0, -0.042 * S]
    ],
    lodSeg(16, 10),
    [1.0, 1.0, 1.04]
  );

  // Sculpted front knee reinforcement pad & flex ribs
  const kneePadY = L.ankleY + shaftSpan * 0.62;
  const kneePadGeo = makeCurvedPatch(0.118 * S, 0.132 * S, 0.014 * S, 5.2 / S, 1.2 / S, { segX: 8, segY: 8, oval: 0.72 });
  const kneeRibGeo = makeRoundedBox(0.088 * S, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.4);

  // Back seam welt + rear heel pull-loop + reflective night tab
  const backWeltGeo = makeTaperedTube(
    [
      [0, L.soleTotalH + 0.028 * S, -L.footLen * 0.43],
      [0, L.ankleY, -0.026 * S - L.rAnkle * 1.07],
      [0, L.ankleY + shaftSpan * 0.36, -0.036 * S - L.rCalf * 1.11],
      [0, L.ankleY + shaftSpan * 0.68, -0.024 * S - L.rKnee * 1.05],
      [0, L.shaftTopY - 0.024 * S, -0.020 * S - L.rTop * 1.03]
    ],
    0.008 * S,
    { tubularSeg: lodSeg(14, 10), radialSeg: 6 }
  );
  const pullLoopGeo = makeTaperedTube(
    [
      [-0.014 * S, L.shaftTopY - 0.028 * S, -0.020 * S - L.rTop * 1.02],
      [-0.014 * S, L.shaftTopY + 0.024 * S, -0.020 * S - L.rTop * 1.16],
      [0.014 * S, L.shaftTopY + 0.024 * S, -0.020 * S - L.rTop * 1.16],
      [0.014 * S, L.shaftTopY - 0.028 * S, -0.020 * S - L.rTop * 1.02]
    ],
    0.006 * S,
    { tubularSeg: 10, radialSeg: 6, profile: 'strap', aspect: 0.55 }
  );
  const reflectorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.018 * S, 0.010 * S, 0.004 * S, 1, 2.4));

  // Circular shin badge plate for decal
  const badgePlateGeo = makeLatheProfile(
    [
      [0, -0.004 * S],
      [0.030 * S, -0.004 * S],
      [0.032 * S, 0.0],
      [0.028 * S, 0.005 * S],
      [0, 0.005 * S]
    ],
    14
  );

  // Side calf cinch strap, brass buckle & rivets
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.034 * S, 0.038 * S, 0.005 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);

  const bootConfigs = [
    { tag: 'l', sgn: 1, x: L.bootSpacingX, z: 0.024 * S, rotY: 0.14 },
    { tag: 'r', sgn: -1, x: -L.bootSpacingX, z: -0.024 * S, rotY: -0.20 }
  ];

  const bootGroups = {};

  for (const cfg of bootConfigs) {
    const bg = markNamedPart(makeGroup(`wader_boot_${cfg.tag}`));
    bg.position.set(cfg.x, L.duckboardH, cfg.z);
    bg.rotation.y = cfg.rotY;
    animGroup.add(bg);
    bootGroups[cfg.tag] = bg;

    // Outsole midsole & lugs
    const midsole = makeMesh(`boot_${cfg.tag}_midsole`, midsoleGeo, matSole);
    midsole.position.set(0, L.lugH + L.midsoleH * 0.5, 0);
    bg.add(midsole);

    const heelLug = makeMesh(`boot_${cfg.tag}_heel_lug`, heelLugGeo, matSole);
    heelLug.position.set(0, L.lugH * 0.5, -L.footLen * 0.30);
    bg.add(heelLug);

    for (const [li, lz] of [0.04, 0.17, 0.30, 0.42].entries()) {
      const lug = makeMesh(`boot_${cfg.tag}_lug_${li + 1}`, foreLugGeo, matSole);
      lug.position.set(0, L.lugH * 0.5, L.footLen * lz);
      lug.scale.set(li === 3 ? 0.72 : 1.0, 1.0, 1.0);
      bg.add(lug);
    }

    const kickSpur = makeMesh(`boot_${cfg.tag}_kick_spur`, kickSpurGeo, matSole);
    kickSpur.position.set(0, L.soleTotalH + 0.014 * S, -L.footLen * 0.44 - 0.008 * S);
    bg.add(kickSpur);

    const foxing = makeMesh(`boot_${cfg.tag}_foxing`, foxingGeo, matKneePad);
    foxing.position.set(0, L.soleTotalH + 0.010 * S, 0);
    bg.add(foxing);

    const vamp = makeMesh(`boot_${cfg.tag}_vamp`, vampGeo, matRubber);
    bg.add(vamp);

    const toeCap = makeMesh(`boot_${cfg.tag}_toe_cap`, toeCapGeo, matKneePad);
    toeCap.position.set(0, L.soleTotalH + 0.032 * S, L.footLen * 0.38);
    bg.add(toeCap);

    const shaft = markNamedPart(makeMesh(`boot_${cfg.tag}_shaft`, shaftGeo, matRubber));
    bg.add(shaft);

    const topRim = makeMesh(`boot_${cfg.tag}_top_rim`, topRimGeo, matLiner);
    bg.add(topRim);

    const stripe = makeMesh(`boot_${cfg.tag}_collar_stripe`, stripeGeo, matStripe);
    bg.add(stripe);

    const cavity = makeMesh(`boot_${cfg.tag}_interior`, cavityGeo, matLiner);
    cavity.position.set(0, L.shaftTopY - 0.012 * S, -0.020 * S);
    bg.add(cavity);

    // Front knee reinforcement pad
    const kneePad = makeMesh(`boot_${cfg.tag}_knee_pad`, kneePadGeo, matKneePad);
    kneePad.position.set(0, kneePadY, -0.024 * S + L.rKnee * 1.01);
    bg.add(kneePad);

    for (const [ri, dy] of [-0.024 * S, 0.024 * S].entries()) {
      const rib = makeMesh(`boot_${cfg.tag}_knee_rib_${ri + 1}`, kneeRibGeo, matRubber);
      rib.position.set(0, kneePadY + dy, -0.024 * S + L.rKnee * 1.08);
      bg.add(rib);
    }

    // Back seam welt, pull loop & reflective heel tab
    const backWelt = makeMesh(`boot_${cfg.tag}_back_welt`, backWeltGeo, matKneePad);
    bg.add(backWelt);

    const pullLoop = makeMesh(`boot_${cfg.tag}_pull_loop`, pullLoopGeo, matLeather);
    bg.add(pullLoop);

    const reflector = makeMesh(`boot_${cfg.tag}_reflector`, reflectorGeo, matReflector, false);
    reflector.position.set(0, L.shaftTopY - 0.068 * S, -0.020 * S - L.rTop * 1.05);
    bg.add(reflector);

    // Outer-upper shin emblem badge + circular decal
    const badgePlate = makeMesh(`boot_${cfg.tag}_badge_plate`, badgePlateGeo, matMetal);
    badgePlate.position.set(cfg.sgn * L.rTop * 0.62, L.shaftTopY - 0.095 * S, -0.020 * S + L.rTop * 0.80);
    badgePlate.rotation.set(Math.PI * 0.5, 0, -cfg.sgn * 0.65);
    bg.add(badgePlate);

    mountSurfaceDecal(`boot_${cfg.tag}_badge_decal`, badgePlate, matBadgeDecal, [0.052 * S, 0.052 * S], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.002 * S,
      parent: bg
    });

    // Side calf gusset cinch strap & brass buckle
    const strapY = L.ankleY + shaftSpan * 0.78;
    const strapR = L.rKnee * 1.05;
    const strapPts = [];
    for (let i = 0; i <= 6; i++) {
      const a = cfg.sgn > 0 ? (-0.55 + (i / 6) * 1.15) : (Math.PI - 0.60 + (i / 6) * 1.15);
      strapPts.push([Math.cos(a) * strapR, strapY, -0.022 * S + Math.sin(a) * strapR * 1.05]);
    }
    const cinchGeo = makeTaperedTube(strapPts, 0.011 * S, { tubularSeg: 10, radialSeg: 6, profile: 'strap', aspect: 0.42 });
    const cinch = makeMesh(`boot_${cfg.tag}_cinch_strap`, cinchGeo, matLeather);
    bg.add(cinch);
    cinchGeo.dispose();

    const buckle = makeMesh(`boot_${cfg.tag}_buckle`, buckleGeo, matMetal);
    buckle.position.set(cfg.sgn * (strapR + 0.004 * S), strapY, -0.014 * S);
    bg.add(buckle);

    for (const [rvi, rz] of [-0.026 * S, 0.026 * S].entries()) {
      const rv = makeMesh(`boot_${cfg.tag}_rivet_${rvi + 1}`, rivetGeo, matMetal);
      rv.position.set(cfg.sgn * (strapR + 0.002 * S), strapY, -0.014 * S + rz);
      bg.add(rv);
    }

    // Optional hip-wader keeper straps & brass D-rings
    if (L.hasHarnessStraps) {
      const keeperPts = [
        [cfg.sgn * (L.rTop * 0.86), L.shaftTopY - 0.026 * S, -0.020 * S],
        [cfg.sgn * (L.rTop * 1.06), L.shaftTopY + 0.022 * S, -0.020 * S],
        [cfg.sgn * (L.rTop * 1.20), L.shaftTopY - 0.030 * S, -0.014 * S],
        [cfg.sgn * (L.rTop * 1.16), L.shaftTopY - 0.105 * S, -0.006 * S]
      ];
      const keeperGeo = makeTaperedTube(keeperPts, 0.012 * S, { tubularSeg: 10, radialSeg: 6, profile: 'strap', aspect: 0.40 });
      const keeper = makeMesh(`boot_${cfg.tag}_keeper_strap`, keeperGeo, matLeather);
      bg.add(keeper);
      keeperGeo.dispose();

      const dRing = makeMesh(`boot_${cfg.tag}_d_ring`, new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 8, 14), matMetal);
      dRing.position.set(cfg.sgn * (L.rTop * 1.19), L.shaftTopY - 0.118 * S, -0.006 * S);
      dRing.rotation.y = Math.PI * 0.5;
      bg.add(dRing);
    }
  }

  // Dispose shared geometries
  midsoleGeo.dispose(); foxingGeo.dispose(); heelLugGeo.dispose(); foreLugGeo.dispose();
  kickSpurGeo.dispose(); vampGeo.dispose(); toeCapGeo.dispose(); shaftGeo.dispose();
  topRimGeo.dispose(); stripeGeo.dispose(); cavityGeo.dispose(); kneePadGeo.dispose();
  kneeRibGeo.dispose(); backWeltGeo.dispose(); pullLoopGeo.dispose(); reflectorGeo.dispose();
  badgePlateGeo.dispose(); buckleGeo.dispose(); rivetGeo.dispose();

  // 2. Asymmetric Cozy Fishing Storytelling Accents (when hasHarnessStraps is active)
  if (L.hasHarnessStraps) {
    // Left Boot Outer Side: Waterproof tackle pouch + clipped glowing angler beacon
    const pouchGroup = markNamedPart(makeGroup('wader_side_tackle_pouch'));
    const pouchY = L.ankleY + shaftSpan * 0.46;
    pouchGroup.position.set(L.rCalf * 1.10, pouchY, -0.022 * S);
    bootGroups.l.add(pouchGroup);

    const pouchBodyGeo = makeRoundedBox(0.044 * S, 0.105 * S, 0.088 * S, 0.010 * S, 2, L.smoothness);
    const pouchBody = makeMesh('tackle_pouch_body', pouchBodyGeo, matLeather);
    pouchGroup.add(pouchBody);
    pouchBodyGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(0.048 * S, 0.036 * S, 0.094 * S, 0.009 * S, 1, 2.3);
    const pouchFlap = makeMesh('tackle_pouch_flap', pouchFlapGeo, matKneePad);
    pouchFlap.position.set(0.004 * S, 0.038 * S, 0);
    pouchGroup.add(pouchFlap);
    pouchFlapGeo.dispose();

    const pouchSnap = makeMesh('tackle_pouch_snap', new THREE.SphereGeometry(0.008 * S, 8, 6), matMetal);
    pouchSnap.position.set(0.028 * S, 0.032 * S, 0);
    pouchGroup.add(pouchSnap);

    // Clipped Angler Mini Beacon hanging from left D-ring
    const beaconGroup = markNamedPart(makeGroup('angler_clip_beacon'));
    beaconGroup.position.set(L.rTop * 1.20, L.shaftTopY - 0.160 * S, -0.006 * S);
    beaconGroup.rotation.z = -0.10;
    bootGroups.l.add(beaconGroup);

    const rBeacon = 0.020 * S;
    const beaconCapGeo = makeLatheProfile(
      [[0, 0.022 * S], [rBeacon * 0.72, 0.022 * S], [rBeacon * 0.96, 0.012 * S], [rBeacon * 0.96, 0.006 * S], [0, 0.006 * S]],
      12
    );
    const beaconCap = makeMesh('beacon_top_cap', beaconCapGeo, matMetal);
    beaconGroup.add(beaconCap);
    beaconCapGeo.dispose();

    const beaconBaseGeo = makeLatheProfile(
      [[0, -0.026 * S], [rBeacon * 0.85, -0.026 * S], [rBeacon * 0.96, -0.016 * S], [0, -0.016 * S]],
      12
    );
    const beaconBase = makeMesh('beacon_bottom_cap', beaconBaseGeo, matMetal);
    beaconGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconCoreGeo = new THREE.SphereGeometry(rBeacon * 0.56, 10, 8);
    const beaconCore = makeMesh('beacon_emissive_core', beaconCoreGeo, matBeacon, false);
    beaconCore.position.set(0, -0.005 * S, 0);
    beaconCore.scale.set(1, 1.35, 1);
    beaconGroup.add(beaconCore);
    beaconCoreGeo.dispose();

    const beaconGlassGeo = makeLatheProfile(
      [[0, -0.017 * S], [rBeacon * 0.92, -0.017 * S], [rBeacon * 0.98, -0.005 * S], [rBeacon * 0.92, 0.007 * S], [0, 0.007 * S]],
      12
    );
    const beaconGlass = makeMesh('beacon_glass_lens', beaconGlassGeo, matGlass, false);
    beaconGroup.add(beaconGlass);
    beaconGlassGeo.dispose();

    // Right Boot Interior: Tucked coiled fishing line & chunky cork bobber
    const bobberGroup = markNamedPart(makeGroup('tucked_fishing_bobber'));
    bobberGroup.position.set(-0.012 * S, L.shaftTopY - 0.018 * S, -0.018 * S);
    bobberGroup.rotation.set(0.24, 0.30, -0.28);
    bootGroups.r.add(bobberGroup);

    const rBobber = 0.026 * S;
    const bobberTopGeo = makeLatheProfile(
      [[0, 0.0], [rBobber, 0.0], [rBobber * 0.92, 0.016 * S], [rBobber * 0.45, 0.032 * S], [0, 0.036 * S]],
      14
    );
    const bobberTop = makeMesh('bobber_red_dome', bobberTopGeo, matFloatTop);
    bobberGroup.add(bobberTop);
    bobberTopGeo.dispose();

    const bobberBotGeo = makeLatheProfile(
      [[0, -0.034 * S], [rBobber * 0.48, -0.030 * S], [rBobber * 0.92, -0.014 * S], [rBobber, 0.0], [0, 0.0]],
      14
    );
    const bobberBot = makeMesh('bobber_cream_base', bobberBotGeo, matLiner);
    bobberGroup.add(bobberBot);
    bobberBotGeo.dispose();

    const bobberStemGeo = makeRoundedBox(0.007 * S, 0.072 * S, 0.007 * S, 0.002 * S, 1, 2.2);
    const bobberStem = makeMesh('bobber_stem', bobberStemGeo, matWood);
    bobberStem.position.set(0, 0.018 * S, 0);
    bobberGroup.add(bobberStem);
    bobberStemGeo.dispose();

    const lineCoil = makeMesh('tucked_line_coil', new THREE.TorusGeometry(0.044 * S, 0.008 * S, 8, 16), matLiner);
    lineCoil.position.set(0.018 * S, L.shaftTopY - 0.022 * S, -0.022 * S);
    lineCoil.rotation.set(1.12, 0.25, 0.35);
    bootGroups.r.add(lineCoil);
  }

  // 3. Sockets & Analytical Physics Collider
  addSocket('slot_1', bootGroups.l, [0, L.shaftTopY - 0.020 * S, -0.020 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', bootGroups.r, [0, L.shaftTopY - 0.020 * S, -0.020 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.duckboardH, 0.16 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_wader_boots',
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