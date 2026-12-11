// Asset: museum_velvet_rope_stanchion | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Royal Curator Gilded museum stanchion pair with catenary velvet rope(s) & optional gallery plaque

export const meta = {
  id: 'museum_velvet_rope_stanchion',
  name: 'Museum Velvet Rope Stanchion',
  pack: 'museum_gallery',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crowd_barrier', 'gallery_fixture', 'customizable_colorway'],
  sceneTags: ['museum', 'gallery', 'stanchion', 'velvet_rope', 'barrier', 'brass', 'royal_curator'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Outer left collar D-ring anchor for chaining adjacent velvet ropes',
    snap_right: 'Outer right collar D-ring anchor for chaining adjacent velvet ropes',
    front_entry: 'Front floor clearance point facing the exhibit viewing side (+Z)'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_crimson',
      options: ['royal_crimson', 'sapphire_chrome', 'obsidian_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spanWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.40,
      min: 1.00,
      max: 1.80,
      step: 0.10
    },
    hasSignPlaque: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    ropeCount: {
      type: 'select',
      group: 'structure',
      default: 'single',
      options: ['single', 'double']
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
      label: 'Royal Gallery Stanchion',
      values: { colorway: 'royal_crimson', accentColor: '', spanWidth: 1.40, hasSignPlaque: true, ropeCount: 'single', nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Chrome Post Pair',
      values: { colorway: 'sapphire_chrome', accentColor: '', spanWidth: 1.00, hasSignPlaque: false, ropeCount: 'single', nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Double-Tier VIP',
      values: { colorway: 'obsidian_gold', accentColor: '', spanWidth: 1.80, hasSignPlaque: true, ropeCount: 'double', nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'After-Hours Gallery Glow',
      values: { colorway: 'royal_crimson', accentColor: '#FF9E2C', spanWidth: 1.50, hasSignPlaque: true, ropeCount: 'single', nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Twin-Rope Chrome Barrier',
      values: { colorway: 'sapphire_chrome', accentColor: '#00E5FF', spanWidth: 1.30, hasSignPlaque: false, ropeCount: 'double', nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'museum_vitrine_display_case',
    'museum_gallery_bench',
    'museum_painting_pedestal',
    'museum_audio_guide_kiosk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile, makeGroup,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_crimson', 'sapphire_chrome', 'obsidian_gold'], 'royal_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spanWidth = clamp(options.spanWidth, 1.00, 1.80, 1.40);
  const hasSignPlaque = options.hasSignPlaque !== undefined ? Boolean(options.hasSignPlaque) : true;
  const ropeCount = pick(options.ropeCount, ['single', 'double'], 'single');
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, spanWidth, hasSignPlaque, ropeCount, nightMode, scale: S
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
    royal_crimson:   { metal: '#D4A24C', metalDark: '#6A4E28', velvet: '#9E1B32', felt: '#4A1822', rubber: '#262A30', glow: '#FF9E2C' },
    sapphire_chrome: { metal: '#C4D0DC', metalDark: '#4D5866', velvet: '#1F4B99', felt: '#1A2B48', rubber: '#22262C', glow: '#00E5FF' },
    obsidian_gold:   { metal: '#E2B44B', metalDark: '#2C2F36', velvet: '#2E6B4F', felt: '#1D3329', rubber: '#1C1F24', glow: '#FFD166' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const L = strictLayout({
    S,
    postSpan: spanWidth * S,
    halfSpan: spanWidth * 0.5 * S,
    postH: 0.94 * S,
    rBase: 0.165 * S,
    baseH: 0.086 * S,
    rShaft: 0.027 * S,
    rCollar: 0.040 * S,
    collarY: 0.825 * S,
    lowerCollarY: 0.49 * S,
    rFinial: 0.048 * S,
    rLoop: 0.019 * S,
    rLoopTube: 0.0055 * S,
    rRope: 0.023 * S,
    ropeSag: (0.20 + (spanWidth - 1.0) * 0.08) * S,
    lowerRopeSag: (0.14 + (spanWidth - 1.0) * 0.06) * S,
    plaqueW: 0.30 * S,
    plaqueH: 0.21 * S,
    plaqueD: 0.028 * S,
    plaqueCenterY: 1.115 * S,
    isDoubleRope: ropeCount === 'double',
    hasSignPlaque
  });

  const matMetal = makeMat('mat_stanchion_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: Math.min(0.26, roleProfile.roughnessLadder.metal),
    metalness: 0.56,
    hdrMetalness: 0.92,
    weathering: roleProfile.weatheringPreset
  });
  const matMetalDark = makeMat('mat_stanchion_metal_dark', 'secondary_trim', {
    color: pal.metalDark,
    roughness: 0.38,
    metalness: 0.50,
    hdrMetalness: 0.84
  });
  const matVelvet = makeMat('mat_stanchion_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matFelt = makeMat('mat_stanchion_felt', 'primary_surface', {
    color: pal.felt,
    roughness: 0.88,
    metalness: 0.01,
    microTexture: true,
    microKind: 'cloth'
  });
  const matRubber = makeMat('mat_stanchion_rubber', 'stone_mineral', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_stanchion_glass', 'glass_clear', {
    color: '#DDF2FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.28,
    depthWrite: false
  });
  const matGlow = makeMat('mat_stanchion_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.12,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stanchion_metal) matByName.mat_stanchion_metal.color.set(p.metal);
    if (matByName.mat_stanchion_metal_dark) matByName.mat_stanchion_metal_dark.color.set(p.metalDark);
    if (matByName.mat_stanchion_velvet) matByName.mat_stanchion_velvet.color.set(p.velvet);
    if (matByName.mat_stanchion_felt) matByName.mat_stanchion_felt.color.set(p.felt);
    if (matByName.mat_stanchion_rubber) matByName.mat_stanchion_rubber.color.set(p.rubber);
    if (matByName.mat_stanchion_glow) {
      matByName.mat_stanchion_glow.color.set(gHex);
      setDayEmissive(matByName.mat_stanchion_glow, gHex, 0.12);
      setNightEmissive(matByName.mat_stanchion_glow, gHex, 1.45);
    }
  });

  const radialSeg = lodSeg(16, 10);

  const bumperGeo = makeLatheProfile([
    [0, 0],
    [L.rBase + 0.006 * S, 0],
    [L.rBase + 0.008 * S, 0.009 * S],
    [L.rBase + 0.003 * S, 0.016 * S],
    [0, 0.016 * S]
  ], radialSeg);

  const baseDomeGeo = makeLatheProfile([
    [0, 0.013 * S],
    [L.rBase, 0.013 * S],
    [L.rBase, 0.026 * S],
    [L.rBase * 0.91, 0.036 * S],
    [L.rBase * 0.72, 0.064 * S],
    [L.rBase * 0.44, 0.080 * S],
    [L.rShaft * 1.65, L.baseH],
    [0, L.baseH]
  ], radialSeg);

  const baseNeckGeo = makeLatheProfile([
    [0, L.baseH - 0.008 * S],
    [L.rShaft * 1.55, L.baseH - 0.008 * S],
    [L.rShaft * 1.68, L.baseH + 0.010 * S],
    [L.rShaft * 1.38, L.baseH + 0.024 * S],
    [L.rShaft * 1.18, L.baseH + 0.036 * S],
    [0, L.baseH + 0.036 * S]
  ], radialSeg);

  const shaftGeo = makeLatheProfile([
    [0, L.baseH + 0.020 * S],
    [L.rShaft * 1.06, L.baseH + 0.020 * S],
    [L.rShaft, 0.24 * S],
    [L.rShaft * 0.96, L.collarY - 0.04 * S],
    [L.rShaft * 1.02, L.collarY + 0.04 * S],
    [0, L.collarY + 0.04 * S]
  ], radialSeg);

  const midBandGeo = makeLatheProfile([
    [0, -0.026 * S],
    [L.rShaft * 1.18, -0.026 * S],
    [L.rShaft * 1.38, -0.012 * S],
    [L.rShaft * 1.44, 0],
    [L.rShaft * 1.38, 0.012 * S],
    [L.rShaft * 1.18, 0.026 * S],
    [0, 0.026 * S]
  ], radialSeg);

  const collarGeo = makeLatheProfile([
    [0, -0.036 * S],
    [L.rShaft * 1.24, -0.036 * S],
    [L.rCollar, -0.020 * S],
    [L.rCollar * 1.06, 0],
    [L.rCollar, 0.020 * S],
    [L.rShaft * 1.26, 0.036 * S],
    [0, 0.036 * S]
  ], radialSeg);

  const finialGeo = makeLatheProfile([
    [0, 0],
    [L.rShaft * 1.24, 0],
    [L.rShaft * 1.12, 0.018 * S],
    [L.rFinial * 0.62, 0.032 * S],
    [L.rFinial, 0.068 * S],
    [L.rFinial * 0.94, 0.098 * S],
    [L.rFinial * 0.56, 0.118 * S],
    [L.rFinial * 0.22, 0.128 * S],
    [0, 0.132 * S]
  ], radialSeg);

  const loopGeo = new THREE.TorusGeometry(L.rLoop, L.rLoopTube, 8, lodSeg(14, 10));
  const uplightGeo = new THREE.TorusGeometry(L.rBase * 0.93, 0.0055 * S, 8, lodSeg(20, 12));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);

  const postGroups = { l: makeGroup('stanchion_post_l'), r: makeGroup('stanchion_post_r') };

  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const px = sgn * L.halfSpan;
    const pGrp = postGroups[tag];
    pGrp.position.set(px, 0, 0);
    animGroup.add(pGrp);

    const bumper = markNamedPart(makeMesh(`stanchion_bumper_${tag}`, bumperGeo, matRubber));
    const baseDome = markNamedPart(makeMesh(`stanchion_base_${tag}`, baseDomeGeo, matMetal));
    const baseNeck = makeMesh(`stanchion_base_neck_${tag}`, baseNeckGeo, matMetalDark);
    const uplight = makeMesh(`stanchion_uplight_${tag}`, uplightGeo, matGlow, false);
    uplight.rotation.x = Math.PI * 0.5;
    uplight.position.set(0, 0.034 * S, 0);

    const shaft = markNamedPart(makeMesh(`stanchion_shaft_${tag}`, shaftGeo, matMetal));
    const midBand = makeMesh(`stanchion_mid_band_${tag}`, midBandGeo, matMetalDark);
    midBand.position.set(0, L.lowerCollarY, 0);

    const collar = markNamedPart(makeMesh(`stanchion_collar_${tag}`, collarGeo, matMetal));
    collar.position.set(0, L.collarY, 0);

    pGrp.add(bumper, baseDome, baseNeck, uplight, shaft, midBand, collar);

    for (let li = 0; li < 4; li++) {
      const ang = (li * Math.PI) * 0.5;
      const loopMesh = makeMesh(`stanchion_loop_${tag}_${li}`, loopGeo, matMetal);
      const rRing = L.rCollar + L.rLoop * 0.58;
      loopMesh.position.set(Math.cos(ang) * rRing, L.collarY, Math.sin(ang) * rRing);
      loopMesh.rotation.y = -ang + Math.PI * 0.5;
      pGrp.add(loopMesh);
    }

    if (L.isDoubleRope) {
      const innerSign = -sgn;
      const lowLoop = makeMesh(`stanchion_low_loop_${tag}`, loopGeo, matMetal);
      lowLoop.position.set(innerSign * (L.rShaft * 1.38 + L.rLoop * 0.55), L.lowerCollarY, 0);
      lowLoop.rotation.y = Math.PI * 0.5;
      pGrp.add(lowLoop);
    }

    if (tag === 'r' || !L.hasSignPlaque) {
      const finial = markNamedPart(makeMesh(`stanchion_finial_${tag}`, finialGeo, matMetal));
      finial.position.set(0, L.collarY + 0.032 * S, 0);
      pGrp.add(finial);
    }
  }

  bumperGeo.dispose();
  baseDomeGeo.dispose();
  baseNeckGeo.dispose();
  shaftGeo.dispose();
  midBandGeo.dispose();
  collarGeo.dispose();
  finialGeo.dispose();
  loopGeo.dispose();
  uplightGeo.dispose();

  const ropeGroup = makeGroup('velvet_rope_assembly');
  animGroup.add(ropeGroup);

  const ferruleGeo = makeLatheProfile([
    [0, -0.028 * S],
    [L.rRope * 1.14, -0.028 * S],
    [L.rRope * 1.24, -0.010 * S],
    [L.rRope * 1.18, 0.020 * S],
    [L.rRope * 0.92, 0.036 * S],
    [0, 0.038 * S]
  ], lodSeg(12, 8));
  const tasselRingGeo = makeLatheProfile([
    [0, -0.010 * S],
    [L.rRope * 1.28, -0.010 * S],
    [L.rRope * 1.34, 0],
    [L.rRope * 1.28, 0.010 * S],
    [0, 0.010 * S]
  ], lodSeg(12, 8));
  const claspBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.044 * S, 0.018 * S, 0.005 * S, 1, 2.5));
  const claspHookGeo = new THREE.TorusGeometry(0.016 * S, 0.005 * S, 8, lodSeg(12, 8));

  const ropeTiers = L.isDoubleRope
    ? [
        { key: 'upper', yAnchor: L.collarY, sag: L.ropeSag, rAnchor: L.rCollar + L.rLoop * 1.05 },
        { key: 'lower', yAnchor: L.lowerCollarY, sag: L.lowerRopeSag, rAnchor: L.rShaft * 1.38 + L.rLoop * 1.02 }
      ]
    : [
        { key: 'upper', yAnchor: L.collarY, sag: L.ropeSag, rAnchor: L.rCollar + L.rLoop * 1.05 }
      ];

  for (const tier of ropeTiers) {
    const xStart = -L.halfSpan + tier.rAnchor + 0.056 * S;
    const xEnd = L.halfSpan - tier.rAnchor - 0.056 * S;
    const sampleCount = 17;
    const pts = [];
    const radii = [];
    for (let i = 0; i < sampleCount; i++) {
      const t = i / (sampleCount - 1);
      const x = xStart + (xEnd - xStart) * t;
      const sagFactor = 4 * t * (1 - t);
      const y = tier.yAnchor - 0.018 * S - tier.sag * sagFactor;
      const zWave = Math.sin(t * Math.PI) * 0.004 * S;
      pts.push([x, y, zWave]);
      const endTaper = Math.sin(t * Math.PI);
      radii.push(L.rRope * (0.90 + 0.14 * endTaper));
    }

    const ropeGeo = makeTaperedTube(pts, radii, {
      tubularSeg: lodSeg(24, 14),
      radialSeg: lodSeg(10, 8),
      profile: 'round',
      capEnds: true
    });
    const ropeMesh = markNamedPart(makeMesh(`velvet_rope_${tier.key}`, ropeGeo, matVelvet));
    ropeGroup.add(ropeMesh);
    ropeGeo.dispose();

    for (const sgn of [-1, 1]) {
      const tag = sgn < 0 ? 'l' : 'r';
      const pEnd = sgn < 0 ? pts[0] : pts[pts.length - 1];
      const pNext = sgn < 0 ? pts[1] : pts[pts.length - 2];
      const dir = new THREE.Vector3(pEnd[0] - pNext[0], pEnd[1] - pNext[1], pEnd[2] - pNext[2]).normalize();
      const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);

      const ferrule = makeMesh(`rope_ferrule_${tier.key}_${tag}`, ferruleGeo, matMetal);
      ferrule.position.set(pEnd[0], pEnd[1], pEnd[2]);
      ferrule.quaternion.copy(quat);
      ropeGroup.add(ferrule);

      const tassel = makeMesh(`rope_collar_${tier.key}_${tag}`, tasselRingGeo, matMetalDark);
      tassel.position.set(
        pEnd[0] - dir.x * 0.022 * S,
        pEnd[1] - dir.y * 0.022 * S,
        pEnd[2] - dir.z * 0.022 * S
      );
      tassel.quaternion.copy(quat);
      ropeGroup.add(tassel);

      const claspBody = makeMesh(`rope_clasp_${tier.key}_${tag}`, claspBodyGeo, matMetal);
      claspBody.position.set(
        pEnd[0] + dir.x * 0.044 * S,
        pEnd[1] + dir.y * 0.044 * S,
        pEnd[2] + dir.z * 0.044 * S
      );
      claspBody.quaternion.copy(quat);
      ropeGroup.add(claspBody);

      const claspHook = makeMesh(`rope_hook_${tier.key}_${tag}`, claspHookGeo, matMetalDark);
      claspHook.position.set(
        sgn * (L.halfSpan - tier.rAnchor - 0.004 * S),
        tier.yAnchor - 0.006 * S,
        0
      );
      claspHook.rotation.x = Math.PI * 0.5;
      ropeGroup.add(claspHook);
    }
  }

  ferruleGeo.dispose();
  tasselRingGeo.dispose();
  claspBodyGeo.dispose();
  claspHookGeo.dispose();

  if (L.hasSignPlaque) {
    const plaqueGrp = postGroups.l;

    const stemGeo = makeLatheProfile([
      [0, L.collarY + 0.022 * S],
      [L.rShaft * 1.26, L.collarY + 0.022 * S],
      [L.rShaft * 1.05, L.collarY + 0.046 * S],
      [L.rShaft * 0.88, L.plaqueCenterY - L.plaqueH * 0.5 + 0.014 * S],
      [L.rShaft * 1.40, L.plaqueCenterY - L.plaqueH * 0.5 + 0.020 * S],
      [0, L.plaqueCenterY - L.plaqueH * 0.5 + 0.020 * S]
    ], lodSeg(12, 8));
    const plaqueStem = makeMesh('plaque_mount_stem', stemGeo, matMetal);
    plaqueGrp.add(plaqueStem);
    stemGeo.dispose();

    const frameGeo = bakeConvexEdgeHighlight(
      makeRecessedPanel(L.plaqueW, L.plaqueH, L.plaqueD, 0.022 * S, 0.010 * S, 0.006 * S, { upAxis: '+z' })
    );
    const plaqueFrame = markNamedPart(makeMesh('museum_sign_frame', frameGeo, matMetal));
    plaqueFrame.position.set(0, L.plaqueCenterY, 0);
    plaqueGrp.add(plaqueFrame);
    frameGeo.dispose();

    const backPlateGeo = makeRoundedBox(L.plaqueW - 0.032 * S, L.plaqueH - 0.032 * S, 0.008 * S, 0.003 * S, 1, 2.5);
    const backPlate = makeMesh('museum_sign_backplate', backPlateGeo, matMetalDark);
    backPlate.position.set(0, L.plaqueCenterY, -L.plaqueD * 0.5 - 0.002 * S);
    plaqueGrp.add(backPlate);
    backPlateGeo.dispose();

    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const screw = makeMesh(`plaque_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matMetal);
        screw.position.set(
          sx * (L.plaqueW * 0.5 - 0.030 * S),
          L.plaqueCenterY + sy * (L.plaqueH * 0.5 - 0.030 * S),
          -L.plaqueD * 0.5 - 0.005 * S
        );
        plaqueGrp.add(screw);
      }
    }

    const matSignDecal = makeCanvasDecal('mat_museum_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1E1A18';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(14, 14, w - 28, h - 28);
      ctx2d.strokeStyle = '#9E7836';
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(26, 26, w - 52, h - 52);

      ctx2d.fillStyle = '#E8C476';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.font = 'bold 34px Georgia, serif';
      ctx2d.fillText('ROYAL GALLERY', w * 0.5, h * 0.30, w - 80);

      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 3;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.24, h * 0.44);
      ctx2d.lineTo(w * 0.76, h * 0.44);
      ctx2d.stroke();

      ctx2d.fillStyle = '#F7EFE0';
      ctx2d.font = 'bold 30px sans-serif';
      ctx2d.fillText('PLEASE DO NOT', w * 0.5, h * 0.62, w - 80);
      ctx2d.fillText('TOUCH EXHIBITS', w * 0.5, h * 0.78, w - 80);
    }, {
      width: 512,
      height: 360,
      roughness: 0.42,
      metalness: 0.12,
      transparent: false
    });

    mountSurfaceDecal('museum_sign_face', plaqueFrame, matSignDecal, [L.plaqueW - 0.048 * S, L.plaqueH - 0.048 * S], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.010 * S,
      surfaceOffset: 0.003 * S,
      parent: plaqueGrp
    });

    const glassGeo = makeRoundedBox(L.plaqueW - 0.044 * S, L.plaqueH - 0.044 * S, 0.004 * S, 0.002 * S, 1, 2.5);
    const signGlass = makeMesh('museum_sign_glass', glassGeo, matGlass, false);
    signGlass.position.set(0, L.plaqueCenterY, L.plaqueD * 0.5 - 0.003 * S);
    plaqueGrp.add(signGlass);
    glassGeo.dispose();

    const matBackTag = makeCanvasDecal('mat_museum_back_tag', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#3B2E1E';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#E8C476';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.fillText('HALL 04 · CURATOR', w * 0.5, h * 0.5, w - 36);
    }, { width: 256, height: 96, roughness: 0.36, metalness: 0.25 });

    mountSurfaceDecal('museum_sign_rear_tag', backPlate, matBackTag, [L.plaqueW * 0.58, 0.052 * S], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: plaqueGrp
    });

    const lampY = L.plaqueCenterY + L.plaqueH * 0.5 + 0.036 * S;
    const lampZ = 0.052 * S;
    const lampBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW * 0.62, 0.018 * S, 0.024 * S, 0.006 * S, 1, 2.5));
    const lampBar = makeMesh('plaque_picture_light', lampBarGeo, matMetal);
    lampBar.position.set(0, lampY, lampZ);
    plaqueGrp.add(lampBar);
    lampBarGeo.dispose();

    const lampLedGeo = makeRoundedBox(L.plaqueW * 0.52, 0.006 * S, 0.010 * S, 0.002 * S, 1, 2.2);
    const lampLed = makeMesh('plaque_light_strip', lampLedGeo, matGlow, false);
    lampLed.position.set(0, lampY - 0.008 * S, lampZ);
    plaqueGrp.add(lampLed);
    lampLedGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `plaque_light_arm_${sx > 0 ? 'l' : 'r'}`,
        [sx * L.plaqueW * 0.22, L.plaqueCenterY + L.plaqueH * 0.5 - 0.004 * S, 0],
        [sx * L.plaqueW * 0.22, lampY, lampZ - 0.004 * S],
        0.0055 * S,
        matMetal,
        { parent: plaqueGrp, embed: 0.008 * S }
      );
    }
  }

  rivetGeo.dispose();

  const carpetPadGeo = makeRoundedBox(L.postSpan + L.rBase * 1.4, 0.006 * S, L.rBase * 1.35, 0.003 * S, 1, 2.4);
  const carpetPad = makeMesh('gallery_runner_trim', carpetPadGeo, matFelt);
  carpetPad.position.set(0, 0.003 * S, 0);
  animGroup.add(carpetPad);
  carpetPadGeo.dispose();

  addSocket('snap_left', animGroup, [-L.halfSpan - L.rCollar - L.rLoop * 1.1, L.collarY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pipe_port']
  });
  addSocket('snap_right', animGroup, [L.halfSpan + L.rCollar + L.rLoop * 1.1, L.collarY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pipe_port']
  });
  addSocket('front_entry', animGroup, [0, 0, L.rBase + 0.06 * S], [0, 0, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(postGroups.l, { name: 'col_stanchion_post_l', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(postGroups.r, { name: 'col_stanchion_post_r', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(ropeGroup, { name: 'col_velvet_rope_span', type: 'box', parentNode: animGroup, layer: 'prop' });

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