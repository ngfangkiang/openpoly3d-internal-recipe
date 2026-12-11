// Asset: knit_sticks | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Artisan crossed bamboo/rosewood knitting needles with wound wool yarn ball, knitted swatch & craft tray.

export const meta = {
  id: 'knit_sticks',
  name: 'Artisan Knit Sticks',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table_or_floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'crafting_prop', 'collectible_resource', 'customizable_colorway'],
  sceneTags: ['knitting', 'craft', 'yarn', 'needles', 'cozy', 'artisan', 'wood', 'resource'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the yarn ball for resting small charms, thimbles, or status markers',
    grip_l: 'Upper shaft grip anchor on the primary knitting stick for tool attachment',
    slot_1: 'Right-hand craft surface slot for optional small haberdashery props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cozy_bamboo',
      options: ['cozy_bamboo', 'rosewood_berry', 'nordic_birch']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stickLength: {
      type: 'number',
      group: 'proportion',
      default: 0.70,
      min: 0.52,
      max: 0.88,
      step: 0.04
    },
    hasKnitSwatch: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasAccessoryKit: {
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
      label: 'Cozy Bamboo Knit Set',
      values: { colorway: 'cozy_bamboo', accentColor: '', stickLength: 0.70, hasKnitSwatch: true, hasAccessoryKit: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Travel Yarn & Sticks',
      values: { colorway: 'nordic_birch', accentColor: '', stickLength: 0.52, hasKnitSwatch: false, hasAccessoryKit: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Rosewood Loom Kit',
      values: { colorway: 'rosewood_berry', accentColor: '', stickLength: 0.88, hasKnitSwatch: true, hasAccessoryKit: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Lantern-Lit Evening Knit',
      values: { colorway: 'rosewood_berry', accentColor: '#FF9E2C', stickLength: 0.74, hasKnitSwatch: true, hasAccessoryKit: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Nordic Birch Swatch Only',
      values: { colorway: 'nordic_birch', accentColor: '#00E5FF', stickLength: 0.80, hasKnitSwatch: true, hasAccessoryKit: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_yarn_basket',
    'tailor_sewing_kit',
    'artisan_weaving_loom',
    'cozy_patchwork_cushion'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeLatheProfile, makeRoundedBox,
    makeSmoothBlob, makeTaperedTube, makeSubdividedSheet, makeBeveledExtrude,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cozy_bamboo', 'rosewood_berry', 'nordic_birch'], 'cozy_bamboo');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stickLength = clamp(options.stickLength, 0.52, 0.88, 0.70);
  const hasKnitSwatch = options.hasKnitSwatch !== undefined ? Boolean(options.hasKnitSwatch) : true;
  const hasAccessoryKit = options.hasAccessoryKit !== undefined ? Boolean(options.hasAccessoryKit) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, stickLength, hasKnitSwatch, hasAccessoryKit, nightMode, scale: scaleVal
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
    cozy_bamboo: {
      stick: '#C9965B',
      tray: '#8F5E38',
      yarnMain: '#D9535F',
      yarnAlt: '#F2D0A4',
      brass: '#D4A24C',
      steel: '#B8C4D0',
      gem: '#FF9E2C'
    },
    rosewood_berry: {
      stick: '#6E3629',
      tray: '#542A20',
      yarnMain: '#8A4E9E',
      yarnAlt: '#E8A5B8',
      brass: '#E2B255',
      steel: '#B4BFC9',
      gem: '#FF3B6B'
    },
    nordic_birch: {
      stick: '#DFC39B',
      tray: '#B38B62',
      yarnMain: '#3F82B8',
      yarnAlt: '#EEF3F7',
      brass: '#C99E52',
      steel: '#C4D0DB',
      gem: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cozy_bamboo;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const stickLen = stickLength * S;
  const rStick = 0.0155 * S;
  const rKnob = 0.032 * S;
  const rYarn = 0.145 * S;
  const rTray = 0.295 * S;
  const trayFloorY = hasAccessoryKit ? 0.026 * S : 0.0;
  const yarnY = trayFloorY + rYarn * 0.86;
  const yarnZ = -0.03 * S;
  const crossY = yarnY + rYarn * 0.28;
  const rGauge = 0.038 * S;
  const rBobbin = 0.034 * S;

  const L = strictLayout({
    S, stickLen, rStick, rKnob, rYarn, rTray, trayFloorY, yarnY, yarnZ, crossY, rGauge, rBobbin,
    hasKnitSwatch, hasAccessoryKit
  });

  const matStick = makeMat('mat_knit_stick_wood', 'wood_natural', {
    color: pal.stick,
    roughness: 0.62,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matTray = makeMat('mat_craft_tray_wood', 'primary_surface', {
    color: pal.tray,
    roughness: 0.72,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matYarnMain = makeMat('mat_yarn_main', 'cloth_accent', {
    color: pal.yarnMain,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matYarnAlt = makeMat('mat_yarn_alt', 'secondary_trim', {
    color: pal.yarnAlt,
    roughness: 0.86,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_craft_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_craft_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGem = makeMat('mat_finial_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.14,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cozy_bamboo;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_knit_stick_wood) matByName.mat_knit_stick_wood.color.set(p.stick);
    if (matByName.mat_craft_tray_wood) matByName.mat_craft_tray_wood.color.set(p.tray);
    if (matByName.mat_yarn_main) matByName.mat_yarn_main.color.set(p.yarnMain);
    if (matByName.mat_yarn_alt) matByName.mat_yarn_alt.color.set(p.yarnAlt);
    if (matByName.mat_craft_brass) matByName.mat_craft_brass.color.set(p.brass);
    if (matByName.mat_craft_steel) matByName.mat_craft_steel.color.set(p.steel);
    if (matByName.mat_finial_gem) {
      matByName.mat_finial_gem.color.set(gHex);
      setDayEmissive(matByName.mat_finial_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_finial_gem, gHex, 1.35);
    }
  });

  // 1. Plump Wound Yarn Ball (Primary Core + 6 Overlapping Wound Bands + Trailing Tail)
  const yarnCoreGeo = makeSmoothBlob(L.rYarn * 0.94, {
    wSeg: 18, hSeg: 14, amp: 0.045, freq: 3.2, scaleX: 1.04, scaleY: 0.88, scaleZ: 1.0, seed: 11
  });
  const yarnCore = markNamedPart(makeMesh('yarn_ball_core', yarnCoreGeo, matYarnMain));
  yarnCore.position.set(0, L.yarnY, L.yarnZ);
  animGroup.add(yarnCore);
  yarnCoreGeo.dispose();

  const wrapAngles = [
    [0.18, 0.25, 0.10, 1.00, matYarnMain],
    [1.12, 0.65, -0.35, 1.02, matYarnAlt],
    [-0.85, 1.20, 0.48, 1.01, matYarnMain],
    [0.55, -0.78, 1.05, 1.03, matYarnMain],
    [-1.25, -0.30, -0.62, 1.00, matYarnAlt],
    [0.05, 1.55, 0.82, 1.02, matYarnMain]
  ];
  for (let i = 0; i < wrapAngles.length; i++) {
    const [rx, ry, rz, radMul, wMat] = wrapAngles[i];
    const pts = [];
    const segs = 16;
    for (let k = 0; k < segs; k++) {
      const a = (k / segs) * Math.PI * 2;
      const rr = L.rYarn * 0.94 * radMul;
      pts.push([Math.cos(a) * rr * 1.03, Math.sin(a) * rr * 0.89, Math.sin(a * 2) * 0.008 * S]);
    }
    const wrapGeo = makeTaperedTube(pts, 0.0175 * S, 24, 8, { closed: true, profile: 'round' });
    const wrapMesh = makeMesh(`yarn_wrap_${i + 1}`, wrapGeo, wMat);
    wrapMesh.position.set(0, L.yarnY, L.yarnZ);
    wrapMesh.rotation.set(rx, ry, rz);
    animGroup.add(wrapMesh);
    wrapGeo.dispose();
  }

  const tailPts = [
    [0.08 * S, L.yarnY - 0.04 * S, L.yarnZ - L.rYarn * 0.82],
    [0.14 * S, L.trayFloorY + 0.022 * S, L.yarnZ - L.rYarn * 0.96],
    [0.05 * S, L.trayFloorY + 0.012 * S, L.yarnZ - L.rYarn * 1.18],
    [-0.08 * S, L.trayFloorY + 0.012 * S, L.yarnZ - L.rYarn * 1.08],
    [-0.14 * S, L.trayFloorY + 0.014 * S, L.yarnZ - L.rYarn * 0.72]
  ];
  const tailGeo = makeTaperedTube(tailPts, [0.011 * S, 0.010 * S, 0.0095 * S, 0.009 * S, 0.007 * S], 18, 7, { capEnds: true });
  const tailMesh = markNamedPart(makeMesh('yarn_working_tail', tailGeo, matYarnMain));
  animGroup.add(tailMesh);
  tailGeo.dispose();

  // 2. Pair of Sculpted Artisan Knit Sticks (Crossed X-Silhouette)
  const yTip = -L.stickLen * 0.32;
  const yTop = L.stickLen * 0.68;
  const stickShaftGeo = makeLatheProfile([
    [0, yTip],
    [L.rStick * 0.24, yTip + 0.012 * S],
    [L.rStick * 0.62, yTip + 0.045 * S],
    [L.rStick * 0.96, yTip + 0.095 * S],
    [L.rStick, yTip + 0.16 * S],
    [L.rStick * 1.06, yTop - 0.12 * S],
    [L.rStick * 0.94, yTop - 0.02 * S],
    [0, yTop]
  ], 14);
  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, yTop - 0.036 * S],
    [L.rStick * 1.18, yTop - 0.036 * S],
    [L.rStick * 1.28, yTop - 0.024 * S],
    [L.rStick * 1.26, yTop - 0.006 * S],
    [L.rStick * 1.16, yTop + 0.004 * S],
    [0, yTop + 0.004 * S]
  ], 14));
  const knobGeo = makeLatheProfile([
    [0, yTop - 0.002 * S],
    [L.rKnob * 0.62, yTop + 0.004 * S],
    [L.rKnob, yTop + 0.022 * S],
    [L.rKnob * 0.96, yTop + 0.038 * S],
    [L.rKnob * 0.56, yTop + 0.052 * S],
    [0, yTop + 0.056 * S]
  ], 16);
  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0145 * S, 0)));
  const markerRingGeo = new THREE.TorusGeometry(L.rStick * 1.48, 0.0042 * S, 8, 14);

  const stickConfigs = [
    { tag: 'l', pos: [-0.012 * S, L.crossY, L.yarnZ + 0.024 * S], rot: [0.16, 0.08, 1.06 + (rand() - 0.5) * 0.04] },
    { tag: 'r', pos: [0.012 * S, L.crossY + 0.006 * S, L.yarnZ - 0.020 * S], rot: [-0.14, -0.10, -1.04 + (rand() - 0.5) * 0.04] }
  ];

  const stickGroups = {};
  for (const cfg of stickConfigs) {
    const grp = makeGroup(`knit_stick_${cfg.tag}_group`);
    grp.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
    grp.rotation.set(cfg.rot[0], cfg.rot[1], cfg.rot[2]);
    animGroup.add(grp);
    stickGroups[cfg.tag] = grp;

    const shaft = markNamedPart(makeMesh(`knit_stick_${cfg.tag}_shaft`, stickShaftGeo, matStick));
    const ferrule = makeMesh(`knit_stick_${cfg.tag}_ferrule`, ferruleGeo, matBrass);
    const knob = markNamedPart(makeMesh(`knit_stick_${cfg.tag}_knob`, knobGeo, matTray));
    const gem = makeMesh(`knit_stick_${cfg.tag}_gem`, gemGeo, matGem, false);
    gem.position.set(0, yTop + 0.058 * S, 0);
    grp.add(shaft, ferrule, knob, gem);

    const ring = makeMesh(`stitch_ring_${cfg.tag}`, markerRingGeo, matBrass);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.set(0, L.stickLen * 0.34, 0);
    grp.add(ring);
  }
  stickShaftGeo.dispose();
  ferruleGeo.dispose();
  knobGeo.dispose();
  gemGeo.dispose();
  markerRingGeo.dispose();

  // 3. Wooden Needle-Gauge Medallion + Circular Canvas Decal (Always Present)
  const gaugeGeo = makeLatheProfile([
    [0, 0],
    [L.rGauge, 0],
    [L.rGauge * 1.02, 0.005 * S],
    [L.rGauge * 0.98, 0.013 * S],
    [L.rGauge * 0.88, 0.015 * S],
    [0, 0.015 * S]
  ], 18);
  const gaugeMesh = markNamedPart(makeMesh('yarn_size_tag', gaugeGeo, matStick));
  gaugeMesh.position.set(-0.115 * S, L.trayFloorY, 0.165 * S);
  animGroup.add(gaugeMesh);
  gaugeGeo.dispose();

  const tagCordPts = [
    [-0.088 * S, L.trayFloorY + 0.012 * S, 0.138 * S],
    [-0.062 * S, L.trayFloorY + 0.022 * S, 0.102 * S],
    [-0.036 * S, L.yarnY - 0.055 * S, L.yarnZ + L.rYarn * 0.86]
  ];
  const tagCordGeo = makeTaperedTube(tagCordPts, 0.0055 * S, 10, 6, { capEnds: true });
  const tagCord = makeMesh('yarn_tag_cord', tagCordGeo, matYarnAlt);
  animGroup.add(tagCord);
  tagCordGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_gauge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#8F5E38';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#6E3629';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('5.0', w * 0.5, h * 0.44, w * 0.68);
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillStyle = '#B85A3A';
    ctx2d.fillText('MM KNIT', w * 0.5, h * 0.68, w * 0.68);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.08 });

  mountSurfaceDecal('yarn_tag_decal', gaugeMesh, matGaugeDecal, [L.rGauge * 1.56, L.rGauge * 1.56], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // 4. Optional Structure: Draped Half-Knitted Ribbed Swatch + Cast-On Stitch Loops
  if (L.hasKnitSwatch) {
    const swatchW = 0.115 * S;
    const swatchH = 0.155 * S;
    const swatchGeo = makeSubdividedSheet(swatchW, swatchH, 0.015 * S, {
      segX: 12,
      segY: 8,
      topWidthRatio: 0.92,
      bottomWidthRatio: 1.08,
      curveZ: 0.042 * S,
      pleatAmp: 0.0075 * S,
      pleatCount: 7,
      centered: true
    });
    const swatchMesh = markNamedPart(makeMesh('knit_swatch_fabric', swatchGeo, matYarnAlt));
    swatchMesh.position.set(0.012 * S, L.trayFloorY + 0.068 * S, 0.128 * S);
    swatchMesh.rotation.set(-0.78, 0.08, 0.04);
    animGroup.add(swatchMesh);
    swatchGeo.dispose();

    const hemPts = [
      [-0.052 * S, L.trayFloorY + 0.014 * S, 0.188 * S],
      [0.012 * S, L.trayFloorY + 0.015 * S, 0.194 * S],
      [0.074 * S, L.trayFloorY + 0.014 * S, 0.182 * S]
    ];
    const hemGeo = makeTaperedTube(hemPts, 0.0105 * S, 12, 7, { capEnds: true });
    const hemMesh = makeMesh('knit_swatch_hem', hemGeo, matYarnMain);
    animGroup.add(hemMesh);
    hemGeo.dispose();

    const castLoopGeo = new THREE.TorusGeometry(L.rStick * 1.38, 0.0085 * S, 7, 12);
    for (let c = 0; c < 7; c++) {
      const loopMesh = makeMesh(`knit_cast_loop_${c + 1}`, castLoopGeo, c % 2 === 0 ? matYarnAlt : matYarnMain);
      loopMesh.rotation.x = Math.PI * 0.5;
      loopMesh.position.set(0, -0.065 * S + c * 0.022 * S, 0);
      stickGroups.l.add(loopMesh);
    }
    castLoopGeo.dispose();

    const charmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, 0.008 * S, 0.004 * S, 1, 2.5));
    for (const [idx, cy] of [[1, 0.095 * S], [2, 0.125 * S]]) {
      const charm = makeMesh(`swatch_marker_${idx}`, charmGeo, matBrass);
      charm.position.set(0, cy, L.rStick * 1.45);
      stickGroups.l.add(charm);
    }
    charmGeo.dispose();
  }

  // 5. Optional Structure: Turned Wooden Craft Tray, Spare Bobbin, Brass Embroidery Snips & Buttons
  if (L.hasAccessoryKit) {
    const trayGeo = makeLatheProfile([
      [0, 0],
      [L.rTray * 0.88, 0],
      [L.rTray * 0.98, 0.014 * S],
      [L.rTray, 0.038 * S],
      [L.rTray * 0.97, 0.052 * S],
      [L.rTray * 0.91, 0.052 * S],
      [L.rTray * 0.87, L.trayFloorY],
      [0, L.trayFloorY]
    ], 28);
    const trayMesh = markNamedPart(makeMesh('craft_tray_base', trayGeo, matTray));
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const rimBandGeo = new THREE.TorusGeometry(L.rTray * 0.985, 0.0055 * S, 8, 32);
    const rimBand = makeMesh('craft_tray_rim_band', rimBandGeo, matBrass);
    rimBand.rotation.x = Math.PI * 0.5;
    rimBand.position.set(0, 0.038 * S, 0);
    animGroup.add(rimBand);
    rimBandGeo.dispose();

    // Spare Mini Yarn Bobbin
    const bobbinCoreGeo = makeLatheProfile([
      [0, 0],
      [L.rBobbin, 0],
      [L.rBobbin, 0.010 * S],
      [L.rBobbin * 0.52, 0.012 * S],
      [L.rBobbin * 0.52, 0.058 * S],
      [L.rBobbin, 0.060 * S],
      [L.rBobbin, 0.070 * S],
      [0, 0.070 * S]
    ], 16);
    const bobbinCore = markNamedPart(makeMesh('spare_bobbin_core', bobbinCoreGeo, matStick));
    bobbinCore.position.set(-0.195 * S, L.trayFloorY, -0.085 * S);
    animGroup.add(bobbinCore);
    bobbinCoreGeo.dispose();

    const bobbinYarnGeo = makeLatheProfile([
      [0, 0.011 * S],
      [L.rBobbin * 0.86, 0.014 * S],
      [L.rBobbin * 0.95, 0.035 * S],
      [L.rBobbin * 0.86, 0.056 * S],
      [0, 0.059 * S]
    ], 14);
    const bobbinYarn = makeMesh('spare_bobbin_yarn', bobbinYarnGeo, matYarnAlt);
    bobbinYarn.position.set(-0.195 * S, L.trayFloorY, -0.085 * S);
    animGroup.add(bobbinYarn);
    bobbinYarnGeo.dispose();

    // Brass Embroidery Snips
    const snipsGrp = makeGroup('embroidery_snips_group');
    snipsGrp.position.set(0.175 * S, L.trayFloorY + 0.006 * S, 0.085 * S);
    snipsGrp.rotation.set(0, -0.48, 0);
    animGroup.add(snipsGrp);

    const bladePts = [
      [-0.008 * S, -0.012 * S],
      [0.008 * S, -0.012 * S],
      [0.005 * S, 0.055 * S],
      [0, 0.072 * S],
      [-0.007 * S, 0.048 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.004 * S, 0.0015 * S, { axis: 'y', bevelSegments: 1 }));
    const bladeL = markNamedPart(makeMesh('snips_blade_l', bladeGeo, matSteel));
    bladeL.rotation.y = 0.14;
    bladeL.position.y = 0.003 * S;
    const bladeR = makeMesh('snips_blade_r', bladeGeo, matSteel);
    bladeR.rotation.y = -0.14;
    bladeR.position.y = -0.001 * S;
    snipsGrp.add(bladeL, bladeR);
    bladeGeo.dispose();

    const pinGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.010 * S, 8);
    const pinMesh = makeMesh('snips_pivot_pin', pinGeo, matBrass);
    pinMesh.position.set(0, 0.002 * S, 0);
    snipsGrp.add(pinMesh);
    pinGeo.dispose();

    const handleLoopGeo = new THREE.TorusGeometry(0.017 * S, 0.0042 * S, 7, 14);
    for (const [tag, hx] of [['l', -0.018 * S], ['r', 0.018 * S]]) {
      const hLoop = makeMesh(`snips_ring_${tag}`, handleLoopGeo, matBrass);
      hLoop.rotation.x = Math.PI * 0.5;
      hLoop.position.set(hx, 0.002 * S, -0.032 * S);
      snipsGrp.add(hLoop);
    }
    handleLoopGeo.dispose();

    // Two Chunky Wooden Craft Buttons
    const btnGeo = makeLatheProfile([
      [0, 0],
      [0.020 * S, 0],
      [0.022 * S, 0.004 * S],
      [0.020 * S, 0.009 * S],
      [0.014 * S, 0.007 * S],
      [0, 0.007 * S]
    ], 14);
    for (const [bIdx, bx, bz, bScale] of [[1, 0.155 * S, -0.145 * S, 1.0], [2, 0.205 * S, -0.095 * S, 0.82]]) {
      const btn = makeMesh(`wood_button_${bIdx}`, btnGeo, matStick);
      btn.position.set(bx, L.trayFloorY, bz);
      btn.scale.set(bScale, 1.0, bScale);
      animGroup.add(btn);
    }
    btnGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.yarnY + L.rYarn * 0.90, L.yarnZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('grip_l', stickGroups.l, [0, L.stickLen * 0.42, 0], [0, 0, 0], {
    provides: 'tool',
    accepts: ['vfx_status']
  });
  addSocket('slot_1', animGroup, [0.16 * S, L.trayFloorY + 0.01 * S, 0.08 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_knit_sticks_body',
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