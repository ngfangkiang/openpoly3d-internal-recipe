// Asset: ceramic_dinner_plate | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Sculpted glazed ceramic dinner plate with stoneware foot ring, gilded rim, optional stacking, and fine-dining place setting.

export const meta = {
  id: 'ceramic_dinner_plate',
  name: 'Ceramic Dinner Plate',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'tableware_prop', 'stackable_surface', 'customizable_colorway'],
  sceneTags: ['ceramic', 'dinner', 'plate', 'tableware', 'culinary', 'food', 'dining', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center pickup anchor for carrying or serving the ceramic dinner plate',
    top_stack: 'Center of the uppermost plate well for placing food items, bowls, or stacked dishware'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'porcelain_cobalt',
      options: ['porcelain_cobalt', 'celadon_jade', 'terracotta_hearth']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plateDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.44,
      step: 0.02
    },
    hasTableSetting: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    stackCount: {
      type: 'number',
      group: 'structure',
      default: 1,
      min: 1,
      max: 3,
      step: 1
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cobalt Porcelain Setting',
      values: { colorway: 'porcelain_cobalt', accentColor: '', plateDiameter: 0.34, hasTableSetting: true, stackCount: 1, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Single Terracotta Plate',
      values: { colorway: 'terracotta_hearth', accentColor: '', plateDiameter: 0.28, hasTableSetting: false, stackCount: 1, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Celadon 3-Tier Banquet',
      values: { colorway: 'celadon_jade', accentColor: '', plateDiameter: 0.42, hasTableSetting: true, stackCount: 3, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Candlelit Cobalt Duo',
      values: { colorway: 'porcelain_cobalt', accentColor: '#FF9E2C', plateDiameter: 0.36, hasTableSetting: true, stackCount: 2, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stacked Hearth Plates',
      values: { colorway: 'terracotta_hearth', accentColor: '#D4A24C', plateDiameter: 0.38, hasTableSetting: false, stackCount: 2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ceramic_soup_bowl',
    'porcelain_tea_cup',
    'wooden_serving_tray',
    'glazed_roast_chicken_platter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout, rand,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
    makeTaperedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['porcelain_cobalt', 'celadon_jade', 'terracotta_hearth'], 'porcelain_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plateDiameter = clamp(options.plateDiameter, 0.26, 0.44, 0.34);
  const hasTableSetting = options.hasTableSetting !== undefined ? Boolean(options.hasTableSetting) : true;
  const stackCount = clampInt(options.stackCount, 1, 3, 1);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, plateDiameter, hasTableSetting, stackCount, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    porcelain_cobalt: {
      glaze: '#F5F2EB',
      verge: '#2B5B9E',
      clay: '#B8A894',
      gold: '#D4A24C',
      steel: '#BCC7D4',
      placemat: '#C9B38C',
      linen: '#34598A',
      jewel: '#2F81F7'
    },
    celadon_jade: {
      glaze: '#CFE0D4',
      verge: '#4A7C64',
      clay: '#A69888',
      gold: '#DFB256',
      steel: '#C2CDD8',
      placemat: '#A88E68',
      linen: '#EFE9DC',
      jewel: '#3FB950'
    },
    terracotta_hearth: {
      glaze: '#EDE0CC',
      verge: '#B45638',
      clay: '#9E583B',
      gold: '#C88D42',
      steel: '#AAB4BE',
      placemat: '#7E5A3C',
      linen: '#C46444',
      jewel: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.porcelain_cobalt;
  const accentHex = resolveHex(accentColor, pal.jewel);

  const rPlate = plateDiameter * 0.5 * S;
  const plateH = 0.032 * S;
  const footH = 0.007 * S;
  const placematH = hasTableSetting ? 0.009 * S : 0;
  const plateBaseY = hasTableSetting ? placematH - 0.0015 * S : 0;
  const placematW = rPlate * 2 + 0.24 * S;
  const placematD = Math.max(rPlate * 2 + 0.09 * S, 0.28 * S);
  const cutleryLen = 0.205 * S;
  const napkinX = rPlate + 0.058 * S;
  const knifeX = -(rPlate + 0.046 * S);
  const spoonX = -(rPlate + 0.084 * S);

  const L = strictLayout({
    S,
    rPlate,
    plateH,
    footH,
    placematH,
    plateBaseY,
    placematW,
    placematD,
    cutleryLen,
    napkinX,
    knifeX,
    spoonX,
    hasTableSetting,
    stackCount
  });

  const matGlaze = makeMat('mat_plate_glaze', 'primary_surface', {
    color: pal.glaze,
    roughness: 0.14,
    metalness: 0.04,
    clearcoat: 0.65,
    clearcoatRoughness: 0.10,
    hdrClearcoat: 0.88,
    hdrClearcoatRoughness: 0.08,
    aoMode: 'warm'
  });
  const matVerge = makeMat('mat_plate_verge', 'secondary_trim', {
    color: pal.verge,
    roughness: 0.22,
    metalness: 0.06,
    clearcoat: 0.45,
    clearcoatRoughness: 0.14
  });
  const matClay = makeMat('mat_plate_clay', 'stone_mineral', {
    color: pal.clay,
    roughness: 0.88,
    metalness: 0.02,
    weathering: roleProfile.weatheringPreset
  });
  const matGold = makeMat('mat_plate_gold', 'metal_hardware', {
    color: pal.gold,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_plate_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.20,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matPlacemat = makeMat('mat_plate_placemat', 'cloth_accent', {
    color: pal.placemat,
    roughness: 0.86,
    metalness: 0.0,
    microKind: 'woven_basket'
  });
  const matLinen = makeMat('mat_plate_linen', 'cloth_accent', {
    color: pal.linen,
    roughness: 0.80,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matCrestGem = makeMat('mat_plate_crest_gem', 'emissive_core', {
    color: accentHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: accentHex,
    emissiveIntensity: nightMode ? 1.15 : 0.06,
    dayEmissive: accentHex,
    dayEmissiveIntensity: 0.06,
    nightEmissive: accentHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.porcelain_cobalt;
    const gHex = rHex(applied.accentColor, p.jewel);
    if (matByName.mat_plate_glaze) matByName.mat_plate_glaze.color.set(p.glaze);
    if (matByName.mat_plate_verge) matByName.mat_plate_verge.color.set(p.verge);
    if (matByName.mat_plate_clay) matByName.mat_plate_clay.color.set(p.clay);
    if (matByName.mat_plate_gold) matByName.mat_plate_gold.color.set(p.gold);
    if (matByName.mat_plate_steel) matByName.mat_plate_steel.color.set(p.steel);
    if (matByName.mat_plate_placemat) matByName.mat_plate_placemat.color.set(p.placemat);
    if (matByName.mat_plate_linen) matByName.mat_plate_linen.color.set(p.linen);
    if (matByName.mat_plate_crest_gem) {
      matByName.mat_plate_crest_gem.color.set(gHex);
      setDayEmissive(matByName.mat_plate_crest_gem, gHex, 0.06);
      setNightEmissive(matByName.mat_plate_crest_gem, gHex, 1.15);
    }
  });

  const radialSeg = lodSeg(32, 18);
  const tierScales = [1.0, 0.78, 0.56];
  let curBaseY = L.plateBaseY;
  let topPlateMesh = null;
  let topWellY = L.plateBaseY;
  let topRWell = L.rPlate * 0.62;
  let totalPlateTopY = L.plateBaseY + L.plateH;

  for (let t = 0; t < L.stackCount; t++) {
    const tf = tierScales[t];
    const rOuter = L.rPlate * tf;
    const hTier = L.plateH * (t === 0 ? 1.0 : t === 1 ? 0.88 : 0.78);
    const fH = L.footH * (t === 0 ? 1.0 : 0.85);
    const rFoot = rOuter * 0.54;
    const rFootIn = rOuter * 0.46;
    const rWell = rOuter * 0.64;
    const y0 = curBaseY;
    const yBodyBase = y0 + fH - 0.0018 * S;
    const yWell = y0 + fH + 0.006 * S;
    const yRimTop = y0 + hTier;

    const footGeo = makeLatheProfile([
      [0, y0 + 0.0022 * S],
      [rFootIn, y0 + 0.0022 * S],
      [rFootIn + 0.002 * S, y0],
      [rFoot, y0],
      [rFoot + 0.004 * S, y0 + fH + 0.002 * S],
      [0, y0 + fH + 0.002 * S]
    ], radialSeg);
    const footMesh = markNamedPart(makeMesh(`plate_foot_ring_${t + 1}`, footGeo, matClay));
    animGroup.add(footMesh);
    footGeo.dispose();

    const bodyGeo = makeLatheProfile([
      [0, yBodyBase],
      [rFoot * 0.96, yBodyBase],
      [rOuter * 0.76, yBodyBase + (hTier - fH) * 0.34],
      [rOuter * 0.94, yBodyBase + (hTier - fH) * 0.74],
      [rOuter, yRimTop - 0.003 * S],
      [rOuter, yRimTop + 0.001 * S],
      [rOuter - 0.006 * S, yRimTop + 0.0035 * S],
      [rOuter * 0.82, yWell + (yRimTop - yWell) * 0.52],
      [rWell, yWell + 0.0048 * S],
      [rWell * 0.88, yWell],
      [0, yWell]
    ], radialSeg);
    const bodyMesh = markNamedPart(makeMesh(`plate_body_${t + 1}`, bodyGeo, matGlaze));
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    const rimTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rOuter - 0.004 * S, yRimTop - 0.0042 * S],
      [rOuter + 0.0024 * S, yRimTop - 0.0036 * S],
      [rOuter + 0.0024 * S, yRimTop + 0.0022 * S],
      [rOuter - 0.0055 * S, yRimTop + 0.0042 * S],
      [rOuter - 0.0078 * S, yRimTop + 0.0016 * S],
      [rOuter - 0.004 * S, yRimTop - 0.0042 * S]
    ], radialSeg));
    const rimTrimMesh = markNamedPart(makeMesh(`plate_outer_rim_trim_${t + 1}`, rimTrimGeo, matGold));
    animGroup.add(rimTrimMesh);
    rimTrimGeo.dispose();

    const vergeGeo = new THREE.TorusGeometry(rWell, 0.0028 * S, 8, radialSeg);
    const vergeMesh = makeMesh(`plate_inner_verge_ring_${t + 1}`, vergeGeo, matVerge);
    vergeMesh.rotation.x = Math.PI * 0.5;
    vergeMesh.position.set(0, yWell + 0.0052 * S, 0);
    animGroup.add(vergeMesh);
    vergeGeo.dispose();

    if (t === 0) {
      const rBossTrack = rOuter * 0.84;
      const yBoss = yWell + (yRimTop - yWell) * 0.56;
      const bossGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
      for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI) * 0.25;
        const boss = makeMesh(`plate_rim_boss_${i + 1}`, bossGeo, matVerge);
        boss.scale.set(1.0, 0.42, 1.0);
        boss.position.set(Math.cos(ang) * rBossTrack, yBoss, Math.sin(ang) * rBossTrack);
        animGroup.add(boss);
      }
      bossGeo.dispose();

      for (let k = 0; k < 4; k++) {
        const baseAng = (k * 0.5 + 0.25) * Math.PI;
        const arcPts = [];
        for (let step = -2; step <= 2; step++) {
          const a = baseAng + step * 0.11;
          arcPts.push([Math.cos(a) * rBossTrack, yBoss + 0.0012 * S, Math.sin(a) * rBossTrack]);
        }
        const arcGeo = makeTaperedTube(arcPts, [0.0022 * S, 0.0032 * S, 0.0022 * S], 8, 6, { profile: 'd_trim' });
        animGroup.add(makeMesh(`plate_rim_filigree_${k + 1}`, arcGeo, matGold));
        arcGeo.dispose();
      }

      const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.015 * S, 0.010 * S], [0.015 * S, 0.010 * S], [0.011 * S, -0.010 * S], [0, -0.016 * S], [-0.011 * S, -0.010 * S]],
        0.006 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1 }
      ));
      const crest = markNamedPart(makeMesh('plate_rim_crest', crestGeo, matGold));
      crest.position.set(0, yBoss + 0.0018 * S, -rBossTrack);
      crest.rotation.x = 0.14;
      animGroup.add(crest);
      crestGeo.dispose();

      const gemGeo = new THREE.SphereGeometry(0.0052 * S, 8, 6);
      const gemMesh = makeMesh('plate_crest_jewel', gemGeo, matCrestGem, false);
      gemMesh.scale.set(1.0, 0.55, 1.0);
      gemMesh.position.set(0, yBoss + 0.0052 * S, -rBossTrack);
      animGroup.add(gemMesh);
      gemGeo.dispose();
    }

    topPlateMesh = bodyMesh;
    topWellY = yWell;
    topRWell = rWell;
    totalPlateTopY = yRimTop + 0.004 * S;
    curBaseY = yWell - 0.0012 * S;
  }

  const matMedallionDecal = makeCanvasDecal('mat_plate_medallion_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.clearRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.verge;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = pal.gold;
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.39, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx2d.save();
      ctx2d.translate(cx + Math.cos(a) * w * 0.30, cy + Math.sin(a) * w * 0.30);
      ctx2d.rotate(a);
      ctx2d.fillStyle = i % 2 === 0 ? pal.verge : pal.gold;
      ctx2d.beginPath();
      ctx2d.ellipse(0, 0, w * 0.055, w * 0.024, 0, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.restore();
    }

    ctx2d.fillStyle = pal.gold;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.075, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = pal.verge;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.14, 0, Math.PI * 2);
    ctx2d.stroke();
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.18,
    metalness: 0.12
  });

  const decalDiam = topRWell * 1.48;
  mountSurfaceDecal('plate_well_medallion', topPlateMesh, matMedallionDecal, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0042 * S,
    snapToGeometry: true,
    conformToSurface: 'auto',
    parent: animGroup
  });

  if (L.hasTableSetting) {
    const matGeo = makeRoundedBox(L.placematW, L.placematH, L.placematD, 0.004 * S, 2, 2.4);
    const placematMesh = markNamedPart(makeMesh('table_placemat_base', matGeo, matPlacemat));
    placematMesh.position.set(0, L.placematH * 0.5, 0);
    animGroup.add(placematMesh);
    matGeo.dispose();

    const pmHW = L.placematW * 0.5 - 0.014 * S;
    const pmHD = L.placematD * 0.5 - 0.014 * S;
    const pmY = L.placematH + 0.0008 * S;
    const borderGeo = makeTaperedTube([
      [-pmHW, pmY, -pmHD],
      [pmHW, pmY, -pmHD],
      [pmHW, pmY, pmHD],
      [-pmHW, pmY, pmHD]
    ], 0.0026 * S, 24, 6, { closed: true, profile: 'strap' });
    animGroup.add(makeMesh('table_placemat_border', borderGeo, matVerge));
    borderGeo.dispose();

    const napYaw = (rand() - 0.5) * 0.06;
    const napW = 0.064 * S;
    const napD = L.cutleryLen * 0.96;
    const napH = 0.012 * S;
    const napLowerGeo = makeRoundedBox(napW, napH, napD, 0.004 * S, 2, 2.3);
    const napLower = markNamedPart(makeMesh('table_napkin_fold', napLowerGeo, matLinen));
    napLower.position.set(L.napkinX, L.placematH + napH * 0.5 - 0.001 * S, 0);
    napLower.rotation.y = napYaw;
    animGroup.add(napLower);
    napLowerGeo.dispose();

    const napBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(napW + 0.008 * S, napH + 0.006 * S, 0.026 * S, 0.004 * S, 1, 2.6));
    const napBand = markNamedPart(makeMesh('table_napkin_ring', napBandGeo, matGold));
    napBand.position.set(L.napkinX, L.placematH + napH * 0.5, 0.012 * S);
    napBand.rotation.y = napYaw;
    animGroup.add(napBand);
    napBandGeo.dispose();

    const forkY = L.placematH + napH + 0.004 * S;
    const forkHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.006 * S, L.cutleryLen * 0.58, 0.0025 * S, 1, 2.6));
    const forkHandle = markNamedPart(makeMesh('cutlery_fork_handle', forkHandleGeo, matSteel));
    forkHandle.position.set(L.napkinX, forkY, L.cutleryLen * 0.16);
    forkHandle.rotation.y = napYaw;
    animGroup.add(forkHandle);
    forkHandleGeo.dispose();

    const forkHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.0045 * S, 0.022 * S, 0.002 * S, 1, 2.5));
    const forkHead = makeMesh('cutlery_fork_shoulder', forkHeadGeo, matSteel);
    forkHead.position.set(L.napkinX, forkY, -L.cutleryLen * 0.15);
    forkHead.rotation.y = napYaw;
    animGroup.add(forkHead);
    forkHeadGeo.dispose();

    const tineGeo = makeRoundedBox(0.0038 * S, 0.0036 * S, 0.046 * S, 0.0014 * S, 1, 2.4);
    for (const [ti, tx] of [[1, -0.0082 * S], [2, 0], [3, 0.0082 * S]]) {
      const tine = makeMesh(`cutlery_fork_tine_${ti}`, tineGeo, matSteel);
      tine.position.set(L.napkinX + tx, forkY, -L.cutleryLen * 0.28);
      tine.rotation.y = napYaw;
      animGroup.add(tine);
    }
    tineGeo.dispose();

    const knifeY = L.placematH + 0.0045 * S;
    const knifeHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.0085 * S, L.cutleryLen * 0.44, 0.003 * S, 1, 2.6));
    const knifeHandle = markNamedPart(makeMesh('cutlery_knife_handle', knifeHandleGeo, matSteel));
    knifeHandle.position.set(L.knifeX, knifeY, L.cutleryLen * 0.22);
    animGroup.add(knifeHandle);
    knifeHandleGeo.dispose();

    const knifeBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.006 * S, 0], [0.008 * S, 0], [0.008 * S, L.cutleryLen * 0.46], [0.001 * S, L.cutleryLen * 0.54], [-0.006 * S, L.cutleryLen * 0.44]],
      0.0036 * S, 0.001 * S, { axis: 'y', cornerRadius: 0.002 * S, bevelSegments: 1 }
    ));
    const knifeBlade = markNamedPart(makeMesh('cutlery_knife_blade', knifeBladeGeo, matSteel));
    knifeBlade.position.set(L.knifeX, knifeY, 0.005 * S);
    knifeBlade.rotation.y = Math.PI;
    animGroup.add(knifeBlade);
    knifeBladeGeo.dispose();

    const spoonHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.011 * S, 0.0065 * S, L.cutleryLen * 0.56, 0.0025 * S, 1, 2.6));
    const spoonHandle = markNamedPart(makeMesh('cutlery_spoon_handle', spoonHandleGeo, matSteel));
    spoonHandle.position.set(L.spoonX, knifeY, L.cutleryLen * 0.14);
    animGroup.add(spoonHandle);
    spoonHandleGeo.dispose();

    const spoonBowlGeo = makeLatheProfile([
      [0, 0], [0.015 * S, 0.002 * S], [0.018 * S, 0.007 * S], [0.014 * S, 0.0075 * S], [0, 0.003 * S]
    ], 14, [0.85, 1.0, 1.45]);
    const spoonBowl = makeMesh('cutlery_spoon_bowl', spoonBowlGeo, matSteel);
    spoonBowl.position.set(L.spoonX, L.placematH + 0.0005 * S, -L.cutleryLen * 0.20);
    animGroup.add(spoonBowl);
    spoonBowlGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, totalPlateTopY * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', animGroup, [0, topWellY + 0.002 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_ceramic_plate_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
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