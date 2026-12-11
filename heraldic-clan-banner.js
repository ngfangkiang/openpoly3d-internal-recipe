// Asset: heraldic_clan_banner | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Standing medieval heraldic clan banner with stepped stone plinth, skinned cloth tapestry, finial core, and optional hanging lanterns & shield trophy.
export const meta = {
  id: 'heraldic_clan_banner',
  name: 'Heraldic Clan Banner',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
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
  affordances: ['placeable_floor', 'landmark_signifier', 'night_luminaire', 'customizable_colorway'],
  sceneTags: ['medieval', 'heraldic', 'banner', 'clan', 'standard', 'signage', 'fantasy', 'castle'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Ground-level anchor in front of the plinth for tribute props or status markers',
    top_stack: 'Tip of the upper spear finial for crowning VFX or status icons',
    wall_mount: 'Rear staff clamp point for optional wall-bracket or courtyard tether'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_lion',
      options: ['crimson_lion', 'azure_griffin', 'emerald_stag', 'obsidian_raven']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bannerHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.85,
      min: 2.20,
      max: 3.60,
      step: 0.15
    },
    hasSideLanterns: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasShieldTrophy: {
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
      label: 'Crimson Lion Standard',
      values: { colorway: 'crimson_lion', accentColor: '', bannerHeight: 2.85, hasSideLanterns: true, hasShieldTrophy: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Field Scout Pennant',
      values: { colorway: 'emerald_stag', accentColor: '', bannerHeight: 2.20, hasSideLanterns: false, hasShieldTrophy: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Citadel War Standard',
      values: { colorway: 'azure_griffin', accentColor: '', bannerHeight: 3.55, hasSideLanterns: true, hasShieldTrophy: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Obsidian Watchfire Banner',
      values: { colorway: 'obsidian_raven', accentColor: '#00E5FF', bannerHeight: 3.00, hasSideLanterns: true, hasShieldTrophy: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tournament Shield Standard',
      values: { colorway: 'azure_griffin', accentColor: '#FF9E2C', bannerHeight: 2.55, hasSideLanterns: false, hasShieldTrophy: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'medieval_brazier_stand',
    'heraldic_wall_tapestry',
    'castle_tournament_arch',
    'ironbound_weapon_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeBonePivot, registerJoint,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
    wrapRibbonOnSurface, bindAutoSkinByAxis,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_lion', 'azure_griffin', 'emerald_stag', 'obsidian_raven'], 'crimson_lion');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bannerHeight = clamp(options.bannerHeight, 2.20, 3.60, 2.85);
  const hasSideLanterns = options.hasSideLanterns !== undefined ? Boolean(options.hasSideLanterns) : true;
  const hasShieldTrophy = options.hasShieldTrophy !== undefined ? Boolean(options.hasShieldTrophy) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bannerHeight, hasSideLanterns, hasShieldTrophy, nightMode, scale: scaleVal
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
    crimson_lion:   { cloth: '#B8323E', trimCloth: '#E6B84C', wood: '#7C4F2B', stone: '#7C838E', iron: '#383F49', brass: '#D4A24C', leather: '#5A3A22', glow: '#FF9E2C', motto: 'CLAN LEONIS', emblem: 'LION' },
    azure_griffin:  { cloth: '#2B5EA8', trimCloth: '#E6C25A', wood: '#8C6239', stone: '#868D98', iron: '#3C4654', brass: '#DFB256', leather: '#4E3624', glow: '#4CC9F0', motto: 'CLAN GRYPHON', emblem: 'GRIFFIN' },
    emerald_stag:   { cloth: '#2E784D', trimCloth: '#E0C068', wood: '#6E4726', stone: '#76807C', iron: '#3A4240', brass: '#CCA04A', leather: '#523822', glow: '#70E088', motto: 'CLAN CERVUS', emblem: 'STAG' },
    obsidian_raven: { cloth: '#343A48', trimCloth: '#C8A24A', wood: '#4E3728', stone: '#5E6470', iron: '#2A2F38', brass: '#B8965A', leather: '#3B2A20', glow: '#00E5FF', motto: 'CLAN CORVUS', emblem: 'RAVEN' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_lion;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = bannerHeight * S;
  const plinthBotH = 0.16 * S;
  const plinthTopH = 0.18 * S;
  const plinthH = plinthBotH + plinthTopH;
  const rPlinthBot = 0.38 * S;
  const rPlinthTop = 0.27 * S;
  const rPole = 0.046 * S;
  const poleTopY = totalH - 0.34 * S;
  const crossbarY = poleTopY - 0.18 * S;
  const crossbarHalfW = 0.56 * S;
  const rCrossbar = 0.028 * S;
  const clothW = 0.86 * S;
  const clothH = Math.max(0.95 * S, crossbarY - plinthH - 0.52 * S);
  const clothThick = 0.014 * S;
  const bannerTopY = crossbarY - rCrossbar - 0.032 * S;
  const bannerZ = rPole + 0.024 * S;
  const finialH = 0.36 * S;
  const finialCoreY = poleTopY + 0.13 * S;
  const lanternX = crossbarHalfW - 0.06 * S;
  const rLantern = 0.085 * S;
  const lanternChainL = 0.14 * S;

  const L = strictLayout({
    S, totalH, plinthBotH, plinthTopH, plinthH, rPlinthBot, rPlinthTop,
    rPole, poleTopY, crossbarY, crossbarHalfW, rCrossbar,
    clothW, clothH, clothThick, bannerTopY, bannerZ,
    finialH, finialCoreY, lanternX, rLantern, lanternChainL,
    hasSideLanterns, hasShieldTrophy
  });

  const matStone = makeMat('mat_banner_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_banner_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03
  });
  const matLeather = makeMat('mat_banner_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather'
  });
  const matCloth = makeMat('mat_banner_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matTrimCloth = makeMat('mat_banner_cloth_trim', 'cloth_accent', {
    color: pal.trimCloth, roughness: 0.78, metalness: 0.06, microKind: 'cloth_fold'
  });
  const matIron = makeMat('mat_banner_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_banner_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_banner_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_banner_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matTapestry = makeCanvasDecal('mat_banner_tapestry', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.cloth,
      primaryColor: pal.trimCloth,
      accentColor: '#FFF6E5'
    });
    ctx2d.strokeStyle = pal.trimCloth;
    ctx2d.lineWidth = 18;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(40, 40, w - 80, h - 80);

    ctx2d.fillStyle = pal.iron;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.20);
    ctx2d.lineTo(w * 0.74, h * 0.27);
    ctx2d.lineTo(w * 0.69, h * 0.55);
    ctx2d.lineTo(w * 0.5, h * 0.68);
    ctx2d.lineTo(w * 0.31, h * 0.55);
    ctx2d.lineTo(w * 0.26, h * 0.27);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.lineWidth = 10;
    ctx2d.strokeStyle = pal.trimCloth;
    ctx2d.stroke();

    ctx2d.fillStyle = pal.trimCloth;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.28);
    ctx2d.lineTo(w * 0.60, h * 0.40);
    ctx2d.lineTo(w * 0.56, h * 0.54);
    ctx2d.lineTo(w * 0.5, h * 0.59);
    ctx2d.lineTo(w * 0.44, h * 0.54);
    ctx2d.lineTo(w * 0.40, h * 0.40);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.42, 24, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = pal.trimCloth;
    ctx2d.fillRect(w * 0.14, h * 0.74, w * 0.72, h * 0.11);
    ctx2d.fillStyle = '#2B1E12';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.motto, w * 0.5, h * 0.795, w * 0.64);
  }, {
    width: 512, height: 512, roughness: 0.82, metalness: 0.04,
    transparent: false, doubleSide: true, polygonOffset: false
  });

  const matPlaqueDecal = makeCanvasDecal('mat_banner_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2E343E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.emblem, w * 0.5, h * 0.5, w - 40);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.30, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_lion;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_banner_stone) matByName.mat_banner_stone.color.set(p.stone);
    if (matByName.mat_banner_wood) matByName.mat_banner_wood.color.set(p.wood);
    if (matByName.mat_banner_leather) matByName.mat_banner_leather.color.set(p.leather);
    if (matByName.mat_banner_cloth) matByName.mat_banner_cloth.color.set(p.cloth);
    if (matByName.mat_banner_cloth_trim) matByName.mat_banner_cloth_trim.color.set(p.trimCloth);
    if (matByName.mat_banner_iron) matByName.mat_banner_iron.color.set(p.iron);
    if (matByName.mat_banner_brass) matByName.mat_banner_brass.color.set(p.brass);
    if (matByName.mat_banner_emissive) {
      matByName.mat_banner_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_banner_emissive, gHex, 0.22);
      setNightEmissive(matByName.mat_banner_emissive, gHex, 1.55);
    }
  });

  // 1. Stepped Octagonal Stone Plinth & Iron Base Anchors
  const plinthBotGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0], [L.rPlinthBot, 0], [L.rPlinthBot * 0.96, L.plinthBotH * 0.82],
    [L.rPlinthBot * 0.88, L.plinthBotH], [0, L.plinthBotH]
  ], 8)));
  const plinthBot = markNamedPart(makeMesh('banner_plinth_base', plinthBotGeo, matStone));
  animGroup.add(plinthBot);
  plinthBotGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.plinthBotH - 0.01 * S], [L.rPlinthTop, L.plinthBotH - 0.01 * S],
    [L.rPlinthTop * 0.92, L.plinthH * 0.88], [L.rPlinthTop * 0.80, L.plinthH], [0, L.plinthH]
  ], 8)));
  const plinthTop = markNamedPart(makeMesh('banner_plinth_tier', plinthTopGeo, matStone));
  animGroup.add(plinthTop);
  plinthTopGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.02 * S], [0.13 * S, L.plinthH - 0.02 * S],
    [0.12 * S, L.plinthH + 0.04 * S], [0.088 * S, L.plinthH + 0.09 * S],
    [0.072 * S, L.plinthH + 0.16 * S], [0, L.plinthH + 0.16 * S]
  ], lodSeg(16, 10)));
  const baseCollar = markNamedPart(makeMesh('banner_base_collar', collarGeo, matIron));
  animGroup.add(baseCollar);
  collarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    makeStrutBetween(
      `plinth_gusset_${i + 1}`,
      [ca * (L.rPlinthTop * 0.84), L.plinthBotH + 0.02 * S, sa * (L.rPlinthTop * 0.84)],
      [ca * (L.rPole + 0.025 * S), L.plinthH + 0.12 * S, sa * (L.rPole + 0.025 * S)],
      [0.024 * S, 0.018 * S],
      matIron,
      { embed: 0.018 * S, radialSeg: 6, parent: animGroup }
    );
    const riv = makeMesh(`collar_rivet_${i + 1}`, rivetGeo, matBrass);
    riv.position.set(ca * 0.092 * S, L.plinthH + 0.065 * S, sa * 0.092 * S);
    animGroup.add(riv);
  }

  // Front plinth heraldic nameplate & rear rope cleat (back-3/4 detail)
  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.11 * S, 0.028 * S, 0.008 * S, 1, 2.8));
  const plaqueFrame = makeMesh('plinth_plaque_frame', plaqueFrameGeo, matBrass);
  plaqueFrame.position.set(0, L.plinthBotH + L.plinthTopH * 0.48, L.rPlinthTop * 0.88);
  animGroup.add(plaqueFrame);
  plaqueFrameGeo.dispose();

  mountSurfaceDecal('plinth_plaque_face', plaqueFrame, matPlaqueDecal, [0.185 * S, 0.082 * S], {
    face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
  });

  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.036 * S, 0.044 * S, 0.008 * S, 1, 2.8));
  const rearCleat = makeMesh('plinth_rear_cleat', cleatGeo, matIron);
  rearCleat.position.set(0, L.plinthBotH + L.plinthTopH * 0.50, -L.rPlinthTop * 0.87);
  animGroup.add(rearCleat);
  cleatGeo.dispose();

  const rearRing = makeMesh('plinth_rear_ring', new THREE.TorusGeometry(0.042 * S, 0.010 * S, 8, 12), matBrass);
  rearRing.position.set(0, L.plinthBotH + L.plinthTopH * 0.42, -L.rPlinthTop * 0.95);
  animGroup.add(rearRing);

  // 2. Main Hardwood Staff, Reinforcing Bands & Leather Grip Wrap
  const poleGeo = makeLatheProfile([
    [0, L.plinthH - 0.06 * S], [L.rPole * 1.12, L.plinthH - 0.06 * S],
    [L.rPole * 1.04, L.plinthH + 0.25 * S], [L.rPole, L.crossbarY - 0.12 * S],
    [L.rPole * 1.16, L.crossbarY], [L.rPole * 0.92, L.poleTopY],
    [0, L.poleTopY]
  ], lodSeg(16, 10));
  const poleMesh = markNamedPart(makeMesh('banner_main_staff', poleGeo, matWood));
  animGroup.add(poleMesh);
  poleGeo.dispose();

  const wrapGeo = wrapRibbonOnSurface(L.rPole * 1.02, L.plinthH + 0.32 * S, L.plinthH + 0.64 * S, {
    turns: 5, samples: 40, thickness: 0.008 * S, width: 0.028 * S, embed: 0.002 * S, profile: 'strap'
  });
  const gripWrap = markNamedPart(makeMesh('staff_leather_wrap', wrapGeo, matLeather));
  animGroup.add(gripWrap);
  wrapGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.028 * S], [L.rPole * 1.24, -0.028 * S], [L.rPole * 1.28, 0],
    [L.rPole * 1.24, 0.028 * S], [0, 0.028 * S]
  ], lodSeg(14, 10)));
  for (const [bIdx, by] of [[1, L.plinthH + 0.28 * S], [2, L.plinthH + 0.68 * S], [3, L.crossbarY - 0.24 * S]]) {
    const band = makeMesh(`staff_iron_band_${bIdx}`, bandGeo, matIron);
    band.position.set(0, by, 0);
    animGroup.add(band);
  }
  bandGeo.dispose();

  // 3. Crossbar, Center Heraldic Boss, Scroll Braces & End Finials
  const crossbarGeo = makeLatheProfile([
    [0, -L.crossbarHalfW], [L.rCrossbar * 0.85, -L.crossbarHalfW],
    [L.rCrossbar, -L.crossbarHalfW + 0.06 * S], [L.rCrossbar * 1.06, 0],
    [L.rCrossbar, L.crossbarHalfW - 0.06 * S], [L.rCrossbar * 0.85, L.crossbarHalfW],
    [0, L.crossbarHalfW]
  ], lodSeg(14, 10));
  const crossbar = markNamedPart(makeMesh('banner_crossbar', crossbarGeo, matWood));
  crossbar.rotation.z = -Math.PI / 2;
  crossbar.position.set(0, L.crossbarY, 0);
  animGroup.add(crossbar);
  crossbarGeo.dispose();

  const centerClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.12 * S, 0.13 * S, 0.016 * S, 2, 2.5));
  const centerClamp = markNamedPart(makeMesh('crossbar_center_clamp', centerClampGeo, matIron));
  centerClamp.position.set(0, L.crossbarY, 0);
  animGroup.add(centerClamp);
  centerClampGeo.dispose();

  const bossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.065 * S, 0.068 * S], [0.065 * S, 0.068 * S], [0.056 * S, -0.025 * S], [0, -0.078 * S], [-0.056 * S, -0.025 * S]],
    0.024 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const frontBoss = makeMesh('crossbar_front_boss', bossGeo, matBrass);
  frontBoss.position.set(0, L.crossbarY, 0.068 * S);
  animGroup.add(frontBoss);

  const rearClampPlate = makeMesh('crossbar_rear_boss', bossGeo, matBrass);
  rearClampPlate.rotation.y = Math.PI;
  rearClampPlate.position.set(0, L.crossbarY, -0.068 * S);
  animGroup.add(rearClampPlate);
  bossGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rCrossbar * 1.38, 0], [L.rCrossbar * 1.48, 0.025 * S],
    [L.rCrossbar * 0.95, 0.055 * S], [L.rCrossbar * 1.25, 0.095 * S],
    [L.rCrossbar * 0.45, 0.145 * S], [0, 0.165 * S]
  ], lodSeg(12, 8)));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const endCap = makeMesh(`crossbar_cap_${tag}`, capGeo, matBrass);
    endCap.rotation.z = sx > 0 ? -Math.PI / 2 : Math.PI / 2;
    endCap.position.set(sx * (L.crossbarHalfW - 0.01 * S), L.crossbarY, 0);
    animGroup.add(endCap);

    const scrollGeo = makeTaperedTube([
      [sx * (L.rPole * 0.72), L.crossbarY - 0.24 * S, 0],
      [sx * 0.14 * S, L.crossbarY - 0.19 * S, 0],
      [sx * 0.24 * S, L.crossbarY - 0.09 * S, 0],
      [sx * 0.34 * S, L.crossbarY - 0.005 * S, 0]
    ], [0.017 * S, 0.015 * S, 0.015 * S, 0.016 * S], 12, 8, { profile: 'rect', aspect: 0.75 });
    const scrollMesh = makeMesh(`crossbar_scroll_brace_${tag}`, scrollGeo, matIron);
    animGroup.add(scrollMesh);
    scrollGeo.dispose();
  }
  capGeo.dispose();

  // 4. Top Spearhead Finial & Energy Core (`core_pivot`)
  const finialBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.poleTopY - 0.03 * S], [L.rPole * 1.35, L.poleTopY - 0.03 * S],
    [L.rPole * 1.48, L.poleTopY + 0.02 * S], [L.rPole * 0.95, L.poleTopY + 0.06 * S],
    [0, L.poleTopY + 0.06 * S]
  ], lodSeg(14, 10)));
  const finialBase = markNamedPart(makeMesh('banner_finial_collar', finialBaseGeo, matBrass));
  animGroup.add(finialBase);
  finialBaseGeo.dispose();

  const cageGeo = new THREE.TorusGeometry(0.088 * S, 0.013 * S, 8, 16);
  const cageA = makeMesh('finial_cage_ring_a', cageGeo, matBrass);
  cageA.position.set(0, L.finialCoreY, 0);
  animGroup.add(cageA);
  const cageB = makeMesh('finial_cage_ring_b', cageGeo, matBrass);
  cageB.rotation.y = Math.PI / 2;
  cageB.position.set(0, L.finialCoreY, 0);
  animGroup.add(cageB);
  cageGeo.dispose();

  const spearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.22 * S], [0.068 * S, 0.06 * S], [0.032 * S, 0], [-0.032 * S, 0], [-0.068 * S, 0.06 * S]],
    0.024 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const spearTip = markNamedPart(makeMesh('banner_finial_spear', spearGeo, matBrass));
  spearTip.position.set(0, L.finialCoreY + 0.072 * S, 0);
  animGroup.add(spearTip);
  spearGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.finialCoreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.012, bobHz: 0.9 }
  }));
  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.048 * S, 0)));
  const coreGem = makeMesh('finial_core_crystal', coreGemGeo, matEmissive, false);
  corePivot.add(coreGem);
  coreGemGeo.dispose();

  // 5. Skinned Flowing Heraldic Cloth Banner (`flag_pivot` -> `flag_1..4_bone`)
  const ringGeo = new THREE.TorusGeometry(0.034 * S, 0.009 * S, 8, 12);
  for (let i = 0; i < 5; i++) {
    const rx = -L.clothW * 0.42 + (i / 4) * (L.clothW * 0.84);
    const ring = makeMesh(`banner_hang_ring_${i + 1}`, ringGeo, matBrass);
    ring.rotation.y = Math.PI / 2;
    ring.position.set(rx, L.crossbarY - 0.012 * S, L.bannerZ * 0.5);
    animGroup.add(ring);
  }
  ringGeo.dispose();

  const flagPivot = markNamedPart(makeBonePivot('flag_pivot', animGroup, [0, L.bannerTopY, L.bannerZ], {
    role: 'cloth_root',
    kind: 'skinned_bone',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-25, 35], z: [-18, 18] },
    idleMotion: { swayAmpDeg: 7, swayHz: 0.65 }
  }));

  const clothGeo = makeSubdividedSheet(L.clothW, L.clothH, L.clothThick, {
    segX: 12,
    segY: 16,
    topWidthRatio: 1.0,
    bottomWidthRatio: 0.92,
    curveZ: 0.085 * S,
    slopeZ: 0.025 * S,
    pleatAmp: 0.015 * S,
    pleatCount: 3,
    centered: false
  });
  const flagRig = bindAutoSkinByAxis('banner_cloth_mesh', clothGeo, matTapestry, {
    boneCount: 4,
    bonePrefix: 'flag',
    axis: 'y',
    invert: true,
    pinRoot: true,
    parent: flagPivot,
    shadow: true
  });
  clothGeo.dispose();
  flagRig.mesh.receiveShadow = false;
  markNamedPart(flagRig.mesh);

  for (const b of flagRig.bones) {
    registerJoint(b, {
      role: 'cloth_chain',
      kind: 'skinned_bone',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-18, 28], z: [-14, 14] }
    });
  }

  // Header trim bar & lower hem tassels anchored to skinned root/tip bones
  const headerTrimGeo = makeRoundedBox(L.clothW + 0.03 * S, 0.038 * S, 0.026 * S, 0.008 * S, 1, 2.4);
  const headerTrim = makeMesh('banner_header_trim', headerTrimGeo, matTrimCloth);
  headerTrim.position.set(0, -0.012 * S, 0);
  flagRig.bones[0].add(headerTrim);
  headerTrimGeo.dispose();

  const tasselGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.022 * S, -0.024 * S],
    [0.014 * S, -0.036 * S], [0.026 * S, -0.105 * S], [0, -0.112 * S]
  ], 10);
  for (const [tIdx, tx] of [[1, -L.clothW * 0.40], [2, 0], [3, L.clothW * 0.40]]) {
    const tassel = makeMesh(`banner_hem_tassel_${tIdx}`, tasselGeo, matTrimCloth);
    tassel.position.set(tx, flagRig.tipLocalPos[1] + 0.01 * S, flagRig.tipLocalPos[2]);
    flagRig.tipBone.add(tassel);
  }
  tasselGeo.dispose();

  // 6. Optional Structure A: Twin Hanging Medieval Lanterns
  if (L.hasSideLanterns) {
    const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rLantern * 1.18, 0], [L.rLantern * 0.95, 0.048 * S],
      [L.rLantern * 0.42, 0.088 * S], [0, 0.108 * S]
    ], 8));
    const lanternBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.045 * S], [L.rLantern * 0.65, -0.045 * S],
      [L.rLantern * 1.12, 0], [0, 0]
    ], 8));
    const lanternGlassGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 0.84, 0], [L.rLantern * 0.92, 0.16 * S], [0, 0.16 * S]
    ], 8);
    const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const lPivot = markNamedPart(mountPivotAtLocal(`lantern_${tag}_pivot`, animGroup, [sx * L.lanternX, L.crossbarY - L.rCrossbar, 0], {
        role: 'hanging_lantern',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-22, 22], z: [-18, 18] },
        idleMotion: { swayAmpDeg: 5, swayHz: 0.55 }
      }));

      makeStrutBetween(`lantern_chain_${tag}`, [0, 0.01 * S, 0], [0, -L.lanternChainL, 0], 0.010 * S, matIron, {
        embed: 0.012 * S, radialSeg: 6, parent: lPivot
      });

      const topY = -L.lanternChainL - 0.095 * S;
      const lCap = makeMesh(`lantern_cap_${tag}`, lanternCapGeo, matBrass);
      lCap.position.set(0, topY, 0);
      lPivot.add(lCap);

      const botY = topY - 0.16 * S;
      const lBase = makeMesh(`lantern_base_${tag}`, lanternBaseGeo, matIron);
      lBase.position.set(0, botY, 0);
      lPivot.add(lBase);

      const lGlass = makeMesh(`lantern_glass_${tag}`, lanternGlassGeo, matGlass, false);
      lGlass.position.set(0, botY, 0);
      lPivot.add(lGlass);

      const lFlame = makeMesh(`lantern_flame_${tag}`, flameGeo, matEmissive, false);
      lFlame.position.set(0, botY + 0.08 * S, 0);
      lPivot.add(lFlame);

      for (let m = 0; m < 4; m++) {
        const ma = (m * Math.PI) / 2 + Math.PI / 4;
        makeStrutBetween(
          `lantern_rib_${tag}_${m + 1}`,
          [Math.cos(ma) * L.rLantern * 0.94, botY - 0.005 * S, Math.sin(ma) * L.rLantern * 0.94],
          [Math.cos(ma) * L.rLantern * 0.98, topY + 0.005 * S, Math.sin(ma) * L.rLantern * 0.98],
          0.008 * S,
          matIron,
          { embed: 0.010 * S, radialSeg: 6, parent: lPivot }
        );
      }
    }
    lanternCapGeo.dispose(); lanternBaseGeo.dispose(); lanternGlassGeo.dispose(); flameGeo.dispose();
  }

  // 7. Optional Structure B: Hero Heater Shield Trophy & Crossed Halberd Shafts
  if (L.hasShieldTrophy) {
    const shieldY = L.plinthH + 0.34 * S;
    const shieldZ = L.rPole + 0.075 * S;

    makeStrutBetween('shield_mount_bracket', [0, shieldY, 0], [0, shieldY, shieldZ], 0.022 * S, matIron, {
      embed: 0.02 * S, radialSeg: 6, parent: animGroup
    });

    const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.19 * S, 0.22 * S], [0.19 * S, 0.22 * S], [0.18 * S, -0.02 * S], [0.10 * S, -0.17 * S], [0, -0.25 * S], [-0.10 * S, -0.17 * S], [-0.18 * S, -0.02 * S]],
      0.036 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }
    ));
    const shieldMesh = markNamedPart(makeMesh('trophy_heater_shield', shieldGeo, matCloth));
    shieldMesh.position.set(0, shieldY, shieldZ);
    shieldMesh.rotation.x = -0.12;
    animGroup.add(shieldMesh);
    shieldGeo.dispose();

    const bossDomeGeo = new THREE.SphereGeometry(0.052 * S, 12, 8);
    const shieldBoss = makeMesh('trophy_shield_boss', bossDomeGeo, matBrass);
    shieldBoss.scale.set(1, 1, 0.55);
    shieldBoss.position.set(0, shieldY + 0.02 * S, shieldZ + 0.026 * S);
    animGroup.add(shieldBoss);
    bossDomeGeo.dispose();

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      makeStrutBetween(
        `trophy_spear_${tag}`,
        [sx * -0.22 * S, L.plinthH + 0.02 * S, L.rPole + 0.038 * S],
        [sx * 0.28 * S, L.plinthH + 0.78 * S, L.rPole + 0.038 * S],
        0.015 * S,
        matWood,
        { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
      );
      const tip = makeMesh(`trophy_spear_tip_${tag}`, bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.028 * S, 0.12 * S, 4))), matIron);
      tip.position.set(sx * 0.295 * S, L.plinthH + 0.815 * S, L.rPole + 0.038 * S);
      tip.rotation.z = -sx * 0.58;
      animGroup.add(tip);
    }
  }
  rivetGeo.dispose();

  // 8. Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, 0, L.rPlinthBot + 0.18 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.poleTopY + L.finialH, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, L.crossbarY, -L.rPole - 0.035 * S], [0, Math.PI, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider([plinthBot, plinthTop], {
    name: 'col_banner_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([poleMesh, crossbar, finialBase], {
    name: 'col_banner_staff',
    type: 'capsule',
    axis: 'y',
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