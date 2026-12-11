// Asset: ceramic_wind_chime_lure | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Glazed ceramic furin wind chime lure on a curved lacquered stand with articulated sway yoke, harmonic chime tubes, and glowing resonator core.

export const meta = {
  id: 'ceramic_wind_chime_lure',
  name: 'Ceramic Wind Chime Lure',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'acoustic_lure', 'interactive_trigger', 'customizable_colorway'],
  sceneTags: ['lure', 'wind_chime', 'ceramic', 'trigger', 'stealth', 'shrine', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside ceramic bell cavity for glowing lure cores or acoustic VFX emitters',
    top_stack: 'Plinth center deck beneath the hanging chimes for small offerings or bait props',
    slot_1: 'Front-left ceramic bait dish for incense, herbs, or lure pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'celadon_jade',
      options: ['celadon_jade', 'indigo_porcelain', 'terracotta_shrine']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.95,
      min: 0.75,
      max: 1.20,
      step: 0.05
    },
    chimeCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    swayAmount: {
      type: 'number',
      group: 'state',
      default: 0.15,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      min: 0.70,
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Celadon Jade Lure',
      values: { colorway: 'celadon_jade', accentColor: '', standHeight: 0.95, chimeCount: 4, swayAmount: 0.15, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Terracotta Lure',
      values: { colorway: 'terracotta_shrine', accentColor: '', standHeight: 0.75, chimeCount: 3, swayAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Porcelain Chime',
      values: { colorway: 'indigo_porcelain', accentColor: '', standHeight: 1.20, chimeCount: 5, swayAmount: 0.45, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Resonant Lure',
      values: { colorway: 'indigo_porcelain', accentColor: '#00E5FF', standHeight: 1.00, chimeCount: 4, swayAmount: 0.65, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Five-Chime Shrine Lure',
      values: { colorway: 'terracotta_shrine', accentColor: '#FF9E2C', standHeight: 0.85, chimeCount: 5, swayAmount: 0.30, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'bamboo_tripwire_bell',
    'glazed_incense_brazier',
    'painted_paper_lantern',
    'stone_garden_offering_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['celadon_jade', 'indigo_porcelain', 'terracotta_shrine'], 'celadon_jade');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 0.75, 1.20, 0.95);
  const chimeCount = clampInt(options.chimeCount, 3, 5, 4);
  const swayAmount = clamp(options.swayAmount, 0.0, 1.0, 0.15);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.70, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, chimeCount, swayAmount, nightMode, scale: scaleVal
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
    celadon_jade: {
      ceramic: '#8CC5B4',
      glazeTrim: '#E8F3EC',
      wood: '#6E4726',
      stone: '#737B86',
      brass: '#D4A24C',
      cord: '#C93B4B',
      paper: '#FFF6E5',
      core: '#FF9E2C',
      ink: '#2A4E45'
    },
    indigo_porcelain: {
      ceramic: '#EEF4FA',
      glazeTrim: '#2F5FA8',
      wood: '#4B3222',
      stone: '#5E6673',
      brass: '#D8B15A',
      cord: '#2F6FD6',
      paper: '#F4F8FC',
      core: '#00E5FF',
      ink: '#1E3C72'
    },
    terracotta_shrine: {
      ceramic: '#C86747',
      glazeTrim: '#F3DFC1',
      wood: '#5C3820',
      stone: '#6B6662',
      brass: '#C9963E',
      cord: '#B8323F',
      paper: '#FFF1D6',
      core: '#FF9E2C',
      ink: '#6B2B1C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.celadon_jade;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const footH = 0.022 * S;
  const rFoot = 0.025 * S;
  const plinthH = 0.052 * S;
  const rPlinth = 0.178 * S;
  const plinthTopY = footH + plinthH;
  const deckH = 0.026 * S;
  const rDeck = 0.136 * S;
  const deckTopY = plinthTopY + deckH;
  const archTopY = standHeight * S;
  const postBaseZ = -0.076 * S;
  const chimeZ = 0.056 * S;
  const hookTipY = archTopY - 0.032 * S;
  const bellCrownY = -0.068 * S;
  const bellH = 0.132 * S;
  const bellRimY = bellCrownY - bellH;
  const rBell = 0.068 * S;
  const spreaderY = bellRimY - 0.024 * S;
  const rSpreader = 0.066 * S;
  const rChime = 0.0125 * S;
  const rPost = 0.019 * S;
  const rDish = 0.036 * S;
  const dishX = -0.068 * S;
  const dishZ = 0.046 * S;
  const cleatX = 0.072 * S;
  const cleatZ = -0.028 * S;

  const L = strictLayout({
    S, footH, rFoot, plinthH, rPlinth, plinthTopY, deckH, rDeck, deckTopY,
    archTopY, postBaseZ, chimeZ, hookTipY, bellCrownY, bellH, bellRimY, rBell,
    spreaderY, rSpreader, rChime, rPost, rDish, dishX, dishZ, cleatX, cleatZ
  });

  const matCeramic = makeMat('mat_chime_ceramic', 'primary_surface', {
    color: pal.ceramic,
    roughness: 0.36,
    metalness: 0.06,
    hdrClearcoat: 0.85,
    hdrClearcoatRoughness: 0.14,
    surfaceFinish: 'glossy',
    aoMode: 'warm'
  });
  const matGlazeTrim = makeMat('mat_chime_glaze_trim', 'secondary_trim', {
    color: pal.glazeTrim,
    roughness: 0.32,
    metalness: 0.08,
    hdrClearcoat: 0.90,
    hdrClearcoatRoughness: 0.12,
    surfaceFinish: 'glossy',
    aoMode: 'warm'
  });
  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_lure_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matCord = makeMat('mat_lure_cord', 'cloth_accent', {
    color: pal.cord,
    roughness: 0.82,
    metalness: 0.01,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matPaper = makeMat('mat_talisman_paper', 'cloth_accent', {
    color: pal.paper,
    roughness: 0.78,
    metalness: 0.01,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matCore = makeMat('mat_lure_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.celadon_jade;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_chime_ceramic) matByName.mat_chime_ceramic.color.set(p.ceramic);
    if (matByName.mat_chime_glaze_trim) matByName.mat_chime_glaze_trim.color.set(p.glazeTrim);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stone);
    if (matByName.mat_lure_brass) matByName.mat_lure_brass.color.set(p.brass);
    if (matByName.mat_lure_cord) matByName.mat_lure_cord.color.set(p.cord);
    if (matByName.mat_talisman_paper) matByName.mat_talisman_paper.color.set(p.paper);
    if (matByName.mat_lure_core) {
      matByName.mat_lure_core.color.set(cHex);
      setDayEmissive(matByName.mat_lure_core, cHex, 0.22);
      setNightEmissive(matByName.mat_lure_core, cHex, 1.40);
    }
  });

  const segMain = lodSeg(18, 12);
  const segSmall = lodSeg(12, 8);

  // 1. Grounded Plinth Base & Feet
  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rFoot * 0.85, 0], [L.rFoot, L.footH * 0.45], [L.rFoot * 0.78, L.footH], [0, L.footH]
  ], segSmall));
  for (const [idx, fx, fz] of [
    [1, -0.112 * S, 0.112 * S], [2, 0.112 * S, 0.112 * S],
    [3, -0.112 * S, -0.112 * S], [4, 0.112 * S, -0.112 * S]
  ]) {
    const foot = makeMesh(`lure_plinth_foot_${idx}`, footGeo, matBrass);
    foot.position.set(fx, 0, fz);
    animGroup.add(foot);
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rPlinth * 0.94, 0], [L.rPlinth, L.plinthH * 0.28],
    [L.rPlinth * 0.97, L.plinthH * 0.78], [L.rPlinth * 0.88, L.plinthH], [0, L.plinthH]
  ], segMain));
  const plinthMesh = markNamedPart(makeMesh('lure_stone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.footH - 0.004 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const deckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rDeck * 1.04, 0], [L.rDeck, L.deckH * 0.65],
    [L.rDeck * 0.92, L.deckH], [0, L.deckH]
  ], segMain));
  const deckMesh = markNamedPart(makeMesh('lure_wood_deck', deckGeo, matWood));
  deckMesh.position.set(0, L.plinthTopY - 0.004 * S, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  // Front Brass Plaque on Plinth
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.032 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  const plaqueMesh = makeMesh('lure_plinth_plaque', plaqueGeo, matBrass);
  plaqueMesh.position.set(0, L.footH + L.plinthH * 0.48, L.rPlinth - 0.004 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_plinth_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2814';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F7D37A';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CHIME LURE', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('lure_plaque_text', plaqueMesh, matPlaqueDecal, [0.074 * S, 0.024 * S], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // Asymmetric Plinth Accents: Ceramic Scent-Bait Dish (Left) & Brass Tether Cleat (Right)
  const dishGeo = makeLatheProfile([
    [0, 0], [L.rDish * 0.62, 0], [L.rDish * 0.96, 0.012 * S], [L.rDish, 0.024 * S],
    [L.rDish * 0.84, 0.025 * S], [L.rDish * 0.66, 0.011 * S], [0, 0.009 * S]
  ], segSmall);
  const dishMesh = markNamedPart(makeMesh('lure_bait_dish', dishGeo, matCeramic));
  dishMesh.position.set(L.dishX, L.deckTopY - 0.004 * S, L.dishZ);
  animGroup.add(dishMesh);
  dishGeo.dispose();

  const pelletGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 3.0, scaleY: 0.72, seed: 11 });
  for (const [pi, px, pz] of [[1, -0.010 * S, 0.005 * S], [2, 0.010 * S, 0.004 * S], [3, 0, -0.009 * S]]) {
    const pellet = makeMesh(`lure_bait_pellet_${pi}`, pelletGeo, matGlazeTrim);
    pellet.position.set(L.dishX + px, L.deckTopY + 0.012 * S, L.dishZ + pz);
    animGroup.add(pellet);
  }
  pelletGeo.dispose();

  const spoolGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.024 * S, 0.006 * S], [0.017 * S, 0.009 * S],
    [0.017 * S, 0.028 * S], [0.024 * S, 0.031 * S], [0.024 * S, 0.037 * S], [0, 0.037 * S]
  ], segSmall);
  const spoolMesh = makeMesh('lure_cord_spool', spoolGeo, matBrass);
  spoolMesh.position.set(L.cleatX, L.deckTopY - 0.004 * S, L.cleatZ);
  animGroup.add(spoolMesh);
  spoolGeo.dispose();

  const spoolWrapGeo = makeLatheProfile([
    [0, 0.007 * S], [0.021 * S, 0.008 * S], [0.022 * S, 0.018 * S], [0.021 * S, 0.029 * S], [0, 0.030 * S]
  ], segSmall);
  const spoolWrap = makeMesh('lure_cord_spool_wrap', spoolWrapGeo, matCord);
  spoolWrap.position.set(L.cleatX, L.deckTopY - 0.004 * S, L.cleatZ);
  animGroup.add(spoolWrap);
  spoolWrapGeo.dispose();

  // 2. Curved Cantilevered Arch Frame
  const archSpanH = L.archTopY - L.deckTopY;
  const archPts = [
    [0, L.deckTopY - 0.016 * S, L.postBaseZ],
    [0, L.deckTopY + archSpanH * 0.28, L.postBaseZ - 0.018 * S],
    [0, L.deckTopY + archSpanH * 0.68, L.postBaseZ - 0.012 * S],
    [0, L.archTopY - 0.028 * S, -0.024 * S],
    [0, L.archTopY, 0.022 * S],
    [0, L.hookTipY, L.chimeZ]
  ];
  const archRadii = [L.rPost * 1.15, L.rPost * 1.02, L.rPost * 0.92, L.rPost * 0.82, L.rPost * 0.72, L.rPost * 0.58];
  const archGeo = makeTaperedTube(archPts, archRadii, lodSeg(24, 16), segSmall, { capEnds: true });
  const archMesh = markNamedPart(makeMesh('lure_arch_post', archGeo, matWood));
  animGroup.add(archMesh);
  archGeo.dispose();

  // Base Socket Collar & Rear Counter-Brace Strut
  const baseCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rPost * 1.65, 0], [L.rPost * 1.45, 0.026 * S], [L.rPost * 1.25, 0.044 * S], [0, 0.044 * S]
  ], segSmall));
  const baseCollar = makeMesh('lure_post_base_collar', baseCollarGeo, matBrass);
  baseCollar.position.set(0, L.deckTopY - 0.004 * S, L.postBaseZ);
  animGroup.add(baseCollar);
  baseCollarGeo.dispose();

  const braceMesh = makeStrutBetween(
    'lure_rear_brace',
    [0, L.deckTopY + 0.004 * S, L.postBaseZ - 0.046 * S],
    [0, L.deckTopY + archSpanH * 0.34, L.postBaseZ - 0.016 * S],
    [0.013 * S, 0.011 * S],
    matBrass,
    { embed: 0.014 * S, radialSeg: 10, parent: animGroup }
  );
  markNamedPart(braceMesh);

  // Decorative Brass Bamboo-Node Ferrules & Top Ceramic Finial
  const ferruleGeo = new THREE.TorusGeometry(L.rPost * 0.98, 0.0055 * S, 8, segSmall);
  for (const [fi, fy, fz] of [
    [1, L.deckTopY + archSpanH * 0.32, L.postBaseZ - 0.017 * S],
    [2, L.deckTopY + archSpanH * 0.64, L.postBaseZ - 0.013 * S]
  ]) {
    const ferr = makeMesh(`lure_arch_ferrule_${fi}`, ferruleGeo, matBrass);
    ferr.rotation.x = Math.PI * 0.5;
    ferr.position.set(0, fy, fz);
    animGroup.add(ferr);
  }
  ferruleGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.022 * S, 0.014 * S], [0.018 * S, 0.028 * S],
    [0.007 * S, 0.038 * S], [0, 0.042 * S]
  ], segSmall);
  const finialMesh = makeMesh('lure_arch_finial', finialGeo, matGlazeTrim);
  finialMesh.position.set(0, L.archTopY - 0.006 * S, 0.014 * S);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  const hookCapGeo = new THREE.SphereGeometry(0.015 * S, 10, 8);
  const hookCap = makeMesh('lure_hook_tip_cap', hookCapGeo, matBrass);
  hookCap.position.set(0, L.hookTipY, L.chimeZ);
  animGroup.add(hookCap);
  hookCapGeo.dispose();

  // 3. Articulated Swinging Wind Chime Assembly (lever_pivot -> chime_sway_offset)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hookTipY, L.chimeZ], {
    role: 'chime_yoke_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-18, 18], z: [-22, 22] },
    defaultOpenRatio: swayAmount,
    idleMotion: { swayAmpDeg: 7, swayHz: 0.65 }
  }));
  const chimeSwayOffset = makeOffsetGroup(leverPivot, 'chime_sway_offset', {
    rot: [swayAmount * 0.14, 0, swayAmount * 0.28]
  });

  // Hanging Ring & Braided Top Cord
  const hangRingGeo = new THREE.TorusGeometry(0.016 * S, 0.0042 * S, 8, 14);
  const hangRing = makeMesh('chime_hang_ring', hangRingGeo, matBrass);
  hangRing.position.set(0, -0.012 * S, 0);
  chimeSwayOffset.add(hangRing);
  hangRingGeo.dispose();

  makeStrutBetween('chime_top_cord', [0, -0.014 * S, 0], [0, L.bellCrownY + 0.004 * S, 0], 0.0045 * S, matCord, {
    embed: 0.008 * S, radialSeg: 8, parent: chimeSwayOffset
  });

  // Brass Bell Crown Cap
  const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.025 * S, 0.012 * S], [0.014 * S, 0.020 * S], [0, 0.022 * S]
  ], segSmall));
  const crownMesh = makeMesh('chime_bell_crown', crownGeo, matBrass);
  crownMesh.position.set(0, L.bellCrownY - 0.004 * S, 0);
  chimeSwayOffset.add(crownMesh);
  crownGeo.dispose();

  // Hero Glazed Ceramic Furin Bell Dome (Watertight hollow-bottom lathe)
  const bellGeo = makeLatheProfile([
    [0, L.bellCrownY - 0.024 * S],
    [L.rBell * 0.56, L.bellCrownY - 0.026 * S],
    [L.rBell * 0.78, L.bellRimY + 0.022 * S],
    [L.rBell * 0.90, L.bellRimY],
    [L.rBell * 1.06, L.bellRimY + 0.004 * S],
    [L.rBell * 1.04, L.bellRimY + 0.022 * S],
    [L.rBell * 0.96, L.bellRimY + L.bellH * 0.45],
    [L.rBell * 0.80, L.bellCrownY - 0.024 * S],
    [L.rBell * 0.42, L.bellCrownY - 0.004 * S],
    [0, L.bellCrownY]
  ], segMain);
  const bellMesh = markNamedPart(makeMesh('chime_ceramic_bell', bellGeo, matCeramic));
  chimeSwayOffset.add(bellMesh);
  bellGeo.dispose();

  // Contrasting Glazed Lip Rim
  const bellRimGeo = new THREE.TorusGeometry(L.rBell * 1.02, 0.0075 * S, 8, segMain);
  const bellRim = makeMesh('chime_bell_lip_trim', bellRimGeo, matGlazeTrim);
  bellRim.rotation.x = Math.PI * 0.5;
  bellRim.position.set(0, L.bellRimY + 0.009 * S, 0);
  chimeSwayOffset.add(bellRim);
  bellRimGeo.dispose();

  // Painted Ceramic Wave Crest Decal (Front + Back)
  const matBellMotif = makeCanvasDecal('mat_bell_motif_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 7;
    for (let row = 0; row < 2; row++) {
      const cy = h * (0.38 + row * 0.28);
      for (let col = 0; col < 3; col++) {
        const cx = w * (0.22 + col * 0.28);
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 24, Math.PI * 1.1, Math.PI * 1.9);
        ctx2d.stroke();
      }
    }
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.22, 10, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.08, alphaTest: 0.2 });

  mountSurfaceDecal('chime_bell_motif_front', bellMesh, matBellMotif, [0.072 * S, 0.044 * S], {
    face: '+z',
    offsetUV: [0, 0.006 * S],
    surfaceOffset: 0.004 * S,
    conformToSurface: 'auto',
    parent: chimeSwayOffset
  });
  mountSurfaceDecal('chime_bell_motif_back', bellMesh, matBellMotif, [0.072 * S, 0.044 * S], {
    face: '-z',
    offsetUV: [0, 0.006 * S],
    surfaceOffset: 0.004 * S,
    conformToSurface: 'auto',
    parent: chimeSwayOffset
  });

  // Acoustic Lure Resonator Energy Core (core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', chimeSwayOffset, [0, L.bellRimY + 0.030 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'y' }
  }));
  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const coreGem = makeMesh('lure_resonator_core', coreGemGeo, matCore, false);
  corePivot.add(coreGem);
  coreGemGeo.dispose();

  const coreBandGeo = new THREE.TorusGeometry(0.023 * S, 0.0038 * S, 8, 12);
  const coreBand = makeMesh('lure_resonator_band', coreBandGeo, matBrass);
  coreBand.rotation.x = Math.PI * 0.5;
  corePivot.add(coreBand);
  coreBandGeo.dispose();

  // Brass Spreader Hoop & Radial Stay Wires
  const spreaderGeo = new THREE.TorusGeometry(L.rSpreader, 0.0052 * S, 8, segMain);
  const spreaderMesh = markNamedPart(makeMesh('chime_spreader_ring', spreaderGeo, matBrass));
  spreaderMesh.rotation.x = Math.PI * 0.5;
  spreaderMesh.position.set(0, L.spreaderY, 0);
  chimeSwayOffset.add(spreaderMesh);
  spreaderGeo.dispose();

  for (let si = 0; si < 3; si++) {
    const sAng = (si / 3) * Math.PI * 2 + Math.PI / 6;
    makeStrutBetween(
      `chime_spreader_stay_${si + 1}`,
      [Math.cos(sAng) * L.rBell * 0.82, L.bellRimY + 0.012 * S, Math.sin(sAng) * L.rBell * 0.82],
      [Math.cos(sAng) * L.rSpreader, L.spreaderY, Math.sin(sAng) * L.rSpreader],
      0.0030 * S,
      matBrass,
      { embed: 0.006 * S, radialSeg: 6, parent: chimeSwayOffset }
    );
  }

  // Hanging Glazed Ceramic Chime Tubes (Driven by chimeCount structure knob: 3..5)
  const capGeo = makeLatheProfile([
    [0, 0], [L.rChime * 1.14, 0], [L.rChime * 1.08, 0.012 * S], [L.rChime * 0.55, 0.018 * S], [0, 0.019 * S]
  ], 10);

  for (let ci = 0; ci < chimeCount; ci++) {
    const cAng = (ci / chimeCount) * Math.PI * 2 + Math.PI / chimeCount;
    const cx = Math.cos(cAng) * L.rSpreader;
    const cz = Math.sin(cAng) * L.rSpreader;
    const cordDrop = (0.040 + (ci % 2) * 0.015) * S;
    const tubeTopY = L.spreaderY - cordDrop;
    const tubeLen = (0.142 + (ci % 3) * 0.025) * S;
    const tiltZ = (rand() - 0.5) * 0.06;
    const tiltX = (rand() - 0.5) * 0.06;

    makeStrutBetween(
      `chime_tube_cord_${ci + 1}`,
      [cx, L.spreaderY, cz],
      [cx, tubeTopY + 0.008 * S, cz],
      0.0028 * S,
      matCord,
      { embed: 0.006 * S, radialSeg: 6, parent: chimeSwayOffset }
    );

    const tubeGeo = makeLatheProfile([
      [0, -tubeLen],
      [L.rChime * 0.88, -tubeLen],
      [L.rChime * 1.05, -tubeLen * 0.84],
      [L.rChime, -tubeLen * 0.12],
      [L.rChime * 0.88, 0],
      [0, 0]
    ], 10);
    const tubeMesh = markNamedPart(makeMesh(`chime_ceramic_tube_${ci + 1}`, tubeGeo, matCeramic));
    tubeMesh.position.set(cx, tubeTopY, cz);
    tubeMesh.rotation.set(tiltX, 0, tiltZ);
    chimeSwayOffset.add(tubeMesh);
    tubeGeo.dispose();

    const tipGeo = makeLatheProfile([
      [0, -tubeLen - 0.003 * S],
      [L.rChime * 0.94, -tubeLen - 0.003 * S],
      [L.rChime * 1.10, -tubeLen * 0.82],
      [L.rChime * 1.04, -tubeLen * 0.72],
      [0, -tubeLen * 0.72]
    ], 10);
    const tipMesh = makeMesh(`chime_tube_tip_${ci + 1}`, tipGeo, matGlazeTrim);
    tipMesh.position.set(cx, tubeTopY, cz);
    tipMesh.rotation.set(tiltX, 0, tiltZ);
    chimeSwayOffset.add(tipMesh);
    tipGeo.dispose();

    const capMesh = makeMesh(`chime_tube_cap_${ci + 1}`, capGeo, matBrass);
    capMesh.position.set(cx, tubeTopY - 0.003 * S, cz);
    capMesh.rotation.set(tiltX, 0, tiltZ);
    chimeSwayOffset.add(capMesh);
  }
  capGeo.dispose();

  // 4. Central Clapper & Wind-Catcher Talisman (clapper_pivot -> clapper_sway_offset)
  const clapperPivot = markNamedPart(mountPivotAtLocal('clapper_pivot', chimeSwayOffset, [0, L.bellRimY + 0.010 * S, 0], {
    role: 'clapper_pendulum',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-24, 24], z: [-28, 28] },
    idleMotion: { swayAmpDeg: 11, swayHz: 0.95 }
  }));
  const clapperOffset = makeOffsetGroup(clapperPivot, 'clapper_sway_offset', {
    rot: [swayAmount * 0.12, 0, swayAmount * 0.22]
  });

  const strikerGeo = new THREE.SphereGeometry(0.016 * S, 10, 8);
  const strikerMesh = makeMesh('chime_clapper_striker', strikerGeo, matBrass);
  strikerMesh.position.set(0, -0.028 * S, 0);
  clapperOffset.add(strikerMesh);
  strikerGeo.dispose();

  const tagTopY = -0.245 * S;
  const tagH = 0.148 * S;
  const tagW = 0.058 * S;
  makeStrutBetween('chime_clapper_cord', [0, 0.010 * S, 0], [0, tagTopY + 0.008 * S, 0], 0.0032 * S, matCord, {
    embed: 0.008 * S, radialSeg: 6, parent: clapperOffset
  });

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(tagW + 0.008 * S, 0.014 * S, 0.012 * S, 0.003 * S, 1, 2.8));
  const claspMesh = makeMesh('chime_talisman_clasp', claspGeo, matBrass);
  claspMesh.position.set(0, tagTopY, 0);
  clapperOffset.add(claspMesh);
  claspGeo.dispose();

  const tagGeo = makeRoundedBox(tagW, tagH, 0.007 * S, 0.003 * S, 1, 2.6);
  const tagMesh = markNamedPart(makeMesh('chime_talisman_tag', tagGeo, matPaper));
  tagMesh.position.set(0, tagTopY - tagH * 0.5, 0);
  clapperOffset.add(tagMesh);
  tagGeo.dispose();

  const tasselGeo = makeLatheProfile([
    [0, -0.036 * S], [0.009 * S, -0.034 * S], [0.007 * S, -0.014 * S], [0.010 * S, -0.006 * S], [0, 0]
  ], 10);
  const tasselMesh = makeMesh('chime_talisman_tassel', tasselGeo, matCord);
  tasselMesh.position.set(0, tagTopY - tagH + 0.004 * S, 0);
  clapperOffset.add(tasselMesh);
  tasselGeo.dispose();

  const matTalismanDecal = makeCanvasDecal('mat_talisman_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.paper;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.cord;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.26, 26, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.ink;
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WIND', w * 0.5, h * 0.55, w - 42);
    ctx2d.fillText('LURE', w * 0.5, h * 0.72, w - 42);
  }, { width: 160, height: 384, roughness: 0.76, metalness: 0.02 });

  mountSurfaceDecal('chime_talisman_art_front', tagMesh, matTalismanDecal, [tagW * 0.88, tagH * 0.90], {
    face: '+z',
    surfaceOffset: 0.0025 * S,
    parent: clapperOffset
  });
  mountSurfaceDecal('chime_talisman_art_back', tagMesh, matTalismanDecal, [tagW * 0.88, tagH * 0.90], {
    face: '-z',
    surfaceOffset: 0.0025 * S,
    parent: clapperOffset
  });

  // 5. Sockets & Analytical Colliders
  addSocket('interior_socket', chimeSwayOffset, [0, L.bellRimY + 0.030 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.deckTopY, 0.020 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.dishX, L.deckTopY + 0.022 * S, L.dishZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, deckMesh, archMesh], {
    name: 'col_lure_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([bellMesh, spreaderMesh, tagMesh], {
    name: 'col_chime_assembly',
    type: 'capsule',
    parentNode: chimeSwayOffset,
    layer: 'mechanism'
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