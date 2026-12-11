// Asset: decorative_glass_vase | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center
// Blueprint: Sculpted translucent baluster glass vase on turned wood plinth with brass collar, optional scroll handles & botanical arrangement

export const meta = {
  id: 'decorative_glass_vase',
  name: 'Decorative Glass Vase',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'interior_decor', 'customizable_colorway'],
  sceneTags: ['vase', 'glass', 'decor', 'interior', 'floral', 'tabletop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Mouth opening at the vase rim for custom stems, twigs, or small accents',
    base_mount: 'Bottom-center plinth anchor for resting on tabletops, shelves, or pedestals'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'celadon_amber',
      options: ['celadon_amber', 'cobalt_brass', 'rose_quartz']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    vaseHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.32,
      max: 0.56,
      step: 0.04
    },
    hasFloralArrangement: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBrassHandles: {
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
      label: 'Celadon Botanical Vase',
      values: {
        colorway: 'celadon_amber',
        accentColor: '',
        vaseHeight: 0.42,
        hasFloralArrangement: true,
        hasBrassHandles: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Minimalist Cobalt Vessel',
      values: {
        colorway: 'cobalt_brass',
        accentColor: '',
        vaseHeight: 0.32,
        hasFloralArrangement: false,
        hasBrassHandles: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Rose Amphora',
      values: {
        colorway: 'rose_quartz',
        accentColor: '',
        vaseHeight: 0.56,
        hasFloralArrangement: true,
        hasBrassHandles: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Moonlit Gallery Vase',
      values: {
        colorway: 'cobalt_brass',
        accentColor: '#FF9E2C',
        vaseHeight: 0.44,
        hasFloralArrangement: true,
        hasBrassHandles: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Tall Handleless Bloom',
      values: {
        colorway: 'rose_quartz',
        accentColor: '#00E5FF',
        vaseHeight: 0.48,
        hasFloralArrangement: true,
        hasBrassHandles: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'artisan_ceramic_table_lamp',
    'nordic_wooden_side_table',
    'framed_botanical_wall_art',
    'woven_rattan_storage_basket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube,
    makeCurvedPatch, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['celadon_amber', 'cobalt_brass', 'rose_quartz'], 'celadon_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const vaseHeight = clamp(options.vaseHeight, 0.32, 0.56, 0.42);
  const hasFloralArrangement = options.hasFloralArrangement !== undefined ? Boolean(options.hasFloralArrangement) : true;
  const hasBrassHandles = options.hasBrassHandles !== undefined ? Boolean(options.hasBrassHandles) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, vaseHeight, hasFloralArrangement, hasBrassHandles, nightMode, scale: S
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
    celadon_amber: {
      glass: '#8ED6C4',
      water: '#4EA698',
      wood: '#7A4F2B',
      metal: '#D4A24C',
      stone: '#7C848E',
      stem: '#3B7A4E',
      petal: '#FFF3DF',
      glow: '#FF9E2C'
    },
    cobalt_brass: {
      glass: '#5B9AE6',
      water: '#2F65B8',
      wood: '#5C3B24',
      metal: '#E0B254',
      stone: '#6B7482',
      stem: '#2E6F48',
      petal: '#F6E8C8',
      glow: '#00E5FF'
    },
    rose_quartz: {
      glass: '#E8A5B8',
      water: '#C4718B',
      wood: '#9C6B3F',
      metal: '#D8AE68',
      stone: '#8B827E',
      stem: '#467D52',
      petal: '#FFF0F4',
      glow: '#FF6B9D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.celadon_amber;
  const glowHex = resolveHex(accentColor, pal.glow);

  const widthFactor = clamp(0.90 + (vaseHeight - 0.32) * 0.50, 0.90, 1.05, 0.96);
  const plinthFootH = 0.010 * S;
  const plinthY0 = plinthFootH - 0.004 * S;
  const plinthH = 0.038 * S;
  const plinthTopY = plinthY0 + plinthH;
  const vaseY0 = plinthTopY - 0.008 * S;
  const vaseTopY = vaseHeight * S;
  const vaseBodyH = Math.max(0.24 * S, vaseTopY - vaseY0);
  const rPlinth = 0.104 * S * widthFactor;
  const rFoot = 0.072 * S * widthFactor;
  const rBelly = 0.126 * S * widthFactor;
  const rNeck = 0.048 * S * widthFactor;
  const rRim = 0.068 * S * widthFactor;
  const yCollar = vaseY0 + vaseBodyH * 0.81;

  const L = strictLayout({
    S,
    widthFactor,
    plinthFootH,
    plinthY0,
    plinthH,
    plinthTopY,
    vaseY0,
    vaseTopY,
    vaseBodyH,
    rPlinth,
    rFoot,
    rBelly,
    rNeck,
    rRim,
    yCollar,
    hasFloralArrangement,
    hasBrassHandles
  });

  const matGlass = makeMat('mat_vase_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.14,
    transparent: true,
    opacity: 0.42,
    side: THREE.FrontSide,
    depthWrite: false,
    transparentLayer: 'outer',
    renderOrder: 2
  });
  const matWater = makeMat('mat_vase_water', 'primary_surface', {
    color: pal.water,
    roughness: 0.12,
    metalness: 0.12,
    surfaceFinish: 'glossy'
  });
  const matWood = makeMat('mat_vase_wood', 'wood_natural', {
    color: pal.wood,
    roughness: roleProfile.roughnessLadder.fabricOrWood || 0.74,
    metalness: 0.02,
    microKind: 'wood'
  });
  const matMetal = makeMat('mat_vase_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: roleProfile.roughnessLadder.metal || 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matStone = makeMat('mat_vase_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone'
  });
  const matStem = makeMat('mat_vase_stem', 'cloth_accent', {
    color: pal.stem,
    roughness: 0.64,
    metalness: 0.02
  });
  const matPetal = makeMat('mat_vase_petal', 'organic_skin', {
    color: pal.petal,
    roughness: 0.44,
    metalness: 0.02
  });
  const matGlow = makeMat('mat_vase_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matEmblemDecal = makeCanvasDecal('mat_vase_emblem_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B221A';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2C97D';
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.ellipse(
        w * 0.5 + Math.cos(a) * w * 0.17,
        h * 0.5 + Math.sin(a) * h * 0.17,
        w * 0.09,
        h * 0.045,
        a,
        0,
        Math.PI * 2
      );
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.075, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.25 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.celadon_amber;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_vase_glass) matByName.mat_vase_glass.color.set(p.glass);
    if (matByName.mat_vase_water) matByName.mat_vase_water.color.set(p.water);
    if (matByName.mat_vase_wood) matByName.mat_vase_wood.color.set(p.wood);
    if (matByName.mat_vase_metal) matByName.mat_vase_metal.color.set(p.metal);
    if (matByName.mat_vase_stone) matByName.mat_vase_stone.color.set(p.stone);
    if (matByName.mat_vase_stem) matByName.mat_vase_stem.color.set(p.stem);
    if (matByName.mat_vase_petal) matByName.mat_vase_petal.color.set(p.petal);
    if (matByName.mat_vase_glow) {
      matByName.mat_vase_glow.color.set(gHex);
      setDayEmissive(matByName.mat_vase_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_vase_glow, gHex, 1.45);
    }
  });

  const plinthGeo = makeLatheProfile([
    [0, L.plinthY0],
    [L.rPlinth * 0.94, L.plinthY0],
    [L.rPlinth, L.plinthY0 + L.plinthH * 0.18],
    [L.rPlinth * 0.98, L.plinthY0 + L.plinthH * 0.58],
    [L.rPlinth * 0.88, L.plinthY0 + L.plinthH * 0.82],
    [L.rFoot * 1.12, L.plinthTopY],
    [0, L.plinthTopY]
  ], 22);
  const plinthMesh = markNamedPart(makeMesh('vase_plinth_base', plinthGeo, matWood));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footPadGeo = new THREE.CylinderGeometry(0.013 * S, 0.015 * S, L.plinthFootH, 10);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const footPad = makeMesh(`vase_plinth_foot_${i + 1}`, footPadGeo, matMetal);
    footPad.position.set(
      Math.cos(ang) * L.rPlinth * 0.72,
      L.plinthFootH * 0.5,
      Math.sin(ang) * L.rPlinth * 0.72
    );
    animGroup.add(footPad);
  }
  footPadGeo.dispose();

  const plinthTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthTopY - 0.004 * S],
    [L.rFoot * 1.09, L.plinthTopY - 0.004 * S],
    [L.rFoot * 1.12, L.plinthTopY + 0.003 * S],
    [L.rFoot * 1.05, L.plinthTopY + 0.009 * S],
    [0, L.plinthTopY + 0.009 * S]
  ], 20));
  const plinthTrim = markNamedPart(makeMesh('vase_plinth_trim_ring', plinthTrimGeo, matMetal));
  animGroup.add(plinthTrim);
  plinthTrimGeo.dispose();

  const glowRingGeo = new THREE.TorusGeometry(L.rFoot * 1.03, 0.0042 * S, 8, 22);
  const glowRing = markNamedPart(makeMesh('vase_plinth_glow_ring', glowRingGeo, matGlow, false));
  glowRing.rotation.x = Math.PI * 0.5;
  glowRing.position.set(0, L.plinthTopY + 0.009 * S, 0);
  animGroup.add(glowRing);
  glowRingGeo.dispose();

  const emblemFrameGeo = new THREE.CylinderGeometry(0.013 * S, 0.014 * S, 0.008 * S, 16);
  emblemFrameGeo.rotateX(Math.PI * 0.5);
  const emblemFrame = markNamedPart(makeMesh('vase_plinth_emblem_frame', emblemFrameGeo, matMetal));
  emblemFrame.position.set(0, L.plinthY0 + L.plinthH * 0.44, L.rPlinth * 0.96);
  animGroup.add(emblemFrame);
  emblemFrameGeo.dispose();

  mountSurfaceDecal('vase_plinth_emblem', emblemFrame, matEmblemDecal, [0.022 * S, 0.022 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0028 * S,
    parent: animGroup
  });

  const waterGeo = makeLatheProfile([
    [0, L.vaseY0 + 0.014 * S],
    [L.rFoot * 0.72, L.vaseY0 + 0.014 * S],
    [L.rBelly * 0.70, L.vaseY0 + L.vaseBodyH * 0.16],
    [L.rBelly * 0.80, L.vaseY0 + L.vaseBodyH * 0.34],
    [L.rBelly * 0.78, L.vaseY0 + L.vaseBodyH * 0.46],
    [0, L.vaseY0 + L.vaseBodyH * 0.46]
  ], 18);
  const waterMesh = markNamedPart(makeMesh('vase_water_volume', waterGeo, matWater, false));
  animGroup.add(waterMesh);
  waterGeo.dispose();

  const pebbleSpecs = [
    [1, -0.022, 0.016, 0.014, 1.25, 0.62, 0.95],
    [2, 0.020, 0.015, 0.018, 1.15, 0.58, 1.05],
    [3, 0.004, 0.017, -0.022, 1.30, 0.65, 0.88],
    [4, -0.026, 0.014, -0.014, 1.05, 0.56, 1.18],
    [5, 0.024, 0.014, -0.012, 1.12, 0.60, 0.92]
  ];
  for (const [idx, px, py, pz, sx, sy, sz] of pebbleSpecs) {
    const pebGeo = makeSmoothBlob(0.015 * S * L.widthFactor, {
      wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.6, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 11 + idx * 7
    });
    const peb = makeMesh(`vase_pebble_${idx}`, pebGeo, matStone, false);
    peb.position.set(px * S * L.widthFactor, L.vaseY0 + py * S, pz * S * L.widthFactor);
    peb.rotation.set((rand() - 0.5) * 0.18, rand() * Math.PI * 2, (rand() - 0.5) * 0.18);
    animGroup.add(peb);
    pebGeo.dispose();
  }

  const glassGeo = makeLatheProfile([
    [0, L.vaseY0],
    [L.rFoot * 0.96, L.vaseY0],
    [L.rFoot, L.vaseY0 + L.vaseBodyH * 0.04],
    [L.rFoot * 0.92, L.vaseY0 + L.vaseBodyH * 0.10],
    [L.rBelly * 0.82, L.vaseY0 + L.vaseBodyH * 0.22],
    [L.rBelly, L.vaseY0 + L.vaseBodyH * 0.40],
    [L.rBelly * 0.95, L.vaseY0 + L.vaseBodyH * 0.52],
    [L.rBelly * 0.76, L.vaseY0 + L.vaseBodyH * 0.64],
    [L.rNeck * 1.14, L.vaseY0 + L.vaseBodyH * 0.74],
    [L.rNeck, L.vaseY0 + L.vaseBodyH * 0.83],
    [L.rRim * 0.90, L.vaseY0 + L.vaseBodyH * 0.94],
    [L.rRim, L.vaseTopY - 0.004 * S],
    [L.rRim * 0.88, L.vaseTopY],
    [L.rRim * 0.82, L.vaseTopY - 0.012 * S],
    [0, L.vaseTopY - 0.014 * S]
  ], 24);
  const glassMesh = markNamedPart(makeMesh('vase_glass_body', glassGeo, matGlass));
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const mouthGeo = new THREE.CylinderGeometry(L.rRim * 0.76, L.rNeck * 0.72, 0.022 * S, 18);
  const mouthMesh = makeMesh('vase_mouth_interior', mouthGeo, matWood, false);
  mouthMesh.position.set(0, L.vaseTopY - 0.024 * S, 0);
  animGroup.add(mouthMesh);
  mouthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.yCollar - 0.012 * S],
    [L.rNeck + 0.008 * S, L.yCollar - 0.012 * S],
    [L.rNeck + 0.013 * S, L.yCollar],
    [L.rNeck + 0.008 * S, L.yCollar + 0.012 * S],
    [0, L.yCollar + 0.012 * S]
  ], 20));
  const collarMesh = markNamedPart(makeMesh('vase_neck_collar', collarGeo, matMetal));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.0072 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const stud = makeMesh(`vase_collar_stud_${i + 1}`, studGeo, matMetal);
    stud.position.set(
      Math.cos(ang) * (L.rNeck + 0.012 * S),
      L.yCollar,
      Math.sin(ang) * (L.rNeck + 0.012 * S)
    );
    animGroup.add(stud);
  }
  studGeo.dispose();

  const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rRim * 0.84, L.vaseTopY - 0.010 * S],
    [L.rRim + 0.007 * S, L.vaseTopY - 0.007 * S],
    [L.rRim + 0.008 * S, L.vaseTopY + 0.003 * S],
    [L.rRim * 0.86, L.vaseTopY + 0.004 * S],
    [L.rRim * 0.84, L.vaseTopY - 0.010 * S]
  ], 22));
  const rimMesh = markNamedPart(makeMesh('vase_rim_crown', rimGeo, matMetal));
  animGroup.add(rimMesh);
  rimGeo.dispose();

  if (L.hasBrassHandles) {
    const bossGeo = new THREE.SphereGeometry(0.013 * S, 10, 8);
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const handlePts = [
        [sgn * (L.rNeck + 0.002 * S), L.yCollar, 0],
        [sgn * (L.rBelly * 0.72), L.yCollar + 0.018 * S, 0],
        [sgn * (L.rBelly + 0.028 * S), L.vaseY0 + L.vaseBodyH * 0.66, 0],
        [sgn * (L.rBelly + 0.014 * S), L.vaseY0 + L.vaseBodyH * 0.54, 0],
        [sgn * (L.rBelly * 0.88), L.vaseY0 + L.vaseBodyH * 0.46, 0]
      ];
      const handleGeo = bakeConvexEdgeHighlight(makeTaperedTube(
        handlePts,
        [0.0085 * S, 0.0105 * S, 0.0110 * S, 0.0095 * S, 0.0085 * S],
        16,
        8,
        { capEnds: true }
      ));
      const handleMesh = markNamedPart(makeMesh(`vase_handle_${tag}`, handleGeo, matMetal));
      animGroup.add(handleMesh);
      handleGeo.dispose();

      const bossTop = makeMesh(`vase_handle_boss_top_${tag}`, bossGeo, matMetal);
      bossTop.scale.set(0.65, 1.0, 1.0);
      bossTop.position.set(sgn * (L.rNeck + 0.008 * S), L.yCollar, 0);
      const bossBot = makeMesh(`vase_handle_boss_bot_${tag}`, bossGeo, matMetal);
      bossBot.scale.set(0.65, 1.0, 1.0);
      bossBot.position.set(sgn * (L.rBelly * 0.94), L.vaseY0 + L.vaseBodyH * 0.46, 0);
      animGroup.add(bossTop, bossBot);
    }
    bossGeo.dispose();
  }

  if (L.hasFloralArrangement) {
    const stemConfigs = [
      {
        idx: 1,
        pts: [
          [-0.010 * S, L.vaseY0 + 0.028 * S, 0.006 * S],
          [-0.004 * S, L.vaseY0 + L.vaseBodyH * 0.52, 0.004 * S],
          [0.004 * S, L.yCollar, 0.002 * S],
          [0.026 * S, L.vaseTopY + 0.095 * S, 0.012 * S],
          [0.052 * S, L.vaseTopY + 0.195 * S, 0.020 * S]
        ],
        bloomScale: 1.05,
        tiltX: 0.24,
        tiltZ: -0.28
      },
      {
        idx: 2,
        pts: [
          [0.012 * S, L.vaseY0 + 0.026 * S, -0.008 * S],
          [0.006 * S, L.vaseY0 + L.vaseBodyH * 0.50, -0.004 * S],
          [-0.008 * S, L.yCollar, -0.004 * S],
          [-0.044 * S, L.vaseTopY + 0.075 * S, -0.016 * S],
          [-0.082 * S, L.vaseTopY + 0.140 * S, -0.028 * S]
        ],
        bloomScale: 0.90,
        tiltX: -0.22,
        tiltZ: 0.38
      },
      {
        idx: 3,
        pts: [
          [0.002 * S, L.vaseY0 + 0.028 * S, -0.014 * S],
          [0.008 * S, L.vaseY0 + L.vaseBodyH * 0.48, 0.008 * S],
          [0.008 * S, L.yCollar, 0.010 * S],
          [-0.006 * S, L.vaseTopY + 0.055 * S, 0.042 * S],
          [-0.018 * S, L.vaseTopY + 0.108 * S, 0.072 * S]
        ],
        bloomScale: 0.82,
        tiltX: 0.42,
        tiltZ: 0.12
      }
    ];

    const calyxGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    const stamenGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    const petalGeo = makeCurvedPatch(0.032 * S, 0.048 * S, 0.005 * S, 0.26, 0.34, { segX: 4, segY: 5, oval: 0.88 });
    const leafGeo = makeCurvedPatch(0.034 * S, 0.074 * S, 0.004 * S, 0.18, 0.42, { segX: 4, segY: 5, oval: 0.92 });

    for (const sc of stemConfigs) {
      const stemGeo = makeTaperedTube(sc.pts, [0.0065 * S, 0.0058 * S, 0.0052 * S, 0.0046 * S, 0.0040 * S], 14, 7, { capEnds: true });
      const stemMesh = markNamedPart(makeMesh(`vase_floral_stem_${sc.idx}`, stemGeo, matStem));
      animGroup.add(stemMesh);
      stemGeo.dispose();

      const tip = sc.pts[sc.pts.length - 1];
      const bloomGroup = new THREE.Group();
      bloomGroup.name = `vase_bloom_group_${sc.idx}`;
      bloomGroup.position.set(tip[0], tip[1], tip[2]);
      bloomGroup.rotation.set(sc.tiltX, sc.idx * 0.9, sc.tiltZ);
      animGroup.add(bloomGroup);

      const calyx = makeMesh(`vase_calyx_${sc.idx}`, calyxGeo, matStem);
      calyx.scale.set(sc.bloomScale, sc.bloomScale * 0.72, sc.bloomScale);
      bloomGroup.add(calyx);

      const stamen = makeMesh(`vase_stamen_${sc.idx}`, stamenGeo, matGlow, false);
      stamen.scale.set(sc.bloomScale, sc.bloomScale * 0.85, sc.bloomScale);
      stamen.position.set(0, 0.014 * S * sc.bloomScale, 0);
      bloomGroup.add(stamen);

      for (let pIdx = 0; pIdx < 5; pIdx++) {
        const ang = (pIdx / 5) * Math.PI * 2;
        const petalPivot = new THREE.Group();
        petalPivot.rotation.y = ang;
        const petal = makeMesh(`vase_petal_${sc.idx}_${pIdx + 1}`, petalGeo, matPetal);
        petal.scale.set(sc.bloomScale, sc.bloomScale, sc.bloomScale);
        petal.position.set(0, 0.022 * S * sc.bloomScale, 0.022 * S * sc.bloomScale);
        petal.rotation.x = 0.88;
        petalPivot.add(petal);
        bloomGroup.add(petalPivot);
      }
    }

    const leafMounts = [
      [1, 0.018, L.vaseTopY + 0.062 * S, 0.010, 0.58, 0.45, -0.35],
      [2, -0.028, L.vaseTopY + 0.052 * S, -0.012, 0.52, -2.35, 0.30],
      [3, -0.004, L.vaseTopY + 0.044 * S, 0.032, 0.72, 0.15, 0.18],
      [4, 0.036, L.vaseTopY + 0.118 * S, -0.014, 0.60, 2.20, -0.25]
    ];
    for (const [lIdx, lx, ly, lz, rx, ry, rz] of leafMounts) {
      const leaf = makeMesh(`vase_leaf_${lIdx}`, leafGeo, matStem);
      leaf.position.set(lx * S, ly, lz * S);
      leaf.rotation.set(rx, ry, rz);
      animGroup.add(leaf);
    }

    calyxGeo.dispose();
    stamenGeo.dispose();
    petalGeo.dispose();
    leafGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.vaseTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('base_mount', animGroup, [0, 0, 0], [0, 0, 0], {
    provides: 'prop_small'
  });

  addAutoCollider(animGroup, {
    name: 'col_vase_body',
    type: 'capsule',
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