// Asset: pin_cushion_tomato | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Tufted vinyl-chibi tomato pincushion on a brass-rimmed tailor's saucer with
// pearl-head sewing pins, threaded needle, brass thimble, and optional emery strawberry.

export const meta = {
  id: 'pin_cushion_tomato',
  name: 'Pin Cushion Tomato',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_table', 'crafting_prop', 'customizable_colorway'],
  sceneTags: ['sewing', 'tailor', 'crafting', 'pincushion', 'tomato', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the tomato pincushion for tiny craft charms or extra needles',
    slot_1: 'Front-left cushion shoulder slot for a sewing tool or craft pickup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_crimson',
      options: ['classic_crimson', 'vintage_sage', 'royal_velvet']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cushionPlumpness: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.25,
      step: 0.05
    },
    pinCount: {
      type: 'number',
      group: 'structure',
      default: 8,
      min: 4,
      max: 12,
      step: 2
    },
    hasEmeryStrawberry: {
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
      label: 'Classic Tailor Tomato',
      values: {
        colorway: 'classic_crimson',
        accentColor: '',
        cushionPlumpness: 1.0,
        pinCount: 8,
        hasEmeryStrawberry: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Travel Pocket Cushion',
      values: {
        colorway: 'vintage_sage',
        accentColor: '',
        cushionPlumpness: 0.85,
        pinCount: 4,
        hasEmeryStrawberry: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Master Seamstress Plump',
      values: {
        colorway: 'royal_velvet',
        accentColor: '',
        cushionPlumpness: 1.25,
        pinCount: 12,
        hasEmeryStrawberry: true,
        nightMode: false,
        scale: 1.30
      }
    },
    night_or_state: {
      label: 'Enchanted Atelier Glow',
      values: {
        colorway: 'royal_velvet',
        accentColor: '#FF9E2C',
        cushionPlumpness: 1.05,
        pinCount: 10,
        hasEmeryStrawberry: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Solo Heirloom Cushion',
      values: {
        colorway: 'classic_crimson',
        accentColor: '#00E5FF',
        cushionPlumpness: 1.15,
        pinCount: 6,
        hasEmeryStrawberry: false,
        nightMode: false,
        scale: 0.95
      }
    }
  },
  relatedAssets: [
    'vintage_tailor_shears',
    'wooden_thread_spools_rack',
    'brass_measuring_tape_roll',
    'sewing_button_tin_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, makeRoundedBox, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_crimson', 'vintage_sage', 'royal_velvet'], 'classic_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cushionPlumpness = clamp(options.cushionPlumpness, 0.80, 1.25, 1.0);
  const pinCount = clampInt(options.pinCount, 4, 12, 8);
  const hasEmeryStrawberry = options.hasEmeryStrawberry !== undefined ? Boolean(options.hasEmeryStrawberry) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    cushionPlumpness,
    pinCount,
    hasEmeryStrawberry,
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
    classic_crimson: {
      fabric: '#C93B4B',
      strawberry: '#D64550',
      calyx: '#3B8C5A',
      wood: '#8E5B34',
      brass: '#D4A24C',
      steel: '#C4D0DC',
      cord: '#5A3A22',
      pearl: '#FFF6E5',
      accent: '#FF9E2C',
      thread: '#E2C285'
    },
    vintage_sage: {
      fabric: '#5F8F6B',
      strawberry: '#C95B5B',
      calyx: '#2E6F40',
      wood: '#9C6B3F',
      brass: '#C99A4E',
      steel: '#B8C4D0',
      cord: '#4E3B2B',
      pearl: '#F7EFE2',
      accent: '#FF8A80',
      thread: '#D4A24C'
    },
    royal_velvet: {
      fabric: '#6D356B',
      strawberry: '#B83A5E',
      calyx: '#356E52',
      wood: '#5E3B24',
      brass: '#E2B44F',
      steel: '#CBD6E2',
      cord: '#3A263C',
      pearl: '#F2ECF8',
      accent: '#00E5FF',
      thread: '#F2C14E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_crimson;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const rSaucer = 0.235 * S;
  const saucerH = 0.032 * S;
  const rTomato = 0.205 * S;
  const tomatoH = 0.235 * cushionPlumpness * S;
  const tomatoBaseY = saucerH - 0.008 * S;
  const tomatoCenterY = tomatoBaseY + tomatoH * 0.48;
  const tomatoTopY = tomatoBaseY + tomatoH * 0.92;
  const rButton = 0.026 * S;
  const rThimble = 0.034 * S;
  const thimbleH = 0.056 * S;
  const rStraw = 0.056 * S;
  const strawLen = 0.118 * S;
  const strawTilt = 0.34;
  const strawX = rSaucer + rStraw + 0.038 * S;
  const strawZ = 0.075 * S;
  const strawBaseY = rStraw * Math.sin(strawTilt) + 0.004 * S;

  const L = strictLayout({
    S,
    rSaucer,
    saucerH,
    rTomato,
    tomatoH,
    tomatoBaseY,
    tomatoCenterY,
    tomatoTopY,
    rButton,
    rThimble,
    thimbleH,
    rStraw,
    strawLen,
    strawTilt,
    strawX,
    strawZ,
    strawBaseY
  });

  const matFabric = makeMat('mat_cushion_fabric', 'cloth_accent', {
    color: pal.fabric,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.55,
    weathering: roleProfile.weatheringPreset
  });
  const matStrawberry = makeMat('mat_emery_strawberry', 'cloth_accent', {
    color: pal.strawberry,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.5
  });
  const matCalyx = makeMat('mat_calyx_felt', 'cloth_accent', {
    color: pal.calyx,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth',
    normalScale: 0.45
  });
  const matWood = makeMat('mat_saucer_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03,
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.28,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matSteel = makeMat('mat_needle_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matCord = makeMat('mat_tuft_cord', 'secondary_trim', {
    color: pal.cord,
    roughness: 0.80,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth'
  });
  const matThread = makeMat('mat_sewing_thread', 'secondary_trim', {
    color: pal.thread,
    roughness: 0.76,
    metalness: 0.03
  });
  const matPearl = makeMat('mat_pearl_classic', 'secondary_trim', {
    color: pal.pearl,
    roughness: 0.14,
    metalness: 0.12
  });
  const matAccentPearl = makeMat('mat_pearl_accent', 'emissive_core', {
    color: accentHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: accentHex,
    emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: accentHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: accentHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_crimson;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_cushion_fabric) matByName.mat_cushion_fabric.color.set(p.fabric);
    if (matByName.mat_emery_strawberry) matByName.mat_emery_strawberry.color.set(p.strawberry);
    if (matByName.mat_calyx_felt) matByName.mat_calyx_felt.color.set(p.calyx);
    if (matByName.mat_saucer_wood) matByName.mat_saucer_wood.color.set(p.wood);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_needle_steel) matByName.mat_needle_steel.color.set(p.steel);
    if (matByName.mat_tuft_cord) matByName.mat_tuft_cord.color.set(p.cord);
    if (matByName.mat_sewing_thread) matByName.mat_sewing_thread.color.set(p.thread);
    if (matByName.mat_pearl_classic) matByName.mat_pearl_classic.color.set(p.pearl);
    if (matByName.mat_pearl_accent) {
      matByName.mat_pearl_accent.color.set(aHex);
      setDayEmissive(matByName.mat_pearl_accent, aHex, 0.14);
      setNightEmissive(matByName.mat_pearl_accent, aHex, 1.35);
    }
  });

  // 1. Turned wooden tailor's saucer base + brass rim + front nameplate
  const saucerGeo = makeLatheProfile([
    [0, 0],
    [L.rSaucer * 0.86, 0],
    [L.rSaucer * 0.95, L.saucerH * 0.25],
    [L.rSaucer, L.saucerH * 0.72],
    [L.rSaucer * 0.96, L.saucerH],
    [L.rSaucer * 0.84, L.saucerH * 0.82],
    [0, L.saucerH * 0.74]
  ], lodSeg(28, 16), null, 38);
  const saucerMesh = markNamedPart(makeMesh('tailor_saucer_base', saucerGeo, matWood));
  animGroup.add(saucerMesh);
  saucerGeo.dispose();

  const rimGeo = new THREE.TorusGeometry(L.rSaucer * 0.985, 0.009 * S, 8, lodSeg(28, 16));
  const rimMesh = makeMesh('saucer_brass_rim', rimGeo, matBrass);
  rimMesh.rotation.x = Math.PI / 2;
  rimMesh.position.set(0, L.saucerH * 0.86, 0);
  animGroup.add(rimMesh);
  rimGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.026 * S, 0.016 * S, 0.004 * S, 2, 2.5));
  const plaqueMesh = markNamedPart(makeMesh('saucer_front_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.saucerH * 0.56, L.rSaucer - 0.002 * S);
  plaqueMesh.rotation.x = -0.18;
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_tailor_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3A2616';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B44F';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.32, metalness: 0.25 });
  mountSurfaceDecal('saucer_plaque_label', plaqueMesh, matPlaqueDecal, [0.072 * S, 0.018 * S], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // 2. Primary Tomato Cushion: plump core + 6 tufted lobes + 6 cinched cords
  const coreGeo = makeLatheProfile([
    [0, L.tomatoBaseY],
    [L.rTomato * 0.62, L.tomatoBaseY + L.tomatoH * 0.02],
    [L.rTomato * 0.88, L.tomatoBaseY + L.tomatoH * 0.22],
    [L.rTomato * 0.94, L.tomatoBaseY + L.tomatoH * 0.52],
    [L.rTomato * 0.78, L.tomatoBaseY + L.tomatoH * 0.84],
    [L.rTomato * 0.36, L.tomatoTopY + 0.008 * S],
    [0, L.tomatoTopY - 0.014 * S]
  ], lodSeg(24, 14), null, 45);
  const coreMesh = markNamedPart(makeMesh('tomato_cushion_core', coreGeo, matFabric));
  animGroup.add(coreMesh);
  coreGeo.dispose();

  const lobeCount = 6;
  const lobeGeo = makeSmoothBlob(L.rTomato * 0.56, {
    wSeg: lodSeg(14, 10),
    hSeg: lodSeg(12, 8),
    amp: 0.03,
    freq: 2.2,
    scaleX: 1.02,
    scaleY: (L.tomatoH / (L.rTomato * 1.12)) * 0.96,
    scaleZ: 1.06,
    seed: 19
  });
  for (let i = 0; i < lobeCount; i++) {
    const ang = (i / lobeCount) * Math.PI * 2;
    const lobeOffset = L.rTomato * 0.44;
    const lobe = makeMesh(`tomato_lobe_${i + 1}`, lobeGeo, matFabric);
    lobe.position.set(
      Math.cos(ang) * lobeOffset,
      L.tomatoCenterY + (rand() - 0.5) * 0.004 * S,
      Math.sin(ang) * lobeOffset
    );
    lobe.rotation.y = -ang;
    animGroup.add(lobe);
  }
  lobeGeo.dispose();

  for (let i = 0; i < lobeCount; i++) {
    const valleyAng = ((i + 0.5) / lobeCount) * Math.PI * 2;
    const ca = Math.cos(valleyAng);
    const sa = Math.sin(valleyAng);
    const cordPts = [
      [ca * L.rTomato * 0.68, L.tomatoBaseY + 0.012 * S, sa * L.rTomato * 0.68],
      [ca * L.rTomato * 0.92, L.tomatoBaseY + L.tomatoH * 0.28, sa * L.rTomato * 0.92],
      [ca * L.rTomato * 0.93, L.tomatoBaseY + L.tomatoH * 0.62, sa * L.rTomato * 0.93],
      [ca * L.rTomato * 0.64, L.tomatoTopY + 0.008 * S, sa * L.rTomato * 0.64],
      [ca * L.rButton * 0.45, L.tomatoTopY - 0.006 * S, sa * L.rButton * 0.45]
    ];
    const cordGeo = makeTaperedTube(cordPts, 0.0045 * S, lodSeg(14, 10), 6);
    const cordMesh = makeMesh(`tomato_tuft_cord_${i + 1}`, cordGeo, matCord);
    animGroup.add(cordMesh);
    cordGeo.dispose();
  }

  // 3. Green felt calyx leaves + central brass/velvet tuft button + stem nub
  const leafGeo = makeBeveledExtrude([
    [0, 0],
    [0.028 * S, 0.022 * S],
    [0.024 * S, 0.068 * S],
    [0, 0.118 * S],
    [-0.024 * S, 0.068 * S],
    [-0.028 * S, 0.022 * S]
  ], 0.011 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 2 });

  for (let i = 0; i < 5; i++) {
    const ang = (i / 5) * Math.PI * 2 + 0.25;
    const leaf = makeMesh(`calyx_leaf_${i + 1}`, leafGeo, matCalyx);
    leaf.position.set(0, L.tomatoTopY + 0.004 * S, 0);
    leaf.rotation.order = 'YXZ';
    leaf.rotation.y = ang + (rand() - 0.5) * 0.08;
    leaf.rotation.x = 0.28 + (rand() - 0.5) * 0.06;
    animGroup.add(leaf);
  }
  leafGeo.dispose();

  const buttonGeo = makeLatheProfile([
    [0, 0],
    [L.rButton * 0.85, 0],
    [L.rButton, 0.006 * S],
    [L.rButton * 0.92, 0.014 * S],
    [L.rButton * 0.45, 0.017 * S],
    [0, 0.015 * S]
  ], lodSeg(16, 10), null, 35);
  const buttonMesh = markNamedPart(makeMesh('crown_tuft_button', buttonGeo, matBrass));
  buttonMesh.position.set(0, L.tomatoTopY - 0.002 * S, 0);
  animGroup.add(buttonMesh);
  buttonGeo.dispose();

  const stemPts = [
    [0, L.tomatoTopY + 0.006 * S, 0],
    [0.005 * S, L.tomatoTopY + 0.028 * S, -0.004 * S],
    [0.014 * S, L.tomatoTopY + 0.044 * S, -0.012 * S]
  ];
  const stemGeo = makeTaperedTube(stemPts, [0.009 * S, 0.007 * S, 0.0045 * S], 8, 7, { capEnds: true });
  const stemMesh = markNamedPart(makeMesh('tomato_felt_stem', stemGeo, matCalyx));
  animGroup.add(stemMesh);
  stemGeo.dispose();

  // 4. Pearl-head sewing pins stuck around the cushion (360-degree visual polish)
  const pinShaftGeo = new THREE.CylinderGeometry(0.0024 * S, 0.0014 * S, 0.115 * S, 6);
  const pinCollarGeo = new THREE.CylinderGeometry(0.0052 * S, 0.0038 * S, 0.006 * S, 8);
  const pinHeadGeo = new THREE.SphereGeometry(0.0145 * S, lodSeg(12, 8), lodSeg(10, 6));

  const pinSlots = [
    { az: 0.35, el: 0.62, accent: true },
    { az: 1.28, el: 0.48, accent: false },
    { az: 2.15, el: 0.72, accent: true },
    { az: 3.12, el: 0.54, accent: false },
    { az: 4.10, el: 0.66, accent: true },
    { az: 5.18, el: 0.45, accent: false },
    { az: 0.82, el: 0.96, accent: false },
    { az: 2.68, el: 0.92, accent: false },
    { az: 4.65, el: 0.88, accent: false },
    { az: 1.72, el: 0.34, accent: false },
    { az: 3.65, el: 0.38, accent: false },
    { az: 5.75, el: 0.78, accent: false }
  ];

  const upVec = new THREE.Vector3(0, 1, 0);
  const dirVec = new THREE.Vector3();
  const pinQuat = new THREE.Quaternion();

  for (let i = 0; i < pinCount; i++) {
    const slot = pinSlots[i % pinSlots.length];
    const az = slot.az + (rand() - 0.5) * 0.08;
    const el = slot.el + (rand() - 0.5) * 0.06;
    const nx = Math.cos(el) * Math.cos(az);
    const ny = Math.sin(el);
    const nz = Math.cos(el) * Math.sin(az);
    dirVec.set(nx, ny, nz).normalize();
    pinQuat.setFromUnitVectors(upVec, dirVec);

    const surfX = nx * L.rTomato * 0.88;
    const surfY = L.tomatoCenterY + ny * L.tomatoH * 0.46;
    const surfZ = nz * L.rTomato * 0.88;

    const pinGroup = new THREE.Group();
    pinGroup.position.set(surfX, surfY, surfZ);
    pinGroup.quaternion.copy(pinQuat);

    const shaft = makeMesh(`sewing_pin_shaft_${i + 1}`, pinShaftGeo, matSteel);
    shaft.position.set(0, 0.022 * S, 0);
    pinGroup.add(shaft);

    const collar = makeMesh(`sewing_pin_collar_${i + 1}`, pinCollarGeo, matBrass);
    collar.position.set(0, 0.074 * S, 0);
    pinGroup.add(collar);

    const headMat = slot.accent ? matAccentPearl : matPearl;
    const head = makeMesh(`sewing_pin_head_${i + 1}`, pinHeadGeo, headMat, !slot.accent);
    head.position.set(0, 0.086 * S, 0);
    pinGroup.add(head);

    animGroup.add(pinGroup);
  }
  pinShaftGeo.dispose();
  pinCollarGeo.dispose();
  pinHeadGeo.dispose();

  // 5. Hero threaded needle + trailing draped thread on front-left shoulder
  const needlePts = [
    [-0.085 * S, L.tomatoCenterY + 0.025 * S, 0.115 * S],
    [-0.125 * S, L.tomatoCenterY + 0.075 * S, 0.148 * S],
    [-0.165 * S, L.tomatoCenterY + 0.128 * S, 0.172 * S]
  ];
  const needleGeo = makeTaperedTube(needlePts, [0.0018 * S, 0.0028 * S, 0.0034 * S], 10, 6, { capEnds: true });
  const needleMesh = markNamedPart(makeMesh('threaded_hero_needle', needleGeo, matSteel));
  animGroup.add(needleMesh);
  needleGeo.dispose();

  const drapeThreadPts = [
    [-0.162 * S, L.tomatoCenterY + 0.124 * S, 0.170 * S],
    [-0.195 * S, L.tomatoCenterY + 0.105 * S, 0.185 * S],
    [-0.215 * S, L.tomatoCenterY + 0.045 * S, 0.140 * S],
    [-0.205 * S, L.saucerH + 0.008 * S, 0.095 * S],
    [-0.175 * S, L.saucerH + 0.006 * S, 0.145 * S]
  ];
  const drapeThreadGeo = makeTaperedTube(drapeThreadPts, 0.0032 * S, 16, 6, { capEnds: true });
  const drapeThreadMesh = makeMesh('needle_draped_thread', drapeThreadGeo, matThread);
  animGroup.add(drapeThreadMesh);
  drapeThreadGeo.dispose();

  // 6. Rear-left brass sewing thimble tucked on the saucer rim (back_34 detail)
  const thimbleGeo = makeLatheProfile([
    [0, 0],
    [L.rThimble, 0],
    [L.rThimble * 1.06, 0.006 * S],
    [L.rThimble * 0.94, 0.010 * S],
    [L.rThimble * 0.80, L.thimbleH * 0.82],
    [L.rThimble * 0.60, L.thimbleH * 0.96],
    [0, L.thimbleH]
  ], lodSeg(18, 12), null, 35);
  const thimbleMesh = markNamedPart(makeMesh('brass_sewing_thimble', thimbleGeo, matBrass));
  thimbleMesh.position.set(-L.rSaucer * 0.78, L.saucerH * 0.72, -L.rSaucer * 0.42);
  thimbleMesh.rotation.set(0.12, 0.35, 0.18);
  animGroup.add(thimbleMesh);
  thimbleGeo.dispose();

  // 7. Optional classic attached emery strawberry + braided tether cord
  let strawGroup = null;
  if (hasEmeryStrawberry) {
    strawGroup = new THREE.Group();
    strawGroup.name = 'emery_strawberry_assembly';
    strawGroup.position.set(L.strawX, L.strawBaseY, L.strawZ);
    strawGroup.rotation.set(0.18, -0.45, -L.strawTilt);
    animGroup.add(strawGroup);

    const strawGeo = makeLatheProfile([
      [0, 0],
      [L.rStraw * 0.34, L.strawLen * 0.10],
      [L.rStraw * 0.76, L.strawLen * 0.38],
      [L.rStraw, L.strawLen * 0.68],
      [L.rStraw * 0.82, L.strawLen * 0.90],
      [L.rStraw * 0.36, L.strawLen * 0.98],
      [0, L.strawLen]
    ], lodSeg(18, 12), null, 40);
    const strawBody = markNamedPart(makeMesh('emery_strawberry_body', strawGeo, matStrawberry));
    strawGroup.add(strawBody);
    strawGeo.dispose();

    const miniLeafGeo = makeBeveledExtrude([
      [0, 0],
      [0.014 * S, 0.012 * S],
      [0, 0.042 * S],
      [-0.014 * S, 0.012 * S]
    ], 0.006 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1 });
    for (let i = 0; i < 4; i++) {
      const ang = (i / 4) * Math.PI * 2 + 0.4;
      const mLeaf = makeMesh(`strawberry_cap_leaf_${i + 1}`, miniLeafGeo, matCalyx);
      mLeaf.position.set(0, L.strawLen - 0.004 * S, 0);
      mLeaf.rotation.order = 'YXZ';
      mLeaf.rotation.y = ang;
      mLeaf.rotation.x = 0.42;
      strawGroup.add(mLeaf);
    }
    miniLeafGeo.dispose();

    const seedGeo = new THREE.SphereGeometry(0.0042 * S, 6, 5);
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2 + 0.3;
      const ySeed = L.strawLen * (i % 2 === 0 ? 0.50 : 0.72);
      const rSeed = L.rStraw * (i % 2 === 0 ? 0.88 : 0.94);
      const seed = makeMesh(`strawberry_seed_${i + 1}`, seedGeo, matThread, false);
      seed.position.set(Math.cos(ang) * rSeed, ySeed, Math.sin(ang) * rSeed);
      strawGroup.add(seed);
    }
    seedGeo.dispose();

    const strawTipWorld = new THREE.Vector3(0, L.strawLen, 0);
    strawGroup.updateMatrixWorld(true);
    strawGroup.localToWorld(strawTipWorld);

    const tetherPts = [
      [0.015 * S, L.tomatoTopY + 0.006 * S, 0.008 * S],
      [L.rTomato * 0.62, L.tomatoTopY + 0.022 * S, 0.032 * S],
      [L.rTomato * 1.04, L.tomatoCenterY + 0.025 * S, 0.056 * S],
      [L.strawX * 0.84, L.saucerH + 0.048 * S, L.strawZ * 0.88],
      [strawTipWorld.x, strawTipWorld.y, strawTipWorld.z]
    ];
    const tetherGeo = makeTaperedTube(tetherPts, 0.0048 * S, lodSeg(18, 12), 6, { capEnds: true });
    const tetherMesh = markNamedPart(makeMesh('emery_tether_cord', tetherGeo, matCord));
    animGroup.add(tetherMesh);
    tetherGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.tomatoTopY + 0.048 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.rTomato * 0.52, L.tomatoTopY * 0.86, L.rTomato * 0.38], [0, 0, 0], {
    accepts: ['tool', 'pickup']
  });

  addAutoCollider([saucerMesh, coreMesh], {
    name: 'col_cushion_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (strawGroup) {
    addAutoCollider(strawGroup, {
      name: 'col_emery_strawberry',
      type: 'sphere',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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