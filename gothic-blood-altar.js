// Asset: gothic_blood_altar | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center
// Gothic sacrificial blood altar with recessed crimson basin, pointed-arch tracery, candelabras, and levitating blood relic.

export const meta = {
  id: 'gothic_blood_altar',
  name: 'Gothic Blood Altar',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'ritual_station', 'light_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'gothic', 'altar', 'blood', 'ritual', 'dark_fantasy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center above the altar blood basin for placing grimoires, relics, or ritual offerings',
    interior_socket: 'Inside the recessed crimson blood basin for floating VFX or submerged ritual items',
    front_entry: 'Front sacrificial step floor point for kneeling NPCs or ritual interaction triggers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_crimson',
      options: ['obsidian_crimson', 'cathedral_slate', 'bone_gilded']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    altarWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.36,
      min: 1.10,
      max: 1.70,
      step: 0.10
    },
    candelabraTier: {
      type: 'select',
      group: 'structure',
      default: 'grand_candelabra',
      options: ['none', 'twin_sconces', 'grand_candelabra']
    },
    hasRitualRelic: {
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
      values: {
        colorway: 'obsidian_crimson',
        accentColor: '',
        altarWidth: 1.36,
        candelabraTier: 'grand_candelabra',
        hasRitualRelic: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Dormant Crypt Slab',
      values: {
        colorway: 'cathedral_slate',
        accentColor: '',
        altarWidth: 1.10,
        candelabraTier: 'none',
        hasRitualRelic: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Bone Cathedral Altar',
      values: {
        colorway: 'bone_gilded',
        accentColor: '',
        altarWidth: 1.70,
        candelabraTier: 'grand_candelabra',
        hasRitualRelic: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Awakened Blood Rite',
      values: {
        colorway: 'obsidian_crimson',
        accentColor: '#FF2A55',
        altarWidth: 1.40,
        candelabraTier: 'twin_sconces',
        hasRitualRelic: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Violet Necromancer Table',
      values: {
        colorway: 'cathedral_slate',
        accentColor: '#A855F7',
        altarWidth: 1.50,
        candelabraTier: 'twin_sconces',
        hasRitualRelic: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'gothic_iron_candelabra',
    'ritual_blood_chalice',
    'chained_dungeon_brazier',
    'carved_crypt_reliquary'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_crimson', 'cathedral_slate', 'bone_gilded'], 'obsidian_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const altarWidth = clamp(options.altarWidth, 1.10, 1.70, 1.36);
  const candelabraTier = pick(options.candelabraTier, ['none', 'twin_sconces', 'grand_candelabra'], 'grand_candelabra');
  const hasRitualRelic = options.hasRitualRelic !== undefined ? Boolean(options.hasRitualRelic) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, altarWidth, candelabraTier, hasRitualRelic, nightMode, scale: scaleVal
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
    obsidian_crimson: {
      stone: '#3D414A',
      stoneDark: '#2A2D34',
      iron: '#2E333B',
      brass: '#C89B4B',
      cloth: '#6E1828',
      wax: '#E8DEC8',
      blood: '#9E0B22',
      glow: '#FF2A55',
      flame: '#FF9E2C'
    },
    cathedral_slate: {
      stone: '#5E6673',
      stoneDark: '#414752',
      iron: '#353C47',
      brass: '#B89A64',
      cloth: '#4B2348',
      wax: '#EAE3D2',
      blood: '#8C1432',
      glow: '#E03E6C',
      flame: '#FFAD42'
    },
    bone_gilded: {
      stone: '#B9AE9A',
      stoneDark: '#877D6B',
      iron: '#3E3733',
      brass: '#D9A84E',
      cloth: '#7A1C24',
      wax: '#F5EFE0',
      blood: '#A81020',
      glow: '#FF3B4E',
      flame: '#FFA73B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const dais1W = (altarWidth + 0.56) * S;
  const dais1D = 1.24 * S;
  const dais1H = 0.095 * S;
  const dais2W = (altarWidth + 0.28) * S;
  const dais2D = 0.98 * S;
  const dais2H = 0.085 * S;
  const daisTopY = dais1H + dais2H;

  const pedW = altarWidth * S;
  const pedH = 0.72 * S;
  const pedD = 0.68 * S;
  const pedTopY = daisTopY + pedH;

  const tableW = (altarWidth + 0.20) * S;
  const tableH = 0.16 * S;
  const tableD = 0.84 * S;
  const tableTopY = pedTopY + tableH;
  const basinBorder = 0.105 * S;
  const basinDepth = tableH * 0.62;
  const basinFloorY = tableTopY - basinDepth;
  const relicY = tableTopY + 0.34 * S;
  const smoothStone = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S,
    dais1W, dais1D, dais1H,
    dais2W, dais2D, dais2H, daisTopY,
    pedW, pedH, pedD, pedTopY,
    tableW, tableH, tableD, tableTopY,
    basinBorder, basinDepth, basinFloorY,
    relicY, smoothStone
  });

  const matStone = makeMat('mat_altar_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.03,
    weathering: roleProfile.weatheringPreset || 'subtle',
    aoMode: 'cool'
  });
  const matStoneDark = makeMat('mat_altar_stone_dark', 'stone_mineral', {
    color: pal.stoneDark,
    roughness: 0.84,
    metalness: 0.04,
    weathering: 'subtle',
    aoMode: 'cool'
  });
  const matIron = makeMat('mat_altar_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_altar_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matCloth = makeMat('mat_altar_cloth', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matWax = makeMat('mat_altar_wax', 'primary_surface', {
    color: pal.wax,
    roughness: 0.48,
    metalness: 0.02
  });
  const matBlood = makeMat('mat_altar_blood', 'emissive_core', {
    color: pal.blood,
    roughness: 0.10,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.15 : 0.18,
    dayEmissive: pal.blood,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  const matCrystal = makeMat('mat_altar_crystal', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.18,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_altar_flame', 'emissive_core', {
    color: pal.flame,
    roughness: 0.20,
    metalness: 0.0,
    emissive: pal.flame,
    emissiveIntensity: nightMode ? 1.55 : 0.65,
    dayEmissive: pal.flame,
    dayEmissiveIntensity: 0.65,
    nightEmissive: pal.flame,
    nightEmissiveIntensity: 1.55
  });

  const matRuneDecal = makeCanvasDecal('mat_altar_rune_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E1A20';
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#C89B4B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);

    const cx = w * 0.5;
    const cy = h * 0.52;
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.28, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - w * 0.26);
    ctx2d.lineTo(cx + w * 0.22, cy + w * 0.14);
    ctx2d.lineTo(cx - w * 0.22, cy + w * 0.14);
    ctx2d.closePath();
    ctx2d.stroke();

    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - w * 0.11);
    ctx2d.quadraticCurveTo(cx + w * 0.08, cy + w * 0.03, cx, cy + w * 0.10);
    ctx2d.quadraticCurveTo(cx - w * 0.08, cy + w * 0.03, cx, cy - w * 0.11);
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    roughness: 0.35,
    metalness: 0.18,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.15 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matRoseDecal = makeCanvasDecal('mat_altar_rose_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.44;
    ctx2d.fillStyle = '#252830';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#B89A64';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter - 8, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 5;
    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI) / 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + Math.cos(ang) * (rOuter - 12), cy + Math.sin(ang) * (rOuter - 12));
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#6E1828';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.13, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D9A84E';
    ctx2d.lineWidth = 5;
    ctx2d.stroke();
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.45,
    metalness: 0.20
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_altar_stone) matByName.mat_altar_stone.color.set(p.stone);
    if (matByName.mat_altar_stone_dark) matByName.mat_altar_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_altar_iron) matByName.mat_altar_iron.color.set(p.iron);
    if (matByName.mat_altar_brass) matByName.mat_altar_brass.color.set(p.brass);
    if (matByName.mat_altar_cloth) matByName.mat_altar_cloth.color.set(p.cloth);
    if (matByName.mat_altar_wax) matByName.mat_altar_wax.color.set(p.wax);
    if (matByName.mat_altar_blood) {
      matByName.mat_altar_blood.color.set(p.blood);
      setDayEmissive(matByName.mat_altar_blood, p.blood, 0.18);
      setNightEmissive(matByName.mat_altar_blood, gHex, 1.15);
    }
    if (matByName.mat_altar_crystal) {
      matByName.mat_altar_crystal.color.set(gHex);
      setDayEmissive(matByName.mat_altar_crystal, gHex, 0.28);
      setNightEmissive(matByName.mat_altar_crystal, gHex, 1.45);
    }
    if (matByName.mat_altar_flame) {
      matByName.mat_altar_flame.color.set(p.flame);
      setDayEmissive(matByName.mat_altar_flame, p.flame, 0.65);
      setNightEmissive(matByName.mat_altar_flame, p.flame, 1.55);
    }
    if (matByName.mat_altar_rune_decal) {
      setDayEmissive(matByName.mat_altar_rune_decal, gHex, 0.16);
      setNightEmissive(matByName.mat_altar_rune_decal, gHex, 1.15);
    }
  });

  // 1. Stepped Gothic Dais
  const dais1Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.dais1W, L.dais1H, L.dais1D, 0.022 * S, 2, L.smoothStone, 0.96));
  const dais1Mesh = markNamedPart(makeMesh('altar_dais_lower', dais1Geo, matStoneDark));
  dais1Mesh.position.set(0, L.dais1H * 0.5, 0);
  animGroup.add(dais1Mesh);
  dais1Geo.dispose();

  const dais2Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.dais2W, L.dais2H, L.dais2D, 0.020 * S, 2, L.smoothStone, 0.97));
  const dais2Mesh = markNamedPart(makeMesh('altar_dais_upper', dais2Geo, matStone));
  dais2Mesh.position.set(0, L.dais1H + L.dais2H * 0.5, 0);
  animGroup.add(dais2Mesh);
  dais2Geo.dispose();

  const frontStepGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW * 0.58, L.dais1H * 0.88, 0.24 * S, 0.016 * S, 2, L.smoothStone, 0.96));
  const frontStep = makeMesh('altar_front_step', frontStepGeo, matStone);
  frontStep.position.set(0, L.dais1H * 0.44, L.dais1D * 0.5 + 0.08 * S);
  animGroup.add(frontStep);
  frontStepGeo.dispose();

  // 2. Main Sculpted Pedestal & Buttress Pilasters
  const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.028 * S, 2, L.smoothStone, 0.93));
  const pedMesh = markNamedPart(makeMesh('altar_pedestal', pedGeo, matStone));
  pedMesh.position.set(0, L.daisTopY + L.pedH * 0.5, 0);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const pilasterW = 0.125 * S;
  const pilasterD = 0.145 * S;
  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(pilasterW, L.pedH + 0.015 * S, pilasterD, 0.014 * S, 2, 2.45, 0.94));
  const pilasterFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(pilasterW + 0.036 * S, 0.075 * S, pilasterD + 0.036 * S, 0.012 * S, 1, 2.6));
  const pilasterCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(pilasterW + 0.032 * S, 0.060 * S, pilasterD + 0.032 * S, 0.010 * S, 1, 2.6));
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.052 * S, 0.068 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const px = sx * (L.pedW * 0.5 - 0.035 * S);
      const pz = sz * (L.pedD * 0.5 - 0.035 * S);
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;

      const pilaster = makeMesh(`altar_pilaster_${tag}`, pilasterGeo, matStoneDark);
      pilaster.position.set(px, L.daisTopY + L.pedH * 0.5, pz);
      animGroup.add(pilaster);

      const pFoot = makeMesh(`altar_pilaster_foot_${tag}`, pilasterFootGeo, matIron);
      pFoot.position.set(px, L.daisTopY + 0.032 * S, pz);
      animGroup.add(pFoot);

      const pCap = makeMesh(`altar_pilaster_cap_${tag}`, pilasterCapGeo, matBrass);
      pCap.position.set(px, L.pedTopY - 0.025 * S, pz);
      animGroup.add(pCap);

      const dClamp = makeMesh(`altar_dais_clamp_${tag}`, clampGeo, matIron);
      dClamp.position.set(sx * (L.dais2W * 0.5 - 0.028 * S), L.dais1H + L.dais2H * 0.52, sz * (L.dais2D * 0.5 - 0.028 * S));
      animGroup.add(dClamp);

      const rivet = makeMesh(`altar_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(px + sx * 0.022 * S, L.pedTopY - 0.025 * S, pz + sz * (pilasterD * 0.5 + 0.018 * S));
      animGroup.add(rivet);
    }
  }
  pilasterGeo.dispose();
  pilasterFootGeo.dispose();
  pilasterCapGeo.dispose();
  clampGeo.dispose();

  // Front (+Z) & Back (-Z) Gothic Pointed-Arch Niches
  const nicheW = Math.min(L.pedW * 0.62, 0.84 * S);
  const nicheH = L.pedH * 0.72;
  const nicheD = 0.068 * S;
  const frontNicheGeo = makeRecessedPanel(nicheW, nicheH, nicheD, 0.052 * S, 0.036 * S, 0.012 * S, { upAxis: '+z' });
  const frontNiche = markNamedPart(makeMesh('altar_front_niche', frontNicheGeo, matStoneDark));
  frontNiche.position.set(0, L.daisTopY + L.pedH * 0.50, L.pedD * 0.5 + 0.010 * S);
  animGroup.add(frontNiche);
  frontNicheGeo.dispose();

  const backNicheGeo = makeRecessedPanel(nicheW, nicheH, nicheD, 0.052 * S, 0.036 * S, 0.012 * S, { upAxis: '-z' });
  const backNiche = markNamedPart(makeMesh('altar_back_niche', backNicheGeo, matStoneDark));
  backNiche.position.set(0, L.daisTopY + L.pedH * 0.50, -(L.pedD * 0.5 + 0.010 * S));
  animGroup.add(backNiche);
  backNicheGeo.dispose();

  // Gothic Pointed Arch Crest Mouldings (Front + Back)
  const archW = nicheW * 0.44;
  const archPts = [
    [-archW, -0.02 * S],
    [-archW, 0.16 * S],
    [-archW * 0.52, 0.28 * S],
    [0, 0.35 * S],
    [archW * 0.52, 0.28 * S],
    [archW, 0.16 * S],
    [archW, -0.02 * S],
    [archW - 0.048 * S, -0.02 * S],
    [archW - 0.048 * S, 0.14 * S],
    [archW * 0.44, 0.23 * S],
    [0, 0.285 * S],
    [-archW * 0.44, 0.23 * S],
    [-archW + 0.048 * S, 0.14 * S],
    [-archW + 0.048 * S, -0.02 * S]
  ];
  const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, 0.036 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  for (const [sideTag, sz] of [['front', 1], ['back', -1]]) {
    const archMesh = makeMesh(`altar_gothic_arch_${sideTag}`, archGeo, matIron);
    archMesh.position.set(0, L.daisTopY + L.pedH * 0.45, sz * (L.pedD * 0.5 + 0.046 * S));
    animGroup.add(archMesh);
  }
  archGeo.dispose();

  // Mount Front Runic Sigil & Back Rose-Window Medallion Decals
  mountSurfaceDecal('altar_front_rune_sigil', frontNiche, matRuneDecal, [nicheW * 0.56, nicheH * 0.62], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.036 * S,
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  mountSurfaceDecal('altar_back_rose_medallion', backNiche, matRoseDecal, [nicheH * 0.58, nicheH * 0.58], {
    face: '-z',
    shape: 'circle',
    insideRecess: true,
    recessDepth: 0.036 * S,
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Side Wrought-Iron Tie Rings (+X and -X flanks)
  const sideRingGeo = new THREE.TorusGeometry(0.056 * S, 0.013 * S, 8, 16);
  const sideMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.088 * S, 0.088 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const sMount = makeMesh(`altar_side_mount_${sx > 0 ? 'l' : 'r'}`, sideMountGeo, matIron);
    sMount.position.set(sx * (L.pedW * 0.5 + 0.008 * S), L.daisTopY + L.pedH * 0.56, 0);
    animGroup.add(sMount);

    const sRing = makeMesh(`altar_side_ring_${sx > 0 ? 'l' : 'r'}`, sideRingGeo, matBrass);
    sRing.rotation.y = Math.PI * 0.5;
    sRing.position.set(sx * (L.pedW * 0.5 + 0.036 * S), L.daisTopY + L.pedH * 0.52, 0);
    animGroup.add(sRing);
  }
  sideRingGeo.dispose();
  sideMountGeo.dispose();

  // 3. Hollow Blood Basin Altar Tabletop (Top-Down Hero Detail)
  const tableGeo = makeRecessedPanel(L.tableW, L.tableH, L.tableD, L.basinBorder, L.basinDepth, 0.018 * S, { upAxis: '+y' });
  const tableMesh = markNamedPart(makeMesh('altar_basin_table', tableGeo, matStone));
  tableMesh.position.set(0, L.pedTopY + L.tableH * 0.5, 0);
  animGroup.add(tableMesh);
  tableGeo.dispose();

  // Glossy Crimson Blood Pool inside Hollow Basin
  const poolW = L.tableW - L.basinBorder * 2.12;
  const poolD = L.tableD - L.basinBorder * 2.12;
  const poolH = 0.038 * S;
  const poolGeo = makeRoundedBox(poolW, poolH, poolD, 0.012 * S, 1, 2.2);
  const poolMesh = markNamedPart(makeMesh('altar_blood_pool', poolGeo, matBlood, false));
  poolMesh.position.set(0, L.basinFloorY + poolH * 0.5 + 0.018 * S, 0);
  animGroup.add(poolMesh);
  poolGeo.dispose();

  // 4 Sculpted Gothic Horned Corner Finials on Tabletop
  const hornPts = [
    [-0.045 * S, 0],
    [0.045 * S, 0],
    [0.056 * S, 0.07 * S],
    [0.022 * S, 0.145 * S],
    [0, 0.175 * S],
    [-0.028 * S, 0.125 * S],
    [-0.042 * S, 0.055 * S]
  ];
  const finialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hornPts, 0.058 * S, 0.009 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fin = makeMesh(`altar_corner_finial_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, finialGeo, matIron);
      fin.position.set(sx * (L.tableW * 0.5 - 0.042 * S), L.tableTopY - 0.018 * S, sz * (L.tableD * 0.5 - 0.042 * S));
      fin.rotation.y = Math.atan2(sx, sz);
      animGroup.add(fin);
    }
  }
  finialGeo.dispose();

  // Asymmetric Crimson Ritual Runner Cloth (draped off-center on right front edge)
  const runnerGeo = makeSubdividedSheet(0.26 * S, 0.48 * S, 0.014 * S, {
    segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.86, curveZ: 0.018 * S, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
  });
  const runnerMesh = markNamedPart(makeMesh('altar_ritual_runner', runnerGeo, matCloth));
  runnerMesh.position.set(-L.tableW * 0.24, L.tableTopY - 0.012 * S, L.tableD * 0.5 + 0.010 * S);
  animGroup.add(runnerMesh);
  runnerGeo.dispose();

  const runnerTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.268 * S, 0.022 * S, 0.028 * S, 0.006 * S, 1, 2.8));
  const runnerTrim = makeMesh('altar_runner_bar', runnerTrimGeo, matBrass);
  runnerTrim.position.set(-L.tableW * 0.24, L.tableTopY - 0.014 * S, L.tableD * 0.5 + 0.010 * S);
  animGroup.add(runnerTrim);
  runnerTrimGeo.dispose();

  // Asymmetric Ritual Blood Chalice sitting on the left front rim
  const chalicePairs = [
    [0, 0],
    [0.056 * S, 0],
    [0.052 * S, 0.018 * S],
    [0.020 * S, 0.042 * S],
    [0.016 * S, 0.095 * S],
    [0.026 * S, 0.115 * S],
    [0.018 * S, 0.132 * S],
    [0.058 * S, 0.168 * S],
    [0.068 * S, 0.228 * S],
    [0.056 * S, 0.232 * S],
    [0.046 * S, 0.180 * S],
    [0, 0.172 * S]
  ];
  const chaliceGeo = bakeConvexEdgeHighlight(makeLatheProfile(chalicePairs, 16));
  const chaliceMesh = markNamedPart(makeMesh('altar_blood_chalice', chaliceGeo, matBrass));
  chaliceMesh.position.set(L.tableW * 0.30, L.tableTopY - 0.008 * S, L.tableD * 0.31);
  chaliceMesh.rotation.y = 0.35;
  animGroup.add(chaliceMesh);
  chaliceGeo.dispose();

  const chalicePoolGeo = new THREE.CylinderGeometry(0.050 * S, 0.042 * S, 0.014 * S, 14);
  const chalicePool = makeMesh('altar_chalice_blood', chalicePoolGeo, matBlood, false);
  chalicePool.position.set(L.tableW * 0.30, L.tableTopY + 0.204 * S, L.tableD * 0.31);
  animGroup.add(chalicePool);
  chalicePoolGeo.dispose();

  // Helper to build tapered wax candle + glowing flame
  const addCandleAt = (prefix, parent, cx, cy, cz, heightM, rCandle) => {
    const tiltX = (rand() - 0.5) * 0.08;
    const tiltZ = (rand() - 0.5) * 0.08;
    const cPairs = [
      [0, 0],
      [rCandle * 1.08, 0],
      [rCandle * 1.02, heightM * 0.5],
      [rCandle * 0.92, heightM * 0.92],
      [rCandle * 0.72, heightM],
      [0, heightM * 0.96]
    ];
    const cGeo = makeLatheProfile(cPairs, 12);
    const cMesh = makeMesh(`${prefix}_wax`, cGeo, matWax);
    cMesh.position.set(cx, cy - 0.008 * S, cz);
    cMesh.rotation.set(tiltX, 0, tiltZ);
    parent.add(cMesh);
    cGeo.dispose();

    const fGeo = makeSmoothBlob(rCandle * 0.62, {
      wSeg: 8, hSeg: 6, amp: 0.06, freq: 2.0, scaleX: 0.72, scaleY: 1.85, scaleZ: 0.72, seed: Math.floor(rand() * 99) + 1
    });
    const fMesh = makeMesh(`${prefix}_flame`, fGeo, matFlame, false);
    fMesh.position.set(cx - Math.sin(tiltZ) * heightM, cy + heightM + rCandle * 0.75, cz + Math.sin(tiltX) * heightM);
    parent.add(fMesh);
    fGeo.dispose();
  };

  // 4. Structure Knob 1: Candelabra Tier
  if (candelabraTier === 'twin_sconces') {
    const cupPairs = [
      [0, 0],
      [0.065 * S, 0],
      [0.056 * S, 0.024 * S],
      [0.022 * S, 0.058 * S],
      [0.020 * S, 0.135 * S],
      [0.062 * S, 0.165 * S],
      [0.052 * S, 0.174 * S],
      [0, 0.160 * S]
    ];
    const sconceGeo = bakeConvexEdgeHighlight(makeLatheProfile(cupPairs, 14));
    for (const sx of [-1, 1]) {
      const sxPos = sx * (L.tableW * 0.39);
      const szPos = -L.tableD * 0.28;
      const sconce = makeMesh(`altar_sconce_${sx > 0 ? 'l' : 'r'}`, sconceGeo, matIron);
      sconce.position.set(sxPos, L.tableTopY - 0.008 * S, szPos);
      animGroup.add(sconce);
      addCandleAt(`altar_sconce_candle_${sx > 0 ? 'l' : 'r'}`, animGroup, sxPos, L.tableTopY + 0.160 * S, szPos, 0.17 * S, 0.024 * S);
    }
    sconceGeo.dispose();
  } else if (candelabraTier === 'grand_candelabra') {
    const standH = L.pedH + L.tableH + 0.34 * S;
    const standPairs = [
      [0, 0],
      [0.145 * S, 0],
      [0.125 * S, 0.045 * S],
      [0.055 * S, 0.12 * S],
      [0.032 * S, 0.24 * S],
      [0.048 * S, standH * 0.45],
      [0.028 * S, standH * 0.55],
      [0.024 * S, standH * 0.90],
      [0.068 * S, standH],
      [0.056 * S, standH + 0.014 * S],
      [0, standH - 0.005 * S]
    ];
    const standGeo = bakeConvexEdgeHighlight(makeLatheProfile(standPairs, 14));
    const dishPairs = [
      [0, 0],
      [0.048 * S, 0.010 * S],
      [0.054 * S, 0.024 * S],
      [0.042 * S, 0.026 * S],
      [0, 0.012 * S]
    ];
    const dishGeo = bakeConvexEdgeHighlight(makeLatheProfile(dishPairs, 12));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const standX = sx * (L.pedW * 0.5 + 0.19 * S);
      const standZ = -0.14 * S;
      const baseY = L.dais1H;

      const stand = markNamedPart(makeMesh(`altar_candelabra_${tag}`, standGeo, matIron));
      stand.position.set(standX, baseY - 0.008 * S, standZ);
      animGroup.add(stand);

      const topY = baseY + standH;
      addCandleAt(`altar_cand_center_${tag}`, animGroup, standX, topY, standZ, 0.21 * S, 0.025 * S);

      for (const armDir of [-1, 1]) {
        const armZ = standZ + armDir * 0.165 * S;
        const armY = topY - 0.065 * S;
        const armGeo = makeTaperedTube([
          [standX, topY - 0.22 * S, standZ],
          [standX, topY - 0.16 * S, standZ + armDir * 0.11 * S],
          [standX, armY - 0.01 * S, armZ]
        ], [0.015 * S, 0.012 * S, 0.013 * S], 10, 8);
        const armMesh = makeMesh(`altar_cand_arm_${tag}_${armDir > 0 ? 'f' : 'b'}`, armGeo, matIron);
        animGroup.add(armMesh);
        armGeo.dispose();

        const dish = makeMesh(`altar_cand_dish_${tag}_${armDir > 0 ? 'f' : 'b'}`, dishGeo, matBrass);
        dish.position.set(standX, armY - 0.008 * S, armZ);
        animGroup.add(dish);

        addCandleAt(`altar_cand_side_${tag}_${armDir > 0 ? 'f' : 'b'}`, animGroup, standX, armY + 0.014 * S, armZ, 0.15 * S, 0.021 * S);
      }

      // Wrought-iron chain strut bridging candelabra to altar side ring
      makeStrutBetween(
        `altar_cand_chain_${tag}`,
        [sx * (L.pedW * 0.5 + 0.028 * S), L.daisTopY + L.pedH * 0.52, 0],
        [standX, baseY + standH * 0.50, standZ],
        [0.014 * S, 0.014 * S],
        matIron,
        { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
      );
    }
    standGeo.dispose();
    dishGeo.dispose();
  }

  // 5. Structure Knob 2: Levitating Blood Crystal Relic & Gothic Reliquary Cradle
  if (hasRitualRelic) {
    const archSpan = 0.24 * S;
    for (const sx of [-1, 1]) {
      const ribGeo = makeTaperedTube([
        [sx * archSpan, L.tableTopY - 0.025 * S, -L.tableD * 0.34],
        [sx * (archSpan + 0.055 * S), L.tableTopY + 0.24 * S, -L.tableD * 0.30],
        [sx * 0.075 * S, L.relicY + 0.22 * S, -0.05 * S],
        [0, L.relicY + 0.28 * S, -0.02 * S]
      ], [0.024 * S, 0.019 * S, 0.015 * S, 0.012 * S], 12, 8);
      const rib = makeMesh(`altar_relic_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matIron);
      animGroup.add(rib);
      ribGeo.dispose();
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.relicY, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.025, bobHz: 0.75 }
    }));

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.115 * S, 0)));
    crystalGeo.scale(0.76, 1.48, 0.76);
    const crystalMesh = markNamedPart(makeMesh('altar_blood_crystal', crystalGeo, matCrystal, false));
    crystalMesh.userData.allowFloat = true;
    corePivot.add(crystalMesh);
    crystalGeo.dispose();

    const halo1Geo = new THREE.TorusGeometry(0.175 * S, 0.010 * S, 8, 24);
    const halo1 = makeMesh('altar_relic_halo_outer', halo1Geo, matBrass, false);
    halo1.rotation.set(Math.PI * 0.34, 0.22, 0.35);
    halo1.userData.allowFloat = true;
    corePivot.add(halo1);
    halo1Geo.dispose();

    const halo2Geo = new THREE.TorusGeometry(0.140 * S, 0.008 * S, 8, 20);
    const halo2 = makeMesh('altar_relic_halo_inner', halo2Geo, matIron, false);
    halo2.rotation.set(-Math.PI * 0.28, -0.45, -0.25);
    halo2.userData.allowFloat = true;
    corePivot.add(halo2);
    halo2Geo.dispose();
  }

  rivetGeo.dispose();

  // 6. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.tableTopY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tome', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.basinFloorY + 0.045 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, 0, L.dais1D * 0.5 + 0.22 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([dais1Mesh, dais2Mesh, pedMesh], {
    name: 'col_altar_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(tableMesh, {
    name: 'col_altar_table',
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