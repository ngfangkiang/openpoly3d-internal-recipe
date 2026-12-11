// Asset: silver_photography_umbrella | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Studio parabolic silver reflector umbrella on a 3-stage tripod light stand with bounce monolight strobe.

export const meta = {
  id: 'silver_photography_umbrella',
  name: 'Silver Photography Umbrella',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'studio_luminaire', 'tilting_head', 'customizable_colorway'],
  sceneTags: ['studio', 'photography', 'umbrella', 'lighting', 'strobe', 'lamp', 'reflector'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Studio flash emitter core inside reflector dish for strobe burst or glow VFX',
    slot_1: 'Top cold-shoe rail on monolight housing for wireless flash trigger or small prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_silver',
      options: ['studio_silver', 'warm_gold_silver', 'pro_titanium']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    umbrellaRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.42,
      max: 0.72,
      step: 0.05
    },
    ribCount: {
      type: 'number',
      group: 'structure',
      default: 8,
      min: 8,
      max: 16,
      step: 4
    },
    hasSandbag: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAngle: {
      type: 'number',
      group: 'state',
      default: -12,
      min: -30,
      max: 30,
      step: 5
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
      label: 'Classic Silver Studio Umbrella',
      values: { colorway: 'studio_silver', accentColor: '', umbrellaRadius: 0.56, ribCount: 8, hasSandbag: true, tiltAngle: -12, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Travel Key Light',
      values: { colorway: 'pro_titanium', accentColor: '', umbrellaRadius: 0.42, ribCount: 8, hasSandbag: false, tiltAngle: 0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Jumbo 16-Rib Parabolic Rig',
      values: { colorway: 'studio_silver', accentColor: '', umbrellaRadius: 0.72, ribCount: 16, hasSandbag: true, tiltAngle: -18, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Strobe Modeling Glow',
      values: { colorway: 'warm_gold_silver', accentColor: '#FF9E2C', umbrellaRadius: 0.60, ribCount: 12, hasSandbag: true, tiltAngle: -10, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Titanium High-Angle Fill',
      values: { colorway: 'pro_titanium', accentColor: '#00E5FF', umbrellaRadius: 0.66, ribCount: 12, hasSandbag: false, tiltAngle: 15, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'studio_softbox_light',
    'cinema_camera_tripod',
    'seamless_backdrop_stand',
    'portable_strobe_pack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_silver', 'warm_gold_silver', 'pro_titanium'], 'studio_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const umbrellaRadius = clamp(options.umbrellaRadius, 0.42, 0.72, 0.56);
  const ribCountRaw = clampInt(options.ribCount, 8, 16, 8);
  const ribCount = ribCountRaw >= 14 ? 16 : (ribCountRaw >= 10 ? 12 : 8);
  const hasSandbag = options.hasSandbag !== undefined ? Boolean(options.hasSandbag) : true;
  const tiltAngle = clamp(options.tiltAngle, -30, 30, -12);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, umbrellaRadius, ribCount, hasSandbag, tiltAngle, nightMode, scale: scaleVal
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
    studio_silver:    { canopy: '#262B33', silver: '#DCE4EC', stand: '#343A42', chrome: '#C6D1DC', brass: '#D4A24C', rubber: '#22262C', canvas: '#4B525E', core: '#FFF8EC', accent: '#00E5FF' },
    warm_gold_silver: { canopy: '#2A2724', silver: '#E4D8BE', stand: '#383532', chrome: '#C8C2B8', brass: '#DFA944', rubber: '#24211E', canvas: '#5C5042', core: '#FFF3DC', accent: '#FF9E2C' },
    pro_titanium:     { canopy: '#363E4A', silver: '#E4ECF4', stand: '#525B68', chrome: '#D0DCE8', brass: '#B8C4D0', rubber: '#262C34', canvas: '#3E4856', core: '#F4FAFF', accent: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_silver;
  const accentHex = resolveHex(accentColor, pal.accent);
  const coreNightHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const rUmbrella = umbrellaRadius * S;
  const umbrellaDepth = rUmbrella * 0.44;
  const standTopY = 1.66 * S;
  const rTripod = 0.44 * S;
  const footH = 0.036 * S;
  const spiderY = 0.14 * S;
  const collarY = 0.48 * S;
  const stage1TopY = 0.88 * S;
  const stage2TopY = 1.30 * S;
  const rMast1 = 0.022 * S;
  const rMast2 = 0.018 * S;
  const rMast3 = 0.014 * S;
  const shaftY = 0.082 * S;
  const rShaft = 0.0065 * S;
  const strobeY = 0.165 * S;
  const strobeCenterZ = 0.03 * S;
  const strobeLen = 0.21 * S;
  const strobeW = 0.118 * S;
  const strobeH = 0.112 * S;
  const strobeFrontZ = strobeCenterZ - strobeLen * 0.5;
  const rimZ = -0.14 * S;
  const apexZ = rimZ - umbrellaDepth;
  const runnerZ = -0.22 * S;
  const tiltRad = (-tiltAngle * Math.PI) / 180;

  const L = strictLayout({
    S, rUmbrella, umbrellaDepth, standTopY, rTripod, footH, spiderY, collarY,
    stage1TopY, stage2TopY, rMast1, rMast2, rMast3,
    shaftY, rShaft, strobeY, strobeCenterZ, strobeLen, strobeW, strobeH, strobeFrontZ,
    rimZ, apexZ, runnerZ, tiltRad, ribCount, hasSandbag: hasSandbag ? 1 : 0
  });

  const matCanopyOuter = makeMat('mat_umbrella_outer', 'cloth_accent', {
    color: pal.canopy, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matSilverInterior = makeMat('mat_umbrella_silver', 'primary_surface', {
    color: pal.silver, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92,
    microTexture: true, microKind: 'carbon_weave', normalScale: 0.35
  });
  const matStand = makeMat('mat_stand_metal', 'secondary_trim', {
    color: pal.stand, roughness: 0.44, metalness: 0.42, hdrMetalness: 0.72
  });
  const matChrome = makeMat('mat_chrome_hardware', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_brass_accent', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_rubber_grip', 'secondary_trim', {
    color: pal.rubber, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'knurled_grip'
  });
  const matCanvas = makeMat('mat_sandbag_canvas', 'cloth_accent', {
    color: pal.canvas, roughness: 0.88, metalness: 0.01, microTexture: true, microKind: 'cloth'
  });
  const matCore = makeMat('mat_strobe_core', 'emissive_core', {
    color: pal.core, roughness: 0.12, metalness: 0.08,
    emissive: nightMode ? coreNightHex : pal.core,
    emissiveIntensity: nightMode ? 1.65 : 0.16,
    dayEmissive: pal.core, dayEmissiveIntensity: 0.16,
    nightEmissive: coreNightHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_strobe_led', 'emissive_core', {
    color: accentHex, roughness: 0.16, metalness: 0.10,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.25,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matLcdDecal = makeCanvasDecal('mat_strobe_lcd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#121820';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A4A5C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#0D2638';
    ctx2d.fillRect(28, 28, w - 56, h * 0.56);
    ctx2d.fillStyle = '#5CE1FF';
    ctx2d.font = 'bold 64px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('1/4', 44, 114, 150);
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('5600K', w - 44, 86, 170);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillText('CH-01', w - 44, 134, 170);
    ctx2d.fillStyle = '#8FA3B8';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('MOD  TEST  SYNC', 44, h - 38, w - 88);
  }, {
    width: 512, height: 256, roughness: 0.18, metalness: 0.12, transparent: false,
    dayEmissive: '#1D4E68', dayEmissiveIntensity: 0.22,
    nightEmissive: '#3CC6F4', nightEmissiveIntensity: 0.95
  });

  const matSandbagTag = makeCanvasDecal('mat_sandbag_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E0A82E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1C1E22';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1C1E22';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('10 LB', w * 0.5, h * 0.66, w - 32);
  }, { width: 256, height: 128, roughness: 0.72, metalness: 0.02 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_silver;
    const aHex = rHex(applied.accentColor, p.accent);
    const cNightHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_umbrella_outer) matByName.mat_umbrella_outer.color.set(p.canopy);
    if (matByName.mat_umbrella_silver) matByName.mat_umbrella_silver.color.set(p.silver);
    if (matByName.mat_stand_metal) matByName.mat_stand_metal.color.set(p.stand);
    if (matByName.mat_chrome_hardware) matByName.mat_chrome_hardware.color.set(p.chrome);
    if (matByName.mat_brass_accent) matByName.mat_brass_accent.color.set(p.brass);
    if (matByName.mat_rubber_grip) matByName.mat_rubber_grip.color.set(p.rubber);
    if (matByName.mat_sandbag_canvas) matByName.mat_sandbag_canvas.color.set(p.canvas);
    if (matByName.mat_strobe_core) {
      matByName.mat_strobe_core.color.set(p.core);
      setDayEmissive(matByName.mat_strobe_core, p.core, 0.16);
      setNightEmissive(matByName.mat_strobe_core, cNightHex, 1.65);
    }
    if (matByName.mat_strobe_led) {
      matByName.mat_strobe_led.color.set(aHex);
      setDayEmissive(matByName.mat_strobe_led, aHex, 0.25);
      setNightEmissive(matByName.mat_strobe_led, aHex, 1.45);
    }
  });

  // ---- 1. Tripod Light Stand Base ----
  const standBaseGroup = makeGroup('tripod_stand_base');
  animGroup.add(standBaseGroup);

  const footGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.026 * S, 0.008 * S],
    [0.020 * S, L.footH * 0.72], [0.015 * S, L.footH], [0, L.footH]
  ], 12);
  const spiderGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.028 * S], [0.036 * S, -0.028 * S], [0.042 * S, -0.012 * S],
    [0.042 * S, 0.012 * S], [0.034 * S, 0.028 * S], [0, 0.028 * S]
  ], 12));
  const spiderMesh = markNamedPart(makeMesh('stand_spider_hub', spiderGeo, matStand));
  spiderMesh.position.set(0, L.spiderY, 0);
  standBaseGroup.add(spiderMesh);
  spiderGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.036 * S], [0.038 * S, -0.036 * S], [0.044 * S, -0.018 * S],
    [0.044 * S, 0.020 * S], [0.034 * S, 0.036 * S], [0, 0.036 * S]
  ], 14));
  const collarMesh = markNamedPart(makeMesh('stand_leg_collar', collarGeo, matStand));
  collarMesh.position.set(0, L.collarY, 0);
  standBaseGroup.add(collarMesh);
  collarGeo.dispose();

  const legAngles = [Math.PI, Math.PI / 3, -Math.PI / 3];
  for (let i = 0; i < 3; i++) {
    const a = legAngles[i];
    const sx = Math.sin(a);
    const sz = Math.cos(a);
    const fx = sx * L.rTripod;
    const fz = sz * L.rTripod;

    const foot = makeMesh(`tripod_foot_${i + 1}`, footGeo, matRubber);
    foot.position.set(fx, 0, fz);
    standBaseGroup.add(foot);

    const topPt = [sx * 0.028 * S, L.collarY, sz * 0.028 * S];
    const botPt = [fx, L.footH * 0.68, fz];
    makeStrutBetween(`tripod_leg_${i + 1}`, topPt, botPt, [0.012 * S, 0.011 * S], matStand, {
      embed: 0.014 * S, radialSeg: 10, parent: standBaseGroup
    });

    const midT = 0.56;
    const midPt = [
      topPt[0] + (botPt[0] - topPt[0]) * midT,
      topPt[1] + (botPt[1] - topPt[1]) * midT,
      topPt[2] + (botPt[2] - topPt[2]) * midT
    ];
    const spPt = [sx * 0.030 * S, L.spiderY, sz * 0.030 * S];
    makeStrutBetween(`tripod_brace_${i + 1}`, spPt, midPt, [0.0085 * S, 0.0085 * S], matChrome, {
      embed: 0.012 * S, radialSeg: 8, parent: standBaseGroup
    });
  }
  footGeo.dispose();

  // ---- 2. 3-Stage Telescoping Center Column & Locking Collars ----
  const mast1Geo = makeLatheProfile([
    [0, L.spiderY - 0.012 * S], [L.rMast1, L.spiderY - 0.012 * S],
    [L.rMast1, L.stage1TopY + 0.010 * S], [0, L.stage1TopY + 0.010 * S]
  ], 14);
  standBaseGroup.add(markNamedPart(makeMesh('stand_mast_lower', mast1Geo, matStand)));
  mast1Geo.dispose();

  const mast2Geo = makeLatheProfile([
    [0, L.stage1TopY - 0.015 * S], [L.rMast2, L.stage1TopY - 0.015 * S],
    [L.rMast2, L.stage2TopY + 0.010 * S], [0, L.stage2TopY + 0.010 * S]
  ], 14);
  standBaseGroup.add(makeMesh('stand_mast_mid', mast2Geo, matStand));
  mast2Geo.dispose();

  const mast3Geo = makeLatheProfile([
    [0, L.stage2TopY - 0.015 * S], [L.rMast3, L.stage2TopY - 0.015 * S],
    [L.rMast3, L.standTopY], [0, L.standTopY]
  ], 12);
  standBaseGroup.add(makeMesh('stand_mast_upper', mast3Geo, matChrome));
  mast3Geo.dispose();

  const spigotGeo = makeLatheProfile([
    [0, L.standTopY - 0.012 * S], [0.011 * S, L.standTopY - 0.012 * S],
    [0.011 * S, L.standTopY + 0.018 * S], [0.008 * S, L.standTopY + 0.022 * S],
    [0.008 * S, L.standTopY + 0.042 * S], [0, L.standTopY + 0.044 * S]
  ], 12);
  standBaseGroup.add(makeMesh('stand_brass_spigot', spigotGeo, matBrass));
  spigotGeo.dispose();

  const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.010 * S, -0.026 * S], [0.010 * S, -0.026 * S], [0.016 * S, 0.026 * S], [-0.016 * S, 0.026 * S]],
    0.014 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const lockSpecs = [
    ['collar_lock', L.collarY, 0.045 * S, 0.032 * S, 1],
    ['stage1_lock', L.stage1TopY, 0.030 * S, 0.046 * S, -1],
    ['stage2_lock', L.stage2TopY, 0.025 * S, 0.042 * S, 1]
  ];
  for (const [tag, ly, rLock, hLock, sideSgn] of lockSpecs) {
    if (tag !== 'collar_lock') {
      const lGeo = makeLatheProfile([
        [0, -hLock * 0.5], [rLock, -hLock * 0.5], [rLock * 1.08, -hLock * 0.15],
        [rLock * 1.08, hLock * 0.15], [rLock * 0.92, hLock * 0.5], [0, hLock * 0.5]
      ], 14);
      const lMesh = makeMesh(`stand_${tag}_sleeve`, lGeo, matRubber);
      lMesh.position.set(0, ly, 0);
      standBaseGroup.add(lMesh);
      lGeo.dispose();
    }
    const stemPtA = [sideSgn * (rLock * 0.72), ly, 0];
    const stemPtB = [sideSgn * (rLock + 0.036 * S), ly, 0];
    makeStrutBetween(`stand_${tag}_stem`, stemPtA, stemPtB, 0.0065 * S, matChrome, {
      embed: 0.008 * S, radialSeg: 8, parent: standBaseGroup
    });
    const knob = makeMesh(`stand_${tag}_wing`, wingGeo, matRubber);
    knob.position.set(sideSgn * (rLock + 0.038 * S), ly, 0);
    standBaseGroup.add(knob);
  }
  wingGeo.dispose();

  // ---- 3. Optional Studio Counterweight Sandbag (Rear Leg -Z) ----
  if (hasSandbag) {
    const bagT = 0.58;
    const bagZ = -0.028 * S + (-L.rTripod + 0.028 * S) * bagT;
    const bagY = L.collarY + (L.footH * 0.68 - L.collarY) * bagT;

    const pouchGeo = makeSmoothBlob(0.068 * S, {
      wSeg: 12, hSeg: 8, amp: 0.08, freq: 2.6, scaleX: 0.85, scaleY: 1.15, scaleZ: 1.45, seed: 19
    });
    for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
      const pouch = makeMesh(`sandbag_pouch_${sTag}`, pouchGeo, matCanvas);
      pouch.position.set(sx * 0.066 * S, bagY - 0.052 * S, bagZ);
      pouch.rotation.z = sx * 0.16;
      standBaseGroup.add(pouch);
      if (sTag === 'l') {
        mountSurfaceDecal('sandbag_weight_tag', pouch, matSandbagTag, [0.072 * S, 0.036 * S], {
          face: '+x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: standBaseGroup
        });
      }
    }
    pouchGeo.dispose();

    const strapGeo = makeTaperedTube([
      [-0.072 * S, bagY - 0.022 * S, bagZ],
      [-0.042 * S, bagY + 0.016 * S, bagZ],
      [0, bagY + 0.024 * S, bagZ],
      [0.042 * S, bagY + 0.016 * S, bagZ],
      [0.072 * S, bagY - 0.022 * S, bagZ]
    ], 0.020 * S, 10, 8, { profile: 'strap', aspect: 0.35, normalHint: [0, 1, 0] });
    standBaseGroup.add(markNamedPart(makeMesh('sandbag_saddle_strap', strapGeo, matRubber)));
    strapGeo.dispose();

    const dRing = makeMesh('sandbag_dring', new THREE.TorusGeometry(0.014 * S, 0.0035 * S, 6, 12), matBrass);
    dRing.position.set(0, bagY + 0.032 * S, bagZ);
    dRing.rotation.y = Math.PI / 2;
    standBaseGroup.add(dRing);
  }

  // ---- 4. Articulated Tilt Bracket, Monolight Strobe & Silver Parabolic Umbrella ----
  const tiltPivot = markNamedPart(mountPivotAtLocal('umbrella_tilt_pivot', animGroup, [0, L.standTopY, 0], {
    role: 'lamp_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 35] }
  }));
  const tiltOffset = makeOffsetGroup(tiltPivot, 'umbrella_tilt_offset', { rot: [L.tiltRad, 0, 0] });

  // Swivel bracket housing & ratchet handle
  const bracketBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.078 * S, 0.048 * S, 0.008 * S, 2, 2.5));
  const bracketBase = markNamedPart(makeMesh('tilt_bracket_body', bracketBaseGeo, matStand));
  bracketBase.position.set(0, 0.036 * S, 0);
  tiltOffset.add(bracketBase);
  bracketBaseGeo.dispose();

  const ratchetDiscGeo = makeLatheProfile([
    [0, -0.028 * S], [0.026 * S, -0.028 * S], [0.028 * S, -0.018 * S],
    [0.028 * S, 0.018 * S], [0.026 * S, 0.028 * S], [0, 0.028 * S]
  ], 14);
  const ratchetDisc = makeMesh('tilt_ratchet_disc', ratchetDiscGeo, matChrome);
  ratchetDisc.rotation.z = Math.PI / 2;
  ratchetDisc.position.set(0, 0.048 * S, 0);
  tiltOffset.add(ratchetDisc);
  ratchetDiscGeo.dispose();

  const leverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.010 * S, -0.012 * S], [0.010 * S, -0.012 * S], [0.013 * S, 0.088 * S], [-0.013 * S, 0.088 * S]],
    0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const ratchetLever = makeMesh('tilt_ratchet_handle', leverGeo, matRubber);
  ratchetLever.position.set(0.038 * S, 0.048 * S, 0);
  ratchetLever.rotation.x = 0.45;
  tiltOffset.add(ratchetLever);
  leverGeo.dispose();

  const clampBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.048 * S, 0.068 * S, 0.008 * S, 2, 2.4));
  const clampBlock = makeMesh('umbrella_shaft_clamp', clampBlockGeo, matStand);
  clampBlock.position.set(0, L.shaftY, 0.004 * S);
  tiltOffset.add(clampBlock);
  clampBlockGeo.dispose();

  const thumbScrewGeo = makeLatheProfile([
    [0, 0], [0.006 * S, 0], [0.006 * S, 0.024 * S],
    [0.015 * S, 0.026 * S], [0.015 * S, 0.040 * S], [0, 0.040 * S]
  ], 10);
  const thumbScrew = makeMesh('shaft_lock_thumbscrew', thumbScrewGeo, matBrass);
  thumbScrew.rotation.z = Math.PI / 2;
  thumbScrew.position.set(-0.024 * S, L.shaftY, 0.004 * S);
  tiltOffset.add(thumbScrew);
  thumbScrewGeo.dispose();

  // Studio Monolight Strobe Head (points -Z into silver umbrella dome; rear LCD faces +Z)
  const strobeBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.strobeW, L.strobeH, L.strobeLen, 0.018 * S, 2, roleProfile.smoothness || 2.35));
  const strobeBody = markNamedPart(makeMesh('monolight_strobe_body', strobeBodyGeo, matStand));
  strobeBody.position.set(0, L.strobeY, L.strobeCenterZ);
  tiltOffset.add(strobeBody);
  strobeBodyGeo.dispose();

  const bezelGeo = makeRecessedPanel(L.strobeW * 0.86, L.strobeH * 0.78, 0.020 * S, 0.010 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' });
  const rearBezel = makeMesh('strobe_rear_bezel', bezelGeo, matRubber);
  rearBezel.position.set(0, L.strobeY, L.strobeCenterZ + L.strobeLen * 0.5 + 0.004 * S);
  tiltOffset.add(rearBezel);
  bezelGeo.dispose();

  mountSurfaceDecal('strobe_lcd_display', rearBezel, matLcdDecal, [L.strobeW * 0.68, L.strobeH * 0.44], {
    face: '+z', insideRecess: true, recessDepth: 0.010 * S, offsetUV: [0, 0.008 * S],
    surfaceOffset: 0.003 * S, parent: tiltOffset
  });

  const ledDot = makeMesh('strobe_status_led', new THREE.SphereGeometry(0.0055 * S, 8, 6), matLed, false);
  ledDot.position.set(L.strobeW * 0.28, L.strobeY - L.strobeH * 0.24, L.strobeCenterZ + L.strobeLen * 0.5 + 0.010 * S);
  tiltOffset.add(ledDot);

  const dialGeo = makeLatheProfile([
    [0, 0], [0.013 * S, 0], [0.013 * S, 0.014 * S], [0.010 * S, 0.016 * S], [0, 0.016 * S]
  ], 12);
  const dialMesh = makeMesh('strobe_power_dial', dialGeo, matBrass);
  dialMesh.rotation.x = Math.PI / 2;
  dialMesh.position.set(-L.strobeW * 0.24, L.strobeY - L.strobeH * 0.22, L.strobeCenterZ + L.strobeLen * 0.5 + 0.006 * S);
  tiltOffset.add(dialMesh);
  dialGeo.dispose();

  // Side cooling louvers
  const ventGeo = makeRecessedPanel(0.016 * S, L.strobeH * 0.44, L.strobeLen * 0.52, 0.008 * S, 0.008 * S, 0.003 * S, { upAxis: '+x' });
  const ventL = makeMesh('strobe_vent_l', ventGeo, matRubber);
  ventL.position.set(L.strobeW * 0.5 + 0.002 * S, L.strobeY, L.strobeCenterZ);
  tiltOffset.add(ventL);
  ventGeo.dispose();

  const ventGeoR = makeRecessedPanel(0.016 * S, L.strobeH * 0.44, L.strobeLen * 0.52, 0.008 * S, 0.008 * S, 0.003 * S, { upAxis: '-x' });
  const ventR = makeMesh('strobe_vent_r', ventGeoR, matRubber);
  ventR.position.set(-L.strobeW * 0.5 - 0.002 * S, L.strobeY, L.strobeCenterZ);
  tiltOffset.add(ventR);
  ventGeoR.dispose();

  // Sculpted top carry handle on monolight
  const handleGeo = makeTaperedTube([
    [0, L.strobeY + L.strobeH * 0.44, L.strobeCenterZ + 0.064 * S],
    [0, L.strobeY + L.strobeH * 0.84, L.strobeCenterZ + 0.046 * S],
    [0, L.strobeY + L.strobeH * 0.88, L.strobeCenterZ - 0.015 * S],
    [0, L.strobeY + L.strobeH * 0.44, L.strobeCenterZ - 0.052 * S]
  ], 0.011 * S, 12, 8, { profile: 'strap', aspect: 1.5, normalHint: [1, 0, 0] });
  tiltOffset.add(makeMesh('strobe_carry_handle', handleGeo, matRubber));
  handleGeo.dispose();

  // Front speedring & aluminum reflector dish pointing -Z into silver umbrella
  const dishGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.050 * S, 0.022 * S],
    [0.068 * S, 0.088 * S], [0.062 * S, 0.090 * S],
    [0.044 * S, 0.026 * S], [0.036 * S, 0.010 * S], [0, 0.010 * S]
  ], 18);
  const dishMesh = markNamedPart(makeMesh('strobe_reflector_dish', dishGeo, matChrome));
  dishMesh.rotation.x = -Math.PI / 2;
  dishMesh.position.set(0, L.strobeY, L.strobeFrontZ + 0.008 * S);
  tiltOffset.add(dishMesh);
  dishGeo.dispose();

  // Energy core pivot for strobe flash ring & modeling bulb
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', tiltOffset, [0, L.strobeY, L.strobeFrontZ - 0.032 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));

  const flashTube = makeMesh('strobe_flash_ring', new THREE.TorusGeometry(0.028 * S, 0.0065 * S, 8, 18), matCore, false);
  corePivot.add(flashTube);

  const bulbGeo = makeLatheProfile([
    [0, -0.016 * S], [0.012 * S, -0.016 * S], [0.016 * S, 0.006 * S],
    [0.012 * S, 0.024 * S], [0, 0.028 * S]
  ], 12);
  const bulbMesh = makeMesh('strobe_modeling_bulb', bulbGeo, matCore, false);
  bulbMesh.rotation.x = -Math.PI / 2;
  corePivot.add(bulbMesh);
  bulbGeo.dispose();

  // ---- 5. Silver Parabolic Photography Umbrella Canopy, Shaft & Ribs ----
  const shaftFrontZ = 0.14 * S;
  const shaftBackZ = L.apexZ - 0.055 * S;
  const shaftLen = shaftFrontZ - shaftBackZ;
  const shaftGeo = makeLatheProfile([
    [0, 0], [L.rShaft, 0], [L.rShaft, shaftLen], [0, shaftLen]
  ], 10);
  const shaftMesh = markNamedPart(makeMesh('umbrella_chrome_shaft', shaftGeo, matChrome));
  shaftMesh.rotation.x = Math.PI / 2;
  shaftMesh.position.set(0, L.shaftY, shaftBackZ);
  tiltOffset.add(shaftMesh);
  shaftGeo.dispose();

  // Front handle tip & rear finial tip on umbrella shaft
  const finialGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.014 * S, 0.018 * S],
    [0.009 * S, 0.048 * S], [0.005 * S, 0.062 * S], [0, 0.065 * S]
  ], 12);
  const finialMesh = makeMesh('umbrella_apex_finial', finialGeo, matChrome);
  finialMesh.rotation.x = -Math.PI / 2;
  finialMesh.position.set(0, L.shaftY, L.apexZ + 0.006 * S);
  tiltOffset.add(finialMesh);
  finialGeo.dispose();

  const shaftCapGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.011 * S, 0.026 * S], [0.008 * S, 0.030 * S], [0, 0.030 * S]
  ], 10);
  const shaftCap = makeMesh('umbrella_shaft_endcap', shaftCapGeo, matRubber);
  shaftCap.rotation.x = Math.PI / 2;
  shaftCap.position.set(0, L.shaftY, shaftFrontZ - 0.006 * S);
  tiltOffset.add(shaftCap);
  shaftCapGeo.dispose();

  // Sliding runner hub on shaft
  const runnerGeo = makeLatheProfile([
    [0, -0.024 * S], [0.017 * S, -0.024 * S], [0.022 * S, -0.008 * S],
    [0.022 * S, 0.012 * S], [0.015 * S, 0.024 * S], [0, 0.024 * S]
  ], 12);
  const runnerMesh = markNamedPart(makeMesh('umbrella_runner_hub', runnerGeo, matRubber));
  runnerMesh.rotation.x = Math.PI / 2;
  runnerMesh.position.set(0, L.shaftY, L.runnerZ);
  tiltOffset.add(runnerMesh);
  runnerGeo.dispose();

  // Parabolic profile curve evaluator: t in [0..1] from apex to rim
  const evalParabolic = (t) => {
    const r = L.rUmbrella * Math.pow(t, 0.78);
    const y = L.umbrellaDepth * (0.35 * t + 0.65 * t * t);
    return [r, y];
  };

  // Outer matte black nylon dome (FrontSide outward)
  const outerPairs = [[0, 0]];
  const steps = 8;
  for (let s = 1; s <= steps; s++) {
    const [r, y] = evalParabolic(s / steps);
    outerPairs.push([r, y]);
  }
  const outerDomeGeo = makeLatheProfile(outerPairs, ribCount);
  const outerDomeMesh = markNamedPart(makeMesh('umbrella_canopy_outer', outerDomeGeo, matCanopyOuter));
  outerDomeMesh.rotation.x = Math.PI / 2;
  outerDomeMesh.position.set(0, L.shaftY, L.apexZ);
  tiltOffset.add(outerDomeMesh);
  outerDomeGeo.dispose();

  // Inner gleaming metallic silver parabolic liner (FrontSide inward, offset >= 10mm to guarantee zero Z-fighting)
  const innerPairs = [];
  for (let s = steps; s >= 1; s--) {
    const t = s / steps;
    const [r, y] = evalParabolic(t);
    innerPairs.push([Math.max(0.004 * S, r - 0.009 * S), y + 0.011 * S]);
  }
  innerPairs.push([0, 0.013 * S]);
  const innerDomeGeo = makeLatheProfile(innerPairs, ribCount);
  const innerDomeMesh = markNamedPart(makeMesh('umbrella_silver_interior', innerDomeGeo, matSilverInterior));
  innerDomeMesh.rotation.x = Math.PI / 2;
  innerDomeMesh.position.set(0, L.shaftY, L.apexZ);
  tiltOffset.add(innerDomeMesh);
  innerDomeGeo.dispose();

  // Sculpted perimeter hem piping sealing outer & inner canopy rim
  const rimPts = [];
  for (let i = 0; i < ribCount; i++) {
    const phi = (i / ribCount) * Math.PI * 2;
    const rx = L.rUmbrella * Math.sin(phi);
    const ry = L.shaftY - L.rUmbrella * Math.cos(phi);
    rimPts.push([rx, ry, L.rimZ + 0.004 * S]);
  }
  const rimPipingGeo = makeTaperedTube(rimPts, 0.0085 * S, ribCount * 2, 6, { closed: true });
  tiltOffset.add(makeMesh('umbrella_rim_piping', rimPipingGeo, matCanopyOuter));
  rimPipingGeo.dispose();

  // Internal radial metallic ribs, stretcher struts & outer tip ferrules
  const tipCapGeo = new THREE.SphereGeometry(0.0085 * S, 6, 5);
  const notchHubGeo = makeLatheProfile([
    [0, -0.010 * S], [0.022 * S, -0.010 * S], [0.022 * S, 0.010 * S], [0, 0.010 * S]
  ], 12);
  const notchHub = makeMesh('umbrella_apex_notch', notchHubGeo, matBrass);
  notchHub.rotation.x = Math.PI / 2;
  notchHub.position.set(0, L.shaftY, L.apexZ + 0.020 * S);
  tiltOffset.add(notchHub);
  notchHubGeo.dispose();

  for (let i = 0; i < ribCount; i++) {
    const phi = (i / ribCount) * Math.PI * 2;
    const sp = Math.sin(phi);
    const cp = Math.cos(phi);

    const ribPts = [];
    for (let s = 0; s <= 5; s++) {
      const t = s / 5;
      const [r, y] = evalParabolic(t);
      const rIn = Math.max(0.008 * S, r - 0.014 * S);
      ribPts.push([rIn * sp, L.shaftY - rIn * cp, L.apexZ + y + 0.017 * S]);
    }
    const ribGeo = makeTaperedTube(ribPts, 0.0045 * S, 8, 6);
    tiltOffset.add(makeMesh(`umbrella_rib_${i + 1}`, ribGeo, matChrome));
    ribGeo.dispose();

    const [rMid, yMid] = evalParabolic(0.46);
    const rMidIn = rMid - 0.014 * S;
    const strutA = [0.014 * S * sp, L.shaftY - 0.014 * S * cp, L.runnerZ];
    const strutB = [rMidIn * sp, L.shaftY - rMidIn * cp, L.apexZ + yMid + 0.018 * S];
    makeStrutBetween(`umbrella_stretcher_${i + 1}`, strutA, strutB, 0.0038 * S, matChrome, {
      embed: 0.006 * S, radialSeg: 6, parent: tiltOffset
    });

    const tipCap = makeMesh(`umbrella_rib_tip_${i + 1}`, tipCapGeo, matChrome);
    tipCap.position.set(L.rUmbrella * sp, L.shaftY - L.rUmbrella * cp, L.rimZ + 0.005 * S);
    tiltOffset.add(tipCap);
  }
  tipCapGeo.dispose();

  // ---- 6. Sockets & Analytical Colliders ----
  addSocket('interior_socket', corePivot, [0, 0, -0.024 * S], [0, Math.PI, 0], {
    accepts: ['vfx_status']
  });
  addSocket('slot_1', tiltOffset, [0, L.strobeY + L.strobeH * 0.5 + 0.006 * S, L.strobeCenterZ + 0.01 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(standBaseGroup, {
    name: 'col_stand_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(tiltOffset, {
    name: 'col_umbrella_head',
    type: 'box',
    parentNode: tiltOffset,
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