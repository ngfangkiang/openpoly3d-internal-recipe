// Asset: cloth_guild_banner | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Standing medieval-fantasy cloth guild banner with stepped stone plinth, turned timber mast,
// forged iron crossbar, 4-bone skinned cloth standard, heraldic shield crest, and optional twin lanterns.

export const meta = {
  id: 'cloth_guild_banner',
  name: 'Cloth Guild Banner',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'guild_signifier', 'customizable_colorway', 'night_illuminated'],
  sceneTags: ['guild', 'banner', 'cloth', 'medieval', 'fantasy', 'signage', 'standard', 'flag'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown finial mount above the mast for status auras or decorative toppers',
    slot_1: 'Front-left plinth ledge for placing small guild offerings, lanterns, or scrolls',
    slot_2: 'Front-right plinth ledge for placing small guild offerings, lanterns, or scrolls'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_crimson',
      options: ['royal_crimson', 'azure_vanguard', 'emerald_wardens', 'obsidian_forge']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bannerHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.75,
      min: 2.20,
      max: 3.40,
      step: 0.05
    },
    bannerWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.70,
      max: 1.25,
      step: 0.05
    },
    hasSideLanterns: {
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
      label: 'Royal Crimson Standard',
      values: { colorway: 'royal_crimson', accentColor: '', bannerHeight: 2.75, bannerWidth: 0.92, hasSideLanterns: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Pennant',
      values: { colorway: 'emerald_wardens', accentColor: '', bannerHeight: 2.20, bannerWidth: 0.70, hasSideLanterns: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Citadel Standard',
      values: { colorway: 'azure_vanguard', accentColor: '', bannerHeight: 3.35, bannerWidth: 1.20, hasSideLanterns: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Watch Guild Banner',
      values: { colorway: 'obsidian_forge', accentColor: '#FF9E2C', bannerHeight: 2.90, bannerWidth: 0.98, hasSideLanterns: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Hall Tapestry',
      values: { colorway: 'azure_vanguard', accentColor: '#00E5FF', bannerHeight: 2.55, bannerWidth: 1.15, hasSideLanterns: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wall_mounted_guild_crest',
    'medieval_tavern_signpost',
    'wrought_iron_brazier',
    'guild_notice_board'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    mountPivotAtLocal, registerJoint,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeSubdividedSheet,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    bindAutoSkinByAxis, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_crimson', 'azure_vanguard', 'emerald_wardens', 'obsidian_forge'], 'royal_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bannerHeight = clamp(options.bannerHeight, 2.20, 3.40, 2.75);
  const bannerWidth = clamp(options.bannerWidth, 0.70, 1.25, 0.92);
  const hasSideLanterns = options.hasSideLanterns !== undefined ? Boolean(options.hasSideLanterns) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bannerHeight, bannerWidth, hasSideLanterns, nightMode, scale: scaleVal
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
    royal_crimson:   { cloth: '#B82E3E', clothDark: '#6B1822', wood: '#7D4E2B', stone: '#7C848F', iron: '#3A414A', brass: '#D6A44B', leather: '#54351E', glow: '#FF9E2C' },
    azure_vanguard:  { cloth: '#2B62C2', clothDark: '#173770', wood: '#6E492D', stone: '#868F9B', iron: '#3C4654', brass: '#DEC06A', leather: '#4B3220', glow: '#00E5FF' },
    emerald_wardens: { cloth: '#2E7D4F', clothDark: '#194A2E', wood: '#875933', stone: '#76807A', iron: '#38403D', brass: '#CCA04E', leather: '#593A22', glow: '#6BFF8E' },
    obsidian_forge:  { cloth: '#3A3248', clothDark: '#211B2B', wood: '#4D3527', stone: '#5C626E', iron: '#2A3038', brass: '#D98A3C', leather: '#3B2619', glow: '#FF6B2B' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const poleH = bannerHeight * S;
  const clothW = bannerWidth * S;
  const plinthH1 = 0.14 * S;
  const plinthH2 = 0.11 * S;
  const plinthTopY = plinthH1 + plinthH2;
  const rPlinth1 = 0.42 * S;
  const rPlinth2 = 0.30 * S;
  const rMast = 0.048 * S;
  const crossbarY = poleH - 0.34 * S;
  const crossbarHalfW = clothW * 0.5 + 0.24 * S;
  const rCrossbar = 0.032 * S;
  const clothTopY = crossbarY - rCrossbar - 0.022 * S;
  const clothH = Math.max(0.85 * S, clothTopY - (plinthTopY + 0.32 * S));
  const clothZ = rMast + 0.024 * S;
  const shieldW = 0.26 * S;
  const shieldH = 0.30 * S;
  const rFinial = 0.068 * S;
  const rRivet = 0.012 * S;
  const rRing = 0.046 * S;
  const lanternDropY = crossbarY - 0.24 * S;

  const L = strictLayout({
    S, poleH, clothW, clothH, plinthH1, plinthH2, plinthTopY,
    rPlinth1, rPlinth2, rMast, crossbarY, crossbarHalfW, rCrossbar,
    clothTopY, clothZ, shieldW, shieldH, rFinial, rRivet, rRing, lanternDropY,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matCloth = makeMat('mat_banner_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matClothTrim = makeMat('mat_banner_trim_cloth', 'secondary_trim', {
    color: pal.clothDark, roughness: 0.80, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matStone = makeMat('mat_banner_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matWood = makeMat('mat_banner_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood'
  });
  const matLeather = makeMat('mat_banner_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.68, metalness: 0.04, microTexture: true, microKind: 'leather'
  });
  const matIron = makeMat('mat_banner_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_banner_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_banner_lantern_glass', 'glass_clear', {
    color: '#D8ECFA', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.36, depthWrite: false
  });
  const matGlow = makeMat('mat_banner_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matCrestDecal = makeCanvasDecal('mat_banner_crest_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.clothDark,
      primaryColor: pal.brass,
      accentColor: glowHex
    });
  }, { width: 512, height: 512, roughness: 0.36, metalness: 0.22 });

  const matPlaqueDecal = makeCanvasDecal('mat_banner_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2520';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F7E7C4';
    ctx2d.font = 'bold 48px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GUILD', w * 0.5, h * 0.54, w - 40);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.20 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_banner_cloth) matByName.mat_banner_cloth.color.set(p.cloth);
    if (matByName.mat_banner_trim_cloth) matByName.mat_banner_trim_cloth.color.set(p.clothDark);
    if (matByName.mat_banner_stone) matByName.mat_banner_stone.color.set(p.stone);
    if (matByName.mat_banner_wood) matByName.mat_banner_wood.color.set(p.wood);
    if (matByName.mat_banner_leather) matByName.mat_banner_leather.color.set(p.leather);
    if (matByName.mat_banner_iron) matByName.mat_banner_iron.color.set(p.iron);
    if (matByName.mat_banner_brass) matByName.mat_banner_brass.color.set(p.brass);
    if (matByName.mat_banner_glow) {
      matByName.mat_banner_glow.color.set(gHex);
      setDayEmissive(matByName.mat_banner_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_banner_glow, gHex, 1.55);
    }
  });

  const makeOctPts = (rad) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i + 0.5) * (Math.PI / 4);
      pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    return pts;
  };

  // 1. Stepped Stone & Forged-Iron Plinth Base
  const plinthGeo1 = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctPts(L.rPlinth1), L.plinthH1, 0.014 * S, { axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 2 }
  ));
  const plinthBase = markNamedPart(makeMesh('banner_plinth_base', plinthGeo1, matStone));
  plinthBase.position.set(0, L.plinthH1 * 0.5, 0);
  animGroup.add(plinthBase);
  plinthGeo1.dispose();

  const plinthGeo2 = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctPts(L.rPlinth2), L.plinthH2, 0.012 * S, { axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 2 }
  ));
  const plinthUpper = markNamedPart(makeMesh('banner_plinth_upper', plinthGeo2, matStone));
  plinthUpper.position.set(0, L.plinthH1 + L.plinthH2 * 0.5 - 0.008 * S, 0);
  animGroup.add(plinthUpper);
  plinthGeo2.dispose();

  const footBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.plinthH1 + 0.016 * S, 0.14 * S, 0.012 * S, 2, L.smoothness));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const bx = Math.cos(ang) * (L.rPlinth1 - 0.045 * S);
    const bz = Math.sin(ang) * (L.rPlinth1 - 0.045 * S);
    const bracket = makeMesh(`plinth_iron_bracket_${i + 1}`, footBracketGeo, matIron);
    bracket.position.set(bx, L.plinthH1 * 0.5 + 0.004 * S, bz);
    bracket.rotation.y = -ang + Math.PI / 2;
    animGroup.add(bracket);

    const rivet = makeMesh(`plinth_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(Math.cos(ang) * (L.rPlinth1 + 0.018 * S), L.plinthH1 * 0.62, Math.sin(ang) * (L.rPlinth1 + 0.018 * S));
    animGroup.add(rivet);
  }
  footBracketGeo.dispose();

  // Front plinth guild plaque + rear stabilizer buttress (back-3/4 detail)
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.115 * S, 0.026 * S, 0.008 * S, 2, L.smoothness));
  const plinthPlaque = markNamedPart(makeMesh('plinth_front_plaque', plaqueGeo, matIron));
  plinthPlaque.position.set(0, L.plinthH1 * 0.56, L.rPlinth1 * 0.92 + 0.006 * S);
  animGroup.add(plinthPlaque);
  plaqueGeo.dispose();

  mountSurfaceDecal('plinth_guild_decal', plinthPlaque, matPlaqueDecal, [0.23 * S, 0.088 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearGussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.20 * S, 0], [0.06 * S, 0.28 * S], [0, 0.30 * S]],
    0.044 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  const rearGusset = makeMesh('mast_rear_gusset', rearGussetGeo, matIron);
  rearGusset.position.set(0, L.plinthTopY - 0.018 * S, -L.rMast * 0.65);
  rearGusset.rotation.y = Math.PI;
  animGroup.add(rearGusset);
  rearGussetGeo.dispose();

  // Mast socket collar (closed watertight lathe)
  const socketGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.145 * S, 0], [0.145 * S, 0.045 * S], [0.105 * S, 0.085 * S],
    [0.082 * S, 0.19 * S], [0.092 * S, 0.22 * S], [0.072 * S, 0.24 * S], [0, 0.24 * S]
  ], 16));
  const mastSocket = markNamedPart(makeMesh('mast_base_collar', socketGeo, matIron));
  mastSocket.position.set(0, L.plinthTopY - 0.018 * S, 0);
  animGroup.add(mastSocket);
  socketGeo.dispose();

  // 2. Primary Turned Timber Mast & Crown Finial
  const mastGeo = makeLatheProfile([
    [0, 0.06 * S], [L.rMast * 1.15, 0.06 * S], [L.rMast * 1.10, L.plinthTopY + 0.20 * S],
    [L.rMast, L.plinthTopY + 0.55 * S], [L.rMast * 0.94, L.crossbarY - 0.35 * S],
    [L.rMast * 1.06, L.crossbarY], [L.rMast * 0.88, L.poleH - 0.16 * S], [0, L.poleH - 0.16 * S]
  ], 16);
  const mastMesh = markNamedPart(makeMesh('banner_mast', mastGeo, matWood));
  animGroup.add(mastMesh);
  mastGeo.dispose();

  // Mast reinforcement iron rings & leather grip wrap
  const mastRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rMast * 1.24, 0], [L.rMast * 1.30, 0.025 * S],
    [L.rMast * 1.30, 0.065 * S], [L.rMast * 1.24, 0.09 * S], [0, 0.09 * S]
  ], 14));
  for (const [idx, ry] of [[1, L.plinthTopY + 0.62 * S], [2, L.crossbarY - 0.52 * S]]) {
    const ring = makeMesh(`mast_iron_band_${idx}`, mastRingGeo, matBrass);
    ring.position.set(0, ry, 0);
    animGroup.add(ring);
  }
  mastRingGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, 0], [L.rMast * 1.14, 0], [L.rMast * 1.18, 0.14 * S], [L.rMast * 1.14, 0.28 * S], [0, 0.28 * S]
  ], 14);
  const mastGrip = makeMesh('mast_leather_wrap', gripGeo, matLeather);
  mastGrip.position.set(0, L.plinthTopY + 0.78 * S, 0);
  animGroup.add(mastGrip);
  gripGeo.dispose();

  // Ornate brass spearhead finial + glowing guild orb core
  const finialBaseY = L.poleH - 0.18 * S;
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rFinial * 0.82, 0], [L.rFinial * 1.08, 0.038 * S], [L.rFinial * 0.62, 0.085 * S],
    [L.rFinial * 0.92, 0.14 * S], [L.rFinial * 0.48, 0.21 * S], [L.rFinial * 0.65, 0.26 * S],
    [0.010 * S, 0.38 * S], [0, 0.40 * S]
  ], 16));
  const mastFinial = markNamedPart(makeMesh('mast_crown_finial', finialGeo, matBrass));
  mastFinial.position.set(0, finialBaseY, 0);
  animGroup.add(mastFinial);
  finialGeo.dispose();

  const finialGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rFinial * 0.62, 0)));
  const finialGem = markNamedPart(makeMesh('mast_finial_gem', finialGemGeo, matGlow, false));
  finialGem.position.set(0, finialBaseY + 0.14 * S, 0);
  animGroup.add(finialGem);
  finialGemGeo.dispose();

  // 3. Horizontal Crossbar, End-Caps, Diagonal Braces & Hanging Rings
  const crossbarGeo = makeLatheProfile([
    [0, -L.crossbarHalfW], [L.rCrossbar * 0.92, -L.crossbarHalfW],
    [L.rCrossbar, -L.crossbarHalfW * 0.65], [L.rCrossbar * 1.12, 0],
    [L.rCrossbar, L.crossbarHalfW * 0.65], [L.rCrossbar * 0.92, L.crossbarHalfW],
    [0, L.crossbarHalfW]
  ], 14);
  const crossbarMesh = markNamedPart(makeMesh('banner_crossbar', crossbarGeo, matWood));
  crossbarMesh.rotation.z = -Math.PI * 0.5;
  crossbarMesh.position.set(0, L.crossbarY, L.clothZ);
  animGroup.add(crossbarMesh);
  crossbarGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rCrossbar * 1.28, 0], [L.rCrossbar * 1.42, 0.032 * S],
    [L.rCrossbar * 0.95, 0.068 * S], [L.rCrossbar * 1.24, 0.115 * S],
    [L.rCrossbar * 0.45, 0.175 * S], [0, 0.20 * S]
  ], 14));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`crossbar_finial_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matBrass);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * (L.crossbarHalfW - 0.012 * S), L.crossbarY, L.clothZ);
    animGroup.add(cap);

    // Structural diagonal iron braces from mast to crossbar
    makeStrutBetween(
      `crossbar_brace_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.025 * S, L.crossbarY - 0.34 * S, 0],
      [sx * (L.crossbarHalfW * 0.52), L.crossbarY - 0.012 * S, L.clothZ],
      [0.016 * S, 0.014 * S],
      matIron,
      { embed: 0.024 * S, radialSeg: 8, parent: animGroup }
    );
  }
  endCapGeo.dispose();

  // Center iron cross-hub connecting mast and crossbar (front & back bolted)
  const hubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.15 * S, L.clothZ + L.rMast * 1.75, 0.014 * S, 2, L.smoothness));
  const crossHub = markNamedPart(makeMesh('crossbar_center_hub', hubGeo, matIron));
  crossHub.position.set(0, L.crossbarY, L.clothZ * 0.5);
  animGroup.add(crossHub);
  hubGeo.dispose();

  for (const sx of [-1, 1]) {
    const backBolt = makeMesh(`crossbar_back_bolt_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    backBolt.position.set(sx * 0.042 * S, L.crossbarY, -L.rMast * 0.92);
    animGroup.add(backBolt);
  }

  // Sculpted brass-rimmed heraldic crest shield on crossbar front
  const shieldPts = [
    [-L.shieldW * 0.5, L.shieldH * 0.5],
    [L.shieldW * 0.5, L.shieldH * 0.5],
    [L.shieldW * 0.45, -L.shieldH * 0.12],
    [0, -L.shieldH * 0.5],
    [-L.shieldW * 0.45, -L.shieldH * 0.12]
  ];
  const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    shieldPts, 0.032 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2 }
  ));
  const crestShield = markNamedPart(makeMesh('guild_crest_shield', shieldGeo, matBrass));
  crestShield.position.set(0, L.crossbarY - 0.015 * S, L.clothZ + L.rCrossbar + 0.026 * S);
  animGroup.add(crestShield);
  shieldGeo.dispose();

  mountSurfaceDecal('guild_crest_decal', crestShield, matCrestDecal, [L.shieldW * 0.76, L.shieldH * 0.72], {
    face: '+z',
    offsetUV: [0, 0.012 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 5 brass suspension rings & leather loops gripping the crossbar
  const hangRingGeo = new THREE.TorusGeometry(L.rRing, 0.009 * S, 8, 14);
  const loopCount = 5;
  for (let i = 0; i < loopCount; i++) {
    const u = (i / (loopCount - 1)) * 2 - 1;
    const rx = u * (L.clothW * 0.44);
    const ring = makeMesh(`banner_hang_ring_${i + 1}`, hangRingGeo, matBrass);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(rx, L.crossbarY - 0.010 * S, L.clothZ);
    animGroup.add(ring);
  }
  hangRingGeo.dispose();

  // 4. Skinned 4-Bone Cloth Guild Banner
  const flagPivot = markNamedPart(mountPivotAtLocal('flag_pivot', animGroup, [0, L.clothTopY, L.clothZ], {
    role: 'cloth_chain',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-22, 32], y: [-16, 16], z: [-14, 14] },
    idleMotion: { swayAmpDeg: 5.5, swayHz: 0.65 }
  }));

  const clothGeo = makeSubdividedSheet(L.clothW, L.clothH, 0.020 * S, {
    segX: 10,
    segY: 14,
    topWidthRatio: 1.0,
    bottomWidthRatio: 0.88,
    curveZ: 0.052 * S,
    slopeZ: 0.024 * S,
    wrapCurvX: 0.24,
    pleatAmp: 0.016 * S,
    pleatCount: 3,
    centered: true
  });
  clothGeo.translate(0, -L.clothH * 0.5, 0);

  const flagRig = bindAutoSkinByAxis('flag_banner_cloth', clothGeo, matCloth, {
    boneCount: 4,
    bonePrefix: 'flag',
    axis: 'y',
    invert: true,
    pinRoot: true,
    parent: flagPivot
  });
  clothGeo.dispose();

  for (const bone of flagRig.bones) {
    registerJoint(bone, {
      role: 'cloth_chain',
      kind: 'skinned_bone',
      order: 'XYZ',
      axes: ['x', 'y', 'z'],
      limitsDeg: { x: [-18, 28], y: [-14, 14], z: [-12, 12] }
    });
  }

  // Embroidered center chevron trim & gilded bottom hem bar + 5 gold tassels
  const chevronGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-L.clothW * 0.24, 0.14 * S], [L.clothW * 0.24, 0.14 * S], [0, -0.18 * S]],
    0.028 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  const centerChevron = makeMesh('banner_cloth_chevron', chevronGeo, matClothTrim);
  centerChevron.position.set(0, -L.clothH * 0.08, 0.032 * S);
  if (flagRig.bones[1]) flagRig.bones[1].add(centerChevron);
  chevronGeo.dispose();

  const hemBarW = L.clothW * 0.88;
  const hemBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(hemBarW, 0.036 * S, 0.034 * S, 0.009 * S, 2, L.smoothness));
  const hemBar = markNamedPart(makeMesh('banner_hem_weight_bar', hemBarGeo, matBrass));
  hemBar.position.set(0, flagRig.tipLocalPos[1] + 0.010 * S, 0.022 * S);
  flagRig.tipBone.add(hemBar);
  hemBarGeo.dispose();

  const tasselGeo = makeLatheProfile([
    [0, -0.13 * S], [0.024 * S, -0.12 * S], [0.018 * S, -0.04 * S],
    [0.014 * S, -0.02 * S], [0.018 * S, 0], [0, 0]
  ], 10);
  for (let t = 0; t < 5; t++) {
    const tu = (t / 4) * 2 - 1;
    const tassel = makeMesh(`banner_tassel_${t + 1}`, tasselGeo, matBrass);
    tassel.position.set(tu * (hemBarW * 0.44), flagRig.tipLocalPos[1] - 0.002 * S, 0.022 * S);
    tassel.rotation.z = (rand() - 0.5) * 0.06;
    flagRig.tipBone.add(tassel);
  }
  tasselGeo.dispose();

  // 5. Optional Twin Hanging Guild Lanterns (Structure Knob)
  if (hasSideLanterns) {
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.088 * S, 0], [0.094 * S, 0.018 * S], [0.054 * S, 0.058 * S],
      [0.024 * S, 0.088 * S], [0, 0.095 * S]
    ], 8));
    const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.036 * S], [0.042 * S, -0.028 * S], [0.082 * S, 0], [0.082 * S, 0.018 * S], [0, 0.018 * S]
    ], 8));
    const glassGeo = makeRoundedBox(0.115 * S, 0.145 * S, 0.115 * S, 0.014 * S, 2, L.smoothness);
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    const strutOffsets = [[-0.058 * S, -0.058 * S], [0.058 * S, -0.058 * S], [0.058 * S, 0.058 * S], [-0.058 * S, 0.058 * S]];

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const lx = sx * (L.crossbarHalfW - 0.09 * S);
      const lz = L.clothZ;

      makeStrutBetween(
        `lantern_chain_${side}`,
        [lx, L.crossbarY - 0.010 * S, lz],
        [lx, L.lanternDropY + 0.082 * S, lz],
        [0.010 * S, 0.010 * S],
        matIron,
        { embed: 0.018 * S, radialSeg: 6, parent: animGroup }
      );

      const lCap = markNamedPart(makeMesh(`guild_lantern_cap_${side}`, capGeo, matIron));
      lCap.position.set(lx, L.lanternDropY, lz);
      animGroup.add(lCap);

      const lGlass = makeMesh(`guild_lantern_glass_${side}`, glassGeo, matGlass, false);
      lGlass.position.set(lx, L.lanternDropY - 0.072 * S, lz);
      animGroup.add(lGlass);

      const lCore = makeMesh(`guild_lantern_core_${side}`, coreGeo, matGlow, false);
      lCore.position.set(lx, L.lanternDropY - 0.072 * S, lz);
      animGroup.add(lCore);

      const lBase = makeMesh(`guild_lantern_base_${side}`, baseGeo, matIron);
      lBase.position.set(lx, L.lanternDropY - 0.152 * S, lz);
      animGroup.add(lBase);

      for (const [ci, [ox, oz]] of strutOffsets.entries()) {
        makeStrutBetween(
          `lantern_rib_${side}_${ci + 1}`,
          [lx + ox, L.lanternDropY + 0.008 * S, lz + oz],
          [lx + ox, L.lanternDropY - 0.148 * S, lz + oz],
          [0.007 * S, 0.007 * S],
          matBrass,
          { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
        );
      }
    }
    capGeo.dispose(); baseGeo.dispose(); glassGeo.dispose(); coreGeo.dispose();
  }
  rivetGeo.dispose();

  // 6. Standard Sockets & Colliders
  addSocket('top_stack', animGroup, [0, finialBaseY + 0.40 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0.22 * S, L.plinthH1, 0.22 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [-0.22 * S, L.plinthH1, 0.22 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthBase, plinthUpper], {
    name: 'col_banner_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([mastMesh, crossbarMesh, crestShield], {
    name: 'col_banner_frame',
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