// Asset: purging_pool_basin | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | 4-View Studio Spec

export const meta = {
  id: 'purging_pool_basin',
  name: 'Purging Pool Basin',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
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
  affordances: ['placeable_floor', 'interactive_shrine', 'status_cleanse', 'customizable_colorway'],
  sceneTags: ['dungeon', 'basin', 'fountain', 'purging', 'ritual', 'shrine', 'arcane', 'water'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the purging pool surface for cleansing VFX or floating relic pickups',
    top_stack: 'Crown anchor above the basin for status beacons or arcane aura emitters',
    front_entry: 'Front kneeling/interaction approach point facing the carved rune plaque'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sanctuary_marble',
      options: ['sanctuary_marble', 'abyssal_obsidian', 'mossy_relic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    basinRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.44,
      max: 0.78,
      step: 0.04
    },
    hasSpoutPillar: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasFloatingSigil: {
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
      label: 'Sanctuary Purging Basin',
      values: {
        colorway: 'sanctuary_marble',
        accentColor: '',
        basinRadius: 0.58,
        hasSpoutPillar: true,
        hasFloatingSigil: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Crypt Font',
      values: {
        colorway: 'abyssal_obsidian',
        accentColor: '',
        basinRadius: 0.44,
        hasSpoutPillar: false,
        hasFloatingSigil: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Cathedral Basin',
      values: {
        colorway: 'sanctuary_marble',
        accentColor: '#FF9E2C',
        basinRadius: 0.76,
        hasSpoutPillar: true,
        hasFloatingSigil: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Abyssal Night Purge',
      values: {
        colorway: 'abyssal_obsidian',
        accentColor: '#00E5FF',
        basinRadius: 0.62,
        hasSpoutPillar: true,
        hasFloatingSigil: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Overgrown Relic Pool',
      values: {
        colorway: 'mossy_relic',
        accentColor: '#3FB950',
        basinRadius: 0.68,
        hasSpoutPillar: true,
        hasFloatingSigil: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'ritual_brazier_stand',
    'sanctuary_offering_pedestal',
    'carved_rune_obelisk',
    'dungeon_wall_sconce'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sanctuary_marble', 'abyssal_obsidian', 'mossy_relic'], 'sanctuary_marble');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const basinRadius = clamp(options.basinRadius, 0.44, 0.78, 0.58);
  const hasSpoutPillar = options.hasSpoutPillar !== undefined ? Boolean(options.hasSpoutPillar) : true;
  const hasFloatingSigil = options.hasFloatingSigil !== undefined ? Boolean(options.hasFloatingSigil) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, basinRadius, hasSpoutPillar, hasFloatingSigil, nightMode, scale: scaleVal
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
    sanctuary_marble: {
      stone: '#C6C2B8',
      stoneTrim: '#8E8B82',
      brass: '#D4A24C',
      iron: '#454C56',
      wax: '#FFF6E5',
      water: '#46D9F2',
      glow: '#00E5FF',
      flame: '#FF9E2C'
    },
    abyssal_obsidian: {
      stone: '#424752',
      stoneTrim: '#2D313B',
      brass: '#B88940',
      iron: '#252A33',
      wax: '#E8DFD1',
      water: '#38B8E8',
      glow: '#00E5FF',
      flame: '#FF7043'
    },
    mossy_relic: {
      stone: '#798276',
      stoneTrim: '#546152',
      brass: '#B5924E',
      iron: '#3B423D',
      wax: '#F5EBD6',
      water: '#4FD18B',
      glow: '#3FB950',
      flame: '#FFAE42'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sanctuary_marble;
  const glowHex = resolveHex(accentColor, pal.glow);
  const waterHex = resolveHex(accentColor, pal.water);

  const S = scaleVal;
  const rBasin = basinRadius * S;
  const rPlinth = rBasin * 1.16;
  const rPlinthTop = rBasin * 0.88;
  const rPedestalBase = rBasin * 0.56;
  const rPedestalWaist = rBasin * 0.34;
  const rInnerWall = rBasin * 0.82;
  const rWater = rInnerWall - 0.012 * S;
  const plinthBotH = 0.13 * S;
  const plinthTopH = 0.11 * S;
  const plinthH = plinthBotH + plinthTopH;
  const pedestalH = 0.44 * S;
  const bowlBotY = plinthH + pedestalH;
  const bowlH = 0.34 * S;
  const rimTopY = bowlBotY + bowlH;
  const basinFloorY = bowlBotY + 0.11 * S;
  const waterY = rimTopY - 0.065 * S;
  const pillarZ = -(rBasin + 0.14 * S);
  const pillarTopY = rimTopY + 0.52 * S;
  const sigilCenterY = rimTopY + 0.34 * S;

  const L = strictLayout({
    S,
    rBasin,
    rPlinth,
    rPlinthTop,
    rPedestalBase,
    rPedestalWaist,
    rInnerWall,
    rWater,
    plinthBotH,
    plinthTopH,
    plinthH,
    pedestalH,
    bowlBotY,
    bowlH,
    rimTopY,
    basinFloorY,
    waterY,
    pillarZ,
    pillarTopY,
    sigilCenterY,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matStone = makeMat('mat_basin_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matStoneTrim = makeMat('mat_basin_stone_trim', 'secondary_trim', {
    color: pal.stoneTrim,
    roughness: 0.80,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone'
  });
  const matBrass = makeMat('mat_basin_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_basin_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matWax = makeMat('mat_candle_wax', 'primary_surface', {
    color: pal.wax,
    roughness: 0.52,
    metalness: 0.02
  });
  const matWater = makeMat('mat_purging_water', 'glass_clear', {
    color: waterHex,
    roughness: 0.10,
    metalness: 0.14,
    transparent: true,
    opacity: 0.86,
    depthWrite: false,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.05 : 0.26,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.26,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.05,
    nightUseAccent: true,
    renderOrder: 2
  });
  registerMaterialEffect(matWater, {
    scrollUV: [0.015, 0.025],
    pulseHz: 0.55,
    pulseAmpRange: [0.88, 1.14]
  });

  const matCore = makeMat('mat_purging_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.16,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  registerMaterialEffect(matCore, {
    pulseHz: 0.8,
    pulseAmpRange: [0.85, 1.2]
  });

  const matFlame = makeMat('mat_candle_flame', 'emissive_core', {
    color: pal.flame,
    roughness: 0.14,
    metalness: 0.05,
    emissive: pal.flame,
    emissiveIntensity: nightMode ? 1.55 : 0.45,
    dayEmissive: pal.flame,
    dayEmissiveIntensity: 0.45,
    nightEmissive: pal.flame,
    nightEmissiveIntensity: 1.55
  });

  const matPoolRune = makeCanvasDecal('mat_pool_rune_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.31, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const x0 = cx + Math.cos(a) * w * 0.31;
      const y0 = cy + Math.sin(a) * w * 0.31;
      const x1 = cx + Math.cos(a) * w * 0.43;
      const y1 = cy + Math.sin(a) * w * 0.43;
      ctx2d.beginPath();
      ctx2d.moveTo(x0, y0);
      ctx2d.lineTo(x1, y1);
      ctx2d.stroke();
    }
    ctx2d.beginPath();
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      const px = cx + Math.cos(a) * w * 0.24;
      const py = cy + Math.sin(a) * w * 0.24;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.stroke();
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    transparent: true,
    roughness: 0.16,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.38,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.38,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true,
    renderOrder: 3
  });

  const matPlaqueDecal = makeCanvasDecal('mat_plaque_rune_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2D28B';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PURGE', w * 0.5, h * 0.52, w - 44);
  }, {
    width: 256,
    height: 128,
    roughness: 0.34,
    metalness: 0.28,
    transparent: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sanctuary_marble;
    const gHex = rHex(applied.accentColor, p.glow);
    const wHex = rHex(applied.accentColor, p.water);
    if (matByName.mat_basin_stone) matByName.mat_basin_stone.color.set(p.stone);
    if (matByName.mat_basin_stone_trim) matByName.mat_basin_stone_trim.color.set(p.stoneTrim);
    if (matByName.mat_basin_brass) matByName.mat_basin_brass.color.set(p.brass);
    if (matByName.mat_basin_iron) matByName.mat_basin_iron.color.set(p.iron);
    if (matByName.mat_candle_wax) matByName.mat_candle_wax.color.set(p.wax);
    if (matByName.mat_purging_water) {
      matByName.mat_purging_water.color.set(wHex);
      setDayEmissive(matByName.mat_purging_water, gHex, 0.26);
      setNightEmissive(matByName.mat_purging_water, gHex, 1.05);
    }
    if (matByName.mat_purging_core) {
      matByName.mat_purging_core.color.set(gHex);
      setDayEmissive(matByName.mat_purging_core, gHex, 0.32);
      setNightEmissive(matByName.mat_purging_core, gHex, 1.45);
    }
    if (matByName.mat_pool_rune_decal) {
      setDayEmissive(matByName.mat_pool_rune_decal, gHex, 0.38);
      setNightEmissive(matByName.mat_pool_rune_decal, gHex, 1.35);
    }
    if (matByName.mat_candle_flame) {
      matByName.mat_candle_flame.color.set(p.flame);
      setDayEmissive(matByName.mat_candle_flame, p.flame, 0.45);
      setNightEmissive(matByName.mat_candle_flame, p.flame, 1.55);
    }
  });

  // 1. Stepped Octagonal Stone Plinth
  const plinthBotGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.plinthBotH * 0.72],
    [L.rPlinth * 0.94, L.plinthBotH],
    [0, L.plinthBotH]
  ], 8)));
  const plinthBotMesh = markNamedPart(makeMesh('basin_plinth_lower', plinthBotGeo, matStone));
  plinthBotMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthBotMesh);
  plinthBotGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.plinthBotH - 0.010 * S],
    [L.rPlinthTop, L.plinthBotH - 0.010 * S],
    [L.rPlinthTop, L.plinthH - 0.022 * S],
    [L.rPlinthTop * 0.92, L.plinthH],
    [0, L.plinthH]
  ], 8)));
  const plinthTopMesh = markNamedPart(makeMesh('basin_plinth_upper', plinthTopGeo, matStoneTrim));
  plinthTopMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthTopMesh);
  plinthTopGeo.dispose();

  // 2. Sculpted Baluster Pedestal & Waist Collar
  const pedGeo = makeLatheProfile([
    [0, L.plinthH - 0.018 * S],
    [L.rPedestalBase, L.plinthH - 0.018 * S],
    [L.rPedestalBase * 0.92, L.plinthH + L.pedestalH * 0.14],
    [L.rPedestalWaist * 1.12, L.plinthH + L.pedestalH * 0.36],
    [L.rPedestalWaist, L.plinthH + L.pedestalH * 0.54],
    [L.rPedestalWaist * 1.18, L.plinthH + L.pedestalH * 0.78],
    [L.rPedestalBase * 0.96, L.bowlBotY + 0.025 * S],
    [0, L.bowlBotY + 0.025 * S]
  ], 16);
  const pedMesh = markNamedPart(makeMesh('basin_pedestal', pedGeo, matStone));
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const waistRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rPedestalWaist * 0.95, L.plinthH + L.pedestalH * 0.45],
    [L.rPedestalWaist * 1.18, L.plinthH + L.pedestalH * 0.47],
    [L.rPedestalWaist * 1.22, L.plinthH + L.pedestalH * 0.53],
    [L.rPedestalWaist * 1.18, L.plinthH + L.pedestalH * 0.59],
    [L.rPedestalWaist * 0.95, L.plinthH + L.pedestalH * 0.61]
  ], 16));
  const waistRing = markNamedPart(makeMesh('basin_pedestal_collar', waistRingGeo, matBrass));
  animGroup.add(waistRing);
  waistRingGeo.dispose();

  // 4 Cardinal Stone Buttress Ribs & Plinth Brackets
  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0],
    [0.14 * S, 0],
    [0.12 * S, L.pedestalH * 0.25],
    [0.06 * S, L.pedestalH * 0.62],
    [0.15 * S, L.pedestalH + 0.06 * S],
    [0, L.pedestalH + 0.06 * S]
  ], 0.072 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1 }));
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.plinthBotH * 0.78, 0.055 * S, 0.010 * S, 2, L.smoothness));

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2;
    const buttress = makeMesh(`basin_buttress_${i + 1}`, buttressGeo, matStoneTrim);
    buttress.position.set(
      Math.sin(ang) * (L.rPedestalWaist * 0.82),
      L.plinthH - 0.014 * S,
      Math.cos(ang) * (L.rPedestalWaist * 0.82)
    );
    buttress.rotation.y = ang;
    animGroup.add(buttress);

    const diagAng = ang + Math.PI / 4;
    const clampMesh = makeMesh(`plinth_clamp_${i + 1}`, clampGeo, matIron);
    clampMesh.position.set(
      Math.sin(diagAng) * (L.rPlinth * 0.92),
      L.plinthBotH * 0.42,
      Math.cos(diagAng) * (L.rPlinth * 0.92)
    );
    clampMesh.rotation.y = diagAng;
    animGroup.add(clampMesh);
  }
  buttressGeo.dispose();
  clampGeo.dispose();

  // 3. True Hollow Carved Stone Basin Bowl
  const bowlGeo = makeLatheProfile([
    [0, L.bowlBotY],
    [L.rBasin * 0.48, L.bowlBotY],
    [L.rBasin * 0.72, L.bowlBotY + L.bowlH * 0.22],
    [L.rBasin * 0.92, L.bowlBotY + L.bowlH * 0.58],
    [L.rBasin * 1.04, L.rimTopY - 0.065 * S],
    [L.rBasin * 1.06, L.rimTopY - 0.018 * S],
    [L.rBasin * 1.00, L.rimTopY],
    [L.rInnerWall + 0.025 * S, L.rimTopY],
    [L.rInnerWall, L.rimTopY - 0.024 * S],
    [L.rInnerWall * 0.92, L.waterY - 0.03 * S],
    [L.rInnerWall * 0.68, L.basinFloorY + 0.02 * S],
    [0, L.basinFloorY]
  ], 24);
  const bowlMesh = markNamedPart(makeMesh('basin_stone_bowl', bowlGeo, matStone));
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  // 4 Rim Medallion Clasps & Embedded Focus Gems
  const rimClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.095 * S, 0.075 * S, 0.012 * S, 2, L.smoothness));
  const rimGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2;
    const clasp = makeMesh(`basin_rim_clasp_${i + 1}`, rimClaspGeo, matBrass);
    clasp.position.set(
      Math.sin(ang) * (L.rBasin * 1.01),
      L.rimTopY - 0.042 * S,
      Math.cos(ang) * (L.rBasin * 1.01)
    );
    clasp.rotation.y = ang;
    animGroup.add(clasp);

    const gem = makeMesh(`basin_rim_gem_${i + 1}`, rimGemGeo, matCore, false);
    gem.position.set(
      Math.sin(ang) * (L.rBasin * 1.045),
      L.rimTopY - 0.042 * S,
      Math.cos(ang) * (L.rBasin * 1.045)
    );
    gem.rotation.y = ang;
    animGroup.add(gem);
  }
  rimClaspGeo.dispose();
  rimGemGeo.dispose();

  // Front Carved Dedication Plaque & Canvas Decal
  const plaqueW = 0.28 * S;
  const plaqueH = 0.125 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.045 * S, 0.010 * S, 2, L.smoothness));
  const plaqueMesh = markNamedPart(makeMesh('basin_front_plaque', plaqueGeo, matStoneTrim));
  plaqueMesh.position.set(0, L.plinthH + L.pedestalH * 0.36, L.rPedestalWaist * 0.82 + 0.105 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  mountSurfaceDecal('basin_front_rune_plaque', plaqueMesh, matPlaqueDecal, [plaqueW * 0.84, plaqueH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Purging Pool Water Surface, Ripple Ring & Circular Rune Mandala
  const waterGeo = makeLatheProfile([
    [0, L.waterY - 0.016 * S],
    [L.rWater, L.waterY - 0.016 * S],
    [L.rWater, L.waterY],
    [0, L.waterY]
  ], 24);
  const waterMesh = markNamedPart(makeMesh('water_surface', waterGeo, matWater, false));
  animGroup.add(waterMesh);
  waterGeo.dispose();

  const rippleGeo = new THREE.TorusGeometry(L.rWater * 0.44, 0.007 * S, 6, 20);
  const rippleMesh = makeMesh('water_ripple_ring', rippleGeo, matCore, false);
  rippleMesh.rotation.x = Math.PI / 2;
  rippleMesh.position.set(0, L.waterY + 0.002 * S, 0);
  animGroup.add(rippleMesh);
  rippleGeo.dispose();

  mountSurfaceDecal('pool_water_runes', waterMesh, matPoolRune, [L.rWater * 1.64, L.rWater * 1.64], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 5. Asymmetric Ritual Candle Cluster (Front-Right Lower Plinth Ledge)
  const trayX = -L.rPlinth * 0.56;
  const trayZ = L.rPlinth * 0.54;
  const trayGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.105 * S, 0],
    [0.115 * S, 0.018 * S],
    [0.095 * S, 0.022 * S],
    [0, 0.014 * S]
  ], 12));
  const trayMesh = markNamedPart(makeMesh('ritual_candle_tray', trayGeo, matBrass));
  trayMesh.position.set(trayX, L.plinthBotH - 0.008 * S, trayZ);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const candleDefs = [
    { dx: -0.028, dz: -0.016, h: 0.135, r: 0.024 },
    { dx: 0.032, dz: -0.010, h: 0.095, r: 0.021 },
    { dx: 0.002, dz: 0.034, h: 0.072, r: 0.019 }
  ];
  for (let ci = 0; ci < candleDefs.length; ci++) {
    const cd = candleDefs[ci];
    const cH = cd.h * S;
    const cR = cd.r * S;
    const cGeo = makeLatheProfile([
      [0, 0],
      [cR, 0],
      [cR * 0.96, cH * 0.82],
      [cR * 0.88, cH],
      [0, cH - 0.005 * S]
    ], 10);
    const candle = makeMesh(`ritual_candle_${ci + 1}`, cGeo, matWax);
    const cx = trayX + cd.dx * S;
    const cz = trayZ + cd.dz * S;
    const cy = L.plinthBotH + 0.004 * S;
    candle.position.set(cx, cy, cz);
    candle.rotation.set((rand() - 0.5) * 0.06, rand() * Math.PI * 2, (rand() - 0.5) * 0.06);
    animGroup.add(candle);
    cGeo.dispose();

    const flameGeo = makeLatheProfile([
      [0, 0],
      [0.011 * S, 0.010 * S],
      [0.008 * S, 0.024 * S],
      [0, 0.038 * S]
    ], 8);
    const flame = makeMesh(`ritual_candle_flame_${ci + 1}`, flameGeo, matFlame, false);
    flame.position.set(cx, cy + cH - 0.004 * S, cz);
    animGroup.add(flame);
    flameGeo.dispose();
  }

  // 6. Optional Rear Spout Conduit Pillar & Pouring Water Stream
  const colliderTargets = [plinthBotMesh, plinthTopMesh, pedMesh, bowlMesh];
  if (hasSpoutPillar) {
    const pillarBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, L.plinthH + 0.04 * S, 0.28 * S, 0.022 * S, 2, L.smoothness));
    const pillarBase = markNamedPart(makeMesh('spout_pillar_base', pillarBaseGeo, matStoneTrim));
    pillarBase.position.set(0, (L.plinthH + 0.04 * S) * 0.5, L.pillarZ);
    animGroup.add(pillarBase);
    pillarBaseGeo.dispose();

    const shaftH = L.pillarTopY - L.plinthH;
    const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, shaftH, 0.22 * S, 0.024 * S, 2, L.smoothness, 0.88));
    const pillarShaft = markNamedPart(makeMesh('spout_pillar_shaft', shaftGeo, matStone));
    pillarShaft.position.set(0, L.plinthH + shaftH * 0.5 - 0.012 * S, L.pillarZ);
    animGroup.add(pillarShaft);
    shaftGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.085 * S, 0.28 * S, 0.016 * S, 2, L.smoothness));
    const pillarCap = makeMesh('spout_pillar_cap', capGeo, matStoneTrim);
    pillarCap.position.set(0, L.pillarTopY - 0.02 * S, L.pillarZ);
    animGroup.add(pillarCap);
    capGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.055 * S, 0)));
    const finial = makeMesh('spout_pillar_finial', finialGeo, matBrass);
    finial.position.set(0, L.pillarTopY + 0.045 * S, L.pillarZ);
    animGroup.add(finial);
    finialGeo.dispose();

    const spoutY = L.rimTopY + 0.24 * S;
    const spoutTipZ = -L.rInnerWall * 0.72;
    const spoutGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      [
        [0, spoutY + 0.03 * S, L.pillarZ + 0.06 * S],
        [0, spoutY + 0.01 * S, -L.rBasin * 0.96],
        [0, spoutY - 0.025 * S, spoutTipZ]
      ],
      [0.062 * S, 0.048 * S, 0.034 * S],
      10,
      10
    ));
    const spoutNozzle = markNamedPart(makeMesh('spout_bronze_nozzle', spoutGeo, matBrass));
    animGroup.add(spoutNozzle);
    spoutGeo.dispose();

    const streamGeo = makeTaperedTube(
      [
        [0, spoutY - 0.028 * S, spoutTipZ + 0.01 * S],
        [0, spoutY - 0.11 * S, spoutTipZ + 0.08 * S],
        [0, L.waterY + 0.06 * S, spoutTipZ + 0.13 * S],
        [0, L.waterY - 0.02 * S, spoutTipZ + 0.15 * S]
      ],
      [0.022 * S, 0.020 * S, 0.024 * S, 0.034 * S],
      12,
      8
    );
    const streamMesh = markNamedPart(makeMesh('spout_water_stream', streamGeo, matWater, false));
    animGroup.add(streamMesh);
    streamGeo.dispose();

    colliderTargets.push(pillarBase, pillarShaft);
  }

  // 7. Optional Floating Arcane Purging Sigil Core
  if (hasFloatingSigil) {
    const corePivot = markNamedPart(mountPivotAtLocal('beacon_core_pivot', animGroup, [0, L.sigilCenterY, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.035 * S, bobHz: 0.7 }
    }));

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, -0.13 * S],
      [0.072 * S, 0],
      [0, 0.14 * S]
    ], 6)));
    const crystalMesh = markNamedPart(makeMesh('purging_core_crystal', crystalGeo, matCore, false));
    crystalMesh.userData.allowFloat = true;
    corePivot.add(crystalMesh);
    crystalGeo.dispose();

    const ringOuterGeo = new THREE.TorusGeometry(0.165 * S, 0.011 * S, 8, 24);
    const ringOuter = makeMesh('sigil_ring_outer', ringOuterGeo, matBrass, false);
    ringOuter.rotation.set(Math.PI * 0.32, 0.25, 0);
    ringOuter.userData.allowFloat = true;
    corePivot.add(ringOuter);
    ringOuterGeo.dispose();

    const ringInnerGeo = new THREE.TorusGeometry(0.125 * S, 0.008 * S, 8, 20);
    const ringInner = makeMesh('sigil_ring_inner', ringInnerGeo, matBrass, false);
    ringInner.rotation.set(-Math.PI * 0.28, -0.45, Math.PI * 0.18);
    ringInner.userData.allowFloat = true;
    corePivot.add(ringInner);
    ringInnerGeo.dispose();

    const moteGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
    for (let mi = 0; mi < 4; mi++) {
      const ma = (mi * Math.PI) / 2 + Math.PI / 4;
      const mote = makeMesh(`sigil_mote_${mi + 1}`, moteGeo, matCore, false);
      mote.position.set(Math.cos(ma) * 0.19 * S, ((mi % 2) * 2 - 1) * 0.04 * S, Math.sin(ma) * 0.19 * S);
      mote.userData.allowFloat = true;
      corePivot.add(mote);
    }
    moteGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.waterY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.rimTopY + (hasFloatingSigil ? 0.56 * S : 0.12 * S), 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('front_entry', animGroup, [0, 0, L.rPlinth + 0.18 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(colliderTargets, {
    name: 'col_basin_structure',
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