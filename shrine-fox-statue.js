// Asset: shrine_fox_statue | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'shrine_fox_statue',
  name: 'Shrine Fox Statue',
  pack: 'feudal_japan',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_shrine', 'night_glow', 'customizable_colorway'],
  sceneTags: ['feudal_japan', 'shrine', 'fox', 'kitsune', 'statue', 'inari', 'stone', 'vinyl_chibi'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front offering ledge in front of the shrine plinth for incense, coins, or small props',
    roof_mount: 'Upper spiritual aura anchor above the statue crown for floating talismans or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'moss_granite',
      options: ['moss_granite', 'sacred_jade', 'gilded_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plinthHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.38,
      max: 0.78,
      step: 0.05
    },
    tailStyle: {
      type: 'select',
      group: 'structure',
      default: 'single_plume',
      options: ['single_plume', 'three_tail']
    },
    hasLanternAndOffering: {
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
      label: 'Mossy Inari Guardian',
      values: { colorway: 'moss_granite', accentColor: '', plinthHeight: 0.54, tailStyle: 'single_plume', hasLanternAndOffering: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Roadside Fox Marker',
      values: { colorway: 'moss_granite', accentColor: '', plinthHeight: 0.38, tailStyle: 'single_plume', hasLanternAndOffering: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Three-Tail Kitsune',
      values: { colorway: 'gilded_obsidian', accentColor: '', plinthHeight: 0.78, tailStyle: 'three_tail', hasLanternAndOffering: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Spirit-Lit Jade Shrine',
      values: { colorway: 'sacred_jade', accentColor: '#00E5FF', plinthHeight: 0.58, tailStyle: 'three_tail', hasLanternAndOffering: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Jade Three-Tail',
      values: { colorway: 'sacred_jade', accentColor: '#FF9E2C', plinthHeight: 0.64, tailStyle: 'three_tail', hasLanternAndOffering: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'feudal_torii_gate',
    'stone_shrine_lantern',
    'shrine_offering_box',
    'sakura_shrine_tree'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferWorldTerrainRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeSubdividedSheet, makeSmoothBlob, makeFlaredRoof, makeFaceted,
    makeCreatureHeadLoft, evalCreatureHeadPoint, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['moss_granite', 'sacred_jade', 'gilded_obsidian'], 'moss_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plinthHeight = clamp(options.plinthHeight, 0.38, 0.78, 0.54);
  const tailStyle = pick(options.tailStyle, ['single_plume', 'three_tail'], 'single_plume');
  const hasLanternAndOffering = options.hasLanternAndOffering !== undefined ? Boolean(options.hasLanternAndOffering) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, plinthHeight, tailStyle, hasLanternAndOffering, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    moss_granite: {
      foxStone: '#9EA6AE',
      plinthStone: '#737B84',
      darkTrim: '#3E454E',
      bibCloth: '#C93B4B',
      rope: '#CBB183',
      moss: '#4F9A44',
      brass: '#D4A24C',
      paper: '#F7F2E8',
      glow: '#FF9E2C'
    },
    sacred_jade: {
      foxStone: '#6FB59A',
      plinthStone: '#4B5B5E',
      darkTrim: '#2D3A3E',
      bibCloth: '#D64550',
      rope: '#E0C78E',
      moss: '#3E8A56',
      brass: '#E2B659',
      paper: '#F4F7F2',
      glow: '#00E5FF'
    },
    gilded_obsidian: {
      foxStone: '#444B56',
      plinthStone: '#323740',
      darkTrim: '#20242B',
      bibCloth: '#A82638',
      rope: '#D4A24C',
      moss: '#467A48',
      brass: '#E8BC54',
      paper: '#F5EFE2',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.moss_granite;
  const glowHex = resolveHex(accentColor, pal.glow);

  const baseSlabH = 0.11 * S;
  const capSlabH = 0.095 * S;
  const plinthH = plinthHeight * S;
  const midShaftH = Math.max(0.16 * S, plinthH - baseSlabH - capSlabH);
  const foxBaseY = plinthH - 0.012 * S;

  const L = strictLayout({
    S,
    plinthH,
    baseSlabW: 1.08 * S,
    baseSlabH,
    baseSlabD: 1.14 * S,
    midShaftW: 0.84 * S,
    midShaftH,
    midShaftD: 0.90 * S,
    capSlabW: 0.96 * S,
    capSlabH,
    capSlabD: 1.02 * S,
    foxBaseY,
    headOriginY: foxBaseY + 0.86 * S,
    headOriginZ: 0.08 * S,
    lanternX: -0.34 * S,
    lanternZ: 0.34 * S,
    orbZ: 0.34 * S,
    rBell: 0.036 * S,
    rOrb: 0.068 * S
  });

  const matFoxStone = makeMat('mat_fox_stone', 'stone_mineral', {
    color: pal.foxStone,
    roughness: colorway === 'sacred_jade' ? 0.48 : 0.84,
    metalness: colorway === 'gilded_obsidian' ? 0.12 : 0.02,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matPlinth = makeMat('mat_plinth_stone', 'stone_mineral', {
    color: pal.plinthStone,
    roughness: 0.90,
    metalness: 0.02,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matDarkTrim = makeMat('mat_dark_trim', 'secondary_trim', {
    color: pal.darkTrim,
    roughness: 0.62,
    metalness: 0.08
  });
  const matBib = makeMat('mat_shrine_bib', 'cloth_accent', {
    color: pal.bibCloth,
    roughness: 0.82,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matRope = makeMat('mat_shimenawa_rope', 'secondary_trim', {
    color: pal.rope,
    roughness: 0.84,
    metalness: 0.02,
    microKind: 'woven_basket'
  });
  const matMoss = makeMat('mat_shrine_moss', 'primary_surface', {
    color: pal.moss,
    roughness: 0.88,
    metalness: 0.02
  });
  const matBrass = makeMat('mat_shrine_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matPaper = makeMat('mat_shide_paper', 'cloth_accent', {
    color: pal.paper,
    roughness: 0.78,
    metalness: 0.01
  });
  const matGlow = makeMat('mat_spirit_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.moss_granite;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_fox_stone) {
      matByName.mat_fox_stone.color.set(p.foxStone);
      setBasePbr(matByName.mat_fox_stone, {
        roughness: applied.colorway === 'sacred_jade' ? 0.48 : 0.84,
        metalness: applied.colorway === 'gilded_obsidian' ? 0.12 : 0.02
      });
    }
    if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.plinthStone);
    if (matByName.mat_dark_trim) matByName.mat_dark_trim.color.set(p.darkTrim);
    if (matByName.mat_shrine_bib) matByName.mat_shrine_bib.color.set(p.bibCloth);
    if (matByName.mat_shimenawa_rope) matByName.mat_shimenawa_rope.color.set(p.rope);
    if (matByName.mat_shrine_moss) matByName.mat_shrine_moss.color.set(p.moss);
    if (matByName.mat_shrine_brass) matByName.mat_shrine_brass.color.set(p.brass);
    if (matByName.mat_shide_paper) matByName.mat_shide_paper.color.set(p.paper);
    if (matByName.mat_spirit_glow) {
      matByName.mat_spirit_glow.color.set(gHex);
      setDayEmissive(matByName.mat_spirit_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_spirit_glow, gHex, 1.45);
    }
  });

  const plinthGroup = makeGroup('plinth_group');
  animGroup.add(plinthGroup);

  const baseSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseSlabW, L.baseSlabH, L.baseSlabD, 0.026 * S, 2, 2.45, 0.96));
  const baseSlab = markNamedPart(makeMesh('plinth_base', baseSlabGeo, matPlinth));
  baseSlab.position.set(0, L.baseSlabH * 0.5, 0);
  plinthGroup.add(baseSlab);
  baseSlabGeo.dispose();

  const midShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.midShaftW, L.midShaftH + 0.02 * S, L.midShaftD, 0.022 * S, 2, 2.45, 0.94));
  const midShaft = markNamedPart(makeMesh('plinth_shaft', midShaftGeo, matPlinth));
  midShaft.position.set(0, L.baseSlabH + L.midShaftH * 0.5, 0);
  plinthGroup.add(midShaft);
  midShaftGeo.dispose();

  const capSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capSlabW, L.capSlabH, L.capSlabD, 0.024 * S, 2, 2.45, 1.04));
  const capSlab = markNamedPart(makeMesh('plinth_cap', capSlabGeo, matPlinth));
  capSlab.position.set(0, L.plinthH - L.capSlabH * 0.5, 0);
  plinthGroup.add(capSlab);
  capSlabGeo.dispose();

  const cornerBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.042 * S, 0.10 * S, 0.012 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const boss = makeMesh(`plinth_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBossGeo, matDarkTrim);
      boss.position.set(sx * (L.baseSlabW * 0.44), L.baseSlabH + 0.016 * S, sz * (L.baseSlabD * 0.44));
      plinthGroup.add(boss);
    }
  }
  cornerBossGeo.dispose();

  const plaqueH = Math.min(L.midShaftH * 0.66, 0.22 * S);
  const midFrontZ = L.midShaftD * 0.5 * 0.97;
  const plaqueGeo = makeRecessedPanel(0.42 * S, plaqueH, 0.055 * S, 0.032 * S, 0.022 * S, 0.008 * S, { face: '+z' });
  const plaqueMesh = markNamedPart(makeMesh('plinth_front_plaque', plaqueGeo, matDarkTrim));
  plaqueMesh.position.set(0, L.baseSlabH + L.midShaftH * 0.50, midFrontZ + 0.014 * S);
  plinthGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_shrine_crest_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: '#2E343C',
      primaryColor: '#E2B659',
      accentColor: '#C93B4B'
    });
  }, { width: 512, height: 512, roughness: 0.42, metalness: 0.18 });
  mountSurfaceDecal('plinth_crest_decal', plaqueMesh, matCrestDecal, [0.30 * S, plaqueH * 0.72], {
    face: '+z',
    insideRecess: true,
    surfaceOffset: 0.004 * S,
    parent: plinthGroup
  });

  const mossGeo = makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.8, scaleX: 1.35, scaleY: 0.42, scaleZ: 1.10, seed: 11 });
  for (const [mi, mx, my, mz, ms] of [
    [1, 0.38 * S, L.baseSlabH + 0.018 * S, 0.40 * S, 1.05],
    [2, -0.36 * S, L.baseSlabH + 0.016 * S, -0.39 * S, 0.95],
    [3, 0.34 * S, L.plinthH + 0.008 * S, -0.34 * S, 0.85]
  ]) {
    const moss = makeMesh(`plinth_moss_${mi}`, mossGeo, matMoss);
    moss.position.set(mx, my, mz);
    moss.scale.setScalar(ms);
    moss.rotation.y = (rand() - 0.5) * 1.4;
    plinthGroup.add(moss);
  }
  mossGeo.dispose();

  const foxGroup = makeGroup('fox_statue_group');
  animGroup.add(foxGroup);

  const torsoPath = [
    [0, L.foxBaseY + 0.03 * S, -0.14 * S],
    [0, L.foxBaseY + 0.16 * S, -0.11 * S],
    [0, L.foxBaseY + 0.36 * S, -0.04 * S],
    [0, L.foxBaseY + 0.56 * S, 0.03 * S],
    [0, L.foxBaseY + 0.72 * S, 0.07 * S],
    [0, L.foxBaseY + 0.78 * S, 0.08 * S]
  ];
  const torsoGeo = makeLoftSurface(torsoPath, [
    { t: 0.0, profile: 'circle', scaleX: 0.04 * S, scaleY: 0.04 * S },
    { t: 0.16, profile: 'circle', scaleX: 0.175 * S, scaleY: 0.195 * S },
    { t: 0.48, profile: 'circle', scaleX: 0.145 * S, scaleY: 0.160 * S },
    { t: 0.78, profile: 'circle', scaleX: 0.165 * S, scaleY: 0.172 * S },
    { t: 0.94, profile: 'circle', scaleX: 0.115 * S, scaleY: 0.115 * S },
    { t: 1.0, profile: 'circle', scaleX: 0.04 * S, scaleY: 0.04 * S }
  ], { tubularSeg: 16, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true });
  const foxTorso = markNamedPart(makeMesh('fox_torso', torsoGeo, matFoxStone));
  foxGroup.add(foxTorso);
  torsoGeo.dispose();

  const chestRuffGeo = makeSmoothBlob(0.145 * S, { wSeg: 12, hSeg: 10, amp: 0.07, freq: 3.0, scaleX: 1.15, scaleY: 1.05, scaleZ: 0.82, seed: 23 });
  const chestRuff = makeMesh('fox_chest_ruff', chestRuffGeo, matFoxStone);
  chestRuff.position.set(0, L.foxBaseY + 0.56 * S, 0.11 * S);
  foxGroup.add(chestRuff);
  chestRuffGeo.dispose();

  const haunchGeo = makeSmoothBlob(0.145 * S, { wSeg: 12, hSeg: 10, amp: 0.05, freq: 2.4, scaleX: 0.85, scaleY: 1.12, scaleZ: 1.24, seed: 31 });
  const rearPawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.068 * S, 0.155 * S, 0.022 * S, 2, 2.4));
  const frontPawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.064 * S, 0.132 * S, 0.020 * S, 2, 2.4));
  const toeGeo = new THREE.SphereGeometry(0.017 * S, 8, 6);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const haunch = markNamedPart(makeMesh(`fox_haunch_${tag}`, haunchGeo, matFoxStone));
    haunch.position.set(sgn * 0.145 * S, L.foxBaseY + 0.165 * S, -0.075 * S);
    haunch.rotation.set(0.18, sgn * 0.16, -sgn * 0.12);
    foxGroup.add(haunch);

    const rearPaw = makeMesh(`fox_rear_paw_${tag}`, rearPawGeo, matFoxStone);
    rearPaw.position.set(sgn * 0.168 * S, L.foxBaseY + 0.036 * S, 0.075 * S);
    rearPaw.rotation.y = sgn * 0.22;
    foxGroup.add(rearPaw);

    const forelegGeo = makeTaperedTube([
      [sgn * 0.115 * S, L.foxBaseY + 0.58 * S, 0.105 * S],
      [sgn * 0.108 * S, L.foxBaseY + 0.32 * S, 0.168 * S],
      [sgn * 0.098 * S, L.foxBaseY + 0.045 * S, 0.205 * S]
    ], [0.066 * S, 0.052 * S, 0.042 * S], 12, 10);
    const foreleg = markNamedPart(makeMesh(`fox_foreleg_${tag}`, forelegGeo, matFoxStone));
    foxGroup.add(foreleg);
    forelegGeo.dispose();

    const frontPaw = markNamedPart(makeMesh(`fox_front_paw_${tag}`, frontPawGeo, matFoxStone));
    frontPaw.position.set(sgn * 0.098 * S, L.foxBaseY + 0.034 * S, 0.238 * S);
    frontPaw.rotation.y = sgn * 0.08;
    foxGroup.add(frontPaw);

    for (const ti of [-1, 0, 1]) {
      const toe = makeMesh(`fox_front_toe_${tag}_${ti + 2}`, toeGeo, matFoxStone);
      toe.position.set(sgn * 0.098 * S + ti * 0.024 * S, L.foxBaseY + 0.024 * S, 0.298 * S - Math.abs(ti) * 0.008 * S);
      foxGroup.add(toe);
    }
  }
  haunchGeo.dispose(); rearPawGeo.dispose(); frontPawGeo.dispose(); toeGeo.dispose();

  const neckGeo = makeTaperedTube([
    [0, L.foxBaseY + 0.64 * S, 0.06 * S],
    [0, L.foxBaseY + 0.76 * S, 0.085 * S],
    [0, L.foxBaseY + 0.89 * S, 0.095 * S]
  ], [0.105 * S, 0.088 * S, 0.078 * S], 10, 12);
  const foxNeck = makeMesh('fox_neck', neckGeo, matFoxStone);
  foxGroup.add(foxNeck);
  neckGeo.dispose();

  const headSpec = {
    headProfile: 'canine_fox',
    headLen: 0.34 * S,
    craniumW: 0.22 * S,
    craniumH: 0.20 * S,
    snoutW: 0.095 * S,
    snoutH: 0.085 * S,
    snoutDrop: 0.012 * S,
    browRidge: 0.016 * S,
    cheekboneFlare: 0.024 * S
  };
  const headGroup = makeGroup('fox_head_group');
  headGroup.position.set(0, L.headOriginY, L.headOriginZ);
  headGroup.rotation.x = -0.05;
  foxGroup.add(headGroup);

  const headGeo = makeCreatureHeadLoft(headSpec);
  const headMesh = markNamedPart(makeMesh('fox_head', headGeo, matFoxStone));
  headGroup.add(headMesh);
  headGeo.dispose();

  const nosePt = evalCreatureHeadPoint(headSpec, 0.98, 0, 0.002 * S);
  const noseGeo = makeSmoothBlob(0.026 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.15, scaleY: 0.85, scaleZ: 0.95, seed: 41 });
  const noseMesh = makeMesh('fox_nose', noseGeo, matDarkTrim);
  noseMesh.position.set(nosePt[0], nosePt[1], nosePt[2]);
  headGroup.add(noseMesh);
  noseGeo.dispose();

  const earGeo = makeLoftSurface([
    [0, 0, 0],
    [0, 0.09 * S, 0.01 * S],
    [0, 0.18 * S, 0.015 * S],
    [0, 0.24 * S, 0.008 * S]
  ], [
    { t: 0.0, profile: 'd_trim', scaleX: 0.048 * S, scaleY: 0.056 * S },
    { t: 0.42, profile: 'd_trim', scaleX: 0.040 * S, scaleY: 0.048 * S },
    { t: 0.80, profile: 'd_trim', scaleX: 0.022 * S, scaleY: 0.026 * S },
    { t: 1.0, profile: 'circle', scaleX: 0.006 * S, scaleY: 0.006 * S }
  ], { tubularSeg: 10, radialSeg: 10, normalHint: [0, 0, 1], binormalHint: [1, 0, 0], smoothCapNormals: true });

  const earInnerGeo = makeLoftSurface([
    [0, 0.02 * S, 0.014 * S],
    [0, 0.11 * S, 0.022 * S],
    [0, 0.18 * S, 0.019 * S]
  ], [
    { t: 0.0, profile: 'circle', scaleX: 0.024 * S, scaleY: 0.010 * S },
    { t: 0.55, profile: 'circle', scaleX: 0.018 * S, scaleY: 0.008 * S },
    { t: 1.0, profile: 'circle', scaleX: 0.004 * S, scaleY: 0.004 * S }
  ], { tubularSeg: 8, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true });

  const eyeGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 0.65, scaleY: 0.52, scaleZ: 1.35, seed: 53 });
  const cheekGeo = makeTaperedTube([
    [0, 0, 0],
    [0.055 * S, -0.012 * S, -0.045 * S],
    [0.095 * S, -0.006 * S, -0.095 * S]
  ], [0.032 * S, 0.024 * S, 0.006 * S], 8, 8);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const earAnchor = evalCreatureHeadPoint(headSpec, 0.24, sgn * 44, -0.018 * S);
    const earMesh = markNamedPart(makeMesh(`fox_ear_${tag}`, earGeo, matFoxStone));
    earMesh.position.set(earAnchor[0], earAnchor[1], earAnchor[2]);
    earMesh.rotation.set(0.12, sgn * 0.24, -sgn * 0.20);
    headGroup.add(earMesh);

    const earInner = makeMesh(`fox_ear_inner_${tag}`, earInnerGeo, matBib);
    earInner.position.set(earAnchor[0], earAnchor[1], earAnchor[2]);
    earInner.rotation.set(0.12, sgn * 0.24, -sgn * 0.20);
    headGroup.add(earInner);

    const eyeAnchor = evalCreatureHeadPoint(headSpec, 0.55, sgn * 50, 0.002 * S);
    const eyeMesh = makeMesh(`fox_eye_${tag}`, eyeGeo, matGlow, false);
    eyeMesh.position.set(eyeAnchor[0], eyeAnchor[1], eyeAnchor[2]);
    eyeMesh.rotation.set(-0.08, sgn * 0.42, sgn * 0.26);
    headGroup.add(eyeMesh);

    const cheekAnchor = evalCreatureHeadPoint(headSpec, 0.34, sgn * 102, -0.012 * S);
    const cheekMesh = makeMesh(`fox_cheek_tuft_${tag}`, cheekGeo, matFoxStone);
    cheekMesh.position.set(cheekAnchor[0], cheekAnchor[1], cheekAnchor[2]);
    if (sgn < 0) cheekMesh.rotation.y = Math.PI;
    headGroup.add(cheekMesh);
  }
  earGeo.dispose(); earInnerGeo.dispose(); eyeGeo.dispose(); cheekGeo.dispose();

  const collarPts = [];
  const rCollar = 0.114 * S;
  for (let i = 0; i < 16; i++) {
    const ang = (i / 16) * Math.PI * 2;
    collarPts.push([
      Math.cos(ang) * rCollar,
      L.foxBaseY + 0.72 * S - Math.sin(ang) * 0.018 * S,
      0.08 * S + Math.sin(ang) * rCollar
    ]);
  }
  const collarGeo = makeTaperedTube(collarPts, 0.022 * S, 20, 10, { closed: true });
  const bibCollar = markNamedPart(makeMesh('shrine_bib_collar', collarGeo, matRope));
  foxGroup.add(bibCollar);
  collarGeo.dispose();

  const bibGeo = makeSubdividedSheet(0.23 * S, 0.27 * S, 0.016 * S, {
    segX: 10, segY: 8, topWidthRatio: 0.76, bottomWidthRatio: 0.96,
    curveZ: 0.028 * S, wrapCurvX: 1.85, pleatAmp: 0.006 * S, pleatCount: 3, centered: false
  });
  const bibMesh = markNamedPart(makeMesh('shrine_bib_front', bibGeo, matBib));
  bibMesh.position.set(0, L.foxBaseY + 0.70 * S, 0.215 * S);
  bibMesh.rotation.x = -0.14;
  foxGroup.add(bibMesh);
  bibGeo.dispose();

  const bellGeo = makeLatheProfile([
    [0, -L.rBell],
    [L.rBell * 0.68, -L.rBell * 0.82],
    [L.rBell, -L.rBell * 0.12],
    [L.rBell * 1.08, 0],
    [L.rBell, L.rBell * 0.12],
    [L.rBell * 0.62, L.rBell * 0.85],
    [0, L.rBell]
  ], 14);
  const bellMesh = markNamedPart(makeMesh('shrine_suzu_bell', bellGeo, matBrass));
  bellMesh.position.set(0, L.foxBaseY + 0.665 * S, 0.228 * S);
  foxGroup.add(bellMesh);
  bellGeo.dispose();

  const backKnotGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.35, scaleY: 0.92, scaleZ: 0.88, seed: 67 });
  const backKnot = makeMesh('shrine_bib_knot_back', backKnotGeo, matBib);
  backKnot.position.set(0, L.foxBaseY + 0.725 * S, -0.038 * S);
  foxGroup.add(backKnot);
  backKnotGeo.dispose();

  for (const sgn of [-1, 1]) {
    const ribGeo = makeTaperedTube([
      [0, L.foxBaseY + 0.72 * S, -0.042 * S],
      [sgn * 0.045 * S, L.foxBaseY + 0.62 * S, -0.095 * S],
      [sgn * 0.082 * S, L.foxBaseY + 0.50 * S, -0.125 * S]
    ], [0.018 * S, 0.022 * S, 0.016 * S], 8, 8, { profile: 'ribbon', aspect: 0.42, normalHint: [0, 0, -1] });
    const ribMesh = makeMesh(`shrine_bib_ribbon_${sgn > 0 ? 'l' : 'r'}`, ribGeo, matBib);
    foxGroup.add(ribMesh);
    ribGeo.dispose();
  }

  const mainTailGeo = makeTaperedTube([
    [0, L.foxBaseY + 0.13 * S, -0.14 * S],
    [0, L.foxBaseY + 0.18 * S, -0.32 * S],
    [0, L.foxBaseY + 0.48 * S, -0.38 * S],
    [0, L.foxBaseY + 0.82 * S, -0.30 * S],
    [0, L.foxBaseY + 1.04 * S, -0.19 * S],
    [0, L.foxBaseY + 1.12 * S, -0.11 * S]
  ], [0.068 * S, 0.112 * S, 0.148 * S, 0.125 * S, 0.065 * S, 0.018 * S], 18, 12);
  const mainTail = markNamedPart(makeMesh('fox_tail_main', mainTailGeo, matFoxStone));
  foxGroup.add(mainTail);
  mainTailGeo.dispose();

  if (tailStyle === 'three_tail') {
    const wispGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const sideTailGeo = makeTaperedTube([
        [sgn * 0.05 * S, L.foxBaseY + 0.14 * S, -0.14 * S],
        [sgn * 0.19 * S, L.foxBaseY + 0.22 * S, -0.28 * S],
        [sgn * 0.32 * S, L.foxBaseY + 0.50 * S, -0.30 * S],
        [sgn * 0.34 * S, L.foxBaseY + 0.78 * S, -0.22 * S],
        [sgn * 0.25 * S, L.foxBaseY + 0.94 * S, -0.14 * S]
      ], [0.054 * S, 0.092 * S, 0.118 * S, 0.095 * S, 0.018 * S], 16, 10);
      const sideTail = markNamedPart(makeMesh(`fox_tail_${tag}`, sideTailGeo, matFoxStone));
      foxGroup.add(sideTail);
      sideTailGeo.dispose();

      const wisp = makeMesh(`fox_tail_wisp_${tag}`, wispGeo, matGlow, false);
      wisp.position.set(sgn * 0.35 * S, L.foxBaseY + 0.80 * S, -0.18 * S);
      wisp.rotation.set(0.3, sgn * 0.5, 0.2);
      foxGroup.add(wisp);
    }
    wispGeo.dispose();
  }

  if (hasLanternAndOffering) {
    const offeringGroup = makeGroup('offering_and_lantern_group');
    animGroup.add(offeringGroup);

    const dishGeo = makeLatheProfile([
      [0, 0],
      [0.068 * S, 0],
      [0.092 * S, 0.028 * S],
      [0.082 * S, 0.044 * S],
      [0.048 * S, 0.024 * S],
      [0, 0.022 * S]
    ], 14);
    const dishMesh = markNamedPart(makeMesh('offering_lotus_dish', dishGeo, matBrass));
    dishMesh.position.set(0, L.foxBaseY + 0.008 * S, L.orbZ);
    offeringGroup.add(dishMesh);
    dishGeo.dispose();

    const orbGeo = makeLatheProfile([
      [0, 0],
      [L.rOrb * 0.78, L.rOrb * 0.22],
      [L.rOrb, L.rOrb * 0.78],
      [L.rOrb * 0.76, L.rOrb * 1.38],
      [L.rOrb * 0.32, L.rOrb * 1.85],
      [0, L.rOrb * 2.25]
    ], 14);
    const orbMesh = markNamedPart(makeMesh('sacred_hoju_orb', orbGeo, matGlow, false));
    orbMesh.position.set(0, L.foxBaseY + 0.026 * S, L.orbZ);
    offeringGroup.add(orbMesh);
    orbGeo.dispose();

    const lX = L.lanternX;
    const lZ = L.lanternZ;
    const lBaseY = L.foxBaseY + 0.008 * S;

    const lFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.045 * S, 0.18 * S, 0.012 * S, 1, 2.45));
    const lFoot = makeMesh('shrine_lantern_base', lFootGeo, matPlinth);
    lFoot.position.set(lX, lBaseY + 0.022 * S, lZ);
    offeringGroup.add(lFoot);
    lFootGeo.dispose();

    const lPostGeo = makeLatheProfile([
      [0, 0],
      [0.056 * S, 0],
      [0.042 * S, 0.04 * S],
      [0.038 * S, 0.14 * S],
      [0.058 * S, 0.18 * S],
      [0, 0.18 * S]
    ], 10);
    const lPost = makeMesh('shrine_lantern_post', lPostGeo, matPlinth);
    lPost.position.set(lX, lBaseY + 0.038 * S, lZ);
    offeringGroup.add(lPost);
    lPostGeo.dispose();

    const lCoreGeo = makeRoundedBox(0.105 * S, 0.115 * S, 0.105 * S, 0.012 * S, 1, 2.5);
    const lCore = markNamedPart(makeMesh('shrine_lantern_core', lCoreGeo, matGlow, false));
    lCore.position.set(lX, lBaseY + 0.268 * S, lZ);
    offeringGroup.add(lCore);
    lCoreGeo.dispose();

    const lPillarGeo = makeRoundedBox(0.022 * S, 0.125 * S, 0.022 * S, 0.005 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const lp = makeMesh(`shrine_lantern_pillar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lPillarGeo, matDarkTrim);
        lp.position.set(lX + sx * 0.052 * S, lBaseY + 0.268 * S, lZ + sz * 0.052 * S);
        offeringGroup.add(lp);
      }
    }
    lPillarGeo.dispose();

    const lRoofGeo = makeFlaredRoof(0.22 * S, 0.085 * S, 0.22 * S, 0.022 * S, 0.014 * S, { ridgeAxis: 'x' });
    const lRoof = markNamedPart(makeMesh('shrine_lantern_roof', lRoofGeo, matPlinth));
    lRoof.position.set(lX, lBaseY + 0.322 * S, lZ);
    offeringGroup.add(lRoof);
    lRoofGeo.dispose();

    const lFinialGeo = makeLatheProfile([
      [0, 0],
      [0.026 * S, 0.015 * S],
      [0.018 * S, 0.042 * S],
      [0, 0.065 * S]
    ], 10);
    const lFinial = makeMesh('shrine_lantern_finial', lFinialGeo, matBrass);
    lFinial.position.set(lX, lBaseY + 0.402 * S, lZ);
    offeringGroup.add(lFinial);
    lFinialGeo.dispose();

    const ropeY = L.plinthH - L.capSlabH - 0.018 * S;
    const rxHalf = L.midShaftW * 0.50 + 0.018 * S;
    const rzHalf = L.midShaftD * 0.50 + 0.018 * S;
    const shimeGeo = makeTaperedTube([
      [-rxHalf, ropeY, rzHalf],
      [0, ropeY - 0.016 * S, rzHalf + 0.016 * S],
      [rxHalf, ropeY, rzHalf],
      [rxHalf + 0.012 * S, ropeY - 0.012 * S, 0],
      [rxHalf, ropeY, -rzHalf],
      [0, ropeY - 0.012 * S, -rzHalf - 0.012 * S],
      [-rxHalf, ropeY, -rzHalf],
      [-rxHalf - 0.012 * S, ropeY - 0.012 * S, 0]
    ], 0.022 * S, 28, 8, { closed: true });
    const shimeMesh = markNamedPart(makeMesh('plinth_shimenawa_rope', shimeGeo, matRope));
    offeringGroup.add(shimeMesh);
    shimeGeo.dispose();

    const shidePts = [
      [-0.018 * S, 0],
      [0.018 * S, 0],
      [0.028 * S, -0.048 * S],
      [0.006 * S, -0.056 * S],
      [0.024 * S, -0.105 * S],
      [-0.006 * S, -0.125 * S],
      [-0.026 * S, -0.082 * S],
      [-0.004 * S, -0.068 * S],
      [-0.024 * S, -0.036 * S]
    ];
    const shideGeo = makeBeveledExtrude(shidePts, 0.008 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 });
    for (const [si, sx, sz, ry] of [
      [1, -0.24 * S, rzHalf + 0.024 * S, 0],
      [2, 0.24 * S, rzHalf + 0.024 * S, 0],
      [3, rxHalf + 0.024 * S, 0, Math.PI * 0.5],
      [4, -(rxHalf + 0.024 * S), 0, -Math.PI * 0.5]
    ]) {
      const shide = makeMesh(`plinth_shide_${si}`, shideGeo, matPaper);
      shide.position.set(sx, ropeY - 0.008 * S, sz);
      shide.rotation.y = ry;
      offeringGroup.add(shide);
    }
    shideGeo.dispose();
  }

  addSocket('front_entry', animGroup, [0, L.baseSlabH, L.baseSlabD * 0.5 + 0.16 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('roof_mount', animGroup, [0, L.headOriginY + 0.34 * S, L.headOriginZ], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(plinthGroup, {
    name: 'col_shrine_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider(foxGroup, {
    name: 'col_fox_sculpture',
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