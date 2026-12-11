// Asset: desert_amphora | Pack: arid_desert | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'desert_amphora',
  name: 'Desert Amphora',
  pack: 'arid_desert',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'desert_scatter', 'customizable_colorway', 'night_accent'],
  sceneTags: ['desert', 'amphora', 'pottery', 'terracotta', 'oasis', 'ruins', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top of amphora stopper or rim for stacking small desert lamps or scrolls',
    interior_socket: 'Inside amphora neck cavity for liquid VFX, sand, or hidden relics'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sunbaked_terracotta',
      options: ['sunbaked_terracotta', 'oasis_cobalt', 'obsidian_gilded']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    amphoraHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.72,
      max: 1.16,
      step: 0.04
    },
    bellyRatio: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.82,
      max: 1.22,
      step: 0.05
    },
    hasRopeAndSeal: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasMiniJarCluster: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Sunbaked Terracotta Amphora',
      values: { colorway: 'sunbaked_terracotta', accentColor: '', amphoraHeight: 0.92, bellyRatio: 1.0, hasRopeAndSeal: true, hasMiniJarCluster: true, nightMode: false }
    },
    compact_min: {
      label: 'Compact Travel Urn',
      values: { colorway: 'sunbaked_terracotta', accentColor: '', amphoraHeight: 0.72, bellyRatio: 0.85, hasRopeAndSeal: false, hasMiniJarCluster: false, nightMode: false }
    },
    grand_max: {
      label: 'Grand Oasis Storage Jar',
      values: { colorway: 'oasis_cobalt', accentColor: '', amphoraHeight: 1.16, bellyRatio: 1.20, hasRopeAndSeal: true, hasMiniJarCluster: true, nightMode: false }
    },
    night_or_state: {
      label: 'Starlight Sunstone Vessel',
      values: { colorway: 'obsidian_gilded', accentColor: '#00E5FF', amphoraHeight: 0.96, bellyRatio: 1.05, hasRopeAndSeal: true, hasMiniJarCluster: false, nightMode: true }
    },
    alt_silhouette: {
      label: 'Slender Bazaar Amphora',
      values: { colorway: 'oasis_cobalt', accentColor: '#FF9E2C', amphoraHeight: 1.08, bellyRatio: 0.82, hasRopeAndSeal: false, hasMiniJarCluster: true, nightMode: false }
    }
  },
  relatedAssets: [
    'sandstone_oasis_well',
    'desert_merchant_tent',
    'carved_scarab_obelisk',
    'woven_spice_baskets'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeCurvedPatch, makeFaceted, bakeConvexEdgeHighlight,
    wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sunbaked_terracotta', 'oasis_cobalt', 'obsidian_gilded'], 'sunbaked_terracotta');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const amphoraHeight = clamp(options.amphoraHeight, 0.72, 1.16, 0.92);
  const bellyRatio = clamp(options.bellyRatio, 0.82, 1.22, 1.0);
  const hasRopeAndSeal = options.hasRopeAndSeal !== undefined ? Boolean(options.hasRopeAndSeal) : true;
  const hasMiniJarCluster = options.hasMiniJarCluster !== undefined ? Boolean(options.hasMiniJarCluster) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, amphoraHeight, bellyRatio, hasRopeAndSeal, hasMiniJarCluster, nightMode
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    sunbaked_terracotta: {
      clay: '#C96E45',
      glaze: '#2F6F7E',
      sandstone: '#D6B682',
      sand: '#E2C285',
      rope: '#B8935B',
      linen: '#EFE4CE',
      cork: '#8C6239',
      brass: '#D4A24C',
      gem: '#FF9E2C'
    },
    oasis_cobalt: {
      clay: '#D89B6A',
      glaze: '#24589C',
      sandstone: '#CCB084',
      sand: '#E6CA94',
      rope: '#A9844F',
      linen: '#F5EDE0',
      cork: '#7F5936',
      brass: '#E0B454',
      gem: '#00E5FF'
    },
    obsidian_gilded: {
      clay: '#433D47',
      glaze: '#8E323C',
      sandstone: '#7B746E',
      sand: '#C9B184',
      rope: '#8D714B',
      linen: '#DDD1BE',
      cork: '#6A4C32',
      brass: '#E6B84C',
      gem: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sunbaked_terracotta;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = amphoraHeight / 0.92;
  const plinthH = 0.095 * S;
  const vesselBaseY = plinthH * 0.56;
  const vesselH = amphoraHeight - vesselBaseY;
  const rBelly = 0.235 * S * bellyRatio;
  const rShoulder = rBelly * 0.78;
  const rNeck = 0.088 * S * Math.min(1.08, Math.max(0.92, bellyRatio));
  const rRim = rNeck * 1.42;
  const rFoot = 0.082 * S;
  const rPlinth = Math.max(0.21 * S, rBelly * 0.88);
  const mouthTopY = vesselBaseY + vesselH;
  const stopperTopY = mouthTopY + 0.068 * S;

  const L = strictLayout({
    S,
    amphoraHeight,
    bellyRatio,
    plinthH,
    vesselBaseY,
    vesselH,
    rBelly,
    rShoulder,
    rNeck,
    rRim,
    rFoot,
    rPlinth,
    mouthTopY,
    stopperTopY,
    hasRopeAndSeal,
    hasMiniJarCluster
  });

  const matClay = makeMat('mat_amphora_clay', 'primary_surface', {
    color: pal.clay,
    roughness: 0.76,
    metalness: 0.02,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matGlaze = makeMat('mat_amphora_glaze', 'secondary_trim', {
    color: pal.glaze,
    roughness: 0.40,
    metalness: 0.06
  });
  const matSandstone = makeMat('mat_amphora_sandstone', 'stone_mineral', {
    color: pal.sandstone,
    roughness: 0.90,
    metalness: 0.02,
    weathering: 'subtle'
  });
  const matSand = makeMat('mat_amphora_sand', 'stone_mineral', {
    color: pal.sand,
    roughness: 0.92,
    metalness: 0.01
  });
  const matRope = makeMat('mat_amphora_rope', 'cloth_accent', {
    color: pal.rope,
    roughness: 0.84,
    metalness: 0.02,
    microKind: 'woven_basket'
  });
  const matLinen = makeMat('mat_amphora_linen', 'cloth_accent', {
    color: pal.linen,
    roughness: 0.82,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matCork = makeMat('mat_amphora_cork', 'wood_natural', {
    color: pal.cork,
    roughness: 0.82,
    metalness: 0.02,
    microKind: 'cork'
  });
  const matBrass = makeMat('mat_amphora_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGem = makeMat('mat_amphora_sunstone', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.14,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sunbaked_terracotta;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_amphora_clay) matByName.mat_amphora_clay.color.set(p.clay);
    if (matByName.mat_amphora_glaze) matByName.mat_amphora_glaze.color.set(p.glaze);
    if (matByName.mat_amphora_sandstone) matByName.mat_amphora_sandstone.color.set(p.sandstone);
    if (matByName.mat_amphora_sand) matByName.mat_amphora_sand.color.set(p.sand);
    if (matByName.mat_amphora_rope) matByName.mat_amphora_rope.color.set(p.rope);
    if (matByName.mat_amphora_linen) matByName.mat_amphora_linen.color.set(p.linen);
    if (matByName.mat_amphora_cork) matByName.mat_amphora_cork.color.set(p.cork);
    if (matByName.mat_amphora_brass) matByName.mat_amphora_brass.color.set(p.brass);
    if (matByName.mat_amphora_sunstone) {
      matByName.mat_amphora_sunstone.color.set(gHex);
      setDayEmissive(matByName.mat_amphora_sunstone, gHex, 0.18);
      setNightEmissive(matByName.mat_amphora_sunstone, gHex, 1.45);
    }
  });

  // 1. Sandstone Ring Cradle & Wind-Drifted Sand Base
  const plinthPairs = [
    [0, 0],
    [L.rPlinth * 1.04, 0],
    [L.rPlinth * 1.06, L.plinthH * 0.28],
    [L.rPlinth * 0.96, L.plinthH * 0.82],
    [L.rPlinth * 0.88, L.plinthH],
    [L.rFoot * 1.18, L.plinthH],
    [L.rFoot * 0.92, L.plinthH * 0.42],
    [0, L.plinthH * 0.36]
  ];
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile(plinthPairs, lodSeg(22, 12)));
  const plinthMesh = markNamedPart(makeMesh('amphora_sandstone_cradle', plinthGeo, matSandstone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const wedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.plinthH * 1.24, 0.084 * S, 0.014 * S, 2, 2.35, 0.88));
  const studGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (let wi = 0; wi < 3; wi++) {
    const ang = (wi * Math.PI * 2) / 3 + Math.PI / 6;
    const dist = L.rPlinth * 0.90;
    const wedge = makeMesh(`cradle_wedge_${wi + 1}`, wedgeGeo, matSandstone);
    wedge.position.set(Math.cos(ang) * dist, L.plinthH * 0.62, Math.sin(ang) * dist);
    wedge.rotation.set((rand() - 0.5) * 0.05, -ang + Math.PI * 0.5, (rand() - 0.5) * 0.05);
    animGroup.add(wedge);

    const stud = makeMesh(`cradle_brass_stud_${wi + 1}`, studGeo, matBrass);
    stud.position.set(Math.cos(ang) * (dist + 0.040 * S), L.plinthH * 0.72, Math.sin(ang) * (dist + 0.040 * S));
    animGroup.add(stud);
  }
  wedgeGeo.dispose();
  studGeo.dispose();

  const sandDriftGeo = makeSmoothBlob(L.rPlinth * 0.48, {
    wSeg: 10, hSeg: 7, amp: 0.14, freq: 2.6, scaleX: 1.45, scaleY: 0.36, scaleZ: 1.15, seed: 11
  });
  for (const [si, sx, sz, syRot] of [
    [1, L.rPlinth * 0.76, L.rPlinth * 0.52, 0.4],
    [2, -L.rPlinth * 0.78, -L.rPlinth * 0.42, 2.2]
  ]) {
    const drift = makeMesh(`sand_drift_${si}`, sandDriftGeo, matSand);
    drift.position.set(sx, L.plinthH * 0.34, sz);
    drift.rotation.y = syRot;
    animGroup.add(drift);
  }
  sandDriftGeo.dispose();

  // 2. Hero Amphora Vessel (Watertight Lathe Profile with Recessed Throat)
  const vesselProfile = [
    [0, 0],
    [L.rFoot * 0.78, 0.008 * S],
    [L.rFoot * 1.02, L.vesselH * 0.06],
    [L.rBelly * 0.54, L.vesselH * 0.16],
    [L.rBelly * 0.84, L.vesselH * 0.32],
    [L.rBelly * 1.00, L.vesselH * 0.50],
    [L.rBelly * 0.96, L.vesselH * 0.62],
    [L.rShoulder, L.vesselH * 0.73],
    [L.rNeck * 1.12, L.vesselH * 0.81],
    [L.rNeck, L.vesselH * 0.89],
    [L.rNeck * 1.08, L.vesselH * 0.94],
    [L.rRim, L.vesselH * 0.975],
    [L.rRim * 0.98, L.vesselH],
    [L.rNeck * 0.82, L.vesselH],
    [L.rNeck * 0.74, L.vesselH * 0.96],
    [L.rNeck * 0.72, L.vesselH * 0.82],
    [0, L.vesselH * 0.80]
  ];
  const outerProfile = vesselProfile.slice(0, 12);
  const evalAmphoraR = (worldY) => {
    const ly = worldY - L.vesselBaseY;
    if (ly <= outerProfile[0][1]) return outerProfile[0][0];
    for (let i = 0; i < outerProfile.length - 1; i++) {
      const [r0, y0] = outerProfile[i];
      const [r1, y1] = outerProfile[i + 1];
      if (ly <= y1) {
        const t = (ly - y0) / Math.max(1e-5, y1 - y0);
        return r0 + (r1 - r0) * t;
      }
    }
    return outerProfile[outerProfile.length - 1][0];
  };

  const amphoraGeo = makeLatheProfile(vesselProfile, lodSeg(26, 16));
  const amphoraBody = markNamedPart(makeMesh('amphora_body', amphoraGeo, matClay));
  amphoraBody.position.set(0, L.vesselBaseY, 0);
  animGroup.add(amphoraBody);
  amphoraGeo.dispose();

  // 3. Glazed Ceramic Collar Bands & Relief Rings
  const ringSpecs = [
    { name: 'glaze_rim_collar', y: L.vesselBaseY + L.vesselH * 0.955, rTube: 0.015 * S, mat: matGlaze },
    { name: 'glaze_shoulder_band', y: L.vesselBaseY + L.vesselH * 0.745, rTube: 0.018 * S, mat: matGlaze },
    { name: 'glaze_belly_band', y: L.vesselBaseY + L.vesselH * 0.455, rTube: 0.016 * S, mat: matGlaze },
    { name: 'brass_neck_ring', y: L.vesselBaseY + L.vesselH * 0.835, rTube: 0.011 * S, mat: matBrass }
  ];
  for (const rs of ringSpecs) {
    const rAtY = evalAmphoraR(rs.y) + rs.rTube * 0.35;
    const rGeo = new THREE.TorusGeometry(rAtY, rs.rTube, 8, lodSeg(26, 16));
    const rMesh = makeMesh(rs.name, rGeo, rs.mat);
    rMesh.rotation.x = Math.PI * 0.5;
    rMesh.position.set(0, rs.y, 0);
    animGroup.add(rMesh);
    rGeo.dispose();
  }

  // 4. Twin Sculpted Ceramic Loop Handles + Thumb Bosses
  const bossGeo = makeSmoothBlob(0.028 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.0, scaleY: 1.15, scaleZ: 1.25 });
  for (const [side, sgn] of [['l', 1], ['r', -1]]) {
    const yBot = L.vesselBaseY + L.vesselH * 0.66;
    const yMid = L.vesselBaseY + L.vesselH * 0.78;
    const yTop = L.vesselBaseY + L.vesselH * 0.915;
    const rBot = evalAmphoraR(yBot) - 0.016 * S;
    const rTop = evalAmphoraR(yTop) - 0.014 * S;
    const rPeak = Math.max(L.rBelly * 1.04, rBot + 0.088 * S);

    const handlePts = [
      [sgn * rBot, yBot, 0],
      [sgn * (rBot + 0.055 * S), yBot + 0.035 * S, 0],
      [sgn * rPeak, yMid, 0],
      [sgn * (rPeak * 0.88), yTop + 0.022 * S, 0],
      [sgn * (rTop + 0.036 * S), yTop + 0.014 * S, 0],
      [sgn * rTop, yTop, 0]
    ];
    const handleGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      handlePts,
      [0.024 * S, 0.021 * S, 0.019 * S, 0.018 * S, 0.019 * S, 0.022 * S],
      lodSeg(18, 12),
      lodSeg(10, 6),
      { profile: 'd_trim', aspect: 1.35, normalHint: [0, 0, 1] }
    ));
    const handleMesh = markNamedPart(makeMesh(`amphora_handle_${side}`, handleGeo, matClay));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const bossBot = makeMesh(`handle_boss_bot_${side}`, bossGeo, matGlaze);
    bossBot.position.set(sgn * (evalAmphoraR(yBot) - 0.004 * S), yBot, 0);
    const bossTop = makeMesh(`handle_boss_top_${side}`, bossGeo, matGlaze);
    bossTop.position.set(sgn * (evalAmphoraR(yTop) - 0.004 * S), yTop, 0);
    bossTop.scale.setScalar(0.82);
    animGroup.add(bossBot, bossTop);
  }
  bossGeo.dispose();

  // 5. Front Oasis Sunstone Medallion & 512px Civilization Motif Decals
  const gemY = L.vesselBaseY + L.vesselH * 0.745;
  const gemZ = evalAmphoraR(gemY) + 0.010 * S;
  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile(
    [[0, 0], [0.036 * S, 0], [0.038 * S, 0.012 * S], [0.028 * S, 0.022 * S], [0, 0.016 * S]],
    12
  ));
  const bezelMesh = markNamedPart(makeMesh('amphora_gem_bezel', bezelGeo, matBrass));
  bezelMesh.rotation.x = Math.PI * 0.5;
  bezelMesh.position.set(0, gemY, gemZ - 0.006 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const sunstoneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const sunstoneMesh = markNamedPart(makeMesh('amphora_sunstone_gem', sunstoneGeo, matGem, false));
  sunstoneMesh.position.set(0, gemY, gemZ + 0.012 * S);
  sunstoneMesh.scale.set(0.95, 1.18, 0.65);
  animGroup.add(sunstoneMesh);
  sunstoneGeo.dispose();

  const matFrontMotif = makeCanvasDecal('mat_amphora_front_motif', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
      bgColor: pal.glaze,
      primaryColor: pal.brass,
      accentColor: pal.linen
    });
  }, { width: 512, height: 512, roughness: 0.42, metalness: 0.16, clipCircle: true });
  mountSurfaceDecal('amphora_front_motif', amphoraBody, matFrontMotif, [L.rBelly * 0.92, L.rBelly * 0.92], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.065 * S],
    surfaceOffset: 0.006 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matRearStamp = makeCanvasDecal('mat_amphora_rear_stamp', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
      bgColor: pal.clay,
      primaryColor: pal.brass,
      accentColor: pal.glaze
    });
  }, { width: 256, height: 256, roughness: 0.56, metalness: 0.12, clipCircle: true });
  mountSurfaceDecal('amphora_rear_stamp', amphoraBody, matRearStamp, [L.rBelly * 0.68, L.rBelly * 0.68], {
    face: '-z',
    shape: 'circle',
    offsetUV: [0, 0.055 * S],
    surfaceOffset: 0.006 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 6. Structure Knob 1: Cork Stopper, Braided Rope Harness & Asymmetric Linen Cloth Seal
  if (hasRopeAndSeal) {
    const corkPairs = [
      [0, 0],
      [L.rNeck * 0.66, 0],
      [L.rNeck * 0.76, 0.055 * S],
      [L.rNeck * 0.88, 0.095 * S],
      [L.rNeck * 0.82, 0.118 * S],
      [0, 0.124 * S]
    ];
    const corkGeo = makeLatheProfile(corkPairs, lodSeg(18, 12));
    const corkMesh = markNamedPart(makeMesh('amphora_cork_stopper', corkGeo, matCork));
    corkMesh.position.set(0, L.mouthTopY - 0.056 * S, 0);
    animGroup.add(corkMesh);
    corkGeo.dispose();

    const neckRopeGeo = wrapRibbonOnSurface(evalAmphoraR, L.vesselBaseY + L.vesselH * 0.855, L.vesselBaseY + L.vesselH * 0.905, {
      turns: 2.5,
      samples: lodSeg(48, 28),
      thickness: 0.013 * S,
      width: 0.015 * S,
      embed: 0.004 * S,
      profile: 'round'
    });
    const neckRope = markNamedPart(makeMesh('amphora_neck_rope', neckRopeGeo, matRope));
    animGroup.add(neckRope);
    neckRopeGeo.dispose();

    const bellyRopeGeo = wrapRibbonOnSurface(evalAmphoraR, L.vesselBaseY + L.vesselH * 0.22, L.vesselBaseY + L.vesselH * 0.37, {
      turns: 2.0,
      samples: lodSeg(52, 30),
      thickness: 0.014 * S,
      width: 0.018 * S,
      embed: 0.004 * S,
      startDeg: 35,
      profile: 'strap'
    });
    const bellyRope = markNamedPart(makeMesh('amphora_belly_harness', bellyRopeGeo, matRope));
    animGroup.add(bellyRope);
    bellyRopeGeo.dispose();

    const drapeGeo = makeCurvedPatch(0.115 * S, 0.175 * S, 0.012 * S, 0.38, 0.22, { segX: 8, segY: 8, oval: 0.35 });
    const drapeY = L.vesselBaseY + L.vesselH * 0.805;
    const drapeAng = 0.62;
    const rDrape = evalAmphoraR(drapeY) + 0.014 * S;
    const drapeMesh = markNamedPart(makeMesh('amphora_linen_drape', drapeGeo, matLinen));
    drapeMesh.position.set(Math.sin(drapeAng) * rDrape, drapeY, Math.cos(drapeAng) * rDrape);
    drapeMesh.rotation.set(0.24, drapeAng, -0.10);
    animGroup.add(drapeMesh);
    drapeGeo.dispose();

    const sealGeo = bakeConvexEdgeHighlight(makeLatheProfile(
      [[0, 0], [0.028 * S, 0], [0.030 * S, 0.009 * S], [0.022 * S, 0.014 * S], [0, 0.014 * S]],
      12
    ));
    const sealMesh = makeMesh('amphora_wax_seal', sealGeo, matBrass);
    sealMesh.position.set(Math.sin(drapeAng) * (rDrape + 0.014 * S), drapeY + 0.038 * S, Math.cos(drapeAng) * (rDrape + 0.014 * S));
    sealMesh.rotation.set(Math.PI * 0.5 + 0.16, 0, -drapeAng);
    animGroup.add(sealMesh);
    sealGeo.dispose();
  }

  // 7. Structure Knob 2: Asymmetric Companion Mini Oil Juglet & Desert Pebbles
  if (hasMiniJarCluster) {
    const rJug = 0.095 * S;
    const jugH = 0.255 * S;
    const jugDist = L.rPlinth + rJug + 0.022 * S;
    const jugAng = -0.68;
    const jugX = Math.sin(jugAng) * jugDist;
    const jugZ = Math.cos(jugAng) * jugDist;

    const jugPairs = [
      [0, 0],
      [rJug * 0.56, 0],
      [rJug * 0.92, jugH * 0.28],
      [rJug, jugH * 0.52],
      [rJug * 0.68, jugH * 0.74],
      [rJug * 0.34, jugH * 0.86],
      [rJug * 0.48, jugH * 0.96],
      [rJug * 0.46, jugH],
      [rJug * 0.28, jugH],
      [rJug * 0.24, jugH * 0.86],
      [0, jugH * 0.84]
    ];
    const jugGeo = makeLatheProfile(jugPairs, lodSeg(18, 12));
    const jugMesh = markNamedPart(makeMesh('mini_oil_juglet', jugGeo, matGlaze));
    jugMesh.position.set(jugX, 0.004 * S, jugZ);
    jugMesh.rotation.set(0.04, 0.45, -0.04);
    animGroup.add(jugMesh);
    jugGeo.dispose();

    const jugHandlePts = [
      [jugX + rJug * 0.52, jugH * 0.68, jugZ],
      [jugX + rJug * 1.12, jugH * 0.78, jugZ],
      [jugX + rJug * 0.96, jugH * 0.92, jugZ],
      [jugX + rJug * 0.30, jugH * 0.90, jugZ]
    ];
    const jugHandleGeo = makeTaperedTube(jugHandlePts, 0.011 * S, 10, 6);
    const jugHandle = makeMesh('mini_juglet_handle', jugHandleGeo, matClay);
    animGroup.add(jugHandle);
    jugHandleGeo.dispose();

    const jugCorkGeo = makeLatheProfile([[0, 0], [rJug * 0.26, 0], [rJug * 0.34, 0.038 * S], [0, 0.042 * S]], 10);
    const jugCork = makeMesh('mini_juglet_cork', jugCorkGeo, matCork);
    jugCork.position.set(jugX, jugH * 0.88, jugZ);
    animGroup.add(jugCork);
    jugCorkGeo.dispose();

    const pebbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.042 * S, {
      wSeg: 7, hSeg: 5, amp: 0.16, scaleX: 1.3, scaleY: 0.58, scaleZ: 1.05, seed: 23
    })));
    for (const [pi, px, pz, pScale] of [
      [1, L.rPlinth + 0.065 * S, 0.09 * S, 1.0],
      [2, -L.rPlinth - 0.045 * S, -0.14 * S, 0.78]
    ]) {
      const peb = makeMesh(`desert_pebble_${pi}`, pebbleGeo, matSandstone);
      peb.position.set(px, 0.020 * S * pScale, pz);
      peb.scale.setScalar(pScale);
      peb.rotation.set(0.05 * pi, 1.1 * pi, -0.04 * pi);
      animGroup.add(peb);
    }
    pebbleGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, hasRopeAndSeal ? L.stopperTopY : L.mouthTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.mouthTopY - 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_desert_amphora',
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