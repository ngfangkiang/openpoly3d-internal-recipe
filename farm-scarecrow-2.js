// Asset: farm_scarecrow | Pack: farm | OpenPoly3D V1.0 Recipe
// 2.0m grid-locked harvest farm plot featuring a stylized vinyl_chibi scarecrow, tilted straw hat, lantern, crow & pumpkins.
// Rig: static_diorama | Pivot: bottom-center | Align: locked (2.000 x 2.000 m farm tile)

export const meta = {
  id: 'farm_scarecrow',
  name: 'Harvest Farm Scarecrow',
  pack: 'farm',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'night_lantern', 'customizable_colorway', 'grid_snap_2m'],
  sceneTags: ['farm', 'scarecrow', 'harvest', 'autumn', 'pumpkin', 'crop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front farm plot edge for placing small harvest baskets or farm tools',
    roof_mount: 'Top crown of the straw hat for birds, butterflies, or status markers',
    tile_center: 'Center soil anchor of the 2m farm tile for ground aura or weather VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'autumn_harvest',
      options: ['autumn_harvest', 'pumpkin_hollow', 'meadow_spring']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    scarecrowHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.95,
      min: 1.65,
      max: 2.30,
      step: 0.05
    },
    armSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.32,
      min: 1.05,
      max: 1.56,
      step: 0.06
    },
    hasLanternAndCrow: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPumpkinPatch: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Autumn Harvest Guardian',
      values: {
        colorway: 'autumn_harvest',
        accentColor: '',
        scarecrowHeight: 1.95,
        armSpan: 1.32,
        hasLanternAndCrow: true,
        hasPumpkinPatch: true,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Meadow Stake',
      values: {
        colorway: 'meadow_spring',
        accentColor: '',
        scarecrowHeight: 1.65,
        armSpan: 1.05,
        hasLanternAndCrow: false,
        hasPumpkinPatch: false,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Harvest Sentinel',
      values: {
        colorway: 'autumn_harvest',
        accentColor: '',
        scarecrowHeight: 2.30,
        armSpan: 1.56,
        hasLanternAndCrow: true,
        hasPumpkinPatch: true,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Lantern Lit Hollow',
      values: {
        colorway: 'pumpkin_hollow',
        accentColor: '#FF9E2C',
        scarecrowHeight: 2.05,
        armSpan: 1.38,
        hasLanternAndCrow: true,
        hasPumpkinPatch: true,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Tall Crow Perch',
      values: {
        colorway: 'pumpkin_hollow',
        accentColor: '#00E5FF',
        scarecrowHeight: 2.15,
        armSpan: 1.50,
        hasLanternAndCrow: true,
        hasPumpkinPatch: false,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'wooden_farm_windmill',
    'red_timber_barn',
    'harvest_hay_wagon',
    'wooden_water_trough'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeBeveledExtrude, makeSubdividedSheet, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['autumn_harvest', 'pumpkin_hollow', 'meadow_spring'], 'autumn_harvest');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const scarecrowHeight = clamp(options.scarecrowHeight, 1.65, 2.30, 1.95);
  const armSpan = clamp(options.armSpan, 1.05, 1.56, 1.32);
  const hasLanternAndCrow = options.hasLanternAndCrow !== undefined ? Boolean(options.hasLanternAndCrow) : true;
  const hasPumpkinPatch = options.hasPumpkinPatch !== undefined ? Boolean(options.hasPumpkinPatch) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, scarecrowHeight, armSpan, hasLanternAndCrow, hasPumpkinPatch, nightMode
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
    autumn_harvest: {
      soil: '#6E4F37', furrow: '#5A3E29', grass: '#6C9A3E',
      wood: '#8A5B36', burlap: '#D8BA88', coat: '#B8433A',
      bandana: '#2F6FD6', hat: '#D9AE5F', hatBand: '#3B6E47',
      straw: '#E8C563', pumpkin: '#E07228', crow: '#2B303A', glow: '#FF9E2C'
    },
    pumpkin_hollow: {
      soil: '#4F3E34', furrow: '#3E2F27', grass: '#527038',
      wood: '#5E4230', burlap: '#C8A878', coat: '#4A3B5C',
      bandana: '#C94A29', hat: '#4B4440', hatBand: '#D97B29',
      straw: '#D4AC54', pumpkin: '#EB7B23', crow: '#1F232C', glow: '#FF9E2C'
    },
    meadow_spring: {
      soil: '#78593E', furrow: '#634730', grass: '#56A846',
      wood: '#9C6B3F', burlap: '#E2C99B', coat: '#3B8C5A',
      bandana: '#D95B43', hat: '#E4C278', hatBand: '#2F6FD6',
      straw: '#F0D272', pumpkin: '#D9822B', crow: '#333A46', glow: '#FFBE42'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.autumn_harvest;
  const glowHex = resolveHex(accentColor, pal.glow);

  const plotW = 2.0;
  const plotD = 2.0;
  const plotH = 0.14;
  const hScale = scarecrowHeight / 1.95;
  const postTopY = plotH + scarecrowHeight * 0.72;
  const waistY = plotH + scarecrowHeight * 0.41;
  const shoulderY = plotH + scarecrowHeight * 0.65;
  const headCenterY = plotH + scarecrowHeight * 0.78;
  const rPost = 0.052 * Math.sqrt(hScale);
  const rArm = 0.036 * Math.sqrt(hScale);
  const rHead = 0.165 * Math.pow(hScale, 0.7);
  const rHatBrim = rHead * 2.15;
  const hatBaseY = headCenterY + rHead * 0.56;
  const hatTopY = hatBaseY + 0.34 * hScale;

  const L = strictLayout({
    plotW, plotD, plotH, hScale,
    scarecrowHeight, armSpan,
    postTopY, waistY, shoulderY, headCenterY,
    rPost, rArm, rHead, rHatBrim, hatBaseY, hatTopY
  });

  const matSoil = makeMat('mat_scarecrow_soil', 'stone_mineral', {
    color: pal.soil, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matFurrow = makeMat('mat_scarecrow_furrow', 'stone_mineral', {
    color: pal.furrow, roughness: 0.92, metalness: 0.02
  });
  const matGrass = makeMat('mat_scarecrow_grass', 'primary_surface', {
    color: pal.grass, roughness: 0.84, metalness: 0.02
  });
  const matStone = makeMat('mat_scarecrow_stone', 'stone_mineral', {
    color: '#7A828E', roughness: 0.88, metalness: 0.02
  });
  const matWood = makeMat('mat_scarecrow_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'bark'
  });
  const matBurlap = makeMat('mat_scarecrow_burlap', 'cloth_accent', {
    color: pal.burlap, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket'
  });
  const matCoat = makeMat('mat_scarecrow_coat', 'cloth_accent', {
    color: pal.coat, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matBandana = makeMat('mat_scarecrow_bandana', 'cloth_accent', {
    color: pal.bandana, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matHat = makeMat('mat_scarecrow_hat', 'primary_surface', {
    color: pal.hat, roughness: 0.82, metalness: 0.02, microKind: 'woven_basket'
  });
  const matHatBand = makeMat('mat_scarecrow_hat_band', 'secondary_trim', {
    color: pal.hatBand, roughness: 0.72, metalness: 0.02
  });
  const matStraw = makeMat('mat_scarecrow_straw', 'secondary_trim', {
    color: pal.straw, roughness: 0.78, metalness: 0.02
  });
  const matRope = makeMat('mat_scarecrow_rope', 'secondary_trim', {
    color: '#B8945C', roughness: 0.84, metalness: 0.02
  });
  const matPumpkin = makeMat('mat_scarecrow_pumpkin', 'organic_skin', {
    color: pal.pumpkin, roughness: 0.44, metalness: 0.04
  });
  const matCrow = makeMat('mat_scarecrow_crow', 'organic_skin', {
    color: pal.crow, roughness: 0.42, metalness: 0.08
  });
  const matButton = makeMat('mat_scarecrow_button', 'secondary_trim', {
    color: '#252930', roughness: 0.16, metalness: 0.14
  });
  const matBrass = makeMat('mat_scarecrow_brass', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_scarecrow_iron', 'metal_hardware', {
    color: '#3A414A', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
  });
  const matGlow = makeMat('mat_scarecrow_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.autumn_harvest;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_scarecrow_soil) matByName.mat_scarecrow_soil.color.set(p.soil);
    if (matByName.mat_scarecrow_furrow) matByName.mat_scarecrow_furrow.color.set(p.furrow);
    if (matByName.mat_scarecrow_grass) matByName.mat_scarecrow_grass.color.set(p.grass);
    if (matByName.mat_scarecrow_wood) matByName.mat_scarecrow_wood.color.set(p.wood);
    if (matByName.mat_scarecrow_burlap) matByName.mat_scarecrow_burlap.color.set(p.burlap);
    if (matByName.mat_scarecrow_coat) matByName.mat_scarecrow_coat.color.set(p.coat);
    if (matByName.mat_scarecrow_bandana) matByName.mat_scarecrow_bandana.color.set(p.bandana);
    if (matByName.mat_scarecrow_hat) matByName.mat_scarecrow_hat.color.set(p.hat);
    if (matByName.mat_scarecrow_hat_band) matByName.mat_scarecrow_hat_band.color.set(p.hatBand);
    if (matByName.mat_scarecrow_straw) matByName.mat_scarecrow_straw.color.set(p.straw);
    if (matByName.mat_scarecrow_pumpkin) matByName.mat_scarecrow_pumpkin.color.set(p.pumpkin);
    if (matByName.mat_scarecrow_crow) matByName.mat_scarecrow_crow.color.set(p.crow);
    if (matByName.mat_scarecrow_glow) {
      matByName.mat_scarecrow_glow.color.set(g);
      setDayEmissive(matByName.mat_scarecrow_glow, g, 0.22);
      setNightEmissive(matByName.mat_scarecrow_glow, g, 1.55);
    }
  });

  // 1. 2.000 x 2.000 m Grid-Locked Farm Plot Base & Furrows
  const soilBaseGeo = makeRoundedBox(L.plotW, L.plotH, L.plotD, 0.032, {
    segments: 2, smoothness: 2.5, flatAxes: ['x', 'z']
  });
  const soilBase = markNamedPart(makeMesh('farm_plot_base', soilBaseGeo, matSoil));
  soilBase.position.set(0, L.plotH * 0.5, 0);
  animGroup.add(soilBase);
  soilBaseGeo.dispose();

  const furrowGeo = makeRoundedBox(1.74, 0.065, 0.19, 0.026, 2, 2.35);
  for (const [fi, fz] of [[-0.68, -0.68], [-0.28, -0.28], [0.28, 0.28], [0.68, 0.68]].entries()) {
    const furrow = makeMesh(`farm_furrow_${fi + 1}`, furrowGeo, matFurrow);
    furrow.position.set(0, L.plotH + 0.012, fz[0]);
    animGroup.add(furrow);
  }
  furrowGeo.dispose();

  const moundGeo = makeSmoothBlob(0.32, { wSeg: 12, hSeg: 8, amp: 0.08, freq: 2.6, scaleX: 1.15, scaleY: 0.34, scaleZ: 1.12, seed: 11 });
  const centerMound = markNamedPart(makeMesh('stake_earth_mound', moundGeo, matFurrow));
  centerMound.position.set(0, L.plotH + 0.02, 0);
  animGroup.add(centerMound);
  moundGeo.dispose();

  const cobbleGeo = makeSmoothBlob(0.085, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.0, scaleX: 1.2, scaleY: 0.68, scaleZ: 1.0, seed: 19 });
  for (let ci = 0; ci < 5; ci++) {
    const ang = (ci / 5) * Math.PI * 2 + 0.35;
    const cob = makeMesh(`base_cobble_${ci + 1}`, cobbleGeo, matStone);
    cob.position.set(Math.cos(ang) * 0.14, L.plotH + 0.04, Math.sin(ang) * 0.14);
    cob.rotation.set((rand() - 0.5) * 0.14, ang, (rand() - 0.5) * 0.14);
    animGroup.add(cob);
  }
  cobbleGeo.dispose();

  const tuftGeo = makeSmoothBlob(0.11, { wSeg: 8, hSeg: 6, amp: 0.16, freq: 3.2, scaleX: 1.2, scaleY: 0.72, scaleZ: 1.05, seed: 27 });
  for (const [ti, tx, tz] of [[1, 0.26, 0.18], [2, -0.28, -0.16], [3, 0.68, -0.64], [4, -0.72, 0.66]]) {
    const tuft = makeMesh(`farm_grass_tuft_${ti}`, tuftGeo, matGrass);
    tuft.position.set(tx, L.plotH + 0.045, tz);
    tuft.rotation.y = ti * 1.1;
    animGroup.add(tuft);
  }
  tuftGeo.dispose();

  // 2. Central Timber Stake & Horizontal Crossbar
  const stakeGeo = makeTaperedTube(
    [[0, 0.04, 0], [0.012, L.waistY * 0.65, 0.008], [-0.010, L.waistY, -0.006], [0.006, L.shoulderY, 0.004], [0, L.headCenterY, 0]],
    [L.rPost * 1.18, L.rPost * 1.05, L.rPost * 0.96, L.rPost * 0.92, L.rPost * 0.78],
    14, 10, { capEnds: true }
  );
  const stakeMesh = markNamedPart(makeMesh('scarecrow_stake', stakeGeo, matWood));
  animGroup.add(stakeMesh);
  stakeGeo.dispose();

  const halfSpan = L.armSpan * 0.5;
  const crossbarGeo = makeTaperedTube(
    [[-halfSpan, L.shoulderY - 0.025, 0], [-halfSpan * 0.45, L.shoulderY + 0.008, 0.008], [0, L.shoulderY, 0], [halfSpan * 0.45, L.shoulderY + 0.012, -0.006], [halfSpan, L.shoulderY - 0.018, 0]],
    [L.rArm * 0.85, L.rArm * 1.02, L.rArm * 1.12, L.rArm * 1.02, L.rArm * 0.85],
    14, 10, { capEnds: true }
  );
  const crossbarMesh = markNamedPart(makeMesh('scarecrow_crossbar', crossbarGeo, matWood));
  animGroup.add(crossbarMesh);
  crossbarGeo.dispose();

  // Crossbar lashing rope at center junction
  const lashPts = [];
  for (let li = 0; li < 16; li++) {
    const a = (li / 16) * Math.PI * 2;
    lashPts.push([Math.cos(a) * 0.075, L.shoulderY + Math.sin(a) * 0.075, Math.sin(a * 2) * 0.055]);
  }
  const lashGeo = makeTaperedTube(lashPts, 0.014, 16, 6, { closed: true });
  const lashMesh = makeMesh('crossbar_lashing', lashGeo, matRope);
  animGroup.add(lashMesh);
  lashGeo.dispose();

  // 3. Stuffed Burlap Torso, Flannel Coat, Belt & Sleeves
  const torsoH = 0.56 * L.hScale;
  const torsoBotY = L.waistY - 0.16 * L.hScale;
  const torsoProfile = [
    [0, 0],
    [0.14 * L.hScale, 0.01 * L.hScale],
    [0.195 * L.hScale, torsoH * 0.18],
    [0.145 * L.hScale, torsoH * 0.42],
    [0.215 * L.hScale, torsoH * 0.74],
    [0.185 * L.hScale, torsoH * 0.94],
    [0.095 * L.hScale, torsoH],
    [0, torsoH]
  ];
  const coatGeo = makeLatheProfile(torsoProfile, 16, [1.06, 1.0, 0.86]);
  const coatMesh = markNamedPart(makeMesh('scarecrow_coat', coatGeo, matCoat));
  coatMesh.position.set(0, torsoBotY, 0);
  animGroup.add(coatMesh);
  coatGeo.dispose();

  // Layered front & back flared coat tails for rich 4-view silhouette
  const coatTailGeo = makeSubdividedSheet(0.36 * L.hScale, 0.24 * L.hScale, 0.022, {
    segX: 6, segY: 4, topWidthRatio: 0.78, bottomWidthRatio: 1.18, curveZ: 0.04, wrapCurvX: 1.1, pleatAmp: 0.015, pleatCount: 3, centered: false
  });
  const backTail = markNamedPart(makeMesh('coat_tail_back', coatTailGeo, matCoat));
  backTail.position.set(0, L.waistY - 0.02 * L.hScale, -0.145 * L.hScale);
  backTail.rotation.y = Math.PI;
  animGroup.add(backTail);
  coatTailGeo.dispose();

  // Front stitched flannel patches & back shoulder patch (asymmetric storytelling)
  const patchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * L.hScale, 0.10 * L.hScale, 0.018, 0.006, 1, 2.5));
  const frontPatch = makeMesh('coat_patch_front', patchGeo, matBurlap);
  frontPatch.position.set(0.08 * L.hScale, L.waistY + 0.14 * L.hScale, 0.17 * L.hScale);
  frontPatch.rotation.set(-0.08, 0.32, 0.14);
  const backPatch = makeMesh('coat_patch_back', patchGeo, matHatBand);
  backPatch.position.set(-0.075 * L.hScale, L.waistY + 0.16 * L.hScale, -0.165 * L.hScale);
  backPatch.rotation.set(0.08, -0.28, -0.16);
  animGroup.add(frontPatch, backPatch);
  patchGeo.dispose();

  // Front buttons down coat placket
  const coatBtnGeo = new THREE.CylinderGeometry(0.020 * L.hScale, 0.020 * L.hScale, 0.014, 10);
  for (let bi = 0; bi < 3; bi++) {
    const btn = makeMesh(`coat_button_${bi + 1}`, coatBtnGeo, matButton);
    btn.rotation.x = Math.PI * 0.5;
    btn.position.set(0, L.waistY + (0.04 + bi * 0.10) * L.hScale, 0.175 * L.hScale);
    animGroup.add(btn);
  }
  coatBtnGeo.dispose();

  // Rope belt cinched around waist + dangling knot tails
  const beltPts = [];
  for (let ri = 0; ri < 20; ri++) {
    const a = (ri / 20) * Math.PI * 2;
    beltPts.push([Math.cos(a) * 0.168 * L.hScale, L.waistY + 0.05 * L.hScale + Math.sin(a * 2) * 0.008, Math.sin(a) * 0.142 * L.hScale]);
  }
  const beltGeo = makeTaperedTube(beltPts, 0.024 * L.hScale, 20, 8, { closed: true });
  const beltMesh = markNamedPart(makeMesh('waist_rope_belt', beltGeo, matRope));
  animGroup.add(beltMesh);
  beltGeo.dispose();

  const beltTailL = makeMesh('belt_rope_tail_l', makeTaperedTube(
    [[0.07 * L.hScale, L.waistY + 0.04 * L.hScale, 0.145 * L.hScale], [0.11 * L.hScale, L.waistY - 0.09 * L.hScale, 0.17 * L.hScale], [0.09 * L.hScale, L.waistY - 0.21 * L.hScale, 0.16 * L.hScale]],
    [0.020 * L.hScale, 0.017 * L.hScale, 0.012 * L.hScale], 8, 6, { capEnds: true }
  ), matRope);
  const beltTailR = makeMesh('belt_rope_tail_r', makeTaperedTube(
    [[0.05 * L.hScale, L.waistY + 0.04 * L.hScale, 0.145 * L.hScale], [0.02 * L.hScale, L.waistY - 0.10 * L.hScale, 0.175 * L.hScale], [0.04 * L.hScale, L.waistY - 0.19 * L.hScale, 0.165 * L.hScale]],
    [0.020 * L.hScale, 0.016 * L.hScale, 0.011 * L.hScale], 8, 6, { capEnds: true }
  ), matRope);
  animGroup.add(beltTailL, beltTailR);

  // Flared flannel sleeves along crossbar + bursting straw cuffs
  const sleeveLen = halfSpan * 0.64;
  const sleeveGeo = makeLatheProfile([
    [0, 0],
    [0.105 * L.hScale, 0.01],
    [0.095 * L.hScale, sleeveLen * 0.45],
    [0.118 * L.hScale, sleeveLen * 0.92],
    [0.088 * L.hScale, sleeveLen],
    [0, sleeveLen]
  ], 12);

  for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
    const sleeve = markNamedPart(makeMesh(`scarecrow_sleeve_${sideTag}`, sleeveGeo, matCoat));
    sleeve.position.set(sgn * 0.14 * L.hScale, L.shoulderY, 0);
    sleeve.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    animGroup.add(sleeve);

    const cuffX = sgn * (0.14 * L.hScale + sleeveLen - 0.02);
    for (let si = 0; si < 5; si++) {
      const ang = (si / 5) * Math.PI * 2 + 0.25;
      const strawGeo = makeTaperedTube([
        [cuffX, L.shoulderY, 0],
        [cuffX + sgn * 0.09 * L.hScale, L.shoulderY + Math.sin(ang) * 0.055 * L.hScale, Math.cos(ang) * 0.055 * L.hScale],
        [cuffX + sgn * 0.17 * L.hScale, L.shoulderY + Math.sin(ang) * 0.085 * L.hScale - 0.025, Math.cos(ang) * 0.085 * L.hScale]
      ], [0.018 * L.hScale, 0.013 * L.hScale, 0.005 * L.hScale], 6, 5, { capEnds: true });
      animGroup.add(makeMesh(`cuff_straw_${sideTag}_${si + 1}`, strawGeo, matStraw));
      strawGeo.dispose();
    }
  }
  sleeveGeo.dispose();

  // Hem straw wisps peeking beneath coat bottom
  for (let hi = 0; hi < 8; hi++) {
    const ang = (hi / 8) * Math.PI * 2 + 0.15;
    const hStrawGeo = makeTaperedTube([
      [Math.cos(ang) * 0.10 * L.hScale, torsoBotY + 0.04, Math.sin(ang) * 0.09 * L.hScale],
      [Math.cos(ang) * 0.16 * L.hScale, torsoBotY - 0.05 * L.hScale, Math.sin(ang) * 0.14 * L.hScale],
      [Math.cos(ang) * 0.19 * L.hScale, torsoBotY - 0.12 * L.hScale, Math.sin(ang) * 0.17 * L.hScale]
    ], [0.018 * L.hScale, 0.012 * L.hScale, 0.005 * L.hScale], 6, 5, { capEnds: true });
    animGroup.add(makeMesh(`hem_straw_${hi + 1}`, hStrawGeo, matStraw));
    hStrawGeo.dispose();
  }

  // 4. Bandana Neckerchief, Sculpted Burlap Head, Facial Features & Tilted Straw Hat
  const neckY = L.headCenterY - L.rHead * 0.86;
  const collarPts = [];
  for (let ni = 0; ni < 16; ni++) {
    const a = (ni / 16) * Math.PI * 2;
    collarPts.push([Math.cos(a) * 0.115 * L.hScale, neckY + Math.sin(a) * 0.012, Math.sin(a) * 0.105 * L.hScale]);
  }
  const collarGeo = makeTaperedTube(collarPts, 0.032 * L.hScale, 16, 8, { closed: true });
  const bandanaCollar = markNamedPart(makeMesh('bandana_collar', collarGeo, matBandana));
  animGroup.add(bandanaCollar);
  collarGeo.dispose();

  const bibGeo = makeBeveledExtrude(
    [[-0.12 * L.hScale, 0.02], [0.12 * L.hScale, 0.02], [0, -0.17 * L.hScale]],
    0.024, 0.008, { axis: 'z', cornerRadius: 0.018, bevelSegments: 1 }
  );
  const bandanaBib = makeMesh('bandana_front_bib', bibGeo, matBandana);
  bandanaBib.position.set(0, neckY - 0.02, 0.125 * L.hScale);
  bandanaBib.rotation.x = -0.28;
  animGroup.add(bandanaBib);
  bibGeo.dispose();

  const headGeo = makeSmoothBlob(L.rHead, {
    wSeg: 16, hSeg: 12, amp: 0.045, freq: 2.8, scaleX: 1.04, scaleY: 1.02, scaleZ: 0.96, seed: 41
  });
  const headMesh = markNamedPart(makeMesh('scarecrow_head', headGeo, matBurlap));
  headMesh.position.set(0, L.headCenterY, 0);
  animGroup.add(headMesh);
  headGeo.dispose();

  // 3D oversized vinyl button eyes + stitched nose + smile decal
  const eyeGeo = new THREE.CylinderGeometry(0.030 * L.hScale, 0.032 * L.hScale, 0.018, 12);
  const eyeGlintGeo = new THREE.SphereGeometry(0.011 * L.hScale, 8, 6);
  for (const [eTag, sgn] of [['l', 1], ['r', -1]]) {
    const eye = makeMesh(`scarecrow_eye_${eTag}`, eyeGeo, matButton);
    eye.position.set(sgn * 0.056 * L.hScale, L.headCenterY + 0.024 * L.hScale, L.rHead * 0.90);
    eye.rotation.set(Math.PI * 0.5, 0, -sgn * 0.24);
    animGroup.add(eye);

    const glint = makeMesh(`scarecrow_eye_glint_${eTag}`, eyeGlintGeo, matGlow, false);
    glint.position.set(sgn * 0.056 * L.hScale, L.headCenterY + 0.024 * L.hScale, L.rHead * 0.94);
    animGroup.add(glint);
  }
  eyeGeo.dispose();
  eyeGlintGeo.dispose();

  const noseGeo = makeLatheProfile([
    [0, 0], [0.024 * L.hScale, 0.005], [0.016 * L.hScale, 0.045 * L.hScale], [0, 0.078 * L.hScale]
  ], 10);
  const noseMesh = makeMesh('scarecrow_nose', noseGeo, matPumpkin);
  noseMesh.position.set(0, L.headCenterY - 0.014 * L.hScale, L.rHead * 0.88);
  noseMesh.rotation.x = Math.PI * 0.5 + 0.08;
  animGroup.add(noseMesh);
  noseGeo.dispose();

  const smileDecalMat = makeCanvasDecal('mat_scarecrow_smile_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B1F16';
    ctx2d.lineWidth = 10;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.18, h * 0.40);
    ctx2d.quadraticCurveTo(w * 0.50, h * 0.76, w * 0.82, h * 0.40);
    ctx2d.stroke();
    ctx2d.lineWidth = 6;
    for (let k = 0; k < 5; k++) {
      const t = 0.25 + k * 0.125;
      const sx = w * t;
      const sy = h * (0.42 + Math.sin(Math.PI * (t - 0.18) / 0.64) * 0.18);
      ctx2d.beginPath();
      ctx2d.moveTo(sx, sy - 14);
      ctx2d.lineTo(sx, sy + 14);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = 'rgba(232, 118, 92, 0.48)';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.16, h * 0.34, 20, 13, 0, 0, Math.PI * 2);
    ctx2d.ellipse(w * 0.84, h * 0.34, 20, 13, 0, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 128, roughness: 0.84, metalness: 0.0 });
  mountSurfaceDecal('scarecrow_smile_decal', headMesh, smileDecalMat, [L.rHead * 1.15, L.rHead * 0.56], {
    face: '+z',
    offsetUV: [0, -0.055 * L.hScale],
    surfaceOffset: 0.005,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Hero Asymmetric Tilted Straw Hat (Brim + Crooked Crown + Ribbon Band + Wheat Sprig)
  const hatGroup = new THREE.Group();
  hatGroup.name = 'scarecrow_hat_group';
  hatGroup.position.set(-0.015 * L.hScale, L.hatBaseY, -0.01 * L.hScale);
  hatGroup.rotation.set(-0.08, 0.12, -0.15);
  animGroup.add(hatGroup);

  const brimGeo = makeLatheProfile([
    [0, -0.015],
    [L.rHead * 0.96, -0.015],
    [L.rHatBrim * 0.72, -0.032],
    [L.rHatBrim, -0.012],
    [L.rHatBrim * 0.98, 0.016],
    [L.rHead * 1.05, 0.032],
    [0, 0.032]
  ], 20, [1.04, 1.0, 0.98]);
  const hatBrim = markNamedPart(makeMesh('scarecrow_hat_brim', brimGeo, matHat));
  hatGroup.add(hatBrim);
  brimGeo.dispose();

  const crownGeo = makeTaperedTube([
    [0, 0.01, 0],
    [0.012 * L.hScale, 0.12 * L.hScale, -0.01 * L.hScale],
    [0.055 * L.hScale, 0.24 * L.hScale, -0.035 * L.hScale],
    [0.125 * L.hScale, 0.31 * L.hScale, -0.055 * L.hScale]
  ], [L.rHead * 1.04, L.rHead * 0.80, L.rHead * 0.44, 0.018 * L.hScale], 14, 14, { capEnds: true });
  const hatCrown = markNamedPart(makeMesh('scarecrow_hat_crown', crownGeo, matHat));
  hatGroup.add(hatCrown);
  crownGeo.dispose();

  const bandPts = [];
  for (let hbi = 0; hbi < 18; hbi++) {
    const a = (hbi / 18) * Math.PI * 2;
    bandPts.push([Math.cos(a) * L.rHead * 1.02, 0.045 * L.hScale, Math.sin(a) * L.rHead * 1.02]);
  }
  const bandGeo = makeTaperedTube(bandPts, 0.022 * L.hScale, 18, 6, { closed: true, profile: 'strap' });
  hatGroup.add(makeMesh('scarecrow_hat_band', bandGeo, matHatBand));
  bandGeo.dispose();

  const hatPatch = makeMesh('hat_brim_patch', makeRoundedBox(0.085 * L.hScale, 0.014, 0.068 * L.hScale, 0.004, 1, 2.5), matCoat);
  hatPatch.position.set(-L.rHatBrim * 0.62, 0.018, 0.08 * L.hScale);
  hatPatch.rotation.y = 0.4;
  hatGroup.add(hatPatch);

  // 5. Optional Hanging Brass Lantern, Perched Crow & Field Signpost
  if (hasLanternAndCrow) {
    const lanX = -(halfSpan - 0.11);
    const lanHookY = L.shoulderY - L.rArm * 0.65;
    const lanTopY = lanHookY - 0.18;

    makeStrutBetween('lantern_chain', [lanX, lanHookY, 0], [lanX, lanTopY + 0.02, 0], 0.009, matIron, { parent: animGroup, embed: 0.018 });

    const lanRing = makeMesh('lantern_hook_ring', new THREE.TorusGeometry(0.026, 0.007, 8, 12), matIron);
    lanRing.position.set(lanX, lanHookY - 0.02, 0);
    animGroup.add(lanRing);

    const lanCapGeo = makeLatheProfile([[0, 0], [0.088, 0], [0.072, 0.032], [0.032, 0.065], [0, 0.078]], 12);
    const lanCap = markNamedPart(makeMesh('lantern_brass_cap', lanCapGeo, matBrass));
    lanCap.position.set(lanX, lanTopY - 0.05, 0);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanBaseGeo = makeLatheProfile([[0, 0], [0.078, 0], [0.084, 0.028], [0.068, 0.042], [0, 0.042]], 12);
    const lanBase = makeMesh('lantern_brass_base', lanBaseGeo, matBrass);
    lanBase.position.set(lanX, lanTopY - 0.24, 0);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanCoreGeo = makeLatheProfile([[0, 0], [0.050, 0.01], [0.058, 0.08], [0.050, 0.14], [0, 0.15]], 12);
    const lanCore = markNamedPart(makeMesh('lantern_glow_core', lanCoreGeo, matGlow, false));
    lanCore.position.set(lanX, lanTopY - 0.20, 0);
    animGroup.add(lanCore);
    lanCoreGeo.dispose();

    for (let ci = 0; ci < 4; ci++) {
      const ca = (ci / 4) * Math.PI * 2 + Math.PI * 0.25;
      makeStrutBetween(
        `lantern_cage_bar_${ci + 1}`,
        [lanX + Math.cos(ca) * 0.068, lanTopY - 0.21, Math.sin(ca) * 0.068],
        [lanX + Math.cos(ca) * 0.072, lanTopY - 0.04, Math.sin(ca) * 0.072],
        0.007, matIron, { parent: animGroup, embed: 0.012 }
      );
    }

    // Perched Stylized Crow on Left Crossbar (+X)
    const crowX = halfSpan - 0.14;
    const crowY = L.shoulderY + L.rArm + 0.055;
    const crowGroup = new THREE.Group();
    crowGroup.name = 'perched_crow_group';
    crowGroup.position.set(crowX, crowY, 0);
    crowGroup.rotation.y = -0.52;
    animGroup.add(crowGroup);

    const crowBody = markNamedPart(makeMesh('crow_body', makeSmoothBlob(0.072, {
      wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.92, scaleY: 0.88, scaleZ: 1.38, seed: 53
    }), matCrow));
    crowBody.rotation.x = -0.25;
    crowGroup.add(crowBody);

    const crowHead = makeMesh('crow_head', makeSmoothBlob(0.050, { wSeg: 10, hSeg: 8, amp: 0.04, seed: 59 }), matCrow);
    crowHead.position.set(0, 0.068, 0.068);
    crowGroup.add(crowHead);

    const crowBeak = makeMesh('crow_beak', makeLatheProfile([[0, 0], [0.018, 0], [0.011, 0.032], [0, 0.062]], 8), matBrass);
    crowBeak.position.set(0, 0.062, 0.108);
    crowBeak.rotation.x = Math.PI * 0.5 + 0.12;
    crowGroup.add(crowBeak);

    const crowTail = makeMesh('crow_tail', makeRoundedBox(0.064, 0.016, 0.11, 0.005, 1, 2.5), matCrow);
    crowTail.position.set(0, -0.025, -0.11);
    crowTail.rotation.x = -0.35;
    crowGroup.add(crowTail);

    const crowWingGeo = makeBeveledExtrude([[0, 0.04], [0.11, 0.02], [0.14, -0.03], [0.02, -0.04]], 0.016, 0.005, { axis: 'x', cornerRadius: 0.008 });
    for (const sgn of [-1, 1]) {
      const wing = makeMesh(`crow_wing_${sgn > 0 ? 'l' : 'r'}`, crowWingGeo, matCrow);
      wing.position.set(sgn * 0.062, 0.005, -0.02);
      wing.rotation.set(-0.22, sgn * 0.12, -sgn * 0.14);
      crowGroup.add(wing);
      makeStrutBetween(`crow_leg_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.022, -0.042, 0.008], [sgn * 0.022, -0.072, 0.008], 0.007, matBrass, { parent: crowGroup, embed: 0.010 });
    }
    crowWingGeo.dispose();

    // Rustic Harvest Signpost (clamped strictly inside ±0.88 m)
    const signX = 0.58;
    const signZ = 0.54;
    makeStrutBetween('field_sign_post', [signX, 0.06, signZ], [signX - 0.02, L.plotH + 0.56, signZ], 0.026, matWood, { parent: animGroup, embed: 0.02 });
    const signBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.22, 0.042, 0.010, 1, 2.5));
    const signBoard = markNamedPart(makeMesh('field_sign_board', signBoardGeo, matWood));
    signBoard.position.set(signX - 0.02, L.plotH + 0.44, signZ + 0.022);
    signBoard.rotation.set(-0.04, -0.32, 0.05);
    animGroup.add(signBoard);
    signBoardGeo.dispose();

    const signDecalMat = makeCanvasDecal('mat_harvest_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#5A3A20';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 58px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('HARVEST', w * 0.5, h * 0.52, w - 64);
    }, { width: 384, height: 192, roughness: 0.72, metalness: 0.04 });
    mountSurfaceDecal('field_sign_face', signBoard, signDecalMat, [0.36, 0.17], {
      face: '+z',
      surfaceOffset: 0.0045,
      parent: signBoard
    });
  }

  // 6. Optional Pumpkin Patch & Bound Hay Bale (Non-Overlapping Within ±0.86 m)
  if (hasPumpkinPatch) {
    const pumpkinSpecs = [
      { id: 1, x: -0.54, z: 0.46, r: 0.19, ry: 0.3 },
      { id: 2, x: -0.22, z: 0.64, r: 0.135, ry: 1.4 },
      { id: 3, x: 0.52, z: -0.46, r: 0.165, ry: -0.8 }
    ];
    for (const pk of pumpkinSpecs) {
      const pGroup = new THREE.Group();
      pGroup.name = `pumpkin_group_${pk.id}`;
      pGroup.position.set(pk.x, L.plotH + pk.r * 0.72, pk.z);
      pGroup.rotation.y = pk.ry;
      animGroup.add(pGroup);

      const lobeGeo = makeSmoothBlob(pk.r * 0.68, {
        wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.84, scaleY: 1.05, scaleZ: 1.05, seed: 70 + pk.id
      });
      for (let li = 0; li < 5; li++) {
        const la = (li / 5) * Math.PI * 2;
        const lobe = makeMesh(`pumpkin_${pk.id}_lobe_${li + 1}`, lobeGeo, matPumpkin);
        lobe.position.set(Math.cos(la) * pk.r * 0.34, 0, Math.sin(la) * pk.r * 0.34);
        lobe.rotation.y = -la;
        pGroup.add(lobe);
      }
      lobeGeo.dispose();

      const stemGeo = makeTaperedTube([
        [0, pk.r * 0.62, 0],
        [0.015, pk.r * 0.92, 0.01],
        [0.042, pk.r * 1.06, -0.01]
      ], [pk.r * 0.16, pk.r * 0.12, pk.r * 0.08], 6, 6, { capEnds: true });
      pGroup.add(makeMesh(`pumpkin_${pk.id}_stem`, stemGeo, matGrass));
      stemGeo.dispose();
    }

    // Bound Golden Hay Bale in Back-Right Quadrant (-X, -Z) for Back-3/4 Richness
    const baleW = 0.56;
    const baleH = 0.34;
    const baleD = 0.38;
    const baleGroup = new THREE.Group();
    baleGroup.name = 'hay_bale_group';
    baleGroup.position.set(-0.48, L.plotH + baleH * 0.5 - 0.01, -0.48);
    baleGroup.rotation.y = 0.28;
    animGroup.add(baleGroup);

    const baleMesh = markNamedPart(makeMesh('farm_hay_bale', makeRoundedBox(baleW, baleH, baleD, 0.045, 2, 2.35), matStraw));
    baleGroup.add(baleMesh);

    for (const [bi, bx] of [[-baleW * 0.26], [baleW * 0.26]].entries()) {
      const strapPts = [
        [bx[0], -baleH * 0.5 - 0.008, -baleD * 0.5 - 0.008],
        [bx[0], baleH * 0.5 + 0.008, -baleD * 0.5 - 0.008],
        [bx[0], baleH * 0.5 + 0.008, baleD * 0.5 + 0.008],
        [bx[0], -baleH * 0.5 - 0.008, baleD * 0.5 + 0.008]
      ];
      const strapGeo = makeTaperedTube(strapPts, 0.013, 12, 6, { closed: true, profile: 'strap' });
      baleGroup.add(makeMesh(`hay_bale_twine_${bi + 1}`, strapGeo, matRope));
      strapGeo.dispose();
    }
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, L.plotH, 0.86], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('roof_mount', animGroup, [0, L.hatTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('tile_center', animGroup, [0, L.plotH, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addCollider({
    name: 'col_farm_plot_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.plotH * 0.5, 0],
    halfExtents: [L.plotW * 0.5, L.plotH * 0.5, L.plotD * 0.5],
    layer: 'terrain'
  });
  addCollider({
    name: 'col_scarecrow_body',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.plotH + L.scarecrowHeight * 0.5, 0],
    radius: 0.24,
    height: L.scarecrowHeight,
    axis: 'y',
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}