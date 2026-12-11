// Asset: tailor_sewing_mannequin | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Sculpted linen dressmaker's bust on a turned hardwood tripod stand with brass telescopic pole,
// princess seam tapes, optional pleated half-skirt, and atelier sewing tools.

export const meta = {
  id: 'tailor_sewing_mannequin',
  name: 'Tailor Sewing Mannequin',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'display_fixture', 'garment_stand', 'customizable_colorway'],
  sceneTags: ['tailor', 'mannequin', 'sewing', 'dress_form', 'boutique', 'atelier', 'retail', 'furniture', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    neck_mount: 'Top collar area for draping scarves, necklaces, or tailored collars',
    torso_display: 'Front bust center for attaching brooches, garment tags, or pins',
    tray_slot: 'Mid-column wooden tray for placing sewing notions or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'atelier_linen',
      options: ['atelier_linen', 'velvet_noir', 'vintage_rose']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.58,
      min: 1.35,
      max: 1.78,
      step: 0.05
    },
    hasDrapedSkirt: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTailorTools: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Atelier Linen Dress Form',
      values: { colorway: 'atelier_linen', accentColor: '', standHeight: 1.58, hasDrapedSkirt: true, hasTailorTools: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimalist Boutique Bust',
      values: { colorway: 'velvet_noir', accentColor: '', standHeight: 1.35, hasDrapedSkirt: false, hasTailorTools: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Couture Mannequin',
      values: { colorway: 'vintage_rose', accentColor: '', standHeight: 1.78, hasDrapedSkirt: true, hasTailorTools: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Evening Window Display',
      values: { colorway: 'velvet_noir', accentColor: '#FF9E2C', standHeight: 1.62, hasDrapedSkirt: true, hasTailorTools: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Working Tailor Form',
      values: { colorway: 'atelier_linen', accentColor: '#C93B4B', standHeight: 1.50, hasDrapedSkirt: false, hasTailorTools: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'tailor_cutting_table',
    'vintage_sewing_machine',
    'boutique_garment_rack',
    'atelier_fabric_bolt_shelf'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeCurvedPatch, makeSubdividedSheet,
    createHumanoidTorsoSpec, makeConformedGarmentShell,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['atelier_linen', 'velvet_noir', 'vintage_rose'], 'atelier_linen');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 1.35, 1.78, 1.58);
  const hasDrapedSkirt = options.hasDrapedSkirt !== undefined ? Boolean(options.hasDrapedSkirt) : true;
  const hasTailorTools = options.hasTailorTools !== undefined ? Boolean(options.hasTailorTools) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, hasDrapedSkirt, hasTailorTools, nightMode, scale: S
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
    atelier_linen: {
      linen: '#E6D8C3',
      wood: '#7A4D2B',
      drape: '#8E2D3C',
      seam: '#2D2926',
      brass: '#D4A24C',
      tape: '#E8B838',
      cushion: '#C93B4B',
      glow: '#FF9E2C'
    },
    velvet_noir: {
      linen: '#2D3038',
      wood: '#3E2B22',
      drape: '#315C9A',
      seam: '#C8A86B',
      brass: '#DFB664',
      tape: '#E5C158',
      cushion: '#9B2C3E',
      glow: '#FFAE42'
    },
    vintage_rose: {
      linen: '#DFC5C2',
      wood: '#94633E',
      drape: '#3B6E5C',
      seam: '#523B38',
      brass: '#D8AB56',
      tape: '#EAC34E',
      cushion: '#B83B52',
      glow: '#FFB357'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.atelier_linen;
  const drapeHex = resolveHex(accentColor, pal.drape);
  const glowHex = resolveHex(accentColor, pal.glow);

  const totalH = standHeight * S;
  const torsoH = 0.66 * S;
  const finialH = 0.115 * S;
  const torsoBaseY = Math.max(0.56 * S, totalH - torsoH - finialH);
  const tripodHubY = 0.24 * S;
  const woodColTopY = Math.min(torsoBaseY - 0.16 * S, 0.56 * S);
  const trayY = tripodHubY + (woodColTopY - tripodHubY) * 0.62;
  const rFootSpan = 0.275 * S;
  const rWoodCol = 0.036 * S;
  const rPole = 0.014 * S;
  const rTray = 0.135 * S;

  const L = strictLayout({
    S,
    totalH,
    torsoH,
    finialH,
    torsoBaseY,
    tripodHubY,
    woodColTopY,
    trayY,
    rFootSpan,
    rWoodCol,
    rPole,
    rTray,
    smoothness: roleProfile.smoothness || 2.4
  });

  const matLinen = makeMat('mat_mannequin_linen', 'primary_surface', {
    color: pal.linen,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_mannequin_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.70,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matDrape = makeMat('mat_mannequin_drape', 'cloth_accent', {
    color: drapeHex,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matSeam = makeMat('mat_mannequin_seam', 'secondary_trim', {
    color: pal.seam,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth'
  });
  const matBrass = makeMat('mat_mannequin_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_mannequin_steel', 'metal_hardware', {
    color: '#B8C4D0',
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matTape = makeMat('mat_mannequin_tape', 'secondary_trim', {
    color: pal.tape,
    roughness: 0.62,
    metalness: 0.02,
    microTexture: true,
    microKind: 'leather'
  });
  const matCushion = makeMat('mat_mannequin_cushion', 'cloth_accent', {
    color: pal.cushion,
    roughness: 0.84,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matPearl = makeMat('mat_mannequin_pearl', 'glass_clear', {
    color: '#FFF6E5',
    roughness: 0.12,
    metalness: 0.18
  });
  const matLampGlow = makeMat('mat_mannequin_lamp_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.atelier_linen;
    const dHex = rHex(applied.accentColor, p.drape);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_mannequin_linen) matByName.mat_mannequin_linen.color.set(p.linen);
    if (matByName.mat_mannequin_wood) matByName.mat_mannequin_wood.color.set(p.wood);
    if (matByName.mat_mannequin_drape) matByName.mat_mannequin_drape.color.set(dHex);
    if (matByName.mat_mannequin_seam) matByName.mat_mannequin_seam.color.set(p.seam);
    if (matByName.mat_mannequin_brass) matByName.mat_mannequin_brass.color.set(p.brass);
    if (matByName.mat_mannequin_tape) matByName.mat_mannequin_tape.color.set(p.tape);
    if (matByName.mat_mannequin_cushion) matByName.mat_mannequin_cushion.color.set(p.cushion);
    if (matByName.mat_mannequin_lamp_glow) {
      matByName.mat_mannequin_lamp_glow.color.set(gHex);
      setDayEmissive(matByName.mat_mannequin_lamp_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_mannequin_lamp_glow, gHex, 1.55);
    }
  });

  // ---- 1. Turned Wooden Tripod Pedestal & Brass Telescopic Stand ----
  const baseGroup = animGroup;
  const colGeo = makeLatheProfile([
    [0, 0.08 * S],
    [0.024 * S, 0.08 * S],
    [0.036 * S, 0.11 * S],
    [0.056 * S, 0.17 * S],
    [0.064 * S, L.tripodHubY],
    [0.052 * S, L.tripodHubY + 0.055 * S],
    [0.030 * S, L.tripodHubY + 0.095 * S],
    [L.rWoodCol * 1.18, L.trayY - 0.025 * S],
    [L.rWoodCol * 1.10, L.trayY + 0.025 * S],
    [L.rWoodCol * 0.86, L.woodColTopY - 0.04 * S],
    [L.rWoodCol * 1.05, L.woodColTopY - 0.012 * S],
    [L.rWoodCol * 0.92, L.woodColTopY],
    [0, L.woodColTopY]
  ], 16);
  const colMesh = markNamedPart(makeMesh('stand_wood_column', colGeo, matWood));
  baseGroup.add(colMesh);
  colGeo.dispose();

  const finialBotGeo = makeLatheProfile([
    [0, 0.045 * S],
    [0.016 * S, 0.055 * S],
    [0.026 * S, 0.085 * S],
    [0, 0.095 * S]
  ], 12);
  const finialBot = makeMesh('stand_drop_finial', finialBotGeo, matBrass);
  baseGroup.add(finialBot);
  finialBotGeo.dispose();

  const footPadGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.028 * S, 0.016 * S],
    [0.022 * S, 0.036 * S],
    [0, 0.042 * S]
  ], 12);

  for (let i = 0; i < 3; i++) {
    const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const legPts = [
      [ca * 0.042 * S, L.tripodHubY + 0.02 * S, sa * 0.042 * S],
      [ca * 0.115 * S, L.tripodHubY - 0.015 * S, sa * 0.115 * S],
      [ca * 0.195 * S, 0.14 * S, sa * 0.195 * S],
      [ca * 0.245 * S, 0.055 * S, sa * 0.245 * S],
      [ca * L.rFootSpan, 0.022 * S, sa * L.rFootSpan]
    ];
    const legGeo = makeTaperedTube(legPts, [0.028 * S, 0.025 * S, 0.021 * S, 0.018 * S, 0.016 * S], 14, 10, {
      profile: 'round',
      capEnds: true
    });
    const legMesh = markNamedPart(makeMesh(`stand_tripod_leg_${i + 1}`, legGeo, matWood));
    baseGroup.add(legMesh);
    legGeo.dispose();

    const footPad = makeMesh(`stand_brass_foot_${i + 1}`, footPadGeo, matBrass);
    footPad.position.set(ca * L.rFootSpan, 0, sa * L.rFootSpan);
    baseGroup.add(footPad);

    makeStrutBetween(
      `stand_spreader_${i + 1}`,
      [ca * 0.036 * S, 0.115 * S, sa * 0.036 * S],
      [ca * 0.185 * S, 0.125 * S, sa * 0.185 * S],
      0.008 * S,
      matBrass,
      { parent: baseGroup, embed: 0.012 * S }
    );
  }
  footPadGeo.dispose();

  // Brass telescopic pole, locking collar & thumb screw
  const poleLen = L.torsoBaseY - L.woodColTopY + 0.08 * S;
  const poleGeo = makeLatheProfile([
    [0, 0],
    [L.rPole * 1.65, 0],
    [L.rPole * 1.65, 0.028 * S],
    [L.rPole, 0.032 * S],
    [L.rPole, poleLen],
    [0, poleLen]
  ], 14);
  const poleMesh = markNamedPart(makeMesh('stand_brass_pole', poleGeo, matBrass));
  poleMesh.position.set(0, L.woodColTopY - 0.012 * S, 0);
  baseGroup.add(poleMesh);
  poleGeo.dispose();

  const lockCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rPole * 2.15, 0],
    [L.rPole * 2.30, 0.016 * S],
    [L.rPole * 2.30, 0.044 * S],
    [L.rPole * 2.05, 0.056 * S],
    [0, 0.056 * S]
  ], 14);
  const lockCollar = markNamedPart(makeMesh('stand_lock_collar', lockCollarGeo, matBrass));
  lockCollar.position.set(0, L.woodColTopY - 0.004 * S, 0);
  baseGroup.add(lockCollar);
  lockCollarGeo.dispose();

  const screwStem = makeStrutBetween(
    'stand_thumbscrew_stem',
    [L.rPole * 1.5, L.woodColTopY + 0.026 * S, 0],
    [L.rPole * 4.4, L.woodColTopY + 0.026 * S, 0],
    0.007 * S,
    matBrass,
    { parent: baseGroup, embed: 0.008 * S }
  );
  if (screwStem) {
    const screwWing = makeMesh('stand_thumbscrew_wing', bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.042 * S, 0.022 * S, 0.005 * S, 1, 2.5)), matBrass);
    screwWing.position.set(L.rPole * 4.6, L.woodColTopY + 0.026 * S, 0);
    baseGroup.add(screwWing);
  }

  // Front atelier brass plaque on wooden hub
  const plaqueFrame = makeMesh('stand_atelier_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.042 * S, 0.012 * S, 0.004 * S, 1, 2.6)), matBrass);
  plaqueFrame.position.set(0, L.tripodHubY + 0.012 * S, 0.058 * S);
  baseGroup.add(plaqueFrame);

  const matPlaqueDecal = makeCanvasDecal('mat_atelier_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2118';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DFB664';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5DFAA';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER 42', w * 0.5, h * 0.42, w - 28);
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillText('HAUTE COUTURE', w * 0.5, h * 0.72, w - 32);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('stand_atelier_plaque_face', plaqueFrame, matPlaqueDecal, [0.076 * S, 0.032 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: baseGroup
  });

  // Miniature brass gooseneck display lamp clipped to back-left of column (drives nightMode)
  const lampClipY = L.woodColTopY - 0.05 * S;
  const lampClip = makeMesh('stand_lamp_clip', makeRoundedBox(0.032 * S, 0.034 * S, 0.038 * S, 0.006 * S, 1, 2.5), matBrass);
  lampClip.position.set(-L.rWoodCol * 0.95, lampClipY, -0.022 * S);
  baseGroup.add(lampClip);

  const lampNeckPts = [
    [-L.rWoodCol * 0.95, lampClipY, -0.028 * S],
    [-0.125 * S, lampClipY + 0.06 * S, -0.095 * S],
    [-0.165 * S, lampClipY + 0.18 * S, -0.065 * S],
    [-0.145 * S, lampClipY + 0.27 * S, 0.015 * S]
  ];
  const lampNeckGeo = makeTaperedTube(lampNeckPts, [0.008 * S, 0.007 * S, 0.006 * S, 0.006 * S], 12, 8, { capEnds: true });
  const lampNeck = makeMesh('stand_lamp_gooseneck', lampNeckGeo, matBrass);
  baseGroup.add(lampNeck);
  lampNeckGeo.dispose();

  const lampHeadPivot = mountPivotAtLocal('display_lamp_pivot', baseGroup, [-0.145 * S, lampClipY + 0.27 * S, 0.015 * S], {
    role: 'lamp_aim',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y'],
    limitsDeg: { x: [-40, 40], y: [-60, 60] }
  });
  const lampShadeGeo = makeLatheProfile([
    [0, 0.048 * S],
    [0.016 * S, 0.044 * S],
    [0.034 * S, 0.014 * S],
    [0.038 * S, 0],
    [0.030 * S, 0],
    [0.012 * S, 0.036 * S],
    [0, 0.038 * S]
  ], 12);
  const lampShade = markNamedPart(makeMesh('stand_lamp_shade', lampShadeGeo, matBrass));
  lampShade.rotation.set(0.55, 0, -0.78);
  lampHeadPivot.add(lampShade);
  lampShadeGeo.dispose();

  const lampBulb = makeMesh('stand_lamp_bulb', new THREE.SphereGeometry(0.016 * S, 8, 6), matLampGlow, false);
  lampBulb.position.set(0.012 * S, 0.014 * S, 0.008 * S);
  lampHeadPivot.add(lampBulb);

  // ---- 2. Swivel Dressmaker Torso Bust (Zeroed Rest Pose) ----
  const torsoSwivel = markNamedPart(mountPivotAtLocal('torso_swivel_pivot', animGroup, [0, L.torsoBaseY, 0], {
    role: 'display_turntable',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));

  const torsoSpec = createHumanoidTorsoSpec({
    torsoH: L.torsoH,
    chestRx: 0.165 * S,
    chestRz: 0.122 * S,
    waistTuck: 0.68,
    hipFlare: 1.06,
    lordosisArch: 0.016 * S
  });

  const torsoGeo = torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 22, smoothCapNormals: true });
  const torsoMesh = markNamedPart(makeMesh('mannequin_linen_bust', torsoGeo, matLinen));
  torsoSwivel.add(torsoMesh);
  torsoGeo.dispose();

  // Bottom turned wooden hem cap & brass receiver ring
  const botSlice = torsoSpec.evalAtY(0.01 * S);
  const botCapGeo = makeLatheProfile([
    [0, -0.022 * S],
    [botSlice.rx * 0.42, -0.022 * S],
    [botSlice.rx * 0.98, -0.008 * S],
    [botSlice.rx * 1.01, 0.016 * S],
    [0, 0.018 * S]
  ], 18, [1.0, 1.0, botSlice.rz / Math.max(0.001, botSlice.rx)]);
  const botCap = markNamedPart(makeMesh('mannequin_bottom_cap', botCapGeo, matWood));
  botCap.position.set(0, 0, botSlice.cz);
  torsoSwivel.add(botCap);
  botCapGeo.dispose();

  // Turned wooden neck collar & beehive/acorn finial
  const topSlice = torsoSpec.evalAtY(L.torsoH);
  const neckCollarGeo = makeLatheProfile([
    [0, -0.018 * S],
    [0.064 * S, -0.015 * S],
    [0.068 * S, 0.012 * S],
    [0.058 * S, 0.042 * S],
    [0.062 * S, 0.056 * S],
    [0, 0.056 * S]
  ], 16);
  const neckCollar = markNamedPart(makeMesh('mannequin_neck_collar', neckCollarGeo, matWood));
  neckCollar.position.set(0, L.torsoH - 0.010 * S, topSlice.cz);
  torsoSwivel.add(neckCollar);
  neckCollarGeo.dispose();

  const neckRingGeo = new THREE.TorusGeometry(0.062 * S, 0.007 * S, 8, 18);
  const neckRing = makeMesh('mannequin_neck_brass_ring', neckRingGeo, matBrass);
  neckRing.rotation.x = Math.PI / 2;
  neckRing.position.set(0, L.torsoH + 0.044 * S, topSlice.cz);
  torsoSwivel.add(neckRing);
  neckRingGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.042 * S, 0.022 * S],
    [0.046 * S, 0.046 * S],
    [0.032 * S, 0.070 * S],
    [0.016 * S, 0.088 * S],
    [0.008 * S, 0.102 * S],
    [0, 0.108 * S]
  ], 16);
  const neckFinial = markNamedPart(makeMesh('mannequin_neck_finial', finialGeo, matWood));
  neckFinial.position.set(0, L.torsoH + 0.046 * S, topSlice.cz);
  torsoSwivel.add(neckFinial);
  finialGeo.dispose();

  // Sculpted wooden armhole (armscye) end-caps on left & right shoulders
  const armY = L.torsoH * 0.78;
  const armSlice = torsoSpec.evalAtY(armY);
  const armCapGeo = makeLatheProfile([
    [0, -0.012 * S],
    [0.052 * S, -0.010 * S],
    [0.058 * S, 0.004 * S],
    [0.048 * S, 0.012 * S],
    [0, 0.014 * S]
  ], 14, [1.0, 1.0, 1.28]);
  for (const sgn of [-1, 1]) {
    const armCap = makeMesh(`mannequin_armhole_${sgn > 0 ? 'l' : 'r'}`, armCapGeo, matWood);
    armCap.position.set(sgn * (armSlice.rx - 0.008 * S), armY, armSlice.cz);
    armCap.rotation.z = sgn > 0 ? -Math.PI / 2 : Math.PI / 2;
    torsoSwivel.add(armCap);
  }
  armCapGeo.dispose();

  // ---- 3. Tailor's Princess Seam Tapes & Waist Tape ----
  const seamAngles = [
    ['center_front', 0],
    ['center_back', Math.PI],
    ['princess_fl', 0.56],
    ['princess_fr', -0.56],
    ['princess_bl', Math.PI - 0.54],
    ['princess_br', -Math.PI + 0.54]
  ];
  for (const [sName, ang] of seamAngles) {
    const pts = [];
    const steps = 10;
    for (let k = 0; k <= steps; k++) {
      const y = (0.03 + 0.93 * (k / steps)) * L.torsoH;
      pts.push(torsoSpec.evalSurfaceAt(y, ang, 0.003 * S));
    }
    const seamGeo = makeTaperedTube(pts, 0.0042 * S, 12, 6, { profile: 'strap', aspect: 0.45, capEnds: true });
    const seamMesh = makeMesh(`mannequin_seam_${sName}`, seamGeo, matSeam, false);
    torsoSwivel.add(seamMesh);
    seamGeo.dispose();
  }

  for (const [bandName, yFrac, rBand] of [['bust_line', 0.67, 0.0045 * S], ['waist_tape', 0.38, 0.0072 * S]]) {
    const bandY = L.torsoH * yFrac;
    const ringPts = [];
    const segs = 22;
    for (let k = 0; k < segs; k++) {
      const ang = (k / segs) * Math.PI * 2;
      ringPts.push(torsoSpec.evalSurfaceAt(bandY, ang, 0.004 * S));
    }
    const ringGeo = makeTaperedTube(ringPts, rBand, 22, 6, { closed: true, profile: 'strap', aspect: 0.5 });
    const ringMesh = makeMesh(`mannequin_${bandName}`, ringGeo, matSeam, false);
    torsoSwivel.add(ringMesh);
    ringGeo.dispose();
  }

  // Rear sizing woven label on upper back (ensures back_34 visual richness)
  const backTagHolder = makeMesh('mannequin_back_label_pad', makeRoundedBox(0.062 * S, 0.034 * S, 0.008 * S, 0.002 * S, 1, 2.4), matSeam, false);
  const backPt = torsoSpec.evalSurfaceAt(L.torsoH * 0.80, Math.PI, 0.002 * S);
  backTagHolder.position.set(backPt[0], backPt[1], backPt[2]);
  torsoSwivel.add(backTagHolder);

  const matSizeDecal = makeCanvasDecal('mat_mannequin_size_tag', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7EFE2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8E2D3C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#2D2926';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SIZE 38', w * 0.5, h * 0.52, w - 20);
  }, { width: 128, height: 64, roughness: 0.72, metalness: 0.0 });
  mountSurfaceDecal('mannequin_back_size_decal', backTagHolder, matSizeDecal, [0.054 * S, 0.026 * S], {
    face: '-z',
    surfaceOffset: 0.0035 * S,
    parent: torsoSwivel
  });

  // ---- 4. Optional Draped Tailored Half-Skirt & Shoulder Swatch (Structure Knob 1) ----
  if (hasDrapedSkirt) {
    const skirtShellGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.39, {
      segY: 10,
      segA: 24,
      openFrontDeg: 58,
      clearance: 0.011 * S,
      thickness: 0.008 * S,
      hemFlare: 0.048 * S
    });
    const skirtShell = markNamedPart(makeMesh('mannequin_draped_peplum', skirtShellGeo, matDrape));
    torsoSwivel.add(skirtShell);
    skirtShellGeo.dispose();

    // Flowing asymmetric back/side bustle drape panel
    const bustleGeo = makeSubdividedSheet(0.32 * S, 0.28 * S, 0.008 * S, {
      segX: 12,
      segY: 8,
      topWidthRatio: 0.72,
      bottomWidthRatio: 1.28,
      curveZ: -0.045 * S,
      wrapCurvX: 1.45,
      pleatAmp: 0.012 * S,
      pleatCount: 6,
      centered: false
    });
    const bustleMesh = markNamedPart(makeMesh('mannequin_pleated_drape', bustleGeo, matDrape));
    const bustleTop = torsoSpec.evalSurfaceAt(L.torsoH * 0.36, Math.PI * 0.85, 0.016 * S);
    bustleMesh.position.set(bustleTop[0] * 0.45, bustleTop[1], bustleTop[2]);
    bustleMesh.rotation.y = Math.PI * 0.88;
    torsoSwivel.add(bustleMesh);
    bustleGeo.dispose();

    // Waist sash belt & side bow knot
    const sashY = L.torsoH * 0.385;
    const sashPts = [];
    for (let k = 0; k < 22; k++) {
      const ang = (k / 22) * Math.PI * 2;
      sashPts.push(torsoSpec.evalSurfaceAt(sashY, ang, 0.019 * S));
    }
    const sashGeo = makeTaperedTube(sashPts, 0.015 * S, 22, 8, { closed: true, profile: 'strap', aspect: 0.42 });
    const sashMesh = markNamedPart(makeMesh('mannequin_waist_sash', sashGeo, matDrape));
    torsoSwivel.add(sashMesh);
    sashGeo.dispose();

    const bowPt = torsoSpec.evalSurfaceAt(sashY, 0.92, 0.028 * S);
    const bowKnot = makeMesh('mannequin_sash_knot', makeRoundedBox(0.032 * S, 0.028 * S, 0.022 * S, 0.008 * S, 1, 2.2), matDrape);
    bowKnot.position.set(bowPt[0], bowPt[1], bowPt[2]);
    bowKnot.rotation.y = 0.92;
    torsoSwivel.add(bowKnot);

    const ribbonGeo = makeCurvedPatch(0.048 * S, 0.14 * S, 0.006 * S, 0.012 * S, 0.018 * S, { segX: 6, segY: 6 });
    for (const [rIdx, rxOff, rzRot] of [[1, -0.014 * S, 0.22], [2, 0.014 * S, -0.18]]) {
      const ribbon = makeMesh(`mannequin_sash_tail_${rIdx}`, ribbonGeo, matDrape);
      ribbon.position.set(bowPt[0] + rxOff, bowPt[1] - 0.072 * S, bowPt[2] + 0.012 * S);
      ribbon.rotation.set(0.12, 0.92, rzRot);
      torsoSwivel.add(ribbon);
    }
    ribbonGeo.dispose();

    // Asymmetric pinned fabric lapel swatch over left shoulder
    const swatchGeo = makeCurvedPatch(0.11 * S, 0.19 * S, 0.007 * S, 0.028 * S, 0.036 * S, { segX: 8, segY: 8, oval: 0.35 });
    const swatchPt = torsoSpec.evalSurfaceAt(L.torsoH * 0.72, 0.46, 0.012 * S);
    const swatchMesh = makeMesh('mannequin_shoulder_swatch', swatchGeo, matDrape);
    swatchMesh.position.set(swatchPt[0], swatchPt[1], swatchPt[2]);
    swatchMesh.rotation.set(-0.22, 0.42, 0.18);
    torsoSwivel.add(swatchMesh);
    swatchGeo.dispose();

    const brooch = makeMesh('mannequin_swatch_brooch', bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.006 * S], [0.016 * S, -0.004 * S], [0.018 * S, 0.005 * S], [0.010 * S, 0.010 * S], [0, 0.011 * S]
    ], 12)), matBrass);
    brooch.position.set(swatchPt[0] + 0.006 * S, swatchPt[1] + 0.042 * S, swatchPt[2] + 0.018 * S);
    brooch.rotation.x = Math.PI / 2 - 0.22;
    torsoSwivel.add(brooch);
  }

  // ---- 5. Optional Tailor's Tools: Measuring Tape, Pincushion, Tray, Spools & Shears (Structure Knob 2) ----
  if (hasTailorTools) {
    // Draped yellow tailor's measuring tape around neck and down front chest
    const tapePts = [
      torsoSpec.evalSurfaceAt(L.torsoH * 0.46, 0.38, 0.015 * S),
      torsoSpec.evalSurfaceAt(L.torsoH * 0.68, 0.42, 0.014 * S),
      torsoSpec.evalSurfaceAt(L.torsoH * 0.89, 0.56, 0.014 * S),
      [0.068 * S, L.torsoH + 0.012 * S, topSlice.cz - 0.015 * S],
      [0, L.torsoH + 0.015 * S, topSlice.cz - 0.066 * S],
      [-0.068 * S, L.torsoH + 0.012 * S, topSlice.cz - 0.015 * S],
      torsoSpec.evalSurfaceAt(L.torsoH * 0.89, -0.56, 0.014 * S),
      torsoSpec.evalSurfaceAt(L.torsoH * 0.68, -0.44, 0.014 * S),
      torsoSpec.evalSurfaceAt(L.torsoH * 0.54, -0.40, 0.015 * S)
    ];
    const tapeGeo = makeTaperedTube(tapePts, 0.013 * S, 24, 6, { profile: 'strap', aspect: 0.24, capEnds: true });
    const tapeMesh = markNamedPart(makeMesh('tailor_measuring_tape', tapeGeo, matTape));
    torsoSwivel.add(tapeMesh);
    tapeGeo.dispose();

    const tipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.016 * S, 0.008 * S, 0.002 * S, 1, 2.5));
    for (const [tIdx, pt] of [[1, tapePts[0]], [2, tapePts[tapePts.length - 1]]]) {
      const tip = makeMesh(`tailor_tape_tip_${tIdx}`, tipGeo, matBrass);
      tip.position.set(pt[0], pt[1] - 0.006 * S, pt[2] + 0.004 * S);
      torsoSwivel.add(tip);
    }
    tipGeo.dispose();

    // Tomato velvet pincushion tied at right hip with 5 pearl-headed sewing pins
    const pinAnchor = torsoSpec.evalSurfaceAt(L.torsoH * 0.36, -1.25, 0.036 * S);
    const cushionGeo = makeSmoothBlob(0.040 * S, {
      wSeg: 12, hSeg: 10, amp: 0.08, freq: 5.0, scaleX: 1.05, scaleY: 0.72, scaleZ: 1.05, seed: 11
    });
    const cushionMesh = markNamedPart(makeMesh('tailor_pincushion', cushionGeo, matCushion));
    cushionMesh.position.set(pinAnchor[0], pinAnchor[1], pinAnchor[2]);
    torsoSwivel.add(cushionMesh);
    cushionGeo.dispose();

    makeStrutBetween(
      'tailor_pincushion_cord',
      torsoSpec.evalSurfaceAt(L.torsoH * 0.39, -1.25, 0.002 * S),
      [pinAnchor[0], pinAnchor[1] + 0.015 * S, pinAnchor[2]],
      0.004 * S,
      matSeam,
      { parent: torsoSwivel, embed: 0.008 * S }
    );

    const pinHeadGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    const pinDirs = [
      [-0.032, 0.036, 0.018],
      [-0.012, 0.044, -0.022],
      [-0.040, 0.014, -0.012],
      [0.014, 0.042, 0.020],
      [-0.024, 0.028, 0.034]
    ];
    for (let pIdx = 0; pIdx < pinDirs.length; pIdx++) {
      const d = pinDirs[pIdx];
      const tipPos = [
        pinAnchor[0] + d[0] * S,
        pinAnchor[1] + d[1] * S,
        pinAnchor[2] + d[2] * S
      ];
      makeStrutBetween(`tailor_pin_shaft_${pIdx + 1}`, pinAnchor, tipPos, 0.0018 * S, matSteel, {
        parent: torsoSwivel,
        embed: 0.004 * S
      });
      const pinHead = makeMesh(`tailor_pin_head_${pIdx + 1}`, pinHeadGeo, pIdx % 2 === 0 ? matPearl : matBrass, false);
      pinHead.position.set(tipPos[0], tipPos[1], tipPos[2]);
      torsoSwivel.add(pinHead);
    }
    pinHeadGeo.dispose();

    // Mid-column turned wooden accessory tray with thread spools, shears & tailor's chalk
    const trayGeo = makeLatheProfile([
      [0, -0.018 * S],
      [L.rWoodCol * 1.45, -0.018 * S],
      [L.rTray * 0.96, -0.006 * S],
      [L.rTray, 0.014 * S],
      [L.rTray - 0.012 * S, 0.014 * S],
      [L.rTray - 0.014 * S, 0.002 * S],
      [L.rWoodCol * 1.12, 0.002 * S],
      [0, 0.002 * S]
    ], 20);
    const trayMesh = markNamedPart(makeMesh('stand_accessory_tray', trayGeo, matWood));
    trayMesh.position.set(0, L.trayY, 0);
    baseGroup.add(trayMesh);
    trayGeo.dispose();

    const spoolFlangeGeo = makeLatheProfile([
      [0, 0], [0.020 * S, 0], [0.020 * S, 0.007 * S], [0.012 * S, 0.008 * S],
      [0.012 * S, 0.040 * S], [0.020 * S, 0.041 * S], [0.020 * S, 0.048 * S], [0, 0.048 * S]
    ], 12);
    const spoolThreadGeo = makeLatheProfile([
      [0, 0.007 * S], [0.0175 * S, 0.008 * S], [0.0185 * S, 0.024 * S], [0.0175 * S, 0.040 * S], [0, 0.041 * S]
    ], 12);

    const spoolPlacements = [
      [1, 0.078 * S, 0.044 * S, matDrape],
      [2, 0.046 * S, 0.082 * S, matTape],
      [3, -0.068 * S, 0.062 * S, matLinen]
    ];
    for (const [spIdx, sx, sz, threadMat] of spoolPlacements) {
      const spWood = makeMesh(`tailor_spool_wood_${spIdx}`, spoolFlangeGeo, matWood);
      const spThread = makeMesh(`tailor_spool_thread_${spIdx}`, spoolThreadGeo, threadMat);
      const tilt = (rand() - 0.5) * 0.06;
      spWood.position.set(sx, L.trayY + 0.001 * S, sz);
      spThread.position.set(sx, L.trayY + 0.001 * S, sz);
      spWood.rotation.z = tilt;
      spThread.rotation.z = tilt;
      baseGroup.add(spWood, spThread);
    }
    spoolFlangeGeo.dispose();
    spoolThreadGeo.dispose();

    // Brass tailor's shears resting on back-right of tray
    const shearBladeGeo = makeBeveledExtrude(
      [[-0.006 * S, 0], [0.007 * S, 0], [0.004 * S, 0.095 * S], [-0.001 * S, 0.115 * S], [-0.006 * S, 0.092 * S]],
      0.004 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 }
    );
    const shearLoopGeo = new THREE.TorusGeometry(0.016 * S, 0.004 * S, 6, 12);
    const shearOrigin = [-0.055 * S, L.trayY + 0.008 * S, -0.055 * S];
    for (const [bIdx, bYaw, bYOff] of [[1, 0.42, 0], [2, 0.68, 0.004 * S]]) {
      const blade = makeMesh(`tailor_shears_blade_${bIdx}`, shearBladeGeo, matSteel);
      blade.rotation.set(Math.PI / 2, bYaw, 0);
      blade.position.set(shearOrigin[0], shearOrigin[1] + bYOff, shearOrigin[2]);
      baseGroup.add(blade);
    }
    for (const [hIdx, hx, hz] of [[1, -0.072 * S, -0.074 * S], [2, -0.044 * S, -0.088 * S]]) {
      const loop = makeMesh(`tailor_shears_handle_${hIdx}`, shearLoopGeo, matBrass);
      loop.rotation.x = Math.PI / 2;
      loop.position.set(hx, L.trayY + 0.009 * S, hz);
      baseGroup.add(loop);
    }
    shearBladeGeo.dispose();
    shearLoopGeo.dispose();

    // Triangular tailor's chalk wedge on tray
    const chalkGeo = makeBeveledExtrude(
      [[-0.022 * S, -0.016 * S], [0.022 * S, -0.016 * S], [0, 0.022 * S]],
      0.009 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 }
    );
    const chalkMesh = makeMesh('tailor_chalk_wedge', chalkGeo, matPearl);
    chalkMesh.position.set(0.072 * S, L.trayY + 0.006 * S, -0.048 * S);
    chalkMesh.rotation.y = 0.55;
    baseGroup.add(chalkMesh);
    chalkGeo.dispose();
  }

  // ---- 6. Sockets & Analytical Colliders ----
  addSocket('neck_mount', torsoSwivel, [0, L.torsoH + 0.02 * S, topSlice.cz], [0, 0, 0], {
    accepts: ['hat', 'cape_gear', 'prop_small']
  });
  const frontChestPt = torsoSpec.evalSurfaceAt(L.torsoH * 0.68, 0, 0.012 * S);
  addSocket('torso_display', torsoSwivel, frontChestPt, [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('tray_slot', animGroup, [0.06 * S, L.trayY + 0.015 * S, 0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([colMesh, poleMesh], {
    name: 'col_mannequin_stand',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
    pad: 0.04 * S,
    layer: 'prop'
  });
  addAutoCollider(torsoMesh, {
    name: 'col_mannequin_bust',
    type: 'capsule',
    parentNode: torsoSwivel,
    axis: 'y',
    pad: 0.02 * S,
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