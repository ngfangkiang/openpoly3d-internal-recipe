// Asset: horned_banner | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center
// Stylized war standard with carved stone plinth, iron-bound mast, twin sweeping horns, skinned heraldic tapestry, and rune lanterns.

export const meta = {
  id: 'horned_banner',
  name: 'Horned War Banner',
  pack: 'dungeon_pack',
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
  sceneTags: ['dungeon', 'banner', 'horned', 'standard', 'war', 'fantasy', 'nordic', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front ground anchor ahead of the plinth for torches, offerings, or floor runes',
    top_stack: 'Apex of the spearhead finial for status VFX or floating emblems',
    slot_1: 'Left plinth corner ledge for small props or candles',
    slot_2: 'Right plinth corner ledge for small props or candles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_warlord',
      options: ['crimson_warlord', 'frost_nordic', 'obsidian_dread']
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
      step: 0.10
    },
    hasSideLanterns: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasShieldCrest: {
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
      label: 'Crimson Warlord Standard',
      values: { colorway: 'crimson_warlord', accentColor: '', bannerHeight: 2.85, hasSideLanterns: true, hasShieldCrest: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Outpost Pennant',
      values: { colorway: 'frost_nordic', accentColor: '', bannerHeight: 2.25, hasSideLanterns: false, hasShieldCrest: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Chieftain War Banner',
      values: { colorway: 'crimson_warlord', accentColor: '#FF9E2C', bannerHeight: 3.55, hasSideLanterns: true, hasShieldCrest: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Obsidian Night Beacon',
      values: { colorway: 'obsidian_dread', accentColor: '#00E5FF', bannerHeight: 2.95, hasSideLanterns: true, hasShieldCrest: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Frost Clan Shield Standard',
      values: { colorway: 'frost_nordic', accentColor: '#FF3B6B', bannerHeight: 3.10, hasSideLanterns: false, hasShieldCrest: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_brazier_stand',
    'ironbound_war_drum',
    'carved_rune_totem',
    'viking_weapon_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeBonePivot, registerJoint,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
    wrapRibbonOnSurface, makeCanvasDecal, drawCivilizationMotif,
    bindAutoSkinByAxis, registerStyleUpdater, markNamedPart,
    addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_warlord', 'frost_nordic', 'obsidian_dread'], 'crimson_warlord');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bannerHeight = clamp(options.bannerHeight, 2.20, 3.60, 2.85);
  const hasSideLanterns = options.hasSideLanterns !== undefined ? Boolean(options.hasSideLanterns) : true;
  const hasShieldCrest = options.hasShieldCrest !== undefined ? Boolean(options.hasShieldCrest) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bannerHeight, hasSideLanterns, hasShieldCrest, nightMode, scale: scaleVal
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
    crimson_warlord: {
      cloth: '#B8323F',
      clothTrim: '#D4A24C',
      wood: '#7A4E2B',
      stone: '#6F7782',
      iron: '#383F48',
      brass: '#D4A24C',
      horn: '#E6D6B8',
      leather: '#5A3A22',
      emissive: '#FF9E2C'
    },
    frost_nordic: {
      cloth: '#2C5FA8',
      clothTrim: '#D6E2EE',
      wood: '#6B543E',
      stone: '#7D8996',
      iron: '#444F5C',
      brass: '#B8C4D0',
      horn: '#EDE6D6',
      leather: '#4B3A2C',
      emissive: '#00E5FF'
    },
    obsidian_dread: {
      cloth: '#4D2B5C',
      clothTrim: '#C9963B',
      wood: '#4A3628',
      stone: '#4E545E',
      iron: '#2C313A',
      brass: '#C9963B',
      horn: '#D4C3A3',
      leather: '#3B281E',
      emissive: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_warlord;
  const glowHex = resolveHex(accentColor, pal.emissive);

  const S = scaleVal;
  const totalH = bannerHeight * S;
  const rBase = 0.34 * S;
  const plinthH = 0.14 * S;
  const plinthCapH = 0.055 * S;
  const poleBaseY = plinthH + plinthCapH - 0.02 * S;
  const crossbarY = totalH * 0.78;
  const finialBaseY = crossbarY + 0.055 * S;
  const finialTopY = totalH;
  const rPoleBot = 0.052 * S;
  const rPoleTop = 0.036 * S;
  const crossbarHalfW = 0.54 * S;
  const rCrossbar = 0.030 * S;
  const clothW = crossbarHalfW * 1.68;
  const clothH = (crossbarY - poleBaseY) * 0.66;
  const clothZ = rPoleTop + 0.032 * S;
  const coreZ = rPoleTop + (hasShieldCrest ? 0.072 : 0.040) * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, totalH, rBase, plinthH, plinthCapH, poleBaseY, crossbarY,
    finialBaseY, finialTopY, rPoleBot, rPoleTop, crossbarHalfW,
    rCrossbar, clothW, clothH, clothZ, coreZ, smoothness
  });

  const matStone = makeMat('mat_banner_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matWood = makeMat('mat_banner_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
  });
  const matLeather = makeMat('mat_banner_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather'
  });
  const matHorn = makeMat('mat_banner_horn', 'organic_skin', {
    color: pal.horn, roughness: 0.56, metalness: 0.03, microKind: 'horn_bone', aoMode: 'warm'
  });
  const matIron = makeMat('mat_banner_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_banner_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matClothTrim = makeMat('mat_banner_cloth_trim', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matCore = makeMat('mat_banner_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.18,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matTapestry = makeCanvasDecal('mat_banner_tapestry', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.save();
    ctx2d.beginPath();
    ctx2d.moveTo(12, 0);
    ctx2d.lineTo(w - 12, 0);
    ctx2d.lineTo(w - 16, h * 0.96);
    ctx2d.lineTo(w * 0.5, h * 0.78);
    ctx2d.lineTo(16, h * 0.96);
    ctx2d.closePath();
    ctx2d.clip();

    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.cloth,
      primaryColor: pal.clothTrim,
      accentColor: pal.iron
    });

    ctx2d.strokeStyle = pal.clothTrim;
    ctx2d.lineWidth = 18;
    ctx2d.beginPath();
    ctx2d.moveTo(28, 16);
    ctx2d.lineTo(w - 28, 16);
    ctx2d.lineTo(w - 30, h * 0.91);
    ctx2d.lineTo(w * 0.5, h * 0.74);
    ctx2d.lineTo(30, h * 0.91);
    ctx2d.closePath();
    ctx2d.stroke();

    const cx = w * 0.5;
    const cy = h * 0.40;
    ctx2d.fillStyle = pal.iron;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.22, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.lineWidth = 10;
    ctx2d.strokeStyle = pal.clothTrim;
    ctx2d.stroke();

    ctx2d.strokeStyle = pal.horn;
    ctx2d.lineWidth = 24;
    ctx2d.lineCap = 'round';
    for (const sgn of [-1, 1]) {
      ctx2d.beginPath();
      ctx2d.moveTo(cx + sgn * 36, cy + 12);
      ctx2d.quadraticCurveTo(cx + sgn * 118, cy - 8, cx + sgn * 84, cy - 96);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = pal.clothTrim;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 46);
    ctx2d.lineTo(cx + 38, cy + 10);
    ctx2d.lineTo(cx, cy + 56);
    ctx2d.lineTo(cx - 38, cy + 10);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.restore();
  }, {
    width: 512,
    height: 512,
    roughness: 0.84,
    metalness: 0.03,
    alphaTest: 0.45,
    transparent: false,
    doubleSide: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_warlord;
    const gHex = rHex(applied.accentColor, p.emissive);
    if (matByName.mat_banner_stone) matByName.mat_banner_stone.color.set(p.stone);
    if (matByName.mat_banner_wood) matByName.mat_banner_wood.color.set(p.wood);
    if (matByName.mat_banner_leather) matByName.mat_banner_leather.color.set(p.leather);
    if (matByName.mat_banner_horn) matByName.mat_banner_horn.color.set(p.horn);
    if (matByName.mat_banner_iron) matByName.mat_banner_iron.color.set(p.iron);
    if (matByName.mat_banner_brass) matByName.mat_banner_brass.color.set(p.brass);
    if (matByName.mat_banner_cloth_trim) matByName.mat_banner_cloth_trim.color.set(p.cloth);
    if (matByName.mat_banner_core) {
      matByName.mat_banner_core.color.set(gHex);
      setDayEmissive(matByName.mat_banner_core, gHex, 0.24);
      setNightEmissive(matByName.mat_banner_core, gHex, 1.55);
    }
  });

  // 1. Stepped Carved Stone Plinth & Iron Buttresses
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rBase, 0],
    [L.rBase * 0.96, L.plinthH * 0.35],
    [L.rBase * 0.84, L.plinthH],
    [0, L.plinthH]
  ], 8)));
  const plinthMesh = markNamedPart(makeMesh('banner_stone_plinth', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthCapGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.plinthH - 0.008 * S],
    [L.rBase * 0.70, L.plinthH - 0.008 * S],
    [L.rBase * 0.62, L.plinthH + L.plinthCapH],
    [0, L.plinthH + L.plinthCapH]
  ], 8)));
  const plinthCap = makeMesh('banner_plinth_cap', plinthCapGeo, matStone);
  animGroup.add(plinthCap);
  plinthCapGeo.dispose();

  const baseCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.poleBaseY],
    [L.rPoleBot * 2.15, L.poleBaseY],
    [L.rPoleBot * 1.95, L.poleBaseY + 0.09 * S],
    [L.rPoleBot * 1.45, L.poleBaseY + 0.16 * S],
    [0, L.poleBaseY + 0.16 * S]
  ], 10));
  const baseCollar = markNamedPart(makeMesh('banner_base_collar', baseCollarGeo, matIron));
  animGroup.add(baseCollar);
  baseCollarGeo.dispose();

  const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0],
    [0.145 * S, 0],
    [0.125 * S, 0.055 * S],
    [0.032 * S, 0.165 * S],
    [0, 0.165 * S]
  ], 0.034 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 1 }));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const clawPivot = new THREE.Group();
    clawPivot.name = `banner_buttress_grp_${i + 1}`;
    clawPivot.position.set(0, L.poleBaseY + 0.006 * S, 0);
    clawPivot.rotation.y = ang;
    const claw = makeMesh(`banner_buttress_${i + 1}`, clawGeo, matIron);
    claw.position.set(L.rPoleBot * 1.15, 0, 0);
    clawPivot.add(claw);

    const rivet = makeMesh(`banner_base_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(L.rPoleBot * 1.15 + 0.105 * S, 0.048 * S, 0);
    clawPivot.add(rivet);
    animGroup.add(clawPivot);
  }
  clawGeo.dispose();

  // 2. Main Timber Standard Pole, Iron Bands & Leather Wrap
  const poleGeo = makeLatheProfile([
    [0, L.poleBaseY],
    [L.rPoleBot, L.poleBaseY],
    [L.rPoleBot * 0.88, L.totalH * 0.42],
    [L.rPoleTop, L.finialBaseY],
    [0, L.finialBaseY]
  ], 12);
  const poleMesh = markNamedPart(makeMesh('banner_main_pole', poleGeo, matWood));
  animGroup.add(poleMesh);
  poleGeo.dispose();

  for (const [idx, frac] of [[1, 0.28], [2, 0.56], [3, 0.72]]) {
    const bandY = L.poleBaseY + (L.crossbarY - L.poleBaseY) * frac;
    const rAtY = L.rPoleBot + (L.rPoleTop - L.rPoleBot) * frac;
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, bandY - 0.022 * S],
      [rAtY + 0.011 * S, bandY - 0.020 * S],
      [rAtY + 0.014 * S, bandY],
      [rAtY + 0.011 * S, bandY + 0.020 * S],
      [0, bandY + 0.022 * S]
    ], 12));
    animGroup.add(makeMesh(`banner_pole_band_${idx}`, bandGeo, idx === 2 ? matBrass : matIron));
    bandGeo.dispose();
  }

  const gripY0 = L.poleBaseY + (L.crossbarY - L.poleBaseY) * 0.34;
  const gripY1 = L.poleBaseY + (L.crossbarY - L.poleBaseY) * 0.50;
  const gripWrapGeo = wrapRibbonOnSurface(
    (y) => {
      const t = (y - L.poleBaseY) / Math.max(0.01, L.finialBaseY - L.poleBaseY);
      return L.rPoleBot + (L.rPoleTop - L.rPoleBot) * t;
    },
    gripY0, gripY1,
    { turns: 6, samples: 48, thickness: 0.008 * S, width: 0.026 * S, embed: 0.003 * S, profile: 'strap' }
  );
  animGroup.add(makeMesh('banner_pole_leather_wrap', gripWrapGeo, matLeather));
  gripWrapGeo.dispose();

  // 3. T-Junction Bracket, Diagonal Struts, Crossbar & Spearhead Finial
  const tBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.16 * S, 0.14 * S, L.rPoleTop * 2.6, 0.016 * S, 2, L.smoothness
  ));
  const tBracket = markNamedPart(makeMesh('banner_t_bracket', tBracketGeo, matIron));
  tBracket.position.set(0, L.crossbarY, 0);
  animGroup.add(tBracket);
  tBracketGeo.dispose();

  for (const [side, sgn] of [['l', 1], ['r', -1]]) {
    makeStrutBetween(
      `banner_crossbar_brace_${side}`,
      [sgn * L.rPoleTop * 0.7, L.crossbarY - 0.24 * S, 0],
      [sgn * L.crossbarHalfW * 0.50, L.crossbarY - 0.01 * S, 0],
      [0.014 * S, 0.012 * S],
      matIron,
      { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
    );
  }

  const crossbarGeo = makeLatheProfile([
    [0, -L.crossbarHalfW],
    [L.rCrossbar * 0.90, -L.crossbarHalfW],
    [L.rCrossbar, -L.crossbarHalfW * 0.35],
    [L.rCrossbar, L.crossbarHalfW * 0.35],
    [L.rCrossbar * 0.90, L.crossbarHalfW],
    [0, L.crossbarHalfW]
  ], 12);
  const crossbarMesh = markNamedPart(makeMesh('banner_crossbar', crossbarGeo, matWood));
  crossbarMesh.rotation.z = -Math.PI / 2;
  crossbarMesh.position.set(0, L.crossbarY, 0);
  animGroup.add(crossbarMesh);
  crossbarGeo.dispose();

  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.045 * S],
    [L.rCrossbar * 1.48, -0.042 * S],
    [L.rCrossbar * 1.62, 0],
    [L.rCrossbar * 1.54, 0.052 * S],
    [0, 0.055 * S]
  ], 12));

  // 4. Twin Sweeping War Horns & Brass Collars
  for (const [side, sgn] of [['l', 1], ['r', -1]]) {
    const ferrule = makeMesh(`banner_crossbar_ferrule_${side}`, ferruleGeo, matIron);
    ferrule.rotation.z = sgn > 0 ? -Math.PI / 2 : Math.PI / 2;
    ferrule.position.set(sgn * L.crossbarHalfW, L.crossbarY, 0);
    animGroup.add(ferrule);

    const hornPts = [
      [sgn * (L.crossbarHalfW - 0.015 * S), L.crossbarY, 0],
      [sgn * (L.crossbarHalfW + 0.14 * S), L.crossbarY + 0.02 * S, 0.045 * S],
      [sgn * (L.crossbarHalfW + 0.27 * S), L.crossbarY + 0.14 * S, 0.085 * S],
      [sgn * (L.crossbarHalfW + 0.31 * S), L.crossbarY + 0.32 * S, 0.075 * S],
      [sgn * (L.crossbarHalfW + 0.24 * S), L.crossbarY + 0.48 * S, 0.035 * S],
      [sgn * (L.crossbarHalfW + 0.15 * S), L.crossbarY + 0.56 * S, 0.010 * S]
    ];
    const hornRadii = [0.058 * S, 0.052 * S, 0.042 * S, 0.029 * S, 0.016 * S, 0.005 * S];
    const hornGeo = makeTaperedTube(hornPts, hornRadii, 18, 12, { capEnds: true });
    const hornMesh = markNamedPart(makeMesh(`banner_horn_${side}`, hornGeo, matHorn));
    animGroup.add(hornMesh);
    hornGeo.dispose();

    const hornRing1 = makeMesh(`banner_horn_ring_a_${side}`, new THREE.TorusGeometry(0.055 * S, 0.011 * S, 8, 14), matBrass);
    hornRing1.position.set(sgn * (L.crossbarHalfW + 0.055 * S), L.crossbarY + 0.006 * S, 0.016 * S);
    hornRing1.rotation.set(0, Math.PI / 2 - sgn * 0.22, 0);
    animGroup.add(hornRing1);

    const hornRing2 = makeMesh(`banner_horn_ring_b_${side}`, new THREE.TorusGeometry(0.044 * S, 0.009 * S, 8, 14), matBrass);
    hornRing2.position.set(sgn * (L.crossbarHalfW + 0.21 * S), L.crossbarY + 0.075 * S, 0.068 * S);
    hornRing2.rotation.set(-0.35, Math.PI / 2 - sgn * 0.45, sgn * 0.48);
    animGroup.add(hornRing2);
  }
  ferruleGeo.dispose();

  // Spearhead Finial
  const finialCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.finialBaseY - 0.015 * S],
    [L.rPoleTop * 1.65, L.finialBaseY],
    [L.rPoleTop * 1.35, L.finialBaseY + 0.065 * S],
    [0, L.finialBaseY + 0.070 * S]
  ], 10));
  animGroup.add(makeMesh('banner_finial_collar', finialCollarGeo, matBrass));
  finialCollarGeo.dispose();

  const spearH = Math.max(0.24 * S, L.finialTopY - L.finialBaseY - 0.05 * S);
  const spearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0],
    [0.075 * S, spearH * 0.26],
    [0.052 * S, spearH * 0.56],
    [0, spearH],
    [-0.052 * S, spearH * 0.56],
    [-0.075 * S, spearH * 0.26]
  ], 0.022 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }));
  const spearMesh = markNamedPart(makeMesh('banner_spear_finial', spearGeo, matIron));
  spearMesh.position.set(0, L.finialBaseY + 0.05 * S, 0);
  animGroup.add(spearMesh);
  spearGeo.dispose();

  // 5. Heraldic Shield Boss Crest (Optional) & Core Pivot Rune Gem
  if (hasShieldCrest) {
    const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.12 * S, 0.13 * S],
      [0.12 * S, 0.13 * S],
      [0.105 * S, -0.04 * S],
      [0, -0.155 * S],
      [-0.105 * S, -0.04 * S]
    ], 0.032 * S, 0.009 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }));
    const shieldBoss = markNamedPart(makeMesh('banner_shield_crest', shieldGeo, matIron));
    shieldBoss.position.set(0, L.crossbarY, L.rPoleTop + 0.030 * S);
    animGroup.add(shieldBoss);
    shieldGeo.dispose();

    const bossRimGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(0.068 * S, 0.013 * S, 8, 16));
    const bossRim = makeMesh('banner_shield_rim', bossRimGeo, matBrass);
    bossRim.position.set(0, L.crossbarY, L.rPoleTop + 0.050 * S);
    animGroup.add(bossRim);
    bossRimGeo.dispose();
  }

  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.13 * S, 0.028 * S, 0.009 * S, 1, 2.8));
  const backPlate = makeMesh('banner_back_plate', backPlateGeo, matBrass);
  backPlate.position.set(0, L.crossbarY, -(L.rPoleTop + 0.028 * S));
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.crossbarY, L.coreZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.005, bobHz: 0.8 }
  }));
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry((hasShieldCrest ? 0.040 : 0.026) * S, 0)));
  const coreGem = markNamedPart(makeMesh('banner_rune_core', coreGeo, matCore, false));
  corePivot.add(coreGem);
  coreGeo.dispose();

  // 6. Skinned Fluttering Tapestry Cloth & Hanging Rings
  const ringGeo = new THREE.TorusGeometry(L.rCrossbar * 1.48, 0.009 * S, 8, 14);
  for (const [rIdx, xFrac] of [[1, -0.76], [2, -0.32], [3, 0.32], [4, 0.76]]) {
    const ring = makeMesh(`banner_hang_ring_${rIdx}`, ringGeo, matBrass);
    ring.rotation.y = Math.PI / 2;
    ring.position.set(xFrac * L.crossbarHalfW, L.crossbarY - 0.006 * S, 0);
    animGroup.add(ring);
  }
  ringGeo.dispose();

  const hemSleeveGeo = makeRoundedBox(L.clothW * 1.02, 0.044 * S, 0.036 * S, 0.012 * S, 2, 2.4);
  const hemSleeve = makeMesh('banner_top_hem_sleeve', hemSleeveGeo, matClothTrim);
  hemSleeve.position.set(0, L.crossbarY - L.rCrossbar * 1.42, L.clothZ * 0.55);
  animGroup.add(hemSleeve);
  hemSleeveGeo.dispose();

  const flagPivot = markNamedPart(makeBonePivot('flag_pivot', animGroup, [0, L.crossbarY - L.rCrossbar * 1.55, L.clothZ], {
    role: 'cloth_root',
    kind: 'skinned_bone',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-20, 26], z: [-12, 12] },
    idleMotion: { swayAmpDeg: 6, swayHz: 0.65 }
  }));

  const clothGeo = makeSubdividedSheet(L.clothW, L.clothH, 0.008 * S, {
    segX: 12,
    segY: 16,
    topWidthRatio: 1.0,
    bottomWidthRatio: 0.94,
    curveZ: 0.048 * S,
    slopeZ: 0.036 * S,
    pleatAmp: 0.016 * S,
    pleatCount: 3,
    centered: false
  });
  const flagRig = bindAutoSkinByAxis('banner_tapestry_cloth', clothGeo, matTapestry, {
    boneCount: 4,
    bonePrefix: 'flag',
    axis: 'y',
    invert: true,
    pinRoot: true,
    parent: flagPivot
  });
  flagRig.mesh.receiveShadow = false;
  markNamedPart(flagRig.mesh);
  clothGeo.dispose();

  for (let b = 0; b < flagRig.bones.length; b++) {
    registerJoint(flagRig.bones[b], {
      role: 'cloth_chain',
      kind: 'skinned_bone',
      order: 'XYZ',
      axes: ['x', 'y', 'z'],
      limitsDeg: { x: [-18, 28], y: [-12, 12], z: [-14, 14] }
    });
  }

  // Asymmetric War-Trophy Bone Charm hanging on +X crossbar
  const charmCordGeo = makeTaperedTube([
    [L.crossbarHalfW * 0.86, L.crossbarY - 0.015 * S, 0.01 * S],
    [L.crossbarHalfW * 0.89, L.crossbarY - 0.16 * S, 0.025 * S],
    [L.crossbarHalfW * 0.87, L.crossbarY - 0.30 * S, 0.018 * S]
  ], 0.008 * S, 8, 6, { capEnds: true });
  animGroup.add(makeMesh('banner_trophy_cord', charmCordGeo, matLeather));
  charmCordGeo.dispose();

  const charmBoneGeo = makeLatheProfile([
    [0, -0.065 * S],
    [0.022 * S, -0.055 * S],
    [0.015 * S, 0],
    [0.026 * S, 0.052 * S],
    [0, 0.065 * S]
  ], 10);
  const charmBone = makeMesh('banner_trophy_charm', charmBoneGeo, matHorn);
  charmBone.position.set(L.crossbarHalfW * 0.87, L.crossbarY - 0.34 * S, 0.018 * S);
  charmBone.rotation.z = (rand() - 0.5) * 0.14;
  animGroup.add(charmBone);
  charmBoneGeo.dispose();

  // 7. Optional Twin Hanging Rune Lanterns
  if (hasSideLanterns) {
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.072 * S, 0],
      [0.048 * S, 0.055 * S],
      [0.018 * S, 0.090 * S],
      [0, 0.095 * S]
    ], 8));
    const botGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.050 * S],
      [0.022 * S, -0.032 * S],
      [0.062 * S, 0],
      [0, 0]
    ], 8));
    const flameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
      const lx = sgn * (L.crossbarHalfW - 0.04 * S);
      const topY = L.crossbarY - 0.19 * S;
      const botY = topY - 0.13 * S;

      makeStrutBetween(
        `banner_lantern_chain_${side}`,
        [lx, L.crossbarY - 0.01 * S, 0],
        [lx, topY + 0.08 * S, 0],
        0.008 * S,
        matIron,
        { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
      );

      const lCap = markNamedPart(makeMesh(`banner_lantern_cap_${side}`, capGeo, matIron));
      lCap.position.set(lx, topY, 0);
      animGroup.add(lCap);

      const lBot = makeMesh(`banner_lantern_bot_${side}`, botGeo, matIron);
      lBot.position.set(lx, botY, 0);
      animGroup.add(lBot);

      const lCore = makeMesh(`banner_lantern_core_${side}`, flameGeo, matCore, false);
      lCore.position.set(lx, (topY + botY) * 0.5, 0);
      animGroup.add(lCore);

      for (let c = 0; c < 4; c++) {
        const ca = (c * Math.PI) / 2 + Math.PI / 4;
        const bx = lx + Math.cos(ca) * 0.052 * S;
        const bz = Math.sin(ca) * 0.052 * S;
        makeStrutBetween(
          `banner_lantern_bar_${side}_${c + 1}`,
          [bx, botY, bz],
          [bx, topY, bz],
          0.006 * S,
          matBrass,
          { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
        );
      }
    }
    capGeo.dispose();
    botGeo.dispose();
    flameGeo.dispose();
  }

  rivetGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, 0, L.rBase + 0.12 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.finialTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [L.rBase * 0.65, L.plinthH, L.rBase * 0.50], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [-L.rBase * 0.65, L.plinthH, L.rBase * 0.50], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addCollider({
    name: 'col_banner_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.plinthH + L.plinthCapH) * 0.5, 0],
    halfExtents: [L.rBase, (L.plinthH + L.plinthCapH) * 0.5, L.rBase],
    layer: 'prop'
  });
  addCollider({
    name: 'col_banner_mast',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.totalH * 0.5, 0],
    radius: 0.11 * S,
    height: L.totalH * 0.88,
    axis: 'y',
    layer: 'prop'
  });
  addCollider({
    name: 'col_banner_crossbar',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.crossbarY + 0.16 * S, 0.02 * S],
    halfExtents: [L.crossbarHalfW + 0.30 * S, 0.28 * S, 0.14 * S],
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