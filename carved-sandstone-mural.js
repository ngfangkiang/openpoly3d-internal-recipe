// Asset: carved_sandstone_mural | Pack: ancient_egypt | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi battered Egyptian sandstone relief mural on stepped diorama plinth
// with recessed 3D bas-relief bay, winged sun cavetto cornice, rear buttresses, and optional braziers.

export const meta = {
  id: 'carved_sandstone_mural',
  name: 'Carved Sandstone Mural',
  pack: 'ancient_egypt',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_monument', 'night_braziers', 'customizable_colorway'],
  sceneTags: ['ancient_egypt', 'sandstone', 'mural', 'relief', 'monument', 'ruins', 'desert', 'vinyl_chibi'],
  region: ['north_africa', 'middle_east'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front offering step landing for small props or ritual relics',
    roof_mount: 'Top cavetto cornice center for decorative finial, perch, or status VFX',
    offering_slot: 'Front offering altar top for ceremonial pickups, tomes, or relics'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pharaoh_gold',
      options: ['pharaoh_gold', 'lapis_temple', 'crimson_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    muralWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.8,
      min: 2.2,
      max: 3.6,
      step: 0.2
    },
    hasBraziersAndOfferings: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Pharaoh Gold Mural',
      values: { colorway: 'pharaoh_gold', accentColor: '', muralWidth: 2.8, hasBraziersAndOfferings: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Weathered Desert Stele',
      values: { colorway: 'pharaoh_gold', accentColor: '', muralWidth: 2.2, hasBraziersAndOfferings: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Lapis Sanctuary Wall',
      values: { colorway: 'lapis_temple', accentColor: '', muralWidth: 3.6, hasBraziersAndOfferings: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Torchlit Temple Relief',
      values: { colorway: 'lapis_temple', accentColor: '#FF9E2C', muralWidth: 3.0, hasBraziersAndOfferings: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Bare Ruin Relief',
      values: { colorway: 'crimson_obsidian', accentColor: '#00E5FF', muralWidth: 3.2, hasBraziersAndOfferings: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'egyptian_obelisk_pillar',
    'sandstone_sphinx_statue',
    'temple_offering_brazier',
    'desert_sandstone_archway'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pharaoh_gold', 'lapis_temple', 'crimson_obsidian'], 'pharaoh_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const muralWidth = clamp(options.muralWidth, 2.2, 3.6, 2.8);
  const hasBraziersAndOfferings = options.hasBraziersAndOfferings !== undefined ? Boolean(options.hasBraziersAndOfferings) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, muralWidth, hasBraziersAndOfferings, nightMode, scale: S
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
    pharaoh_gold: {
      sandstone: '#D9B37C',
      sandstoneDark: '#B48852',
      plinth: '#C79F68',
      trim: '#24668E',
      gold: '#DFA942',
      bronze: '#4E3F31',
      terracotta: '#B95E3C',
      glow: '#FF9E2C'
    },
    lapis_temple: {
      sandstone: '#E2C493',
      sandstoneDark: '#BA945E',
      plinth: '#CFA974',
      trim: '#1C4E80',
      gold: '#E8B84B',
      bronze: '#3D3B46',
      terracotta: '#A9553B',
      glow: '#00E5FF'
    },
    crimson_obsidian: {
      sandstone: '#C99B6B',
      sandstoneDark: '#9A6D43',
      plinth: '#B38558',
      trim: '#8F2D36',
      gold: '#D69E3D',
      bronze: '#363238',
      terracotta: '#8E4332',
      glow: '#FF6B35'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.pharaoh_gold;
  const glowHex = resolveHex(accentColor, pal.glow);

  const wallW = muralWidth * S;
  const wallH = 2.30 * S;
  const wallD = 0.56 * S;
  const wallTaper = 0.90;
  const plinthW = wallW + 0.98 * S;
  const plinthH = 0.22 * S;
  const plinthD = 1.68 * S;
  const daisW = wallW + 0.44 * S;
  const daisH = 0.14 * S;
  const daisD = 1.12 * S;
  const wallBaseY = plinthH + daisH - 0.02 * S;
  const corniceBaseY = wallBaseY + wallH - 0.03 * S;
  const corniceH = 0.28 * S;
  const pilasterW = 0.34 * S;
  const pilasterD = wallD + 0.14 * S;

  const L = strictLayout({
    S,
    wallW, wallH, wallD, wallTaper,
    plinthW, plinthH, plinthD,
    daisW, daisH, daisD,
    wallBaseY, corniceBaseY, corniceH,
    pilasterW, pilasterD,
    hasBraziersAndOfferings
  });

  const matSandstone = makeMat('mat_mural_sandstone', 'stone_mineral', {
    color: pal.sandstone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matSandstoneDark = makeMat('mat_mural_sandstone_dark', 'stone_mineral', {
    color: pal.sandstoneDark, roughness: 0.90, metalness: 0.02, weathering: 'subtle'
  });
  const matPlinth = makeMat('mat_mural_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.92, metalness: 0.01, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_mural_inlay', 'secondary_trim', {
    color: pal.trim, roughness: 0.42, metalness: 0.08
  });
  const matGold = makeMat('mat_mural_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBronze = makeMat('mat_mural_bronze', 'metal_hardware', {
    color: pal.bronze, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matTerracotta = makeMat('mat_mural_terracotta', 'primary_surface', {
    color: pal.terracotta, roughness: 0.72, metalness: 0.02
  });
  const matAgave = makeMat('mat_mural_agave', 'primary_surface', {
    color: '#5B8848', roughness: 0.82, metalness: 0.02
  });
  const matEmber = makeMat('mat_mural_ember', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pharaoh_gold;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_mural_sandstone) matByName.mat_mural_sandstone.color.set(p.sandstone);
    if (matByName.mat_mural_sandstone_dark) matByName.mat_mural_sandstone_dark.color.set(p.sandstoneDark);
    if (matByName.mat_mural_plinth) matByName.mat_mural_plinth.color.set(p.plinth);
    if (matByName.mat_mural_inlay) matByName.mat_mural_inlay.color.set(p.trim);
    if (matByName.mat_mural_gold) matByName.mat_mural_gold.color.set(p.gold);
    if (matByName.mat_mural_bronze) matByName.mat_mural_bronze.color.set(p.bronze);
    if (matByName.mat_mural_terracotta) matByName.mat_mural_terracotta.color.set(p.terracotta);
    if (matByName.mat_mural_ember) {
      matByName.mat_mural_ember.color.set(gHex);
      setDayEmissive(matByName.mat_mural_ember, gHex, 0.20);
      setNightEmissive(matByName.mat_mural_ember, gHex, 1.55);
    }
  });

  // 1. Stepped Plinth & Dais Foundation
  const plinthMesh = markNamedPart(makeMesh(
    'mural_plinth_base',
    makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, 2.4),
    matPlinth
  ));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);

  const daisMesh = markNamedPart(makeMesh(
    'mural_dais_tier',
    makeRoundedBox(L.daisW, L.daisH, L.daisD, 0.04 * S, 2, 2.45),
    matSandstoneDark
  ));
  daisMesh.position.set(0, L.plinthH + L.daisH * 0.5 - 0.01 * S, -0.06 * S);
  animGroup.add(daisMesh);

  const step1 = makeMesh('mural_front_step_1', makeRoundedBox(1.16 * S, 0.11 * S, 0.34 * S, 0.025 * S, 2, 2.45), matSandstone);
  step1.position.set(0, L.plinthH + 0.045 * S, L.daisD * 0.5 + 0.08 * S);
  animGroup.add(step1);

  const step2 = makeMesh('mural_front_step_2', makeRoundedBox(0.92 * S, 0.09 * S, 0.22 * S, 0.02 * S, 2, 2.45), matSandstone);
  step2.position.set(0, L.plinthH + 0.10 * S, L.daisD * 0.5 - 0.04 * S);
  animGroup.add(step2);

  // 2. Battered Main Sandstone Wall & Flanking Pylon Pilasters
  const mainWall = markNamedPart(makeMesh(
    'mural_main_wall',
    makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.055 * S, 2, 2.4, L.wallTaper),
    matSandstone
  ));
  mainWall.position.set(0, L.wallBaseY + L.wallH * 0.5, -0.08 * S);
  animGroup.add(mainWall);

  const wallCenterZ = -0.08 * S;
  const dadoH = 0.34 * S;
  const dadoMesh = makeMesh(
    'mural_dado_band',
    makeRoundedBox(L.wallW + 0.08 * S, dadoH, L.wallD + 0.06 * S, 0.03 * S, 2, 2.5, 0.96),
    matSandstoneDark
  );
  dadoMesh.position.set(0, L.wallBaseY + dadoH * 0.5, wallCenterZ);
  animGroup.add(dadoMesh);

  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, L.wallH + 0.05 * S, L.pilasterD, 0.04 * S, 2, 2.45, 0.92));
  const pilasterCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.06 * S, 0.11 * S, L.pilasterD + 0.06 * S, 0.025 * S, 2, 2.5));
  const pilasterBandGeo = makeRoundedBox(L.pilasterW + 0.04 * S, 0.08 * S, L.pilasterD + 0.04 * S, 0.015 * S, 1, 2.6);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * (L.wallW * 0.5 - L.pilasterW * 0.28);
    const pil = markNamedPart(makeMesh(`mural_pilaster_${tag}`, pilasterGeo, matSandstone));
    pil.position.set(px, L.wallBaseY + L.wallH * 0.5, wallCenterZ);
    animGroup.add(pil);

    const pCap = makeMesh(`mural_pilaster_cap_${tag}`, pilasterCapGeo, matSandstoneDark);
    pCap.position.set(px, L.corniceBaseY + 0.02 * S, wallCenterZ);
    animGroup.add(pCap);

    const pBand = makeMesh(`mural_pilaster_inlay_${tag}`, pilasterBandGeo, matTrim);
    pBand.position.set(px, L.wallBaseY + L.wallH * 0.78, wallCenterZ);
    animGroup.add(pBand);

    const pRune = makeMesh(`mural_pilaster_rune_${tag}`, bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0))), matEmber, false);
    pRune.position.set(px, L.wallBaseY + L.wallH * 0.78, wallCenterZ + L.pilasterD * 0.5 + 0.018 * S);
    animGroup.add(pRune);
  }
  pilasterGeo.dispose();
  pilasterCapGeo.dispose();
  pilasterBandGeo.dispose();

  // 3. Flared Cavetto Cornice, Torus Roll & Winged Sun Disc Crest
  const topWallW = L.wallW * L.wallTaper + L.pilasterW * 0.55;
  const topWallD = L.wallD * L.wallTaper;

  const torusRoll = markNamedPart(makeMesh(
    'mural_torus_roll',
    makeRoundedBox(topWallW + 0.16 * S, 0.11 * S, topWallD + 0.18 * S, 0.045 * S, 2, 2.2),
    matGold
  ));
  torusRoll.position.set(0, L.corniceBaseY + 0.05 * S, wallCenterZ);
  animGroup.add(torusRoll);

  const cavettoCornice = markNamedPart(makeMesh(
    'mural_cavetto_cornice',
    makeRoundedBox(topWallW + 0.24 * S, L.corniceH, topWallD + 0.24 * S, 0.04 * S, 2, 2.4, 1.16),
    matSandstone
  ));
  cavettoCornice.position.set(0, L.corniceBaseY + 0.09 * S + L.corniceH * 0.5, wallCenterZ);
  animGroup.add(cavettoCornice);

  const corniceCapY = L.corniceBaseY + 0.09 * S + L.corniceH;
  const corniceCap = markNamedPart(makeMesh(
    'mural_cornice_cap',
    makeRoundedBox(topWallW + 0.42 * S, 0.10 * S, topWallD + 0.42 * S, 0.03 * S, 2, 2.5),
    matSandstoneDark
  ));
  corniceCap.position.set(0, corniceCapY + 0.04 * S, wallCenterZ);
  animGroup.add(corniceCap);

  // Top-down coping blocks & central golden sun finial
  const copingGeo = makeRoundedBox(0.32 * S, 0.06 * S, 0.24 * S, 0.016 * S, 1, 2.6);
  for (const cx of [-topWallW * 0.34, 0, topWallW * 0.34]) {
    const coping = makeMesh(`mural_top_coping_${cx < 0 ? 'r' : cx > 0 ? 'l' : 'c'}`, copingGeo, matSandstone);
    coping.position.set(cx, corniceCapY + 0.11 * S, wallCenterZ);
    animGroup.add(coping);
  }
  copingGeo.dispose();

  const sunFrontZ = wallCenterZ + (topWallD + 0.24 * S) * 0.54;
  const sunDiscGeo = makeLatheProfile(
    [[0, -0.035 * S], [0.11 * S, -0.035 * S], [0.125 * S, 0], [0.11 * S, 0.035 * S], [0, 0.035 * S]],
    14
  );
  const sunDisc = markNamedPart(makeMesh('mural_winged_sun_disc', sunDiscGeo, matGold));
  sunDisc.rotation.x = Math.PI * 0.5;
  sunDisc.position.set(0, L.corniceBaseY + 0.23 * S, sunFrontZ + 0.03 * S);
  animGroup.add(sunDisc);
  sunDiscGeo.dispose();

  const sunCore = makeMesh('mural_sun_core_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.055 * S, 0))), matEmber, false);
  sunCore.position.set(0, L.corniceBaseY + 0.23 * S, sunFrontZ + 0.06 * S);
  animGroup.add(sunCore);

  const wingPts = [
    [0.08 * S, 0.055 * S],
    [0.52 * S, 0.075 * S],
    [0.64 * S, 0.025 * S],
    [0.56 * S, -0.045 * S],
    [0.24 * S, -0.065 * S],
    [0.08 * S, -0.045 * S]
  ];
  const wingGeoL = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.045 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }));
  const wingL = markNamedPart(makeMesh('mural_sun_wing_l', wingGeoL, matTrim));
  wingL.position.set(0, L.corniceBaseY + 0.23 * S, sunFrontZ + 0.01 * S);
  animGroup.add(wingL);

  const wingPtsR = wingPts.map(([x, y]) => [-x, y]).reverse();
  const wingGeoR = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPtsR, 0.045 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }));
  const wingR = markNamedPart(makeMesh('mural_sun_wing_r', wingGeoR, matTrim));
  wingR.position.set(0, L.corniceBaseY + 0.23 * S, sunFrontZ + 0.01 * S);
  animGroup.add(wingR);
  wingGeoL.dispose();
  wingGeoR.dispose();

  // 4. Recessed Front Mural Bay & 3D Carved Bas-Relief Details
  const reliefW = L.wallW - L.pilasterW * 1.48;
  const reliefH = L.wallH * 0.68;
  const reliefD = 0.16 * S;
  const recessDepth = 0.085 * S;
  const reliefCenterY = L.wallBaseY + dadoH + reliefH * 0.5 + 0.08 * S;
  const reliefBotY = reliefCenterY - reliefH * 0.5;
  const zWallFrontAtBot = wallCenterZ + L.wallD * 0.5 * (1 - (1 - L.wallTaper) * ((reliefBotY - L.wallBaseY) / L.wallH));
  const reliefCenterZ = zWallFrontAtBot + 0.015 * S + recessDepth - reliefD * 0.5 + (reliefD - recessDepth);
  const reliefBackPlaneZ = reliefCenterZ + reliefD * 0.5 - recessDepth;

  const reliefFrame = markNamedPart(makeMesh(
    'mural_relief_frame',
    makeRecessedPanel(reliefW, reliefH, reliefD, 0.11 * S, recessDepth, 0.02 * S, { upAxis: '+z' }),
    matSandstoneDark
  ));
  reliefFrame.position.set(0, reliefCenterY, reliefCenterZ);
  animGroup.add(reliefFrame);

  // 512x256 Carved Hieroglyphic Mural Canvas Decal mounted cleanly inside recess
  const matMuralDecal = makeCanvasDecal('mat_mural_hieroglyph_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
      bgColor: pal.sandstone,
      primaryColor: pal.sandstoneDark,
      accentColor: pal.trim
    });
    // Painted temple register divider & golden sun motif
    ctx2d.strokeStyle = pal.gold;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.beginPath();
    ctx2d.moveTo(24, h * 0.52);
    ctx2d.lineTo(w - 24, h * 0.52);
    ctx2d.stroke();
    // Stylized carved pyramids & sun rays in lower register
    ctx2d.fillStyle = pal.sandstoneDark;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.16, h * 0.86);
    ctx2d.lineTo(w * 0.30, h * 0.58);
    ctx2d.lineTo(w * 0.44, h * 0.86);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.56, h * 0.86);
    ctx2d.lineTo(w * 0.70, h * 0.58);
    ctx2d.lineTo(w * 0.84, h * 0.86);
    ctx2d.closePath();
    ctx2d.fill();
    // Lapis Eye/Ankh accent band at top
    ctx2d.fillStyle = pal.trim;
    ctx2d.fillRect(24, 24, w - 48, 26);
    ctx2d.fillStyle = pal.gold;
    for (let i = 0; i < 9; i++) {
      const rx = 48 + i * ((w - 96) / 8);
      ctx2d.beginPath();
      ctx2d.arc(rx, 37, 6, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, { width: 512, height: 256, roughness: 0.78, metalness: 0.08 });

  mountSurfaceDecal('mural_hieroglyph_decal', reliefFrame, matMuralDecal, [reliefW - 0.25 * S, reliefH - 0.25 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth,
    surfaceOffset: 0.006 * S,
    parent: animGroup
  });

  // 3D Carved Bas-Relief Elements proud of the recess back plane
  const cartoucheH = reliefH * 0.56;
  const cartoucheW = Math.min(0.46 * S, reliefW * 0.24);
  const cartouchePts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    cartouchePts.push([Math.cos(a) * cartoucheW * 0.5, Math.sin(a) * cartoucheH * 0.5, 0]);
  }
  const cartoucheRing = markNamedPart(makeMesh(
    'mural_relief_cartouche',
    makeTaperedTube(cartouchePts, 0.026 * S, 24, 8, { closed: true, profile: 'round' }),
    matGold
  ));
  cartoucheRing.position.set(0, reliefCenterY + 0.03 * S, reliefBackPlaneZ + 0.024 * S);
  animGroup.add(cartoucheRing);

  const scarabBody = makeMesh(
    'mural_relief_scarab',
    makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.95, scaleY: 1.25, scaleZ: 0.45, seed: 3 }),
    matTrim
  );
  scarabBody.position.set(0, reliefCenterY + 0.02 * S, reliefBackPlaneZ + 0.022 * S);
  animGroup.add(scarabBody);

  const scarabOrb = makeMesh(
    'mural_relief_scarab_orb',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0))),
    matEmber,
    false
  );
  scarabOrb.position.set(0, reliefCenterY + 0.16 * S, reliefBackPlaneZ + 0.028 * S);
  animGroup.add(scarabOrb);

  // Flanking 3D Carved Lotus Half-Columns inside the Relief Bay
  const colH = reliefH - 0.24 * S;
  const lotusColGeo = makeLatheProfile([
    [0, 0], [0.062 * S, 0], [0.056 * S, 0.08 * S],
    [0.042 * S, 0.14 * S], [0.036 * S, colH * 0.78],
    [0.068 * S, colH * 0.90], [0.075 * S, colH * 0.96],
    [0.052 * S, colH], [0, colH]
  ], 10);
  const colOffsetX = reliefW * 0.5 - 0.18 * S;
  for (const sgn of [-1, 1]) {
    const col = makeMesh(`mural_lotus_column_${sgn > 0 ? 'l' : 'r'}`, lotusColGeo, matSandstone);
    col.position.set(sgn * colOffsetX, reliefCenterY - colH * 0.5, reliefBackPlaneZ + 0.032 * S);
    animGroup.add(col);
  }
  lotusColGeo.dispose();

  // Horizontal 3D Relief Divider Molding
  const dividerBar = makeMesh(
    'mural_relief_divider',
    makeRoundedBox(reliefW - 0.24 * S, 0.048 * S, 0.036 * S, 0.01 * S, 1, 2.6),
    matGold
  );
  dividerBar.position.set(0, reliefCenterY - reliefH * 0.18, reliefBackPlaneZ + 0.018 * S);
  animGroup.add(dividerBar);

  // 5. Back-3/4 Architectural Polish: Buttresses & Recessed Rear Inscription Tablet
  const buttressGeo = makeRoundedBox(0.26 * S, L.wallH * 0.86, 0.24 * S, 0.035 * S, 2, 2.45, 0.84);
  for (const [bi, bx] of [[1, -L.wallW * 0.28], [2, L.wallW * 0.28]]) {
    const but = markNamedPart(makeMesh(`mural_rear_buttress_${bi}`, buttressGeo, matSandstoneDark));
    but.position.set(bx, L.wallBaseY + L.wallH * 0.43, wallCenterZ - L.wallD * 0.5 - 0.05 * S);
    animGroup.add(but);
  }
  buttressGeo.dispose();

  const rearTabW = Math.min(1.05 * S, L.wallW * 0.40);
  const rearTabH = 0.88 * S;
  const rearTabD = 0.12 * S;
  const rearRecess = 0.055 * S;
  const rearTabY = L.wallBaseY + L.wallH * 0.52;
  const zWallBackAtBot = wallCenterZ - L.wallD * 0.5 * (1 - (1 - L.wallTaper) * (((rearTabY - rearTabH * 0.5) - L.wallBaseY) / L.wallH));
  const rearTabZ = zWallBackAtBot - 0.015 * S - rearRecess + rearTabD * 0.5 - (rearTabD - rearRecess);

  const rearTablet = markNamedPart(makeMesh(
    'mural_rear_tablet',
    makeRecessedPanel(rearTabW, rearTabH, rearTabD, 0.08 * S, rearRecess, 0.015 * S, { upAxis: '-z' }),
    matSandstoneDark
  ));
  rearTablet.position.set(0, rearTabY, rearTabZ);
  animGroup.add(rearTablet);

  const matRearDecal = makeCanvasDecal('mat_mural_rear_sunburst', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
      bgColor: pal.sandstone,
      primaryColor: pal.sandstoneDark,
      accentColor: pal.gold
    });
  }, { width: 256, height: 256, roughness: 0.80, metalness: 0.08 });

  mountSurfaceDecal('mural_rear_decal', rearTablet, matRearDecal, [rearTabW - 0.18 * S, rearTabH - 0.18 * S], {
    face: '-z',
    insideRecess: true,
    recessDepth: rearRecess,
    surfaceOffset: 0.006 * S,
    parent: animGroup
  });

  // 6. Hero Asymmetric Desert Accents (Agave Rosette on Right Front & Weathered Stone Chips on Left Rear)
  const agaveBaseX = -(L.plinthW * 0.5 - 0.30 * S);
  const agaveBaseZ = L.plinthD * 0.5 - 0.28 * S;
  const bladeGeo = makeRoundedBox(0.065 * S, 0.26 * S, 0.028 * S, 0.012 * S, 1, 2.3, 0.35);
  for (let i = 0; i < 5; i++) {
    const ang = (i / 5) * Math.PI * 2 + 0.3;
    const blade = makeMesh(`mural_desert_agave_${i + 1}`, bladeGeo, matAgave);
    blade.position.set(agaveBaseX + Math.cos(ang) * 0.045 * S, L.plinthH + 0.11 * S, agaveBaseZ + Math.sin(ang) * 0.045 * S);
    blade.rotation.set(Math.sin(ang) * 0.52, -ang, -Math.cos(ang) * 0.52);
    animGroup.add(blade);
  }
  bladeGeo.dispose();

  const rubbleRock1 = makeMesh(
    'mural_weathered_rock_1',
    bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.14 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.3, scaleY: 0.65, scaleZ: 1.0, seed: 11 }))),
    matSandstone
  );
  rubbleRock1.position.set(L.plinthW * 0.5 - 0.28 * S, L.plinthH + 0.065 * S, -(L.plinthD * 0.5 - 0.26 * S));
  rubbleRock1.rotation.set(0.04, 0.5, -0.05);
  animGroup.add(rubbleRock1);

  const rubbleRock2 = makeMesh(
    'mural_weathered_rock_2',
    bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.095 * S, { wSeg: 7, hSeg: 5, amp: 0.12, scaleX: 1.15, scaleY: 0.72, scaleZ: 0.95, seed: 19 }))),
    matSandstoneDark
  );
  rubbleRock2.position.set(L.plinthW * 0.5 - 0.44 * S, L.plinthH + 0.048 * S, -(L.plinthD * 0.5 - 0.36 * S));
  rubbleRock2.rotation.set(-0.04, 1.2, 0.03);
  animGroup.add(rubbleRock2);

  // 7. Optional Structure Toggle: Flanking Temple Braziers, Offering Altar & Terracotta Amphorae
  const altarTopY = L.plinthH + 0.28 * S;
  const altarZ = L.daisD * 0.5 + 0.28 * S;

  if (L.hasBraziersAndOfferings) {
    const brazierX = Math.min(L.wallW * 0.46, L.plinthW * 0.5 - 0.28 * S);
    const brazierZ = L.daisD * 0.5 + 0.04 * S;
    const pedH = 0.48 * S;
    const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, pedH, 0.28 * S, 0.025 * S, 2, 2.45, 0.84));
    const bowlGeo = makeLatheProfile([
      [0, 0], [0.08 * S, 0], [0.095 * S, 0.04 * S],
      [0.165 * S, 0.12 * S], [0.185 * S, 0.16 * S],
      [0.155 * S, 0.165 * S], [0.11 * S, 0.08 * S], [0, 0.07 * S]
    ], 14);
    const emberGeo = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 7, amp: 0.12, scaleX: 1.0, scaleY: 0.55, scaleZ: 1.0, seed: 5 });
    const flameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.082 * S, 0)));

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const bx = sgn * brazierX;
      const ped = markNamedPart(makeMesh(`mural_brazier_pedestal_${tag}`, pedGeo, matSandstoneDark));
      ped.position.set(bx, L.plinthH + pedH * 0.5 - 0.01 * S, brazierZ);
      animGroup.add(ped);

      const bowl = markNamedPart(makeMesh(`mural_brazier_bowl_${tag}`, bowlGeo, matBronze));
      bowl.position.set(bx, L.plinthH + pedH - 0.02 * S, brazierZ);
      animGroup.add(bowl);

      const ember = makeMesh(`mural_brazier_ember_${tag}`, emberGeo, matEmber, false);
      ember.position.set(bx, L.plinthH + pedH + 0.095 * S, brazierZ);
      animGroup.add(ember);

      const flame = makeMesh(`mural_brazier_flame_${tag}`, flameGeo, matEmber, false);
      flame.scale.set(0.72, 1.55, 0.72);
      flame.position.set(bx, L.plinthH + pedH + 0.185 * S, brazierZ);
      flame.rotation.y = sgn * 0.4;
      animGroup.add(flame);
    }
    pedGeo.dispose();
    bowlGeo.dispose();
    emberGeo.dispose();
    flameGeo.dispose();

    // Central Low Offering Altar & Ceremonial Vessel
    const altarSlab = markNamedPart(makeMesh(
      'mural_offering_altar',
      bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.28 * S, 0.38 * S, 0.028 * S, 2, 2.45, 0.92)),
      matSandstone
    ));
    altarSlab.position.set(0, L.plinthH + 0.14 * S, altarZ);
    animGroup.add(altarSlab);

    const altarTrim = makeMesh(
      'mural_altar_gold_trim',
      makeRoundedBox(0.72 * S, 0.045 * S, 0.42 * S, 0.012 * S, 1, 2.6),
      matGold
    );
    altarTrim.position.set(0, altarTopY - 0.02 * S, altarZ);
    animGroup.add(altarTrim);

    const chaliceGeo = makeLatheProfile([
      [0, 0], [0.068 * S, 0], [0.052 * S, 0.025 * S], [0.022 * S, 0.075 * S],
      [0.088 * S, 0.135 * S], [0.095 * S, 0.165 * S], [0.076 * S, 0.165 * S],
      [0.048 * S, 0.115 * S], [0, 0.105 * S]
    ], 12);
    const chalice = markNamedPart(makeMesh('mural_offering_chalice', chaliceGeo, matGold));
    chalice.position.set(-0.14 * S, altarTopY - 0.005 * S, altarZ);
    animGroup.add(chalice);
    chaliceGeo.dispose();

    // Asymmetric Terracotta Amphora Pair on Left (+X) Front Corner clear of Left Brazier
    const ampGeo = makeLatheProfile([
      [0, 0], [0.065 * S, 0], [0.125 * S, 0.14 * S], [0.115 * S, 0.25 * S],
      [0.052 * S, 0.33 * S], [0.068 * S, 0.38 * S], [0.052 * S, 0.39 * S],
      [0.036 * S, 0.33 * S], [0, 0.30 * S]
    ], 12);
    const amp1X = Math.min(L.plinthW * 0.5 - 0.22 * S, brazierX + 0.34 * S);
    const amp1Z = brazierZ - 0.24 * S;
    const amp1 = markNamedPart(makeMesh('mural_amphora_large', ampGeo, matTerracotta));
    amp1.position.set(amp1X, L.plinthH - 0.005 * S, amp1Z);
    amp1.rotation.y = (rand() - 0.5) * 0.6;
    animGroup.add(amp1);

    const amp2 = makeMesh('mural_amphora_small', ampGeo, matTerracotta);
    amp2.scale.set(0.74, 0.72, 0.74);
    amp2.position.set(amp1X - 0.12 * S, L.plinthH - 0.005 * S, amp1Z + 0.22 * S);
    amp2.rotation.set(0.03, 0.8, -0.02);
    animGroup.add(amp2);
    ampGeo.dispose();
  }

  // 8. Standard Sockets & Colliders
  addSocket('front_entry', animGroup, [0, L.plinthH + 0.09 * S, L.plinthD * 0.5 - 0.08 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('roof_mount', animGroup, [0, corniceCapY + 0.14 * S, wallCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('offering_slot', animGroup, [0.12 * S, L.hasBraziersAndOfferings ? altarTopY : L.plinthH + 0.14 * S, L.hasBraziersAndOfferings ? altarZ : L.daisD * 0.5 - 0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'tome', 'prop_small']
  });

  addAutoCollider([plinthMesh, daisMesh], {
    name: 'col_mural_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider([mainWall, cavettoCornice, corniceCap], {
    name: 'col_mural_wall',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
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