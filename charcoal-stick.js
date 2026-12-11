// Asset: charcoal_stick | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Stylized artisan charcoal stick with paper sleeve, brass ferrule, optional walnut rest tray & willow twigs.
// Static diorama prop with 5-tier PBR roughness ladder, canvas studio label decals & night ember accent.

export const meta = {
  id: 'charcoal_stick',
  name: 'Artisan Charcoal Stick',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_material', 'studio_supply', 'customizable_colorway'],
  sceneTags: ['charcoal', 'drawing', 'art', 'studio', 'crafting', 'resource', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Grip center of the primary charcoal stick for handheld pickup or studio placement',
    top_stack: 'Top anchor above the charcoal stick assembly for small studio tags or VFX indicators'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_willow',
      options: ['classic_willow', 'studio_compressed', 'ember_forged']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stickLength: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.32,
      max: 0.54,
      step: 0.02
    },
    hasRestTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    companionSticks: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 0,
      max: 2,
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Studio Set',
      values: { colorway: 'classic_willow', accentColor: '', stickLength: 0.42, hasRestTray: true, companionSticks: 2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket Compressed Stick',
      values: { colorway: 'studio_compressed', accentColor: '', stickLength: 0.32, hasRestTray: false, companionSticks: 0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Master Draftsman Tray',
      values: { colorway: 'ember_forged', accentColor: '', stickLength: 0.54, hasRestTray: true, companionSticks: 2, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Smoldering Ember Charcoal',
      values: { colorway: 'ember_forged', accentColor: '#FF6B2C', stickLength: 0.44, hasRestTray: true, companionSticks: 1, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Loose Sketching Pair',
      values: { colorway: 'studio_compressed', accentColor: '#2F81F7', stickLength: 0.46, hasRestTray: false, companionSticks: 1, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'artist_sketch_pad',
    'brass_inkwell_quill',
    'wooden_mortar_pestle',
    'craftsman_tool_roll'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeLoftSurface, makeTaperedTube, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_willow', 'studio_compressed', 'ember_forged'], 'classic_willow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stickLength = clamp(options.stickLength, 0.32, 0.54, 0.42);
  const hasRestTray = options.hasRestTray !== undefined ? Boolean(options.hasRestTray) : true;
  const companionSticks = clampInt(options.companionSticks, 0, 2, 2);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, stickLength, hasRestTray, companionSticks, nightMode, scale: S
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
    classic_willow: {
      charcoal: '#26282C',
      tip: '#191B1E',
      sleeve: '#E3CFA8',
      wood: '#8C5B34',
      metal: '#D4A24C',
      leather: '#5A3A22',
      ember: '#FF9E2C',
      labelBg: '#F4E8CE',
      labelInk: '#2D241C',
      gradeText: 'SOFT 6B'
    },
    studio_compressed: {
      charcoal: '#202328',
      tip: '#14161A',
      sleeve: '#334C6B',
      wood: '#6B482B',
      metal: '#B8C4D0',
      leather: '#3E2D24',
      ember: '#00E5FF',
      labelBg: '#EAECEF',
      labelInk: '#1E2A38',
      gradeText: 'EXTRA 8B'
    },
    ember_forged: {
      charcoal: '#222024',
      tip: '#181518',
      sleeve: '#7D322E',
      wood: '#563924',
      metal: '#C78A42',
      leather: '#4A2B1D',
      ember: '#FF5E2B',
      labelBg: '#F2DCC4',
      labelInk: '#3A1914',
      gradeText: 'KILN 4B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_willow;
  const emberHex = resolveHex(accentColor, pal.ember);

  const stickLen = stickLength * S;
  const tipLen = 0.072 * S;
  const rStick = 0.022 * S;
  const rSleeve = rStick + 0.006 * S;
  const rFerrule = rSleeve + 0.006 * S;
  const rRollStop = rFerrule + 0.005 * S;
  const rWillow = 0.0105 * S;
  const xButt = -stickLen * 0.5;
  const xShoulder = stickLen * 0.5 - tipLen;
  const xTip = stickLen * 0.5;
  const sleeveStartX = xButt + 0.030 * S;
  const sleeveEndX = xShoulder - 0.036 * S;
  const sleeveLen = Math.max(0.11 * S, sleeveEndX - sleeveStartX);
  const sleeveCenterX = 0.5 * (sleeveStartX + sleeveEndX);

  const trayBorder = 0.024 * S;
  const trayW = stickLen + 0.12 * S;
  const trayD = (companionSticks > 0 ? 0.235 : 0.155) * S;
  const trayFootH = 0.014 * S;
  const trayH = 0.036 * S;
  const trayRecess = 0.020 * S;
  const cavityFloorY = trayFootH + trayH - trayRecess;
  const mainStickZ = companionSticks > 0 ? -0.028 * S : 0;
  const stickY = hasRestTray ? (cavityFloorY + 0.022 * S + rSleeve) : rRollStop;

  const L = strictLayout({
    S,
    stickLen,
    tipLen,
    rStick,
    rSleeve,
    rFerrule,
    rRollStop,
    rWillow,
    xButt,
    xShoulder,
    xTip,
    sleeveStartX,
    sleeveEndX,
    sleeveLen,
    sleeveCenterX,
    trayBorder,
    trayW,
    trayD,
    trayFootH,
    trayH,
    trayRecess,
    cavityFloorY,
    mainStickZ,
    stickY
  });

  const matCharcoal = makeMat('mat_charcoal_body', 'stone_mineral', {
    color: pal.charcoal,
    roughness: 0.90,
    metalness: 0.02,
    microKind: 'bark',
    weathering: roleProfile.weatheringPreset
  });
  const matTip = makeMat('mat_charcoal_tip', 'stone_mineral', {
    color: pal.tip,
    roughness: 0.70,
    metalness: 0.05,
    microKind: 'stone'
  });
  const matSleeve = makeMat('mat_charcoal_sleeve', 'cloth_accent', {
    color: pal.sleeve,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_charcoal_tray_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03
  });
  const matMetal = makeMat('mat_charcoal_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_charcoal_leather', 'secondary_trim', {
    color: pal.leather,
    roughness: 0.68,
    metalness: 0.04,
    microKind: 'leather'
  });
  const matEmber = makeMat('mat_charcoal_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_willow;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_charcoal_body) matByName.mat_charcoal_body.color.set(p.charcoal);
    if (matByName.mat_charcoal_tip) matByName.mat_charcoal_tip.color.set(p.tip);
    if (matByName.mat_charcoal_sleeve) matByName.mat_charcoal_sleeve.color.set(p.sleeve);
    if (matByName.mat_charcoal_tray_wood) matByName.mat_charcoal_tray_wood.color.set(p.wood);
    if (matByName.mat_charcoal_metal) matByName.mat_charcoal_metal.color.set(p.metal);
    if (matByName.mat_charcoal_leather) matByName.mat_charcoal_leather.color.set(p.leather);
    if (matByName.mat_charcoal_ember) {
      matByName.mat_charcoal_ember.color.set(eHex);
      setDayEmissive(matByName.mat_charcoal_ember, eHex, 0.14);
      setNightEmissive(matByName.mat_charcoal_ember, eHex, 1.35);
    }
  });

  // 1. Primary Hero Charcoal Stick (Lofted octagonal-organic shaft + sharpened chiseled tip)
  const octProfile = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const wobble = 1 + (i % 2 === 0 ? 0.03 : -0.02);
    octProfile.push([Math.cos(a) * wobble, Math.sin(a) * wobble]);
  }
  const shaftGeo = bakeConvexEdgeHighlight(makeLoftSurface(
    [
      [L.xButt, L.stickY, L.mainStickZ],
      [L.xButt + L.stickLen * 0.25, L.stickY, L.mainStickZ],
      [L.xShoulder, L.stickY, L.mainStickZ]
    ],
    [
      { t: 0.0, profile: octProfile, scale: L.rStick * 0.96 },
      { t: 0.5, profile: octProfile, scale: L.rStick * 1.02 },
      { t: 1.0, profile: octProfile, scale: L.rStick * 0.99 }
    ],
    { tubularSeg: 10, radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: false }
  ));
  animGroup.add(markNamedPart(makeMesh('charcoal_main_shaft', shaftGeo, matCharcoal)));
  shaftGeo.dispose();

  const tipGeo = bakeConvexEdgeHighlight(makeLoftSurface(
    [
      [L.xShoulder - 0.008 * S, L.stickY, L.mainStickZ],
      [L.xShoulder + L.tipLen * 0.55, L.stickY, L.mainStickZ],
      [L.xTip - 0.012 * S, L.stickY, L.mainStickZ]
    ],
    [
      { t: 0.0, profile: octProfile, scale: L.rStick * 0.98 },
      { t: 0.55, profile: octProfile, scale: L.rStick * 0.52 },
      { t: 1.0, profile: octProfile, scale: L.rStick * 0.18 }
    ],
    { tubularSeg: 8, radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: false }
  ));
  animGroup.add(markNamedPart(makeMesh('charcoal_sharpened_tip', tipGeo, matTip)));
  tipGeo.dispose();

  const tipPointGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rStick * 0.21, 0],
    [L.rStick * 0.10, 0.011 * S],
    [0, 0.018 * S]
  ], 8));
  const tipPoint = makeMesh('charcoal_tip_point', tipPointGeo, matTip);
  tipPoint.rotation.z = -Math.PI * 0.5;
  tipPoint.position.set(L.xTip - 0.015 * S, L.stickY, L.mainStickZ);
  animGroup.add(tipPoint);
  tipPointGeo.dispose();

  const buttCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rStick * 0.92, 0],
    [L.rStick * 0.78, 0.012 * S],
    [0, 0.015 * S]
  ], 8));
  const buttCap = makeMesh('charcoal_butt_cap', buttCapGeo, matTip);
  buttCap.rotation.z = Math.PI * 0.5;
  buttCap.position.set(L.xButt + 0.004 * S, L.stickY, L.mainStickZ);
  animGroup.add(buttCap);
  buttCapGeo.dispose();

  // 2. Kraft Paper Protective Sleeve + Back Overlap Seam + Printed Studio Label Decals
  const sleeveGeo = makeRoundedBox(L.sleeveLen, L.rSleeve * 2, L.rSleeve * 2, 0.008 * S, 2, 2.35);
  const sleeveMesh = markNamedPart(makeMesh('charcoal_paper_sleeve', sleeveGeo, matSleeve));
  sleeveMesh.position.set(L.sleeveCenterX, L.stickY, L.mainStickZ);
  animGroup.add(sleeveMesh);
  sleeveGeo.dispose();

  const seamGeo = makeRoundedBox(L.sleeveLen - 0.012 * S, 0.008 * S, 0.007 * S, 0.002 * S, 1, 2.4);
  const seamMesh = makeMesh('charcoal_sleeve_seam', seamGeo, matLeather);
  seamMesh.position.set(L.sleeveCenterX, L.stickY - 0.004 * S, L.mainStickZ - L.rSleeve - 0.001 * S);
  animGroup.add(seamMesh);
  seamGeo.dispose();

  const matLabelDecal = makeCanvasDecal('mat_charcoal_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = pal.labelInk;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);

    ctx2d.fillStyle = pal.labelInk;
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARTIST CHARCOAL', w * 0.5, h * 0.36, w - 76);

    ctx2d.fillStyle = pal.metal;
    ctx2d.fillRect(w * 0.24, h * 0.56, w * 0.52, 5);

    ctx2d.fillStyle = pal.labelInk;
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText(pal.gradeText, w * 0.5, h * 0.74, w - 96);
  }, { width: 512, height: 192, roughness: 0.62, metalness: 0.06, transparent: false });

  mountSurfaceDecal('charcoal_sleeve_label_front', sleeveMesh, matLabelDecal, [L.sleeveLen * 0.62, L.rSleeve * 1.18], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });
  mountSurfaceDecal('charcoal_sleeve_label_top', sleeveMesh, matLabelDecal, [L.sleeveLen * 0.62, L.rSleeve * 1.18], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 3. Brass/Steel Ferrules, Grip Bands, Studs & Ember Clasp Emblem
  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rFerrule * 0.94, 0],
    [L.rFerrule, 0.005 * S],
    [L.rFerrule, 0.028 * S],
    [L.rFerrule * 0.92, 0.034 * S],
    [0, 0.034 * S]
  ], 14));
  const frontFerrule = markNamedPart(makeMesh('charcoal_front_ferrule', ferruleGeo, matMetal));
  frontFerrule.rotation.z = -Math.PI * 0.5;
  frontFerrule.position.set(L.sleeveEndX - 0.012 * S, L.stickY, L.mainStickZ);
  animGroup.add(frontFerrule);

  const rearFerrule = markNamedPart(makeMesh('charcoal_rear_ferrule', ferruleGeo, matMetal));
  rearFerrule.rotation.z = Math.PI * 0.5;
  rearFerrule.position.set(L.sleeveStartX + 0.012 * S, L.stickY, L.mainStickZ);
  animGroup.add(rearFerrule);
  ferruleGeo.dispose();

  const gripBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rFerrule + 0.003 * S, 0],
    [L.rFerrule + 0.003 * S, 0.006 * S],
    [0, 0.006 * S]
  ], 14));
  for (const [idx, bx] of [
    [1, L.sleeveEndX - 0.003 * S],
    [2, L.sleeveStartX - 0.003 * S]
  ]) {
    const band = makeMesh(`charcoal_ferrule_ring_${idx}`, gripBandGeo, matMetal);
    band.rotation.z = -Math.PI * 0.5;
    band.position.set(bx, L.stickY, L.mainStickZ);
    animGroup.add(band);
  }
  gripBandGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const stud = makeMesh(`charcoal_ferrule_rivet_${i + 1}`, studGeo, matMetal);
    stud.position.set(
      L.sleeveEndX + 0.005 * S,
      L.stickY + Math.sin(a) * L.rFerrule,
      L.mainStickZ + Math.cos(a) * L.rFerrule
    );
    animGroup.add(stud);
  }
  studGeo.dispose();

  const claspPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.014 * S, 0.011 * S], [0.014 * S, 0.011 * S], [0.018 * S, 0], [0.014 * S, -0.011 * S], [-0.014 * S, -0.011 * S], [-0.018 * S, 0]],
    0.009 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  const claspPlate = makeMesh('charcoal_clasp_plate', claspPlateGeo, matMetal);
  claspPlate.position.set(L.sleeveEndX + 0.004 * S, L.stickY, L.mainStickZ + L.rFerrule + 0.001 * S);
  animGroup.add(claspPlate);
  claspPlateGeo.dispose();

  const emberGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0075 * S, 0)));
  const emberGem = markNamedPart(makeMesh('charcoal_ember_gem', emberGemGeo, matEmber, false));
  emberGem.position.set(L.sleeveEndX + 0.004 * S, L.stickY, L.mainStickZ + L.rFerrule + 0.009 * S);
  animGroup.add(emberGem);
  emberGemGeo.dispose();

  // 4. Optional Walnut Rest Tray & Brass Cradles OR Roll-Stop Collars
  if (hasRestTray) {
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.trayBorder, L.trayRecess, 0.008 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('charcoal_rest_tray', trayGeo, matWood));
    trayMesh.position.set(0, L.trayFootH + L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.trayFootH, 0.042 * S, 0.005 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`charcoal_tray_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
        foot.position.set(sx * (L.trayW * 0.5 - 0.036 * S), L.trayFootH * 0.5, sz * (L.trayD * 0.5 - 0.036 * S));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [
        [-0.032 * S, 0],
        [0.032 * S, 0],
        [0.028 * S, 0.030 * S],
        [0.017 * S, 0.030 * S],
        [0.011 * S, 0.019 * S],
        [-0.011 * S, 0.019 * S],
        [-0.017 * S, 0.030 * S],
        [-0.028 * S, 0.030 * S]
      ],
      0.018 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1 }
    ));
    for (const [cIdx, cx] of [
      [1, L.sleeveCenterX - L.sleeveLen * 0.34],
      [2, L.sleeveCenterX + L.sleeveLen * 0.34]
    ]) {
      const cradle = makeMesh(`charcoal_brass_cradle_${cIdx}`, cradleGeo, matMetal);
      cradle.position.set(cx, L.cavityFloorY - 0.003 * S, L.mainStickZ);
      animGroup.add(cradle);
    }
    cradleGeo.dispose();

    const backPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.018 * S, 0.008 * S, 0.003 * S, 1, 2.6));
    const backPlaque = makeMesh('charcoal_tray_back_plaque', backPlaqueGeo, matMetal);
    backPlaque.position.set(0, L.trayFootH + L.trayH * 0.52, -L.trayD * 0.5 - 0.002 * S);
    animGroup.add(backPlaque);
    backPlaqueGeo.dispose();

    const crumbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.010 * S, 0)));
    for (const [ci, cx, cz, cs] of [
      [1, L.xTip - 0.020 * S, L.mainStickZ - 0.014 * S, 1.0],
      [2, L.xTip + 0.005 * S, L.mainStickZ + 0.012 * S, 0.72],
      [3, L.xButt - 0.010 * S, L.mainStickZ + 0.008 * S, 0.85]
    ]) {
      const crumb = makeMesh(`charcoal_crumb_${ci}`, crumbGeo, matCharcoal);
      crumb.position.set(cx, L.cavityFloorY + 0.007 * S * cs, cz);
      crumb.scale.set(cs * 1.15, cs * 0.72, cs);
      crumb.rotation.set(0.4 * ci, 1.1 * ci, 0.2 * ci);
      animGroup.add(crumb);
    }
    crumbGeo.dispose();
  } else {
    const rollStopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rRollStop, 0],
      [L.rRollStop, 0.012 * S],
      [0, 0.012 * S]
    ], 8));
    for (const [rsIdx, rx] of [
      ['l', L.sleeveStartX + 0.020 * S],
      ['r', L.sleeveEndX - 0.020 * S]
    ]) {
      const stop = makeMesh(`charcoal_roll_stop_${rsIdx}`, rollStopGeo, matLeather);
      stop.rotation.z = -Math.PI * 0.5;
      stop.position.set(rx, L.stickY, L.mainStickZ);
      animGroup.add(stop);
    }
    rollStopGeo.dispose();
  }

  // 5. Companion Willow Charcoal Twigs (0, 1, or 2 sticks + leather wrap)
  if (companionSticks > 0) {
    const willowY = hasRestTray ? (L.cavityFloorY + L.rWillow) : L.rWillow;
    const willowLen = L.stickLen * 0.68;
    const willowSlots = [
      { idx: 1, z: 0.036 * S, xOff: -0.018 * S, yaw: (rand() - 0.5) * 0.04 },
      { idx: 2, z: 0.066 * S, xOff: 0.014 * S, yaw: (rand() - 0.5) * 0.05 }
    ];
    for (let i = 0; i < companionSticks; i++) {
      const slot = willowSlots[i];
      const halfW = willowLen * 0.5;
      const pts = [
        [slot.xOff - halfW, willowY, slot.z - 0.002 * S],
        [slot.xOff - halfW * 0.3, willowY + 0.0015 * S, slot.z + 0.001 * S],
        [slot.xOff + halfW * 0.35, willowY, slot.z - 0.001 * S],
        [slot.xOff + halfW, willowY, slot.z + 0.0015 * S]
      ];
      const twigGeo = makeTaperedTube(
        pts,
        [L.rWillow * 0.92, L.rWillow, L.rWillow * 0.95, L.rWillow * 0.62],
        10, 7, { profile: 'round', capEnds: true }
      );
      const twig = makeMesh(`charcoal_willow_twig_${slot.idx}`, twigGeo, matCharcoal);
      twig.rotation.y = slot.yaw;
      animGroup.add(twig);
      twigGeo.dispose();

      const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rWillow + 0.004 * S, 0],
        [L.rWillow + 0.004 * S, 0.018 * S],
        [0, 0.018 * S]
      ], 10));
      const band = makeMesh(`charcoal_willow_wrap_${slot.idx}`, bandGeo, matLeather);
      band.rotation.z = -Math.PI * 0.5;
      band.position.set(slot.xOff - 0.009 * S, willowY, slot.z);
      animGroup.add(band);
      bandGeo.dispose();
    }
  }

  addSocket('pickup_center', animGroup, [L.sleeveCenterX, L.stickY, L.mainStickZ], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', animGroup, [L.sleeveCenterX, L.stickY + L.rFerrule + 0.008 * S, L.mainStickZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_charcoal_stick',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}