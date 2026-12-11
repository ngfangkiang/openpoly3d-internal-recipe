// Asset: calligraphy_brush_rack | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// East Asian scholar's calligraphy brush rack with carved cloud-scroll frame, graded hanging brushes & optional inkstone set.

export const meta = {
  id: 'calligraphy_brush_rack',
  name: 'Calligraphy Brush Rack',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'crafting_station', 'scholar_prop', 'customizable_colorway'],
  sceneTags: ['calligraphy', 'brush', 'rack', 'scholar', 'study', 'inkstone', 'east_asian', 'crafting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of the stepped wooden base tray for placing an inkstone, seal, or scroll',
    top_stack: 'Crown apex above the upper crest medallion for mounting an optional lantern charm or ornament',
    slot_1: 'Under-beam suspension hook slot for hanging an additional calligraphy brush or tool'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'imperial_rosewood',
      options: ['imperial_rosewood', 'zen_bamboo', 'obsidian_jade']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.56,
      max: 1.06,
      step: 0.05
    },
    brushCount: {
      type: 'integer',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    hasInkstoneSet: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Imperial Rosewood Rack',
      values: { colorway: 'imperial_rosewood', accentColor: '', rackWidth: 0.78, brushCount: 5, hasInkstoneSet: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Travel Bamboo Stand',
      values: { colorway: 'zen_bamboo', accentColor: '', rackWidth: 0.56, brushCount: 3, hasInkstoneSet: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Master Calligrapher Rack',
      values: { colorway: 'imperial_rosewood', accentColor: '', rackWidth: 1.06, brushCount: 7, hasInkstoneSet: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Moonlit Jade Study',
      values: { colorway: 'obsidian_jade', accentColor: '#00E5FF', rackWidth: 0.86, brushCount: 5, hasInkstoneSet: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Gallery Rack',
      values: { colorway: 'zen_bamboo', accentColor: '#FF9E2C', rackWidth: 0.96, brushCount: 7, hasInkstoneSet: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'carved_inkstone_set',
    'bamboo_scroll_tube',
    'jade_scholar_seal',
    'lacquer_writing_desk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['imperial_rosewood', 'zen_bamboo', 'obsidian_jade'], 'imperial_rosewood');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 0.56, 1.06, 0.78);
  const brushCount = clampInt(options.brushCount, 3, 7, 5);
  const hasInkstoneSet = options.hasInkstoneSet !== undefined ? Boolean(options.hasInkstoneSet) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackWidth, brushCount, hasInkstoneSet, nightMode, scale: scaleVal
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
    imperial_rosewood: {
      wood: '#6E3424',
      trim: '#461E14',
      brass: '#D4A24C',
      shaft: '#C29152',
      bristle: '#F2EAD9',
      inkTip: '#242830',
      slate: '#484E58',
      cinnabar: '#C93B4B',
      jade: '#3FB950'
    },
    zen_bamboo: {
      wood: '#B38548',
      trim: '#7D582C',
      brass: '#C49A52',
      shaft: '#8C4E32',
      bristle: '#F5EFE2',
      inkTip: '#262B34',
      slate: '#555C66',
      cinnabar: '#D44A3B',
      jade: '#FF9E2C'
    },
    obsidian_jade: {
      wood: '#3A3842',
      trim: '#24222A',
      brass: '#B8C4D0',
      shaft: '#4B6E5E',
      bristle: '#EAE4D8',
      inkTip: '#1A1E26',
      slate: '#3F454F',
      cinnabar: '#C93B4B',
      jade: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.imperial_rosewood;
  const jadeHex = resolveHex(accentColor, pal.jade);

  const S = scaleVal;
  const rackW = rackWidth * S;
  const rackD = 0.28 * S;
  const footH = 0.042 * S;
  const baseH = 0.056 * S;
  const baseTopY = footH + baseH;
  const postX = rackW * 0.37;
  const postW = 0.046 * S;
  const postD = 0.046 * S;
  const beamY = 0.50 * S;
  const beamH = 0.042 * S;
  const beamD = 0.044 * S;
  const upperArchY = beamY + 0.072 * S;
  const postBotY = baseTopY - 0.012 * S;
  const postTopY = beamY + 0.030 * S;
  const postH = postTopY - postBotY;
  const trayW = rackW * 0.72;
  const trayD = rackD * 0.72;
  const trayH = 0.022 * S;
  const trayFloorY = baseTopY + 0.008 * S;
  const spanClear = Math.max(0.24 * S, postX * 2 - postW - 0.08 * S);

  const L = strictLayout({
    S, rackW, rackD, footH, baseH, baseTopY,
    postX, postW, postD, beamY, beamH, beamD,
    upperArchY, postBotY, postTopY, postH,
    trayW, trayD, trayH, trayFloorY, spanClear,
    brushCount, hasInkstoneSet
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.03, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_rack_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.04, microKind: 'wood'
  });
  const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matShaft = makeMat('mat_brush_shaft', 'wood_natural', {
    color: pal.shaft, roughness: 0.44, metalness: 0.04, microKind: 'wood'
  });
  const matBristle = makeMat('mat_brush_bristle', 'cloth_accent', {
    color: pal.bristle, roughness: 0.86, metalness: 0.0
  });
  const matInkTip = makeMat('mat_brush_ink_tip', 'cloth_accent', {
    color: pal.inkTip, roughness: 0.34, metalness: 0.04
  });
  const matSlate = makeMat('mat_inkstone_slate', 'stone_mineral', {
    color: pal.slate, roughness: 0.84, metalness: 0.02, weathering: 'subtle'
  });
  const matInkPool = makeMat('mat_ink_pool', 'primary_surface', {
    color: '#171B22', roughness: 0.10, metalness: 0.14
  });
  const matCinnabar = makeMat('mat_cinnabar_paste', 'primary_surface', {
    color: pal.cinnabar, roughness: 0.46, metalness: 0.03
  });
  const matJade = makeMat('mat_jade_glow', 'emissive_core', {
    color: jadeHex, roughness: 0.14, metalness: 0.12,
    emissive: jadeHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: jadeHex, dayEmissiveIntensity: 0.16,
    nightEmissive: jadeHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.imperial_rosewood;
    const jHex = rHex(applied.accentColor, p.jade);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_trim) matByName.mat_rack_trim.color.set(p.trim);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
    if (matByName.mat_brush_shaft) matByName.mat_brush_shaft.color.set(p.shaft);
    if (matByName.mat_brush_bristle) matByName.mat_brush_bristle.color.set(p.bristle);
    if (matByName.mat_brush_ink_tip) matByName.mat_brush_ink_tip.color.set(p.inkTip);
    if (matByName.mat_inkstone_slate) matByName.mat_inkstone_slate.color.set(p.slate);
    if (matByName.mat_cinnabar_paste) matByName.mat_cinnabar_paste.color.set(p.cinnabar);
    if (matByName.mat_jade_glow) {
      matByName.mat_jade_glow.color.set(jHex);
      setDayEmissive(matByName.mat_jade_glow, jHex, 0.16);
      setNightEmissive(matByName.mat_jade_glow, jHex, 1.35);
    }
  });

  // 1. Primary Base: Stepped Plinth, Twin Sled Feet & Recessed Tray
  const footPts = [
    [-L.rackD * 0.56, 0],
    [L.rackD * 0.56, 0],
    [L.rackD * 0.52, L.footH * 0.72],
    [L.rackD * 0.36, L.footH + 0.014 * S],
    [-L.rackD * 0.36, L.footH + 0.014 * S],
    [-L.rackD * 0.52, L.footH * 0.72]
  ];
  const footGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(footPts, 0.072 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const footCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.080 * S, 0.022 * S, 0.032 * S, 0.006 * S, 1, 2.4));

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const foot = markNamedPart(makeMesh(`rack_foot_${side}`, footGeo, matTrim));
    foot.position.set(sx * L.postX, 0, 0);
    animGroup.add(foot);

    for (const sz of [-1, 1]) {
      const cap = makeMesh(`rack_foot_cap_${side}_${sz > 0 ? 'f' : 'b'}`, footCapGeo, matBrass);
      cap.position.set(sx * L.postX, L.footH * 0.34, sz * (L.rackD * 0.52));
      animGroup.add(cap);
    }
  }
  footGeo.dispose();
  footCapGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackW, L.baseH, L.rackD * 0.88, 0.012 * S, 2, smooth, 0.96));
  const plinthMesh = markNamedPart(makeMesh('rack_base_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.024 * S, 0.013 * S, 0.006 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('rack_base_tray', trayGeo, matTrim));
  trayMesh.position.set(0, L.baseTopY + L.trayH * 0.25, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  // Front & back carved brass-framed apron plaques + calligraphy decals
  const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackW * 0.34, L.baseH * 0.64, 0.014 * S, 0.004 * S, 1, 2.4));
  const apronFront = makeMesh('rack_apron_front', apronGeo, matTrim);
  apronFront.position.set(0, L.footH + L.baseH * 0.48, L.rackD * 0.44 + 0.004 * S);
  animGroup.add(apronFront);

  const apronBack = makeMesh('rack_apron_back', apronGeo, matTrim);
  apronBack.position.set(0, L.footH + L.baseH * 0.48, -(L.rackD * 0.44 + 0.004 * S));
  animGroup.add(apronBack);
  apronGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_rack_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B1810';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#E8C272';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.fillStyle = '#F2D184';
    ctx2d.font = 'bold 46px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('文房四宝', w * 0.5, h * 0.52, w - 48);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22 });

  mountSurfaceDecal('rack_front_plaque_decal', apronFront, matFrontDecal, [L.rackW * 0.30, L.baseH * 0.50], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matBackDecal = makeCanvasDecal('mat_rack_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B1810';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(w * 0.36, h * 0.22, w * 0.28, h * 0.56);
    ctx2d.strokeStyle = '#F5EFE2';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(w * 0.39, h * 0.27, w * 0.22, h * 0.46);
    ctx2d.fillStyle = '#F5EFE2';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('墨', w * 0.5, h * 0.52, w * 0.20);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.18 });

  mountSurfaceDecal('rack_back_seal_decal', apronBack, matBackDecal, [L.rackW * 0.30, L.baseH * 0.50], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Secondary Frame: Twin Upright Posts, Carved Collars, Cloud-Scroll Braces & Main Crossbar
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postD, 0.010 * S, 2, smooth, 0.94));
  const collarGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.038 * S, 0.010 * S], [0.030 * S, 0.022 * S],
    [0.034 * S, 0.030 * S], [0.026 * S, 0.038 * S], [0, 0.038 * S]
  ], 14);
  const sideBracePts = [
    [0, 0], [0.072 * S, 0], [0.064 * S, 0.022 * S], [0.034 * S, 0.042 * S],
    [0.022 * S, 0.095 * S], [0, 0.110 * S]
  ];
  const sideBraceGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sideBracePts, 0.022 * S, 0.005 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const cornerScrollPts = [
    [0, 0], [0.078 * S, 0], [0.068 * S, -0.024 * S], [0.034 * S, -0.038 * S],
    [0.018 * S, -0.076 * S], [0, -0.088 * S]
  ];
  const cornerScrollGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cornerScrollPts, 0.022 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const post = markNamedPart(makeMesh(`rack_post_${side}`, postGeo, matWood));
    post.position.set(px, L.postBotY + L.postH * 0.5, 0);
    animGroup.add(post);

    const botCollar = makeMesh(`rack_post_collar_bot_${side}`, collarGeo, matBrass);
    botCollar.position.set(px, L.baseTopY - 0.004 * S, 0);
    animGroup.add(botCollar);

    const topCollar = makeMesh(`rack_post_collar_top_${side}`, collarGeo, matBrass);
    topCollar.position.set(px, L.beamY - L.beamH * 0.5 - 0.032 * S, 0);
    animGroup.add(topCollar);

    for (const sz of [-1, 1]) {
      const brace = makeMesh(`rack_side_brace_${side}_${sz > 0 ? 'f' : 'b'}`, sideBraceGeo, matTrim);
      brace.position.set(px, L.baseTopY - 0.006 * S, sz * (L.postD * 0.34));
      if (sz < 0) brace.rotation.y = Math.PI;
      animGroup.add(brace);

      const rivet = makeMesh(`rack_beam_rivet_${side}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(px, L.beamY, sz * (L.beamD * 0.5 + 0.003 * S));
      animGroup.add(rivet);
    }

    const innerScroll = makeMesh(`rack_corner_scroll_${side}`, cornerScrollGeo, matTrim);
    innerScroll.position.set(px - sx * (L.postW * 0.34), L.beamY - L.beamH * 0.30, 0);
    if (sx > 0) innerScroll.rotation.y = Math.PI;
    animGroup.add(innerScroll);
  }
  postGeo.dispose();
  collarGeo.dispose();
  sideBraceGeo.dispose();
  cornerScrollGeo.dispose();
  rivetGeo.dispose();

  const mainBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackW * 1.06, L.beamH, L.beamD, 0.011 * S, 2, smooth));
  const mainBeam = markNamedPart(makeMesh('rack_main_beam', mainBeamGeo, matWood));
  mainBeam.position.set(0, L.beamY, 0);
  animGroup.add(mainBeam);
  mainBeamGeo.dispose();

  // Upturned dragon-horn / cloud-scroll finials at both ends of the crossbeam
  const finialPts = [
    [-0.016 * S, -L.beamH * 0.44],
    [0.068 * S, -L.beamH * 0.34],
    [0.104 * S, 0.016 * S],
    [0.092 * S, 0.056 * S],
    [0.058 * S, 0.062 * S],
    [0.044 * S, 0.036 * S],
    [0.056 * S, 0.016 * S],
    [0.022 * S, L.beamH * 0.42],
    [-0.016 * S, L.beamH * 0.44]
  ];
  const finialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finialPts, L.beamD * 0.86, 0.007 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const rBead = 0.015 * S;
  const finialBeadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rBead, 1)));

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const fx = sx * (L.rackW * 0.51);
    const finial = markNamedPart(makeMesh(`rack_finial_${side}`, finialGeo, matTrim));
    finial.position.set(fx, L.beamY, 0);
    if (sx < 0) finial.rotation.y = Math.PI;
    animGroup.add(finial);

    const bead = makeMesh(`rack_finial_bead_${side}`, finialBeadGeo, matJade, false);
    bead.position.set(fx + sx * (0.072 * S), L.beamY + 0.042 * S, 0);
    animGroup.add(bead);
  }
  finialGeo.dispose();
  finialBeadGeo.dispose();

  // Upper decorative crest arch & glowing centerpiece jade medallion
  const archPts = [
    [-L.postX, L.beamY + 0.016 * S, 0],
    [-L.postX * 0.58, L.beamY + 0.058 * S, 0],
    [0, L.upperArchY, 0],
    [L.postX * 0.58, L.beamY + 0.058 * S, 0],
    [L.postX, L.beamY + 0.016 * S, 0]
  ];
  const archGeo = makeTaperedTube(archPts, [0.014 * S, 0.018 * S, 0.021 * S, 0.018 * S, 0.014 * S], 20, 8, {
    profile: 'rect', aspect: 0.78, normalHint: [0, 1, 0]
  });
  const archMesh = markNamedPart(makeMesh('rack_upper_crest', archGeo, matTrim));
  animGroup.add(archMesh);
  archGeo.dispose();

  const medallionRing = makeMesh('crest_medallion_ring', new THREE.TorusGeometry(0.036 * S, 0.0085 * S, 10, 18), matBrass);
  medallionRing.position.set(0, L.upperArchY + 0.004 * S, 0);
  animGroup.add(medallionRing);

  const medallionCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const medallionCore = markNamedPart(makeMesh('crest_jade_medallion', medallionCoreGeo, matJade, false));
  medallionCore.position.set(0, L.upperArchY + 0.004 * S, 0);
  medallionCore.scale.set(1.0, 1.0, 0.58);
  animGroup.add(medallionCore);
  medallionCoreGeo.dispose();

  // 3. Graded Hanging Calligraphy Brushes (large doubi on left -> fine xiaokai on right)
  const beamBotY = L.beamY - L.beamH * 0.5;
  const hookPts = [
    [0, 0.010 * S, 0],
    [0, -0.014 * S, 0.006 * S],
    [0, -0.028 * S, 0.014 * S],
    [0, -0.024 * S, 0.020 * S]
  ];
  const hookGeo = makeTaperedTube(hookPts, 0.0038 * S, 10, 6);
  const loopGeo = new THREE.TorusGeometry(0.0085 * S, 0.0022 * S, 6, 12);

  for (let i = 0; i < L.brushCount; i++) {
    const u = L.brushCount > 1 ? i / (L.brushCount - 1) : 0.5;
    const bx = (u - 0.5) * L.spanClear;
    const sizeFactor = 1.08 - u * 0.42;
    const tiltZ = (rand() - 0.5) * 0.055;
    const tiltX = (rand() - 0.5) * 0.035;

    const hook = makeMesh(`brush_hook_${i + 1}`, hookGeo, matBrass);
    hook.position.set(bx, beamBotY, 0);
    animGroup.add(hook);

    const brushGroup = new THREE.Group();
    brushGroup.name = `brush_assembly_${i + 1}`;
    brushGroup.position.set(bx, beamBotY - 0.026 * S, 0.012 * S);
    brushGroup.rotation.set(tiltX, 0, tiltZ);
    animGroup.add(brushGroup);

    const hangLoop = makeMesh(`brush_loop_${i + 1}`, loopGeo, matBrass);
    hangLoop.rotation.y = Math.PI * 0.5;
    hangLoop.position.set(0, -0.004 * S, 0);
    brushGroup.add(hangLoop);

    const shaftLen = (0.145 + (1 - u) * 0.038) * S;
    const rShaftTop = 0.0082 * S * sizeFactor;
    const rShaftBot = 0.0105 * S * sizeFactor;
    const ferruleLen = 0.022 * S * (0.85 + 0.15 * sizeFactor);
    const bristleLen = (0.044 + (1 - u) * 0.022) * S;
    const rBristle = 0.0135 * S * sizeFactor;

    const capTopY = -0.010 * S;
    const shaftBotY = capTopY - shaftLen;
    const ferruleBotY = shaftBotY - ferruleLen;

    const shaftGeo = makeLatheProfile([
      [0, capTopY],
      [rShaftTop * 1.08, capTopY - 0.006 * S],
      [rShaftTop * 0.92, capTopY - 0.014 * S],
      [rShaftTop, capTopY - shaftLen * 0.34],
      [rShaftTop * 1.12, capTopY - shaftLen * 0.37],
      [rShaftTop * 1.02, capTopY - shaftLen * 0.40],
      [rShaftBot * 0.96, capTopY - shaftLen * 0.72],
      [rShaftBot * 1.08, capTopY - shaftLen * 0.75],
      [rShaftBot, shaftBotY],
      [0, shaftBotY]
    ], 12);
    const shaftMesh = markNamedPart(makeMesh(`brush_shaft_${i + 1}`, shaftGeo, matShaft));
    brushGroup.add(shaftMesh);
    shaftGeo.dispose();

    const ferruleGeo = makeLatheProfile([
      [0, shaftBotY + 0.004 * S],
      [rShaftBot * 1.16, shaftBotY + 0.004 * S],
      [rShaftBot * 1.24, shaftBotY - ferruleLen * 0.45],
      [rBristle * 0.96, ferruleBotY],
      [0, ferruleBotY]
    ], 12);
    const ferruleMesh = makeMesh(`brush_ferrule_${i + 1}`, ferruleGeo, matBrass);
    brushGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    const splitY = ferruleBotY - bristleLen * 0.56;
    const upperBristleGeo = makeLatheProfile([
      [0, ferruleBotY + 0.004 * S],
      [rBristle * 0.92, ferruleBotY + 0.002 * S],
      [rBristle * 1.06, ferruleBotY - bristleLen * 0.28],
      [rBristle * 0.88, splitY],
      [0, splitY]
    ], 12);
    const upperBristle = makeMesh(`brush_bristle_${i + 1}`, upperBristleGeo, matBristle);
    brushGroup.add(upperBristle);
    upperBristleGeo.dispose();

    const tipGeo = makeLatheProfile([
      [0, splitY + 0.003 * S],
      [rBristle * 0.87, splitY + 0.002 * S],
      [rBristle * 0.56, ferruleBotY - bristleLen * 0.78],
      [rBristle * 0.18, ferruleBotY - bristleLen * 0.94],
      [0, ferruleBotY - bristleLen]
    ], 12);
    const tipMesh = makeMesh(`brush_ink_tip_${i + 1}`, tipGeo, matInkTip);
    brushGroup.add(tipMesh);
    tipGeo.dispose();
  }
  hookGeo.dispose();
  loopGeo.dispose();

  // 4. Optional Scholar's Four Treasures Base Accessories (Inkstone, Inkstick, Cinnabar Seal Box & Jade Seal)
  if (L.hasInkstoneSet) {
    const innerSpan = L.trayW - 0.056 * S;
    const inkW = Math.min(0.20 * S, innerSpan * 0.44);
    const inkH = 0.026 * S;
    const inkD = Math.min(0.13 * S, L.trayD - 0.058 * S);
    const inkX = -innerSpan * 0.22;
    const inkZ = 0.008 * S;

    const inkstoneGeo = makeRecessedPanel(inkW, inkH, inkD, 0.018 * S, 0.013 * S, 0.005 * S, { upAxis: '+y' });
    const inkstone = markNamedPart(makeMesh('scholar_inkstone', inkstoneGeo, matSlate));
    inkstone.position.set(inkX, L.trayFloorY + inkH * 0.5 - 0.003 * S, inkZ);
    animGroup.add(inkstone);
    inkstoneGeo.dispose();

    const poolGeo = makeRoundedBox(inkW - 0.044 * S, 0.008 * S, inkD - 0.044 * S, 0.003 * S, 1, 2.2);
    const inkPool = makeMesh('scholar_ink_pool', poolGeo, matInkPool);
    inkPool.position.set(inkX, L.trayFloorY + inkH * 0.58, inkZ);
    animGroup.add(inkPool);
    poolGeo.dispose();

    const inkstickGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.015 * S, 0.022 * S, 0.004 * S, 1, 2.4));
    const inkstick = markNamedPart(makeMesh('scholar_inkstick', inkstickGeo, matTrim));
    inkstick.position.set(inkX + inkW * 0.28, L.trayFloorY + inkH + 0.005 * S, inkZ - inkD * 0.14);
    inkstick.rotation.set(0, -0.38, 0);
    animGroup.add(inkstick);
    inkstickGeo.dispose();

    const rSealBox = Math.min(0.036 * S, innerSpan * 0.115);
    const sealBoxX = innerSpan * 0.16;
    const sealBoxZ = 0.016 * S;
    const sealBoxGeo = makeLatheProfile([
      [0, 0], [rSealBox * 0.84, 0], [rSealBox, 0.010 * S],
      [rSealBox * 0.98, 0.024 * S], [rSealBox * 0.82, 0.024 * S],
      [rSealBox * 0.80, 0.014 * S], [0, 0.014 * S]
    ], 16);
    const sealBox = markNamedPart(makeMesh('cinnabar_seal_box', sealBoxGeo, matWood));
    sealBox.position.set(sealBoxX, L.trayFloorY - 0.002 * S, sealBoxZ);
    animGroup.add(sealBox);
    sealBoxGeo.dispose();

    const pasteGeo = makeLatheProfile([
      [0, 0.014 * S], [rSealBox * 0.78, 0.014 * S],
      [rSealBox * 0.74, 0.024 * S], [rSealBox * 0.42, 0.029 * S], [0, 0.030 * S]
    ], 14);
    const pasteMesh = makeMesh('cinnabar_seal_paste', pasteGeo, matCinnabar);
    pasteMesh.position.set(sealBoxX, L.trayFloorY - 0.002 * S, sealBoxZ);
    animGroup.add(pasteMesh);
    pasteGeo.dispose();

    const sealX = innerSpan * 0.35;
    const sealZ = -0.020 * S;
    const sealBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.048 * S, 0.028 * S, 0.005 * S, 1, 2.35));
    const sealBody = markNamedPart(makeMesh('jade_scholar_seal', sealBodyGeo, matJade));
    sealBody.position.set(sealX, L.trayFloorY + 0.022 * S, sealZ);
    sealBody.rotation.y = 0.24;
    animGroup.add(sealBody);
    sealBodyGeo.dispose();

    const sealKnobGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
    const sealKnob = makeMesh('jade_seal_knob', sealKnobGeo, matBrass);
    sealKnob.position.set(sealX, L.trayFloorY + 0.052 * S, sealZ);
    animGroup.add(sealKnob);
    sealKnobGeo.dispose();
  }

  // 5. Sockets & Analytical Physics Collider
  addSocket('tabletop_center', animGroup, [0, L.trayFloorY + 0.004 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tome']
  });
  addSocket('top_stack', animGroup, [0, L.upperArchY + 0.042 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.postX * 0.5, L.beamY - L.beamH * 0.5 - 0.028 * S, 0], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_calligraphy_brush_rack',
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