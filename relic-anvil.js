// Asset: relic_anvil | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'relic_anvil',
  name: 'Relic Anvil',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'customizable_colorway', 'night_glow'],
  sceneTags: ['anvil', 'relic', 'forge', 'blacksmith', 'crafting', 'rune', 'fantasy', 'dungeon'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the hardened anvil face for placing blades, ingots, or forging items',
    slot_1: 'Anvil heel hardy socket for specialized smithing tools or small props',
    vfx_emitter: 'Central relic hearth core for forge sparks, embers, or arcane status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'dwarven_obsidian',
      options: ['dwarven_obsidian', 'sunforged_bronze', 'frostiron_relic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    anvilWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.76,
      max: 1.24,
      step: 0.04
    },
    hasForgeTools: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasRunePylons: {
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
      label: 'Dwarven Obsidian Relic Anvil',
      values: {
        colorway: 'dwarven_obsidian',
        accentColor: '',
        anvilWidth: 0.96,
        hasForgeTools: true,
        hasRunePylons: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Field Anvil',
      values: {
        colorway: 'frostiron_relic',
        accentColor: '',
        anvilWidth: 0.76,
        hasForgeTools: false,
        hasRunePylons: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Sunforged Master Anvil',
      values: {
        colorway: 'sunforged_bronze',
        accentColor: '',
        anvilWidth: 1.24,
        hasForgeTools: true,
        hasRunePylons: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Ignited Ember Relic Anvil',
      values: {
        colorway: 'dwarven_obsidian',
        accentColor: '#FF9E2C',
        anvilWidth: 1.00,
        hasForgeTools: true,
        hasRunePylons: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Frostiron Smithing Station',
      values: {
        colorway: 'frostiron_relic',
        accentColor: '#00E5FF',
        anvilWidth: 1.12,
        hasForgeTools: true,
        hasRunePylons: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'forge_bellows_hearth',
    'blacksmith_weapon_rack',
    'glowing_ingot_crate',
    'runic_grindstone_wheel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['dwarven_obsidian', 'sunforged_bronze', 'frostiron_relic'], 'dwarven_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const anvilWidth = clamp(options.anvilWidth, 0.76, 1.24, 0.96);
  const hasForgeTools = options.hasForgeTools !== undefined ? Boolean(options.hasForgeTools) : true;
  const hasRunePylons = options.hasRunePylons !== undefined ? Boolean(options.hasRunePylons) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, anvilWidth, hasForgeTools, hasRunePylons, nightMode, scale: scaleVal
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
    dwarven_obsidian: {
      stone: '#5E6572',
      wood: '#6E4726',
      iron: '#363D47',
      steel: '#AEB9C7',
      brass: '#D4A24C',
      leather: '#5A3A22',
      water: '#2F6F8F',
      rune: '#FF9E2C'
    },
    sunforged_bronze: {
      stone: '#7C7468',
      wood: '#8C5B34',
      iron: '#4A433D',
      steel: '#C7BFA8',
      brass: '#E2B14C',
      leather: '#6B3E26',
      water: '#367A8C',
      rune: '#FF5E3A'
    },
    frostiron_relic: {
      stone: '#6B7A8C',
      wood: '#5A4A3E',
      iron: '#3D4B5C',
      steel: '#C6D4E2',
      brass: '#B7C5D6',
      leather: '#433834',
      water: '#2E86AB',
      rune: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.dwarven_obsidian;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const slabH = 0.085 * S;
  const slabW = Math.max(0.84 * S, anvilWidth * 0.88 * S);
  const slabD = 0.64 * S;
  const blockW = slabW * 0.74;
  const blockH = 0.38 * S;
  const blockD = slabD * 0.72;
  const blockY = slabH + blockH * 0.5;
  const footY = slabH + blockH;
  const footW = anvilWidth * 0.52 * S;
  const footH = 0.075 * S;
  const footD = 0.30 * S;
  const waistH = 0.145 * S;
  const waistW = footW * 0.68;
  const waistD = footD * 0.66;
  const waistY = footY + footH + waistH * 0.5;
  const faceW = anvilWidth * 0.50 * S;
  const faceH = 0.135 * S;
  const faceD = 0.28 * S;
  const faceY = footY + footH + waistH + faceH * 0.5;
  const faceTopY = faceY + faceH * 0.5;
  const hornLen = anvilWidth * 0.34 * S;
  const heelLen = anvilWidth * 0.20 * S;
  const rHornBase = faceH * 0.44;
  const rRivet = 0.013 * S;
  const rCrystal = 0.044 * S;
  const rBucketBot = 0.125 * S;
  const rBucketTop = 0.155 * S;
  const bucketH = 0.29 * S;
  const bucketX = slabW * 0.5 + rBucketTop + 0.024 * S;
  const bucketZ = 0.06 * S;
  const smoothness = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S, slabH, slabW, slabD, blockW, blockH, blockD, blockY,
    footY, footW, footH, footD, waistH, waistW, waistD, waistY,
    faceW, faceH, faceD, faceY, faceTopY, hornLen, heelLen,
    rHornBase, rRivet, rCrystal, rBucketBot, rBucketTop, bucketH,
    bucketX, bucketZ, smoothness
  });

  const matStone = makeMat('mat_anvil_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matWood = makeMat('mat_anvil_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_anvil_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_anvil_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_anvil_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_anvil_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.70, metalness: 0.02,
    microTexture: true, microKind: 'leather'
  });
  const matWater = makeMat('mat_anvil_water', 'glass_clear', {
    color: pal.water, roughness: 0.12, metalness: 0.12
  });
  const matRune = makeMat('mat_anvil_rune', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.14,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matTopRuneDecal = makeCanvasDecal('mat_anvil_top_rune_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.44;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.72, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rOuter * 0.72, cy + Math.sin(a) * rOuter * 0.72);
      ctx2d.lineTo(cx + Math.cos(a) * rOuter, cy + Math.sin(a) * rOuter);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = runeHex;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - rOuter * 0.42);
    ctx2d.lineTo(cx + rOuter * 0.30, cy);
    ctx2d.lineTo(cx, cy + rOuter * 0.42);
    ctx2d.lineTo(cx - rOuter * 0.30, cy);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.14, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    size: 256, clipCircle: true, roughness: 0.24, metalness: 0.35,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.25 : 0.18,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.18,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const matPlaqueDecal = makeCanvasDecal('mat_anvil_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2F36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 4;
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - 56, cy - 12);
    ctx2d.lineTo(cx + 56, cy - 12);
    ctx2d.lineTo(cx + 34, cy + 16);
    ctx2d.lineTo(cx - 34, cy + 16);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(cx, cy - 18, 10, 0, Math.PI * 2);
    ctx2d.stroke();
  }, {
    width: 256, height: 128, roughness: 0.36, metalness: 0.30,
    emissive: runeHex, emissiveIntensity: nightMode ? 0.65 : 0.08,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.08,
    nightEmissive: runeHex, nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.dwarven_obsidian;
    const gHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_anvil_stone) matByName.mat_anvil_stone.color.set(p.stone);
    if (matByName.mat_anvil_wood) matByName.mat_anvil_wood.color.set(p.wood);
    if (matByName.mat_anvil_iron) matByName.mat_anvil_iron.color.set(p.iron);
    if (matByName.mat_anvil_steel) matByName.mat_anvil_steel.color.set(p.steel);
    if (matByName.mat_anvil_brass) matByName.mat_anvil_brass.color.set(p.brass);
    if (matByName.mat_anvil_leather) matByName.mat_anvil_leather.color.set(p.leather);
    if (matByName.mat_anvil_water) matByName.mat_anvil_water.color.set(p.water);
    if (matByName.mat_anvil_rune) {
      matByName.mat_anvil_rune.color.set(gHex);
      setDayEmissive(matByName.mat_anvil_rune, gHex, 0.22);
      setNightEmissive(matByName.mat_anvil_rune, gHex, 1.45);
    }
    if (matByName.mat_anvil_top_rune_decal) {
      setDayEmissive(matByName.mat_anvil_top_rune_decal, gHex, 0.18);
      setNightEmissive(matByName.mat_anvil_top_rune_decal, gHex, 1.25);
    }
    if (matByName.mat_anvil_plaque_decal) {
      setDayEmissive(matByName.mat_anvil_plaque_decal, gHex, 0.08);
      setNightEmissive(matByName.mat_anvil_plaque_decal, gHex, 0.65);
    }
  });

  // ---- 1. Stepped Octagonal Stone Foundation Plinth ----
  const sw = L.slabW * 0.5;
  const sd = L.slabD * 0.5;
  const ch = 0.095 * S;
  const slabPts = [
    [-sw + ch, -sd], [sw - ch, -sd], [sw, -sd + ch], [sw, sd - ch],
    [sw - ch, sd], [-sw + ch, sd], [-sw, sd - ch], [-sw, -sd + ch]
  ];
  const slabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(slabPts, L.slabH, 0.014 * S, {
    axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const slabMesh = markNamedPart(makeMesh('anvil_stone_slab', slabGeo, matStone));
  slabMesh.position.set(0, L.slabH * 0.5, 0);
  animGroup.add(slabMesh);
  slabGeo.dispose();

  // ---- 2. Heavy Timber-Core Pedestal Block + Iron Hoops & Corner Brackets ----
  const blockGeo = makeRoundedBox(L.blockW, L.blockH, L.blockD, 0.022 * S, {
    segments: 2, smoothness: L.smoothness, taper: 0.90, taperAnchor: 'bottom'
  });
  const blockMesh = markNamedPart(makeMesh('anvil_timber_block', blockGeo, matWood));
  blockMesh.position.set(0, L.blockY, 0);
  animGroup.add(blockMesh);
  blockGeo.dispose();

  const hoopGeoBot = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW * 1.03, 0.044 * S, L.blockD * 1.03, 0.010 * S, 1, 2.8));
  const hoopBot = markNamedPart(makeMesh('plinth_iron_hoop_bot', hoopGeoBot, matIron));
  hoopBot.position.set(0, L.slabH + L.blockH * 0.20, 0);
  animGroup.add(hoopBot);
  hoopGeoBot.dispose();

  const hoopGeoTop = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW * 0.96, 0.044 * S, L.blockD * 0.96, 0.010 * S, 1, 2.8));
  const hoopTop = markNamedPart(makeMesh('plinth_iron_hoop_top', hoopGeoTop, matIron));
  hoopTop.position.set(0, L.slabH + L.blockH * 0.80, 0);
  animGroup.add(hoopTop);
  hoopGeoTop.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.blockH * 0.92, 0.052 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const brk = makeMesh(`plinth_corner_bracket_${tag}`, bracketGeo, matBrass);
      brk.position.set(sx * (L.blockW * 0.465), L.blockY, sz * (L.blockD * 0.465));
      animGroup.add(brk);

      for (const [ryIdx, ryFrac] of [[1, 0.20], [2, 0.80]]) {
        const riv = makeMesh(`plinth_rivet_${tag}_${ryIdx}`, rivetGeo, matBrass);
        riv.position.set(
          sx * (L.blockW * 0.485),
          L.slabH + L.blockH * ryFrac,
          sz * (L.blockD * 0.505)
        );
        animGroup.add(riv);
      }
    }
  }
  bracketGeo.dispose();

  // ---- 3. Front Recessed Arcane Hearth Alcove + Spinning Relic Core ----
  const hearthBayW = L.blockW * 0.36;
  const hearthBayH = L.blockH * 0.46;
  const hearthBayD = 0.068 * S;
  const hearthGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    hearthBayW, hearthBayH, hearthBayD, 0.028 * S, hearthBayD * 0.65, 0.008 * S, { face: '+z' }
  ));
  const hearthBay = markNamedPart(makeMesh('anvil_hearth_alcove', hearthGeo, matBrass));
  hearthBay.position.set(0, L.blockY, L.blockD * 0.5 + 0.008 * S);
  animGroup.add(hearthBay);
  hearthGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.blockY, L.blockD * 0.5 + 0.016 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.85 }
  }));
  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCrystal, 0)));
  const coreCrystal = markNamedPart(makeMesh('relic_hearth_crystal', coreCrystalGeo, matRune, false));
  coreCrystal.scale.set(0.76, 1.35, 0.76);
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  const coreRingGeo = new THREE.TorusGeometry(L.rCrystal * 1.18, 0.008 * S, 8, lodSeg(16, 12));
  const coreRing = makeMesh('relic_hearth_ring', coreRingGeo, matBrass);
  coreRing.rotation.x = Math.PI * 0.5;
  corePivot.add(coreRing);
  coreRingGeo.dispose();

  // Rear rune crest plaque for back_34 visual storytelling
  const backPlaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW * 0.42, L.blockH * 0.36, 0.024 * S, 0.008 * S, 1, 2.8));
  const backPlaqueFrame = markNamedPart(makeMesh('plinth_back_plaque_frame', backPlaqueFrameGeo, matIron));
  backPlaqueFrame.position.set(0, L.blockY, -L.blockD * 0.5 - 0.006 * S);
  animGroup.add(backPlaqueFrame);
  backPlaqueFrameGeo.dispose();

  mountSurfaceDecal('plinth_back_rune_decal', backPlaqueFrame, matPlaqueDecal, [L.blockW * 0.35, L.blockH * 0.27], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // ---- 4. Hero Forged Relic Anvil Body (Foot -> Sculpted Waist -> Face -> Horn -> Heel) ----
  const anvilFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, L.footD, 0.016 * S, {
    segments: 2, smoothness: L.smoothness, taper: 0.82, taperAnchor: 'bottom'
  }));
  const anvilFoot = markNamedPart(makeMesh('anvil_forged_foot', anvilFootGeo, matIron));
  anvilFoot.position.set(0, L.footY + L.footH * 0.5 - 0.012 * S, 0);
  animGroup.add(anvilFoot);
  anvilFootGeo.dispose();

  // 4 heavy hold-down clamps securing the anvil foot to the timber pedestal
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.044 * S, 0.068 * S, 0.009 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const clp = makeMesh(`anvil_clamp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, clampGeo, matBrass);
      clp.position.set(sx * (L.footW * 0.42), L.footY + 0.014 * S, sz * (L.footD * 0.46));
      animGroup.add(clp);
    }
  }
  clampGeo.dispose();

  // Hourglass sculpted waist via beveled extrude profile
  const ww = L.waistW * 0.5;
  const wh = L.waistH * 0.5 + 0.014 * S;
  const waistPts = [
    [-ww * 1.18, -wh], [ww * 1.18, -wh],
    [ww * 0.84, 0], [ww * 1.12, wh],
    [-ww * 1.12, wh], [-ww * 0.84, 0]
  ];
  const waistGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(waistPts, L.waistD, 0.014 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const waistMesh = markNamedPart(makeMesh('anvil_sculpted_waist', waistGeo, matIron));
  waistMesh.position.set(0, L.waistY, 0);
  animGroup.add(waistMesh);
  waistGeo.dispose();

  // Front & back glowing waist rune inlay bars
  const waistRuneGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.waistW * 0.72, 0.022 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  for (const sz of [-1, 1]) {
    const strip = makeMesh(`anvil_waist_rune_${sz > 0 ? 'f' : 'b'}`, waistRuneGeo, matRune, false);
    strip.position.set(0, L.waistY, sz * (L.waistD * 0.5 + 0.008 * S));
    animGroup.add(strip);
  }
  waistRuneGeo.dispose();

  // Main hardened steel striking face / crown table
  const faceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.faceW, L.faceH, L.faceD, 0.018 * S, {
    segments: 2, smoothness: L.smoothness, taper: 1.06, taperAnchor: 'bottom'
  }));
  const faceMesh = markNamedPart(makeMesh('anvil_striking_face', faceGeo, matSteel));
  faceMesh.position.set(0, L.faceY, 0);
  animGroup.add(faceMesh);
  faceGeo.dispose();

  // Gilded side trim ledges flanking the anvil crown
  const sideTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.faceW * 0.88, 0.026 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  for (const sz of [-1, 1]) {
    const trim = makeMesh(`anvil_face_trim_${sz > 0 ? 'f' : 'b'}`, sideTrimGeo, matBrass);
    trim.position.set(0, L.faceY - L.faceH * 0.24, sz * (L.faceD * 0.5 + 0.006 * S));
    animGroup.add(trim);
  }
  sideTrimGeo.dispose();

  // Top-down rune seal decal on anvil striking face
  const topRuneDiam = Math.min(L.faceW * 0.52, L.faceD * 0.78);
  mountSurfaceDecal('anvil_top_rune_decal', faceMesh, matTopRuneDecal, [topRuneDiam, topRuneDiam], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Stepped horn collar + watertight conical tapered horn (+X)
  const hornStepW = 0.085 * S;
  const hornStepGeo = bakeConvexEdgeHighlight(makeRoundedBox(hornStepW, L.faceH * 0.82, L.faceD * 0.82, 0.014 * S, 2, L.smoothness));
  const hornStep = markNamedPart(makeMesh('anvil_horn_step', hornStepGeo, matIron));
  hornStep.position.set(L.faceW * 0.5 + hornStepW * 0.35, L.faceY - L.faceH * 0.06, 0);
  animGroup.add(hornStep);
  hornStepGeo.dispose();

  const hornPts = [
    [0, 0],
    [L.rHornBase * 1.05, 0],
    [L.rHornBase * 0.92, L.hornLen * 0.28],
    [L.rHornBase * 0.60, L.hornLen * 0.66],
    [L.rHornBase * 0.24, L.hornLen * 0.94],
    [0, L.hornLen]
  ];
  const hornGeo = bakeConvexEdgeHighlight(makeLatheProfile(hornPts, lodSeg(16, 12), [1.0, 1.0, 0.86], 42));
  const hornMesh = markNamedPart(makeMesh('anvil_tapered_horn', hornGeo, matSteel));
  hornMesh.rotation.z = -Math.PI * 0.5;
  hornMesh.position.set(L.faceW * 0.5 + hornStepW * 0.55, L.faceY - L.faceH * 0.04, 0);
  animGroup.add(hornMesh);
  hornGeo.dispose();

  // Cantilevered beveled heel (-X) + underside gusset strut + hardy/pritchel sockets
  const heelPts = [
    [0, L.faceH * 0.5],
    [-L.heelLen, L.faceH * 0.5],
    [-L.heelLen * 0.94, L.faceH * 0.05],
    [-L.heelLen * 0.42, -L.faceH * 0.42],
    [0, -L.faceH * 0.48]
  ];
  const heelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(heelPts, L.faceD * 0.88, 0.014 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const heelMesh = markNamedPart(makeMesh('anvil_beveled_heel', heelGeo, matIron));
  heelMesh.position.set(-L.faceW * 0.5 + 0.018 * S, L.faceY, 0);
  animGroup.add(heelMesh);
  heelGeo.dispose();

  const heelStrut = makeStrutBetween(
    'anvil_heel_gusset',
    [-L.waistW * 0.36, L.waistY - 0.02 * S, 0],
    [-L.faceW * 0.5 - L.heelLen * 0.46, L.faceY - L.faceH * 0.14, 0],
    [0.026 * S, 0.022 * S],
    matIron,
    { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  );
  markNamedPart(heelStrut);

  const hardyRimGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.064 * S, 0.024 * S, 0.064 * S, 0.014 * S, 0.018 * S, 0.005 * S, { upAxis: '+y' }));
  const hardyRim = makeMesh('anvil_hardy_socket', hardyRimGeo, matBrass);
  hardyRim.position.set(-L.faceW * 0.5 - L.heelLen * 0.44, L.faceTopY + 0.006 * S, 0);
  animGroup.add(hardyRim);
  hardyRimGeo.dispose();

  const pritchelGeo = new THREE.TorusGeometry(0.018 * S, 0.006 * S, 8, 12);
  const pritchelRim = makeMesh('anvil_pritchel_rim', pritchelGeo, matBrass);
  pritchelRim.rotation.x = Math.PI * 0.5;
  pritchelRim.position.set(-L.faceW * 0.5 - L.heelLen * 0.76, L.faceTopY + 0.004 * S, 0);
  animGroup.add(pritchelRim);
  pritchelGeo.dispose();

  // ---- 5. Structure Knob 1: Twin Rear Corner Rune Pylons ----
  if (hasRunePylons) {
    const pylonH = 0.36 * S;
    const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, pylonH, 0.105 * S, 0.014 * S, {
      segments: 1, smoothness: 2.5, taper: 0.76, taperAnchor: 'bottom'
    }));
    const pylonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.028 * S, 0.115 * S, 0.008 * S, 1, 2.8));
    const pylonGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
    const pylonRingGeo = new THREE.TorusGeometry(0.048 * S, 0.008 * S, 8, 14);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const px = sx * (L.slabW * 0.5 - 0.095 * S);
      const pz = -L.slabD * 0.5 + 0.095 * S;

      const pylon = markNamedPart(makeMesh(`rune_pylon_${sideTag}`, pylonGeo, matStone));
      pylon.position.set(px, L.slabH + pylonH * 0.5 - 0.012 * S, pz);
      pylon.rotation.z = sx * (-0.02 + (rand() - 0.5) * 0.02);
      animGroup.add(pylon);

      const cap = makeMesh(`rune_pylon_cap_${sideTag}`, pylonCapGeo, matBrass);
      cap.position.set(px, L.slabH + pylonH - 0.008 * S, pz);
      animGroup.add(cap);

      const gem = makeMesh(`rune_pylon_gem_${sideTag}`, pylonGemGeo, matRune, false);
      gem.position.set(px, L.slabH + pylonH + 0.032 * S, pz);
      gem.scale.set(0.82, 1.38, 0.82);
      animGroup.add(gem);

      const ring = makeMesh(`rune_pylon_ring_${sideTag}`, pylonRingGeo, matBrass);
      ring.position.set(px, L.slabH + pylonH + 0.032 * S, pz);
      ring.rotation.x = Math.PI * 0.35;
      ring.rotation.y = sx * 0.45;
      animGroup.add(ring);
    }
    pylonGeo.dispose();
    pylonCapGeo.dispose();
    pylonGemGeo.dispose();
    pylonRingGeo.dispose();
  }

  // ---- 6. Structure Knob 2: Side Tool Rack (Relic Hammer & Tongs) + Quench Bucket ----
  let bucketMesh = null;
  if (hasForgeTools) {
    const rackX = -L.blockW * 0.5 - 0.034 * S;
    const rackY = L.slabH + L.blockH * 0.62;
    const rackBar = makeStrutBetween(
      'tool_rack_bar',
      [rackX, rackY, -L.blockD * 0.34],
      [rackX, rackY, L.blockD * 0.34],
      0.012 * S,
      matIron,
      { embed: 0.01 * S, radialSeg: 8, parent: animGroup }
    );
    markNamedPart(rackBar);

    for (const [si, sz] of [[1, -L.blockD * 0.30], [2, L.blockD * 0.30]]) {
      makeStrutBetween(
        `tool_rack_arm_${si}`,
        [-L.blockW * 0.45, rackY, sz],
        [rackX, rackY, sz],
        0.011 * S,
        matIron,
        { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
      );
    }

    // Relic Forging Hammer hanging in the front slot of the side rack
    const hamZ = L.blockD * 0.14;
    const hamHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.068 * S, 0.125 * S, 0.012 * S, 1, 2.6));
    const hamHead = markNamedPart(makeMesh('forge_hammer_head', hamHeadGeo, matSteel));
    hamHead.position.set(rackX - 0.008 * S, rackY + 0.034 * S, hamZ);
    animGroup.add(hamHead);
    hamHeadGeo.dispose();

    const hamHandleGeo = makeTaperedTube(
      [[0, 0, 0], [0, -0.26 * S, 0]],
      [0.016 * S, 0.019 * S],
      8, 8, { profile: 'round' }
    );
    const hamHandle = makeMesh('forge_hammer_handle', hamHandleGeo, matWood);
    hamHandle.position.set(rackX - 0.008 * S, rackY + 0.02 * S, hamZ);
    animGroup.add(hamHandle);
    hamHandleGeo.dispose();

    const hamGripGeo = makeTaperedTube(
      [[0, -0.15 * S, 0], [0, -0.24 * S, 0]],
      [0.020 * S, 0.022 * S],
      6, 8, { profile: 'round' }
    );
    const hamGrip = makeMesh('forge_hammer_grip', hamGripGeo, matLeather);
    hamGrip.position.set(rackX - 0.008 * S, rackY + 0.02 * S, hamZ);
    animGroup.add(hamGrip);
    hamGripGeo.dispose();

    // Forging Tongs hanging in the rear slot of the side rack
    const tongZ = -L.blockD * 0.15;
    for (const [ti, dz] of [[1, -0.016 * S], [2, 0.016 * S]]) {
      makeStrutBetween(
        `forge_tongs_arm_${ti}`,
        [rackX - 0.008 * S, rackY + 0.065 * S, tongZ - dz * 0.6],
        [rackX - 0.008 * S, rackY - 0.24 * S, tongZ + dz * 1.4],
        0.008 * S,
        matIron,
        { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
      );
    }
    const tongPin = makeMesh('forge_tongs_rivet', rivetGeo, matBrass);
    tongPin.position.set(rackX - 0.008 * S, rackY + 0.015 * S, tongZ);
    animGroup.add(tongPin);

    // Floor-resting wooden quench bucket with iron hoops & glossy water surface (+X)
    const bSeg = lodSeg(16, 12);
    const bucketPts = [
      [0, 0],
      [L.rBucketBot, 0],
      [L.rBucketTop, L.bucketH],
      [L.rBucketTop - 0.022 * S, L.bucketH],
      [L.rBucketBot - 0.022 * S, 0.036 * S],
      [0, 0.036 * S]
    ];
    const bucketGeo = makeLatheProfile(bucketPts, bSeg, null, 38);
    bucketMesh = markNamedPart(makeMesh('quench_bucket_body', bucketGeo, matWood));
    bucketMesh.position.set(L.bucketX, 0, L.bucketZ);
    animGroup.add(bucketMesh);
    bucketGeo.dispose();

    for (const [hi, hyFrac, hr] of [[1, 0.26, L.rBucketBot * 1.07], [2, 0.78, L.rBucketTop * 0.99]]) {
      const bHoopGeo = new THREE.TorusGeometry(hr, 0.011 * S, 8, bSeg);
      const bHoop = makeMesh(`quench_bucket_hoop_${hi}`, bHoopGeo, matIron);
      bHoop.rotation.x = Math.PI * 0.5;
      bHoop.position.set(L.bucketX, L.bucketH * hyFrac, L.bucketZ);
      animGroup.add(bHoop);
      bHoopGeo.dispose();
    }

    const waterPts = [
      [0, 0],
      [L.rBucketTop - 0.024 * S, 0],
      [L.rBucketTop - 0.024 * S, 0.018 * S],
      [0, 0.018 * S]
    ];
    const waterGeo = makeLatheProfile(waterPts, bSeg);
    const waterMesh = markNamedPart(makeMesh('quench_bucket_water', waterGeo, matWater, false));
    waterMesh.position.set(L.bucketX, L.bucketH * 0.78, L.bucketZ);
    animGroup.add(waterMesh);
    waterGeo.dispose();
  }
  rivetGeo.dispose();

  // ---- 7. Sockets & Analytical Colliders ----
  addSocket('top_stack', animGroup, [0, L.faceTopY, 0], [0, 0, 0], {
    accepts: ['weapon_melee', 'tool', 'prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.faceW * 0.5 - L.heelLen * 0.44, L.faceTopY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('vfx_emitter', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });

  addAutoCollider([slabMesh, blockMesh], {
    name: 'col_anvil_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([faceMesh, hornMesh, heelMesh], {
    name: 'col_anvil_head',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (bucketMesh) {
    addAutoCollider(bucketMesh, {
      name: 'col_quench_bucket',
      type: 'capsule',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}