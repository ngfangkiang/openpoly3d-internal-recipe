// Asset: courtyard_fountain_basin | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Courtyard tiered stone fountain basin with carved pilasters, bronze spouts, water arcs, mosaic floor & asymmetric garden accents
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'courtyard_fountain_basin',
  name: 'Courtyard Fountain Basin',
  pack: 'greco_roman',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'water_feature', 'night_glow', 'customizable_colorway'],
  sceneTags: ['fountain', 'basin', 'courtyard', 'plaza', 'greco_roman', 'water', 'stone', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front step approach in front of the fountain basin',
    roof_mount: 'Center finial crown for perched birds, statues, or water VFX emitters',
    slot_1: 'Left wide coping ledge for placing small courtyard props or lanterns',
    slot_2: 'Right wide coping ledge for placing small courtyard props or lanterns'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'travertine_marble',
      options: ['travertine_marble', 'mossy_limestone', 'obsidian_azure']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    basinRadius: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.90,
      max: 1.45,
      step: 0.05
    },
    tierCount: {
      type: 'integer',
      group: 'structure',
      default: 2,
      min: 1,
      max: 2,
      step: 1
    },
    hasGardenAccents: {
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
      label: 'Travertine Courtyard Fountain',
      values: { colorway: 'travertine_marble', accentColor: '', basinRadius: 1.15, tierCount: 2, hasGardenAccents: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Garden Font',
      values: { colorway: 'mossy_limestone', accentColor: '', basinRadius: 0.90, tierCount: 1, hasGardenAccents: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Plaza Fountain',
      values: { colorway: 'travertine_marble', accentColor: '', basinRadius: 1.45, tierCount: 2, hasGardenAccents: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Moonlit Azure Basin',
      values: { colorway: 'obsidian_azure', accentColor: '#00E5FF', basinRadius: 1.20, tierCount: 2, hasGardenAccents: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Low Reflection Basin',
      values: { colorway: 'mossy_limestone', accentColor: '#FF9E2C', basinRadius: 1.30, tierCount: 1, hasGardenAccents: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'greco_roman_column_plinth',
    'courtyard_stone_bench',
    'bronze_garden_lantern',
    'terracotta_olive_planter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['travertine_marble', 'mossy_limestone', 'obsidian_azure'], 'travertine_marble');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const basinRadius = clamp(options.basinRadius, 0.90, 1.45, 1.15);
  const tierCount = clampInt(options.tierCount, 1, 2, 2);
  const hasGardenAccents = options.hasGardenAccents !== undefined ? Boolean(options.hasGardenAccents) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, basinRadius, tierCount, hasGardenAccents, nightMode, scale: S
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
    travertine_marble: {
      stone: '#DFD5C3',
      trim: '#EFE7D8',
      plinth: '#B8AE9E',
      bronze: '#C99646',
      water: '#4CC9E8',
      foam: '#EBF9FF',
      terracotta: '#B96443',
      foliage: '#4E8C4A',
      lotus: '#F79BB5',
      glow: '#FF9E2C'
    },
    mossy_limestone: {
      stone: '#8F9689',
      trim: '#B6BCAC',
      plinth: '#6E756B',
      bronze: '#7C8A6E',
      water: '#3EA89C',
      foam: '#E4F7F4',
      terracotta: '#9E583D',
      foliage: '#3D7D43',
      lotus: '#FFD1DC',
      glow: '#FFBE42'
    },
    obsidian_azure: {
      stone: '#48515E',
      trim: '#738092',
      plinth: '#323944',
      bronze: '#D4A24C',
      water: '#2F9CE8',
      foam: '#DDF6FF',
      terracotta: '#5E4B45',
      foliage: '#357363',
      lotus: '#8FE6FF',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.travertine_marble;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rBasin = basinRadius * S;
  const rPlinth = rBasin + 0.26 * S;
  const plinthH = 0.14 * S;
  const basinY0 = plinthH - 0.014 * S;
  const basinH = 0.56 * S;
  const basinTopY = basinY0 + basinH;
  const floorThick = 0.11 * S;
  const innerFloorY = basinY0 + floorThick;
  const rInnerWall = rBasin - 0.16 * S;
  const rRimOuter = rBasin + 0.07 * S;
  const rRimInner = rInnerWall - 0.02 * S;
  const rRimMid = (rRimOuter + rRimInner) * 0.5;
  const waterY = basinTopY - 0.095 * S;
  const rPedBase = Math.min(0.32 * S, rInnerWall * 0.34);
  const pedestalH = (tierCount >= 2 ? 0.86 : 0.66) * S;
  const pedestalTopY = innerFloorY + pedestalH;
  const rUpperBowl = Math.min(0.50 * S, rInnerWall * 0.52);
  const upperBowlH = 0.22 * S;
  const upperBowlY = pedestalTopY - 0.03 * S;
  const upperWaterY = upperBowlY + upperBowlH - 0.045 * S;
  const upperStemH = 0.34 * S;
  const finialBaseY = tierCount >= 2 ? (upperBowlY + upperBowlH * 0.45 + upperStemH) : (pedestalTopY - 0.02 * S);
  const finialH = 0.28 * S;
  const finialTopY = finialBaseY + finialH;

  const L = strictLayout({
    S, rBasin, rPlinth, plinthH, basinY0, basinH, basinTopY, floorThick, innerFloorY,
    rInnerWall, rRimOuter, rRimInner, rRimMid, waterY, rPedBase, pedestalH, pedestalTopY,
    rUpperBowl, upperBowlH, upperBowlY, upperWaterY, upperStemH, finialBaseY, finialH, finialTopY,
    tierCount, hasGardenAccents: hasGardenAccents ? 1 : 0
  });

  const matPlinth = makeMat('mat_fountain_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matStone = makeMat('mat_fountain_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.86, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_fountain_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.04, microKind: 'stone'
  });
  const matBronze = makeMat('mat_fountain_bronze', 'metal_hardware', {
    color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGold = makeMat('mat_fountain_gold', 'metal_hardware', {
    color: '#F2B83B', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWater = makeMat('mat_fountain_water', 'glass_clear', {
    color: pal.water, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.82, depthWrite: false, renderOrder: 2
  });
  const matFoam = makeMat('mat_fountain_foam', 'secondary_trim', {
    color: pal.foam, roughness: 0.20, metalness: 0.04
  });
  const matTerracotta = makeMat('mat_fountain_terracotta', 'primary_surface', {
    color: pal.terracotta, roughness: 0.76, metalness: 0.02, microKind: 'stone'
  });
  const matFoliage = makeMat('mat_fountain_foliage', 'primary_surface', {
    color: pal.foliage, roughness: 0.62, metalness: 0.02
  });
  const matLotus = makeMat('mat_fountain_lotus', 'cloth_accent', {
    color: pal.lotus, roughness: 0.48, metalness: 0.02
  });
  const matGlow = makeMat('mat_fountain_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.travertine_marble;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_fountain_plinth) matByName.mat_fountain_plinth.color.set(p.plinth);
    if (matByName.mat_fountain_stone) matByName.mat_fountain_stone.color.set(p.stone);
    if (matByName.mat_fountain_trim) matByName.mat_fountain_trim.color.set(p.trim);
    if (matByName.mat_fountain_bronze) matByName.mat_fountain_bronze.color.set(p.bronze);
    if (matByName.mat_fountain_water) matByName.mat_fountain_water.color.set(p.water);
    if (matByName.mat_fountain_foam) matByName.mat_fountain_foam.color.set(p.foam);
    if (matByName.mat_fountain_terracotta) matByName.mat_fountain_terracotta.color.set(p.terracotta);
    if (matByName.mat_fountain_foliage) matByName.mat_fountain_foliage.color.set(p.foliage);
    if (matByName.mat_fountain_lotus) matByName.mat_fountain_lotus.color.set(p.lotus);
    if (matByName.mat_fountain_glow) {
      matByName.mat_fountain_glow.color.set(gHex);
      setDayEmissive(matByName.mat_fountain_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_fountain_glow, gHex, 1.45);
    }
  });

  const smoothSeg = lodSeg(24, 16);

  // 1. Stepped octagonal courtyard plinth apron
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.plinthH * 0.42],
    [L.rPlinth - 0.04 * S, L.plinthH * 0.56],
    [L.rPlinth - 0.08 * S, L.plinthH * 0.56],
    [L.rPlinth - 0.10 * S, L.plinthH],
    [0, L.plinthH]
  ], 8));
  const plinthMesh = markNamedPart(makeMesh('fountain_plinth', plinthGeo, matPlinth));
  plinthMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Watertight hollow sculpted stone basin with thick rounded coping rim
  const basinGeo = makeLatheProfile([
    [0, 0],
    [L.rBasin - 0.04 * S, 0],
    [L.rBasin + 0.02 * S, 0.05 * S],
    [L.rBasin - 0.01 * S, 0.11 * S],
    [L.rBasin + 0.03 * S, L.basinH * 0.52],
    [L.rBasin + 0.01 * S, L.basinH * 0.80],
    [L.rRimOuter, L.basinH * 0.88],
    [L.rRimOuter, L.basinH * 0.96],
    [L.rRimOuter - 0.03 * S, L.basinH],
    [L.rRimInner + 0.02 * S, L.basinH],
    [L.rRimInner, L.basinH * 0.95],
    [L.rInnerWall, L.basinH * 0.84],
    [L.rInnerWall - 0.03 * S, L.floorThick + 0.06 * S],
    [L.rInnerWall - 0.09 * S, L.floorThick],
    [0, L.floorThick]
  ], smoothSeg);
  const basinMesh = markNamedPart(makeMesh('fountain_basin', basinGeo, matStone));
  basinMesh.position.set(0, L.basinY0, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  // 3. Carved coping collar ring + 8 exterior pilasters & bronze studs
  const copingGeo = makeLatheProfile([
    [0, 0],
    [L.rRimOuter + 0.014 * S, 0],
    [L.rRimOuter + 0.022 * S, 0.035 * S],
    [L.rRimOuter - 0.02 * S, 0.072 * S],
    [L.rRimInner + 0.015 * S, 0.072 * S],
    [L.rRimInner - 0.008 * S, 0.035 * S],
    [L.rRimInner + 0.01 * S, 0],
    [0, 0]
  ], smoothSeg);
  const copingRing = makeMesh('fountain_coping_ring', copingGeo, matTrim);
  copingRing.position.set(0, L.basinTopY - 0.058 * S, 0);
  animGroup.add(copingRing);
  copingGeo.dispose();

  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.basinH * 0.84, 0.14 * S, 0.024 * S, 2, 2.5, 0.92));
  const studGeo = new THREE.SphereGeometry(0.026 * S, 8, 6);
  let frontPilasterMesh = null;
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2;
    const sinA = Math.sin(ang);
    const cosA = Math.cos(ang);
    const pil = makeMesh(`basin_pilaster_${i + 1}`, pilasterGeo, matTrim);
    pil.position.set(sinA * (L.rBasin + 0.01 * S), L.basinY0 + L.basinH * 0.44, cosA * (L.rBasin + 0.01 * S));
    pil.rotation.y = ang;
    animGroup.add(pil);
    if (i === 0) frontPilasterMesh = pil;

    const stud = makeMesh(`basin_stud_${i + 1}`, studGeo, matBronze);
    stud.position.set(sinA * (L.rBasin + 0.078 * S), L.basinY0 + L.basinH * 0.62, cosA * (L.rBasin + 0.078 * S));
    animGroup.add(stud);
  }
  pilasterGeo.dispose();
  studGeo.dispose();

  // Front Greco-Roman bronze medallion decal on front pilaster
  if (frontPilasterMesh) {
    const matMedallion = makeCanvasDecal('mat_fountain_medallion', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.fillStyle = '#3C2F1E';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 14;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#F7D98C';
      ctx2d.lineWidth = 6;
      for (let k = 0; k < 12; k++) {
        const a = (k / 12) * Math.PI * 2;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.16, h * 0.5 + Math.sin(a) * h * 0.16);
        ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.32, h * 0.5 + Math.sin(a) * h * 0.32);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#F2B83B';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.12, 0, Math.PI * 2);
      ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.45 });
    mountSurfaceDecal('fountain_front_medallion', frontPilasterMesh, matMedallion, [0.11 * S, 0.11 * S], {
      face: '+z',
      shape: 'circle',
      offsetUV: [0, -0.05 * S],
      surfaceOffset: 0.005 * S,
      parent: animGroup
    });
  }

  // 4. Underwater mosaic floor pad + 512px civilization motif decal
  const rFloorPad = L.rInnerWall - 0.10 * S;
  const floorPadGeo = makeLatheProfile([
    [0, 0],
    [rFloorPad, 0],
    [rFloorPad, 0.018 * S],
    [0, 0.018 * S]
  ], smoothSeg);
  const floorPadMesh = makeMesh('basin_mosaic_pad', floorPadGeo, matTrim);
  floorPadMesh.position.set(0, L.innerFloorY - 0.004 * S, 0);
  animGroup.add(floorPadMesh);
  floorPadGeo.dispose();

  const matMosaic = makeCanvasDecal('mat_fountain_mosaic', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
      bgColor: pal.trim,
      primaryColor: pal.bronze,
      accentColor: pal.water
    });
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('basin_mosaic_decal', floorPadMesh, matMosaic, [rFloorPad * 1.78, rFloorPad * 1.78], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 5. Central sculpted classical pedestal
  const pedGeo = makeLatheProfile([
    [0, 0],
    [L.rPedBase * 1.18, 0],
    [L.rPedBase * 1.18, 0.08 * S],
    [L.rPedBase * 1.02, 0.14 * S],
    [L.rPedBase * 0.78, L.pedestalH * 0.34],
    [L.rPedBase * 0.88, L.pedestalH * 0.56],
    [L.rPedBase * 0.66, L.pedestalH * 0.78],
    [L.rPedBase * 0.94, L.pedestalH * 0.90],
    [L.rPedBase * 1.06, L.pedestalH],
    [0, L.pedestalH]
  ], smoothSeg);
  const pedMesh = markNamedPart(makeMesh('fountain_pedestal', pedGeo, matStone));
  pedMesh.position.set(0, L.innerFloorY - 0.01 * S, 0);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  // Pedestal bronze collar ring + 4 underwater glow sconces
  const pedCollarGeo = new THREE.TorusGeometry(L.rPedBase * 0.88, 0.028 * S, 8, smoothSeg);
  const pedCollar = makeMesh('pedestal_bronze_collar', pedCollarGeo, matBronze);
  pedCollar.rotation.x = Math.PI * 0.5;
  pedCollar.position.set(0, L.innerFloorY + L.pedestalH * 0.56, 0);
  animGroup.add(pedCollar);
  pedCollarGeo.dispose();

  const sconceFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.065 * S, 0.055 * S, 0.012 * S, 1, 2.6));
  const sconceGlowGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const sconceY = L.innerFloorY + 0.11 * S;
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const sinA = Math.sin(ang);
    const cosA = Math.cos(ang);
    const frame = makeMesh(`underwater_sconce_${i + 1}`, sconceFrameGeo, matBronze);
    frame.position.set(sinA * (L.rPedBase * 1.08), sconceY, cosA * (L.rPedBase * 1.08));
    frame.rotation.y = ang;
    animGroup.add(frame);

    const bulb = makeMesh(`underwater_glow_${i + 1}`, sconceGlowGeo, matGlow, false);
    bulb.position.set(sinA * (L.rPedBase * 1.15), sconceY + 0.005 * S, cosA * (L.rPedBase * 1.15));
    animGroup.add(bulb);
  }
  sconceFrameGeo.dispose();
  sconceGlowGeo.dispose();

  // 6. Four bronze spout masks + sculpted parabolic water arcs + splash ripples
  const spoutBackGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.052 * S, 0.062 * S], [0.052 * S, 0.062 * S], [0.044 * S, -0.052 * S], [0, -0.074 * S], [-0.044 * S, -0.052 * S]],
    0.026 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.01 * S, bevelSegments: 1 }
  ));
  const spoutY = L.innerFloorY + L.pedestalH * 0.72;
  const rSpoutOrigin = L.rPedBase * 0.74;
  const rSplash = Math.min(L.rInnerWall - 0.18 * S, L.rPedBase + 0.42 * S);
  const rippleGeo = new THREE.TorusGeometry(0.085 * S, 0.014 * S, 8, 16);

  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2;
    const sinA = Math.sin(ang);
    const cosA = Math.cos(ang);

    const mask = makeMesh(`spout_mask_${i + 1}`, spoutBackGeo, matBronze);
    mask.position.set(sinA * rSpoutOrigin, spoutY, cosA * rSpoutOrigin);
    mask.rotation.y = ang;
    animGroup.add(mask);

    const nozzleGeo = makeTaperedTube(
      [
        [sinA * (rSpoutOrigin - 0.02 * S), spoutY, cosA * (rSpoutOrigin - 0.02 * S)],
        [sinA * (rSpoutOrigin + 0.095 * S), spoutY - 0.018 * S, cosA * (rSpoutOrigin + 0.095 * S)]
      ],
      [0.026 * S, 0.018 * S],
      6, 8
    );
    animGroup.add(makeMesh(`spout_nozzle_${i + 1}`, nozzleGeo, matBronze));
    nozzleGeo.dispose();

    const rStart = rSpoutOrigin + 0.085 * S;
    const arcPts = [];
    for (let k = 0; k <= 6; k++) {
      const t = k / 6;
      const rCur = rStart + (rSplash - rStart) * t;
      const yCur = (spoutY - 0.016 * S) + Math.sin(t * Math.PI) * 0.11 * S - (spoutY - L.waterY + 0.02 * S) * (t * t);
      arcPts.push([sinA * rCur, yCur, cosA * rCur]);
    }
    const arcGeo = makeTaperedTube(arcPts, [0.014 * S, 0.018 * S, 0.021 * S, 0.022 * S, 0.020 * S, 0.018 * S, 0.014 * S], 12, 8);
    animGroup.add(makeMesh(`water_arc_${i + 1}`, arcGeo, matFoam, false));
    arcGeo.dispose();

    const rip = makeMesh(`water_ripple_${i + 1}`, rippleGeo, matFoam, false);
    rip.rotation.x = Math.PI * 0.5;
    rip.position.set(sinA * rSplash, L.waterY + 0.006 * S, cosA * rSplash);
    animGroup.add(rip);
  }
  spoutBackGeo.dispose();
  rippleGeo.dispose();

  // 7. Upper tier catch bowl + spilling water ribbons (when tierCount >= 2)
  if (tierCount >= 2) {
    const upperBowlGeo = makeLatheProfile([
      [0, 0],
      [L.rPedBase * 0.82, 0],
      [L.rUpperBowl * 0.72, L.upperBowlH * 0.32],
      [L.rUpperBowl, L.upperBowlH * 0.78],
      [L.rUpperBowl + 0.03 * S, L.upperBowlH * 0.94],
      [L.rUpperBowl, L.upperBowlH],
      [L.rUpperBowl - 0.06 * S, L.upperBowlH],
      [L.rUpperBowl - 0.08 * S, L.upperBowlH * 0.52],
      [L.rPedBase * 0.56, L.upperBowlH * 0.34],
      [0, L.upperBowlH * 0.34]
    ], smoothSeg);
    const upperBowl = markNamedPart(makeMesh('fountain_upper_bowl', upperBowlGeo, matTrim));
    upperBowl.position.set(0, L.upperBowlY, 0);
    animGroup.add(upperBowl);
    upperBowlGeo.dispose();

    const upperWaterGeo = makeLatheProfile([
      [0, 0],
      [L.rUpperBowl - 0.055 * S, 0],
      [L.rUpperBowl - 0.055 * S, 0.022 * S],
      [0, 0.022 * S]
    ], smoothSeg);
    const upperWater = makeMesh('upper_water_surface', upperWaterGeo, matWater, false);
    upperWater.position.set(0, L.upperWaterY - 0.015 * S, 0);
    animGroup.add(upperWater);
    upperWaterGeo.dispose();

    const stemGeo = makeLatheProfile([
      [0, 0],
      [L.rPedBase * 0.52, 0],
      [L.rPedBase * 0.38, L.upperStemH * 0.45],
      [L.rPedBase * 0.44, L.upperStemH * 0.72],
      [L.rPedBase * 0.36, L.upperStemH],
      [0, L.upperStemH]
    ], smoothSeg);
    const upperStem = makeMesh('fountain_upper_stem', stemGeo, matStone);
    upperStem.position.set(0, L.upperBowlY + L.upperBowlH * 0.32, 0);
    animGroup.add(upperStem);
    stemGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
      const sinA = Math.sin(ang);
      const cosA = Math.cos(ang);
      const spillStartR = L.rUpperBowl + 0.008 * S;
      const spillEndR = Math.min(L.rInnerWall - 0.14 * S, L.rUpperBowl + 0.20 * S);
      const spillPts = [
        [sinA * (spillStartR - 0.02 * S), L.upperWaterY + 0.006 * S, cosA * (spillStartR - 0.02 * S)],
        [sinA * (spillStartR + 0.04 * S), L.upperWaterY - 0.04 * S, cosA * (spillStartR + 0.04 * S)],
        [sinA * ((spillStartR + spillEndR) * 0.52), (L.upperWaterY + L.waterY) * 0.52, cosA * ((spillStartR + spillEndR) * 0.52)],
        [sinA * spillEndR, L.waterY - 0.015 * S, cosA * spillEndR]
      ];
      const spillGeo = makeTaperedTube(spillPts, [0.016 * S, 0.019 * S, 0.017 * S, 0.013 * S], 10, 8, { profile: 'ribbon', aspect: 1.8 });
      animGroup.add(makeMesh(`upper_spill_${i + 1}`, spillGeo, matFoam, false));
      spillGeo.dispose();
    }
  }

  // 8. Sculpted bronze urn finial + bubbling water plume crown
  const finialGeo = makeLatheProfile([
    [0, 0],
    [0.11 * S, 0],
    [0.075 * S, 0.05 * S],
    [0.125 * S, 0.14 * S],
    [0.085 * S, 0.21 * S],
    [0.052 * S, 0.25 * S],
    [0.068 * S, L.finialH],
    [0, L.finialH]
  ], smoothSeg);
  const finialMesh = markNamedPart(makeMesh('fountain_finial', finialGeo, matBronze));
  finialMesh.position.set(0, L.finialBaseY, 0);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  const plumeGeo = makeSmoothBlob(0.085 * S, { wSeg: 12, hSeg: 10, amp: 0.14, freq: 3.6, scaleX: 1.15, scaleY: 1.55, scaleZ: 1.15, seed: 19 });
  const plumeMesh = makeMesh('water_plume_crown', plumeGeo, matFoam, false);
  plumeMesh.position.set(0, L.finialTopY + 0.075 * S, 0);
  animGroup.add(plumeMesh);
  plumeGeo.dispose();

  // 9. Main lower basin translucent water surface
  const waterGeo = makeLatheProfile([
    [0, 0],
    [L.rInnerWall + 0.008 * S, 0],
    [L.rInnerWall + 0.008 * S, 0.032 * S],
    [0, 0.032 * S]
  ], smoothSeg);
  const waterMesh = markNamedPart(makeMesh('water_surface', waterGeo, matWater, false));
  waterMesh.position.set(0, L.waterY - 0.026 * S, 0);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  // 10. Hero Asymmetric Garden Accents (structure knob: planter + rim lantern + lily pads + wishing coins)
  if (hasGardenAccents) {
    // Asymmetric terracotta olive planter clamped strictly inside front-left plinth apron
    const rPot = 0.135 * S;
    const potDist = L.rBasin + 0.105 * S;
    const potAng = Math.PI * 0.24;
    const potX = Math.sin(potAng) * potDist;
    const potZ = Math.cos(potAng) * potDist;
    const potH = 0.24 * S;

    const potGeo = makeLatheProfile([
      [0, 0],
      [rPot * 0.72, 0],
      [rPot * 0.96, potH * 0.74],
      [rPot * 1.08, potH * 0.86],
      [rPot * 1.08, potH],
      [rPot * 0.86, potH],
      [rPot * 0.80, potH * 0.82],
      [0, potH * 0.82]
    ], 14);
    const potMesh = markNamedPart(makeMesh('garden_planter_pot', potGeo, matTerracotta));
    potMesh.position.set(potX, L.plinthH - 0.01 * S, potZ);
    animGroup.add(potMesh);
    potGeo.dispose();

    const puffGeo = makeSmoothBlob(0.115 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.1, scaleY: 0.92, scaleZ: 1.08, seed: 31 });
    for (const [pi, dx, dy, dz, sc] of [
      [1, 0, 0.06, 0, 1.05],
      [2, -0.065, 0.02, 0.045, 0.78],
      [3, 0.06, 0.03, -0.04, 0.82]
    ]) {
      const puff = makeMesh(`garden_planter_leaf_${pi}`, puffGeo, matFoliage);
      puff.position.set(potX + dx * S, L.plinthH + potH + dy * S, potZ + dz * S);
      puff.scale.setScalar(sc);
      animGroup.add(puff);
    }
    puffGeo.dispose();

    // Asymmetric bronze rim lantern on rear-right coping ledge for back_34 & night storytelling
    const lanAng = -Math.PI * 0.74;
    const lanX = Math.sin(lanAng) * L.rRimMid;
    const lanZ = Math.cos(lanAng) * L.rRimMid;
    const lanBase = makeMesh('rim_lantern_base', bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.045 * S, 0.13 * S, 0.012 * S, 1, 2.6)), matBronze);
    lanBase.position.set(lanX, L.basinTopY + 0.016 * S, lanZ);
    lanBase.rotation.y = lanAng;
    animGroup.add(lanBase);

    const lanCore = markNamedPart(makeMesh('rim_lantern_core', makeRoundedBox(0.088 * S, 0.13 * S, 0.088 * S, 0.016 * S, 2, 2.5), matGlow, false));
    lanCore.position.set(lanX, L.basinTopY + 0.098 * S, lanZ);
    lanCore.rotation.y = lanAng;
    animGroup.add(lanCore);

    const lanCapGeo = makeLatheProfile([
      [0, 0],
      [0.095 * S, 0],
      [0.085 * S, 0.022 * S],
      [0.032 * S, 0.068 * S],
      [0.022 * S, 0.095 * S],
      [0, 0.105 * S]
    ], 8);
    const lanCap = makeMesh('rim_lantern_cap', lanCapGeo, matBronze);
    lanCap.position.set(lanX, L.basinTopY + 0.158 * S, lanZ);
    lanCap.rotation.y = lanAng + Math.PI / 8;
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    // Floating lily pads + sculpted lotus blossom for top_down charm
    const padGeo = makeLatheProfile([
      [0, 0],
      [0.11 * S, 0],
      [0.115 * S, 0.010 * S],
      [0.095 * S, 0.016 * S],
      [0, 0.012 * S]
    ], 12);
    const rLily = (L.rPedBase + L.rInnerWall) * 0.56;
    for (const [li, angDeg, sc] of [[1, 132, 1.0], [2, 152, 0.76], [3, -52, 0.88]]) {
      const a = (angDeg * Math.PI) / 180;
      const pad = makeMesh(`lily_pad_${li}`, padGeo, matFoliage);
      pad.position.set(Math.sin(a) * rLily, L.waterY + 0.002 * S, Math.cos(a) * rLily);
      pad.scale.set(sc, 1, sc);
      pad.rotation.y = a + (rand() - 0.5) * 0.4;
      animGroup.add(pad);
    }
    padGeo.dispose();

    const lotusAng = (132 * Math.PI) / 180;
    const lotusX = Math.sin(lotusAng) * rLily;
    const lotusZ = Math.cos(lotusAng) * rLily;
    const petalGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.72, scaleY: 1.35, scaleZ: 0.48, seed: 41 });
    for (let k = 0; k < 6; k++) {
      const pa = (k / 6) * Math.PI * 2;
      const petal = makeMesh(`lotus_petal_${k + 1}`, petalGeo, matLotus);
      petal.position.set(lotusX + Math.sin(pa) * 0.026 * S, L.waterY + 0.032 * S, lotusZ + Math.cos(pa) * 0.026 * S);
      petal.rotation.set(0.45 * Math.cos(pa), pa, -0.45 * Math.sin(pa));
      animGroup.add(petal);
    }
    petalGeo.dispose();

    // Glinting gold wishing coins scattered on the mosaic floor under the water
    const coinGeo = new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.008 * S, 8);
    for (const [ci, cx, cz] of [[1, 0.24, 0.44], [2, 0.31, 0.39], [3, -0.36, 0.32], [4, -0.28, -0.41]]) {
      const coin = makeMesh(`wishing_coin_${ci}`, coinGeo, matGold, false);
      coin.position.set(cx * S, L.innerFloorY + 0.018 * S, cz * S);
      coin.rotation.y = ci * 0.9;
      animGroup.add(coin);
    }
    coinGeo.dispose();
  }

  // Standard sockets & analytical colliders
  addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth + 0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('roof_mount', animGroup, [0, L.finialTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.rRimMid, L.basinTopY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [-L.rRimMid, L.basinTopY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, basinMesh], {
    name: 'col_fountain_basin',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider([pedMesh, finialMesh], {
    name: 'col_fountain_pedestal',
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