// Asset: bloodsoaked_stone_altar | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Stepped dark-fantasy stone altar with recessed crimson blood basin, dripping rivulets, carved rune tablets,
// forged iron chains, and corner ritual candle clusters (4-view studio detail, day/night emissive roundtrip).

export const meta = {
  id: 'bloodsoaked_stone_altar',
  name: 'Bloodsoaked Stone Altar',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'ritual_station', 'surface_stackable', 'customizable_colorway'],
  sceneTags: ['dungeon', 'altar', 'stone', 'ritual', 'dark_fantasy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of the recessed blood basin for placing cursed relics, ritual tomes, or VFX beacons',
    slot_1: 'Left altar slab rim for small offerings, chalices, or potion vials',
    slot_2: 'Right altar slab rim for sacrificial daggers, scrolls, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_crimson',
      options: ['obsidian_crimson', 'weathered_granite', 'ashen_basalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    altarWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.10,
      max: 1.85,
      step: 0.05
    },
    hasRitualCandles: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasIronChains: {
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
      label: 'Obsidian Blood Altar',
      values: { colorway: 'obsidian_crimson', accentColor: '', altarWidth: 1.45, hasRitualCandles: true, hasIronChains: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Shrine',
      values: { colorway: 'weathered_granite', accentColor: '', altarWidth: 1.10, hasRitualCandles: false, hasIronChains: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Ritual Monolith',
      values: { colorway: 'obsidian_crimson', accentColor: '', altarWidth: 1.85, hasRitualCandles: true, hasIronChains: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Awakened Blood Rite',
      values: { colorway: 'ashen_basalt', accentColor: '#FF2A4B', altarWidth: 1.50, hasRitualCandles: true, hasIronChains: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Granite Vigil Altar',
      values: { colorway: 'weathered_granite', accentColor: '#FF9E2C', altarWidth: 1.30, hasRitualCandles: true, hasIronChains: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'iron_dungeon_brazier',
    'ritual_bone_chalice',
    'cracked_obsidian_pillar',
    'cursed_rune_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_crimson', 'weathered_granite', 'ashen_basalt'], 'obsidian_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const altarWidth = clamp(options.altarWidth, 1.10, 1.85, 1.45);
  const hasRitualCandles = options.hasRitualCandles !== undefined ? Boolean(options.hasRitualCandles) : true;
  const hasIronChains = options.hasIronChains !== undefined ? Boolean(options.hasIronChains) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, altarWidth, hasRitualCandles, hasIronChains, nightMode, scale: scaleVal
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
    obsidian_crimson:  { stone: '#4B505B', stoneDark: '#353942', iron: '#2F343D', brass: '#B68945', blood: '#6E0D19', bloodGlow: '#C8142E', rune: '#FF2A4B', wax: '#EAE0CE', flame: '#FF9E2C' },
    weathered_granite: { stone: '#767D87', stoneDark: '#565D67', iron: '#3A414A', brass: '#C4964B', blood: '#7A111D', bloodGlow: '#D11B34', rune: '#FF4D3B', wax: '#F0E6D6', flame: '#FFA834' },
    ashen_basalt:      { stone: '#5A5860', stoneDark: '#3E3C44', iron: '#2A2D34', brass: '#A98456', blood: '#5E0A16', bloodGlow: '#B8102C', rune: '#FF2E63', wax: '#E2D9CC', flame: '#FF8C24' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_crimson;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const slabW = altarWidth * S;
  const slabD = 0.86 * S;
  const slabH = 0.22 * S;
  const slabRim = 0.115 * S;
  const basinDepth = 0.085 * S;

  const daisW = slabW + 0.34 * S;
  const daisD = slabD + 0.34 * S;
  const daisH = 0.14 * S;

  const plinthW = slabW + 0.12 * S;
  const plinthD = slabD + 0.12 * S;
  const plinthH = 0.13 * S;

  const pedW = slabW * 0.78;
  const pedD = slabD * 0.74;
  const pedH = 0.58 * S;

  const daisTopY = daisH;
  const plinthTopY = daisH + plinthH;
  const pedBottomY = plinthTopY - 0.012 * S;
  const pedTopY = plinthTopY + pedH;
  const slabBottomY = pedTopY - 0.014 * S;
  const slabTopY = slabBottomY + slabH;
  const basinFloorY = slabTopY - basinDepth;

  const L = strictLayout({
    S, slabW, slabD, slabH, slabRim, basinDepth,
    daisW, daisD, daisH, plinthW, plinthD, plinthH,
    pedW, pedD, pedH, daisTopY, plinthTopY, pedBottomY,
    pedTopY, slabBottomY, slabTopY, basinFloorY,
    hasRitualCandles, hasIronChains
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matStone = makeMat('mat_altar_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.03, weathering: 'subtle'
  });
  const matStoneDark = makeMat('mat_altar_stone_dark', 'stone_mineral', {
    color: pal.stoneDark, roughness: 0.85, metalness: 0.04, weathering: 'subtle'
  });
  const matIron = makeMat('mat_altar_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_altar_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBlood = makeMat('mat_altar_blood', 'secondary_trim', {
    color: pal.blood, roughness: 0.11, metalness: 0.10,
    clearcoat: 0.65, clearcoatRoughness: 0.08,
    emissive: pal.bloodGlow, emissiveIntensity: nightMode ? 0.26 : 0.0,
    dayEmissive: pal.bloodGlow, dayEmissiveIntensity: 0.0,
    nightEmissive: pal.bloodGlow, nightEmissiveIntensity: 0.26
  });
  const matWax = makeMat('mat_altar_wax', 'organic_skin', {
    color: pal.wax, roughness: 0.48, metalness: 0.02
  });
  const matRuneGlow = makeMat('mat_altar_rune_glow', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.12,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.18,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_altar_flame', 'emissive_core', {
    color: pal.flame, roughness: 0.12, metalness: 0.05,
    emissive: pal.flame, emissiveIntensity: nightMode ? 1.60 : 0.42,
    dayEmissive: pal.flame, dayEmissiveIntensity: 0.42,
    nightEmissive: pal.flame, nightEmissiveIntensity: 1.60
  });

  const drawRuneTablet = (ctx2d, w, h, activeHex) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B2F37';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4E5563';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = activeHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, h * 0.30, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.16);
    ctx2d.lineTo(w * 0.5 + h * 0.26, h * 0.68);
    ctx2d.lineTo(w * 0.5 - h * 0.26, h * 0.68);
    ctx2d.closePath();
    ctx2d.stroke();
    for (const sx of [-1, 1]) {
      const gx = w * 0.5 + sx * w * 0.30;
      ctx2d.beginPath();
      ctx2d.moveTo(gx, h * 0.24);
      ctx2d.lineTo(gx, h * 0.76);
      ctx2d.moveTo(gx - 22, h * 0.38);
      ctx2d.lineTo(gx + 22, h * 0.38);
      ctx2d.moveTo(gx - 16, h * 0.62);
      ctx2d.lineTo(gx + 16, h * 0.62);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = 'rgba(110, 13, 25, 0.72)';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.12, w * 0.18, h * 0.10, 0, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillRect(w * 0.44, 0, 12, h * 0.42);
    ctx2d.fillRect(w * 0.53, 0, 9, h * 0.31);
  };

  const matRuneDecal = makeCanvasDecal('mat_altar_rune_decal', (ctx2d, w, h) => {
    drawRuneTablet(ctx2d, w, h, runeHex);
  }, {
    width: 512, height: 256, roughness: 0.72, metalness: 0.08,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.15 : 0.14,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.14,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_crimson;
    const rColor = rHex(applied.accentColor, p.rune);
    if (matByName.mat_altar_stone) matByName.mat_altar_stone.color.set(p.stone);
    if (matByName.mat_altar_stone_dark) matByName.mat_altar_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_altar_iron) matByName.mat_altar_iron.color.set(p.iron);
    if (matByName.mat_altar_brass) matByName.mat_altar_brass.color.set(p.brass);
    if (matByName.mat_altar_wax) matByName.mat_altar_wax.color.set(p.wax);
    if (matByName.mat_altar_blood) {
      matByName.mat_altar_blood.color.set(p.blood);
      setDayEmissive(matByName.mat_altar_blood, p.bloodGlow, 0.0);
      setNightEmissive(matByName.mat_altar_blood, p.bloodGlow, 0.26);
    }
    if (matByName.mat_altar_rune_glow) {
      matByName.mat_altar_rune_glow.color.set(rColor);
      setDayEmissive(matByName.mat_altar_rune_glow, rColor, 0.18);
      setNightEmissive(matByName.mat_altar_rune_glow, rColor, 1.45);
    }
    if (matByName.mat_altar_rune_decal) {
      setDayEmissive(matByName.mat_altar_rune_decal, rColor, 0.14);
      setNightEmissive(matByName.mat_altar_rune_decal, rColor, 1.15);
    }
    if (matByName.mat_altar_flame) {
      matByName.mat_altar_flame.color.set(p.flame);
      setDayEmissive(matByName.mat_altar_flame, p.flame, 0.42);
      setNightEmissive(matByName.mat_altar_flame, p.flame, 1.60);
    }
  });

  // 1. Primary Massing: Stepped Stone Dais & Upper Plinth
  const daisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.daisW, L.daisH, L.daisD, 0.022 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.96
  }));
  const daisMesh = markNamedPart(makeMesh('altar_dais_lower', daisGeo, matStoneDark));
  daisMesh.position.set(0, L.daisH * 0.5, 0);
  animGroup.add(daisMesh);
  daisGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH + 0.010 * S, L.plinthD, 0.020 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.95
  }));
  const plinthMesh = markNamedPart(makeMesh('altar_dais_upper', plinthGeo, matStone));
  plinthMesh.position.set(0, L.daisTopY + L.plinthH * 0.5 - 0.005 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Central Monolithic Pedestal & 4 Corner Buttresses
  const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH + 0.024 * S, L.pedD, 0.024 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.91
  }));
  const pedMesh = markNamedPart(makeMesh('altar_pedestal_core', pedGeo, matStoneDark));
  pedMesh.position.set(0, L.plinthTopY + L.pedH * 0.5, 0);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.pedH + 0.022 * S, 0.16 * S, 0.018 * S, {
    segments: 2, smoothness: 2.45, taper: 0.85
  }));
  const capBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.185 * S, 0.055 * S, 0.185 * S, 0.010 * S, {
    segments: 2, smoothness: 2.5
  }));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bx = sx * (L.pedW * 0.5 - 0.032 * S);
      const bz = sz * (L.pedD * 0.5 - 0.032 * S);
      const bMesh = makeMesh(`altar_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matStone);
      bMesh.position.set(bx, L.plinthTopY + L.pedH * 0.5, bz);
      animGroup.add(bMesh);

      const capMesh = makeMesh(`altar_buttress_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, capBandGeo, matStoneDark);
      capMesh.position.set(bx, L.pedTopY - 0.028 * S, bz);
      animGroup.add(capMesh);
    }
  }
  buttressGeo.dispose();
  capBandGeo.dispose();

  // 3. Front & Back Recessed Rune Alcoves + Carved Rune Plaques (4-view detail)
  const alcoveW = Math.max(0.42 * S, L.pedW - 0.30 * S);
  const alcoveH = L.pedH * 0.66;
  const alcoveD = 0.068 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(alcoveW - 0.09 * S, alcoveH - 0.09 * S, 0.022 * S, 0.006 * S, 1, 2.8));

  for (const [sideTag, sz, faceName] of [['front', 1, '+z'], ['back', -1, '-z']]) {
    const alcoveGeo = makeRecessedPanel(alcoveW, alcoveH, alcoveD, 0.042 * S, 0.032 * S, 0.010 * S, { upAxis: faceName });
    const alcoveMesh = markNamedPart(makeMesh(`altar_rune_alcove_${sideTag}`, alcoveGeo, matStone));
    const alcoveZ = sz * (L.pedD * 0.5 + 0.012 * S);
    alcoveMesh.position.set(0, L.plinthTopY + L.pedH * 0.50, alcoveZ);
    animGroup.add(alcoveMesh);
    alcoveGeo.dispose();

    const plaqueMesh = makeMesh(`altar_rune_plaque_${sideTag}`, plaqueGeo, matStoneDark);
    plaqueMesh.position.set(0, L.plinthTopY + L.pedH * 0.50, sz * (L.pedD * 0.5 + 0.016 * S));
    animGroup.add(plaqueMesh);

    mountSurfaceDecal(`altar_rune_sigil_${sideTag}`, plaqueMesh, matRuneDecal, [alcoveW - 0.11 * S, alcoveH - 0.11 * S], {
      face: faceName,
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  plaqueGeo.dispose();

  // 4. Overhanging Altar Table Slab with Native Recessed Ritual Basin (+Y cavity)
  const slabGeo = makeRecessedPanel(L.slabW, L.slabH, L.slabD, L.slabRim, L.basinDepth, 0.022 * S, { upAxis: '+y' });
  const slabMesh = markNamedPart(makeMesh('altar_table_slab', slabGeo, matStone));
  slabMesh.position.set(0, L.slabBottomY + L.slabH * 0.5, 0);
  animGroup.add(slabMesh);
  slabGeo.dispose();

  // Under-slab Corbel Trim Band
  const corbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slabW - 0.08 * S, 0.052 * S, L.slabD - 0.08 * S, 0.012 * S, {
    segments: 2, smoothness: 2.5, taper: 1.06
  }));
  const corbelMesh = makeMesh('altar_slab_corbel', corbelGeo, matStoneDark);
  corbelMesh.position.set(0, L.slabBottomY - 0.012 * S, 0);
  animGroup.add(corbelMesh);
  corbelGeo.dispose();

  // 4 Chiseled Corner Horns / Acroteria
  const hornGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.072 * S, 0], [0.072 * S, 0], [0.054 * S, 0.095 * S], [0, 0.132 * S], [-0.054 * S, 0.095 * S]],
    0.115 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }
  ));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const horn = makeMesh(`altar_corner_horn_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, hornGeo, matStone);
      horn.position.set(sx * (L.slabW * 0.5 - 0.056 * S), L.slabTopY - 0.022 * S, sz * (L.slabD * 0.5 - 0.056 * S));
      horn.rotation.y = (sx > 0 ? 1 : -1) * (sz > 0 ? 0.35 : -0.35);
      animGroup.add(horn);
    }
  }
  hornGeo.dispose();

  // 5. Recessed Crimson Blood Pool, Glowing Center Sigil Stone & Dripping Rivulets
  const bloodPoolW = L.slabW - L.slabRim * 2 - 0.018 * S;
  const bloodPoolD = L.slabD - L.slabRim * 2 - 0.018 * S;
  const bloodPoolGeo = makeRoundedBox(bloodPoolW, 0.026 * S, bloodPoolD, 0.008 * S, 1, 2.8);
  const bloodPoolMesh = markNamedPart(makeMesh('altar_blood_pool', bloodPoolGeo, matBlood));
  bloodPoolMesh.position.set(0, L.basinFloorY + 0.018 * S, 0);
  animGroup.add(bloodPoolMesh);
  bloodPoolGeo.dispose();

  const centerRuneRingGeo = new THREE.TorusGeometry(Math.min(bloodPoolW, bloodPoolD) * 0.24, 0.012 * S, 8, 24);
  const centerRuneRing = markNamedPart(makeMesh('altar_basin_rune_ring', centerRuneRingGeo, matRuneGlow, false));
  centerRuneRing.rotation.x = Math.PI * 0.5;
  centerRuneRing.position.set(0, L.basinFloorY + 0.032 * S, 0);
  animGroup.add(centerRuneRing);
  centerRuneRingGeo.dispose();

  // Overflowing front lip blood spill + sculpted dripping rivulets down slab & pedestal
  const dripSpecs = [
    {
      name: 'altar_blood_rivulet_front_c',
      pts: [
        [0.04 * S, L.slabTopY - 0.008 * S, L.slabD * 0.5 - 0.06 * S],
        [0.05 * S, L.slabTopY + 0.004 * S, L.slabD * 0.5 + 0.006 * S],
        [0.06 * S, L.slabBottomY + 0.03 * S, L.slabD * 0.5 + 0.010 * S],
        [0.04 * S, L.slabBottomY - 0.03 * S, L.pedD * 0.5 + 0.042 * S],
        [0.02 * S, L.plinthTopY + 0.14 * S, L.pedD * 0.5 + 0.046 * S],
        [0.03 * S, L.plinthTopY + 0.01 * S, L.pedD * 0.5 + 0.052 * S]
      ],
      radii: [0.038 * S, 0.032 * S, 0.024 * S, 0.018 * S, 0.015 * S, 0.022 * S]
    },
    {
      name: 'altar_blood_rivulet_front_l',
      pts: [
        [0.24 * S, L.slabTopY - 0.008 * S, L.slabD * 0.5 - 0.05 * S],
        [0.26 * S, L.slabTopY + 0.002 * S, L.slabD * 0.5 + 0.006 * S],
        [0.27 * S, L.slabBottomY + 0.05 * S, L.slabD * 0.5 + 0.010 * S],
        [0.25 * S, L.slabBottomY - 0.02 * S, L.slabD * 0.5 - 0.010 * S]
      ],
      radii: [0.028 * S, 0.022 * S, 0.016 * S, 0.010 * S]
    },
    {
      name: 'altar_blood_rivulet_side_r',
      pts: [
        [-L.slabW * 0.5 + 0.06 * S, L.slabTopY - 0.008 * S, 0.10 * S],
        [-L.slabW * 0.5 - 0.006 * S, L.slabTopY + 0.002 * S, 0.11 * S],
        [-L.slabW * 0.5 - 0.010 * S, L.slabBottomY + 0.04 * S, 0.12 * S],
        [-L.pedW * 0.5 - 0.012 * S, L.plinthTopY + 0.22 * S, 0.10 * S]
      ],
      radii: [0.026 * S, 0.020 * S, 0.015 * S, 0.010 * S]
    },
    {
      name: 'altar_blood_rivulet_back',
      pts: [
        [-0.12 * S, L.slabTopY - 0.008 * S, -L.slabD * 0.5 + 0.05 * S],
        [-0.13 * S, L.slabTopY + 0.002 * S, -L.slabD * 0.5 - 0.006 * S],
        [-0.14 * S, L.slabBottomY + 0.03 * S, -L.slabD * 0.5 - 0.010 * S]
      ],
      radii: [0.024 * S, 0.018 * S, 0.012 * S]
    }
  ];
  for (const d of dripSpecs) {
    const dripGeo = makeTaperedTube(d.pts, d.radii, 14, 8, { profile: 'round' });
    const dripMesh = makeMesh(d.name, dripGeo, matBlood);
    animGroup.add(dripMesh);
    dripGeo.dispose();
  }

  // Glossy Blood Puddle pooled on the upper plinth & lower dais step
  const puddleGeo1 = makeSmoothBlob(0.18 * S, {
    wSeg: 12, hSeg: 8, amp: 0.12, freq: 2.8, scaleX: 1.45, scaleY: 0.075, scaleZ: 0.92, seed: 11
  });
  const puddlePlinth = markNamedPart(makeMesh('altar_blood_puddle_plinth', puddleGeo1, matBlood));
  puddlePlinth.position.set(0.05 * S, L.plinthTopY + 0.006 * S, L.pedD * 0.5 + 0.072 * S);
  animGroup.add(puddlePlinth);
  puddleGeo1.dispose();

  const puddleGeo2 = makeSmoothBlob(0.14 * S, {
    wSeg: 10, hSeg: 6, amp: 0.14, freq: 3.1, scaleX: 1.25, scaleY: 0.07, scaleZ: 0.85, seed: 23
  });
  const puddleDais = makeMesh('altar_blood_puddle_dais', puddleGeo2, matBlood);
  puddleDais.position.set(0.16 * S, L.daisTopY + 0.005 * S, L.plinthD * 0.5 + 0.048 * S);
  animGroup.add(puddleDais);
  puddleGeo2.dispose();

  // 6. Asymmetric Hero Accents: Ritual Iron Chalice (+X rim) & Weathered Offering Stones (-X dais)
  const rChalice = 0.056 * S;
  const chaliceGeo = makeLatheProfile([
    [0, 0],
    [rChalice * 0.82, 0],
    [rChalice * 0.86, 0.018 * S],
    [rChalice * 0.28, 0.036 * S],
    [rChalice * 0.24, 0.095 * S],
    [rChalice * 0.44, 0.108 * S],
    [rChalice * 0.96, 0.155 * S],
    [rChalice * 1.04, 0.198 * S],
    [rChalice * 0.84, 0.198 * S],
    [rChalice * 0.72, 0.145 * S],
    [0, 0.135 * S]
  ], 16);
  const chaliceMesh = markNamedPart(makeMesh('altar_ritual_chalice', chaliceGeo, matBrass));
  const chaliceX = L.slabW * 0.5 - L.slabRim * 0.54;
  const chaliceZ = 0.08 * S;
  chaliceMesh.position.set(chaliceX, L.slabTopY - 0.008 * S, chaliceZ);
  animGroup.add(chaliceMesh);
  chaliceGeo.dispose();

  const chaliceLiquidGeo = makeLatheProfile([
    [0, 0],
    [rChalice * 0.80, 0],
    [rChalice * 0.82, 0.014 * S],
    [0, 0.018 * S]
  ], 14);
  const chaliceLiquid = makeMesh('altar_chalice_blood', chaliceLiquidGeo, matBlood);
  chaliceLiquid.position.set(chaliceX, L.slabTopY + 0.162 * S, chaliceZ);
  animGroup.add(chaliceLiquid);
  chaliceLiquidGeo.dispose();

  // Scattered Chiseled Stone Shards on Lower Dais (-X front & +X rear asymmetry)
  const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.052 * S, 0)));
  const shardSpecs = [
    [-L.plinthW * 0.5 - 0.052 * S, L.daisTopY + 0.024 * S, L.plinthD * 0.5 - 0.08 * S, 1.25, 0.65, 1.0],
    [-L.plinthW * 0.5 - 0.036 * S, L.daisTopY + 0.018 * S, L.plinthD * 0.5 + 0.02 * S, 0.85, 0.55, 0.92],
    [L.plinthW * 0.5 + 0.048 * S, L.daisTopY + 0.022 * S, -L.plinthD * 0.5 + 0.10 * S, 1.10, 0.62, 0.88]
  ];
  for (const [si, [sx, sy, sz, scx, scy, scz]] of shardSpecs.entries()) {
    const shard = makeMesh(`altar_stone_shard_${si + 1}`, shardGeo, matStone);
    shard.position.set(sx, sy, sz);
    shard.scale.set(scx, scy, scz);
    shard.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
    animGroup.add(shard);
  }
  shardGeo.dispose();

  // 7. Structure Toggle A: Corner Ritual Candles & Wrought-Iron Saucers
  if (L.hasRitualCandles) {
    const rSaucer = 0.058 * S;
    const saucerGeo = makeLatheProfile([
      [0, 0],
      [rSaucer * 0.72, 0],
      [rSaucer * 1.0, 0.018 * S],
      [rSaucer * 0.88, 0.024 * S],
      [rSaucer * 0.55, 0.010 * S],
      [0, 0.010 * S]
    ], 14);
    const rFlame = 0.015 * S;
    const flameGeo = makeLatheProfile([
      [0, 0],
      [rFlame * 0.85, 0.012 * S],
      [rFlame * 1.0, 0.028 * S],
      [rFlame * 0.55, 0.052 * S],
      [0, 0.072 * S]
    ], 10);

    const candleClusters = [
      { tag: 'fl', x: L.slabW * 0.5 - 0.155 * S, z: L.slabD * 0.5 - 0.065 * S, heights: [0.16 * S, 0.11 * S] },
      { tag: 'fr', x: -L.slabW * 0.5 + 0.155 * S, z: L.slabD * 0.5 - 0.065 * S, heights: [0.19 * S] },
      { tag: 'bl', x: L.slabW * 0.5 - 0.155 * S, z: -L.slabD * 0.5 + 0.065 * S, heights: [0.14 * S] },
      { tag: 'br', x: -L.slabW * 0.5 + 0.155 * S, z: -L.slabD * 0.5 + 0.065 * S, heights: [0.17 * S, 0.105 * S] }
    ];

    for (const cl of candleClusters) {
      const saucer = makeMesh(`altar_candle_saucer_${cl.tag}`, saucerGeo, matIron);
      saucer.position.set(cl.x, L.slabTopY - 0.008 * S, cl.z);
      animGroup.add(saucer);

      for (const [ci, ch] of cl.heights.entries()) {
        const rCandle = (ci === 0 ? 0.024 : 0.019) * S;
        const ox = cl.heights.length > 1 ? (ci === 0 ? -0.016 * S : 0.022 * S) : 0;
        const oz = cl.heights.length > 1 ? (ci === 0 ? -0.008 * S : 0.014 * S) : 0;
        const candleGeo = makeLatheProfile([
          [0, 0],
          [rCandle * 1.08, 0],
          [rCandle * 1.02, ch * 0.25],
          [rCandle * 0.96, ch * 0.78],
          [rCandle * 1.05, ch * 0.92],
          [rCandle * 0.85, ch],
          [0, ch - 0.006 * S]
        ], 12);
        const candleMesh = makeMesh(`altar_candle_${cl.tag}_${ci + 1}`, candleGeo, matWax);
        candleMesh.position.set(cl.x + ox, L.slabTopY + 0.002 * S, cl.z + oz);
        candleMesh.rotation.set((rand() - 0.5) * 0.05, 0, (rand() - 0.5) * 0.05);
        animGroup.add(candleMesh);
        candleGeo.dispose();

        const flameMesh = makeMesh(`altar_candle_flame_${cl.tag}_${ci + 1}`, flameGeo, matFlame, false);
        flameMesh.position.set(cl.x + ox, L.slabTopY + ch + 0.004 * S, cl.z + oz);
        animGroup.add(flameMesh);
      }
    }
    saucerGeo.dispose();
    flameGeo.dispose();
  }

  // 8. Structure Toggle B: Forged Iron Corner Brackets, Anchor Rings & Draped Chains
  if (L.hasIronChains) {
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.088 * S, 0.036 * S, 0.008 * S, 1, 3.0));
    const rRing = 0.044 * S;
    const ringGeo = new THREE.TorusGeometry(rRing, 0.011 * S, 8, 16);
    const rRivet = 0.011 * S;
    const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

    const ringY = L.plinthTopY + L.pedH * 0.62;
    const ringAnchors = {};
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const key = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const bx = sx * (L.pedW * 0.5 - 0.028 * S);
        const bz = sz * (L.pedD * 0.5 + 0.044 * S);
        const br = makeMesh(`altar_iron_bracket_${key}`, bracketGeo, matIron);
        br.position.set(bx, ringY, bz);
        animGroup.add(br);

        const rv = makeMesh(`altar_iron_rivet_${key}`, rivetGeo, matBrass);
        rv.position.set(bx, ringY + 0.022 * S, bz + sz * 0.016 * S);
        animGroup.add(rv);

        const ring = makeMesh(`altar_iron_ring_${key}`, ringGeo, matIron);
        ring.position.set(bx, ringY - 0.032 * S, bz + sz * 0.018 * S);
        ring.rotation.x = sz * 0.25;
        animGroup.add(ring);
        ringAnchors[key] = [bx, ringY - 0.068 * S, bz + sz * 0.022 * S];
      }
    }

    const rChain = 0.014 * S;
    const makeChainSpan = (name, pA, pB, sagY, outX, outZ) => {
      const pts = [];
      for (let i = 0; i <= 6; i++) {
        const t = i / 6;
        const arc = Math.sin(t * Math.PI);
        pts.push([
          pA[0] + (pB[0] - pA[0]) * t + outX * arc,
          pA[1] + (pB[1] - pA[1]) * t - sagY * arc,
          pA[2] + (pB[2] - pA[2]) * t + outZ * arc
        ]);
      }
      const cGeo = makeTaperedTube(pts, rChain, 18, 8, { profile: 'round' });
      const cMesh = markNamedPart(makeMesh(name, cGeo, matIron));
      animGroup.add(cMesh);
      cGeo.dispose();
    };

    // Front draped chain + left/right side chains connecting front & rear rings
    makeChainSpan('altar_iron_chain_front', ringAnchors.l_f, ringAnchors.r_f, 0.16 * S, 0, 0.035 * S);
    makeChainSpan('altar_iron_chain_side_l', ringAnchors.l_f, ringAnchors.l_b, 0.14 * S, 0.095 * S, 0);
    makeChainSpan('altar_iron_chain_side_r', ringAnchors.r_f, ringAnchors.r_b, 0.14 * S, -0.095 * S, 0);

    bracketGeo.dispose();
    ringGeo.dispose();
    rivetGeo.dispose();
  }

  // 9. Sockets & Analytical Physics Colliders
  addSocket('top_stack', animGroup, [0, L.basinFloorY + 0.032 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tome', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.slabW * 0.34, L.slabTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [-L.slabW * 0.34, L.slabTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([daisMesh, plinthMesh], {
    name: 'col_altar_dais',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([pedMesh, slabMesh], {
    name: 'col_altar_slab',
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