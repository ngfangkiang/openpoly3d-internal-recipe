// Asset: ceramic_floor_vase | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center
// Sculpted hollow-mouth glazed ceramic floor vase on a carved wooden plinth with optional handles & botanical stems.

export const meta = {
  id: 'ceramic_floor_vase',
  name: 'Ceramic Floor Vase',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interior_decor', 'customizable_colorway'],
  sceneTags: ['interior', 'vase', 'ceramic', 'decor', 'pottery', 'botanical', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Centered at the ceramic vase mouth rim for custom floral arrangements or tall stems',
    interior_socket: 'Inside the recessed hollow ceramic neck cavity for drop-in botanical props or ambient glow'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'celadon_porcelain',
      options: ['celadon_porcelain', 'cobalt_ming', 'terracotta_earth']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    vaseHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.70,
      max: 1.10,
      step: 0.05
    },
    hasBotanicalBranches: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideHandles: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Celadon Botanical Vase',
      values: { colorway: 'celadon_porcelain', accentColor: '', vaseHeight: 0.88, hasBotanicalBranches: true, hasSideHandles: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Terracotta Vessel',
      values: { colorway: 'terracotta_earth', accentColor: '', vaseHeight: 0.70, hasBotanicalBranches: false, hasSideHandles: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Cobalt Amphora',
      values: { colorway: 'cobalt_ming', accentColor: '', vaseHeight: 1.10, hasBotanicalBranches: true, hasSideHandles: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Evening Gallery Glow',
      values: { colorway: 'cobalt_ming', accentColor: '#FF9E2C', vaseHeight: 0.92, hasBotanicalBranches: true, hasSideHandles: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sculptural Handled Urn',
      values: { colorway: 'terracotta_earth', accentColor: '#00E5FF', vaseHeight: 1.00, hasBotanicalBranches: false, hasSideHandles: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'walnut_side_table',
    'woven_rattan_floor_lamp',
    'framed_botanical_print',
    'ceramic_tabletop_planter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['celadon_porcelain', 'cobalt_ming', 'terracotta_earth'], 'celadon_porcelain');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const vaseHeight = clamp(options.vaseHeight, 0.70, 1.10, 0.88);
  const hasBotanicalBranches = options.hasBotanicalBranches !== undefined ? Boolean(options.hasBotanicalBranches) : true;
  const hasSideHandles = options.hasSideHandles !== undefined ? Boolean(options.hasSideHandles) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, vaseHeight, hasBotanicalBranches, hasSideHandles, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    celadon_porcelain: {
      ceramic: '#8FB9A8',
      trim: '#E8DFCF',
      wood: '#7A4F2B',
      brass: '#D4A24C',
      foliage: '#4E7D5B',
      plume: '#E9DEC9',
      stem: '#6B4E37',
      glow: '#FF9E2C',
      motifBg: '#F4EFE4',
      motifInk: '#3D6B59'
    },
    cobalt_ming: {
      ceramic: '#EDE8DC',
      trim: '#2A5298',
      wood: '#4E3422',
      brass: '#E2B454',
      foliage: '#3B6E5C',
      plume: '#F2E5D0',
      stem: '#5A3E2B',
      glow: '#FFAE42',
      motifBg: '#F7F3E8',
      motifInk: '#1E4080'
    },
    terracotta_earth: {
      ceramic: '#C46D4E',
      trim: '#DFC5A5',
      wood: '#5E3D26',
      brass: '#C89646',
      foliage: '#637A4B',
      plume: '#E6CFA8',
      stem: '#5C4330',
      glow: '#FF9E2C',
      motifBg: '#EBD7BD',
      motifInk: '#8A3E24'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.celadon_porcelain;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const standFootH = 0.048 * S;
  const standPlinthH = 0.056 * S;
  const standTopY = standFootH + standPlinthH;
  const rStand = 0.215 * S;
  const vaseH = vaseHeight * S;
  const rFoot = 0.145 * S;
  const rBelly = 0.235 * S;
  const rNeck = 0.095 * S;
  const rLip = 0.128 * S;
  const rMedallion = 0.068 * S;
  const bellyY = standTopY + vaseH * 0.49;

  const L = strictLayout({
    S, standFootH, standPlinthH, standTopY, rStand,
    vaseH, rFoot, rBelly, rNeck, rLip, rMedallion, bellyY,
    hasBotanicalBranches, hasSideHandles
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matCeramic = makeMat('mat_vase_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.42, metalness: 0.04,
    hdrClearcoat: 0.52, hdrClearcoatRoughness: 0.16, surfaceFinish: 'satin'
  });
  const matTrim = makeMat('mat_vase_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.02, microKind: 'stone'
  });
  const matWood = makeMat('mat_vase_stand_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matBrass = makeMat('mat_vase_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matFoliage = makeMat('mat_vase_foliage', 'cloth_accent', {
    color: pal.foliage, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matPlume = makeMat('mat_vase_plume', 'cloth_accent', {
    color: pal.plume, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matStem = makeMat('mat_vase_stem', 'wood_natural', {
    color: pal.stem, roughness: 0.78, metalness: 0.02, microKind: 'bark'
  });
  const matGlow = makeMat('mat_vase_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.celadon_porcelain;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_vase_ceramic) matByName.mat_vase_ceramic.color.set(p.ceramic);
    if (matByName.mat_vase_trim) matByName.mat_vase_trim.color.set(p.trim);
    if (matByName.mat_vase_stand_wood) matByName.mat_vase_stand_wood.color.set(p.wood);
    if (matByName.mat_vase_brass) matByName.mat_vase_brass.color.set(p.brass);
    if (matByName.mat_vase_foliage) matByName.mat_vase_foliage.color.set(p.foliage);
    if (matByName.mat_vase_plume) matByName.mat_vase_plume.color.set(p.plume);
    if (matByName.mat_vase_stem) matByName.mat_vase_stem.color.set(p.stem);
    if (matByName.mat_vase_glow) {
      matByName.mat_vase_glow.color.set(gHex);
      setDayEmissive(matByName.mat_vase_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_vase_glow, gHex, 1.45);
    }
  });

  // 1. Carved Wooden Pedestal Stand & Feet
  const standGeo = makeLatheProfile([
    [0, L.standFootH * 0.72],
    [L.rStand * 0.88, L.standFootH * 0.72],
    [L.rStand * 0.96, L.standFootH + L.standPlinthH * 0.18],
    [L.rStand, L.standFootH + L.standPlinthH * 0.56],
    [L.rStand * 0.94, L.standTopY],
    [L.rFoot * 1.06, L.standTopY],
    [L.rFoot * 1.02, L.standTopY - 0.012 * S],
    [0, L.standTopY - 0.012 * S]
  ], 24);
  const standMesh = markNamedPart(makeMesh('vase_stand_plinth', standGeo, matWood));
  animGroup.add(standMesh);
  standGeo.dispose();

  const seatRingGeo = makeLatheProfile([
    [L.rFoot * 1.01, L.standTopY - 0.008 * S],
    [L.rFoot * 1.12, L.standTopY - 0.008 * S],
    [L.rFoot * 1.14, L.standTopY + 0.004 * S],
    [L.rFoot * 1.02, L.standTopY + 0.004 * S],
    [L.rFoot * 1.01, L.standTopY - 0.008 * S]
  ], 24);
  const seatRing = markNamedPart(makeMesh('vase_stand_seat_ring', seatRingGeo, matBrass));
  animGroup.add(seatRing);
  seatRingGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.standFootH + 0.018 * S, 0.056 * S, 0.012 * S, 2, smoothVal, 0.86));
  const ferruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.018 * S, 0.062 * S, 0.006 * S, 1, 2.5));
  const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.032 * S, 0.028 * S, 0.008 * S, 2, smoothVal));
  const uplightGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);

  for (let i = 0; i < 4; i++) {
    const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
    const fx = Math.cos(ang) * (L.rStand * 0.72);
    const fz = Math.sin(ang) * (L.rStand * 0.72);

    const foot = makeMesh(`vase_stand_foot_${i + 1}`, footGeo, matWood);
    foot.position.set(fx, (L.standFootH + 0.018 * S) * 0.5, fz);
    foot.rotation.y = -ang;
    animGroup.add(foot);

    const ferrule = makeMesh(`vase_stand_ferrule_${i + 1}`, ferruleGeo, matBrass);
    ferrule.position.set(fx, 0.009 * S, fz);
    ferrule.rotation.y = -ang;
    animGroup.add(ferrule);

    const apronAng = i * (Math.PI * 0.5);
    const apron = makeMesh(`vase_stand_apron_${i + 1}`, apronGeo, matWood);
    apron.position.set(Math.cos(apronAng) * (L.rStand * 0.80), L.standFootH * 0.78, Math.sin(apronAng) * (L.rStand * 0.80));
    apron.rotation.y = -apronAng + Math.PI * 0.5;
    animGroup.add(apron);

    const uplight = makeMesh(`vase_stand_uplight_${i + 1}`, uplightGeo, matGlow, false);
    uplight.position.set(Math.cos(ang) * (L.rStand * 0.86), L.standTopY + 0.003 * S, Math.sin(ang) * (L.rStand * 0.86));
    animGroup.add(uplight);
  }
  footGeo.dispose(); ferruleGeo.dispose(); apronGeo.dispose(); uplightGeo.dispose();

  const makerPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.026 * S, 0.012 * S, 0.004 * S, 1, 2.6));
  const makerPlaque = markNamedPart(makeMesh('vase_maker_plaque', makerPlaqueGeo, matBrass));
  makerPlaque.position.set(0, L.standFootH + L.standPlinthH * 0.52, L.rStand - 0.002 * S);
  animGroup.add(makerPlaque);
  makerPlaqueGeo.dispose();

  // 2. Sculpted Hollow-Mouth Ceramic Vase Body
  const y0 = L.standTopY - 0.010 * S;
  const vh = L.vaseH + 0.010 * S;
  const vaseGeo = makeLatheProfile([
    [0, y0],
    [L.rFoot * 0.96, y0],
    [L.rFoot * 1.03, y0 + 0.035 * vh],
    [L.rFoot * 0.98, y0 + 0.075 * vh],
    [L.rBelly * 0.72, y0 + 0.17 * vh],
    [L.rBelly * 0.92, y0 + 0.31 * vh],
    [L.rBelly, y0 + 0.48 * vh],
    [L.rBelly * 0.95, y0 + 0.62 * vh],
    [L.rBelly * 0.74, y0 + 0.74 * vh],
    [L.rNeck * 1.12, y0 + 0.82 * vh],
    [L.rNeck, y0 + 0.89 * vh],
    [L.rNeck * 1.10, y0 + 0.95 * vh],
    [L.rLip, y0 + 0.985 * vh],
    [L.rLip * 0.95, y0 + vh],
    [L.rLip * 0.80, y0 + vh],
    [L.rNeck * 0.76, y0 + 0.94 * vh],
    [L.rNeck * 0.70, y0 + 0.84 * vh],
    [L.rNeck * 0.66, y0 + 0.58 * vh],
    [0, y0 + 0.56 * vh]
  ], 28);
  const vaseMesh = markNamedPart(makeMesh('vase_body_main', vaseGeo, matCeramic));
  animGroup.add(vaseMesh);
  vaseGeo.dispose();

  // 3. Stepped Ceramic Trim Rings & Brass Collars
  const makeBandGeo = (rIn, rOut, yBot, yTop) => makeLatheProfile([
    [rIn, yBot],
    [rOut, yBot],
    [rOut + 0.005 * S, (yBot + yTop) * 0.5],
    [rOut, yTop],
    [rIn, yTop],
    [rIn, yBot]
  ], 26);

  const footBandGeo = makeBandGeo(L.rFoot * 0.88, L.rFoot * 1.06, y0 + 0.012 * vh, y0 + 0.055 * vh);
  const footBand = markNamedPart(makeMesh('vase_foot_bisque_ring', footBandGeo, matTrim));
  animGroup.add(footBand);
  footBandGeo.dispose();

  const lowerBellyBandGeo = makeBandGeo(L.rBelly * 0.84, L.rBelly * 0.945, y0 + 0.29 * vh, y0 + 0.325 * vh);
  const lowerBellyBand = markNamedPart(makeMesh('vase_belly_band_lower', lowerBellyBandGeo, matTrim));
  animGroup.add(lowerBellyBand);
  lowerBellyBandGeo.dispose();

  const upperBellyBandGeo = makeBandGeo(L.rBelly * 0.78, L.rBelly * 0.885, y0 + 0.67 * vh, y0 + 0.705 * vh);
  const upperBellyBand = markNamedPart(makeMesh('vase_belly_band_upper', upperBellyBandGeo, matTrim));
  animGroup.add(upperBellyBand);
  upperBellyBandGeo.dispose();

  const neckCollarGeo = makeBandGeo(L.rNeck * 0.92, L.rNeck * 1.12, y0 + 0.84 * vh, y0 + 0.875 * vh);
  const neckCollar = markNamedPart(makeMesh('vase_neck_collar', neckCollarGeo, matBrass));
  animGroup.add(neckCollar);
  neckCollarGeo.dispose();

  const lipInlayGeo = makeBandGeo(L.rLip * 0.86, L.rLip * 1.03, y0 + 0.972 * vh, y0 + 0.996 * vh);
  const lipInlay = markNamedPart(makeMesh('vase_lip_inlay', lipInlayGeo, matBrass));
  animGroup.add(lipInlay);
  lipInlayGeo.dispose();

  // 4. Front & Back Ceramic Medallions + Glazed Botanical Crest Decals
  const medPts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    medPts.push([Math.cos(a) * L.rMedallion, Math.sin(a) * L.rMedallion]);
  }
  const medGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(medPts, 0.036 * S, 0.008 * S, {
    axis: 'z', bevelSegments: 2, smoothBevel: true
  }));

  const matMedallionDecal = makeCanvasDecal('mat_vase_medallion_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = pal.motifBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = pal.motifInk;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.35, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.motifInk;
    for (let p = 0; p < 8; p++) {
      const pa = (p / 8) * Math.PI * 2;
      ctx2d.save();
      ctx2d.translate(cx + Math.cos(pa) * w * 0.17, cy + Math.sin(pa) * h * 0.17);
      ctx2d.rotate(pa);
      ctx2d.beginPath();
      ctx2d.ellipse(0, 0, w * 0.11, h * 0.048, 0, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.restore();
    }

    ctx2d.fillStyle = pal.brass;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.085, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.08 });

  const medFront = markNamedPart(makeMesh('vase_medallion_front', medGeo, matTrim));
  medFront.position.set(0, L.bellyY, L.rBelly - 0.008 * S);
  animGroup.add(medFront);
  mountSurfaceDecal('vase_medallion_decal_front', medFront, matMedallionDecal, [L.rMedallion * 1.56, L.rMedallion * 1.56], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const medBack = markNamedPart(makeMesh('vase_medallion_back', medGeo, matTrim));
  medBack.position.set(0, L.bellyY, -(L.rBelly - 0.008 * S));
  animGroup.add(medBack);
  mountSurfaceDecal('vase_medallion_decal_back', medBack, matMedallionDecal, [L.rMedallion * 1.56, L.rMedallion * 1.56], {
    face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });
  medGeo.dispose();

  // 5. Optional Sculpted Amphora Side Handles
  if (L.hasSideHandles) {
    const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.046 * S, 0.046 * S, 0.012 * S, 2, smoothVal));
    for (const sgn of [-1, 1]) {
      const side = sgn > 0 ? 'l' : 'r';
      const handlePts = [
        [sgn * (L.rNeck - 0.012 * S), y0 + 0.86 * vh, 0],
        [sgn * (L.rNeck + 0.085 * S), y0 + 0.87 * vh, 0],
        [sgn * (L.rBelly + 0.048 * S), y0 + 0.77 * vh, 0],
        [sgn * (L.rBelly + 0.036 * S), y0 + 0.66 * vh, 0],
        [sgn * (L.rBelly * 0.91 - 0.012 * S), y0 + 0.61 * vh, 0]
      ];
      const handleGeo = makeTaperedTube(handlePts, [0.018 * S, 0.016 * S, 0.015 * S, 0.017 * S, 0.020 * S], 18, 10, {
        profile: 'd_trim', aspect: 1.25, normalHint: [0, 0, 1]
      });
      const handleMesh = markNamedPart(makeMesh(`vase_handle_${side}`, handleGeo, matCeramic));
      animGroup.add(handleMesh);
      handleGeo.dispose();

      const bossTop = makeMesh(`vase_handle_boss_top_${side}`, bossGeo, matBrass);
      bossTop.position.set(sgn * (L.rNeck + 0.002 * S), y0 + 0.86 * vh, 0);
      animGroup.add(bossTop);

      const bossBot = makeMesh(`vase_handle_boss_bot_${side}`, bossGeo, matBrass);
      bossBot.position.set(sgn * (L.rBelly * 0.91), y0 + 0.61 * vh, 0);
      animGroup.add(bossBot);
    }
    bossGeo.dispose();
  }

  // 6. Optional Artisan Botanical Branches, Pampas Plumes & Blossom Buds
  if (L.hasBotanicalBranches) {
    const stemSpecs = [
      { x0: -0.015, z0: 0.010, tipX: -0.19, tipY: 0.44, tipZ: 0.08, isPlume: true },
      { x0: 0.018, z0: -0.012, tipX: 0.21, tipY: 0.49, tipZ: -0.07, isPlume: true },
      { x0: 0.005, z0: 0.014, tipX: 0.04, tipY: 0.56, tipZ: 0.14, isPlume: true },
      { x0: -0.020, z0: -0.015, tipX: -0.16, tipY: 0.36, tipZ: -0.15, isPlume: false },
      { x0: 0.022, z0: 0.008, tipX: 0.17, tipY: 0.34, tipZ: 0.13, isPlume: false }
    ];

    const leafGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.2, scaleX: 1.55, scaleY: 0.38, scaleZ: 0.88, seed: 11 });
    const plumeGeo = makeSmoothBlob(0.054 * S, { wSeg: 12, hSeg: 10, amp: 0.12, freq: 3.4, scaleX: 0.72, scaleY: 2.35, scaleZ: 0.72, seed: 23 });
    const budGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
    const mouthY = y0 + vh;

    for (let idx = 0; idx < stemSpecs.length; idx++) {
      const sp = stemSpecs[idx];
      const p0 = [sp.x0 * S, y0 + 0.62 * vh, sp.z0 * S];
      const p1 = [sp.x0 * 1.15 * S, mouthY + 0.02 * S, sp.z0 * 1.15 * S];
      const p2 = [sp.tipX * 0.55 * S, mouthY + sp.tipY * 0.54 * S, sp.tipZ * 0.55 * S];
      const p3 = [sp.tipX * S, mouthY + sp.tipY * S, sp.tipZ * S];

      const stemGeo = makeTaperedTube([p0, p1, p2, p3], [0.011 * S, 0.009 * S, 0.007 * S, 0.004 * S], 14, 7);
      const stemMesh = markNamedPart(makeMesh(`vase_botanical_stem_${idx + 1}`, stemGeo, matStem));
      animGroup.add(stemMesh);
      stemGeo.dispose();

      if (sp.isPlume) {
        const plume = makeMesh(`vase_pampas_plume_${idx + 1}`, plumeGeo, matPlume);
        plume.position.set(p3[0], p3[1] - 0.03 * S, p3[2]);
        plume.rotation.set((sp.tipZ * 1.2) + (rand() - 0.5) * 0.08, idx * 0.9, -(sp.tipX * 1.2));
        animGroup.add(plume);
      } else {
        for (let lf = 0; lf < 3; lf++) {
          const frac = 0.45 + lf * 0.24;
          const lx = p1[0] + (p3[0] - p1[0]) * frac;
          const ly = p1[1] + (p3[1] - p1[1]) * frac;
          const lz = p1[2] + (p3[2] - p1[2]) * frac;
          const leaf = makeMesh(`vase_eucalyptus_leaf_${idx + 1}_${lf + 1}`, leafGeo, matFoliage);
          leaf.position.set(lx, ly, lz);
          leaf.rotation.set(0.35 + (lf % 2) * 0.25, idx * 1.1 + lf * 1.7, (lf % 2 === 0 ? 1 : -1) * 0.45);
          animGroup.add(leaf);
        }
      }

      const bud = makeMesh(`vase_blossom_bud_${idx + 1}`, budGeo, matGlow, false);
      bud.position.set(p2[0] + (sp.tipX > 0 ? 0.014 : -0.014) * S, p2[1] + 0.025 * S, p2[2] + 0.010 * S);
      animGroup.add(bud);
    }
    leafGeo.dispose(); plumeGeo.dispose(); budGeo.dispose();
  }

  // 7. Sockets & Colliders
  addSocket('top_stack', animGroup, [0, y0 + vh, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, y0 + 0.64 * vh, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([standMesh, vaseMesh], {
    name: 'col_ceramic_floor_vase',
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