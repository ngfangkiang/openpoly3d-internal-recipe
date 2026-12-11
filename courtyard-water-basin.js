// Asset: courtyard_water_basin | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Blueprint: Carved stone Tsukubai courtyard water basin on stepped plinth with lotus, bamboo ladle, optional bamboo spout & stone lantern.
// Rig: static_diorama | Bottom-center grounded | Day/Night decoupled emissives

export const meta = {
  id: 'courtyard_water_basin',
  name: 'Courtyard Water Basin',
  pack: 'feudal_japan',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'garden_water_feature', 'night_lantern', 'customizable_colorway'],
  sceneTags: ['courtyard', 'water_basin', 'tsukubai', 'garden', 'feudal_japan', 'stone', 'vinyl_chibi'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front stepping stone approach for kneeling or courtyard prop placement',
    top_stack: 'Water surface center for floating candles, lotus offerings, or water ripple VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'moss_granite',
      options: ['moss_granite', 'autumn_basalt', 'jade_temple']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    basinDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 0.98,
      step: 0.04
    },
    hasSpoutAndLantern: {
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
      label: 'Moss Granite Tsukubai',
      values: { colorway: 'moss_granite', accentColor: '', basinDiameter: 0.78, hasSpoutAndLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Simple Garden Basin',
      values: { colorway: 'moss_granite', accentColor: '', basinDiameter: 0.62, hasSpoutAndLantern: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Temple Basin',
      values: { colorway: 'jade_temple', accentColor: '', basinDiameter: 0.98, hasSpoutAndLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern Lit Courtyard',
      values: { colorway: 'autumn_basalt', accentColor: '#FF9E2C', basinDiameter: 0.82, hasSpoutAndLantern: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Bare Stone Basin',
      values: { colorway: 'autumn_basalt', accentColor: '#FF7B9C', basinDiameter: 0.90, hasSpoutAndLantern: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'stone_garden_lantern',
    'bamboo_garden_fence',
    'wooden_torii_gate',
    'koi_stepping_pond'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeFlaredRoof, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['moss_granite', 'autumn_basalt', 'jade_temple'], 'moss_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const basinDiameter = clamp(options.basinDiameter, 0.62, 0.98, 0.78);
  const hasSpoutAndLantern = options.hasSpoutAndLantern !== undefined ? Boolean(options.hasSpoutAndLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, basinDiameter, hasSpoutAndLantern, nightMode, scale: S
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
    moss_granite: {
      stone: '#808892',
      stoneDark: '#59616B',
      gravel: '#464D56',
      moss: '#4F9444',
      bamboo: '#8AA34D',
      bambooWarm: '#B89B5E',
      rope: '#5C432B',
      bronze: '#A8844A',
      water: '#3EA8A2',
      lotus: '#F48CA8',
      glow: '#FF9E2C'
    },
    autumn_basalt: {
      stone: '#5E626B',
      stoneDark: '#42464E',
      gravel: '#353940',
      moss: '#7B8A3C',
      bamboo: '#A48D48',
      bambooWarm: '#C49A56',
      rope: '#4D3624',
      bronze: '#C28A42',
      water: '#378E96',
      lotus: '#F26D5B',
      glow: '#FF9E2C'
    },
    jade_temple: {
      stone: '#7E8E8B',
      stoneDark: '#546461',
      gravel: '#3F4E4C',
      moss: '#3E8F5B',
      bamboo: '#74A658',
      bambooWarm: '#C2AE6A',
      rope: '#5B4631',
      bronze: '#D4A24C',
      water: '#3BC4B6',
      lotus: '#FFE3EC',
      glow: '#FFBE42'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.moss_granite;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rBasinOuter = (basinDiameter * 0.5) * S;
  const rBasinInner = rBasinOuter * 0.72;
  const plinthH = 0.11 * S;
  const gravelTopY = plinthH + 0.016 * S;
  const plinthW = Math.max(1.48 * S, basinDiameter * 1.92 * S);
  const plinthD = Math.max(1.42 * S, basinDiameter * 1.84 * S);
  const pedH = 0.24 * S;
  const basinH = 0.36 * S;
  const pedBaseY = gravelTopY - 0.015 * S;
  const basinBaseY = pedBaseY + pedH - 0.018 * S;
  const basinTopY = basinBaseY + basinH;
  const waterY = basinTopY - 0.065 * S;
  const spoutPostZ = -(rBasinOuter + 0.13 * S);
  const lanternX = Math.min(plinthW * 0.5 - 0.22 * S, rBasinOuter + 0.24 * S);
  const lanternZ = -Math.min(plinthD * 0.5 - 0.22 * S, rBasinOuter * 0.72);

  const L = strictLayout({
    S,
    rBasinOuter,
    rBasinInner,
    plinthW,
    plinthH,
    plinthD,
    gravelTopY,
    pedH,
    basinH,
    pedBaseY,
    basinBaseY,
    basinTopY,
    waterY,
    spoutPostZ,
    lanternX,
    lanternZ,
    hasSpoutAndLantern
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matStone = makeMat('mat_basin_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matStoneDark = makeMat('mat_basin_stone_dark', 'stone_mineral', {
    color: pal.stoneDark, roughness: 0.90, metalness: 0.02, microKind: 'stone'
  });
  const matGravel = makeMat('mat_basin_gravel', 'stone_mineral', {
    color: pal.gravel, roughness: 0.92, metalness: 0.02, microKind: 'stone', aoBottom: 0.55
  });
  const matMoss = makeMat('mat_basin_moss', 'primary_surface', {
    color: pal.moss, roughness: 0.84, metalness: 0.02
  });
  const matBamboo = makeMat('mat_basin_bamboo', 'wood_natural', {
    color: pal.bamboo, roughness: 0.62, metalness: 0.02, microKind: 'wood'
  });
  const matBambooWarm = makeMat('mat_basin_ladle', 'wood_natural', {
    color: pal.bambooWarm, roughness: 0.66, metalness: 0.02, microKind: 'wood'
  });
  const matRope = makeMat('mat_basin_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.82, metalness: 0.02, microKind: 'woven_basket'
  });
  const matBronze = makeMat('mat_basin_bronze', 'metal_hardware', {
    color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matWater = makeMat('mat_basin_water', 'glass_clear', {
    color: pal.water, roughness: 0.10, metalness: 0.14, clearcoat: 0.85, clearcoatRoughness: 0.08
  });
  const matFoam = makeMat('mat_basin_foam', 'primary_surface', {
    color: '#EAF9FA', roughness: 0.22, metalness: 0.04
  });
  const matLotus = makeMat('mat_basin_lotus', 'cloth_accent', {
    color: pal.lotus, roughness: 0.44, metalness: 0.02
  });
  const matGlow = makeMat('mat_basin_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.moss_granite;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_basin_stone) matByName.mat_basin_stone.color.set(p.stone);
    if (matByName.mat_basin_stone_dark) matByName.mat_basin_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_basin_gravel) matByName.mat_basin_gravel.color.set(p.gravel);
    if (matByName.mat_basin_moss) matByName.mat_basin_moss.color.set(p.moss);
    if (matByName.mat_basin_bamboo) matByName.mat_basin_bamboo.color.set(p.bamboo);
    if (matByName.mat_basin_ladle) matByName.mat_basin_ladle.color.set(p.bambooWarm);
    if (matByName.mat_basin_rope) matByName.mat_basin_rope.color.set(p.rope);
    if (matByName.mat_basin_bronze) matByName.mat_basin_bronze.color.set(p.bronze);
    if (matByName.mat_basin_water) matByName.mat_basin_water.color.set(p.water);
    if (matByName.mat_basin_lotus) matByName.mat_basin_lotus.color.set(p.lotus);
    if (matByName.mat_basin_glow) {
      matByName.mat_basin_glow.color.set(g);
      setDayEmissive(matByName.mat_basin_glow, g, 0.18);
      setNightEmissive(matByName.mat_basin_glow, g, 1.55);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.045 * S, 2, smoothVal));
  const plinthMesh = markNamedPart(makeMesh('courtyard_plinth', plinthGeo, matStoneDark));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const gravelBedH = 0.028 * S;
  const gravelGeo = makeRoundedBox(L.plinthW - 0.14 * S, gravelBedH, L.plinthD - 0.14 * S, 0.012 * S, 2, 2.5);
  const gravelMesh = markNamedPart(makeMesh('courtyard_gravel_bed', gravelGeo, matGravel));
  gravelMesh.position.set(0, L.gravelTopY - gravelBedH * 0.5, 0);
  animGroup.add(gravelMesh);
  gravelGeo.dispose();

  const stepW = Math.min(0.46 * S, L.plinthW * 0.34);
  const stepD = 0.24 * S;
  const stepH = 0.056 * S;
  const stepZ = L.plinthD * 0.5 - stepD * 0.5 - 0.05 * S;
  const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(stepW, stepH, stepD, 0.022 * S, 2, 2.35));
  const stepStone = markNamedPart(makeMesh('courtyard_step_stone', stepGeo, matStone));
  stepStone.position.set(0, L.gravelTopY + stepH * 0.5 - 0.01 * S, stepZ);
  stepStone.rotation.y = (rand() - 0.5) * 0.05;
  animGroup.add(stepStone);
  stepGeo.dispose();

  const rPedFoot = L.rBasinOuter * 0.72;
  const rPedWaist = L.rBasinOuter * 0.46;
  const rPedTop = L.rBasinOuter * 0.58;
  const pedProfile = [
    [0, 0],
    [rPedFoot, 0],
    [rPedFoot * 1.02, L.pedH * 0.18],
    [rPedFoot * 0.86, L.pedH * 0.32],
    [rPedWaist, L.pedH * 0.55],
    [rPedWaist * 1.04, L.pedH * 0.74],
    [rPedTop, L.pedH * 0.90],
    [rPedTop * 0.96, L.pedH],
    [0, L.pedH]
  ];
  const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile(pedProfile, 16, null, 28));
  const pedMesh = markNamedPart(makeMesh('basin_pedestal', pedGeo, matStoneDark));
  pedMesh.position.set(0, L.pedBaseY, 0);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const collarGeo = new THREE.TorusGeometry(rPedWaist * 1.05, 0.016 * S, 8, 20);
  const collarMesh = makeMesh('basin_bronze_collar', collarGeo, matBronze);
  collarMesh.rotation.x = Math.PI * 0.5;
  collarMesh.position.set(0, L.pedBaseY + L.pedH * 0.55, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const rBowlFoot = L.rBasinOuter * 0.54;
  const rBowlBelly = L.rBasinOuter;
  const rBowlLip = L.rBasinOuter * 0.94;
  const rBowlInner = L.rBasinInner;
  const innerFloorY = L.basinH * 0.28;
  const basinProfile = [
    [0, 0],
    [rBowlFoot, 0],
    [rBowlFoot * 1.15, L.basinH * 0.10],
    [rBowlBelly * 0.92, L.basinH * 0.32],
    [rBowlBelly, L.basinH * 0.58],
    [rBowlBelly * 0.99, L.basinH * 0.80],
    [rBowlLip, L.basinH * 0.95],
    [(rBowlLip + rBowlInner) * 0.5, L.basinH],
    [rBowlInner * 1.02, L.basinH * 0.96],
    [rBowlInner, L.basinH * 0.76],
    [rBowlInner * 0.88, L.basinH * 0.42],
    [rBowlInner * 0.62, innerFloorY],
    [0, innerFloorY]
  ];
  const basinGeo = bakeConvexEdgeHighlight(makeLatheProfile(basinProfile, 22, null, 32));
  const basinMesh = markNamedPart(makeMesh('stone_water_basin', basinGeo, matStone));
  basinMesh.position.set(0, L.basinBaseY, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  const rPlaque = Math.min(0.095 * S, L.basinH * 0.27);
  const plaqueGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [rPlaque, 0],
    [rPlaque, 0.018 * S],
    [rPlaque * 0.88, 0.024 * S],
    [0, 0.024 * S]
  ], 16, null, 30));
  const plaqueMesh = markNamedPart(makeMesh('basin_front_medallion', plaqueGeo, matBronze));
  plaqueMesh.rotation.x = Math.PI * 0.5;
  plaqueMesh.position.set(0, L.basinBaseY + L.basinH * 0.54, L.rBasinOuter - 0.006 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const motifMat = makeCanvasDecal('mat_basin_wadang_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: pal.stoneDark,
      primaryColor: pal.bronze,
      accentColor: '#FFF6E5'
    });
  }, { width: 256, height: 256, roughness: 0.34, metalness: 0.32, clipCircle: true });
  mountSurfaceDecal('basin_front_crest_decal', plaqueMesh, motifMat, [rPlaque * 1.62, rPlaque * 1.62], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rWaterDisc = L.rBasinInner - 0.006 * S;
  const waterGeo = makeLatheProfile([
    [0, 0],
    [rWaterDisc, 0],
    [rWaterDisc, 0.022 * S],
    [rWaterDisc * 0.96, 0.025 * S],
    [0, 0.025 * S]
  ], 20, null, 35);
  const waterMesh = markNamedPart(makeMesh('water_surface', waterGeo, matWater, false));
  waterMesh.position.set(0, L.waterY - 0.022 * S, 0);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  const rRipple = L.rBasinInner * 0.38;
  const rippleGeo = new THREE.TorusGeometry(rRipple, 0.006 * S, 6, 20);
  const rippleMesh = makeMesh('water_ripple_ring', rippleGeo, matFoam, false);
  rippleMesh.rotation.x = Math.PI * 0.5;
  rippleMesh.position.set(0, L.waterY + 0.004 * S, -L.rBasinInner * 0.22);
  animGroup.add(rippleMesh);
  rippleGeo.dispose();

  const lotusX = L.rBasinInner * 0.28;
  const lotusZ = L.rBasinInner * 0.24;
  const rPad = L.rBasinInner * 0.30;
  const padPts = [[0, 0]];
  for (let i = 0; i <= 12; i++) {
    const a = 0.28 + (i / 12) * (Math.PI * 2 - 0.56);
    padPts.push([Math.cos(a) * rPad, Math.sin(a) * rPad]);
  }
  const padGeo = makeBeveledExtrude(padPts, 0.010 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.004 * S });
  const padMesh = markNamedPart(makeMesh('floating_lotus_pad', padGeo, matMoss));
  padMesh.position.set(lotusX, L.waterY + 0.005 * S, lotusZ);
  padMesh.rotation.y = 0.65;
  animGroup.add(padMesh);
  padGeo.dispose();

  const petalGeo = makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 0.65, scaleY: 1.25, scaleZ: 0.35, seed: 11 });
  for (let pIdx = 0; pIdx < 6; pIdx++) {
    const ang = (pIdx / 6) * Math.PI * 2 + 0.2;
    const petal = makeMesh(`lotus_petal_${pIdx + 1}`, petalGeo, matLotus);
    petal.position.set(
      lotusX + Math.cos(ang) * 0.026 * S,
      L.waterY + 0.026 * S,
      lotusZ + Math.sin(ang) * 0.026 * S
    );
    petal.rotation.set(0, -ang + Math.PI * 0.5, 0);
    petal.rotateX(0.58);
    animGroup.add(petal);
  }
  petalGeo.dispose();

  const coreGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleY: 0.78, seed: 3 });
  const lotusCore = makeMesh('lotus_stamen_core', coreGeo, matGlow, false);
  lotusCore.position.set(lotusX, L.waterY + 0.024 * S, lotusZ);
  animGroup.add(lotusCore);
  coreGeo.dispose();

  const restSpanX = L.rBasinOuter * 1.06;
  const rRail = 0.014 * S;
  const railZ1 = L.rBasinOuter * 0.34;
  const railZ2 = L.rBasinOuter * 0.52;
  for (const [rIdx, rz] of [[1, railZ1], [2, railZ2]]) {
    const railGeo = makeTaperedTube(
      [[-restSpanX, L.basinTopY + rRail * 0.78, rz], [0, L.basinTopY + rRail * 0.80, rz], [restSpanX, L.basinTopY + rRail * 0.78, rz]],
      [rRail * 0.92, rRail, rRail * 0.92],
      10, 8, { capEnds: true }
    );
    const rail = markNamedPart(makeMesh(`bamboo_rest_rail_${rIdx}`, railGeo, matBamboo));
    rail.rotation.y = (rIdx === 1 ? 0.02 : -0.02);
    animGroup.add(rail);
    railGeo.dispose();
  }

  const rLadleCup = 0.046 * S;
  const ladleCupH = 0.068 * S;
  const ladleCupGeo = makeLatheProfile([
    [0, 0],
    [rLadleCup * 0.86, 0],
    [rLadleCup, ladleCupH * 0.20],
    [rLadleCup * 1.04, ladleCupH],
    [rLadleCup * 0.86, ladleCupH],
    [rLadleCup * 0.82, ladleCupH * 0.22],
    [0, ladleCupH * 0.22]
  ], 14, null, 28);
  const ladleCupX = -L.rBasinOuter * 0.42;
  const ladleCupZ = (railZ1 + railZ2) * 0.5;
  const ladleCupY = L.basinTopY + rRail * 1.45;
  const ladleCup = markNamedPart(makeMesh('bamboo_ladle_cup', ladleCupGeo, matBambooWarm));
  ladleCup.position.set(ladleCupX, ladleCupY, ladleCupZ);
  ladleCup.rotation.set(0.08, 0, -0.10);
  animGroup.add(ladleCup);
  ladleCupGeo.dispose();

  const ladleHandleGeo = makeTaperedTube(
    [
      [ladleCupX + rLadleCup * 0.72, ladleCupY + ladleCupH * 0.52, ladleCupZ],
      [ladleCupX + L.rBasinOuter * 0.58, ladleCupY + ladleCupH * 0.48, ladleCupZ + 0.02 * S],
      [ladleCupX + L.rBasinOuter * 1.24, ladleCupY + ladleCupH * 0.44, ladleCupZ + 0.04 * S]
    ],
    [0.011 * S, 0.010 * S, 0.008 * S],
    10, 8, { capEnds: true }
  );
  const ladleHandle = markNamedPart(makeMesh('bamboo_ladle_handle', ladleHandleGeo, matBambooWarm));
  animGroup.add(ladleHandle);
  ladleHandleGeo.dispose();

  const pebblePlacements = [
    [-L.rBasinOuter * 0.92, L.rBasinOuter * 0.52, 0.072 * S, 1.30, 0.58, 0.95],
    [-L.rBasinOuter * 0.78, -L.rBasinOuter * 0.68, 0.084 * S, 1.20, 0.65, 1.05],
    [L.rBasinOuter * 0.88, L.rBasinOuter * 0.58, 0.068 * S, 1.15, 0.55, 1.22],
    [L.rBasinOuter * 0.66, L.rBasinOuter * 0.92, 0.058 * S, 1.28, 0.52, 0.88],
    [-L.rBasinOuter * 0.58, L.rBasinOuter * 0.96, 0.062 * S, 1.18, 0.50, 0.92],
    [-L.rBasinOuter * 1.04, -L.rBasinOuter * 0.08, 0.078 * S, 1.12, 0.68, 1.18]
  ];
  for (let i = 0; i < pebblePlacements.length; i++) {
    const [pxRaw, pzRaw, rPeb, sx, sy, sz] = pebblePlacements[i];
    const px = clamp(pxRaw, -(L.plinthW * 0.5 - 0.14 * S), L.plinthW * 0.5 - 0.14 * S, pxRaw);
    const pz = clamp(pzRaw, -(L.plinthD * 0.5 - 0.14 * S), L.plinthD * 0.5 - 0.14 * S, pzRaw);
    const pGeo = makeSmoothBlob(rPeb, { wSeg: 9, hSeg: 7, amp: 0.10, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 20 + i });
    const pebble = makeMesh(`river_pebble_${i + 1}`, pGeo, i % 2 === 0 ? matStone : matStoneDark);
    pebble.position.set(px, L.gravelTopY + rPeb * sy * 0.65, pz);
    pebble.rotation.y = rand() * Math.PI;
    animGroup.add(pebble);
    pGeo.dispose();
  }

  const mossClusters = [
    [-L.rBasinOuter * 0.56, L.rBasinOuter * 0.36, 0.068 * S, 1.35, 0.55, 1.1],
    [L.rBasinOuter * 0.54, -L.rBasinOuter * 0.34, 0.072 * S, 1.25, 0.58, 1.2],
    [-L.rBasinOuter * 0.24, -L.rBasinOuter * 0.62, 0.064 * S, 1.40, 0.52, 0.95]
  ];
  for (let m = 0; m < mossClusters.length; m++) {
    const [mx, mz, rMoss, sx, sy, sz] = mossClusters[m];
    const mGeo = makeSmoothBlob(rMoss, { wSeg: 9, hSeg: 7, amp: 0.14, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 40 + m });
    const moss = makeMesh(`basin_moss_tuft_${m + 1}`, mGeo, matMoss);
    moss.position.set(mx, L.gravelTopY + rMoss * sy * 0.55, mz);
    animGroup.add(moss);
    mGeo.dispose();
  }

  if (L.hasSpoutAndLantern) {
    const postH = L.basinTopY - L.gravelTopY + 0.34 * S;
    const rPost = 0.044 * S;
    const postProfile = [
      [0, 0],
      [rPost * 1.15, 0],
      [rPost, postH * 0.18],
      [rPost * 1.12, postH * 0.22],
      [rPost * 0.96, postH * 0.26],
      [rPost * 0.96, postH * 0.58],
      [rPost * 1.10, postH * 0.62],
      [rPost * 0.94, postH * 0.66],
      [rPost * 0.94, postH * 0.96],
      [rPost * 0.86, postH],
      [0, postH]
    ];
    const postZ = clamp(L.spoutPostZ, -(L.plinthD * 0.5 - 0.12 * S), -(L.rBasinOuter + 0.06 * S), L.spoutPostZ);
    const postGeo = makeLatheProfile(postProfile, 12, null, 28);
    const postMesh = markNamedPart(makeMesh('bamboo_supply_post', postGeo, matBamboo));
    postMesh.position.set(0, L.gravelTopY - 0.015 * S, postZ);
    animGroup.add(postMesh);
    postGeo.dispose();

    const spoutY = L.basinTopY + 0.21 * S;
    const spoutTipZ = -L.rBasinInner * 0.26;
    const spoutTipY = L.basinTopY + 0.14 * S;
    const spoutGeo = makeTaperedTube(
      [
        [0, spoutY + 0.02 * S, postZ - 0.03 * S],
        [0, spoutY, postZ + 0.08 * S],
        [0, spoutTipY, spoutTipZ]
      ],
      [0.030 * S, 0.028 * S, 0.024 * S],
      10, 10, { capEnds: true }
    );
    const spoutMesh = markNamedPart(makeMesh('bamboo_water_spout', spoutGeo, matBamboo));
    animGroup.add(spoutMesh);
    spoutGeo.dispose();

    const lashGeo = new THREE.TorusGeometry(rPost * 1.12, 0.010 * S, 6, 14);
    for (const [lIdx, dy, rx] of [[1, 0.014 * S, 0.42], [2, -0.014 * S, -0.42]]) {
      const lash = makeMesh(`bamboo_hemp_lash_${lIdx}`, lashGeo, matRope);
      lash.position.set(0, spoutY + dy, postZ);
      lash.rotation.set(Math.PI * 0.5 + rx, 0, 0);
      animGroup.add(lash);
    }
    lashGeo.dispose();

    const streamGeo = makeTaperedTube(
      [
        [0, spoutTipY - 0.008 * S, spoutTipZ - 0.01 * S],
        [0, spoutTipY - 0.045 * S, spoutTipZ + 0.045 * S],
        [0, L.waterY + 0.06 * S, spoutTipZ + 0.075 * S],
        [0, L.waterY - 0.01 * S, spoutTipZ + 0.085 * S]
      ],
      [0.013 * S, 0.012 * S, 0.011 * S, 0.015 * S],
      12, 8, { capEnds: true }
    );
    const streamMesh = markNamedPart(makeMesh('water_pour_stream', streamGeo, matWater, false));
    animGroup.add(streamMesh);
    streamGeo.dispose();

    const foamGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.35, scaleY: 0.45, scaleZ: 1.35, seed: 9 });
    const foamMesh = makeMesh('water_splash_foam', foamGeo, matFoam, false);
    foamMesh.position.set(0, L.waterY + 0.008 * S, spoutTipZ + 0.085 * S);
    animGroup.add(foamMesh);
    foamGeo.dispose();

    const lx = L.lanternX;
    const lz = L.lanternZ;
    const lanBaseH = 0.08 * S;
    const lanShaftH = 0.28 * S;
    const lanTrayH = 0.055 * S;
    const lanBoxH = 0.16 * S;
    const lanBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.14 * S, 0], [0.13 * S, lanBaseH * 0.65], [0.09 * S, lanBaseH], [0, lanBaseH]
    ], 8, null, 25));
    const lanBase = markNamedPart(makeMesh('stone_lantern_base', lanBaseGeo, matStoneDark));
    lanBase.position.set(lx, L.gravelTopY - 0.012 * S, lz);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const shaftY = L.gravelTopY + lanBaseH - 0.022 * S;
    const lanShaftGeo = makeLatheProfile([
      [0, 0], [0.068 * S, 0], [0.054 * S, lanShaftH * 0.55], [0.064 * S, lanShaftH], [0, lanShaftH]
    ], 10, null, 28);
    const lanShaft = makeMesh('stone_lantern_shaft', lanShaftGeo, matStone);
    lanShaft.position.set(lx, shaftY, lz);
    animGroup.add(lanShaft);
    lanShaftGeo.dispose();

    const trayY = shaftY + lanShaftH - 0.010 * S;
    const lanTrayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, lanTrayH, 0.24 * S, 0.016 * S, 2, 2.4, 1.15));
    const lanTray = makeMesh('stone_lantern_tray', lanTrayGeo, matStoneDark);
    lanTray.position.set(lx, trayY + lanTrayH * 0.5, lz);
    animGroup.add(lanTray);
    lanTrayGeo.dispose();

    const boxBaseY = trayY + lanTrayH - 0.008 * S;
    const pillarGeo = makeRoundedBox(0.032 * S, lanBoxH, 0.032 * S, 0.006 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const pil = makeMesh(`lantern_pillar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pillarGeo, matStone);
        pil.position.set(lx + sx * 0.072 * S, boxBaseY + lanBoxH * 0.5, lz + sz * 0.072 * S);
        animGroup.add(pil);
      }
    }
    pillarGeo.dispose();

    const lanCoreGeo = makeRoundedBox(0.115 * S, lanBoxH * 0.84, 0.115 * S, 0.016 * S, 2, 2.3);
    const lanCore = markNamedPart(makeMesh('stone_lantern_core', lanCoreGeo, matGlow, false));
    lanCore.position.set(lx, boxBaseY + lanBoxH * 0.5, lz);
    animGroup.add(lanCore);
    lanCoreGeo.dispose();

    const roofY = boxBaseY + lanBoxH - 0.012 * S;
    const lanRoofGeo = makeFlaredRoof(0.32 * S, 0.12 * S, 0.32 * S, 0.032 * S, 0.025 * S, { ridgeAxis: 'x' });
    const lanRoof = markNamedPart(makeMesh('stone_lantern_roof', lanRoofGeo, matStoneDark));
    lanRoof.position.set(lx, roofY, lz);
    animGroup.add(lanRoof);
    lanRoofGeo.dispose();

    const finialGeo = makeLatheProfile([
      [0, 0], [0.044 * S, 0], [0.052 * S, 0.026 * S], [0.032 * S, 0.062 * S], [0.008 * S, 0.095 * S], [0, 0.105 * S]
    ], 10, null, 28);
    const finial = makeMesh('stone_lantern_finial', finialGeo, matStone);
    finial.position.set(lx, roofY + 0.11 * S, lz);
    animGroup.add(finial);
    finialGeo.dispose();
  }

  addSocket('front_entry', animGroup, [0, L.gravelTopY + 0.046 * S, L.plinthD * 0.5 + 0.12 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.waterY + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_courtyard_basin',
    type: 'box',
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