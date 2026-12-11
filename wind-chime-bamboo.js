// Asset: wind_chime_bamboo | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'wind_chime_bamboo',
  name: 'Bamboo Wind Chime',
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
  affordances: ['placeable_floor', 'pendulum_sway', 'ambient_audio_prop', 'customizable_colorway'],
  sceneTags: ['bamboo', 'wind_chime', 'garden', 'zen', 'outdoor', 'porch', 'artisan', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the bamboo chime resonance cluster for breeze or sparkle VFX',
    top_stack: 'Front stone plinth surface for small incense burners, tea cups, or river stones',
    slot_1: 'Side bamboo arch peg for hanging charms or miniature lanterns'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'natural_bamboo',
      options: ['natural_bamboo', 'smoked_zen', 'jade_veranda']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    tubeCount: {
      type: 'integer',
      group: 'structure',
      default: 6,
      min: 4,
      max: 7,
      step: 1
    },
    hasLanternCharm: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    breezeSway: {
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
      label: 'Natural Bamboo Hero',
      values: {
        colorway: 'natural_bamboo',
        accentColor: '',
        scale: 1.0,
        tubeCount: 6,
        hasLanternCharm: true,
        breezeSway: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Smoked Chime',
      values: {
        colorway: 'smoked_zen',
        accentColor: '',
        scale: 0.75,
        tubeCount: 4,
        hasLanternCharm: false,
        breezeSway: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Jade Veranda Chime',
      values: {
        colorway: 'jade_veranda',
        accentColor: '',
        scale: 1.30,
        tubeCount: 7,
        hasLanternCharm: true,
        breezeSway: 0.4,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Evening Firefly Breeze',
      values: {
        colorway: 'smoked_zen',
        accentColor: '#FF9E2C',
        scale: 1.05,
        tubeCount: 6,
        hasLanternCharm: true,
        breezeSway: 0.5,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Breezy Five-Tube Garden Chime',
      values: {
        colorway: 'jade_veranda',
        accentColor: '#00E5FF',
        scale: 0.95,
        tubeCount: 5,
        hasLanternCharm: false,
        breezeSway: 0.8,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'bamboo_garden_lantern',
    'zen_stone_water_basin',
    'woven_rattan_porch_stool',
    'hanging_paper_furin'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeLatheProfile, makeTaperedTube, makeBeveledExtrude, makeSmoothBlob,
    bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['natural_bamboo', 'smoked_zen', 'jade_veranda'], 'natural_bamboo');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);
  const tubeCount = clampInt(options.tubeCount, 4, 7, 6);
  const hasLanternCharm = options.hasLanternCharm !== undefined ? Boolean(options.hasLanternCharm) : true;
  const breezeSway = clamp(options.breezeSway, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, scale: scaleVal, tubeCount, hasLanternCharm, breezeSway, nightMode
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
    natural_bamboo: {
      bamboo: '#C9A86A',
      bambooDark: '#8F6A3B',
      wood: '#6B4426',
      stone: '#7B828A',
      cord: '#D6C29F',
      leaf: '#4E8F47',
      brass: '#D4A24C',
      paper: '#F7ECD8',
      glow: '#FF9E2C'
    },
    smoked_zen: {
      bamboo: '#8C6239',
      bambooDark: '#593A1E',
      wood: '#462C1A',
      stone: '#5E656E',
      cord: '#B9A382',
      leaf: '#3C7543',
      brass: '#C99742',
      paper: '#F3DFC1',
      glow: '#FF9E2C'
    },
    jade_veranda: {
      bamboo: '#84A867',
      bambooDark: '#587842',
      wood: '#69472C',
      stone: '#878E94',
      cord: '#DFD2B5',
      leaf: '#3E8A52',
      brass: '#DEC06A',
      paper: '#FAF4E4',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.natural_bamboo;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const L = strictLayout({
    S,
    rPlinth: 0.21 * S,
    plinthH: 0.072 * S,
    postZ: -0.115 * S,
    chimeZ: 0.072 * S,
    rPoleBase: 0.025 * S,
    rPoleTip: 0.017 * S,
    standH: 1.32 * S,
    hookY: 1.24 * S,
    chimePivotY: 1.21 * S,
    rCrown: 0.098 * S,
    crownH: 0.074 * S,
    rRing: 0.088 * S,
    rTube: 0.0175 * S,
    baseTubeLen: 0.36 * S,
    rClapper: 0.038 * S,
    sailW: 0.092 * S,
    sailH: 0.195 * S,
    sailD: 0.014 * S,
    lanternX: -0.195 * S,
    lanternY: 1.03 * S,
    lanternZ: -0.078 * S,
    rLantern: 0.044 * S,
    lanternH: 0.115 * S
  });

  const matBamboo = makeMat('mat_chime_bamboo', 'wood_natural', {
    color: pal.bamboo,
    roughness: 0.58,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matBambooDark = makeMat('mat_chime_bamboo_node', 'wood_natural', {
    color: pal.bambooDark,
    roughness: 0.68,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matWood = makeMat('mat_chime_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood'
  });
  const matStone = makeMat('mat_chime_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matCord = makeMat('mat_chime_cord', 'cloth_accent', {
    color: pal.cord,
    roughness: 0.86,
    metalness: 0.01,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matLeaf = makeMat('mat_chime_leaf', 'primary_surface', {
    color: pal.leaf,
    roughness: 0.62,
    metalness: 0.02
  });
  const matBrass = makeMat('mat_chime_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matPaper = makeMat('mat_chime_paper', 'cloth_accent', {
    color: pal.paper,
    roughness: 0.76,
    metalness: 0.01,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 0.42 : 0.0,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.42,
    nightUseAccent: true
  });
  const matGlow = makeMat('mat_chime_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matSailDecal = makeCanvasDecal('mat_chime_sail_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = '#3E2B14';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(30, 30, w - 60, h - 60);

    ctx2d.strokeStyle = '#2F5A34';
    ctx2d.lineWidth = 9;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.42, h * 0.80);
    ctx2d.quadraticCurveTo(w * 0.48, h * 0.50, w * 0.44, h * 0.22);
    ctx2d.stroke();

    ctx2d.fillStyle = '#3B7A43';
    for (const [lx, ly, ang] of [
      [w * 0.55, h * 0.34, -0.55],
      [w * 0.62, h * 0.44, -0.20],
      [w * 0.34, h * 0.52, 0.65],
      [w * 0.58, h * 0.62, -0.45]
    ]) {
      ctx2d.save();
      ctx2d.translate(lx, ly);
      ctx2d.rotate(ang);
      ctx2d.beginPath();
      ctx2d.ellipse(0, 0, 34, 11, 0, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.restore();
    }

    ctx2d.fillStyle = '#B83227';
    ctx2d.fillRect(w * 0.64, h * 0.68, 42, 42);
    ctx2d.strokeStyle = '#F7ECD8';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(w * 0.64 + 6, h * 0.68 + 6, 30, 30);
    ctx2d.fillStyle = '#F7ECD8';
    ctx2d.font = 'bold 20px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ZEN', w * 0.64 + 21, h * 0.68 + 22, 28);
  }, { width: 256, height: 512, roughness: 0.64, metalness: 0.04 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.natural_bamboo;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_chime_bamboo) matByName.mat_chime_bamboo.color.set(p.bamboo);
    if (matByName.mat_chime_bamboo_node) matByName.mat_chime_bamboo_node.color.set(p.bambooDark);
    if (matByName.mat_chime_wood) matByName.mat_chime_wood.color.set(p.wood);
    if (matByName.mat_chime_stone) matByName.mat_chime_stone.color.set(p.stone);
    if (matByName.mat_chime_cord) matByName.mat_chime_cord.color.set(p.cord);
    if (matByName.mat_chime_leaf) matByName.mat_chime_leaf.color.set(p.leaf);
    if (matByName.mat_chime_brass) matByName.mat_chime_brass.color.set(p.brass);
    if (matByName.mat_chime_paper) {
      matByName.mat_chime_paper.color.set(p.paper);
      setDayEmissive(matByName.mat_chime_paper, gHex, 0.0);
      setNightEmissive(matByName.mat_chime_paper, gHex, 0.42);
    }
    if (matByName.mat_chime_glow) {
      matByName.mat_chime_glow.color.set(gHex);
      setDayEmissive(matByName.mat_chime_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_chime_glow, gHex, 1.45);
    }
  });

  // 1. Primary Base: Stepped River-Stone Plinth + Brass Mounting Flange + Zen Pebbles
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinth * 0.96, 0],
    [L.rPlinth, L.plinthH * 0.24],
    [L.rPlinth * 0.98, L.plinthH * 0.62],
    [L.rPlinth * 0.88, L.plinthH * 0.86],
    [L.rPlinth * 0.82, L.plinthH],
    [0, L.plinthH]
  ], lodSeg(22, 12)));
  const plinthMesh = markNamedPart(makeMesh('stand_stone_plinth', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPoleBase * 2.25, 0],
    [L.rPoleBase * 2.15, 0.018 * S],
    [L.rPoleBase * 1.48, 0.028 * S],
    [L.rPoleBase * 1.38, 0.072 * S],
    [L.rPoleBase * 1.18, 0.082 * S],
    [0, 0.082 * S]
  ], lodSeg(16, 10)));
  const flangeMesh = markNamedPart(makeMesh('stand_base_flange', flangeGeo, matBrass));
  flangeMesh.position.set(0, L.plinthH - 0.008 * S, L.postZ);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (let bi = 0; bi < 4; bi++) {
    const ba = (bi * Math.PI * 0.5) + Math.PI * 0.25;
    const bolt = makeMesh(`stand_flange_bolt_${bi + 1}`, boltGeo, matBrass);
    bolt.position.set(
      Math.cos(ba) * L.rPoleBase * 1.78,
      L.plinthH + 0.010 * S,
      L.postZ + Math.sin(ba) * L.rPoleBase * 1.78
    );
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const pebbleSpecs = [
    { name: 'plinth_pebble_1', pos: [-0.095 * S, L.plinthH + 0.008 * S, 0.045 * S], r: 0.028 * S, sy: 0.56, seed: 11 },
    { name: 'plinth_pebble_2', pos: [-0.055 * S, L.plinthH + 0.006 * S, 0.092 * S], r: 0.022 * S, sy: 0.52, seed: 23 },
    { name: 'plinth_pebble_3', pos: [0.092 * S, L.plinthH + 0.007 * S, -0.025 * S], r: 0.024 * S, sy: 0.58, seed: 37 }
  ];
  for (const ps of pebbleSpecs) {
    const pGeo = makeSmoothBlob(ps.r, {
      wSeg: 10, hSeg: 7, amp: 0.08, freq: 2.2, scaleX: 1.18, scaleY: ps.sy, scaleZ: 0.92, seed: ps.seed
    });
    const pMesh = makeMesh(ps.name, pGeo, matStone);
    pMesh.position.set(ps.pos[0], ps.pos[1], ps.pos[2]);
    pMesh.rotation.y = (rand() - 0.5) * 1.2;
    animGroup.add(pMesh);
    pGeo.dispose();
  }

  // 2. Arched Bamboo Hanger Post + Culm Nodes + Side Twig & Leaves + Brass Hook
  const archPoints = [
    [0, L.plinthH - 0.012 * S, L.postZ],
    [0, 0.34 * S, L.postZ - 0.006 * S],
    [0, 0.68 * S, L.postZ - 0.014 * S],
    [0, 1.02 * S, L.postZ - 0.010 * S],
    [0, 1.26 * S, L.postZ + 0.032 * S],
    [0, L.standH + 0.02 * S, -0.008 * S],
    [0, L.hookY + 0.045 * S, L.chimeZ + 0.008 * S],
    [0, L.hookY + 0.006 * S, L.chimeZ + 0.004 * S]
  ];
  const archRadii = [
    L.rPoleBase, L.rPoleBase * 0.96, L.rPoleBase * 0.92, L.rPoleBase * 0.88,
    L.rPoleBase * 0.84, L.rPoleBase * 0.78, L.rPoleTip * 1.04, L.rPoleTip
  ];
  const archGeo = makeTaperedTube(archPoints, archRadii, lodSeg(26, 14), lodSeg(12, 8), {
    profile: 'round',
    capEnds: true
  });
  const archMesh = markNamedPart(makeMesh('stand_bamboo_arch', archGeo, matBamboo));
  animGroup.add(archMesh);
  archGeo.dispose();

  const nodePositions = [
    { pos: [0, 0.34 * S, L.postZ - 0.006 * S], rotX: 0.02, r: L.rPoleBase * 1.12 },
    { pos: [0, 0.68 * S, L.postZ - 0.014 * S], rotX: 0.0, r: L.rPoleBase * 1.08 },
    { pos: [0, 1.02 * S, L.postZ - 0.010 * S], rotX: -0.05, r: L.rPoleBase * 1.04 },
    { pos: [0, 1.26 * S, L.postZ + 0.032 * S], rotX: 0.34, r: L.rPoleBase * 0.98 }
  ];
  for (let ni = 0; ni < nodePositions.length; ni++) {
    const np = nodePositions[ni];
    const nodeGeo = makeLatheProfile([
      [0, -0.012 * S],
      [np.r * 0.90, -0.012 * S],
      [np.r * 1.08, 0],
      [np.r * 0.90, 0.012 * S],
      [0, 0.012 * S]
    ], lodSeg(14, 8));
    const nodeMesh = makeMesh(`stand_culm_node_${ni + 1}`, nodeGeo, matBambooDark);
    nodeMesh.position.set(np.pos[0], np.pos[1], np.pos[2]);
    nodeMesh.rotation.x = np.rotX;
    animGroup.add(nodeMesh);
    nodeGeo.dispose();
  }

  const lashGeo = new THREE.TorusGeometry(L.rPoleBase * 0.92, 0.0065 * S, 7, 14);
  for (const [li, ly, lz, lrx] of [
    [1, 1.225 * S, L.postZ + 0.018 * S, Math.PI * 0.5 + 0.28],
    [2, 1.242 * S, L.postZ + 0.025 * S, Math.PI * 0.5 + 0.32]
  ]) {
    const lash = makeMesh(`stand_hemp_lash_${li}`, lashGeo, matCord);
    lash.position.set(0, ly, lz);
    lash.rotation.x = lrx;
    animGroup.add(lash);
  }
  lashGeo.dispose();

  // Asymmetric Hero Detail: Sprouting Bamboo Twig & 3 Leaves on +X Upper Node
  const twigTip = [0.115 * S, 1.125 * S, L.postZ + 0.015 * S];
  makeStrutBetween('stand_bamboo_twig', [0, 1.02 * S, L.postZ - 0.010 * S], twigTip, [0.0085 * S, 0.0045 * S], matBambooDark, {
    embedA: 0.012 * S,
    embedB: 0.004 * S,
    radialSeg: 8,
    parent: animGroup
  });

  const leafGeo = makeBeveledExtrude([
    [0, 0],
    [0.016 * S, 0.026 * S],
    [0.013 * S, 0.072 * S],
    [0, 0.105 * S],
    [-0.013 * S, 0.072 * S],
    [-0.016 * S, 0.026 * S]
  ], 0.004 * S, 0.0012 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 });
  const leafSpecs = [
    { pos: [0.078 * S, 1.090 * S, L.postZ + 0.006 * S], rot: [0.32, 0.35, -0.82], sc: 0.92 },
    { pos: [0.105 * S, 1.116 * S, L.postZ + 0.012 * S], rot: [-0.24, -0.25, -1.18], sc: 1.05 },
    { pos: [0.112 * S, 1.124 * S, L.postZ + 0.014 * S], rot: [0.15, 0.62, -0.46], sc: 0.82 }
  ];
  for (let li = 0; li < leafSpecs.length; li++) {
    const ls = leafSpecs[li];
    const leaf = makeMesh(`stand_bamboo_leaf_${li + 1}`, leafGeo, matLeaf);
    leaf.position.set(ls.pos[0], ls.pos[1], ls.pos[2]);
    leaf.rotation.set(ls.rot[0], ls.rot[1], ls.rot[2]);
    leaf.scale.setScalar(ls.sc);
    animGroup.add(leaf);
  }
  leafGeo.dispose();

  const tipCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.014 * S],
    [L.rPoleTip * 1.16, -0.014 * S],
    [L.rPoleTip * 1.22, 0.004 * S],
    [L.rPoleTip * 0.92, 0.022 * S],
    [0, 0.026 * S]
  ], lodSeg(14, 8)));
  const tipCap = makeMesh('stand_tip_ferrule', tipCapGeo, matBrass);
  tipCap.position.set(0, L.hookY + 0.012 * S, L.chimeZ + 0.004 * S);
  tipCap.rotation.x = Math.PI;
  animGroup.add(tipCap);
  tipCapGeo.dispose();

  const hookRingGeo = new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 8, 16);
  const hookRing = markNamedPart(makeMesh('stand_hook_ring', hookRingGeo, matBrass));
  hookRing.position.set(0, L.chimePivotY + 0.008 * S, L.chimeZ);
  hookRing.rotation.y = Math.PI * 0.5;
  animGroup.add(hookRing);
  hookRingGeo.dispose();

  // 3. Optional Firefly Lantern Charm (Structure Knob #2) on -X Side Peg
  if (hasLanternCharm) {
    const pegOrigin = [0, L.lanternY + 0.025 * S, L.postZ - 0.010 * S];
    const pegTip = [L.lanternX, L.lanternY + 0.045 * S, L.lanternZ];
    makeStrutBetween('lantern_support_peg', pegOrigin, pegTip, [0.009 * S, 0.0065 * S], matBambooDark, {
      embedA: 0.014 * S,
      embedB: 0.006 * S,
      radialSeg: 8,
      parent: animGroup
    });

    const lanternTopY = L.lanternY - 0.032 * S;
    makeStrutBetween('lantern_hang_cord', pegTip, [L.lanternX, lanternTopY, L.lanternZ], 0.0028 * S, matCord, {
      embedA: 0.005 * S,
      embedB: 0.008 * S,
      radialSeg: 6,
      parent: animGroup
    });

    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.88, 0],
      [L.rLantern * 0.92, 0.012 * S],
      [L.rLantern * 0.58, 0.020 * S],
      [0, 0.022 * S]
    ], lodSeg(14, 8)));
    const lCapTop = makeMesh('lantern_cap_top', capGeo, matWood);
    lCapTop.position.set(L.lanternX, lanternTopY - 0.012 * S, L.lanternZ);
    animGroup.add(lCapTop);

    const lCapBot = makeMesh('lantern_cap_bottom', capGeo, matWood);
    lCapBot.position.set(L.lanternX, lanternTopY - L.lanternH, L.lanternZ);
    lCapBot.rotation.x = Math.PI;
    animGroup.add(lCapBot);
    capGeo.dispose();

    const shadeGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.72, 0],
      [L.rLantern * 1.02, L.lanternH * 0.30],
      [L.rLantern * 1.04, L.lanternH * 0.68],
      [L.rLantern * 0.72, L.lanternH],
      [0, L.lanternH]
    ], lodSeg(16, 10));
    const shadeMesh = markNamedPart(makeMesh('lantern_paper_shade', shadeGeo, matPaper));
    shadeMesh.position.set(L.lanternX, lanternTopY - L.lanternH - 0.006 * S, L.lanternZ);
    animGroup.add(shadeMesh);
    shadeGeo.dispose();

    const coreGeo = new THREE.OctahedronGeometry(0.016 * S, 1);
    const coreMesh = markNamedPart(makeMesh('lantern_firefly_core', coreGeo, matGlow, false));
    coreMesh.position.set(L.lanternX, lanternTopY - L.lanternH * 0.5 - 0.006 * S, L.lanternZ);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    const tasselGeo = makeLatheProfile([
      [0, -0.055 * S],
      [0.011 * S, -0.052 * S],
      [0.006 * S, -0.012 * S],
      [0.009 * S, 0],
      [0, 0.006 * S]
    ], 10);
    const tasselMesh = makeMesh('lantern_tassel', tasselGeo, matCord);
    tasselMesh.position.set(L.lanternX, lanternTopY - L.lanternH - 0.018 * S, L.lanternZ);
    animGroup.add(tasselMesh);
    tasselGeo.dispose();
  }

  // 4. Articulated Wind Chime Pendulum Assembly (Zeroed Rest Pose + Breeze Sway Offset)
  const chimePivot = markNamedPart(mountPivotAtLocal('chime_pivot', animGroup, [0, L.chimePivotY, L.chimeZ], {
    role: 'pendulum_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-20, 20], z: [-20, 20] },
    idleMotion: { swayAmpDeg: 5.5, swayHz: 0.42 }
  }));

  const swayRad = breezeSway * 0.20;
  const chimeSwayOffset = makeOffsetGroup(chimePivot, 'chime_sway_offset', { rot: [swayRad * 0.22, 0, swayRad] });

  const crownTopY = -0.072 * S;
  const crownBotY = crownTopY - L.crownH;
  const ringY = -0.225 * S;

  makeStrutBetween('chime_top_cord', [0, 0.005 * S, 0], [0, crownTopY - 0.008 * S, 0], 0.0036 * S, matCord, {
    embedA: 0.006 * S,
    embedB: 0.010 * S,
    radialSeg: 6,
    parent: chimeSwayOffset
  });

  const beadGeo = new THREE.SphereGeometry(0.014 * S, 10, 8);
  const topBead = makeMesh('chime_toggle_bead', beadGeo, matWood);
  topBead.position.set(0, -0.036 * S, 0);
  chimeSwayOffset.add(topBead);
  beadGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCrown * 0.86, 0],
    [L.rCrown * 1.02, L.crownH * 0.16],
    [L.rCrown * 0.96, L.crownH * 0.54],
    [L.rCrown * 0.68, L.crownH * 0.84],
    [L.rCrown * 0.26, L.crownH],
    [0, L.crownH]
  ], lodSeg(20, 12)));
  const crownMesh = markNamedPart(makeMesh('chime_coconut_crown', crownGeo, matWood));
  crownMesh.position.set(0, crownBotY, 0);
  chimeSwayOffset.add(crownMesh);
  crownGeo.dispose();

  const crownBandGeo = new THREE.TorusGeometry(L.rCrown * 0.99, 0.0065 * S, 8, lodSeg(20, 12));
  const crownBand = makeMesh('chime_crown_rattan_band', crownBandGeo, matCord);
  crownBand.position.set(0, crownBotY + L.crownH * 0.16, 0);
  crownBand.rotation.x = Math.PI * 0.5;
  chimeSwayOffset.add(crownBand);
  crownBandGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.020 * S, 0.012 * S],
    [0.011 * S, 0.022 * S],
    [0, 0.024 * S]
  ], 12));
  const finial = makeMesh('chime_crown_finial', finialGeo, matBrass);
  finial.position.set(0, crownTopY - 0.005 * S, 0);
  chimeSwayOffset.add(finial);
  finialGeo.dispose();

  // Suspension Ring + 3 Upper Support Cords
  const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.011 * S],
    [L.rRing * 1.06, -0.011 * S],
    [L.rRing * 1.10, 0],
    [L.rRing * 1.06, 0.011 * S],
    [0, 0.011 * S]
  ], lodSeg(20, 12)));
  const ringMesh = markNamedPart(makeMesh('chime_suspension_disc', ringGeo, matBambooDark));
  ringMesh.position.set(0, ringY, 0);
  chimeSwayOffset.add(ringMesh);
  ringGeo.dispose();

  for (let ci = 0; ci < 3; ci++) {
    const ca = (ci * Math.PI * 2) / 3 + Math.PI / 6;
    const pTop = [Math.cos(ca) * L.rCrown * 0.72, crownBotY + 0.008 * S, Math.sin(ca) * L.rCrown * 0.72];
    const pBot = [Math.cos(ca) * L.rRing * 0.88, ringY + 0.004 * S, Math.sin(ca) * L.rRing * 0.88];
    makeStrutBetween(`chime_crown_cord_${ci + 1}`, pTop, pBot, 0.0026 * S, matCord, {
      embedA: 0.008 * S,
      embedB: 0.008 * S,
      radialSeg: 6,
      parent: chimeSwayOffset
    });
  }

  // 5. Graduated Bamboo Chime Tubes (Structure Knob #1: tubeCount 4..7)
  const knotGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (let ti = 0; ti < tubeCount; ti++) {
    const ang = (ti * Math.PI * 2) / tubeCount + 0.25;
    const tx = Math.cos(ang) * L.rRing;
    const tz = Math.sin(ang) * L.rRing;
    const frac = tubeCount > 1 ? ti / (tubeCount - 1) : 0.5;
    const tubeLen = L.baseTubeLen * (0.72 + 0.34 * frac);
    const tubeTopY = ringY - 0.068 * S;
    const tubeBotY = tubeTopY - tubeLen;

    makeStrutBetween(
      `chime_tube_cord_${ti + 1}`,
      [tx, ringY - 0.004 * S, tz],
      [tx, tubeTopY + 0.004 * S, tz],
      0.0024 * S,
      matCord,
      { embedA: 0.008 * S, embedB: 0.010 * S, radialSeg: 6, parent: chimeSwayOffset }
    );

    const knot = makeMesh(`chime_tube_knot_${ti + 1}`, knotGeo, matBrass);
    knot.position.set(tx, tubeTopY + 0.004 * S, tz);
    chimeSwayOffset.add(knot);

    const nodeFrac = 0.38 + (ti % 2) * 0.14;
    const nodeY = tubeLen * nodeFrac;
    const tubeGeo = makeLatheProfile([
      [0, 0],
      [L.rTube * 0.84, 0],
      [L.rTube * 0.96, 0.012 * S],
      [L.rTube * 0.98, nodeY - 0.014 * S],
      [L.rTube * 1.14, nodeY],
      [L.rTube * 0.98, nodeY + 0.014 * S],
      [L.rTube * 0.96, tubeLen - 0.010 * S],
      [L.rTube * 0.80, tubeLen],
      [0, tubeLen]
    ], lodSeg(14, 8));
    const tubeMesh = markNamedPart(makeMesh(`chime_bamboo_tube_${ti + 1}`, tubeGeo, matBamboo));
    tubeMesh.position.set(tx, tubeBotY, tz);
    tubeMesh.rotation.set((rand() - 0.5) * 0.035, ang, (rand() - 0.5) * 0.035);
    chimeSwayOffset.add(tubeMesh);
    tubeGeo.dispose();
  }
  knotGeo.dispose();

  // 6. Central Clapper & Wind Catcher Assembly (Nested Pendulum Joint)
  const clapperPivot = markNamedPart(mountPivotAtLocal('clapper_pivot', chimeSwayOffset, [0, ringY, 0], {
    role: 'clapper_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-26, 26], z: [-26, 26] },
    idleMotion: { swayAmpDeg: 10.0, swayHz: 0.65 }
  }));

  const clapperSwayOffset = makeOffsetGroup(clapperPivot, 'clapper_sway_offset', {
    rot: [swayRad * 0.32, 0, swayRad * 1.45]
  });

  const clapperY = -0.275 * S;
  const sailTopY = -0.575 * S;
  const sailCenterY = sailTopY - L.sailH * 0.5;

  makeStrutBetween('clapper_upper_cord', [0, 0, 0], [0, clapperY, 0], 0.0028 * S, matCord, {
    embedA: 0.008 * S,
    embedB: 0.008 * S,
    radialSeg: 6,
    parent: clapperSwayOffset
  });

  const clapperGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.014 * S],
    [L.rClapper * 0.88, -0.014 * S],
    [L.rClapper, -0.006 * S],
    [L.rClapper, 0.006 * S],
    [L.rClapper * 0.88, 0.014 * S],
    [0, 0.014 * S]
  ], lodSeg(16, 10)));
  const clapperMesh = markNamedPart(makeMesh('chime_clapper_disc', clapperGeo, matWood));
  clapperMesh.position.set(0, clapperY, 0);
  clapperSwayOffset.add(clapperMesh);
  clapperGeo.dispose();

  const clapperRimGeo = new THREE.TorusGeometry(L.rClapper * 0.99, 0.0042 * S, 7, 16);
  const clapperRim = makeMesh('chime_clapper_rim', clapperRimGeo, matBrass);
  clapperRim.position.set(0, clapperY, 0);
  clapperRim.rotation.x = Math.PI * 0.5;
  clapperSwayOffset.add(clapperRim);
  clapperRimGeo.dispose();

  const spiritBeadGeo = new THREE.OctahedronGeometry(0.013 * S, 1);
  const spiritBead = markNamedPart(makeMesh('chime_spirit_bead', spiritBeadGeo, matGlow, false));
  spiritBead.position.set(0, clapperY - 0.055 * S, 0);
  clapperSwayOffset.add(spiritBead);
  spiritBeadGeo.dispose();

  makeStrutBetween('clapper_lower_cord', [0, clapperY - 0.010 * S, 0], [0, sailTopY + 0.006 * S, 0], 0.0026 * S, matCord, {
    embedA: 0.008 * S,
    embedB: 0.012 * S,
    radialSeg: 6,
    parent: clapperSwayOffset
  });

  const sailGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-L.sailW * 0.42, L.sailH * 0.5],
    [L.sailW * 0.42, L.sailH * 0.5],
    [L.sailW * 0.5, L.sailH * 0.28],
    [L.sailW * 0.46, -L.sailH * 0.34],
    [0, -L.sailH * 0.5],
    [-L.sailW * 0.46, -L.sailH * 0.34],
    [-L.sailW * 0.5, L.sailH * 0.28]
  ], L.sailD, 0.0035 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }));
  const sailMesh = markNamedPart(makeMesh('chime_wind_catcher', sailGeo, matBamboo));
  sailMesh.position.set(0, sailCenterY, 0);
  clapperSwayOffset.add(sailMesh);
  sailGeo.dispose();

  mountSurfaceDecal('chime_sail_decal_front', sailMesh, matSailDecal, [L.sailW * 0.74, L.sailH * 0.74], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: clapperSwayOffset
  });
  mountSurfaceDecal('chime_sail_decal_back', sailMesh, matSailDecal, [L.sailW * 0.74, L.sailH * 0.74], {
    face: '-z',
    surfaceOffset: 0.004 * S,
    parent: clapperSwayOffset
  });

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', chimeSwayOffset, [0, ringY - 0.22 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0.075 * S, L.plinthH, 0.075 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.lanternX, L.lanternY + 0.035 * S, L.lanternZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider([plinthMesh, flangeMesh], {
    name: 'col_stand_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(archMesh, {
    name: 'col_stand_arch',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(chimeSwayOffset, {
    name: 'col_chime_pendulum',
    type: 'capsule',
    parentNode: chimeSwayOffset,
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