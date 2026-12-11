// Asset: jester_training_dummy | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Interactive medieval jester combat training dummy with recoil spring hinge,
// swinging crossbar arms, harlequin collar, target decals, and 2/3-prong belled jester cap.

export const meta = {
  id: 'jester_training_dummy',
  name: 'Jester Training Dummy',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trap_trigger', 'combat_target', 'customizable_colorway'],
  sceneTags: ['dungeon', 'medieval', 'jester', 'training', 'dummy', 'target', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left crossbar mount for hanging practice shields, bells, or targets',
    slot_2: 'Right crossbar mount for training batons, lanterns, or counterweights',
    top_stack: 'Crown mount above the jester cap for floating status icons or quest markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_harlequin',
      options: ['royal_harlequin', 'midnight_court', 'autumn_harvest']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    dummyHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.72,
      min: 1.35,
      max: 2.05,
      step: 0.05
    },
    hasPracticeGear: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    capProngs: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 3,
      step: 1
    },
    recoilTilt: {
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
      label: 'Royal Court Dummy',
      values: { colorway: 'royal_harlequin', accentColor: '', dummyHeight: 1.72, hasPracticeGear: true, capProngs: 3, recoilTilt: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Squire Practice Dummy',
      values: { colorway: 'autumn_harvest', accentColor: '', dummyHeight: 1.35, hasPracticeGear: false, capProngs: 2, recoilTilt: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Tournament Jester',
      values: { colorway: 'royal_harlequin', accentColor: '#FFCA3A', dummyHeight: 2.05, hasPracticeGear: true, capProngs: 3, recoilTilt: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Moonlit Arcane Dummy',
      values: { colorway: 'midnight_court', accentColor: '#00E5FF', dummyHeight: 1.75, hasPracticeGear: true, capProngs: 2, recoilTilt: 0.7, nightMode: true }
    },
    alt_silhouette: {
      label: 'Bare Straw Fool',
      values: { colorway: 'autumn_harvest', accentColor: '#FF9E2C', dummyHeight: 1.60, hasPracticeGear: false, capProngs: 3, recoilTilt: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'wooden_practice_sword',
    'archery_bullseye_target',
    'medieval_weapon_rack',
    'courtyard_iron_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeVinylHead, evalVinylHeadPoint, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_harlequin', 'midnight_court', 'autumn_harvest'], 'royal_harlequin');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const dummyHeight = clamp(options.dummyHeight, 1.35, 2.05, 1.72);
  const hasPracticeGear = options.hasPracticeGear !== undefined ? Boolean(options.hasPracticeGear) : true;
  const capProngs = clampInt(options.capProngs, 2, 3, 3);
  const recoilTilt = clamp(options.recoilTilt, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, dummyHeight, hasPracticeGear, capProngs, recoilTilt, nightMode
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
    royal_harlequin: {
      wood: '#8B5A32', woodDark: '#5E3B1F', burlap: '#D8BE94',
      clothA: '#C93B4B', clothB: '#2F6FD6', leather: '#5A3A22',
      iron: '#3E4652', brass: '#D4A24C', straw: '#E2C265', glow: '#FF9E2C'
    },
    midnight_court: {
      wood: '#5A4A42', woodDark: '#3A2E2B', burlap: '#C7B8A1',
      clothA: '#6E35B8', clothB: '#238A7B', leather: '#3B2D38',
      iron: '#2F3540', brass: '#D9B25F', straw: '#C9B16B', glow: '#00E5FF'
    },
    autumn_harvest: {
      wood: '#9C6B3F', woodDark: '#6E4726', burlap: '#DFC79C',
      clothA: '#C85A28', clothB: '#3B8C5A', leather: '#623F24',
      iron: '#444A52', brass: '#D9A044', straw: '#E8CA68', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_harlequin;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = dummyHeight / 1.72;
  const baseSpan = 0.72 * S;
  const beamW = 0.115 * S;
  const beamHX = 0.072 * S;
  const beamHZ = 0.084 * S;
  const plinthY = beamHZ - 0.014 * S;
  const plinthH = 0.105 * S;
  const rPlinthBot = 0.175 * S;
  const rPlinthTop = 0.132 * S;
  const plinthTopY = plinthY + plinthH;
  const hingeY = plinthTopY + 0.095 * S;
  const rSpring = 0.068 * S;
  const rPost = 0.044 * S;
  const torsoBotY = 0.31 * S;
  const torsoH = 0.56 * S;
  const rTorsoWaist = 0.158 * S;
  const rTorsoBelly = 0.208 * S;
  const rTorsoChest = 0.198 * S;
  const rTorsoShoulder = 0.145 * S;
  const armBarY = torsoBotY + torsoH * 0.72;
  const armBarSpan = 0.98 * S;
  const rArmBar = 0.032 * S;
  const rShield = 0.185 * S;
  const rBatonHead = 0.084 * S;
  const neckH = 0.095 * S;
  const headPivotY = torsoBotY + torsoH + neckH - 0.015 * S;
  const headH = 0.305 * S;
  const rBell = 0.028 * S;

  const L = strictLayout({
    S, baseSpan, beamW, beamHX, beamHZ, plinthY, plinthH, rPlinthBot, rPlinthTop, plinthTopY,
    hingeY, rSpring, rPost, torsoBotY, torsoH, rTorsoWaist, rTorsoBelly, rTorsoChest, rTorsoShoulder,
    armBarY, armBarSpan, rArmBar, rShield, rBatonHead, neckH, headPivotY, headH, rBell,
    hasPracticeGear, capProngs
  });

  const matWood = makeMat('mat_dummy_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_dummy_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.03, weathering: 'subtle'
  });
  const matBurlap = makeMat('mat_dummy_burlap', 'cloth_accent', {
    color: pal.burlap, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matClothA = makeMat('mat_jester_cloth_a', 'primary_surface', {
    color: pal.clothA, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matClothB = makeMat('mat_jester_cloth_b', 'cloth_accent', {
    color: pal.clothB, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_dummy_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.66, metalness: 0.04, microKind: 'leather'
  });
  const matStraw = makeMat('mat_dummy_straw', 'organic_skin', {
    color: pal.straw, roughness: 0.88, metalness: 0.01, microKind: 'woven_basket'
  });
  const matIron = makeMat('mat_dummy_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_dummy_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBlush = makeMat('mat_jester_blush', 'organic_skin', {
    color: '#FF7E75', roughness: 0.44, metalness: 0.02
  });
  const matGlow = makeMat('mat_jester_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_harlequin;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_dummy_wood) matByName.mat_dummy_wood.color.set(p.wood);
    if (matByName.mat_dummy_wood_dark) matByName.mat_dummy_wood_dark.color.set(p.woodDark);
    if (matByName.mat_dummy_burlap) matByName.mat_dummy_burlap.color.set(p.burlap);
    if (matByName.mat_jester_cloth_a) matByName.mat_jester_cloth_a.color.set(p.clothA);
    if (matByName.mat_jester_cloth_b) matByName.mat_jester_cloth_b.color.set(p.clothB);
    if (matByName.mat_dummy_leather) matByName.mat_dummy_leather.color.set(p.leather);
    if (matByName.mat_dummy_straw) matByName.mat_dummy_straw.color.set(p.straw);
    if (matByName.mat_dummy_iron) matByName.mat_dummy_iron.color.set(p.iron);
    if (matByName.mat_dummy_brass) matByName.mat_dummy_brass.color.set(p.brass);
    if (matByName.mat_jester_glow) {
      matByName.mat_jester_glow.color.set(gHex);
      setDayEmissive(matByName.mat_jester_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_jester_glow, gHex, 1.35);
    }
  });

  // ---- 1. Weighted Cross-Timber Base & Recoil Coil Spring (Stationary on Floor) ----
  const beamXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseSpan, L.beamHX, L.beamW, 0.014 * S, 2, 2.4));
  const beamX = markNamedPart(makeMesh('base_beam_x', beamXGeo, matWood));
  beamX.position.set(0, L.beamHX * 0.5, 0);
  animGroup.add(beamX);
  beamXGeo.dispose();

  const beamZGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW - 0.008 * S, L.beamHZ, L.baseSpan, 0.014 * S, 2, 2.4));
  const beamZ = markNamedPart(makeMesh('base_beam_z', beamZGeo, matWoodDark));
  beamZ.position.set(0, L.beamHZ * 0.5, 0);
  animGroup.add(beamZ);
  beamZGeo.dispose();

  const capXGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.beamHX + 0.014 * S, L.beamW + 0.016 * S, 0.010 * S, 1, 2.8));
  const capZGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW + 0.008 * S, L.beamHZ + 0.014 * S, 0.068 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);

  for (const sgn of [-1, 1]) {
    const tagX = sgn > 0 ? 'l' : 'r';
    const capX = makeMesh(`base_cap_${tagX}`, capXGeo, matIron);
    capX.position.set(sgn * (L.baseSpan * 0.5 - 0.022 * S), L.beamHX * 0.5 + 0.004 * S, 0);
    animGroup.add(capX);
    const rivX = makeMesh(`base_rivet_${tagX}`, rivetGeo, matBrass);
    rivX.position.set(sgn * (L.baseSpan * 0.5 - 0.022 * S), L.beamHX + 0.012 * S, 0);
    animGroup.add(rivX);

    const tagZ = sgn > 0 ? 'f' : 'b';
    const capZ = makeMesh(`base_cap_${tagZ}`, capZGeo, matIron);
    capZ.position.set(0, L.beamHZ * 0.5 + 0.004 * S, sgn * (L.baseSpan * 0.5 - 0.022 * S));
    animGroup.add(capZ);
    const rivZ = makeMesh(`base_rivet_${tagZ}`, rivetGeo, matBrass);
    rivZ.position.set(0, L.beamHZ + 0.012 * S, sgn * (L.baseSpan * 0.5 - 0.022 * S));
    animGroup.add(rivZ);
  }
  capXGeo.dispose();
  capZGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rPlinthBot, 0], [L.rPlinthBot, 0.028 * S],
    [L.rPlinthTop * 1.12, 0.068 * S], [L.rPlinthTop, L.plinthH], [0, L.plinthH]
  ], 10, null, 28));
  const plinthMesh = markNamedPart(makeMesh('base_plinth', plinthGeo, matIron));
  plinthMesh.position.set(0, L.plinthY, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const braceDirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  for (let i = 0; i < braceDirs.length; i++) {
    const [dx, dz] = braceDirs[i];
    const pFoot = [dx * (L.baseSpan * 0.38), (dx !== 0 ? L.beamHX : L.beamHZ) * 0.72, dz * (L.baseSpan * 0.38)];
    const pTop = [dx * (L.rPlinthTop * 0.78), L.plinthTopY - 0.018 * S, dz * (L.rPlinthTop * 0.78)];
    makeStrutBetween(`base_brace_${i + 1}`, pFoot, pTop, 0.018 * S, matIron, { embed: 0.020 * S, radialSeg: 8, parent: animGroup });
  }

  const springPts = [];
  const springTurns = 3.25;
  const springSamples = 36;
  const springY0 = L.plinthTopY - 0.012 * S;
  const springY1 = L.hingeY + 0.026 * S;
  for (let i = 0; i <= springSamples; i++) {
    const t = i / springSamples;
    const ang = t * Math.PI * 2 * springTurns;
    springPts.push([Math.cos(ang) * L.rSpring, springY0 + t * (springY1 - springY0), Math.sin(ang) * L.rSpring]);
  }
  const springGeo = makeTaperedTube(springPts, 0.0145 * S, 36, 8, { capEnds: true });
  const springMesh = markNamedPart(makeMesh('recoil_spring', springGeo, matIron));
  animGroup.add(springMesh);
  springGeo.dispose();

  const springCoreGeo = makeLatheProfile([
    [0, 0], [L.rPost * 0.85, 0], [L.rPost * 0.85, (springY1 - springY0) + 0.015 * S], [0, (springY1 - springY0) + 0.015 * S]
  ], 10);
  const springCore = makeMesh('recoil_spring_core', springCoreGeo, matWoodDark);
  springCore.position.set(0, springY0, 0);
  animGroup.add(springCore);
  springCoreGeo.dispose();

  // ---- 2. Articulated Recoil Hinge (`lever_pivot` -> `lever_offset`) ----
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hingeY, 0], {
    role: 'dummy_recoil_hinge',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-36, 36], z: [-28, 28] },
    defaultOpenRatio: recoilTilt
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_recoil_offset', {
    rot: [-recoilTilt * 0.42, 0, recoilTilt * 0.14]
  });

  const postTotalH = L.headPivotY + 0.04 * S;
  const postGeo = makeLatheProfile([
    [0, -0.02 * S], [L.rSpring * 1.15, -0.02 * S], [L.rSpring * 1.15, 0.032 * S],
    [L.rPost * 1.12, 0.06 * S], [L.rPost, L.torsoBotY + 0.04 * S],
    [L.rPost * 0.88, postTotalH], [0, postTotalH]
  ], 12);
  const postMesh = markNamedPart(makeMesh('dummy_center_post', postGeo, matWood));
  leverOffset.add(postMesh);
  postGeo.dispose();

  const postRingGeo = new THREE.TorusGeometry(L.rPost * 1.18, 0.012 * S, 8, 16);
  const postRing = makeMesh('post_lower_ferrule', postRingGeo, matBrass);
  postRing.rotation.x = Math.PI / 2;
  postRing.position.set(0, L.torsoBotY * 0.52, 0);
  leverOffset.add(postRing);
  postRingGeo.dispose();

  // Stuffed Burlap Torso Sack
  const torsoGeo = makeLatheProfile([
    [0, 0], [L.rPost * 1.15, 0], [L.rTorsoWaist * 0.88, L.torsoH * 0.08],
    [L.rTorsoWaist, L.torsoH * 0.22], [L.rTorsoBelly, L.torsoH * 0.46],
    [L.rTorsoChest, L.torsoH * 0.74], [L.rTorsoShoulder, L.torsoH * 0.92],
    [L.rPost * 1.25, L.torsoH], [0, L.torsoH]
  ], 18);
  const torsoMesh = markNamedPart(makeMesh('dummy_torso', torsoGeo, matBurlap));
  torsoMesh.position.set(0, L.torsoBotY, 0);
  leverOffset.add(torsoMesh);
  torsoGeo.dispose();

  // Harlequin Chest Vest Panels (Asymmetric Alternating Left/Right Color Accents)
  const vestPanelGeo = makeLatheProfile([
    [0, 0], [L.rTorsoWaist * 1.03, 0], [L.rTorsoBelly * 1.03, L.torsoH * 0.34],
    [L.rTorsoChest * 1.03, L.torsoH * 0.62], [L.rTorsoShoulder * 1.04, L.torsoH * 0.78], [0, L.torsoH * 0.78]
  ], 16);
  const vestBand = makeMesh('torso_harlequin_trim', vestPanelGeo, matClothA);
  vestBand.scale.set(1.0, 0.42, 1.0);
  vestBand.position.set(0, L.torsoBotY + L.torsoH * 0.06, 0);
  leverOffset.add(vestBand);
  vestPanelGeo.dispose();

  // Front Bullseye Target Decal (Circular, Clip-Safe)
  const matTargetDecal = makeCanvasDecal('mat_torso_target_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.46;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, rOuter * 0.76, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, rOuter * 0.52, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, rOuter * 0.28, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.strokeStyle = '#3A281A';
    ctx2d.lineWidth = 6;
    ctx2d.setLineDash([12, 8]);
    ctx2d.beginPath(); ctx2d.arc(cx, cy, rOuter * 0.92, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.setLineDash([]);
  }, { size: 256, clipCircle: true, roughness: 0.62, metalness: 0.04 });

  mountSurfaceDecal('torso_front_target', torsoMesh, matTargetDecal, [0.23 * S, 0.23 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.045 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: leverOffset
  });

  // Back-3/4 Polish: Crossed Leather Lacing & Stitched Patch
  for (let i = 0; i < 3; i++) {
    const yA = L.torsoBotY + L.torsoH * (0.34 + i * 0.14);
    const yB = yA + L.torsoH * 0.10;
    const zBack = -(L.rTorsoBelly - 0.012 * S);
    makeStrutBetween(`back_lace_a_${i + 1}`, [-0.055 * S, yA, zBack], [0.055 * S, yB, zBack], 0.008 * S, matLeather, { embed: 0.012 * S, radialSeg: 6, parent: leverOffset });
    makeStrutBetween(`back_lace_b_${i + 1}`, [0.055 * S, yA, zBack], [-0.055 * S, yB, zBack], 0.008 * S, matLeather, { embed: 0.012 * S, radialSeg: 6, parent: leverOffset });
  }

  // Cinched Leather Waist Belt, Brass Buckle & Asymmetric Straw/Pouch Accents
  const beltY = L.torsoBotY + L.torsoH * 0.24;
  const beltGeo = new THREE.TorusGeometry(L.rTorsoWaist + 0.018 * S, 0.024 * S, 10, 20);
  const beltMesh = markNamedPart(makeMesh('torso_waist_belt', beltGeo, matLeather));
  beltMesh.rotation.x = Math.PI / 2;
  beltMesh.position.set(0, beltY, 0);
  leverOffset.add(beltMesh);
  beltGeo.dispose();

  const buckleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.046 * S, 0.036 * S], [0.046 * S, 0.036 * S], [0.046 * S, -0.036 * S], [-0.046 * S, -0.036 * S]],
    0.020 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const buckleMesh = markNamedPart(makeMesh('waist_belt_buckle', buckleGeo, matBrass));
  buckleMesh.position.set(0, beltY, L.rTorsoWaist + 0.034 * S);
  leverOffset.add(buckleMesh);
  buckleGeo.dispose();

  const pouchGeo = makeSmoothBlob(0.056 * S, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.5, scaleX: 0.9, scaleY: 1.15, scaleZ: 0.72, seed: 11 });
  const pouchMesh = markNamedPart(makeMesh('waist_side_pouch', pouchGeo, matClothB));
  pouchMesh.position.set(-L.rTorsoWaist - 0.025 * S, beltY - 0.032 * S, 0.045 * S);
  pouchMesh.rotation.set(0.1, -0.25, 0.18);
  leverOffset.add(pouchMesh);
  pouchGeo.dispose();

  // Straw Wisps poking from bottom & right hip (Macro Organic Asymmetry)
  const strawWispSpecs = [
    [[0.07 * S, L.torsoBotY + 0.03 * S, 0.06 * S], [0.14 * S, L.torsoBotY - 0.06 * S, 0.11 * S]],
    [[-0.08 * S, L.torsoBotY + 0.02 * S, -0.05 * S], [-0.15 * S, L.torsoBotY - 0.07 * S, -0.09 * S]],
    [[0.12 * S, beltY + 0.01 * S, -0.08 * S], [0.21 * S, beltY - 0.03 * S, -0.14 * S]],
    [[-0.05 * S, L.torsoBotY + 0.04 * S, 0.09 * S], [-0.09 * S, L.torsoBotY - 0.05 * S, 0.16 * S]]
  ];
  for (let i = 0; i < strawWispSpecs.length; i++) {
    const [pA, pB] = strawWispSpecs[i];
    const strawGeo = makeTaperedTube([pA, pB], [0.016 * S, 0.004 * S], 6, 6, { capEnds: true });
    const strawMesh = makeMesh(`torso_straw_tuft_${i + 1}`, strawGeo, matStraw);
    leverOffset.add(strawMesh);
    strawGeo.dispose();
  }

  // Scalloped 6-Point Jester Collar Ruff with Jingle Bells
  const collarY = L.torsoBotY + L.torsoH * 0.94;
  const collarCount = 6;
  const petalGeo = makeBeveledExtrude(
    [[0, 0.045 * S], [0.062 * S, 0.015 * S], [0.042 * S, -0.115 * S], [0, -0.165 * S], [-0.042 * S, -0.115 * S], [-0.062 * S, 0.015 * S]],
    0.020 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  );
  const bellGeo = new THREE.SphereGeometry(L.rBell * 0.72, 10, 8);
  for (let i = 0; i < collarCount; i++) {
    const ang = (i / collarCount) * Math.PI * 2 + Math.PI / 6;
    const petalPivot = makeGroup(`collar_lobe_grp_${i + 1}`);
    petalPivot.position.set(Math.sin(ang) * L.rTorsoShoulder * 0.72, collarY, Math.cos(ang) * L.rTorsoShoulder * 0.72);
    petalPivot.rotation.set(0, ang, 0);
    const petal = makeMesh(`jester_collar_petal_${i + 1}`, petalGeo, i % 2 === 0 ? matClothA : matClothB);
    petal.rotation.x = -0.62;
    petal.position.set(0, -0.025 * S, 0.045 * S);
    petalPivot.add(petal);
    const colBell = makeMesh(`jester_collar_bell_${i + 1}`, bellGeo, matBrass);
    colBell.position.set(0, -0.138 * S, 0.145 * S);
    petalPivot.add(colBell);
    leverOffset.add(petalPivot);
  }
  petalGeo.dispose();
  bellGeo.dispose();

  // ---- 3. Swinging Crossbar Arms (`arm_bar_pivot` -> `arm_bar_offset`) ----
  const armBarPivot = markNamedPart(mountPivotAtLocal('arm_bar_pivot', leverOffset, [0, L.armBarY, 0], {
    role: 'crossbar_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-45, 45] }
  }));
  const armBarOffset = makeOffsetGroup(armBarPivot, 'arm_bar_twist_offset', {
    rot: [0, recoilTilt * 0.34, 0]
  });

  const crossbarGeo = makeLatheProfile([
    [0, -L.armBarSpan * 0.5], [L.rArmBar * 0.85, -L.armBarSpan * 0.5],
    [L.rArmBar, -L.armBarSpan * 0.42], [L.rArmBar * 1.15, 0],
    [L.rArmBar, L.armBarSpan * 0.42], [L.rArmBar * 0.85, L.armBarSpan * 0.5], [0, L.armBarSpan * 0.5]
  ], 12);
  const crossbarMesh = markNamedPart(makeMesh('arm_crossbar', crossbarGeo, matWood));
  crossbarMesh.rotation.z = -Math.PI / 2;
  armBarOffset.add(crossbarMesh);
  crossbarGeo.dispose();

  const armCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.095 * S, L.rTorsoChest * 2.08, 0.012 * S, 1, 2.8));
  const armCollar = makeMesh('arm_mount_collar', armCollarGeo, matIron);
  armBarOffset.add(armCollar);
  armCollarGeo.dispose();

  // Rope End-Wraps & Iron End-Caps on Crossbar
  const ropeWrapGeo = wrapRibbonOnSurface(L.rArmBar * 1.04, -0.055 * S, 0.055 * S, {
    turns: 4, samples: 44, thickness: 0.010 * S, width: 0.018 * S, embed: 0.003 * S, profile: 'round'
  });
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const wrap = makeMesh(`arm_rope_wrap_${tag}`, ropeWrapGeo, matStraw);
    wrap.rotation.z = -Math.PI / 2;
    wrap.position.set(sgn * (L.armBarSpan * 0.39), 0, 0);
    armBarOffset.add(wrap);

    const endCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rArmBar * 1.18, 0], [L.rArmBar * 1.24, 0.036 * S], [0, 0.052 * S]
    ], 10));
    const endCap = makeMesh(`arm_end_cap_${tag}`, endCapGeo, matBrass);
    endCap.rotation.z = sgn > 0 ? -Math.PI / 2 : Math.PI / 2;
    endCap.position.set(sgn * (L.armBarSpan * 0.47), 0, 0);
    armBarOffset.add(endCap);
    endCapGeo.dispose();
  }
  ropeWrapGeo.dispose();

  if (L.hasPracticeGear) {
    // Left Arm (+X): Hanging Jester Buckler Target Shield
    const shieldGroup = makeGroup('arm_shield_assembly');
    shieldGroup.position.set(L.armBarSpan * 0.41, -0.185 * S, 0.055 * S);
    armBarOffset.add(shieldGroup);

    const shieldGeo = makeLatheProfile([
      [0, -0.018 * S], [L.rShield * 0.92, -0.018 * S], [L.rShield, 0],
      [L.rShield * 0.96, 0.022 * S], [0, 0.032 * S]
    ], 18);
    const shieldMesh = markNamedPart(makeMesh('arm_practice_shield', shieldGeo, matWoodDark));
    shieldMesh.rotation.x = Math.PI / 2;
    shieldGroup.add(shieldMesh);
    shieldGeo.dispose();

    const shieldRimGeo = new THREE.TorusGeometry(L.rShield * 0.97, 0.016 * S, 8, 22);
    const shieldRim = makeMesh('arm_shield_rim', shieldRimGeo, matIron);
    shieldRim.position.set(0, 0, 0.008 * S);
    shieldGroup.add(shieldRim);
    shieldRimGeo.dispose();

    const shieldBossGeo = new THREE.SphereGeometry(0.042 * S, 10, 8);
    const shieldBoss = makeMesh('arm_shield_boss', shieldBossGeo, matBrass);
    shieldBoss.scale.set(1, 1, 0.55);
    shieldBoss.position.set(0, 0, 0.030 * S);
    shieldGroup.add(shieldBoss);
    shieldBossGeo.dispose();

    const matShieldDecal = makeCanvasDecal('mat_shield_harlequin_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const r = w * 0.48;
      const colors = ['#C93B4B', '#FFF6E5', '#2F6FD6', '#FFF6E5'];
      for (let q = 0; q < 4; q++) {
        ctx2d.fillStyle = colors[q];
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.arc(cx, cy, r, q * Math.PI * 0.5, (q + 1) * Math.PI * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
      }
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath(); ctx2d.arc(cx, cy, r * 0.88, 0, Math.PI * 2); ctx2d.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.58, metalness: 0.06 });

    mountSurfaceDecal('arm_shield_face_decal', shieldMesh, matShieldDecal, [L.rShield * 1.66, L.rShield * 1.66], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: shieldGroup
    });

    makeStrutBetween('shield_strap_l', [L.armBarSpan * 0.35, 0, 0], [L.armBarSpan * 0.36, -0.10 * S, 0.042 * S], 0.011 * S, matLeather, { embed: 0.015 * S, radialSeg: 6, parent: armBarOffset });
    makeStrutBetween('shield_strap_r', [L.armBarSpan * 0.46, 0, 0], [L.armBarSpan * 0.45, -0.10 * S, 0.042 * S], 0.011 * S, matLeather, { embed: 0.015 * S, radialSeg: 6, parent: armBarOffset });

    // Right Arm (-X): Counter-Weighted Padded Jester Bauble Baton
    const batonBase = [-L.armBarSpan * 0.44, 0, 0];
    const batonTip = [-L.armBarSpan * 0.52, 0.14 * S, 0.22 * S];
    makeStrutBetween('arm_baton_shaft', batonBase, batonTip, [0.022 * S, 0.016 * S], matWoodDark, { embed: 0.022 * S, radialSeg: 8, parent: armBarOffset });

    const batonHeadGeo = makeSmoothBlob(L.rBatonHead, { wSeg: 12, hSeg: 10, amp: 0.05, freq: 2.5, scaleX: 1.0, scaleY: 1.18, scaleZ: 1.0, seed: 23 });
    const batonHead = markNamedPart(makeMesh('arm_baton_pad', batonHeadGeo, matClothB));
    batonHead.position.set(batonTip[0], batonTip[1], batonTip[2]);
    armBarOffset.add(batonHead);
    batonHeadGeo.dispose();

    const batonBellGeo = new THREE.SphereGeometry(L.rBell * 0.85, 10, 8);
    const batonBell = makeMesh('arm_baton_bell', batonBellGeo, matBrass);
    batonBell.position.set(batonTip[0], batonTip[1] + L.rBatonHead * 1.12, batonTip[2] + 0.015 * S);
    armBarOffset.add(batonBell);
    batonBellGeo.dispose();
  }

  // ---- 4. Mocking Jester Head & 2/3-Pronged Belled Cap (`head_pivot` -> `head_offset`) ----
  const headPivot = markNamedPart(mountPivotAtLocal('head_pivot', leverOffset, [0, L.headPivotY, 0], {
    role: 'jester_head_bob',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-25, 25] }
  }));
  const headOffset = makeOffsetGroup(headPivot, 'head_bob_offset', {
    rot: [recoilTilt * 0.22, -recoilTilt * 0.18, -recoilTilt * 0.16]
  });

  const headCenterY = L.headH * 0.46;
  const headGeo = makeVinylHead(L.headH, 16);
  const headMesh = markNamedPart(makeMesh('dummy_head', headGeo, matBurlap));
  headMesh.position.set(0, headCenterY, 0);
  headOffset.add(headMesh);
  headGeo.dispose();

  // Button Eyes (with Glowing Night Runes), Cheek Blushes, Nose & Stitched Grin
  const pEyeL = evalVinylHeadPoint(L.headH, 26, 4, 0.004 * S);
  const pEyeR = evalVinylHeadPoint(L.headH, -26, 4, 0.004 * S);
  const eyeBtnGeo = new THREE.CylinderGeometry(0.030 * S, 0.032 * S, 0.014 * S, 12);
  const eyeGlowGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);

  for (const [sideTag, pt, angY] of [['l', pEyeL, 0.42], ['r', pEyeR, -0.42]]) {
    const eyeBtn = makeMesh(`jester_eye_button_${sideTag}`, eyeBtnGeo, matIron);
    eyeBtn.position.set(pt[0], headCenterY + pt[1], pt[2]);
    eyeBtn.rotation.set(Math.PI / 2, 0, -angY);
    headOffset.add(eyeBtn);

    const eyeGlow = makeMesh(`jester_eye_rune_${sideTag}`, eyeGlowGeo, matGlow, false);
    eyeGlow.position.set(pt[0] * 1.03, headCenterY + pt[1], pt[2] + 0.008 * S);
    headOffset.add(eyeGlow);
  }
  eyeBtnGeo.dispose();
  eyeGlowGeo.dispose();

  const nosePt = evalVinylHeadPoint(L.headH, 0, -6, 0.012 * S);
  const noseGeo = new THREE.SphereGeometry(0.024 * S, 10, 8);
  const noseMesh = makeMesh('jester_nose', noseGeo, matClothA);
  noseMesh.position.set(nosePt[0], headCenterY + nosePt[1], nosePt[2]);
  headOffset.add(noseMesh);
  noseGeo.dispose();

  const blushGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
  for (const [sideTag, az] of [['l', 44], ['r', -44]]) {
    const bp = evalVinylHeadPoint(L.headH, az, -14, 0.001 * S);
    const blush = makeMesh(`jester_cheek_${sideTag}`, blushGeo, matBlush, false);
    blush.scale.set(1.2, 0.72, 0.45);
    blush.position.set(bp[0], headCenterY + bp[1], bp[2]);
    headOffset.add(blush);
  }
  blushGeo.dispose();

  const grinPts = [];
  for (let i = 0; i <= 6; i++) {
    const u = i / 6;
    const az = -28 + u * 56;
    const el = -24 + Math.pow((u - 0.5) * 2, 2) * 8;
    const gp = evalVinylHeadPoint(L.headH, az, el, 0.004 * S);
    grinPts.push([gp[0], headCenterY + gp[1], gp[2]]);
  }
  const grinGeo = makeTaperedTube(grinPts, 0.0075 * S, 14, 6, { capEnds: true });
  const grinMesh = makeMesh('jester_stitched_grin', grinGeo, matWoodDark);
  headOffset.add(grinMesh);
  grinGeo.dispose();

  // Jester Skullcap Crown + Forehead Arcane Diamond Emblem
  const capBaseY = headCenterY + L.headH * 0.16;
  const rCap = L.headH * 0.49;
  const capDomeGeo = makeLatheProfile([
    [0, 0], [rCap, 0], [rCap * 1.04, 0.025 * S], [rCap * 0.94, 0.085 * S],
    [rCap * 0.65, 0.135 * S], [0, 0.155 * S]
  ], 16);
  const capDome = markNamedPart(makeMesh('jester_cap_crown', capDomeGeo, matClothA));
  capDome.position.set(0, capBaseY, -0.008 * S);
  headOffset.add(capDome);
  capDomeGeo.dispose();

  const capTrimGeo = new THREE.TorusGeometry(rCap * 1.01, 0.018 * S, 8, 20);
  const capTrim = makeMesh('jester_cap_band', capTrimGeo, matBrass);
  capTrim.rotation.x = Math.PI / 2;
  capTrim.position.set(0, capBaseY + 0.012 * S, -0.008 * S);
  headOffset.add(capTrim);
  capTrimGeo.dispose();

  const gemPt = evalVinylHeadPoint(L.headH, 0, 34, 0.024 * S);
  const foreheadGem = markNamedPart(makeMesh('jester_forehead_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0))), matGlow, false));
  foreheadGem.position.set(gemPt[0], headCenterY + gemPt[1], gemPt[2]);
  headOffset.add(foreheadGem);

  // 2 or 3 Curved Jester Cap Prongs + Chunky Brass Jingle Bells
  const prongSpecs = [
    {
      name: 'l',
      mat: matClothB,
      pts: [
        [0.035 * S, capBaseY + 0.085 * S, 0.0],
        [0.14 * S, capBaseY + 0.21 * S, 0.015 * S],
        [0.24 * S, capBaseY + 0.20 * S, 0.04 * S],
        [0.28 * S, capBaseY + 0.095 * S, 0.075 * S]
      ]
    },
    {
      name: 'r',
      mat: matClothA,
      pts: [
        [-0.035 * S, capBaseY + 0.085 * S, 0.0],
        [-0.14 * S, capBaseY + 0.22 * S, -0.015 * S],
        [-0.24 * S, capBaseY + 0.205 * S, 0.02 * S],
        [-0.28 * S, capBaseY + 0.10 * S, 0.055 * S]
      ]
    }
  ];
  if (L.capProngs >= 3) {
    prongSpecs.push({
      name: 'c',
      mat: matClothB,
      pts: [
        [0, capBaseY + 0.095 * S, -0.02 * S],
        [0.012 * S, capBaseY + 0.24 * S, -0.085 * S],
        [0.018 * S, capBaseY + 0.245 * S, -0.195 * S],
        [0.022 * S, capBaseY + 0.145 * S, -0.255 * S]
      ]
    });
  }

  const capBellGeo = new THREE.SphereGeometry(L.rBell, 10, 8);
  const capBellBandGeo = new THREE.TorusGeometry(L.rBell * 0.96, 0.0045 * S, 6, 12);
  for (let i = 0; i < prongSpecs.length; i++) {
    const spec = prongSpecs[i];
    const jitter = (rand() - 0.5) * 0.012 * S;
    const pts = spec.pts.map((p, idx) => idx === 0 ? p : [p[0] + jitter, p[1], p[2]]);
    const prongGeo = makeTaperedTube(pts, [0.056 * S, 0.044 * S, 0.028 * S, 0.012 * S], 16, 10, { capEnds: true });
    const prongMesh = markNamedPart(makeMesh(`jester_cap_prong_${spec.name}`, prongGeo, spec.mat));
    headOffset.add(prongMesh);
    prongGeo.dispose();

    const tip = pts[pts.length - 1];
    const bell = makeMesh(`jester_cap_bell_${spec.name}`, capBellGeo, matBrass);
    bell.position.set(tip[0], tip[1] - L.rBell * 0.65, tip[2]);
    headOffset.add(bell);

    const bellBand = makeMesh(`jester_cap_bell_band_${spec.name}`, capBellBandGeo, matIron);
    bellBand.rotation.x = Math.PI / 2;
    bellBand.position.set(tip[0], tip[1] - L.rBell * 0.65, tip[2]);
    headOffset.add(bellBand);
  }
  capBellGeo.dispose();
  capBellBandGeo.dispose();
  rivetGeo.dispose();

  // ---- 5. Standard Sockets & Colliders ----
  addSocket('slot_1', armBarOffset, [L.armBarSpan * 0.42, -0.05 * S, 0.06 * S], [0, 0, 0], {
    accepts: ['shield', 'prop_small', 'pickup']
  });
  addSocket('slot_2', armBarOffset, [-L.armBarSpan * 0.46, 0.04 * S, 0.04 * S], [0, 0, 0], {
    accepts: ['weapon_melee', 'prop_small', 'pickup']
  });
  addSocket('top_stack', headOffset, [0, capBaseY + 0.25 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small', 'pickup']
  });

  addAutoCollider([beamX, beamZ, plinthMesh], {
    name: 'col_dummy_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([torsoMesh, headMesh, crossbarMesh], {
    name: 'col_dummy_body',
    type: 'box',
    parentNode: leverOffset,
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