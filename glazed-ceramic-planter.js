// Asset: glazed_ceramic_planter | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: static_diorama | Pivot: bottom-center
// Sculpted kiln-glazed ceramic planter with optional timber stand, soil bed, stylized botanicals & fairy dewdrops.

export const meta = {
  id: 'glazed_ceramic_planter',
  name: 'Glazed Ceramic Planter',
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
  affordances: ['placeable_floor', 'interior_decor', 'customizable_colorway', 'ambient_lighting'],
  sceneTags: ['interior', 'planter', 'ceramic', 'plant', 'botanical', 'pot', 'cozy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of the soil bed for swapping custom plants, garden stakes, or glowing status effects',
    top_stack: 'Upper rim accent anchor for hanging botanical tags or small clipped props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'celadon_jade',
      options: ['celadon_jade', 'cobalt_porcelain', 'terracotta_cream']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    potWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.36,
      max: 0.64,
      step: 0.04
    },
    hasWoodStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    foliageDensity: {
      type: 'select',
      group: 'structure',
      default: 'lush',
      options: ['minimal', 'lush', 'blooming']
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
      label: 'Celadon Jade Planter',
      values: { colorway: 'celadon_jade', accentColor: '', potWidth: 0.48, hasWoodStand: true, foliageDensity: 'lush', nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Terracotta Pot',
      values: { colorway: 'terracotta_cream', accentColor: '', potWidth: 0.36, hasWoodStand: false, foliageDensity: 'minimal', nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Cobalt Conservatory',
      values: { colorway: 'cobalt_porcelain', accentColor: '', potWidth: 0.64, hasWoodStand: true, foliageDensity: 'blooming', nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Dewdrop Planter',
      values: { colorway: 'celadon_jade', accentColor: '#FF9E2C', potWidth: 0.52, hasWoodStand: true, foliageDensity: 'blooming', nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Low Terracotta Bowl',
      values: { colorway: 'terracotta_cream', accentColor: '#00E5FF', potWidth: 0.56, hasWoodStand: false, foliageDensity: 'lush', nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'woven_rattan_floor_lamp',
    'midcentury_walnut_side_table',
    'ceramic_tea_set_tray',
    'botanical_herb_shelf'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
    makeTaperedTube, makeCurvedPatch, makeSmoothBlob, makeBeveledExtrude,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['celadon_jade', 'cobalt_porcelain', 'terracotta_cream'], 'celadon_jade');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const potWidth = clamp(options.potWidth, 0.36, 0.64, 0.48);
  const hasWoodStand = options.hasWoodStand !== undefined ? Boolean(options.hasWoodStand) : true;
  const foliageDensity = pick(options.foliageDensity, ['minimal', 'lush', 'blooming'], 'lush');
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, potWidth, hasWoodStand, foliageDensity, nightMode, scale: scaleVal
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
    celadon_jade: {
      glaze: '#72A89C',
      rim: '#E7E2D3',
      clay: '#B79C82',
      wood: '#7F5230',
      brass: '#D4A24C',
      soil: '#4A3628',
      pebble: '#A5ADB5',
      leaf: '#3B8C5A',
      leafLight: '#68B86A',
      stem: '#4E7D44',
      bloom: '#FF8A80',
      glow: '#FF9E2C'
    },
    cobalt_porcelain: {
      glaze: '#2D5DA8',
      rim: '#F2F0E8',
      clay: '#C8B9A6',
      wood: '#5E3B22',
      brass: '#E2B45A',
      soil: '#433126',
      pebble: '#9BA6B2',
      leaf: '#2E6F40',
      leafLight: '#56A846',
      stem: '#3E6B3A',
      bloom: '#FFF6E5',
      glow: '#00E5FF'
    },
    terracotta_cream: {
      glaze: '#C96A4B',
      rim: '#F5EAD8',
      clay: '#A96146',
      wood: '#9C6B3F',
      brass: '#C99742',
      soil: '#4F392A',
      pebble: '#B8A99A',
      leaf: '#428A52',
      leafLight: '#7AC26B',
      stem: '#527F46',
      bloom: '#FFD166',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.celadon_jade;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rPot = potWidth * 0.5 * S;
  const potH = potWidth * 0.80 * S;
  const standLift = hasWoodStand ? 0.16 * S : 0.026 * S;
  const potBaseY = standLift;
  const potRimY = potBaseY + potH;
  const soilY = potRimY - potH * 0.16;
  const rSoil = rPot * 0.81;
  const rStandRing = rPot * 1.035;
  const standLegH = potBaseY + potH * 0.54;
  const rLeg = 0.021 * S;
  const rSaucer = rPot * 0.88;
  const saucerH = 0.052 * S;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S,
    rPot,
    potH,
    standLift,
    potBaseY,
    potRimY,
    soilY,
    rSoil,
    rStandRing,
    standLegH,
    rLeg,
    rSaucer,
    saucerH,
    smooth
  });

  const matGlaze = makeMat('mat_planter_glaze', 'primary_surface', {
    color: pal.glaze,
    roughness: 0.16,
    metalness: 0.06,
    hdrClearcoat: 0.88,
    hdrClearcoatRoughness: 0.12,
    weathering: 'none',
    aoMode: 'warm'
  });
  const matRim = makeMat('mat_planter_rim', 'secondary_trim', {
    color: pal.rim,
    roughness: 0.24,
    metalness: 0.04,
    hdrClearcoat: 0.62,
    hdrClearcoatRoughness: 0.18,
    aoMode: 'warm'
  });
  const matClay = makeMat('mat_planter_clay', 'stone_mineral', {
    color: pal.clay,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matWood = makeMat('mat_planter_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_planter_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSoil = makeMat('mat_planter_soil', 'stone_mineral', {
    color: pal.soil,
    roughness: 0.92,
    metalness: 0.0,
    microKind: 'stone'
  });
  const matPebble = makeMat('mat_planter_pebble', 'stone_mineral', {
    color: pal.pebble,
    roughness: 0.46,
    metalness: 0.04
  });
  const matLeaf = makeMat('mat_planter_leaf', 'organic_skin', {
    color: pal.leaf,
    roughness: 0.50,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matLeafLight = makeMat('mat_planter_leaf_light', 'cloth_accent', {
    color: pal.leafLight,
    roughness: 0.42,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matStem = makeMat('mat_planter_stem', 'wood_natural', {
    color: pal.stem,
    roughness: 0.68,
    metalness: 0.02
  });
  const matBloom = makeMat('mat_planter_bloom', 'cloth_accent', {
    color: pal.bloom,
    roughness: 0.36,
    metalness: 0.04
  });
  const matGlow = makeMat('mat_planter_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.celadon_jade;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_planter_glaze) matByName.mat_planter_glaze.color.set(p.glaze);
    if (matByName.mat_planter_rim) matByName.mat_planter_rim.color.set(p.rim);
    if (matByName.mat_planter_clay) matByName.mat_planter_clay.color.set(p.clay);
    if (matByName.mat_planter_wood) matByName.mat_planter_wood.color.set(p.wood);
    if (matByName.mat_planter_brass) matByName.mat_planter_brass.color.set(p.brass);
    if (matByName.mat_planter_soil) matByName.mat_planter_soil.color.set(p.soil);
    if (matByName.mat_planter_pebble) matByName.mat_planter_pebble.color.set(p.pebble);
    if (matByName.mat_planter_leaf) matByName.mat_planter_leaf.color.set(p.leaf);
    if (matByName.mat_planter_leaf_light) matByName.mat_planter_leaf_light.color.set(p.leafLight);
    if (matByName.mat_planter_stem) matByName.mat_planter_stem.color.set(p.stem);
    if (matByName.mat_planter_bloom) matByName.mat_planter_bloom.color.set(p.bloom);
    if (matByName.mat_planter_glow) {
      matByName.mat_planter_glow.color.set(gHex);
      setDayEmissive(matByName.mat_planter_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_planter_glow, gHex, 1.45);
    }
  });

  const vesselGroup = makeGroup('planter_vessel_group');
  animGroup.add(vesselGroup);

  const latheSeg = lodSeg(24, 14);
  const vesselGeo = makeLatheProfile([
    [0, 0],
    [L.rPot * 0.65, 0],
    [L.rPot * 0.72, L.potH * 0.06],
    [L.rPot * 0.90, L.potH * 0.24],
    [L.rPot * 1.00, L.potH * 0.50],
    [L.rPot * 0.96, L.potH * 0.76],
    [L.rPot * 0.91, L.potH * 0.88],
    [L.rPot * 0.96, L.potH * 0.95],
    [L.rPot * 0.94, L.potH * 1.00],
    [L.rPot * 0.86, L.potH * 0.99],
    [L.rPot * 0.83, L.potH * 0.91],
    [L.rPot * 0.79, L.potH * 0.74],
    [0, L.potH * 0.74]
  ], latheSeg);
  const vesselMesh = markNamedPart(makeMesh('planter_vessel', vesselGeo, matGlaze));
  vesselMesh.position.set(0, L.potBaseY, 0);
  vesselGroup.add(vesselMesh);
  vesselGeo.dispose();

  const rimGeo = makeLatheProfile([
    [0, L.potH * 0.84],
    [L.rPot * 0.915, L.potH * 0.84],
    [L.rPot * 0.945, L.potH * 0.89],
    [L.rPot * 0.975, L.potH * 0.955],
    [L.rPot * 0.950, L.potH * 1.006],
    [L.rPot * 0.855, L.potH * 1.002],
    [L.rPot * 0.822, L.potH * 0.925],
    [0, L.potH * 0.925]
  ], latheSeg);
  const rimMesh = markNamedPart(makeMesh('planter_rim_collar', rimGeo, matRim));
  rimMesh.position.set(0, L.potBaseY, 0);
  vesselGroup.add(rimMesh);
  rimGeo.dispose();

  const bisqueGeo = makeLatheProfile([
    [0, 0],
    [L.rPot * 0.665, 0],
    [L.rPot * 0.735, L.potH * 0.065],
    [L.rPot * 0.785, L.potH * 0.125],
    [0, L.potH * 0.125]
  ], latheSeg);
  const bisqueMesh = markNamedPart(makeMesh('planter_bisque_foot', bisqueGeo, matClay));
  bisqueMesh.position.set(0, L.potBaseY, 0);
  vesselGroup.add(bisqueMesh);
  bisqueGeo.dispose();

  const ribGeo = makeRoundedBox(0.022 * S, L.potH * 0.44, 0.024 * S, 0.009 * S, 2, L.smooth);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rib = makeMesh(`planter_rib_${i + 1}`, ribGeo, matRim);
    rib.position.set(Math.sin(ang) * (L.rPot * 0.965), L.potBaseY + L.potH * 0.49, Math.cos(ang) * (L.rPot * 0.965));
    rib.rotation.y = ang;
    vesselGroup.add(rib);
  }
  ribGeo.dispose();

  const medallionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.010 * S],
    [0.044 * S, -0.010 * S],
    [0.046 * S, 0.006 * S],
    [0.039 * S, 0.013 * S],
    [0, 0.013 * S]
  ], 16));
  const frontMedallion = markNamedPart(makeMesh('planter_kiln_medallion_front', medallionGeo, matBrass));
  frontMedallion.rotation.x = Math.PI * 0.5;
  frontMedallion.position.set(0, L.potBaseY + L.potH * 0.52, L.rPot * 0.985);
  const backMedallion = markNamedPart(makeMesh('planter_kiln_medallion_back', medallionGeo, matClay));
  backMedallion.rotation.x = -Math.PI * 0.5;
  backMedallion.position.set(0, L.potBaseY + L.potH * 0.52, -L.rPot * 0.985);
  vesselGroup.add(frontMedallion, backMedallion);
  medallionGeo.dispose();

  const matKilnDecal = makeCanvasDecal('mat_planter_kiln_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3A36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5BE67';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E5BE67';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.48, w * 0.14, h * 0.24, -0.35, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.48, w * 0.14, h * 0.24, 0.35, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#2B3A36';
    ctx2d.fillRect(w * 0.48, h * 0.28, w * 0.04, h * 0.46);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.35 });
  mountSurfaceDecal('planter_kiln_decal_front', frontMedallion, matKilnDecal, [0.068 * S, 0.068 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: vesselGroup
  });

  if (hasWoodStand) {
    const legGeo = makeLatheProfile([
      [0, 0],
      [L.rLeg * 0.78, 0],
      [L.rLeg * 0.92, 0.06 * S],
      [L.rLeg * 1.05, L.standLegH * 0.55],
      [L.rLeg * 0.96, L.standLegH - 0.012 * S],
      [L.rLeg * 0.65, L.standLegH],
      [0, L.standLegH]
    ], lodSeg(12, 8));
    const ferruleGeo = makeLatheProfile([
      [0, 0],
      [L.rLeg * 0.84, 0],
      [L.rLeg * 0.98, 0.052 * S],
      [0, 0.052 * S]
    ], lodSeg(12, 8));
    const capGeo = new THREE.SphereGeometry(L.rLeg * 0.88, 10, 8);

    const legAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    const legNames = ['fl', 'bl', 'br', 'fr'];
    const legCoords = [];
    for (let i = 0; i < 4; i++) {
      const ang = legAngles[i];
      const lx = Math.sin(ang) * L.rStandRing;
      const lz = Math.cos(ang) * L.rStandRing;
      legCoords.push([lx, lz]);

      const leg = markNamedPart(makeMesh(`planter_stand_leg_${legNames[i]}`, legGeo, matWood));
      leg.position.set(lx, 0, lz);
      const ferrule = makeMesh(`planter_stand_ferrule_${legNames[i]}`, ferruleGeo, matBrass);
      ferrule.position.set(lx, 0, lz);
      const cap = makeMesh(`planter_stand_cap_${legNames[i]}`, capGeo, matBrass);
      cap.position.set(lx, L.standLegH - 0.004 * S, lz);
      vesselGroup.add(leg, ferrule, cap);
    }
    legGeo.dispose();
    ferruleGeo.dispose();
    capGeo.dispose();

    const beamSpan = L.rStandRing * 2.02;
    const beamA = markNamedPart(makeMesh('planter_stand_cross_a', makeRoundedBox(beamSpan, 0.028 * S, 0.036 * S, 0.008 * S, 2, L.smooth), matWood));
    beamA.position.set(0, L.potBaseY - 0.012 * S, 0);
    beamA.rotation.y = Math.PI * 0.25;
    const beamB = markNamedPart(makeMesh('planter_stand_cross_b', makeRoundedBox(beamSpan, 0.028 * S, 0.036 * S, 0.008 * S, 2, L.smooth), matWood));
    beamB.position.set(0, L.potBaseY - 0.024 * S, 0);
    beamB.rotation.y = -Math.PI * 0.25;
    vesselGroup.add(beamA, beamB);

    const hoopY = L.potBaseY + L.potH * 0.44;
    const hoopGeo = new THREE.TorusGeometry(L.rStandRing, 0.011 * S, 8, lodSeg(28, 16));
    const hoop = markNamedPart(makeMesh('planter_stand_brass_hoop', hoopGeo, matBrass));
    hoop.rotation.x = Math.PI * 0.5;
    hoop.position.set(0, hoopY, 0);
    vesselGroup.add(hoop);
    hoopGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const [lx, lz] = legCoords[i];
      makeStrutBetween(
        `planter_stand_brace_${legNames[i]}`,
        [lx * 0.72, L.potBaseY - 0.016 * S, lz * 0.72],
        [lx * 0.98, hoopY, lz * 0.98],
        0.009 * S,
        matBrass,
        { parent: vesselGroup, embed: 0.010 * S }
      );
    }
  } else {
    const saucerGeo = makeLatheProfile([
      [0, 0],
      [L.rSaucer * 0.84, 0],
      [L.rSaucer * 0.96, L.saucerH * 0.48],
      [L.rSaucer * 1.00, L.saucerH * 0.92],
      [L.rSaucer * 0.96, L.saucerH],
      [L.rSaucer * 0.89, L.saucerH * 0.96],
      [L.rSaucer * 0.82, L.potBaseY],
      [0, L.potBaseY]
    ], latheSeg);
    const saucerMesh = markNamedPart(makeMesh('planter_drip_saucer', saucerGeo, matRim));
    saucerMesh.position.set(0, 0, 0);
    vesselGroup.add(saucerMesh);
    saucerGeo.dispose();

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.028 * S, 0.006 * S, 1, 2.6));
    for (let i = 0; i < 4; i++) {
      const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
      const clip = makeMesh(`planter_saucer_clip_${i + 1}`, clipGeo, matBrass);
      clip.position.set(Math.sin(ang) * (L.rSaucer * 0.96), L.saucerH * 0.82, Math.cos(ang) * (L.rSaucer * 0.96));
      clip.rotation.y = ang;
      vesselGroup.add(clip);
    }
    clipGeo.dispose();
  }

  const soilGeo = makeSmoothBlob(L.rSoil, {
    wSeg: lodSeg(16, 10),
    hSeg: lodSeg(10, 8),
    amp: 0.06,
    freq: 3.2,
    scaleX: 1.0,
    scaleY: 0.26,
    scaleZ: 1.0,
    seed: 19
  });
  const soilMesh = markNamedPart(makeMesh('planter_soil_mound', soilGeo, matSoil));
  soilMesh.position.set(0, L.soilY, 0);
  vesselGroup.add(soilMesh);
  soilGeo.dispose();

  for (let i = 0; i < 7; i++) {
    const pAng = i * 2.39996 + 0.4;
    const pRad = L.rSoil * (0.34 + 0.44 * ((i % 3) / 2.2));
    const rPeb = (0.024 + (i % 3) * 0.008) * S;
    const pebGeo = makeSmoothBlob(rPeb, {
      wSeg: 8,
      hSeg: 6,
      amp: 0.09,
      freq: 2.5,
      scaleX: 1.25,
      scaleY: 0.58,
      scaleZ: 0.92,
      seed: 31 + i * 7
    });
    const pebble = makeMesh(`planter_pebble_${i + 1}`, pebGeo, matPebble);
    pebble.position.set(Math.sin(pAng) * pRad, L.soilY + L.rSoil * 0.16, Math.cos(pAng) * pRad);
    pebble.rotation.set((rand() - 0.5) * 0.18, pAng, (rand() - 0.5) * 0.18);
    vesselGroup.add(pebble);
    pebGeo.dispose();
  }

  const stakeX = L.rSoil * 0.52;
  const stakeZ = L.rSoil * 0.48;
  makeStrutBetween(
    'planter_care_stake',
    [stakeX, L.soilY - 0.04 * S, stakeZ],
    [stakeX + 0.022 * S, L.potRimY + 0.11 * S, stakeZ + 0.020 * S],
    0.006 * S,
    matBrass,
    { parent: vesselGroup }
  );
  const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.052 * S, 0.012 * S, 0.004 * S, 1, 2.5));
  const careTag = markNamedPart(makeMesh('planter_care_tag', tagGeo, matWood));
  careTag.position.set(stakeX + 0.024 * S, L.potRimY + 0.115 * S, stakeZ + 0.022 * S);
  careTag.rotation.set(-0.24, 0.48, -0.05);
  vesselGroup.add(careTag);
  tagGeo.dispose();

  const matCareDecal = makeCanvasDecal('mat_planter_care_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5EAD8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E4726';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#2E5B3A';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BOTANICA', w * 0.5, h * 0.42, w - 32);
    ctx2d.fillStyle = '#7F5230';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('SUN · WATER', w * 0.5, h * 0.72, w - 32);
  }, { width: 256, height: 128, roughness: 0.55, metalness: 0.05 });
  mountSurfaceDecal('planter_care_decal', careTag, matCareDecal, [0.074 * S, 0.040 * S], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: careTag
  });

  const canopyGroup = makeGroup('planter_canopy_group');
  animGroup.add(canopyGroup);

  const leafCount = foliageDensity === 'minimal' ? 5 : foliageDensity === 'blooming' ? 10 : 8;
  const leafShapePts = [
    [0, -0.06 * S],
    [0.055 * S, -0.042 * S],
    [0.088 * S, 0.018 * S],
    [0.068 * S, 0.088 * S],
    [0.024 * S, 0.138 * S],
    [0, 0.162 * S],
    [-0.024 * S, 0.138 * S],
    [-0.068 * S, 0.088 * S],
    [-0.088 * S, 0.018 * S],
    [-0.055 * S, -0.042 * S]
  ];
  const baseLeafGeo = makeBeveledExtrude(leafShapePts, 0.010 * S, 0.004 * S, {
    axis: 'z',
    cornerRadius: 0.012 * S,
    bevelSegments: 2
  });

  for (let i = 0; i < leafCount; i++) {
    const frac = leafCount > 1 ? i / (leafCount - 1) : 0.5;
    const az = i * 2.39996 + 0.25;
    const tier = i % 3;
    const stemH = (0.24 + tier * 0.085 + frac * 0.05) * S;
    const spreadR = L.rPot * (0.58 + (2 - tier) * 0.24);
    const rootR = L.rSoil * (0.14 + (i % 2) * 0.14);

    const p0 = [Math.sin(az) * rootR, L.soilY - 0.03 * S, Math.cos(az) * rootR];
    const p1 = [Math.sin(az) * (rootR + spreadR * 0.38), L.soilY + stemH * 0.58, Math.cos(az) * (rootR + spreadR * 0.38)];
    const p2 = [Math.sin(az) * spreadR, L.soilY + stemH, Math.cos(az) * spreadR];

    const stemGeo = makeTaperedTube([p0, p1, p2], [0.011 * S, 0.008 * S, 0.0055 * S], lodSeg(10, 6), 6);
    const stemMesh = makeMesh(`planter_stem_${i + 1}`, stemGeo, matStem);
    canopyGroup.add(stemMesh);
    stemGeo.dispose();

    const leafMat = i % 3 === 0 ? matLeafLight : matLeaf;
    const leafScale = 0.78 + (2 - tier) * 0.14 + (rand() - 0.5) * 0.08;
    const leafMesh = markNamedPart(makeMesh(`planter_leaf_${i + 1}`, baseLeafGeo, leafMat));
    leafMesh.position.set(p2[0], p2[1], p2[2]);
    leafMesh.rotation.order = 'YXZ';
    leafMesh.rotation.set(0.68 + (2 - tier) * 0.16, az, (rand() - 0.5) * 0.14);
    leafMesh.scale.set(leafScale, leafScale, 1.0);
    canopyGroup.add(leafMesh);
  }
  baseLeafGeo.dispose();

  if (foliageDensity !== 'minimal') {
    for (let sIdx = 0; sIdx < 2; sIdx++) {
      const sAng = sIdx * Math.PI + 0.85;
      const shootGeo = makeCurvedPatch(0.048 * S, 0.14 * S, 0.009 * S, 0.65, 0.35, { segX: 6, segY: 8, oval: 0.92 });
      const shoot = makeMesh(`planter_shoot_${sIdx + 1}`, shootGeo, matLeafLight);
      shoot.position.set(Math.sin(sAng) * (L.rSoil * 0.22), L.soilY + 0.15 * S + sIdx * 0.03 * S, Math.cos(sAng) * (L.rSoil * 0.22));
      shoot.rotation.set(0.22, sAng, (rand() - 0.5) * 0.12);
      canopyGroup.add(shoot);
      shootGeo.dispose();
    }
  }

  const dewCount = foliageDensity === 'blooming' ? 4 : 2;
  const orbGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
  const budGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.07, freq: 3.0, scaleX: 0.9, scaleY: 1.3, scaleZ: 0.9, seed: 53 });
  for (let d = 0; d < dewCount; d++) {
    const dAng = d * 1.65 + 0.6;
    const dRad = L.rPot * (0.42 + (d % 2) * 0.26);
    const dTopY = L.soilY + (0.28 + (d % 3) * 0.09) * S;

    const wireGeo = makeTaperedTube([
      [Math.sin(dAng) * (L.rSoil * 0.24), L.soilY - 0.02 * S, Math.cos(dAng) * (L.rSoil * 0.24)],
      [Math.sin(dAng + 0.2) * (dRad * 0.72), L.soilY + (dTopY - L.soilY) * 0.65, Math.cos(dAng + 0.2) * (dRad * 0.72)],
      [Math.sin(dAng) * dRad, dTopY, Math.cos(dAng) * dRad]
    ], [0.004 * S, 0.0035 * S, 0.003 * S], 8, 5);
    const wire = makeMesh(`planter_dew_wire_${d + 1}`, wireGeo, matBrass);
    canopyGroup.add(wire);
    wireGeo.dispose();

    const orb = markNamedPart(makeMesh(`planter_dew_orb_${d + 1}`, orbGeo, matGlow, false));
    orb.position.set(Math.sin(dAng) * dRad, dTopY + 0.012 * S, Math.cos(dAng) * dRad);
    canopyGroup.add(orb);

    if (foliageDensity === 'blooming' && d < 3) {
      const bAng = dAng + 0.82;
      const bRad = L.rPot * 0.56;
      const bY = L.soilY + (0.31 + d * 0.05) * S;
      makeStrutBetween(
        `planter_bloom_stem_${d + 1}`,
        [Math.sin(bAng) * (L.rSoil * 0.18), L.soilY - 0.02 * S, Math.cos(bAng) * (L.rSoil * 0.18)],
        [Math.sin(bAng) * bRad, bY, Math.cos(bAng) * bRad],
        0.0045 * S,
        matStem,
        { parent: canopyGroup }
      );
      const bud = markNamedPart(makeMesh(`planter_bloom_bud_${d + 1}`, budGeo, matBloom));
      bud.position.set(Math.sin(bAng) * bRad, bY + 0.016 * S, Math.cos(bAng) * bRad);
      bud.rotation.set(0.32, bAng, 0);
      canopyGroup.add(bud);
    }
  }
  orbGeo.dispose();
  budGeo.dispose();

  addSocket('tabletop_center', animGroup, [0, L.soilY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.potRimY, L.rPot * 0.90], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(vesselGroup, {
    name: 'col_planter_vessel',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(canopyGroup, {
    name: 'col_planter_canopy',
    type: 'sphere',
    parentNode: animGroup,
    layer: 'foliage'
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