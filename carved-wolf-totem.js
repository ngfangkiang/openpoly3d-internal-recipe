// Asset: carved_wolf_totem | Pack: viking_nordic | OpenPoly3D V1.0 Recipe
// Sculpted Nordic cedar wolf totem on stepped stone cairn with rune plaques, iron bands, bone charms & optional spirit brazier.
export const meta = {
  id: 'carved_wolf_totem',
  name: 'Carved Wolf Totem',
  pack: 'viking_nordic',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['landmark_shrine', 'night_emissive_runes', 'equippable_sockets', 'customizable_colorway'],
  sceneTags: ['viking', 'nordic', 'wolf', 'totem', 'shrine', 'carved_wood', 'rune', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front cairn offering ledge for relics, candles, or small props',
    roof_mount: 'Top of carved wolf crown for spirit auras, birds, or status VFX',
    vfx_emitter: 'Carved wolf jaw mouth anchor for spirit mist or frost breath VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_cedar',
      options: ['weathered_cedar', 'frost_birch', 'charred_oak']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    totemHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.45,
      min: 1.95,
      max: 3.05,
      step: 0.15
    },
    hasSpiritOfferings: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Weathered Cedar Wolf Totem',
      values: { colorway: 'weathered_cedar', accentColor: '', totemHeight: 2.45, hasSpiritOfferings: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Birch Trail Marker',
      values: { colorway: 'frost_birch', accentColor: '', totemHeight: 1.95, hasSpiritOfferings: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Charred Clan Totem',
      values: { colorway: 'charred_oak', accentColor: '', totemHeight: 3.05, hasSpiritOfferings: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Frost Spirit Night Shrine',
      values: { colorway: 'charred_oak', accentColor: '#00E5FF', totemHeight: 2.60, hasSpiritOfferings: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Bare Frost Pillar',
      values: { colorway: 'frost_birch', accentColor: '#FF9E2C', totemHeight: 2.75, hasSpiritOfferings: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'nordic_runestone_altar',
    'viking_timber_longhouse',
    'carved_raven_banner_post',
    'nordic_iron_fire_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCreatureHeadLoft, makeFeatherGeo, makeStrutBetween, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_cedar', 'frost_birch', 'charred_oak'], 'weathered_cedar');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const totemHeight = clamp(options.totemHeight, 1.95, 3.05, 2.45);
  const hasSpiritOfferings = options.hasSpiritOfferings !== undefined ? Boolean(options.hasSpiritOfferings) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, totemHeight, hasSpiritOfferings, nightMode, scale: S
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
    weathered_cedar: {
      wood: '#8C5B34', woodDark: '#5A381E', stone: '#767E8A', moss: '#4E8744',
      leather: '#6B3D22', bone: '#EAE0C8', iron: '#3A414A', brass: '#D4A24C',
      feather: '#C93B4B', glow: '#FF9E2C'
    },
    frost_birch: {
      wood: '#BFA98E', woodDark: '#7C6955', stone: '#8692A0', moss: '#527F6B',
      leather: '#4E5D6C', bone: '#F2EFE6', iron: '#434C58', brass: '#C8A862',
      feather: '#2F6FD6', glow: '#00E5FF'
    },
    charred_oak: {
      wood: '#4B3A30', woodDark: '#2E231D', stone: '#5F6672', moss: '#3B6E47',
      leather: '#5E2A22', bone: '#DED3BC', iron: '#2F353E', brass: '#D99E3A',
      feather: '#B83440', glow: '#FF7B29'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_cedar;
  const glowHex = resolveHex(accentColor, pal.glow);

  const plinthH = 0.24 * S;
  const collarH = 0.14 * S;
  const plinthTopY = plinthH + collarH;
  const rPlinth = 0.76 * S;
  const rCollar = 0.44 * S;
  const totalH = totemHeight * S;
  const shaftBotY = plinthTopY - 0.04 * S;
  const headH = 0.50 * S;
  const shaftH = Math.max(1.10 * S, totalH - plinthTopY - headH * 0.72);
  const shaftTopY = shaftBotY + shaftH;
  const rShaftBase = 0.28 * S;
  const rShaftMid = 0.245 * S;
  const rShaftTop = 0.22 * S;
  const headY = shaftTopY + 0.08 * S;
  const headLen = 0.64 * S;
  const snoutFrontZ = headLen * 0.74;
  const crownTopY = headY + headH * 0.88;

  const L = strictLayout({
    S, plinthH, collarH, plinthTopY, rPlinth, rCollar, totalH,
    shaftBotY, shaftH, shaftTopY, rShaftBase, rShaftMid, rShaftTop,
    headY, headH, headLen, snoutFrontZ, crownTopY, hasSpiritOfferings
  });

  const matWood = makeMat('mat_totem_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_totem_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02
  });
  const matStone = makeMat('mat_totem_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matMoss = makeMat('mat_totem_moss', 'primary_surface', {
    color: pal.moss, roughness: 0.86, metalness: 0.02
  });
  const matLeather = makeMat('mat_totem_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.66, metalness: 0.04, microKind: 'leather'
  });
  const matBone = makeMat('mat_totem_bone', 'organic_skin', {
    color: pal.bone, roughness: 0.50, metalness: 0.04, microKind: 'horn_bone'
  });
  const matFeather = makeMat('mat_totem_feather', 'cloth_accent', {
    color: pal.feather, roughness: 0.62, metalness: 0.04, microKind: 'cloth_fold'
  });
  const matIron = makeMat('mat_totem_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_totem_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlow = makeMat('mat_totem_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_cedar;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_totem_wood) matByName.mat_totem_wood.color.set(p.wood);
    if (matByName.mat_totem_wood_dark) matByName.mat_totem_wood_dark.color.set(p.woodDark);
    if (matByName.mat_totem_stone) matByName.mat_totem_stone.color.set(p.stone);
    if (matByName.mat_totem_moss) matByName.mat_totem_moss.color.set(p.moss);
    if (matByName.mat_totem_leather) matByName.mat_totem_leather.color.set(p.leather);
    if (matByName.mat_totem_bone) matByName.mat_totem_bone.color.set(p.bone);
    if (matByName.mat_totem_feather) matByName.mat_totem_feather.color.set(p.feather);
    if (matByName.mat_totem_iron) matByName.mat_totem_iron.color.set(p.iron);
    if (matByName.mat_totem_brass) matByName.mat_totem_brass.color.set(p.brass);
    if (matByName.mat_totem_glow) {
      matByName.mat_totem_glow.color.set(g);
      setDayEmissive(matByName.mat_totem_glow, g, 0.24);
      setNightEmissive(matByName.mat_totem_glow, g, 1.55);
    }
  });

  // 1. Stepped Stone Cairn Plinth & Ground Boulders
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinth * 1.03, 0],
    [L.rPlinth, L.plinthH * 0.42],
    [L.rPlinth * 0.92, L.plinthH],
    [0, L.plinthH]
  ], 10)));
  const plinthMesh = markNamedPart(makeMesh('totem_stone_plinth', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.plinthH - 0.01 * S],
    [L.rCollar * 1.04, L.plinthH - 0.01 * S],
    [L.rCollar * 0.98, L.plinthTopY - 0.02 * S],
    [L.rCollar * 0.88, L.plinthTopY],
    [0, L.plinthTopY]
  ], 8)));
  const collarMesh = markNamedPart(makeMesh('totem_cairn_collar', collarGeo, matStone));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const boulderDefs = [
    [1, -0.44, 0.24, 0.16, 1.25, 0.78, 1.05],
    [2, 0.46, -0.18, 0.15, 1.15, 0.82, 1.15],
    [3, -0.26, -0.44, 0.17, 1.20, 0.85, 0.96],
    [4, 0.28, -0.42, 0.14, 1.10, 0.74, 1.12],
    [5, -0.48, -0.12, 0.13, 1.05, 0.72, 1.18]
  ];
  for (const [bi, bx, bz, rB, sx, sy, sz] of boulderDefs) {
    const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rB * S, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.2, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 20 + bi
    })));
    const bMesh = makeMesh(`totem_cairn_rock_${bi}`, bGeo, matStone);
    bMesh.position.set(bx * S, L.plinthH + rB * sy * 0.42 * S, bz * S);
    bMesh.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
    animGroup.add(bMesh);
    bGeo.dispose();
  }

  for (const [mi, mx, mz, rM] of [[1, -0.36, 0.36, 0.12], [2, 0.38, -0.32, 0.11]]) {
    const mGeo = makeSmoothBlob(rM * S, { wSeg: 10, hSeg: 7, amp: 0.12, scaleX: 1.35, scaleY: 0.52, scaleZ: 1.15, seed: 50 + mi });
    const mMesh = makeMesh(`totem_moss_tuft_${mi}`, mGeo, matMoss);
    mMesh.position.set(mx * S, L.plinthH + 0.03 * S, mz * S);
    animGroup.add(mMesh);
    mGeo.dispose();
  }

  // 2. Carved Timber Totem Shaft & Iron/Leather Banding
  const evalShaftRadius = (yVal) => {
    const t = Math.max(0, Math.min(1, (yVal - L.shaftBotY) / L.shaftH));
    return L.rShaftBase * (1 - t) + L.rShaftTop * t;
  };
  const shaftProfile = [
    [0, L.shaftBotY],
    [L.rShaftBase * 1.14, L.shaftBotY],
    [L.rShaftBase * 1.06, L.shaftBotY + L.shaftH * 0.10],
    [L.rShaftBase * 0.96, L.shaftBotY + L.shaftH * 0.24],
    [L.rShaftMid * 0.90, L.shaftBotY + L.shaftH * 0.28],
    [L.rShaftMid * 1.04, L.shaftBotY + L.shaftH * 0.34],
    [L.rShaftMid * 1.01, L.shaftBotY + L.shaftH * 0.66],
    [L.rShaftTop * 0.92, L.shaftBotY + L.shaftH * 0.71],
    [L.rShaftTop * 1.08, L.shaftBotY + L.shaftH * 0.78],
    [L.rShaftTop * 1.02, L.shaftTopY - 0.04 * S],
    [L.rShaftTop * 0.88, L.shaftTopY + 0.04 * S],
    [0, L.shaftTopY + 0.04 * S]
  ];
  const shaftGeo = makeLatheProfile(shaftProfile, 14, null, 28);
  const shaftMesh = markNamedPart(makeMesh('totem_carved_shaft', shaftGeo, matWood));
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const bandYs = [L.shaftBotY + L.shaftH * 0.28, L.shaftBotY + L.shaftH * 0.71];
  const rivetGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
  for (let bi = 0; bi < bandYs.length; bi++) {
    const by = bandYs[bi];
    const rBand = evalShaftRadius(by) + 0.018 * S;
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.042 * S],
      [rBand, -0.042 * S],
      [rBand + 0.012 * S, -0.024 * S],
      [rBand + 0.012 * S, 0.024 * S],
      [rBand, 0.042 * S],
      [0, 0.042 * S]
    ], 14));
    const bandMesh = markNamedPart(makeMesh(`totem_iron_band_${bi + 1}`, bandGeo, matIron));
    bandMesh.position.set(0, by, 0);
    animGroup.add(bandMesh);
    bandGeo.dispose();

    for (let ri = 0; ri < 6; ri++) {
      const ang = (ri / 6) * Math.PI * 2 + Math.PI / 6;
      const riv = makeMesh(`totem_band_${bi + 1}_rivet_${ri + 1}`, rivetGeo, matBrass);
      riv.position.set(Math.sin(ang) * (rBand + 0.011 * S), by, Math.cos(ang) * (rBand + 0.011 * S));
      animGroup.add(riv);
    }
  }
  rivetGeo.dispose();

  const wrapGeo = wrapRibbonOnSurface(
    (yVal) => evalShaftRadius(yVal) + 0.008 * S,
    L.shaftBotY + L.shaftH * 0.08,
    L.shaftBotY + L.shaftH * 0.23,
    { turns: 2.5, samples: 40, thickness: 0.016 * S, width: 0.036 * S, embed: 0.004 * S, profile: 'strap' }
  );
  const wrapMesh = markNamedPart(makeMesh('totem_leather_wrap', wrapGeo, matLeather));
  animGroup.add(wrapMesh);
  wrapGeo.dispose();

  // 3. Mid-Tier Front Rune Plaque, Flanking Carved Paws & Back Spine Relief
  const midY = L.shaftBotY + L.shaftH * 0.50;
  const rMidSurf = evalShaftRadius(midY);
  const plaqueW = 0.34 * S;
  const plaqueH = L.shaftH * 0.30;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.075 * S, 0.016 * S, 2, 2.5, 0.94));
  const plaqueMesh = markNamedPart(makeMesh('totem_front_rune_plaque', plaqueGeo, matWoodDark));
  plaqueMesh.position.set(0, midY, rMidSurf + 0.018 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matRuneDecal = makeCanvasDecal('mat_totem_rune_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#382213';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.strokeStyle = '#F2C96B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 68);
    ctx2d.lineTo(w * 0.5, h - 68);
    ctx2d.moveTo(w * 0.24, h * 0.32);
    ctx2d.lineTo(w * 0.5, h * 0.18);
    ctx2d.lineTo(w * 0.76, h * 0.32);
    ctx2d.moveTo(w * 0.22, h * 0.54);
    ctx2d.lineTo(w * 0.5, h * 0.38);
    ctx2d.lineTo(w * 0.78, h * 0.54);
    ctx2d.moveTo(w * 0.28, h * 0.76);
    ctx2d.lineTo(w * 0.5, h * 0.60);
    ctx2d.lineTo(w * 0.72, h * 0.76);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.14, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { width: 256, height: 384, roughness: 0.42, metalness: 0.18 });
  mountSurfaceDecal('totem_front_rune_art', plaqueMesh, matRuneDecal, [plaqueW * 0.80, plaqueH * 0.82], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const heartGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const heartGem = markNamedPart(makeMesh('totem_heart_rune_gem', heartGemGeo, matGlow, false));
  heartGem.position.set(0, midY, rMidSurf + 0.062 * S);
  heartGem.scale.set(0.85, 1.25, 0.55);
  animGroup.add(heartGem);
  heartGemGeo.dispose();

  const pawPts = [
    [-0.08 * S, -0.14 * S], [0.09 * S, -0.12 * S], [0.11 * S, 0.04 * S],
    [0.06 * S, 0.15 * S], [-0.04 * S, 0.13 * S], [-0.10 * S, 0.02 * S]
  ];
  const pawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pawPts, 0.068 * S, 0.014 * S, {
    axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2
  }));
  for (const sgn of [-1, 1]) {
    const paw = makeMesh(`totem_carved_paw_${sgn > 0 ? 'l' : 'r'}`, pawGeo, matWood);
    paw.position.set(sgn * (rMidSurf + 0.015 * S), midY - 0.02 * S, 0.09 * S);
    paw.rotation.set(0, sgn * 0.72, sgn * -0.14);
    animGroup.add(paw);
  }
  pawGeo.dispose();

  // Back-3/4 Carved Spine Crest & Knotwork Plate
  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.shaftH * 0.48, 0.065 * S, 0.014 * S, 2, 2.5, 0.92));
  const backPlate = markNamedPart(makeMesh('totem_back_spine_plate', backPlateGeo, matWoodDark));
  backPlate.position.set(0, midY, -(rMidSurf + 0.012 * S));
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const matBackDecal = makeCanvasDecal('mat_totem_back_knot', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#332014';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C9A052';
    ctx2d.lineWidth = 10;
    for (let k = 0; k < 4; k++) {
      const cy = h * (0.20 + k * 0.20);
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, cy - 34);
      ctx2d.lineTo(w * 0.76, cy);
      ctx2d.lineTo(w * 0.5, cy + 34);
      ctx2d.lineTo(w * 0.24, cy);
      ctx2d.closePath();
      ctx2d.stroke();
    }
  }, { width: 192, height: 384, roughness: 0.48, metalness: 0.14 });
  mountSurfaceDecal('totem_back_knot_art', backPlate, matBackDecal, [0.18 * S, L.shaftH * 0.40], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 4. Hero Carved Wolf Head Crown (facing +Z)
  const wolfHeadSpec = {
    headProfile: 'canine_fox',
    headLen: L.headLen,
    craniumW: 0.48 * S,
    craniumH: 0.44 * S,
    snoutW: 0.24 * S,
    snoutH: 0.20 * S,
    snoutDrop: 0.04 * S,
    browRidge: 0.22,
    orbitIndent: 0.14,
    cheekboneFlare: 0.20
  };
  const wolfHeadGeo = bakeConvexEdgeHighlight(makeCreatureHeadLoft(wolfHeadSpec));
  const wolfHeadMesh = markNamedPart(makeMesh('totem_wolf_head', wolfHeadGeo, matWood));
  wolfHeadMesh.position.set(0, L.headY + 0.14 * S, -0.06 * S);
  wolfHeadMesh.rotation.x = -0.06;
  animGroup.add(wolfHeadMesh);
  wolfHeadGeo.dispose();

  const lowerJawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S, 0.095 * S, 0.34 * S, 0.022 * S, 2, 2.4, 0.84));
  const lowerJaw = markNamedPart(makeMesh('totem_wolf_jaw', lowerJawGeo, matWoodDark));
  lowerJaw.position.set(0, L.headY - 0.02 * S, 0.22 * S);
  lowerJaw.rotation.x = 0.22;
  animGroup.add(lowerJaw);
  lowerJawGeo.dispose();

  const noseGeo = bakeConvexEdgeHighlight(makeSmoothBlob(0.056 * S, {
    wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.18, scaleY: 0.86, scaleZ: 0.92, seed: 11
  }));
  const wolfNose = makeMesh('totem_wolf_nose', noseGeo, matIron);
  wolfNose.position.set(0, L.headY + 0.125 * S, L.snoutFrontZ - 0.01 * S);
  animGroup.add(wolfNose);
  noseGeo.dispose();

  const fangGeo = makeLatheProfile([[0, 0], [0.017 * S, 0], [0.008 * S, 0.045 * S], [0, 0.072 * S]], 8);
  for (const sgn of [-1, 1]) {
    const upperFang = makeMesh(`totem_wolf_fang_upper_${sgn > 0 ? 'l' : 'r'}`, fangGeo, matBone);
    upperFang.position.set(sgn * 0.068 * S, L.headY + 0.065 * S, 0.34 * S);
    upperFang.rotation.x = Math.PI;
    animGroup.add(upperFang);

    const lowerFang = makeMesh(`totem_wolf_fang_lower_${sgn > 0 ? 'l' : 'r'}`, fangGeo, matBone);
    lowerFang.position.set(sgn * 0.056 * S, L.headY - 0.015 * S, 0.31 * S);
    lowerFang.rotation.x = 0.18;
    animGroup.add(lowerFang);
  }
  fangGeo.dispose();

  // Carved Wolf Ears, Fierce Brow Crests & Glowing Rune Eyes
  const earPts = [
    [-0.075 * S, 0], [0.075 * S, 0], [0.048 * S, 0.18 * S], [0.0, 0.30 * S], [-0.052 * S, 0.17 * S]
  ];
  const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(earPts, 0.065 * S, 0.014 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const innerEarGeo = makeBeveledExtrude(
    [[-0.038 * S, 0.03 * S], [0.038 * S, 0.03 * S], [0.0, 0.21 * S]],
    0.025 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  );
  const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.046 * S, 0.075 * S, 0.012 * S, 2, 2.5));
  const rEye = 0.036 * S;
  const eyeSocketGeo = new THREE.TorusGeometry(rEye * 1.05, 0.012 * S, 8, 12);
  const eyeOrbGeo = new THREE.SphereGeometry(rEye, 10, 8);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const ear = markNamedPart(makeMesh(`totem_wolf_ear_${tag}`, earGeo, matWood));
    ear.position.set(sgn * 0.145 * S, L.headY + 0.30 * S, -0.06 * S);
    ear.rotation.set(-0.22, sgn * 0.28, sgn * -0.24);
    animGroup.add(ear);

    const innerEar = makeMesh(`totem_wolf_ear_inner_${tag}`, innerEarGeo, matWoodDark);
    innerEar.position.set(sgn * 0.145 * S, L.headY + 0.30 * S, -0.028 * S);
    innerEar.rotation.set(-0.22, sgn * 0.28, sgn * -0.24);
    animGroup.add(innerEar);

    const brow = makeMesh(`totem_wolf_brow_${tag}`, browGeo, matWoodDark);
    brow.position.set(sgn * 0.115 * S, L.headY + 0.245 * S, 0.165 * S);
    brow.rotation.set(0.14, sgn * 0.38, sgn * -0.26);
    animGroup.add(brow);

    const eyeRim = makeMesh(`totem_wolf_eye_rim_${tag}`, eyeSocketGeo, matIron);
    eyeRim.position.set(sgn * 0.118 * S, L.headY + 0.188 * S, 0.172 * S);
    eyeRim.rotation.y = sgn * 0.42;
    animGroup.add(eyeRim);

    const eyeOrb = markNamedPart(makeMesh(`totem_wolf_eye_${tag}`, eyeOrbGeo, matGlow, false));
    eyeOrb.position.set(sgn * 0.116 * S, L.headY + 0.188 * S, 0.168 * S);
    eyeOrb.scale.set(1.15, 0.72, 0.78);
    eyeOrb.rotation.y = sgn * 0.42;
    animGroup.add(eyeOrb);
  }
  earGeo.dispose(); innerEarGeo.dispose(); browGeo.dispose(); eyeSocketGeo.dispose(); eyeOrbGeo.dispose();

  // Swept Carved Mane / Cheek Ruff Fins (Framing Silhouette in Front, Back & Top Views)
  const ruffPts = [
    [0, -0.18 * S], [0.16 * S, -0.12 * S], [0.24 * S, 0.02 * S],
    [0.18 * S, 0.14 * S], [0.06 * S, 0.19 * S], [-0.04 * S, 0.08 * S]
  ];
  const ruffGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ruffPts, 0.068 * S, 0.014 * S, {
    axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2
  }));
  for (const sgn of [-1, 1]) {
    const ruff = markNamedPart(makeMesh(`totem_wolf_mane_ruff_${sgn > 0 ? 'l' : 'r'}`, ruffGeo, matWoodDark));
    ruff.position.set(sgn * 0.21 * S, L.headY + 0.09 * S, -0.04 * S);
    ruff.rotation.set(0.08, sgn > 0 ? -0.32 : Math.PI + 0.32, sgn * 0.12);
    animGroup.add(ruff);
  }
  ruffGeo.dispose();

  const crownCrestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.08 * S, -0.14 * S], [0.08 * S, -0.14 * S], [0.05 * S, 0.14 * S], [0, 0.20 * S], [-0.05 * S, 0.14 * S]],
    0.072 * S, 0.014 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }
  ));
  const crownCrest = makeMesh('totem_wolf_nape_crest', crownCrestGeo, matWoodDark);
  crownCrest.position.set(0, L.headY + 0.22 * S, -0.22 * S);
  crownCrest.rotation.x = -0.35;
  animGroup.add(crownCrest);
  crownCrestGeo.dispose();

  // 5. Structural Toggle: Asymmetric Antler Branch, Hanging Feather Charms, Brazier & Mini Runestone
  if (L.hasSpiritOfferings) {
    const antlerPts = [
      [-0.14 * S, L.shaftTopY - 0.06 * S, -0.02 * S],
      [-0.36 * S, L.shaftTopY + 0.06 * S, -0.05 * S],
      [-0.50 * S, L.shaftTopY + 0.24 * S, -0.02 * S],
      [-0.46 * S, L.shaftTopY + 0.44 * S, 0.04 * S]
    ];
    const antlerMainGeo = makeTaperedTube(antlerPts, [0.036 * S, 0.028 * S, 0.020 * S, 0.008 * S], 14, 8, { capEnds: true });
    const antlerMain = markNamedPart(makeMesh('totem_spirit_antler_main', antlerMainGeo, matBone));
    animGroup.add(antlerMain);
    antlerMainGeo.dispose();

    const tinePts = [
      [-0.38 * S, L.shaftTopY + 0.08 * S, -0.04 * S],
      [-0.54 * S, L.shaftTopY + 0.16 * S, 0.06 * S],
      [-0.60 * S, L.shaftTopY + 0.28 * S, 0.12 * S]
    ];
    const tineGeo = makeTaperedTube(tinePts, [0.020 * S, 0.014 * S, 0.006 * S], 10, 7, { capEnds: true });
    const tineMesh = makeMesh('totem_spirit_antler_tine', tineGeo, matBone);
    animGroup.add(tineMesh);
    tineGeo.dispose();

    // Left-side Hanging Feather & Bone Talisman Arm
    const pegStart = [0.18 * S, L.shaftTopY - 0.14 * S, 0.02 * S];
    const pegEnd = [0.42 * S, L.shaftTopY - 0.10 * S, 0.05 * S];
    makeStrutBetween('totem_talisman_peg', pegStart, pegEnd, [0.024 * S, 0.016 * S], matWoodDark, { parent: animGroup, embed: 0.02 * S });

    const cordTop = [0.38 * S, L.shaftTopY - 0.11 * S, 0.05 * S];
    const cordBot = [0.39 * S, L.shaftTopY - 0.42 * S, 0.06 * S];
    makeStrutBetween('totem_talisman_cord', cordTop, cordBot, 0.008 * S, matLeather, { parent: animGroup, embed: 0.012 * S });

    const beadGeo = new THREE.SphereGeometry(0.030 * S, 10, 8);
    const charmBead = makeMesh('totem_talisman_bead', beadGeo, matBone);
    charmBead.position.set(0.39 * S, L.shaftTopY - 0.42 * S, 0.06 * S);
    animGroup.add(charmBead);
    beadGeo.dispose();

    const featherGeo = makeFeatherGeo(0.24 * S, 0.068 * S, 0.014 * S, { segL: 5, ringPts: 6, droop: 0.02 * S, side: 'l', style: 'avian_organic' });
    for (const [fi, rz, ry] of [[1, -0.18, 0.25], [2, 0.22, -0.35]]) {
      const fMesh = makeMesh(`totem_talisman_feather_${fi}`, featherGeo, fi === 1 ? matFeather : matBone);
      fMesh.position.set(0.39 * S, L.shaftTopY - 0.44 * S, 0.06 * S);
      fMesh.rotation.set(Math.PI * 0.5, ry, rz);
      animGroup.add(fMesh);
    }
    featherGeo.dispose();

    // Front-Right Offering Brazier (clamped strictly inside plinth radius)
    const brazX = 0.36 * S;
    const brazZ = 0.34 * S;
    const rBrazier = 0.17 * S;
    const brazY = L.plinthH + 0.15 * S;
    const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [rBrazier * 0.52, 0],
      [rBrazier * 0.94, 0.055 * S],
      [rBrazier, 0.11 * S],
      [rBrazier * 0.84, 0.11 * S],
      [rBrazier * 0.68, 0.045 * S],
      [0, 0.045 * S]
    ], 12));
    const bowlMesh = markNamedPart(makeMesh('totem_offering_brazier', bowlGeo, matIron));
    bowlMesh.position.set(brazX, brazY, brazZ);
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    for (let li = 0; li < 3; li++) {
      const ang = (li / 3) * Math.PI * 2 + 0.3;
      const pTop = [brazX + Math.cos(ang) * rBrazier * 0.56, brazY + 0.02 * S, brazZ + Math.sin(ang) * rBrazier * 0.56];
      const pBot = [brazX + Math.cos(ang) * rBrazier * 0.82, L.plinthH - 0.015 * S, brazZ + Math.sin(ang) * rBrazier * 0.82];
      makeStrutBetween(`totem_brazier_leg_${li + 1}`, pTop, pBot, 0.018 * S, matIron, { parent: animGroup, embed: 0.015 * S });
    }

    const emberGeo = makeSmoothBlob(rBrazier * 0.58, {
      wSeg: 10, hSeg: 7, amp: 0.14, freq: 2.8, scaleX: 1.0, scaleY: 0.48, scaleZ: 1.0, seed: 91
    });
    const emberMesh = markNamedPart(makeMesh('totem_brazier_embers', emberGeo, matGlow, false));
    emberMesh.position.set(brazX, brazY + 0.072 * S, brazZ);
    animGroup.add(emberMesh);
    emberGeo.dispose();

    // Back-Left Tilted Mini Runestone (firmly embedded in plinth)
    const miniStoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.44 * S, 0.10 * S, 0.022 * S, 2, 2.5, 0.82));
    const miniStone = markNamedPart(makeMesh('totem_side_runestone', miniStoneGeo, matStone));
    miniStone.position.set(-0.42 * S, L.plinthH + 0.18 * S, -0.26 * S);
    miniStone.rotation.set(-0.06, 0.48, 0.08);
    animGroup.add(miniStone);
    miniStoneGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.64], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('roof_mount', animGroup, [0, L.crownTopY, -0.04 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('vfx_emitter', animGroup, [0, L.headY + 0.03 * S, L.snoutFrontZ + 0.02 * S], [0, 0, 0], {
    accepts: ['vfx_breath', 'vfx_status']
  });

  addAutoCollider([plinthMesh, collarMesh], {
    name: 'col_totem_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider([shaftMesh, wolfHeadMesh], {
    name: 'col_totem_pillar',
    type: 'capsule',
    axis: 'y',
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