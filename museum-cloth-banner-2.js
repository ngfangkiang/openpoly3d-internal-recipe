// Asset: museum_cloth_banner | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Standing museum exhibition cloth banner on a wainscoted gallery plinth with brass frame,
// skinned pleated tapestry, double-sided heraldic decal, curator plaque, and optional spotlights.

export const meta = {
  id: 'museum_cloth_banner',
  name: 'Museum Cloth Banner',
  pack: 'museum_gallery',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'gallery_signage', 'customizable_colorway', 'night_illuminated'],
  sceneTags: ['museum', 'gallery', 'banner', 'cloth', 'tapestry', 'exhibition', 'plinth', 'brass'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Front marble plinth ledge for placing small brochure holders or exhibition props',
    wall_mount: 'Rear plinth reference anchor for gallery wall alignment or stanchion hookup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_curator',
      options: ['crimson_curator', 'cobalt_antiquity', 'emerald_botanical']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bannerHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.35,
      min: 1.95,
      max: 2.75,
      step: 0.10
    },
    bannerWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.08,
      step: 0.05
    },
    hasSpotlight: {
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
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson Curator Banner',
      values: { colorway: 'crimson_curator', accentColor: '', bannerHeight: 2.35, bannerWidth: 0.86, hasSpotlight: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cobalt Banner',
      values: { colorway: 'cobalt_antiquity', accentColor: '', bannerHeight: 1.95, bannerWidth: 0.68, hasSpotlight: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Botanical Tapestry',
      values: { colorway: 'emerald_botanical', accentColor: '', bannerHeight: 2.75, bannerWidth: 1.08, hasSpotlight: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Evening Gallery Showcase',
      values: { colorway: 'crimson_curator', accentColor: '#FFAE42', bannerHeight: 2.45, bannerWidth: 0.90, hasSpotlight: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Unlit Antiquity',
      values: { colorway: 'cobalt_antiquity', accentColor: '#FFE08A', bannerHeight: 2.15, bannerWidth: 1.02, hasSpotlight: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'museum_glass_vitrine',
    'velvet_rope_stanchion',
    'gallery_marble_pedestal',
    'brass_curator_lectern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeBonePivot, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    bindAutoSkinByAxis, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_curator', 'cobalt_antiquity', 'emerald_botanical'], 'crimson_curator');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bannerHeight = clamp(options.bannerHeight, 1.95, 2.75, 2.35);
  const bannerWidth = clamp(options.bannerWidth, 0.68, 1.08, 0.86);
  const hasSpotlight = options.hasSpotlight !== undefined ? Boolean(options.hasSpotlight) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, bannerHeight, bannerWidth, hasSpotlight, nightMode, scale: S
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
    crimson_curator: {
      cloth: '#9E2634',
      clothTrim: '#D9AE52',
      wood: '#5A3422',
      marble: '#E8DFD1',
      brass: '#D4A24C',
      bronze: '#3B322C',
      glow: '#FFAE42'
    },
    cobalt_antiquity: {
      cloth: '#244C8A',
      clothTrim: '#DFBE6F',
      wood: '#343A44',
      marble: '#DDD5C5',
      brass: '#CFA14E',
      bronze: '#2D333C',
      glow: '#FFE08A'
    },
    emerald_botanical: {
      cloth: '#24684B',
      clothTrim: '#E2BA5B',
      wood: '#7B502F',
      marble: '#EFE7D8',
      brass: '#DBAC52',
      bronze: '#3E352D',
      glow: '#FFB347'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_curator;
  const glowHex = resolveHex(accentColor, pal.glow);

  const bannerW = bannerWidth * S;
  const totalH = bannerHeight * S;
  const plinthFootH = 0.065 * S;
  const plinthBodyH = 0.24 * S;
  const plinthCapH = 0.055 * S;
  const plinthTopY = plinthFootH + plinthBodyH + plinthCapH;
  const plinthW = bannerW + 0.44 * S;
  const plinthD = 0.56 * S;
  const plinthBodyW = plinthW - 0.07 * S;
  const plinthBodyD = plinthD - 0.07 * S;
  const plinthCapW = plinthBodyW + 0.044 * S;
  const plinthCapD = plinthBodyD + 0.044 * S;
  const postX = bannerW * 0.5 + 0.115 * S;
  const crossbarY = totalH - 0.12 * S;
  const bannerTopY = crossbarY - 0.036 * S;
  const bannerH = Math.max(0.95 * S, bannerTopY - (plinthTopY + 0.22 * S));
  const rPost = 0.022 * S;
  const rRod = 0.017 * S;
  const rRing = 0.028 * S;

  const L = strictLayout({
    S,
    bannerW,
    bannerH,
    totalH,
    plinthFootH,
    plinthBodyH,
    plinthCapH,
    plinthTopY,
    plinthW,
    plinthD,
    plinthBodyW,
    plinthBodyD,
    plinthCapW,
    plinthCapD,
    postX,
    crossbarY,
    bannerTopY,
    rPost,
    rRod,
    rRing,
    smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.38)
  });

  const matCloth = makeMat('mat_banner_cloth', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'cloth_fold',
    weathering: 'subtle'
  });
  const matClothTrim = makeMat('mat_banner_tassel', 'secondary_trim', {
    color: pal.clothTrim,
    roughness: 0.62,
    metalness: 0.12,
    microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_plinth_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02,
    weathering: 'subtle'
  });
  const matMarble = makeMat('mat_plinth_marble', 'stone_mineral', {
    color: pal.marble,
    roughness: 0.84,
    metalness: 0.02,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_frame_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBronze = makeMat('mat_frame_bronze', 'metal_hardware', {
    color: pal.bronze,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.86
  });
  const matGlow = makeMat('mat_gallery_lamp', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_curator;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_banner_cloth) matByName.mat_banner_cloth.color.set(p.cloth);
    if (matByName.mat_banner_tassel) matByName.mat_banner_tassel.color.set(p.clothTrim);
    if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.wood);
    if (matByName.mat_plinth_marble) matByName.mat_plinth_marble.color.set(p.marble);
    if (matByName.mat_frame_brass) matByName.mat_frame_brass.color.set(p.brass);
    if (matByName.mat_frame_bronze) matByName.mat_frame_bronze.color.set(p.bronze);
    if (matByName.mat_gallery_lamp) {
      matByName.mat_gallery_lamp.color.set(gHex);
      setDayEmissive(matByName.mat_gallery_lamp, gHex, 0.22);
      setNightEmissive(matByName.mat_gallery_lamp, gHex, 1.65);
    }
  });

  // 1. Stepped Gallery Plinth & Front Curator Plaque
  const plinthGroup = makeGroup('banner_plinth_group');
  animGroup.add(plinthGroup);

  const plinthLowerGeo = makeRoundedBox(L.plinthW, L.plinthFootH, L.plinthD, 0.016 * S, 2, L.smoothness);
  const plinthLower = markNamedPart(makeMesh('plinth_lower_base', plinthLowerGeo, matMarble));
  plinthLower.position.set(0, L.plinthFootH * 0.5, 0);
  plinthGroup.add(plinthLower);
  plinthLowerGeo.dispose();

  const plinthBrassTrimGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.plinthBodyW + 0.022 * S, 0.020 * S, L.plinthBodyD + 0.022 * S, 0.006 * S, 1, 2.5)
  );
  const plinthBrassTrim = makeMesh('plinth_brass_molding', plinthBrassTrimGeo, matBrass);
  plinthBrassTrim.position.set(0, L.plinthFootH + 0.010 * S, 0);
  plinthGroup.add(plinthBrassTrim);
  plinthBrassTrimGeo.dispose();

  const plinthBodyGeo = makeRecessedPanel(L.plinthBodyW, L.plinthBodyH, L.plinthBodyD, 0.044 * S, 0.022 * S, 0.010 * S, { upAxis: '+z' });
  const plinthBody = markNamedPart(makeMesh('plinth_wainscot_body', plinthBodyGeo, matWood));
  plinthBody.position.set(0, L.plinthFootH + L.plinthBodyH * 0.5, 0);
  plinthGroup.add(plinthBody);
  plinthBodyGeo.dispose();

  const rearWainscotGeo = makeRecessedPanel(L.plinthBodyW * 0.84, L.plinthBodyH * 0.78, 0.024 * S, 0.026 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' });
  const rearWainscot = makeMesh('plinth_rear_wainscot', rearWainscotGeo, matWood);
  rearWainscot.position.set(0, L.plinthFootH + L.plinthBodyH * 0.5, -L.plinthBodyD * 0.5 - 0.006 * S);
  plinthGroup.add(rearWainscot);
  rearWainscotGeo.dispose();

  const plinthCapGeo = makeRoundedBox(L.plinthCapW, L.plinthCapH, L.plinthCapD, 0.014 * S, 2, L.smoothness);
  const plinthCap = markNamedPart(makeMesh('plinth_marble_cap', plinthCapGeo, matMarble));
  plinthCap.position.set(0, L.plinthFootH + L.plinthBodyH + L.plinthCapH * 0.5, 0);
  plinthGroup.add(plinthCap);
  plinthCapGeo.dispose();

  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.12 * S, 0.020 * S, 0.006 * S, 1, 2.5));
  const plaqueFrame = markNamedPart(makeMesh('curator_plaque_frame', plaqueFrameGeo, matBrass));
  mountOnBounds(plaqueFrame, plinthBody, '+z', 0.004 * S, [0, 0.005 * S, 0], plinthGroup);
  plaqueFrameGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_curator_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#241C16';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DFBA63';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F7E7C4';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.fillText('GALLERY HALL IV', w * 0.5, h * 0.37, w - 44);
    ctx2d.fillStyle = '#D9B15F';
    ctx2d.font = '600 18px Georgia, serif';
    ctx2d.fillText('ROYAL TAPESTRY COLLECTION', w * 0.5, h * 0.68, w - 44);
  }, { width: 512, height: 180, roughness: 0.32, metalness: 0.25 });

  mountSurfaceDecal('curator_plaque_text', plaqueFrame, matPlaqueDecal, [0.29 * S, 0.092 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: plinthGroup
  });

  const uplightBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bannerW * 0.44, 0.024 * S, 0.048 * S, 0.006 * S, 1, 2.5));
  const uplightBox = makeMesh('plinth_uplight_housing', uplightBoxGeo, matBronze);
  uplightBox.position.set(0, L.plinthTopY + 0.008 * S, L.plinthCapD * 0.32);
  plinthGroup.add(uplightBox);
  uplightBoxGeo.dispose();

  const uplightLensGeo = makeRoundedBox(L.bannerW * 0.38, 0.008 * S, 0.024 * S, 0.003 * S, 1, 2.4);
  const uplightLens = makeMesh('plinth_uplight_lens', uplightLensGeo, matGlow, false);
  uplightLens.position.set(0, L.plinthTopY + 0.020 * S, L.plinthCapD * 0.32);
  plinthGroup.add(uplightLens);
  uplightLensGeo.dispose();

  // 2. Twin Turned Brass Uprights, Rear Stabilizers, Crossbar & Finials
  const postBaseGeo = makeLatheProfile([
    [0, 0],
    [0.062 * S, 0],
    [0.058 * S, 0.022 * S],
    [0.044 * S, 0.048 * S],
    [0.032 * S, 0.088 * S],
    [0.026 * S, 0.112 * S],
    [0, 0.112 * S]
  ], 12);

  const postLen = L.crossbarY - L.plinthTopY + 0.06 * S;
  const postPoleGeo = makeLatheProfile([
    [0, 0],
    [L.rPost, 0],
    [L.rPost, postLen * 0.46],
    [L.rPost * 1.45, postLen * 0.48],
    [L.rPost * 1.45, postLen * 0.50],
    [L.rPost, postLen * 0.52],
    [L.rPost, postLen * 0.94],
    [L.rPost * 1.55, postLen * 0.96],
    [L.rPost * 1.35, postLen],
    [0, postLen]
  ], 12);

  const crownFinialGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.036 * S, 0.025 * S],
    [0.028 * S, 0.052 * S],
    [0.014 * S, 0.084 * S],
    [0.004 * S, 0.105 * S],
    [0, 0.112 * S]
  ], 12);

  const flangeGeo = makeLatheProfile([
    [0, 0],
    [0.034 * S, 0],
    [0.030 * S, 0.014 * S],
    [0.018 * S, 0.024 * S],
    [0, 0.024 * S]
  ], 10);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * L.postX;

    const pBase = makeMesh(`frame_post_base_${tag}`, postBaseGeo, matBronze);
    pBase.position.set(px, L.plinthTopY - 0.014 * S, 0);
    animGroup.add(pBase);

    const pPole = markNamedPart(makeMesh(`frame_post_${tag}`, postPoleGeo, matBrass));
    pPole.position.set(px, L.plinthTopY - 0.010 * S, 0);
    animGroup.add(pPole);

    const pCrown = makeMesh(`frame_crown_finial_${tag}`, crownFinialGeo, matBrass);
    pCrown.position.set(px, L.crossbarY + 0.038 * S, 0);
    animGroup.add(pCrown);

    const rFlange = makeMesh(`frame_rear_flange_${tag}`, flangeGeo, matBronze);
    rFlange.position.set(px, L.plinthTopY - 0.008 * S, -L.plinthCapD * 0.34);
    animGroup.add(rFlange);

    makeStrutBetween(
      `frame_rear_brace_${tag}`,
      [px, L.plinthTopY + 0.005 * S, -L.plinthCapD * 0.34],
      [px, L.plinthTopY + 0.34 * S, -0.008 * S],
      [0.013 * S, 0.011 * S],
      matBronze,
      { parent: animGroup, embed: 0.016 * S, radialSeg: 8 }
    );
  }
  postBaseGeo.dispose();
  postPoleGeo.dispose();
  crownFinialGeo.dispose();
  flangeGeo.dispose();

  const crossbarSpan = (L.postX + 0.17 * S) * 2;
  const crossbarGeo = makeLatheProfile([
    [0, -crossbarSpan * 0.5],
    [L.rRod, -crossbarSpan * 0.5],
    [L.rRod, crossbarSpan * 0.5],
    [0, crossbarSpan * 0.5]
  ], 12);
  const crossbarMesh = markNamedPart(makeMesh('frame_top_crossbar', crossbarGeo, matBrass));
  crossbarMesh.rotation.z = -Math.PI * 0.5;
  crossbarMesh.position.set(0, L.crossbarY, 0);
  animGroup.add(crossbarMesh);
  crossbarGeo.dispose();

  const tCollarGeo = makeLatheProfile([
    [0, -0.036 * S],
    [0.030 * S, -0.036 * S],
    [0.036 * S, -0.016 * S],
    [0.036 * S, 0.016 * S],
    [0.030 * S, 0.036 * S],
    [0, 0.036 * S]
  ], 10);

  const sideFinialGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.038 * S, 0.024 * S],
    [0.032 * S, 0.056 * S],
    [0.016 * S, 0.092 * S],
    [0.006 * S, 0.118 * S],
    [0, 0.125 * S]
  ], 12);

  const tasselCapGeo = makeLatheProfile([
    [0, 0],
    [0.020 * S, 0],
    [0.016 * S, 0.024 * S],
    [0.009 * S, 0.036 * S],
    [0, 0.038 * S]
  ], 10);

  const tasselSkirtGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.024 * S, 0.048 * S],
    [0.015 * S, 0.095 * S],
    [0, 0.098 * S]
  ], 10);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';

    const tCollar = makeMesh(`frame_t_collar_${tag}`, tCollarGeo, matBronze);
    tCollar.rotation.z = -Math.PI * 0.5;
    tCollar.position.set(sgn * L.postX, L.crossbarY, 0);
    animGroup.add(tCollar);

    const sFinial = markNamedPart(makeMesh(`frame_side_finial_${tag}`, sideFinialGeo, matBrass));
    sFinial.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    sFinial.position.set(sgn * (L.postX + 0.16 * S), L.crossbarY, 0);
    animGroup.add(sFinial);

    const cordX = sgn * (L.postX + 0.105 * S);
    const cordDrop = 0.24 * S;
    const cordGeo = makeTaperedTube(
      [
        [cordX, L.crossbarY + 0.004 * S, 0],
        [cordX + sgn * 0.010 * S, L.crossbarY - cordDrop * 0.45, 0.008 * S],
        [cordX + sgn * 0.004 * S, L.crossbarY - cordDrop, 0.004 * S]
      ],
      [0.007 * S, 0.006 * S, 0.007 * S],
      8,
      6
    );
    const cordMesh = makeMesh(`banner_side_cord_${tag}`, cordGeo, matClothTrim);
    animGroup.add(cordMesh);
    cordGeo.dispose();

    const tCap = makeMesh(`banner_tassel_cap_${tag}`, tasselCapGeo, matBrass);
    tCap.position.set(cordX + sgn * 0.004 * S, L.crossbarY - cordDrop - 0.026 * S, 0.004 * S);
    animGroup.add(tCap);

    const tSkirt = makeMesh(`banner_tassel_fringe_${tag}`, tasselSkirtGeo, matClothTrim);
    tSkirt.position.set(cordX + sgn * 0.004 * S, L.crossbarY - cordDrop - 0.118 * S, 0.004 * S);
    animGroup.add(tSkirt);
  }
  tCollarGeo.dispose();
  sideFinialGeo.dispose();
  tasselCapGeo.dispose();
  tasselSkirtGeo.dispose();

  // Top Cloth Sleeve & Hanging Brass Rings
  const sleeveGeo = makeRoundedBox(L.bannerW + 0.018 * S, 0.068 * S, 0.048 * S, 0.018 * S, 2, 2.35);
  const sleeveMesh = markNamedPart(makeMesh('banner_top_sleeve', sleeveGeo, matCloth));
  sleeveMesh.position.set(0, L.crossbarY, 0);
  animGroup.add(sleeveMesh);
  sleeveGeo.dispose();

  const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0065 * S, 8, 14);
  for (let i = 0; i < 5; i++) {
    const frac = -0.44 + (i / 4) * 0.88;
    const ring = makeMesh(`banner_hang_ring_${i + 1}`, ringGeo, matBrass);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(frac * L.bannerW, L.crossbarY, 0);
    animGroup.add(ring);
  }
  ringGeo.dispose();

  // 3. Skinned Pleated Cloth Banner, Double-Sided Heraldic Decals & Weighted Hem Bar
  const bannerPivot = markNamedPart(makeBonePivot('banner_pivot', animGroup, [0, L.bannerTopY, 0], {
    role: 'cloth_hang',
    kind: 'skinned_bone',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-16, 16] }
  }));

  const clothGeo = makeSubdividedSheet(L.bannerW, L.bannerH, 0.015 * S, {
    segX: 12,
    segY: 16,
    topWidthRatio: 1.0,
    bottomWidthRatio: 0.96,
    curveZ: 0.024 * S,
    pleatAmp: 0.010 * S,
    pleatCount: 4,
    centered: false
  });
  const clothRig = bindAutoSkinByAxis('banner_cloth', clothGeo, matCloth, {
    boneCount: 3,
    bonePrefix: 'banner',
    axis: 'y',
    invert: true,
    pinRoot: true,
    parent: bannerPivot,
    shadow: true
  });
  markNamedPart(clothRig.mesh);
  clothGeo.dispose();

  const matCrestFront = makeCanvasDecal('mat_banner_crest_front', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const pad = 26;
    ctx2d.strokeStyle = '#E5BE67';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(pad, pad, w - pad * 2, h - pad * 2);
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(pad + 16, pad + 16, w - (pad + 16) * 2, h - (pad + 16) * 2);

    const cx = w * 0.5;
    const cy = h * 0.44;
    ctx2d.strokeStyle = '#F3D27A';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 110, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 92, 0, Math.PI * 2);
    ctx2d.stroke();

    // Classical Ionic Column & Star Emblem
    ctx2d.fillStyle = '#F7DF9B';
    ctx2d.fillRect(cx - 46, cy - 52, 92, 16);
    ctx2d.fillRect(cx - 42, cy + 44, 84, 16);
    for (const dx of [-24, 0, 24]) {
      ctx2d.fillRect(cx + dx - 6, cy - 34, 12, 76);
    }

    ctx2d.fillStyle = '#F7DF9B';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.fillText('MUSEUM', cx, h * 0.75, w - 96);
    ctx2d.fillStyle = '#E5BE67';
    ctx2d.font = '600 24px Georgia, serif';
    ctx2d.fillText('HERITAGE ARCHIVE', cx, h * 0.85, w - 96);
  }, { width: 512, height: 640, roughness: 0.72, metalness: 0.14 });

  const matCrestBack = makeCanvasDecal('mat_banner_crest_back', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const pad = 28;
    ctx2d.strokeStyle = '#D9B15F';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(pad, pad, w - pad * 2, h - pad * 2);
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.strokeStyle = '#E8C674';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 95);
    ctx2d.lineTo(cx + 70, cy);
    ctx2d.lineTo(cx, cy + 95);
    ctx2d.lineTo(cx - 70, cy);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#E8C674';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 30px Georgia, serif';
    ctx2d.fillText('EST. 1892', cx, cy, 120);
  }, { width: 512, height: 640, roughness: 0.78, metalness: 0.10 });

  const midBone = clothRig.bones[1] || bannerPivot;
  mountSurfaceDecal('banner_front_emblem', clothRig.mesh, matCrestFront, [L.bannerW * 0.80, L.bannerH * 0.76], {
    face: '+z',
    surfaceOffset: 0.006 * S,
    conformToSurface: 'auto',
    parent: midBone
  });
  mountSurfaceDecal('banner_back_emblem', clothRig.mesh, matCrestBack, [L.bannerW * 0.74, L.bannerH * 0.68], {
    face: '-z',
    surfaceOffset: 0.006 * S,
    conformToSurface: 'auto',
    parent: midBone
  });

  // Weighted Brass Hem Bar & End Caps attached to cloth tipBone
  const hemSpan = L.bannerW * 0.98;
  const hemBarGeo = makeLatheProfile([
    [0, -hemSpan * 0.5],
    [0.015 * S, -hemSpan * 0.5],
    [0.015 * S, hemSpan * 0.5],
    [0, hemSpan * 0.5]
  ], 10);
  const hemBar = markNamedPart(makeMesh('banner_weighted_hem_bar', hemBarGeo, matBrass));
  hemBar.rotation.z = -Math.PI * 0.5;
  hemBar.position.set(clothRig.tipLocalPos[0], clothRig.tipLocalPos[1], clothRig.tipLocalPos[2]);
  clothRig.tipBone.add(hemBar);
  hemBarGeo.dispose();

  const hemCapGeo = makeLatheProfile([
    [0, 0],
    [0.017 * S, 0],
    [0.024 * S, 0.016 * S],
    [0.016 * S, 0.036 * S],
    [0.004 * S, 0.048 * S],
    [0, 0.052 * S]
  ], 10);
  for (const sgn of [-1, 1]) {
    const hCap = makeMesh(`banner_hem_cap_${sgn > 0 ? 'l' : 'r'}`, hemCapGeo, matBrass);
    hCap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    hCap.position.set(
      clothRig.tipLocalPos[0] + sgn * (hemSpan * 0.5 - 0.005 * S),
      clothRig.tipLocalPos[1],
      clothRig.tipLocalPos[2]
    );
    clothRig.tipBone.add(hCap);
  }
  hemCapGeo.dispose();

  // 4. Optional Overhead Brass Gallery Spotlights
  if (hasSpotlight) {
    const hoodGeo = makeLatheProfile([
      [0, 0],
      [0.022 * S, 0],
      [0.032 * S, 0.030 * S],
      [0.052 * S, 0.088 * S],
      [0.048 * S, 0.098 * S],
      [0.040 * S, 0.094 * S],
      [0.022 * S, 0.038 * S],
      [0, 0.032 * S]
    ], 12);
    const lensGeo = new THREE.SphereGeometry(0.034 * S, 10, 8);
    lensGeo.scale(1.0, 0.45, 1.0);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const ax = sgn * (L.bannerW * 0.30);
      const armGeo = makeTaperedTube(
        [
          [ax, L.crossbarY + 0.006 * S, 0],
          [ax, L.crossbarY + 0.14 * S, 0.11 * S],
          [ax, L.crossbarY + 0.16 * S, 0.28 * S],
          [ax, L.crossbarY + 0.10 * S, 0.36 * S]
        ],
        [0.011 * S, 0.009 * S, 0.008 * S, 0.009 * S],
        12,
        8
      );
      const armMesh = markNamedPart(makeMesh(`gallery_spotlight_arm_${tag}`, armGeo, matBrass));
      animGroup.add(armMesh);
      armGeo.dispose();

      const hoodMesh = markNamedPart(makeMesh(`gallery_spotlight_hood_${tag}`, hoodGeo, matBronze));
      hoodMesh.position.set(ax, L.crossbarY + 0.105 * S, 0.365 * S);
      hoodMesh.rotation.set(-2.35, 0, 0);
      animGroup.add(hoodMesh);

      const lensMesh = makeMesh(`gallery_spotlight_lens_${tag}`, lensGeo, matGlow, false);
      lensMesh.position.set(ax, L.crossbarY + 0.052 * S, 0.320 * S);
      lensMesh.rotation.set(-2.35, 0, 0);
      animGroup.add(lensMesh);
    }
    hoodGeo.dispose();
    lensGeo.dispose();
  }

  // 5. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.plinthTopY, L.plinthCapD * 0.28], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('wall_mount', animGroup, [0, L.crossbarY * 0.55, -L.plinthD * 0.5], [0, Math.PI, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(plinthGroup, {
    name: 'col_banner_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_banner_frame',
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