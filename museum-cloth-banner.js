// Asset: museum_cloth_banner | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Royal curator floor-standing museum cloth banner with wainscoted plinth, turned brass frame,
// hybrid-skinned pleated cloth (flag_1..4_bone), optional gallery picture light, and brass plaques.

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
  affordances: ['placeable_floor', 'museum_signage', 'customizable_colorway', 'night_illuminated'],
  sceneTags: ['museum', 'gallery', 'banner', 'cloth', 'exhibition', 'signage', 'curator', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Front ledge of the museum plinth cap for small brochure holders or audio guides',
    wall_mount: 'Rear face of the banner plinth for wall-tether brackets or gallery cable anchors'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_burgundy',
      options: ['royal_burgundy', 'imperial_navy', 'emerald_archive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bannerWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.14,
      step: 0.05
    },
    bannerHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.15,
      min: 1.80,
      max: 2.50,
      step: 0.10
    },
    hasGalleryLamp: {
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
      label: 'Royal Burgundy Banner',
      values: { colorway: 'royal_burgundy', accentColor: '', bannerWidth: 0.86, bannerHeight: 2.15, hasGalleryLamp: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Archive Banner',
      values: { colorway: 'emerald_archive', accentColor: '', bannerWidth: 0.68, bannerHeight: 1.80, hasGalleryLamp: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Imperial Exhibition',
      values: { colorway: 'imperial_navy', accentColor: '', bannerWidth: 1.14, bannerHeight: 2.50, hasGalleryLamp: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'After-Hours Gallery Glow',
      values: { colorway: 'royal_burgundy', accentColor: '#FF9E2C', bannerWidth: 0.90, bannerHeight: 2.20, hasGalleryLamp: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Unlit Pavilion Banner',
      values: { colorway: 'imperial_navy', accentColor: '#00E5FF', bannerWidth: 1.04, bannerHeight: 1.95, hasGalleryLamp: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'museum_velvet_stanchion',
    'museum_glass_vitrine',
    'gallery_framed_painting',
    'museum_audio_guide_kiosk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeGroup, makeBonePivot, mountOnBounds, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    bindAutoSkinByAxis, registerJoint, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_burgundy', 'imperial_navy', 'emerald_archive'], 'royal_burgundy');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bannerWidth = clamp(options.bannerWidth, 0.68, 1.14, 0.86);
  const bannerHeight = clamp(options.bannerHeight, 1.80, 2.50, 2.15);
  const hasGalleryLamp = options.hasGalleryLamp !== undefined ? Boolean(options.hasGalleryLamp) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, bannerWidth, bannerHeight, hasGalleryLamp, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'ergonomic_furniture',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    royal_burgundy:  { cloth: '#8E2436', trim: '#E6C27A', wood: '#5E3622', stone: '#CFC7B8', brass: '#D4A24C', iron: '#353B45', glow: '#FF9E2C' },
    imperial_navy:   { cloth: '#223D6E', trim: '#E8D5A7', wood: '#3E2D24', stone: '#C4CCD4', brass: '#D9AE59', iron: '#2C323B', glow: '#FFE08A' },
    emerald_archive: { cloth: '#245B47', trim: '#DFC58E', wood: '#6B4529', stone: '#D8D1C2', brass: '#C99846', iron: '#383E46', glow: '#FFAD42' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_burgundy;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const footH = 0.028 * S;
  const plinthBaseH = 0.075 * S;
  const plinthBodyH = 0.24 * S;
  const plinthCapH = 0.045 * S;
  const plinthTopY = footH + plinthBaseH + plinthBodyH + plinthCapH;
  const frameW = bannerWidth * S;
  const plinthW = frameW + 0.34 * S;
  const plinthD = 0.44 * S;
  const poleX = frameW * 0.5 + 0.075 * S;
  const crossbarY = bannerHeight * S;
  const rPole = 0.022 * S;
  const rCrossbar = 0.020 * S;
  const rRing = 0.028 * S;
  const clothW = frameW - 0.04 * S;
  const clothTopY = crossbarY - 0.055 * S;
  const clothH = Math.max(0.85 * S, clothTopY - plinthTopY - 0.22 * S);
  const clothThick = 0.016 * S;
  const clothCurveZ = 0.022 * S;
  const rEmblem = Math.min(0.145 * S, clothW * 0.20);
  const plaqueW = Math.min(0.42 * S, plinthW * 0.56);
  const plaqueH = plinthBodyH * 0.62;
  const rDowel = 0.016 * S;
  const rTassel = 0.022 * S;
  const rGem = 0.024 * S;

  const L = strictLayout({
    S, footH, plinthBaseH, plinthBodyH, plinthCapH, plinthTopY,
    frameW, plinthW, plinthD, poleX, crossbarY,
    rPole, rCrossbar, rRing, clothW, clothTopY, clothH, clothThick, clothCurveZ,
    rEmblem, plaqueW, plaqueH, rDowel, rTassel, rGem, hasGalleryLamp
  });

  const smooth = roleProfile.smoothness || 2.45;
  const matWood = makeMat('mat_banner_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.02, weathering: 'subtle'
  });
  const matStone = makeMat('mat_banner_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.86, metalness: 0.02, weathering: 'subtle'
  });
  const matCloth = makeMat('mat_banner_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matTrim = makeMat('mat_banner_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.76, metalness: 0.05, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_banner_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_banner_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matGlass = makeMat('mat_banner_glass', 'glass_clear', {
    color: '#FFF4DC', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_banner_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_burgundy;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_banner_wood) matByName.mat_banner_wood.color.set(p.wood);
    if (matByName.mat_banner_stone) matByName.mat_banner_stone.color.set(p.stone);
    if (matByName.mat_banner_cloth) matByName.mat_banner_cloth.color.set(p.cloth);
    if (matByName.mat_banner_trim) matByName.mat_banner_trim.color.set(p.trim);
    if (matByName.mat_banner_brass) matByName.mat_banner_brass.color.set(p.brass);
    if (matByName.mat_banner_iron) matByName.mat_banner_iron.color.set(p.iron);
    if (matByName.mat_banner_glow) {
      matByName.mat_banner_glow.color.set(gHex);
      setDayEmissive(matByName.mat_banner_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_banner_glow, gHex, 1.50);
    }
  });

  // 1. Grounded Museum Plinth & Corner Feet
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`banner_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.08 * S), L.footH * 0.5, sz * (L.plinthD * 0.5 - 0.075 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthBaseGeo = makeRoundedBox(L.plinthW, L.plinthBaseH, L.plinthD, 0.014 * S, 2, smooth, 0.96);
  const plinthBase = markNamedPart(makeMesh('banner_plinth_base', plinthBaseGeo, matStone));
  plinthBase.position.set(0, L.footH + L.plinthBaseH * 0.5, 0);
  animGroup.add(plinthBase);
  plinthBaseGeo.dispose();

  const plinthBodyW = L.plinthW - 0.08 * S;
  const plinthBodyD = L.plinthD - 0.07 * S;
  const plinthBodyY = L.footH + L.plinthBaseH + L.plinthBodyH * 0.5;
  const plinthBodyGeo = makeRecessedPanel(plinthBodyW, L.plinthBodyH, plinthBodyD, 0.036 * S, 0.022 * S, 0.010 * S, { upAxis: '+z' });
  const plinthBody = markNamedPart(makeMesh('banner_plinth_body', plinthBodyGeo, matWood));
  plinthBody.position.set(0, plinthBodyY, 0);
  animGroup.add(plinthBody);
  plinthBodyGeo.dispose();

  const rearPanelGeo = makeRecessedPanel(plinthBodyW - 0.12 * S, L.plinthBodyH * 0.72, 0.024 * S, 0.018 * S, 0.012 * S, 0.005 * S);
  const rearPanel = markNamedPart(makeMesh('banner_plinth_rear_panel', rearPanelGeo, matIron));
  rearPanel.rotation.y = Math.PI;
  rearPanel.position.set(0, plinthBodyY, -plinthBodyD * 0.5 - 0.004 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const plinthCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.03 * S, L.plinthCapH, L.plinthD - 0.03 * S, 0.012 * S, 2, smooth, 0.97));
  const plinthCap = markNamedPart(makeMesh('banner_plinth_cap', plinthCapGeo, matStone));
  plinthCap.position.set(0, L.footH + L.plinthBaseH + L.plinthBodyH + L.plinthCapH * 0.5, 0);
  animGroup.add(plinthCap);
  plinthCapGeo.dispose();

  // Front Brass Exhibition Plaque
  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, 0.018 * S, 0.005 * S, 1, 2.8));
  const plaqueFrame = markNamedPart(makeMesh('banner_plaque_frame', plaqueFrameGeo, matBrass));
  mountOnBounds(plaqueFrame, plinthBody, '+z', 0.002 * S, [0, 0, 0], animGroup);
  plaqueFrameGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const rv = makeMesh(`banner_plaque_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matIron);
      rv.position.set(
        plaqueFrame.position.x + sx * (L.plaqueW * 0.5 - 0.018 * S),
        plaqueFrame.position.y + sy * (L.plaqueH * 0.5 - 0.016 * S),
        plaqueFrame.position.z + 0.009 * S
      );
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_banner_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2218';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F5DFAA';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 34px serif';
    ctx2d.fillText('MUSEUM GALLERY', w * 0.5, h * 0.38, w - 56);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = '600 22px sans-serif';
    ctx2d.fillText('SPECIAL EXHIBITION', w * 0.5, h * 0.70, w - 64);
  }, { width: 384, height: 144, roughness: 0.30, metalness: 0.25, transparent: false });
  mountSurfaceDecal('banner_plaque_decal', plaqueFrame, matPlaqueDecal, [L.plaqueW * 0.86, L.plaqueH * 0.78], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 2. Twin Fluted Brass Stanchion Frame, Crossbar & Finials
  const poleBaseY = L.plinthTopY - 0.015 * S;
  const poleLen = L.crossbarY - poleBaseY + 0.055 * S;
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.058 * S, 0], [0.056 * S, 0.022 * S], [0.044 * S, 0.042 * S],
    [0.036 * S, 0.072 * S], [0.028 * S, 0.092 * S], [0, 0.092 * S]
  ], 14));
  const poleGeo = makeLatheProfile([
    [0, 0], [L.rPole * 1.15, 0], [L.rPole, 0.08 * S],
    [L.rPole * 1.24, poleLen * 0.48], [L.rPole * 1.24, poleLen * 0.51],
    [L.rPole * 0.96, poleLen * 0.53], [L.rPole * 0.94, poleLen - 0.08 * S],
    [L.rPole * 1.28, poleLen - 0.05 * S], [L.rPole * 1.10, poleLen], [0, poleLen]
  ], 12);

  const polesForCol = [];
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * L.poleX;
    const collar = makeMesh(`banner_pole_collar_${tag}`, collarGeo, matBrass);
    collar.position.set(px, poleBaseY, 0);
    const pole = markNamedPart(makeMesh(`banner_pole_${tag}`, poleGeo, matBrass));
    pole.position.set(px, poleBaseY, 0);
    animGroup.add(collar, pole);
    polesForCol.push(pole);

    const scrollGeo = makeTaperedTube([
      [px, L.crossbarY - 0.22 * S, 0],
      [px - sgn * 0.045 * S, L.crossbarY - 0.12 * S, 0],
      [px - sgn * 0.14 * S, L.crossbarY - 0.02 * S, 0],
      [px - sgn * 0.20 * S, L.crossbarY, 0]
    ], [0.011 * S, 0.012 * S, 0.010 * S, 0.009 * S], 12, 8);
    const scroll = makeMesh(`banner_scroll_${tag}`, scrollGeo, matBrass);
    animGroup.add(scroll);
    scrollGeo.dispose();
  }
  collarGeo.dispose();
  poleGeo.dispose();

  makeStrutBetween(
    'banner_lower_stretcher',
    [-L.poleX, L.plinthTopY + 0.11 * S, 0],
    [L.poleX, L.plinthTopY + 0.11 * S, 0],
    0.013 * S,
    matIron,
    { parent: animGroup, embed: 0.018 * S }
  );

  const crossbarHalfLen = L.poleX + 0.14 * S;
  const crossbarGeo = makeLatheProfile([
    [0, -crossbarHalfLen], [L.rCrossbar, -crossbarHalfLen],
    [L.rCrossbar * 1.18, -L.poleX], [L.rCrossbar, -L.poleX + 0.03 * S],
    [L.rCrossbar, L.poleX - 0.03 * S], [L.rCrossbar * 1.18, L.poleX],
    [L.rCrossbar, crossbarHalfLen], [0, crossbarHalfLen]
  ], 12);
  const crossbar = markNamedPart(makeMesh('banner_crossbar', crossbarGeo, matBrass));
  crossbar.rotation.z = Math.PI * 0.5;
  crossbar.position.set(0, L.crossbarY, 0);
  animGroup.add(crossbar);
  polesForCol.push(crossbar);
  crossbarGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.036 * S, 0.022 * S], [0.024 * S, 0.045 * S],
    [0.038 * S, 0.078 * S], [0.026 * S, 0.105 * S], [0.008 * S, 0.125 * S], [0, 0.132 * S]
  ], 12));
  for (const sgn of [-1, 1]) {
    const fin = markNamedPart(makeMesh(`banner_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matBrass));
    fin.position.set(sgn * (crossbarHalfLen - 0.012 * S), L.crossbarY, 0);
    fin.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    animGroup.add(fin);
  }
  finialGeo.dispose();

  // Top Center Architectural Crest & Accent Gem
  const crestPts = [
    [-0.14 * S, 0], [-0.11 * S, 0.065 * S], [-0.045 * S, 0.11 * S], [0, 0.145 * S],
    [0.045 * S, 0.11 * S], [0.11 * S, 0.065 * S], [0.14 * S, 0]
  ];
  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.028 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const topCrest = markNamedPart(makeMesh('banner_top_crest', crestGeo, matBrass));
  topCrest.position.set(0, L.crossbarY + L.rCrossbar * 0.65, 0);
  animGroup.add(topCrest);
  crestGeo.dispose();

  const crestGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
  const crestGem = makeMesh('banner_crest_gem', crestGemGeo, matGlow, false);
  crestGem.position.set(0, L.crossbarY + 0.072 * S, 0.018 * S);
  animGroup.add(crestGem);
  crestGemGeo.dispose();

  const ringGeo = new THREE.TorusGeometry(L.rRing, 0.007 * S, 8, 14);
  for (let i = 0; i < 5; i++) {
    const t = i / 4;
    const rx = (t - 0.5) * (L.clothW - 0.10 * S);
    const ring = makeMesh(`banner_ring_${i + 1}`, ringGeo, matBrass);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(rx, L.crossbarY - 0.014 * S, 0);
    animGroup.add(ring);
  }
  ringGeo.dispose();

  // 3. Hybrid-Skinned Pleated Cloth Banner (flag_1..4_bone)
  const bannerPivot = markNamedPart(makeBonePivot('banner_pivot', animGroup, [0, L.clothTopY, 0], {
    role: 'cloth_anchor',
    kind: 'skinned_bone',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-16, 16], z: [-8, 8] },
    idleMotion: { swayAmpDeg: 3.0, swayHz: 0.45 }
  }));

  const clothGeo = makeSubdividedSheet(L.clothW, L.clothH, L.clothThick, {
    segX: 12,
    segY: 16,
    topWidthRatio: 1.0,
    bottomWidthRatio: 0.96,
    curveZ: L.clothCurveZ,
    pleatAmp: 0.011 * S,
    pleatCount: 3,
    centered: false
  });
  clothGeo.computeBoundingBox();
  if (clothGeo.boundingBox) {
    clothGeo.translate(0, -clothGeo.boundingBox.max.y, 0);
  }

  const flagRig = bindAutoSkinByAxis('banner_cloth_sheet', clothGeo, matCloth, {
    boneCount: 4,
    bonePrefix: 'flag',
    axis: 'y',
    invert: true,
    pinRoot: true,
    parent: bannerPivot
  });
  clothGeo.dispose();

  for (let i = 1; i < flagRig.bones.length; i++) {
    registerJoint(flagRig.bones[i], {
      role: 'cloth_chain',
      kind: 'skinned_bone',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-14, 14], z: [-8, 8] }
    });
  }

  const sleeveGeo = makeRoundedBox(L.clothW + 0.016 * S, 0.048 * S, L.clothThick + 0.018 * S, 0.008 * S, 1, 2.5);
  const topSleeve = markNamedPart(makeMesh('banner_top_sleeve', sleeveGeo, matTrim));
  topSleeve.position.set(0, -0.018 * S, 0);
  flagRig.bones[0].add(topSleeve);
  sleeveGeo.dispose();

  // Woven Crest Medallion Mounted to Upper-Mid Cloth Bone (Front + Rear Backing)
  const emblemHost = makeGroup('banner_emblem_host');
  emblemHost.position.set(0, -0.02 * S, 0);
  flagRig.bones[1].add(emblemHost);

  const circlePts = [];
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2;
    circlePts.push([Math.cos(a) * L.rEmblem, Math.sin(a) * L.rEmblem]);
  }
  const emblemGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(circlePts, 0.016 * S, 0.004 * S, {
    axis: 'z', bevelSegments: 2
  }));
  const emblemPlate = markNamedPart(makeMesh('banner_emblem_plate', emblemGeo, matBrass));
  emblemPlate.position.set(0, 0, L.clothThick * 0.5 + L.clothCurveZ * 0.55 + 0.008 * S);
  emblemHost.add(emblemPlate);

  const emblemBack = makeMesh('banner_emblem_backplate', emblemGeo, matTrim);
  emblemBack.position.set(0, 0, -(L.clothThick * 0.5 + 0.008 * S));
  emblemHost.add(emblemBack);
  emblemGeo.dispose();

  const matEmblemDecal = makeCanvasDecal('mat_banner_emblem_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: '#2E1F14',
      primaryColor: '#D4A24C',
      accentColor: '#FFF2CC'
    });
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('banner_emblem_decal', emblemPlate, matEmblemDecal, [L.rEmblem * 1.72, L.rEmblem * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: emblemHost
  });

  // Bottom Weighted Brass Hem Bar & Silk Tassels Mounted to Tip Bone
  const bottomHost = makeGroup('banner_bottom_hem_host');
  bottomHost.position.set(flagRig.tipLocalPos[0], flagRig.tipLocalPos[1], flagRig.tipLocalPos[2]);
  flagRig.tipBone.add(bottomHost);

  const hemHalfW = L.clothW * 0.5 + 0.03 * S;
  const hemBarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -hemHalfW], [L.rDowel * 1.25, -hemHalfW], [L.rDowel, -hemHalfW + 0.025 * S],
    [L.rDowel, hemHalfW - 0.025 * S], [L.rDowel * 1.25, hemHalfW], [0, hemHalfW]
  ], 10));
  const hemBar = markNamedPart(makeMesh('banner_bottom_bar', hemBarGeo, matBrass));
  hemBar.rotation.z = Math.PI * 0.5;
  hemBar.position.set(0, -0.006 * S, 0);
  bottomHost.add(hemBar);
  hemBarGeo.dispose();

  const tasselGeo = makeLatheProfile([
    [0, -0.105 * S], [L.rTassel * 1.15, -0.095 * S], [L.rTassel * 0.92, -0.035 * S],
    [L.rTassel * 0.45, -0.022 * S], [L.rTassel * 0.72, -0.010 * S], [0.006 * S, 0.006 * S], [0, 0.008 * S]
  ], 10);
  for (const [tName, tx] of [['l', L.clothW * 0.42], ['c', 0], ['r', -L.clothW * 0.42]]) {
    const tassel = makeMesh(`banner_tassel_${tName}`, tasselGeo, matTrim);
    tassel.position.set(tx, -L.rDowel - 0.004 * S, 0);
    bottomHost.add(tassel);
  }
  tasselGeo.dispose();

  // 4. Optional Overhead Museum Gallery Picture Light
  if (hasGalleryLamp) {
    const lampW = Math.min(0.46 * S, L.clothW * 0.58);
    const lampZ = 0.24 * S;
    const lampY = L.crossbarY + 0.065 * S;

    for (const sgn of [-1, 1]) {
      const ax = sgn * (lampW * 0.36);
      const armGeo = makeTaperedTube([
        [ax, L.crossbarY, 0],
        [ax, L.crossbarY + 0.095 * S, 0.06 * S],
        [ax, lampY + 0.045 * S, lampZ * 0.65],
        [ax, lampY + 0.010 * S, lampZ]
      ], 0.009 * S, 12, 8);
      const arm = makeMesh(`banner_lamp_arm_${sgn > 0 ? 'l' : 'r'}`, armGeo, matBrass);
      animGroup.add(arm);
      armGeo.dispose();
    }

    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(lampW, 0.046 * S, 0.068 * S, 0.014 * S, 2, 2.5));
    const lampHood = markNamedPart(makeMesh('banner_lamp_hood', hoodGeo, matBrass));
    lampHood.position.set(0, lampY, lampZ);
    lampHood.rotation.x = 0.28;
    animGroup.add(lampHood);
    hoodGeo.dispose();

    const bulbGeo = makeRoundedBox(lampW - 0.04 * S, 0.016 * S, 0.026 * S, 0.005 * S, 1, 2.4);
    const lampBulb = makeMesh('banner_lamp_bulb', bulbGeo, matGlow, false);
    lampBulb.position.set(0, lampY - 0.016 * S, lampZ - 0.006 * S);
    lampBulb.rotation.x = 0.28;
    animGroup.add(lampBulb);
    bulbGeo.dispose();

    const lensGeo = makeRoundedBox(lampW - 0.028 * S, 0.008 * S, 0.044 * S, 0.003 * S, 1, 2.4);
    const lampLens = makeMesh('banner_lamp_lens', lensGeo, matGlass, false);
    lampLens.position.set(0, lampY - 0.024 * S, lampZ - 0.008 * S);
    lampLens.rotation.x = 0.28;
    animGroup.add(lampLens);
    lensGeo.dispose();

    makeStrutBetween(
      'banner_rear_conduit',
      [-L.poleX, L.crossbarY - 0.02 * S, -L.rPole - 0.008 * S],
      [-L.poleX, plinthBodyY, -L.rPole - 0.008 * S],
      0.007 * S,
      matIron,
      { parent: animGroup, embed: 0.014 * S }
    );
  }

  // 5. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.plinthTopY, L.plinthD * 0.26], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('wall_mount', animGroup, [0, L.crossbarY * 0.55, -L.plinthD * 0.5], [0, Math.PI, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider([plinthBase, plinthBody, plinthCap], {
    name: 'col_banner_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(polesForCol, {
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