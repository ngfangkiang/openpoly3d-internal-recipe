// Asset: wrought_iron_window_grille | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: wall-back

export const meta = {
  id: 'wrought_iron_window_grille',
  name: 'Wrought Iron Window Grille',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'openable_gate', 'decorative_scrollwork', 'customizable_colorway'],
  sceneTags: ['wrought_iron', 'window', 'grille', 'architecture', 'gothic', 'wall_mount', 'security'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    window_sill: 'Lower sill ledge or planter cradle for flower pots, candles, or small props',
    wall_mount: 'Upper-left frame hook for hanging lanterns, signs, or trailing vines'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_obsidian',
      options: ['forged_obsidian', 'verdigris_bronze', 'gilded_iron']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    grilleWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.16,
      min: 0.86,
      max: 1.52,
      step: 0.06
    },
    barCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 2
    },
    hasPlanterCradle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
      label: 'Forged Obsidian Grille',
      values: { colorway: 'forged_obsidian', accentColor: '', grilleWidth: 1.16, barCount: 5, hasPlanterCradle: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Casement Grille',
      values: { colorway: 'verdigris_bronze', accentColor: '', grilleWidth: 0.86, barCount: 3, hasPlanterCradle: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Gilded Manor Grille',
      values: { colorway: 'gilded_iron', accentColor: '', grilleWidth: 1.52, barCount: 7, hasPlanterCradle: true, openAmount: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Lanternlit Night Grille',
      values: { colorway: 'forged_obsidian', accentColor: '#FF9E2C', grilleWidth: 1.22, barCount: 5, hasPlanterCradle: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Verdigris Security Grille',
      values: { colorway: 'verdigris_bronze', accentColor: '#00E5FF', grilleWidth: 1.34, barCount: 5, hasPlanterCradle: false, openAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'wrought_iron_balcony_railing',
    'gothic_wall_lantern_sconce',
    'carved_stone_window_sill',
    'wooden_shutter_pair'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_obsidian', 'verdigris_bronze', 'gilded_iron'], 'forged_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const grilleWidth = clamp(options.grilleWidth, 0.86, 1.52, 1.16);
  const rawBars = clampInt(options.barCount, 3, 7, 5);
  const barCount = rawBars % 2 === 0 ? rawBars + 1 : rawBars;
  const hasPlanterCradle = options.hasPlanterCradle !== undefined ? Boolean(options.hasPlanterCradle) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, grilleWidth, barCount, hasPlanterCradle, openAmount, nightMode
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
    forged_obsidian: {
      iron: '#2C313A',
      ironDark: '#1F232A',
      trim: '#D4A24C',
      stone: '#666E7A',
      planter: '#B46342',
      soil: '#463325',
      foliage: '#3E8C4E',
      blossom: '#E05263',
      glass: '#A8D8F0',
      glow: '#FF9E2C'
    },
    verdigris_bronze: {
      iron: '#3B4A46',
      ironDark: '#26322F',
      trim: '#62B3A0',
      stone: '#5B666B',
      planter: '#C2B094',
      soil: '#4A3A2B',
      foliage: '#4D9658',
      blossom: '#F2C14E',
      glass: '#9EE6E2',
      glow: '#00E5FF'
    },
    gilded_iron: {
      iron: '#282D38',
      ironDark: '#1B1F28',
      trim: '#E6B84C',
      stone: '#545B66',
      planter: '#E5DCCD',
      soil: '#423124',
      foliage: '#2F7D48',
      blossom: '#C93B4B',
      glass: '#B8E0F8',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_obsidian;
  const glowHex = resolveHex(accentColor, pal.glow);

  const frameBotY = hasPlanterCradle ? 0.28 : 0.06;
  const frameH = 1.34;
  const frameTopY = frameBotY + frameH;
  const frameMidY = frameBotY + frameH * 0.5;
  const frameW = grilleWidth;
  const halfW = frameW * 0.5;
  const stileW = 0.052;
  const railH = 0.052;
  const frameD = 0.068;
  const standoffD = 0.062;
  const frameZ = standoffD + frameD * 0.5;
  const innerW = frameW - stileW * 2 - 0.016;
  const innerH = frameH - railH * 2 - 0.016;
  const gateBarW = 0.032;
  const gateDepth = 0.042;
  const gateHingeX = -innerW * 0.5;
  const gateHingeZ = frameZ + 0.014;
  const crestH = 0.27;
  const rBar = 0.013;
  const rScroll = 0.010;
  const rHinge = 0.015;
  const rRivet = 0.009;
  const rLantern = 0.072;
  const lanternX = halfW + 0.14;
  const lanternY = frameTopY - 0.26;
  const lanternZ = frameZ + 0.095;
  const cradleW = frameW * 0.78;
  const cradleD = 0.22;
  const cradleTopY = frameBotY - 0.028;

  const L = strictLayout({
    frameBotY, frameH, frameTopY, frameMidY, frameW, halfW,
    stileW, railH, frameD, standoffD, frameZ,
    innerW, innerH, gateBarW, gateDepth, gateHingeX, gateHingeZ,
    crestH, rBar, rScroll, rHinge, rRivet, rLantern,
    lanternX, lanternY, lanternZ, cradleW, cradleD, cradleTopY,
    barCount
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matIron = makeMat('mat_grille_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    normalScale: 0.45
  });
  const matIronDark = makeMat('mat_grille_iron_dark', 'secondary_trim', {
    color: pal.ironDark,
    roughness: 0.42,
    metalness: 0.48,
    hdrMetalness: 0.78
  });
  const matTrim = makeMat('mat_grille_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matStone = makeMat('mat_grille_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matPlanter = makeMat('mat_grille_planter', 'primary_surface', {
    color: pal.planter,
    roughness: colorway === 'gilded_iron' ? 0.46 : 0.82,
    metalness: 0.03
  });
  const matSoil = makeMat('mat_grille_soil', 'stone_mineral', {
    color: pal.soil,
    roughness: 0.92,
    metalness: 0.0
  });
  const matFoliage = makeMat('mat_grille_foliage', 'cloth_accent', {
    color: pal.foliage,
    roughness: 0.78,
    metalness: 0.02
  });
  const matBlossom = makeMat('mat_grille_blossom', 'cloth_accent', {
    color: pal.blossom,
    roughness: 0.56,
    metalness: 0.04
  });
  const matGlass = makeMat('mat_grille_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.12,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });
  const matGlow = makeMat('mat_grille_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_obsidian;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_grille_iron) matByName.mat_grille_iron.color.set(p.iron);
    if (matByName.mat_grille_iron_dark) matByName.mat_grille_iron_dark.color.set(p.ironDark);
    if (matByName.mat_grille_trim) matByName.mat_grille_trim.color.set(p.trim);
    if (matByName.mat_grille_stone) matByName.mat_grille_stone.color.set(p.stone);
    if (matByName.mat_grille_planter) matByName.mat_grille_planter.color.set(p.planter);
    if (matByName.mat_grille_soil) matByName.mat_grille_soil.color.set(p.soil);
    if (matByName.mat_grille_foliage) matByName.mat_grille_foliage.color.set(p.foliage);
    if (matByName.mat_grille_blossom) matByName.mat_grille_blossom.color.set(p.blossom);
    if (matByName.mat_grille_glass) matByName.mat_grille_glass.color.set(p.glass);
    if (matByName.mat_grille_glow) {
      matByName.mat_grille_glow.color.set(gHex);
      setDayEmissive(matByName.mat_grille_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_grille_glow, gHex, 1.65);
    }
  });

  // --- 1. Outer Fixed Wrought-Iron Frame & Wall Standoff Mounting Lugs ---
  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stileW, L.frameH, L.frameD, 0.011, 2, smoothVal));
  const railSpanW = L.frameW - L.stileW * 2 + 0.014;
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(railSpanW, L.railH, L.frameD - 0.008, 0.010, 2, smoothVal));
  const lugPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.11, 0.018, 0.006, 1, 2.6));
  const lugStemGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.044, L.standoffD + 0.016, 0.007, 1, 2.5));
  const cornerGussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.072, L.frameD + 0.014, 0.010, 2, 2.6));
  const rosetteGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.026, 0], [0.026, 0.006], [0.018, 0.013], [0.009, 0.018], [0, 0.020]
  ], 10));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const sideTag = sx < 0 ? 'l' : 'r';
    const stile = markNamedPart(makeMesh(`outer_stile_${sideTag}`, stileGeo, matIron));
    stile.position.set(sx * (L.halfW - L.stileW * 0.5), L.frameMidY, L.frameZ);
    animGroup.add(stile);

    for (const [uyIdx, uy] of [[1, L.frameBotY + 0.22], [2, L.frameTopY - 0.22]]) {
      const lugPlate = makeMesh(`wall_lug_plate_${sideTag}_${uyIdx}`, lugPlateGeo, matStone);
      lugPlate.position.set(sx * (L.halfW - L.stileW * 0.5), uy, 0.009);
      animGroup.add(lugPlate);

      const lugStem = makeMesh(`wall_lug_stem_${sideTag}_${uyIdx}`, lugStemGeo, matIronDark);
      lugStem.position.set(sx * (L.halfW - L.stileW * 0.5), uy, L.standoffD * 0.5 + 0.010);
      animGroup.add(lugStem);

      for (const dy of [-0.034, 0.034]) {
        const bolt = makeMesh(`wall_lug_bolt_${sideTag}_${uyIdx}_${dy > 0 ? 't' : 'b'}`, rivetGeo, matTrim);
        bolt.position.set(sx * (L.halfW - L.stileW * 0.5), uy + dy, 0.019);
        animGroup.add(bolt);
      }
    }

    for (const [cyTag, cy] of [['bot', L.frameBotY + L.railH * 0.5], ['top', L.frameTopY - L.railH * 0.5]]) {
      const gusset = makeMesh(`corner_gusset_${sideTag}_${cyTag}`, cornerGussetGeo, matIronDark);
      gusset.position.set(sx * (L.halfW - L.stileW * 0.5), cy, L.frameZ);
      animGroup.add(gusset);

      const roseF = makeMesh(`corner_rosette_f_${sideTag}_${cyTag}`, rosetteGeo, matTrim);
      roseF.rotation.x = Math.PI * 0.5;
      roseF.position.set(sx * (L.halfW - L.stileW * 0.5), cy, L.frameZ + L.frameD * 0.5 + 0.005);
      animGroup.add(roseF);

      const roseB = makeMesh(`corner_rosette_b_${sideTag}_${cyTag}`, rosetteGeo, matIron);
      roseB.rotation.x = -Math.PI * 0.5;
      roseB.position.set(sx * (L.halfW - L.stileW * 0.5), cy, L.frameZ - L.frameD * 0.5 - 0.005);
      animGroup.add(roseB);
    }
  }

  const topRail = markNamedPart(makeMesh('outer_rail_top', railGeo, matIron));
  topRail.position.set(0, L.frameTopY - L.railH * 0.5, L.frameZ);
  animGroup.add(topRail);

  const botRail = markNamedPart(makeMesh('outer_rail_bot', railGeo, matIron));
  botRail.position.set(0, L.frameBotY + L.railH * 0.5, L.frameZ);
  animGroup.add(botRail);

  stileGeo.dispose(); railGeo.dispose(); lugPlateGeo.dispose();
  lugStemGeo.dispose(); cornerGussetGeo.dispose(); rosetteGeo.dispose();

  // --- 2. Top Arched Scrollwork Crest & Forged Guild Medallion ---
  const archPts = [];
  const archSpan = L.halfW * 0.86;
  for (let i = 0; i <= 14; i++) {
    const t = i / 14;
    const ang = Math.PI * (1 - t);
    archPts.push([Math.cos(ang) * archSpan, L.frameTopY - 0.012 + Math.sin(ang) * L.crestH, L.frameZ]);
  }
  const archGeo = makeTaperedTube(archPts, 0.018, 22, 8, { profile: 'rect', aspect: 1.25, normalHint: [0, 0, 1] });
  const crestArch = markNamedPart(makeMesh('crest_arch_bow', archGeo, matIron));
  animGroup.add(crestArch);
  archGeo.dispose();

  const innerArchPts = [];
  const innerArchSpan = L.halfW * 0.62;
  for (let i = 0; i <= 12; i++) {
    const t = i / 12;
    const ang = Math.PI * (1 - t);
    innerArchPts.push([Math.cos(ang) * innerArchSpan, L.frameTopY - 0.010 + Math.sin(ang) * (L.crestH * 0.68), L.frameZ]);
  }
  const innerArchGeo = makeTaperedTube(innerArchPts, 0.011, 18, 6, { profile: 'round' });
  animGroup.add(makeMesh('crest_inner_arch', innerArchGeo, matIronDark));
  innerArchGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx < 0 ? 'l' : 'r';
    const scrollPts = [
      [sx * archSpan * 0.94, L.frameTopY + 0.008, L.frameZ],
      [sx * archSpan * 0.72, L.frameTopY + L.crestH * 0.56, L.frameZ],
      [sx * archSpan * 0.44, L.frameTopY + L.crestH * 0.42, L.frameZ],
      [sx * archSpan * 0.48, L.frameTopY + L.crestH * 0.16, L.frameZ],
      [sx * archSpan * 0.62, L.frameTopY + L.crestH * 0.24, L.frameZ]
    ];
    const scrollGeo = makeTaperedTube(scrollPts, [0.013, 0.011, 0.010, 0.009, 0.007], 18, 6, { profile: 'round' });
    animGroup.add(makeMesh(`crest_volute_${tag}`, scrollGeo, matIron));
    scrollGeo.dispose();

    const sideSpikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.016, 0], [0.016, 0], [0.024, 0.048], [0, 0.115], [-0.024, 0.048]],
      0.018, 0.005, { axis: 'z', cornerRadius: 0.004, bevelSegments: 1 }
    ));
    const sideSpike = makeMesh(`corner_finial_${tag}`, sideSpikeGeo, matTrim);
    sideSpike.position.set(sx * (L.halfW - L.stileW * 0.5), L.frameTopY - 0.008, L.frameZ);
    animGroup.add(sideSpike);
    sideSpikeGeo.dispose();
  }

  const apexFinialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.022, 0], [0.022, 0], [0.044, 0.055], [0.018, 0.072], [0, 0.165], [-0.018, 0.072], [-0.044, 0.055]],
    0.022, 0.006, { axis: 'z', cornerRadius: 0.004, bevelSegments: 1 }
  ));
  const apexFinial = markNamedPart(makeMesh('crest_apex_finial', apexFinialGeo, matTrim));
  apexFinial.position.set(0, L.frameTopY + L.crestH - 0.012, L.frameZ);
  animGroup.add(apexFinial);
  apexFinialGeo.dispose();

  const medPts = [];
  const medR = 0.078;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    medPts.push([Math.cos(a) * medR, Math.sin(a) * medR]);
  }
  const medGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(medPts, 0.028, 0.007, { axis: 'z', bevelSegments: 2 }));
  const medallion = markNamedPart(makeMesh('crest_medallion', medGeo, matTrim));
  medallion.position.set(0, L.frameTopY + L.crestH * 0.48, L.frameZ + 0.008);
  animGroup.add(medallion);
  medGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_grille_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#242933';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 6, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - r * 0.56);
    ctx2d.lineTo(cx + r * 0.34, cy);
    ctx2d.lineTo(cx, cy + r * 0.56);
    ctx2d.lineTo(cx - r * 0.34, cy);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#242933';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('IX', cx, cy + 2, r * 0.9);
  }, { width: 256, height: 256, roughness: 0.32, metalness: 0.35, clipCircle: true });

  mountSurfaceDecal('crest_medallion_emblem', medallion, matCrestDecal, [medR * 1.66, medR * 1.66], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // --- 3. Barrel Hinges & Articulated Casement Grille (door_l_pivot) ---
  const knuckleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.048], [L.rHinge, -0.048], [L.rHinge * 1.15, -0.028], [L.rHinge, 0],
    [L.rHinge * 1.15, 0.028], [L.rHinge, 0.048], [0, 0.048]
  ], 10));
  for (const [hIdx, hy] of [[1, L.frameBotY + 0.28], [2, L.frameTopY - 0.28]]) {
    const knuckle = makeMesh(`hinge_knuckle_${hIdx}`, knuckleGeo, matTrim);
    knuckle.position.set(L.gateHingeX - 0.004, hy, L.gateHingeZ);
    animGroup.add(knuckle);

    const strap = makeStrutBetween(
      `hinge_bridge_${hIdx}`,
      [-L.halfW + L.stileW * 0.4, hy, L.frameZ],
      [L.gateHingeX, hy, L.gateHingeZ],
      0.011,
      matIronDark,
      { embed: 0.012, radialSeg: 8, parent: animGroup }
    );
    void strap;
  }
  knuckleGeo.dispose();

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.gateHingeX, L.frameMidY, L.gateHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.45, 0] });

  const gStileGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gateBarW, L.innerH, L.gateDepth, 0.008, 1, smoothVal));
  const gRailW = L.innerW - L.gateBarW * 2 + 0.012;
  const gRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(gRailW, L.gateBarW, L.gateDepth - 0.008, 0.007, 1, smoothVal));

  const gateHingeStile = markNamedPart(makeMesh('gate_stile_hinge', gStileGeo, matIron));
  gateHingeStile.position.set(L.gateBarW * 0.5, 0, 0);
  doorLOffset.add(gateHingeStile);

  const gateLatchStile = markNamedPart(makeMesh('gate_stile_latch', gStileGeo, matIron));
  gateLatchStile.position.set(L.innerW - L.gateBarW * 0.5, 0, 0);
  doorLOffset.add(gateLatchStile);

  const gateTopRail = makeMesh('gate_rail_top', gRailGeo, matIron);
  gateTopRail.position.set(L.innerW * 0.5, L.innerH * 0.5 - L.gateBarW * 0.5, 0);
  doorLOffset.add(gateTopRail);

  const gateBotRail = makeMesh('gate_rail_bot', gRailGeo, matIron);
  gateBotRail.position.set(L.innerW * 0.5, -L.innerH * 0.5 + L.gateBarW * 0.5, 0);
  doorLOffset.add(gateBotRail);

  const crossBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - L.gateBarW * 1.2, 0.024, 0.020, 0.006, 1, 2.5));
  for (const [cIdx, cy] of [[1, L.innerH * 0.24], [2, -L.innerH * 0.24]]) {
    const cross = makeMesh(`gate_crossbar_${cIdx}`, crossBarGeo, matIronDark);
    cross.position.set(L.innerW * 0.5, cy, 0.010);
    doorLOffset.add(cross);
  }
  gStileGeo.dispose(); gRailGeo.dispose(); crossBarGeo.dispose();

  const barSpanH = L.innerH - L.gateBarW * 1.4;
  const picketGeo = makeLatheProfile([
    [0, -barSpanH * 0.5],
    [L.rBar, -barSpanH * 0.5],
    [L.rBar, -0.055],
    [L.rBar * 1.65, -0.030],
    [L.rBar * 1.25, 0],
    [L.rBar * 1.65, 0.030],
    [L.rBar, 0.055],
    [L.rBar, barSpanH * 0.5],
    [0, barSpanH * 0.5]
  ], 8);
  const collarRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.016], [L.rBar * 1.75, -0.014], [L.rBar * 1.95, 0], [L.rBar * 1.75, 0.014], [0, 0.016]
  ], 8));
  const innerSpearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.011, 0], [0.011, 0], [0.018, 0.032], [0, 0.072], [-0.018, 0.032]],
    0.012, 0.004, { axis: 'z', cornerRadius: 0.003, bevelSegments: 1 }
  ));

  const usableSpan = L.innerW - L.gateBarW * 2;
  const stepX = usableSpan / (L.barCount + 1);
  for (let i = 1; i <= L.barCount; i++) {
    const bx = L.gateBarW + stepX * i;
    const picket = makeMesh(`gate_picket_${i}`, picketGeo, matIron);
    picket.position.set(bx, 0, -0.004);
    doorLOffset.add(picket);

    const collar = makeMesh(`gate_picket_collar_${i}`, collarRingGeo, matTrim);
    collar.position.set(bx, 0, -0.004);
    doorLOffset.add(collar);

    const spear = makeMesh(`gate_picket_spear_${i}`, innerSpearGeo, matTrim);
    spear.position.set(bx, L.innerH * 0.24 + 0.006, 0.010);
    doorLOffset.add(spear);
  }
  picketGeo.dispose(); collarRingGeo.dispose(); innerSpearGeo.dispose();

  // Forged S-Scroll Filigree Volutes in Upper & Lower Gate Bays
  const bayHalfW = Math.min(stepX * 0.85, 0.16);
  for (const [vRow, vy, flipY] of [['top', L.innerH * 0.36, 1], ['bot', -L.innerH * 0.36, -1]]) {
    for (const sx of [-1, 1]) {
      const cx = L.innerW * 0.5 + sx * (usableSpan * 0.24);
      const pts = [
        [cx - sx * bayHalfW * 0.85, vy - flipY * 0.065, -0.004],
        [cx - sx * bayHalfW * 0.35, vy + flipY * 0.068, -0.004],
        [cx + sx * bayHalfW * 0.25, vy - flipY * 0.055, -0.004],
        [cx + sx * bayHalfW * 0.78, vy + flipY * 0.045, -0.004],
        [cx + sx * bayHalfW * 0.45, vy + flipY * 0.072, -0.004]
      ];
      const sGeo = makeTaperedTube(pts, L.rScroll, 16, 6, { profile: 'round' });
      doorLOffset.add(makeMesh(`gate_scroll_${vRow}_${sx < 0 ? 'l' : 'r'}`, sGeo, matIron));
      sGeo.dispose();
    }
  }

  // Focal Affordance: Brass Latch Escutcheon, Handle Loop & Glowing Ward Gem
  const latchPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.032, 0.075], [0.032, 0.075], [0.042, 0.020], [0.028, -0.075], [0, -0.095], [-0.028, -0.075], [-0.042, 0.020]],
    0.018, 0.005, { axis: 'z', cornerRadius: 0.006, bevelSegments: 1 }
  ));
  const latchPlate = markNamedPart(makeMesh('gate_latch_plate', latchPlateGeo, matTrim));
  latchPlate.position.set(L.innerW - L.gateBarW * 0.5, 0, L.gateDepth * 0.5 + 0.006);
  doorLOffset.add(latchPlate);
  latchPlateGeo.dispose();

  const latchHandleGeo = makeTaperedTube([
    [L.innerW - L.gateBarW * 0.5, 0.042, L.gateDepth * 0.5 + 0.010],
    [L.innerW - L.gateBarW * 0.5 - 0.018, 0.032, L.gateDepth * 0.5 + 0.058],
    [L.innerW - L.gateBarW * 0.5 - 0.018, -0.032, L.gateDepth * 0.5 + 0.058],
    [L.innerW - L.gateBarW * 0.5, -0.042, L.gateDepth * 0.5 + 0.010]
  ], 0.009, 14, 6, { profile: 'round' });
  doorLOffset.add(makeMesh('gate_latch_handle', latchHandleGeo, matIronDark));
  latchHandleGeo.dispose();

  const latchGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.019, 0)));
  const latchGem = makeMesh('gate_ward_gem', latchGemGeo, matGlow, false);
  latchGem.position.set(L.innerW - L.gateBarW * 0.5, 0, L.gateDepth * 0.5 + 0.020);
  doorLOffset.add(latchGem);
  latchGemGeo.dispose();

  // --- 4. Hero Asymmetry: Right-Side Wrought-Iron Hanging Lantern Sconce ---
  const sconceGroup = makeGroup('lantern_sconce_group');
  animGroup.add(sconceGroup);

  const armPts = [
    [L.halfW - L.stileW * 0.35, L.lanternY + 0.14, L.frameZ],
    [L.halfW + 0.055, L.lanternY + 0.21, L.frameZ + 0.045],
    [L.lanternX, L.lanternY + 0.19, L.lanternZ],
    [L.lanternX, L.lanternY + 0.145, L.lanternZ]
  ];
  const armGeo = makeTaperedTube(armPts, [0.012, 0.011, 0.010, 0.008], 16, 6, { profile: 'round' });
  sconceGroup.add(makeMesh('sconce_bracket_arm', armGeo, matIron));
  armGeo.dispose();

  const bracePts = [
    [L.halfW - L.stileW * 0.35, L.lanternY - 0.02, L.frameZ],
    [L.halfW + 0.045, L.lanternY + 0.05, L.frameZ + 0.035],
    [L.halfW + 0.085, L.lanternY + 0.17, L.frameZ + 0.068]
  ];
  const braceGeo = makeTaperedTube(bracePts, 0.008, 12, 6, { profile: 'round' });
  sconceGroup.add(makeMesh('sconce_scroll_brace', braceGeo, matIronDark));
  braceGeo.dispose();

  const lanCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.138], [0.016, 0.125], [0.026, 0.100], [L.rLantern * 1.18, 0.068],
    [L.rLantern * 1.04, 0.058], [0, 0.058]
  ], 6));
  const lanCap = markNamedPart(makeMesh('lantern_roof_cap', lanCapGeo, matIron));
  lanCap.position.set(L.lanternX, L.lanternY, L.lanternZ);
  sconceGroup.add(lanCap);
  lanCapGeo.dispose();

  const lanBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.105], [0.018, -0.085], [L.rLantern * 0.88, -0.062], [L.rLantern * 0.96, -0.052], [0, -0.052]
  ], 6));
  const lanBase = makeMesh('lantern_base_cup', lanBaseGeo, matIronDark);
  lanBase.position.set(L.lanternX, L.lanternY, L.lanternZ);
  sconceGroup.add(lanBase);
  lanBaseGeo.dispose();

  const lanGlassGeo = makeLatheProfile([
    [0, -0.052], [L.rLantern * 0.78, -0.052], [L.rLantern * 0.92, 0.058], [0, 0.058]
  ], 6);
  const lanGlass = makeMesh('lantern_glass_body', lanGlassGeo, matGlass, false);
  lanGlass.position.set(L.lanternX, L.lanternY, L.lanternZ);
  sconceGroup.add(lanGlass);
  lanGlassGeo.dispose();

  const lanCoreGeo = makeLatheProfile([
    [0, -0.036], [0.022, -0.032], [0.026, 0.005], [0.014, 0.036], [0, 0.044]
  ], 10);
  const lanCore = markNamedPart(makeMesh('lantern_flame_core', lanCoreGeo, matGlow, false));
  lanCore.position.set(L.lanternX, L.lanternY, L.lanternZ);
  sconceGroup.add(lanCore);
  lanCoreGeo.dispose();

  for (let k = 0; k < 4; k++) {
    const a = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
    makeStrutBetween(
      `lantern_rib_${k + 1}`,
      [L.lanternX + Math.cos(a) * L.rLantern * 0.84, L.lanternY - 0.058, L.lanternZ + Math.sin(a) * L.rLantern * 0.84],
      [L.lanternX + Math.cos(a) * L.rLantern * 0.98, L.lanternY + 0.062, L.lanternZ + Math.sin(a) * L.rLantern * 0.98],
      0.006,
      matTrim,
      { embed: 0.006, radialSeg: 6, parent: sconceGroup }
    );
  }

  // --- 5. Optional Lower Belly-Bowed Planter Cradle & Botanical Box ---
  let cradleGroup = null;
  if (hasPlanterCradle) {
    cradleGroup = makeGroup('planter_cradle_group');
    animGroup.add(cradleGroup);

    const boxW = L.cradleW - 0.04;
    const boxH = 0.165;
    const boxD = L.cradleD - 0.03;
    const boxCenterY = L.cradleTopY - boxH * 0.5 - 0.025;
    const boxCenterZ = L.frameZ + L.cradleD * 0.5 + 0.015;

    const planterGeo = makeRecessedPanel(boxW, boxH, boxD, 0.024, boxH * 0.42, 0.012, { upAxis: '+y' });
    const planterBox = markNamedPart(makeMesh('planter_window_box', planterGeo, matPlanter));
    planterBox.position.set(0, boxCenterY, boxCenterZ);
    cradleGroup.add(planterBox);
    planterGeo.dispose();

    const soilGeo = makeRoundedBox(boxW - 0.054, 0.036, boxD - 0.054, 0.008, 1, 2.2);
    const soilMesh = makeMesh('planter_soil_bed', soilGeo, matSoil);
    soilMesh.position.set(0, boxCenterY + boxH * 0.28, boxCenterZ);
    cradleGroup.add(soilMesh);
    soilGeo.dispose();

    const ribCount = 5;
    for (let i = 0; i < ribCount; i++) {
      const u = i / (ribCount - 1) - 0.5;
      const rx = u * L.cradleW;
      const ribPts = [
        [rx, L.frameBotY + 0.015, L.frameZ],
        [rx, boxCenterY - boxH * 0.56, L.frameZ + 0.025],
        [rx, boxCenterY - boxH * 0.58, boxCenterZ + boxD * 0.5 + 0.018],
        [rx, boxCenterY + boxH * 0.10, boxCenterZ + boxD * 0.5 + 0.032],
        [rx, boxCenterY + boxH * 0.44, boxCenterZ + boxD * 0.5 + 0.014]
      ];
      const ribGeo = makeTaperedTube(ribPts, 0.009, 14, 6, { profile: 'round' });
      cradleGroup.add(makeMesh(`cradle_belly_rib_${i + 1}`, ribGeo, matIron));
      ribGeo.dispose();
    }

    const railFrontPts = [
      [-L.cradleW * 0.5, boxCenterY + boxH * 0.36, L.frameZ],
      [-L.cradleW * 0.5, boxCenterY + boxH * 0.36, boxCenterZ + boxD * 0.5 + 0.022],
      [L.cradleW * 0.5, boxCenterY + boxH * 0.36, boxCenterZ + boxD * 0.5 + 0.022],
      [L.cradleW * 0.5, boxCenterY + boxH * 0.36, L.frameZ]
    ];
    const railFrontGeo = makeTaperedTube(railFrontPts, 0.011, 18, 6, { profile: 'rect', aspect: 1.2, normalHint: [0, 1, 0] });
    cradleGroup.add(makeMesh('cradle_front_band', railFrontGeo, matTrim));
    railFrontGeo.dispose();

    for (const sx of [-1, 1]) {
      const corbelPts = [
        [sx * L.cradleW * 0.40, 0.022, 0.012],
        [sx * L.cradleW * 0.40, 0.036, L.frameZ + 0.06],
        [sx * L.cradleW * 0.40, boxCenterY - boxH * 0.54, boxCenterZ + 0.04]
      ];
      const corbelGeo = makeTaperedTube(corbelPts, 0.012, 12, 6, { profile: 'round' });
      cradleGroup.add(makeMesh(`cradle_wall_corbel_${sx < 0 ? 'l' : 'r'}`, corbelGeo, matIronDark));
      corbelGeo.dispose();
    }

    // Stylized Foliage & Blossom Clusters (strictly below frameBotY to clear gate sweep)
    const bushGeo = makeSmoothBlob(0.068, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.25, scaleY: 0.68, scaleZ: 0.95, seed: 11
    });
    const flowerGeo = makeSmoothBlob(0.024, {
      wSeg: 8, hSeg: 6, amp: 0.16, freq: 4.0, scaleX: 1.1, scaleY: 0.72, scaleZ: 1.1, seed: 23
    });
    const bushXs = [-boxW * 0.30, 0, boxW * 0.30];
    for (const [bIdx, bx] of bushXs.entries()) {
      const bush = makeMesh(`planter_foliage_${bIdx + 1}`, bushGeo, matFoliage);
      bush.position.set(bx, boxCenterY + boxH * 0.52, boxCenterZ + (bIdx === 1 ? 0.012 : -0.008));
      bush.rotation.y = bIdx * 1.1;
      cradleGroup.add(bush);

      const bloom = makeMesh(`planter_blossom_${bIdx + 1}`, flowerGeo, matBlossom);
      bloom.position.set(bx + (bIdx - 1) * 0.022, boxCenterY + boxH * 0.74, boxCenterZ + 0.018);
      cradleGroup.add(bloom);
    }
    bushGeo.dispose();
    flowerGeo.dispose();
  }

  rivetGeo.dispose();

  // --- 6. Sockets & Analytical Colliders ---
  addSocket(
    'window_sill',
    animGroup,
    [0, hasPlanterCradle ? L.cradleTopY : L.frameBotY + L.railH, L.frameZ + (hasPlanterCradle ? L.cradleD * 0.55 : 0.045)],
    [0, 0, 0],
    { accepts: ['prop_small', 'pickup'] }
  );
  addSocket(
    'wall_mount',
    animGroup,
    [-L.halfW - 0.03, L.frameTopY - 0.18, L.frameZ + 0.02],
    [0, 0, 0],
    { accepts: ['prop_small', 'vfx_status'] }
  );

  addAutoCollider([topRail, botRail, crestArch], {
    name: 'col_grille_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider(doorLOffset, {
    name: 'col_grille_casement',
    type: 'box',
    parentNode: doorLOffset,
    layer: 'mechanism'
  });
  if (cradleGroup) {
    addAutoCollider(cradleGroup, {
      name: 'col_planter_cradle',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}