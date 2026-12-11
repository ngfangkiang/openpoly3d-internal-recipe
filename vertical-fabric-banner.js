// Asset: vertical_fabric_banner | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Blueprint: Ceremonial & civic standing vertical fabric banner with weighted stone plinth,
// turned timber mast, wrought-iron cantilever arm, skinned swaying cloth sheet, and optional beacon lantern.

export const meta = {
  id: 'vertical_fabric_banner',
  name: 'Vertical Fabric Banner',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'directional_signage', 'swaying_cloth', 'customizable_colorway', 'night_illuminated'],
  sceneTags: ['banner', 'flag', 'fabric', 'signage', 'festival', 'heraldic', 'street', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Ground-level focal spot directly in front of the banner plinth for offerings or lanterns',
    top_stack: 'Crown apex of the banner mast for optional toppers or VFX status icons',
    wall_mount: 'Rear mast spine anchor for back-bracing against pillars or walls'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_crimson',
      options: ['royal_crimson', 'cerulean_guild', 'emerald_festival', 'obsidian_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bannerHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.80,
      min: 2.20,
      max: 3.60,
      step: 0.10
    },
    bannerWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.84,
      min: 0.62,
      max: 1.10,
      step: 0.04
    },
    hasBottomWeights: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasLanternCrest: {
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
      label: 'Royal Festival Banner',
      values: {
        colorway: 'royal_crimson',
        accentColor: '',
        bannerHeight: 2.80,
        bannerWidth: 0.84,
        hasBottomWeights: true,
        hasLanternCrest: true,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Market Pennant',
      values: {
        colorway: 'emerald_festival',
        accentColor: '',
        bannerHeight: 2.20,
        bannerWidth: 0.64,
        hasBottomWeights: false,
        hasLanternCrest: false,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Parade Standard',
      values: {
        colorway: 'cerulean_guild',
        accentColor: '',
        bannerHeight: 3.50,
        bannerWidth: 1.06,
        hasBottomWeights: true,
        hasLanternCrest: true,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Citadel Beacon Banner',
      values: {
        colorway: 'obsidian_gold',
        accentColor: '#00E5FF',
        bannerHeight: 3.00,
        bannerWidth: 0.88,
        hasBottomWeights: true,
        hasLanternCrest: true,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Wide Unweighted Tapestry',
      values: {
        colorway: 'royal_crimson',
        accentColor: '#FF9E2C',
        bannerHeight: 2.60,
        bannerWidth: 1.08,
        hasBottomWeights: false,
        hasLanternCrest: true,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'street_lamp_post',
    'wooden_market_signboard',
    'festival_lantern_arch',
    'heraldic_wall_shield'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    bindAutoSkinByAxis, inferSpatialPropRoleProfile,
    registerJoint, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_crimson', 'cerulean_guild', 'emerald_festival', 'obsidian_gold'], 'royal_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bannerHeight = clamp(options.bannerHeight, 2.20, 3.60, 2.80);
  const bannerWidth = clamp(options.bannerWidth, 0.62, 1.10, 0.84);
  const hasBottomWeights = options.hasBottomWeights !== undefined ? Boolean(options.hasBottomWeights) : true;
  const hasLanternCrest = options.hasLanternCrest !== undefined ? Boolean(options.hasLanternCrest) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, bannerHeight, bannerWidth, hasBottomWeights, hasLanternCrest, nightMode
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
    royal_crimson:    { cloth: '#B8323E', trimCloth: '#E6B84C', wood: '#7D4E2B', stone: '#7C838E', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C', title: 'ROYAL GRAND' },
    cerulean_guild:   { cloth: '#2B5EA8', trimCloth: '#E9DFC8', wood: '#6A4225', stone: '#76808C', iron: '#353D47', brass: '#CFA45A', glow: '#38BDF8', title: 'CIVIC GUILD' },
    emerald_festival: { cloth: '#2E7D52', trimCloth: '#F2C95D', wood: '#8A5A32', stone: '#84888C', iron: '#3E444B', brass: '#D9A74A', glow: '#FFD166', title: 'SPRING FAIR' },
    obsidian_gold:    { cloth: '#2C313C', trimCloth: '#D8A648', wood: '#4A3628', stone: '#58606C', iron: '#2A3038', brass: '#E2B454', glow: '#00E5FF', title: 'CITADEL AVE' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = bannerHeight / 2.80;
  const plinthW = Math.max(0.54, bannerWidth * 0.68);
  const plinthD = Math.max(0.46, plinthW * 0.84);
  const plinthH1 = 0.14 * S;
  const plinthH2 = 0.11 * S;
  const collarH = 0.18 * S;
  const mastBaseY = plinthH1 + plinthH2;
  const mastH = bannerHeight - mastBaseY - (hasLanternCrest ? 0.12 * S : 0.08 * S);
  const mastTopY = mastBaseY + mastH;
  const rPole = 0.044 * S;
  const crossbarY = mastTopY - 0.14 * S;
  const crossbarHalfW = bannerWidth * 0.5 + 0.11 * S;
  const rCrossbar = 0.026 * S;
  const bannerZ = rPole + 0.13 * S;
  const clothW = bannerWidth;
  const clothH = Math.max(1.15, (crossbarY - mastBaseY - 0.36 * S));
  const clothTopY = crossbarY - rCrossbar - 0.036 * S;
  const lanternY = mastTopY + 0.10 * S;
  const lanternZ = bannerZ + 0.04 * S;
  const topSocketY = hasLanternCrest ? lanternY + 0.24 * S : mastTopY + 0.18 * S;

  const L = strictLayout({
    S,
    plinthW,
    plinthD,
    plinthH1,
    plinthH2,
    collarH,
    mastBaseY,
    mastH,
    mastTopY,
    rPole,
    crossbarY,
    crossbarHalfW,
    rCrossbar,
    bannerZ,
    clothW,
    clothH,
    clothTopY,
    lanternY,
    lanternZ,
    topSocketY
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matStone = makeMat('mat_banner_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matCloth = makeMat('mat_banner_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
  });
  const matTrimCloth = makeMat('mat_banner_trim_cloth', 'cloth_accent', {
    color: pal.trimCloth, roughness: 0.78, metalness: 0.03, microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_banner_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_banner_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_banner_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_banner_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.12, metalness: 0.15, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_banner_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_banner_stone) matByName.mat_banner_stone.color.set(p.stone);
    if (matByName.mat_banner_cloth) matByName.mat_banner_cloth.color.set(p.cloth);
    if (matByName.mat_banner_trim_cloth) matByName.mat_banner_trim_cloth.color.set(p.trimCloth);
    if (matByName.mat_banner_wood) matByName.mat_banner_wood.color.set(p.wood);
    if (matByName.mat_banner_iron) matByName.mat_banner_iron.color.set(p.iron);
    if (matByName.mat_banner_brass) matByName.mat_banner_brass.color.set(p.brass);
    if (matByName.mat_banner_glow) {
      matByName.mat_banner_glow.color.set(gHex);
      setDayEmissive(matByName.mat_banner_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_banner_glow, gHex, 1.45);
    }
  });

  // ---- A. Weighted Stone Plinth & Forged Base ----
  const baseGroupMeshes = [];
  const plinthLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH1, L.plinthD, 0.022 * S, 2, smoothVal, 0.94));
  const plinthLower = markNamedPart(makeMesh('banner_plinth_lower', plinthLowerGeo, matStone));
  plinthLower.position.set(0, L.plinthH1 * 0.5, 0);
  animGroup.add(plinthLower);
  baseGroupMeshes.push(plinthLower);
  plinthLowerGeo.dispose();

  const plinthUpperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.74, L.plinthH2, L.plinthD * 0.74, 0.018 * S, 2, smoothVal, 0.90));
  const plinthUpper = markNamedPart(makeMesh('banner_plinth_upper', plinthUpperGeo, matStone));
  plinthUpper.position.set(0, L.plinthH1 + L.plinthH2 * 0.5 - 0.008 * S, 0);
  animGroup.add(plinthUpper);
  baseGroupMeshes.push(plinthUpper);
  plinthUpperGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0],
    [0.125 * S, 0],
    [0.118 * S, 0.04 * S],
    [0.092 * S, 0.07 * S],
    [0.078 * S, 0.14 * S],
    [0.068 * S, L.collarH],
    [0, L.collarH]
  ], 14);
  const baseCollar = markNamedPart(makeMesh('banner_plinth_collar', collarGeo, matIron));
  baseCollar.position.set(0, L.mastBaseY - 0.018 * S, 0);
  animGroup.add(baseCollar);
  baseGroupMeshes.push(baseCollar);
  collarGeo.dispose();

  const footClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.068 * S, 0.092 * S, 0.012 * S, 1, 2.8));
  const rBolt = 0.012 * S;
  const boltGeo = new THREE.SphereGeometry(rBolt, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const clampMesh = makeMesh(`banner_base_foot_${tag}`, footClampGeo, matIron);
      clampMesh.position.set(sx * (L.plinthW * 0.5 - 0.036 * S), 0.036 * S, sz * (L.plinthD * 0.5 - 0.036 * S));
      animGroup.add(clampMesh);
      baseGroupMeshes.push(clampMesh);

      const bolt = makeMesh(`banner_base_bolt_${tag}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.plinthW * 0.5 - 0.036 * S), 0.072 * S, sz * (L.plinthD * 0.5 - 0.036 * S));
      animGroup.add(bolt);
    }
  }
  footClampGeo.dispose();
  boltGeo.dispose();

  const plaqueW = L.plinthW * 0.54;
  const plaqueH = L.plinthH1 * 0.62;
  const plaqueGeo = makeRecessedPanel(plaqueW, plaqueH, 0.024 * S, 0.012 * S, 0.008 * S, 0.004 * S, { upAxis: '+z' });
  const plaqueMesh = markNamedPart(makeMesh('banner_plinth_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.plinthH1 * 0.52, L.plinthD * 0.5 + 0.004 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_banner_plinth_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF3D6';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.title, w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.32, metalness: 0.25, transparent: false });
  mountSurfaceDecal('banner_plinth_decal', plaqueMesh, matPlaqueDecal, [plaqueW * 0.82, plaqueH * 0.72], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.008 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.14 * S, 0],
    [0.02 * S, 0],
    [0.02 * S, 0.26 * S],
    [-0.03 * S, 0.24 * S],
    [-0.11 * S, 0.10 * S]
  ], 0.048 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const rearButtress = markNamedPart(makeMesh('banner_rear_buttress', buttressGeo, matIron));
  rearButtress.position.set(0, L.mastBaseY - 0.015 * S, -L.rPole * 0.75);
  animGroup.add(rearButtress);
  buttressGeo.dispose();

  // ---- B. Vertical Mast, Cantilever Bracket & Crossbar ----
  const mastGeo = makeLatheProfile([
    [0, 0],
    [L.rPole * 1.16, 0],
    [L.rPole * 1.05, L.mastH * 0.16],
    [L.rPole * 0.96, L.mastH * 0.55],
    [L.rPole * 0.88, L.mastH * 0.92],
    [L.rPole * 0.82, L.mastH],
    [0, L.mastH]
  ], 14);
  const mastMesh = markNamedPart(makeMesh('banner_mast_pole', mastGeo, matWood));
  mastMesh.position.set(0, L.mastBaseY, 0);
  animGroup.add(mastMesh);
  mastGeo.dispose();

  const bandGeo = makeLatheProfile([
    [0, 0],
    [L.rPole * 1.24, 0],
    [L.rPole * 1.32, 0.016 * S],
    [L.rPole * 1.32, 0.044 * S],
    [L.rPole * 1.24, 0.060 * S],
    [0, 0.060 * S]
  ], 14);
  for (const [idx, yFrac] of [[1, 0.24], [2, 0.56], [3, 0.88]]) {
    const band = makeMesh(`banner_mast_band_${idx}`, bandGeo, matBrass);
    band.position.set(0, L.mastBaseY + L.mastH * yFrac, 0);
    animGroup.add(band);
  }
  bandGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-L.rPole * 0.9, -0.042 * S],
    [L.bannerZ + 0.032 * S, -0.026 * S],
    [L.bannerZ + 0.032 * S, 0.034 * S],
    [-L.rPole * 0.9, 0.048 * S]
  ], 0.044 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const topBracket = markNamedPart(makeMesh('banner_top_bracket', bracketGeo, matIron));
  topBracket.position.set(0, L.crossbarY, 0);
  animGroup.add(topBracket);
  bracketGeo.dispose();

  const braceStrut = makeStrutBetween(
    'banner_brace_strut',
    [0, L.crossbarY - 0.26 * S, L.rPole * 0.45],
    [0, L.crossbarY - 0.012 * S, L.bannerZ - 0.012 * S],
    [0.014 * S, 0.012 * S],
    matIron,
    { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
  );
  markNamedPart(braceStrut);

  const crossbarGeo = makeLatheProfile([
    [0, -L.crossbarHalfW],
    [L.rCrossbar * 0.96, -L.crossbarHalfW],
    [L.rCrossbar * 1.04, -L.crossbarHalfW * 0.5],
    [L.rCrossbar * 1.12, 0],
    [L.rCrossbar * 1.04, L.crossbarHalfW * 0.5],
    [L.rCrossbar * 0.96, L.crossbarHalfW],
    [0, L.crossbarHalfW]
  ], 12);
  const crossbarMesh = markNamedPart(makeMesh('banner_crossbar', crossbarGeo, matWood));
  crossbarMesh.rotation.z = Math.PI * 0.5;
  crossbarMesh.position.set(0, L.crossbarY, L.bannerZ);
  animGroup.add(crossbarMesh);
  crossbarGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0],
    [L.rCrossbar * 1.35, 0],
    [L.rCrossbar * 1.48, 0.022 * S],
    [L.rCrossbar * 0.92, 0.048 * S],
    [L.rCrossbar * 1.22, 0.082 * S],
    [L.rCrossbar * 0.55, 0.128 * S],
    [0, 0.155 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const finial = makeMesh(`banner_crossbar_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
    finial.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    finial.position.set(sx * (L.crossbarHalfW - 0.010 * S), L.crossbarY, L.bannerZ);
    animGroup.add(finial);
  }
  finialGeo.dispose();

  const rRing = 0.028 * S;
  const ringGeo = new THREE.TorusGeometry(rRing, 0.007 * S, 6, 12);
  const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.048 * S, 0.024 * S, 0.005 * S, 1, 2.6));
  const ringCount = 5;
  for (let i = 0; i < ringCount; i++) {
    const u = (i / (ringCount - 1)) - 0.5;
    const rx = u * (L.clothW - 0.09 * S);
    const ring = makeMesh(`banner_hang_ring_${i + 1}`, ringGeo, matBrass);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(rx, L.crossbarY - 0.012 * S, L.bannerZ);
    animGroup.add(ring);

    const tab = makeMesh(`banner_hang_tab_${i + 1}`, tabGeo, matTrimCloth);
    tab.position.set(rx, L.clothTopY + 0.008 * S, L.bannerZ);
    animGroup.add(tab);
  }
  ringGeo.dispose();
  tabGeo.dispose();

  const mastCapGeo = makeLatheProfile([
    [0, 0],
    [L.rPole * 1.38, 0],
    [L.rPole * 1.48, 0.028 * S],
    [L.rPole * 0.88, 0.068 * S],
    [L.rPole * 1.10, 0.115 * S],
    [L.rPole * 0.42, 0.175 * S],
    [0, 0.215 * S]
  ], 14);
  const mastCap = markNamedPart(makeMesh('banner_mast_cap', mastCapGeo, matBrass));
  mastCap.position.set(0, L.mastTopY - 0.018 * S, 0);
  animGroup.add(mastCap);
  mastCapGeo.dispose();

  // ---- C. Optional Beacon Lantern Crest (Night Mode Focal Affordance) ----
  if (hasLanternCrest) {
    const lanternArmGeo = makeTaperedTube([
      [0, L.mastTopY - 0.02 * S, 0],
      [0, L.mastTopY + 0.16 * S, 0.02 * S],
      [0, L.lanternY + 0.16 * S, L.lanternZ * 0.65],
      [0, L.lanternY + 0.12 * S, L.lanternZ]
    ], [0.020 * S, 0.016 * S, 0.014 * S, 0.015 * S], 14, 8, { capEnds: true });
    const lanternArm = markNamedPart(makeMesh('banner_lantern_arm', lanternArmGeo, matIron));
    animGroup.add(lanternArm);
    lanternArmGeo.dispose();

    const lanternBaseGeo = makeLatheProfile([
      [0, 0],
      [0.032 * S, 0],
      [0.078 * S, 0.026 * S],
      [0.088 * S, 0.044 * S],
      [0, 0.044 * S]
    ], 8);
    const lanternBase = markNamedPart(makeMesh('banner_lantern_base', lanternBaseGeo, matBrass));
    lanternBase.position.set(0, L.lanternY - 0.085 * S, L.lanternZ);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    const lanternCapGeo = makeLatheProfile([
      [0, 0],
      [0.098 * S, 0],
      [0.062 * S, 0.048 * S],
      [0.028 * S, 0.074 * S],
      [0, 0.092 * S]
    ], 8);
    const lanternCap = markNamedPart(makeMesh('banner_lantern_cap', lanternCapGeo, matBrass));
    lanternCap.position.set(0, L.lanternY + 0.048 * S, L.lanternZ);
    animGroup.add(lanternCap);
    lanternCapGeo.dispose();

    const lanternGlassGeo = makeLatheProfile([
      [0, 0],
      [0.068 * S, 0],
      [0.078 * S, 0.065 * S],
      [0.072 * S, 0.112 * S],
      [0, 0.112 * S]
    ], 8);
    const lanternGlass = makeMesh('banner_lantern_glass', lanternGlassGeo, matGlass, false);
    lanternGlass.position.set(0, L.lanternY - 0.048 * S, L.lanternZ);
    animGroup.add(lanternGlass);
    lanternGlassGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.lanternY + 0.008 * S, L.lanternZ], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.006, bobHz: 0.85 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    const coreMesh = makeMesh('banner_lantern_core', coreGeo, matGlow, false);
    corePivot.add(coreMesh);
    coreGeo.dispose();

    for (let k = 0; k < 4; k++) {
      const ang = (k + 0.5) * Math.PI * 0.5;
      const rx = Math.cos(ang) * 0.078 * S;
      const rz = Math.sin(ang) * 0.078 * S;
      makeStrutBetween(
        `banner_lantern_rib_${k + 1}`,
        [rx, L.lanternY - 0.046 * S, L.lanternZ + rz],
        [rx * 1.05, L.lanternY + 0.052 * S, L.lanternZ + rz * 1.05],
        0.006 * S,
        matIron,
        { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }

  // ---- D. Skinned Swaying Vertical Fabric Sheet & Heraldic Emblem ----
  const flagPivot = markNamedPart(mountPivotAtLocal('flag_pivot', animGroup, [0, L.clothTopY, L.bannerZ], {
    role: 'cloth_hang',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-12, 24] },
    idleMotion: { swayAmpDeg: 4.5, swayHz: 0.65 }
  }));

  const headerHemGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.clothW + 0.014 * S, 0.044 * S, 0.026 * S, 0.006 * S, 1, 2.5));
  const headerHem = markNamedPart(makeMesh('banner_top_header_hem', headerHemGeo, matTrimCloth));
  headerHem.position.set(0, -0.012 * S, 0);
  flagPivot.add(headerHem);
  headerHemGeo.dispose();

  const sheetGeo = makeSubdividedSheet(L.clothW, L.clothH, 0.012 * S, {
    segX: 10,
    segY: 16,
    topWidthRatio: 1.0,
    bottomWidthRatio: 0.96,
    curveZ: 0.024 * S,
    pleatAmp: 0.010 * S,
    pleatCount: 2.5,
    centered: true
  });
  sheetGeo.translate(0, -L.clothH * 0.5, 0);

  const flagRig = bindAutoSkinByAxis('banner_fabric_sheet', sheetGeo, matCloth, {
    boneCount: 4,
    bonePrefix: 'flag',
    axis: 'y',
    invert: true,
    pinRoot: true,
    parent: flagPivot,
    shadow: true
  });
  sheetGeo.dispose();
  if (flagRig && flagRig.mesh) {
    flagRig.mesh.receiveShadow = false;
    markNamedPart(flagRig.mesh);
  }
  if (flagRig && Array.isArray(flagRig.bones)) {
    for (let bi = 1; bi < flagRig.bones.length; bi++) {
      registerJoint(flagRig.bones[bi], {
        role: 'cloth_chain',
        kind: 'skinned_bone',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-14, 22], z: [-10, 10] }
      });
    }
  }

  const emblemHost = (flagRig && flagRig.bones && flagRig.bones[1]) ? flagRig.bones[1] : flagPivot;
  const emblemW = L.clothW * 0.56;
  const emblemH = emblemW * 1.18;
  const emblemGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-emblemW * 0.5, emblemH * 0.48],
    [emblemW * 0.5, emblemH * 0.48],
    [emblemW * 0.46, -emblemH * 0.14],
    [0, -emblemH * 0.52],
    [-emblemW * 0.46, -emblemH * 0.14]
  ], 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }));
  const emblemMesh = markNamedPart(makeMesh('banner_emblem_patch', emblemGeo, matTrimCloth));
  emblemMesh.position.set(0, -0.06 * S, 0.018 * S);
  emblemHost.add(emblemMesh);
  emblemGeo.dispose();

  const matEmblemDecal = makeCanvasDecal('mat_banner_emblem_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.cloth,
      primaryColor: pal.trimCloth,
      accentColor: glowHex
    });
  }, {
    width: 256,
    height: 256,
    roughness: 0.52,
    metalness: 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.04,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.28,
    nightUseAccent: true
  });
  mountSurfaceDecal('banner_emblem_decal', emblemMesh, matEmblemDecal, [emblemW * 0.78, emblemH * 0.72], {
    face: '+z',
    offsetUV: [0, 0.03 * S],
    surfaceOffset: 0.0045 * S,
    parent: emblemHost
  });

  const backBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.clothW * 0.84, 0.032 * S, 0.014 * S, 0.004 * S, 1, 2.4));
  const backBar = makeMesh('banner_back_stitch_bar', backBarGeo, matTrimCloth);
  backBar.position.set(0, -0.06 * S, -0.016 * S);
  emblemHost.add(backBar);
  backBarGeo.dispose();

  // ---- E. Optional Bottom Weighted Rod & Silk Tassels ----
  if (hasBottomWeights && flagRig && flagRig.tipBone) {
    const tipPos = flagRig.tipLocalPos || [0, -L.clothH * 0.25, 0];
    const rRod = 0.018 * S;
    const rodHalfW = L.clothW * 0.5 + 0.045 * S;

    const rodGeo = makeLatheProfile([
      [0, -rodHalfW],
      [rRod, -rodHalfW],
      [rRod * 1.08, 0],
      [rRod, rodHalfW],
      [0, rodHalfW]
    ], 10);
    const bottomRod = markNamedPart(makeMesh('banner_bottom_rod', rodGeo, matBrass));
    bottomRod.rotation.z = Math.PI * 0.5;
    bottomRod.position.set(tipPos[0], tipPos[1] + 0.008 * S, tipPos[2]);
    flagRig.tipBone.add(bottomRod);
    rodGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0],
      [rRod * 1.45, 0],
      [rRod * 1.15, 0.038 * S],
      [0, 0.062 * S]
    ], 10);
    for (const sx of [-1, 1]) {
      const cap = makeMesh(`banner_bottom_finial_${sx > 0 ? 'l' : 'r'}`, capGeo, matBrass);
      cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      cap.position.set(tipPos[0] + sx * (rodHalfW - 0.006 * S), tipPos[1] + 0.008 * S, tipPos[2]);
      flagRig.tipBone.add(cap);
    }
    capGeo.dispose();

    const tasselGeo = makeLatheProfile([
      [0, -0.14 * S],
      [0.032 * S, -0.14 * S],
      [0.022 * S, -0.055 * S],
      [0.016 * S, -0.038 * S],
      [0.019 * S, -0.022 * S],
      [0.009 * S, 0],
      [0, 0]
    ], 10);
    for (const [tName, tx] of [['l', -L.clothW * 0.42], ['c', 0], ['r', L.clothW * 0.42]]) {
      const tassel = makeMesh(`banner_tassel_${tName}`, tasselGeo, matTrimCloth);
      tassel.position.set(tipPos[0] + tx, tipPos[1] + 0.002 * S, tipPos[2]);
      flagRig.tipBone.add(tassel);
    }
    tasselGeo.dispose();
  }

  // ---- F. Sockets & Analytical Colliders ----
  addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.18 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.topSocketY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('wall_mount', animGroup, [0, L.crossbarY, -L.rPole - 0.02 * S], [0, Math.PI, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(baseGroupMeshes, {
    name: 'col_banner_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_banner_full',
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