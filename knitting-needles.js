// Asset: knitting_needles | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Cozy artisan crossed knitting needles piercing a multi-strand wool yarn ball with optional ribbed swatch & turned-wood tray.
// Rig: static_diorama | Align: bottom-only | 5-tier PBR roughness ladder + day/night emissive charm accents.

export const meta = {
  id: 'knitting_needles',
  name: 'Knitting Needles',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_prop', 'customizable_colorway', 'night_accent'],
  sceneTags: ['crafting', 'knitting', 'needles', 'yarn', 'cozy', 'sewing', 'artisan', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown of the yarn ball for resting small craft pins, thimbles, or status markers',
    slot_1: 'Front-left tray or tabletop slot for placing spare buttons, scissors, or thread spools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_bamboo',
      options: ['warm_bamboo', 'rosewood_berry', 'nordic_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    needleLength: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.36,
      max: 0.64,
      step: 0.04
    },
    hasKnittedSwatch: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCraftTray: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Warm Bamboo Knitting Set',
      values: {
        colorway: 'warm_bamboo',
        accentColor: '',
        needleLength: 0.48,
        hasKnittedSwatch: true,
        hasCraftTray: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Minimal Bare Needles & Yarn',
      values: {
        colorway: 'nordic_steel',
        accentColor: '',
        needleLength: 0.36,
        hasKnittedSwatch: false,
        hasCraftTray: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Artisan Knitting Kit',
      values: {
        colorway: 'rosewood_berry',
        accentColor: '',
        needleLength: 0.64,
        hasKnittedSwatch: true,
        hasCraftTray: true,
        nightMode: false,
        scale: 1.30
      }
    },
    night_or_state: {
      label: 'Moonlit Enchanted Needles',
      values: {
        colorway: 'nordic_steel',
        accentColor: '#00E5FF',
        needleLength: 0.52,
        hasKnittedSwatch: true,
        hasCraftTray: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Tabletop Needles & Swatch',
      values: {
        colorway: 'rosewood_berry',
        accentColor: '#FF9E2C',
        needleLength: 0.56,
        hasKnittedSwatch: true,
        hasCraftTray: false,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'yarn_basket_woven',
    'sewing_pincushion_tomato',
    'wooden_thread_spools',
    'tailor_fabric_shears'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    makeGroup, makeMat, makeMesh,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_bamboo', 'rosewood_berry', 'nordic_steel'], 'warm_bamboo');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const needleLength = clamp(options.needleLength, 0.36, 0.64, 0.48);
  const hasKnittedSwatch = options.hasKnittedSwatch !== undefined ? Boolean(options.hasKnittedSwatch) : true;
  const hasCraftTray = options.hasCraftTray !== undefined ? Boolean(options.hasCraftTray) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    needleLength,
    hasKnittedSwatch,
    hasCraftTray,
    nightMode,
    scale: scaleVal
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
    warm_bamboo: {
      shaft: '#C99A5B',
      shaftRough: 0.44,
      shaftMetal: 0.08,
      knob: '#8F562E',
      tray: '#7B4E2D',
      yarn: '#D1495B',
      swatch: '#F4E8D1',
      hardware: '#D4A24C',
      tag: '#F6EBD8',
      gem: '#FF9E2C'
    },
    rosewood_berry: {
      shaft: '#6E352C',
      shaftRough: 0.40,
      shaftMetal: 0.10,
      knob: '#4A201A',
      tray: '#543026',
      yarn: '#9C3D6E',
      swatch: '#F2B8C6',
      hardware: '#DDA17A',
      tag: '#FBF0E4',
      gem: '#FF3B6B'
    },
    nordic_steel: {
      shaft: '#B8C4D0',
      shaftRough: 0.28,
      shaftMetal: 0.54,
      knob: '#3A414A',
      tray: '#B99874',
      yarn: '#2F6FD6',
      swatch: '#E8F1FA',
      hardware: '#525C68',
      tag: '#EEF4FA',
      gem: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_bamboo;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const rYarn = 0.115 * S;
  const rStrand = 0.018 * S;
  const rTray = 0.238 * S;
  const trayH = 0.038 * S;
  const trayInnerY = 0.014 * S;
  const baseY = hasCraftTray ? trayInnerY : 0;
  const yarnCenterY = hasCraftTray ? (trayInnerY + 0.102 * S) : (0.109 * S);
  const needleLen = needleLength * S;
  const rNeedle = 0.0095 * S;
  const rKnob = 0.023 * S;
  const needleTiltZ = 1.18;
  const needleCenterY = yarnCenterY + 0.032 * S;

  const L = strictLayout({
    S,
    rYarn,
    rStrand,
    rTray,
    trayH,
    trayInnerY,
    baseY,
    yarnCenterY,
    needleLen,
    rNeedle,
    rKnob,
    needleTiltZ,
    needleCenterY,
    hasKnittedSwatch,
    hasCraftTray
  });

  const matShaft = makeMat('mat_needle_shaft', 'primary_surface', {
    color: pal.shaft,
    roughness: pal.shaftRough,
    metalness: pal.shaftMetal,
    hdrMetalness: colorway === 'nordic_steel' ? 0.88 : 0.12
  });
  const matKnob = makeMat('mat_needle_knob', 'wood_natural', {
    color: pal.knob,
    roughness: 0.56,
    metalness: 0.04
  });
  const matTray = makeMat('mat_craft_tray', 'wood_natural', {
    color: pal.tray,
    roughness: Math.max(0.70, roleProfile.roughnessLadder.fabricOrWood || 0.74),
    metalness: 0.02
  });
  const matYarn = makeMat('mat_wool_yarn', 'cloth_accent', {
    color: pal.yarn,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.75
  });
  const matSwatch = makeMat('mat_knitted_swatch', 'cloth_accent', {
    color: pal.swatch,
    roughness: 0.86,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.85
  });
  const matHardware = makeMat('mat_craft_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matTag = makeMat('mat_yarn_tag', 'secondary_trim', {
    color: pal.tag,
    roughness: 0.82,
    metalness: 0.0
  });
  const matGem = makeMat('mat_stitch_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.18,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_bamboo;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_needle_shaft) {
      matByName.mat_needle_shaft.color.set(p.shaft);
      setBasePbr(matByName.mat_needle_shaft, {
        roughness: p.shaftRough,
        metalness: p.shaftMetal,
        hdrMetalness: applied.colorway === 'nordic_steel' ? 0.88 : 0.12
      });
    }
    if (matByName.mat_needle_knob) matByName.mat_needle_knob.color.set(p.knob);
    if (matByName.mat_craft_tray) matByName.mat_craft_tray.color.set(p.tray);
    if (matByName.mat_wool_yarn) matByName.mat_wool_yarn.color.set(p.yarn);
    if (matByName.mat_knitted_swatch) matByName.mat_knitted_swatch.color.set(p.swatch);
    if (matByName.mat_craft_hardware) matByName.mat_craft_hardware.color.set(p.hardware);
    if (matByName.mat_yarn_tag) matByName.mat_yarn_tag.color.set(p.tag);
    if (matByName.mat_stitch_gem) {
      matByName.mat_stitch_gem.color.set(gHex);
      setDayEmissive(matByName.mat_stitch_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_stitch_gem, gHex, 1.35);
    }
  });

  // 1. Optional Turned-Wood Craft Tray & Accessories
  if (L.hasCraftTray) {
    const trayProfile = [
      [0, 0],
      [L.rTray * 0.82, 0],
      [L.rTray * 0.94, L.trayH * 0.25],
      [L.rTray, L.trayH * 0.72],
      [L.rTray * 0.985, L.trayH],
      [L.rTray * 0.90, L.trayH * 1.02],
      [L.rTray * 0.85, L.trayH * 0.62],
      [L.rTray * 0.76, L.trayInnerY],
      [0, L.trayInnerY]
    ];
    const trayGeo = makeLatheProfile(trayProfile, lodSeg(24, 14));
    const trayMesh = markNamedPart(makeMesh('craft_tray_base', trayGeo, matTray));
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
      const stud = makeMesh(`craft_tray_rim_stud_${i + 1}`, studGeo, matHardware);
      stud.position.set(
        Math.cos(ang) * L.rTray * 0.945,
        L.trayH * 0.98,
        Math.sin(ang) * L.rTray * 0.945
      );
      animGroup.add(stud);
    }
    studGeo.dispose();

    const rBtn = 0.022 * S;
    const btnProfile = [
      [0, 0],
      [rBtn * 0.86, 0],
      [rBtn, 0.004 * S],
      [rBtn, 0.009 * S],
      [rBtn * 0.82, 0.011 * S],
      [rBtn * 0.56, 0.0085 * S],
      [0, 0.0085 * S]
    ];
    const btnGeo = makeLatheProfile(btnProfile, lodSeg(14, 10));
    const btn1 = markNamedPart(makeMesh('spare_button_1', btnGeo, matKnob));
    btn1.position.set(-0.142 * S, L.trayInnerY - 0.001 * S, 0.088 * S);
    btn1.rotation.y = 0.4;
    animGroup.add(btn1);

    const btn2 = makeMesh('spare_button_2', btnGeo, matHardware);
    btn2.position.set(-0.112 * S, L.trayInnerY - 0.001 * S, 0.132 * S);
    btn2.rotation.set(0.08, -0.35, -0.05);
    animGroup.add(btn2);
    btnGeo.dispose();
  }

  // 2. Plump Multi-Strand Wool Yarn Ball
  const yarnCoreGeo = makeSmoothBlob(L.rYarn * 0.90, {
    wSeg: lodSeg(14, 10),
    hSeg: lodSeg(10, 8),
    amp: 0.045,
    freq: 3.4,
    scaleX: 1.02,
    scaleY: 0.86,
    scaleZ: 1.0,
    seed: 19
  });
  const yarnCore = markNamedPart(makeMesh('yarn_ball_core', yarnCoreGeo, matYarn));
  yarnCore.position.set(0, L.yarnCenterY, 0);
  animGroup.add(yarnCore);
  yarnCoreGeo.dispose();

  const wrapConfigs = [
    [0.00, 0.12, 0.05, 0.94],
    [0.52, 0.68, -0.18, 0.95],
    [1.08, -0.45, 0.34, 0.93],
    [1.62, 0.25, -0.48, 0.95],
    [2.18, -0.78, 0.22, 0.92],
    [2.68, 0.85, 0.42, 0.94],
    [0.28, 1.32, -0.25, 0.91],
    [1.35, 1.18, 0.56, 0.93]
  ];
  const rLoop = L.rYarn * 0.91;
  const wrapPts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    wrapPts.push([Math.cos(a) * rLoop, Math.sin(a) * rLoop * 0.86, 0]);
  }
  const wrapBaseGeo = makeTaperedTube(wrapPts, L.rStrand, lodSeg(22, 14), lodSeg(8, 6), {
    closed: true,
    profile: 'round'
  });

  for (let i = 0; i < wrapConfigs.length; i++) {
    const [rx, ry, rz, radScale] = wrapConfigs[i];
    const wrapMesh = makeMesh(`yarn_wrap_${i + 1}`, wrapBaseGeo, matYarn);
    wrapMesh.position.set(0, L.yarnCenterY, 0);
    wrapMesh.rotation.set(rx, ry, rz);
    wrapMesh.scale.set(radScale, radScale, radScale);
    animGroup.add(wrapMesh);
  }
  wrapBaseGeo.dispose();

  // 3. Crossed Knitting Needles (Left & Right)
  const yButt = -L.needleLen * 0.36;
  const yTip = L.needleLen * 0.64;
  const shaftProfile = [
    [0, yButt + 0.030 * S],
    [L.rNeedle * 0.96, yButt + 0.032 * S],
    [L.rNeedle * 1.06, yButt + 0.11 * S],
    [L.rNeedle, yTip - 0.095 * S],
    [L.rNeedle * 0.72, yTip - 0.042 * S],
    [L.rNeedle * 0.28, yTip - 0.012 * S],
    [0, yTip]
  ];
  const shaftGeo = makeLatheProfile(shaftProfile, lodSeg(14, 10));

  const ferruleProfile = [
    [0, yButt + 0.008 * S],
    [L.rNeedle * 1.38, yButt + 0.010 * S],
    [L.rNeedle * 1.48, yButt + 0.022 * S],
    [L.rNeedle * 1.42, yButt + 0.034 * S],
    [L.rNeedle * 1.15, yButt + 0.042 * S],
    [0, yButt + 0.042 * S]
  ];
  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile(ferruleProfile, lodSeg(12, 8)));

  const knobProfile = [
    [0, yButt - 0.026 * S],
    [L.rKnob * 0.52, yButt - 0.024 * S],
    [L.rKnob * 0.94, yButt - 0.014 * S],
    [L.rKnob, yButt - 0.002 * S],
    [L.rKnob * 0.88, yButt + 0.010 * S],
    [L.rNeedle * 1.24, yButt + 0.016 * S],
    [0, yButt + 0.016 * S]
  ];
  const knobGeo = makeLatheProfile(knobProfile, lodSeg(14, 10));
  const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));

  const needleDefs = [
    {
      tag: 'l',
      pos: [-0.012 * S, L.needleCenterY, 0.024 * S],
      rot: [0.16, 0.14, -L.needleTiltZ]
    },
    {
      tag: 'r',
      pos: [0.012 * S, L.needleCenterY + 0.006 * S, -0.024 * S],
      rot: [-0.14, -0.16, L.needleTiltZ]
    }
  ];

  const needleGroups = {};
  for (const nd of needleDefs) {
    const nGrp = makeGroup(`needle_${nd.tag}_group`);
    nGrp.position.set(nd.pos[0], nd.pos[1], nd.pos[2]);
    nGrp.rotation.set(nd.rot[0], nd.rot[1], nd.rot[2]);
    animGroup.add(nGrp);
    needleGroups[nd.tag] = nGrp;

    const shaft = markNamedPart(makeMesh(`needle_shaft_${nd.tag}`, shaftGeo, matShaft));
    nGrp.add(shaft);

    const ferrule = markNamedPart(makeMesh(`needle_ferrule_${nd.tag}`, ferruleGeo, matHardware));
    nGrp.add(ferrule);

    const knob = markNamedPart(makeMesh(`needle_knob_${nd.tag}`, knobGeo, matKnob));
    nGrp.add(knob);

    const finial = makeMesh(`needle_finial_${nd.tag}`, finialGeo, matGem, false);
    finial.position.set(0, yButt - 0.028 * S, 0);
    nGrp.add(finial);
  }
  shaftGeo.dispose();
  ferruleGeo.dispose();
  knobGeo.dispose();
  finialGeo.dispose();

  // Enchanted Stitch-Counter Charm hanging on front-left needle ferrule
  const charmLoopGeo = new THREE.TorusGeometry(0.014 * S, 0.0032 * S, 6, 12);
  const charmLoop = makeMesh('charm_loop', charmLoopGeo, matHardware);
  charmLoop.position.set(0.016 * S, yButt + 0.024 * S, 0.006 * S);
  charmLoop.rotation.y = Math.PI * 0.35;
  needleGroups.l.add(charmLoop);
  charmLoopGeo.dispose();

  const charmGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
  const charmGem = markNamedPart(makeMesh('charm_gem', charmGemGeo, matGem, false));
  charmGem.position.set(0.028 * S, yButt + 0.022 * S, 0.012 * S);
  charmGem.scale.set(0.85, 1.2, 0.85);
  needleGroups.l.add(charmGem);
  charmGemGeo.dispose();

  // 4. Optional Draped Ribbed Knitted Swatch, Cast-On Stitch Loops & Stitch Markers
  if (L.hasKnittedSwatch) {
    const loopStartY = L.needleLen * 0.16;
    const loopEndY = L.needleLen * 0.42;
    const loopCount = 6;
    const loopGeo = new THREE.TorusGeometry(L.rNeedle * 1.48, 0.0062 * S, 6, 12);
    for (let i = 0; i < loopCount; i++) {
      const t = loopCount > 1 ? i / (loopCount - 1) : 0.5;
      const ly = loopStartY + (loopEndY - loopStartY) * t;
      const loopMesh = makeMesh(`stitch_loop_${i + 1}`, loopGeo, matSwatch);
      loopMesh.position.set(0, ly, 0);
      loopMesh.rotation.x = Math.PI * 0.5 + (rand() - 0.5) * 0.12;
      needleGroups.l.add(loopMesh);
    }
    loopGeo.dispose();

    const markerGeo = new THREE.TorusGeometry(L.rNeedle * 1.72, 0.0032 * S, 6, 12);
    const markerFracs = [0.22, 0.32, 0.46];
    for (let i = 0; i < markerFracs.length; i++) {
      const mk = makeMesh(`stitch_marker_${i + 1}`, markerGeo, matHardware);
      mk.position.set(0, L.needleLen * markerFracs[i], 0);
      mk.rotation.set(Math.PI * 0.46, 0.2 * i, 0.15);
      needleGroups.l.add(mk);
    }
    markerGeo.dispose();

    needleGroups.l.updateMatrixWorld(true);
    const pMidLocal = new THREE.Vector3(0, (loopStartY + loopEndY) * 0.5, 0);
    const pMidWorld = pMidLocal.clone().applyMatrix4(needleGroups.l.matrixWorld);
    const swatchW = (loopEndY - loopStartY) * 1.06;
    const maxSwatchH = Math.max(0.075 * S, pMidWorld.y - L.baseY - 0.022 * S);
    const swatchH = Math.min(0.135 * S, maxSwatchH);

    const swatchGeo = makeSubdividedSheet(swatchW, swatchH, 0.011 * S, {
      segX: lodSeg(12, 8),
      segY: lodSeg(8, 6),
      topWidthRatio: 0.96,
      bottomWidthRatio: 1.08,
      curveZ: 0.022 * S,
      slopeZ: 0.018 * S,
      pleatAmp: 0.0045 * S,
      pleatCount: 6,
      centered: false
    });
    const swatchMesh = markNamedPart(makeMesh('knitted_swatch', swatchGeo, matSwatch));
    swatchMesh.position.set(pMidWorld.x, pMidWorld.y + 0.004 * S, pMidWorld.z + 0.006 * S);
    swatchMesh.rotation.set(0.08, 0.14, 0.24);
    animGroup.add(swatchMesh);
    swatchGeo.dispose();
  }

  // 5. Curling Yarn Tail Strand & Vintage Wool Label Tag with Canvas Decal
  const tailPts = [
    [0.055 * S, L.yarnCenterY - 0.028 * S, 0.078 * S],
    [0.088 * S, L.baseY + 0.026 * S, 0.105 * S],
    [0.105 * S, L.baseY + 0.010 * S, 0.132 * S],
    [0.145 * S, L.baseY + 0.009 * S, 0.118 * S],
    [0.168 * S, L.baseY + 0.008 * S, 0.148 * S]
  ];
  const tailGeo = makeTaperedTube(tailPts, [0.0085 * S, 0.0078 * S, 0.0072 * S, 0.0068 * S, 0.0055 * S], lodSeg(18, 12), lodSeg(7, 6), {
    profile: 'round'
  });
  const tailMesh = markNamedPart(makeMesh('yarn_tail_strand', tailGeo, matYarn));
  animGroup.add(tailMesh);
  tailGeo.dispose();

  const tagGroup = makeGroup('yarn_label_group');
  tagGroup.position.set(0.118 * S, L.baseY + 0.0065 * S, 0.142 * S);
  tagGroup.rotation.set(0, -0.44, 0);
  animGroup.add(tagGroup);

  const tagGeo = makeRoundedBox(0.086 * S, 0.011 * S, 0.052 * S, 0.0028 * S, 1, 2.5);
  const tagMesh = markNamedPart(makeMesh('yarn_label_tag', tagGeo, matTag));
  tagGroup.add(tagMesh);
  tagGeo.dispose();

  const grommetGeo = new THREE.TorusGeometry(0.0062 * S, 0.0018 * S, 6, 10);
  const grommet = makeMesh('yarn_tag_grommet', grommetGeo, matHardware);
  grommet.rotation.x = Math.PI * 0.5;
  grommet.position.set(-0.032 * S, 0.0052 * S, 0);
  tagGroup.add(grommet);
  grommetGeo.dispose();

  const matTagDecal = makeCanvasDecal('mat_yarn_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7EEDB';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#7B4E2D';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#B83B4B';
    ctx2d.beginPath();
    ctx2d.arc(54, h * 0.5, 18, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#F7EEDB';
    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath();
    ctx2d.moveTo(40, h * 0.5 - 8);
    ctx2d.lineTo(68, h * 0.5 + 8);
    ctx2d.moveTo(42, h * 0.5 + 9);
    ctx2d.lineTo(66, h * 0.5 - 9);
    ctx2d.stroke();
    ctx2d.fillStyle = '#3E2A1C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('100% WOOL', 86, h * 0.36, w - 102);
    ctx2d.fillStyle = '#6E4B30';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('5.0 MM', 86, h * 0.68, w - 102);
  }, { width: 256, height: 128, roughness: 0.78, metalness: 0.0 });

  mountSurfaceDecal('yarn_tag_decal', tagMesh, matTagDecal, [0.074 * S, 0.042 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: tagGroup
  });

  // 6. Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, L.yarnCenterY + L.rYarn * 0.90, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-0.14 * S, L.baseY + 0.008 * S, 0.10 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addAutoCollider(animGroup, {
    name: 'col_knitting_set',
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