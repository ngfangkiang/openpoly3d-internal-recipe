// Asset: potion_bottle_rack | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'potion_bottle_rack',
  name: 'Potion Bottle Rack',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'alchemical_display', 'crafting_station_prop', 'customizable_colorway'],
  sceneTags: ['alchemy', 'potion', 'rack', 'bottles', 'fantasy', 'crafting', 'apothecary'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top shelf crown for placing a small grimoire, candle, or mortar',
    slot_1: 'Front lower-left bottle bay for swappable potion pickups',
    slot_2: 'Front lower-center bottle bay for swappable potion pickups',
    slot_3: 'Front lower-right bottle bay for swappable potion pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'apothecary_oak',
      options: ['apothecary_oak', 'arcane_ebony', 'gilded_alchemist']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.12,
      step: 0.04
    },
    tierCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 3,
      step: 1
    },
    hasLanternAndCaddy: {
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
      label: 'Apothecary Oak Rack',
      values: { colorway: 'apothecary_oak', accentColor: '', rackWidth: 0.86, tierCount: 3, hasLanternAndCaddy: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Counter Rack',
      values: { colorway: 'apothecary_oak', accentColor: '', rackWidth: 0.68, tierCount: 2, hasLanternAndCaddy: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Alchemist Cabinet',
      values: { colorway: 'gilded_alchemist', accentColor: '', rackWidth: 1.12, tierCount: 3, hasLanternAndCaddy: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Arcane Night Apothecary',
      values: { colorway: 'arcane_ebony', accentColor: '#00E5FF', rackWidth: 0.90, tierCount: 3, hasLanternAndCaddy: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Two-Tier Display',
      values: { colorway: 'gilded_alchemist', accentColor: '#FF3B6B', rackWidth: 1.04, tierCount: 2, hasLanternAndCaddy: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'alchemist_brewing_cauldron',
    'stone_mortar_and_pestle',
    'hanging_herb_drying_rack',
    'glowing_elixir_flask'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['apothecary_oak', 'arcane_ebony', 'gilded_alchemist'], 'apothecary_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 0.68, 1.12, 0.86);
  const tierCount = clampInt(options.tierCount, 2, 3, 3);
  const hasLanternAndCaddy = options.hasLanternAndCaddy !== undefined ? Boolean(options.hasLanternAndCaddy) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackWidth, tierCount, hasLanternAndCaddy, nightMode, scale: scaleVal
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
    apothecary_oak: {
      wood: '#9C6B3F',
      darkWood: '#6E4726',
      brass: '#D4A24C',
      iron: '#3A414A',
      cork: '#C9A272',
      cloth: '#3B8C5A',
      glass: '#A8DFF8',
      ruby: '#E83A59',
      mana: '#2F6FD6',
      emerald: '#38B86A',
      amber: '#FF9E2C',
      lantern: '#FF9E2C'
    },
    arcane_ebony: {
      wood: '#4B3E4D',
      darkWood: '#2F2633',
      brass: '#9EAAC0',
      iron: '#292E38',
      cork: '#B08D68',
      cloth: '#5E3D7A',
      glass: '#9EE8FF',
      ruby: '#FF3B6B',
      mana: '#00E5FF',
      emerald: '#34D399',
      amber: '#B96BFF',
      lantern: '#00E5FF'
    },
    gilded_alchemist: {
      wood: '#7A462B',
      darkWood: '#522C19',
      brass: '#E6B84C',
      iron: '#453830',
      cork: '#D4AF7A',
      cloth: '#A83244',
      glass: '#BEE8FF',
      ruby: '#F0445E',
      mana: '#3C82F6',
      emerald: '#45C47A',
      amber: '#FFB636',
      lantern: '#FFB636'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.apothecary_oak;
  const heroGlowHex = resolveHex(accentColor, pal.mana);
  const lanternHex = resolveHex(accentColor, pal.lantern);

  const S = scaleVal;
  const rackW = rackWidth * S;
  const rackD = 0.34 * S;
  const footH = 0.044 * S;
  const plinthH = 0.11 * S;
  const sideThick = 0.046 * S;
  const shelfThick = 0.032 * S;
  const tierSpacing = 0.285 * S;
  const innerW = rackW - sideThick * 2;
  const sideBotY = footH + plinthH - 0.012 * S;
  const sideH = tierCount * tierSpacing + 0.14 * S;
  const topY = sideBotY + sideH;
  const crestH = 0.14 * S;
  const bottlesPerTier = rackWidth >= 0.96 ? 4 : 3;

  const L = strictLayout({
    S, rackW, rackD, footH, plinthH, sideThick, shelfThick,
    tierSpacing, innerW, sideBotY, sideH, topY, crestH,
    tierCount, bottlesPerTier, hasLanternAndCaddy
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matDarkWood = makeMat('mat_rack_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02
  });
  const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_rack_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matCork = makeMat('mat_bottle_cork', 'secondary_trim', {
    color: pal.cork, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cork'
  });
  const matCloth = makeMat('mat_herb_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_bottle_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });

  const matPotionRuby = makeMat('mat_potion_ruby', 'emissive_core', {
    color: pal.ruby, roughness: 0.14, metalness: 0.08,
    emissive: pal.ruby, emissiveIntensity: nightMode ? 1.15 : 0.12,
    dayEmissive: pal.ruby, dayEmissiveIntensity: 0.12,
    nightEmissive: pal.ruby, nightEmissiveIntensity: 1.15
  });
  const matPotionMana = makeMat('mat_potion_mana', 'emissive_core', {
    color: heroGlowHex, roughness: 0.14, metalness: 0.08,
    emissive: heroGlowHex, emissiveIntensity: nightMode ? 1.30 : 0.16,
    dayEmissive: heroGlowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: heroGlowHex, nightEmissiveIntensity: 1.30,
    nightUseAccent: true
  });
  const matPotionEmerald = makeMat('mat_potion_emerald', 'emissive_core', {
    color: pal.emerald, roughness: 0.15, metalness: 0.06,
    emissive: pal.emerald, emissiveIntensity: nightMode ? 1.10 : 0.10,
    dayEmissive: pal.emerald, dayEmissiveIntensity: 0.10,
    nightEmissive: pal.emerald, nightEmissiveIntensity: 1.10
  });
  const matPotionAmber = makeMat('mat_potion_amber', 'emissive_core', {
    color: pal.amber, roughness: 0.15, metalness: 0.08,
    emissive: pal.amber, emissiveIntensity: nightMode ? 1.20 : 0.14,
    dayEmissive: pal.amber, dayEmissiveIntensity: 0.14,
    nightEmissive: pal.amber, nightEmissiveIntensity: 1.20
  });
  const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: lanternHex, roughness: 0.12, metalness: 0.05,
    emissive: lanternHex, emissiveIntensity: nightMode ? 1.48 : 0.22,
    dayEmissive: lanternHex, dayEmissiveIntensity: 0.22,
    nightEmissive: lanternHex, nightEmissiveIntensity: 1.48,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.apothecary_oak;
    const mHex = rHex(applied.accentColor, p.mana);
    const lHex = rHex(applied.accentColor, p.lantern);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_dark_wood) matByName.mat_rack_dark_wood.color.set(p.darkWood);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
    if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
    if (matByName.mat_bottle_cork) matByName.mat_bottle_cork.color.set(p.cork);
    if (matByName.mat_herb_cloth) matByName.mat_herb_cloth.color.set(p.cloth);
    if (matByName.mat_bottle_glass) matByName.mat_bottle_glass.color.set(p.glass);
    if (matByName.mat_potion_ruby) {
      matByName.mat_potion_ruby.color.set(p.ruby);
      setDayEmissive(matByName.mat_potion_ruby, p.ruby, 0.12);
      setNightEmissive(matByName.mat_potion_ruby, p.ruby, 1.15);
    }
    if (matByName.mat_potion_mana) {
      matByName.mat_potion_mana.color.set(mHex);
      setDayEmissive(matByName.mat_potion_mana, mHex, 0.16);
      setNightEmissive(matByName.mat_potion_mana, mHex, 1.30);
    }
    if (matByName.mat_potion_emerald) {
      matByName.mat_potion_emerald.color.set(p.emerald);
      setDayEmissive(matByName.mat_potion_emerald, p.emerald, 0.10);
      setNightEmissive(matByName.mat_potion_emerald, p.emerald, 1.10);
    }
    if (matByName.mat_potion_amber) {
      matByName.mat_potion_amber.color.set(p.amber);
      setDayEmissive(matByName.mat_potion_amber, p.amber, 0.14);
      setNightEmissive(matByName.mat_potion_amber, p.amber, 1.20);
    }
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(lHex);
      setDayEmissive(matByName.mat_lantern_core, lHex, 0.22);
      setNightEmissive(matByName.mat_lantern_core, lHex, 1.48);
    }
  });

  const plinthGeo = makeRoundedBox(L.rackW + 0.036 * S, L.plinthH, L.rackD + 0.044 * S, 0.016 * S, 2, smoothVal, 0.94);
  const plinthMesh = markNamedPart(makeMesh('rack_base_plinth', plinthGeo, matDarkWood));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.046 * S, L.footH * 0.42],
    [0.042 * S, L.footH * 0.85],
    [0.032 * S, L.footH + 0.014 * S],
    [0, L.footH + 0.014 * S]
  ], lodSeg(10, 8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`rack_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.rackW * 0.5 - 0.045 * S), 0, sz * (L.rackD * 0.5 - 0.038 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const sidePts = [
    [-L.rackD * 0.5, 0],
    [L.rackD * 0.5, 0],
    [L.rackD * 0.48, L.sideH * 0.45],
    [L.rackD * 0.40, L.sideH * 0.88],
    [L.rackD * 0.28, L.sideH],
    [-L.rackD * 0.34, L.sideH],
    [-L.rackD * 0.48, L.sideH * 0.86],
    [-L.rackD * 0.5, L.sideH * 0.35]
  ];
  const sideGeo = makeBeveledExtrude(sidePts, L.sideThick, 0.008 * S, {
    axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
  });
  for (const sx of [-1, 1]) {
    const sideMesh = markNamedPart(makeMesh(`rack_side_${sx > 0 ? 'l' : 'r'}`, sideGeo, matWood));
    sideMesh.position.set(sx * (L.rackW * 0.5 - L.sideThick * 0.5), L.sideBotY, 0);
    animGroup.add(sideMesh);
  }
  sideGeo.dispose();

  const crestPts = [
    [-L.rackW * 0.5, 0],
    [L.rackW * 0.5, 0],
    [L.rackW * 0.48, L.crestH * 0.55],
    [L.rackW * 0.24, L.crestH * 0.92],
    [0, L.crestH],
    [-L.rackW * 0.24, L.crestH * 0.92],
    [-L.rackW * 0.48, L.crestH * 0.55]
  ];
  const crestGeo = makeBeveledExtrude(crestPts, 0.056 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2
  });
  const crestMesh = markNamedPart(makeMesh('rack_crest_arch', crestGeo, matDarkWood));
  crestMesh.position.set(0, L.topY - 0.022 * S, -L.rackD * 0.22);
  animGroup.add(crestMesh);
  crestGeo.dispose();

  const topCapGeo = makeRoundedBox(L.rackW + 0.04 * S, 0.036 * S, L.rackD * 0.68, 0.010 * S, 2, smoothVal);
  const topCap = markNamedPart(makeMesh('rack_top_cap', topCapGeo, matWood));
  topCap.position.set(0, L.topY - 0.008 * S, -0.02 * S);
  animGroup.add(topCap);
  topCapGeo.dispose();

  const matSignDecal = makeCanvasDecal('mat_apothecary_sign', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1D12';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5DCA0';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ELIXIRS', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.24 });

  mountSurfaceDecal('rack_crest_plaque', crestMesh, matSignDecal, [Math.min(0.36 * S, L.rackW * 0.44), 0.088 * S], {
    face: '+z',
    offsetUV: [0, -0.008 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matMedallionDecal = makeCanvasDecal('mat_alchemy_medallion', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#3B2818';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - r * 0.58);
    ctx2d.lineTo(cx + r * 0.52, cy + r * 0.36);
    ctx2d.lineTo(cx - r * 0.52, cy + r * 0.36);
    ctx2d.closePath();
    ctx2d.strokeStyle = '#F5DCA0';
    ctx2d.lineWidth = 5;
    ctx2d.stroke();
  }, { size: 128, clipCircle: true, roughness: 0.32, metalness: 0.35 });

  const brassMedallionGeo = new THREE.CylinderGeometry(0.036 * S, 0.040 * S, 0.016 * S, lodSeg(14, 10));
  brassMedallionGeo.rotateX(Math.PI / 2);
  const brassMedallion = markNamedPart(makeMesh('rack_plinth_medallion', brassMedallionGeo, matBrass));
  brassMedallion.position.set(0, L.footH + L.plinthH * 0.5, L.rackD * 0.5 + 0.022 * S);
  animGroup.add(brassMedallion);
  brassMedallionGeo.dispose();

  mountSurfaceDecal('rack_plinth_emblem', brassMedallion, matMedallionDecal, [0.062 * S, 0.062 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const backPlankCount = 3;
  const backPlankW = (L.innerW - 0.04 * S) / backPlankCount;
  const backPlankGeo = makeRoundedBox(backPlankW - 0.012 * S, L.sideH - 0.03 * S, 0.022 * S, 0.005 * S, 1, 2.8);
  for (let i = 0; i < backPlankCount; i++) {
    const px = -L.innerW * 0.5 + 0.02 * S + backPlankW * (i + 0.5);
    const plank = makeMesh(`rack_back_plank_${i + 1}`, backPlankGeo, matDarkWood);
    plank.position.set(px, L.sideBotY + L.sideH * 0.5, -L.rackD * 0.5 + 0.024 * S);
    animGroup.add(plank);
  }
  backPlankGeo.dispose();

  const braceZ = -L.rackD * 0.5 + 0.008 * S;
  const braceHalfX = L.rackW * 0.5 - L.sideThick * 0.55;
  makeStrutBetween('rack_back_brace_1', [-braceHalfX, L.sideBotY + 0.06 * S, braceZ], [braceHalfX, L.topY - 0.06 * S, braceZ], 0.011 * S, matIron, { parent: animGroup });
  makeStrutBetween('rack_back_brace_2', [braceHalfX, L.sideBotY + 0.06 * S, braceZ], [-braceHalfX, L.topY - 0.06 * S, braceZ], 0.011 * S, matIron, { parent: animGroup });

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.062 * S, 0.026 * S, 0.008 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 7, 6);
  for (const sx of [-1, 1]) {
    for (const [byIdx, by] of [L.sideBotY + 0.05 * S, L.topY - 0.05 * S].entries()) {
      const br = makeMesh(`rack_bracket_${sx > 0 ? 'l' : 'r'}_${byIdx + 1}`, bracketGeo, matBrass);
      br.position.set(sx * (L.rackW * 0.5 - 0.020 * S), by, L.rackD * 0.5 - 0.022 * S);
      animGroup.add(br);

      const rv = makeMesh(`rack_rivet_${sx > 0 ? 'l' : 'r'}_${byIdx + 1}`, rivetGeo, matIron);
      rv.position.set(sx * (L.rackW * 0.5 - 0.018 * S), by, L.rackD * 0.5 - 0.006 * S);
      animGroup.add(rv);
    }
  }
  bracketGeo.dispose();
  rivetGeo.dispose();

  const rSeg = lodSeg(12, 8);
  const bottleShapes = [
    {
      glass: makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.058 * S, 0.036 * S], [0.060 * S, 0.078 * S],
        [0.034 * S, 0.118 * S], [0.020 * S, 0.132 * S], [0.020 * S, 0.168 * S],
        [0.027 * S, 0.174 * S], [0.027 * S, 0.184 * S], [0, 0.184 * S]
      ], rSeg),
      liquid: makeLatheProfile([
        [0, 0.008 * S], [0.032 * S, 0.008 * S], [0.051 * S, 0.038 * S],
        [0.052 * S, 0.076 * S], [0.038 * S, 0.098 * S], [0, 0.098 * S]
      ], rSeg),
      corkY: 0.176 * S,
      rCork: 0.016 * S,
      rOuter: 0.060 * S
    },
    {
      glass: makeLatheProfile([
        [0, 0], [0.054 * S, 0], [0.056 * S, 0.022 * S], [0.036 * S, 0.105 * S],
        [0.019 * S, 0.136 * S], [0.019 * S, 0.178 * S], [0.025 * S, 0.185 * S],
        [0.025 * S, 0.194 * S], [0, 0.194 * S]
      ], rSeg),
      liquid: makeLatheProfile([
        [0, 0.008 * S], [0.048 * S, 0.008 * S], [0.048 * S, 0.024 * S],
        [0.034 * S, 0.088 * S], [0, 0.088 * S]
      ], rSeg),
      corkY: 0.186 * S,
      rCork: 0.015 * S,
      rOuter: 0.056 * S
    },
    {
      glass: makeLatheProfile([
        [0, 0], [0.046 * S, 0], [0.052 * S, 0.016 * S], [0.052 * S, 0.096 * S],
        [0.044 * S, 0.114 * S], [0.022 * S, 0.124 * S], [0.022 * S, 0.156 * S],
        [0.029 * S, 0.162 * S], [0.029 * S, 0.172 * S], [0, 0.172 * S]
      ], rSeg),
      liquid: makeLatheProfile([
        [0, 0.008 * S], [0.042 * S, 0.008 * S], [0.045 * S, 0.018 * S],
        [0.045 * S, 0.092 * S], [0, 0.092 * S]
      ], rSeg),
      corkY: 0.164 * S,
      rCork: 0.017 * S,
      rOuter: 0.052 * S
    }
  ];

  const potionMats = [matPotionRuby, matPotionMana, matPotionEmerald, matPotionAmber];
  const shelfGeo = makeRoundedBox(L.innerW + 0.026 * S, L.shelfThick, L.rackD - 0.044 * S, 0.008 * S, 1, 2.8);
  const railGeo = makeRoundedBox(L.innerW + 0.018 * S, 0.022 * S, 0.018 * S, 0.006 * S, 1, 2.8);

  const slotPositions = [];

  for (let t = 0; t < L.tierCount; t++) {
    const shelfY = L.sideBotY + 0.055 * S + t * L.tierSpacing;
    const shelf = markNamedPart(makeMesh(`rack_shelf_${t + 1}`, shelfGeo, matWood));
    shelf.position.set(0, shelfY, 0.006 * S);
    animGroup.add(shelf);

    const railY = shelfY + L.shelfThick * 0.5 + 0.044 * S;
    const railZ = L.rackD * 0.5 - 0.044 * S;
    const rail = makeMesh(`rack_rail_${t + 1}`, railGeo, matBrass);
    rail.position.set(0, railY, railZ);
    animGroup.add(rail);

    for (const sx of [-1, 1]) {
      const postX = sx * (L.innerW * 0.34);
      makeStrutBetween(
        `rack_rail_post_${t + 1}_${sx > 0 ? 'l' : 'r'}`,
        [postX, shelfY + L.shelfThick * 0.35, railZ],
        [postX, railY, railZ],
        0.008 * S,
        matBrass,
        { parent: animGroup }
      );
    }

    const usableW = L.innerW - 0.08 * S;
    const stepX = usableW / L.bottlesPerTier;
    const bottleBaseY = shelfY + L.shelfThick * 0.5 - 0.003 * S;

    for (let b = 0; b < L.bottlesPerTier; b++) {
      const shapeIdx = (t * 2 + b) % bottleShapes.length;
      const matIdx = (t * 3 + b) % potionMats.length;
      const shape = bottleShapes[shapeIdx];
      const bx = -usableW * 0.5 + stepX * (b + 0.5) + (rand() - 0.5) * 0.012 * S;
      const bz = 0.008 * S + (rand() - 0.5) * 0.024 * S;
      const yawJitter = (rand() - 0.5) * 0.5;

      const liq = makeMesh(`potion_liquid_t${t + 1}_b${b + 1}`, shape.liquid, potionMats[matIdx], false);
      liq.position.set(bx, bottleBaseY, bz);
      liq.rotation.y = yawJitter;
      animGroup.add(liq);

      const gls = makeMesh(`potion_glass_t${t + 1}_b${b + 1}`, shape.glass, matGlass, false);
      gls.position.set(bx, bottleBaseY, bz);
      gls.rotation.y = yawJitter;
      animGroup.add(gls);

      const corkGeo = makeLatheProfile([
        [0, 0],
        [shape.rCork * 0.88, 0],
        [shape.rCork * 1.12, 0.026 * S],
        [0, 0.026 * S]
      ], lodSeg(8, 6));
      const cork = makeMesh(`potion_cork_t${t + 1}_b${b + 1}`, corkGeo, matCork);
      cork.position.set(bx, bottleBaseY + shape.corkY, bz);
      cork.rotation.y = yawJitter;
      animGroup.add(cork);
      corkGeo.dispose();

      if (t === 0 && b < 3) {
        slotPositions.push([bx, bottleBaseY + 0.01 * S, bz]);
      }
    }
  }

  shelfGeo.dispose();
  railGeo.dispose();
  for (const s of bottleShapes) {
    s.glass.dispose();
    s.liquid.dispose();
  }

  if (L.hasLanternAndCaddy) {
    const hookX = L.rackW * 0.5 - 0.012 * S;
    const hookY = L.topY - 0.14 * S;
    const armGeo = makeTaperedTube([
      [hookX - 0.018 * S, hookY - 0.04 * S, 0.02 * S],
      [hookX + 0.065 * S, hookY + 0.02 * S, 0.02 * S],
      [hookX + 0.125 * S, hookY + 0.005 * S, 0.02 * S],
      [hookX + 0.125 * S, hookY - 0.032 * S, 0.02 * S]
    ], [0.014 * S, 0.012 * S, 0.010 * S, 0.009 * S], 12, 8);
    const lanternArm = markNamedPart(makeMesh('rack_lantern_arm', armGeo, matIron));
    animGroup.add(lanternArm);
    armGeo.dispose();

    const lanternX = hookX + 0.125 * S;
    const lanternTopY = hookY - 0.032 * S;
    const lanternH = 0.135 * S;
    const lanternMidY = lanternTopY - lanternH * 0.5 - 0.018 * S;

    makeStrutBetween('rack_lantern_chain', [lanternX, lanternTopY + 0.008 * S, 0.02 * S], [lanternX, lanternTopY - 0.026 * S, 0.02 * S], 0.006 * S, matBrass, { parent: animGroup });

    const capGeo = makeLatheProfile([
      [0, 0], [0.056 * S, 0], [0.044 * S, 0.024 * S], [0.018 * S, 0.040 * S], [0, 0.044 * S]
    ], lodSeg(10, 8));
    const lanternCap = markNamedPart(makeMesh('rack_lantern_cap', capGeo, matBrass));
    lanternCap.position.set(lanternX, lanternTopY - 0.044 * S, 0.02 * S);
    animGroup.add(lanternCap);
    capGeo.dispose();

    const lanternBaseGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.052 * S, 0.018 * S], [0.052 * S, 0.032 * S], [0, 0.032 * S]
    ], lodSeg(10, 8));
    const lanternBase = makeMesh('rack_lantern_base', lanternBaseGeo, matBrass);
    lanternBase.position.set(lanternX, lanternMidY - lanternH * 0.5 - 0.016 * S, 0.02 * S);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    const lanternCore = markNamedPart(makeMesh('rack_lantern_core', coreGeo, matLanternCore, false));
    lanternCore.position.set(lanternX, lanternMidY, 0.02 * S);
    animGroup.add(lanternCore);
    coreGeo.dispose();

    const cageGlassGeo = new THREE.CylinderGeometry(0.044 * S, 0.040 * S, lanternH * 0.78, lodSeg(10, 8));
    const lanternGlass = makeMesh('rack_lantern_glass', cageGlassGeo, matGlass, false);
    lanternGlass.position.set(lanternX, lanternMidY, 0.02 * S);
    animGroup.add(lanternGlass);
    cageGlassGeo.dispose();

    const caddyX = -L.rackW * 0.5 - 0.052 * S;
    const caddyY = L.sideBotY + 0.14 * S;
    const caddyGeo = makeRoundedBox(0.092 * S, 0.14 * S, 0.15 * S, 0.014 * S, 2, smoothVal, 0.92);
    const caddyMesh = markNamedPart(makeMesh('rack_herb_caddy', caddyGeo, matDarkWood));
    caddyMesh.position.set(caddyX, caddyY, 0.0);
    animGroup.add(caddyMesh);
    caddyGeo.dispose();

    makeStrutBetween('rack_caddy_strap_1', [-L.rackW * 0.5 + 0.015 * S, caddyY + 0.04 * S, 0.052 * S], [caddyX, caddyY + 0.04 * S, 0.052 * S], 0.010 * S, matBrass, { parent: animGroup });
    makeStrutBetween('rack_caddy_strap_2', [-L.rackW * 0.5 + 0.015 * S, caddyY + 0.04 * S, -0.052 * S], [caddyX, caddyY + 0.04 * S, -0.052 * S], 0.010 * S, matBrass, { parent: animGroup });

    const scrollGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.17 * S, lodSeg(10, 6));
    for (const [si, sz, tilt] of [[1, -0.028 * S, 0.14], [2, 0.026 * S, -0.10]]) {
      const scroll = makeMesh(`rack_alchemy_scroll_${si}`, scrollGeo, matCork);
      scroll.position.set(caddyX, caddyY + 0.068 * S, sz);
      scroll.rotation.set(tilt, 0, 0.08 * (si === 1 ? 1 : -1));
      animGroup.add(scroll);
    }
    scrollGeo.dispose();

    const pouchGeo = makeLatheProfile([
      [0, 0], [0.032 * S, 0.008 * S], [0.038 * S, 0.042 * S],
      [0.016 * S, 0.072 * S], [0.024 * S, 0.092 * S], [0, 0.096 * S]
    ], lodSeg(10, 8));
    const herbPouch = makeMesh('rack_herb_pouch', pouchGeo, matCloth);
    herbPouch.position.set(caddyX - 0.008 * S, caddyY + 0.056 * S, 0.046 * S);
    herbPouch.rotation.z = 0.18;
    animGroup.add(herbPouch);
    pouchGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.topY + 0.012 * S, -0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  for (let i = 0; i < 3; i++) {
    const pos = slotPositions[i] || [(i - 1) * 0.22 * S, L.sideBotY + 0.08 * S, 0.01 * S];
    addSocket(`slot_${i + 1}`, animGroup, pos, [0, 0, 0], {
      accepts: ['pickup', 'prop_small']
    });
  }

  addAutoCollider(animGroup, {
    name: 'col_potion_rack',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}