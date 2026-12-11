// Asset: toy_kite_frame | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Standing artisan wooden toy kite frame on a workshop cradle plinth with twine lashings, brass ferrules, winder spool, optional sail panels, and skinned tail ribbons.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
  id: 'toy_kite_frame',
  name: 'Toy Kite Frame',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'craft_prop', 'decorative_toy', 'customizable_colorway'],
  sceneTags: ['toy', 'kite', 'frame', 'wood', 'craft', 'outdoor', 'park', 'wind'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front center display lip on the wooden plinth for small craft props',
    slot_1: 'Left workshop plinth tray slot for twine balls, scissors, or small tools',
    top_stack: 'Top brass finial of the kite frame for wind-trail or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cedar_craft',
      options: ['cedar_craft', 'bamboo_festival', 'painted_workshop']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    frameSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.66,
      max: 1.14,
      step: 0.04
    },
    hasSailPanel: {
      type: 'boolean',
      group: 'structure',
      default: false
    },
    hasTailRibbons: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cedar Craft Frame',
      values: { colorway: 'cedar_craft', accentColor: '', frameSpan: 0.86, hasSailPanel: false, hasTailRibbons: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Bamboo',
      values: { colorway: 'bamboo_festival', accentColor: '', frameSpan: 0.66, hasSailPanel: false, hasTailRibbons: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Rigged Workshop Kite',
      values: { colorway: 'painted_workshop', accentColor: '', frameSpan: 1.14, hasSailPanel: true, hasTailRibbons: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Lantern Festival Kite',
      values: { colorway: 'bamboo_festival', accentColor: '#FF9E2C', frameSpan: 0.90, hasSailPanel: true, hasTailRibbons: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Sail Frame (No Tail)',
      values: { colorway: 'painted_workshop', accentColor: '#00E5FF', frameSpan: 1.06, hasSailPanel: true, hasTailRibbons: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_kite_spool',
    'park_picnic_blanket',
    'colorful_pinwheel_toy',
    'artisan_woodworking_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, makeSkinnedTube,
    inferSpatialPropRoleProfile, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cedar_craft', 'bamboo_festival', 'painted_workshop'], 'cedar_craft');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const frameSpan = clamp(options.frameSpan, 0.66, 1.14, 0.86);
  const hasSailPanel = options.hasSailPanel !== undefined ? Boolean(options.hasSailPanel) : false;
  const hasTailRibbons = options.hasTailRibbons !== undefined ? Boolean(options.hasTailRibbons) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, frameSpan, hasSailPanel, hasTailRibbons, nightMode, scale: scaleVal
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
    cedar_craft:      { wood: '#A46F3F', woodDark: '#6A4324', twine: '#DFC99B', sail: '#FFF3DC', ribbon: '#C93B4B', brass: '#D4A24C', iron: '#3E4652', glow: '#FF9E2C' },
    bamboo_festival:  { wood: '#C5A059', woodDark: '#7C5D2D', twine: '#E8D9B5', sail: '#FFF7E8', ribbon: '#2F6FD6', brass: '#E0B24C', iron: '#454C56', glow: '#FF9E2C' },
    painted_workshop: { wood: '#96643C', woodDark: '#4D3B32', twine: '#D8C39A', sail: '#EAF4FA', ribbon: '#3B8C5A', brass: '#D8AA52', iron: '#363E48', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.cedar_craft;
  const glowHex = resolveHex(accentColor, pal.glow);
  const ribbonHex = resolveHex(accentColor, pal.ribbon);

  const S = scaleVal;
  const plinthW = Math.max(0.62 * S, frameSpan * 0.66 * S);
  const plinthD = 0.34 * S;
  const plinthH = 0.056 * S;
  const footH = 0.020 * S;
  const plinthTopY = footH + plinthH;
  const kiteW = frameSpan * S;
  const kiteH = 1.06 * S;
  const hubY = kiteH * 0.62;
  const dihedralZ = -0.055 * S;
  const wingSpan = Math.hypot(kiteW * 0.5, Math.abs(dihedralZ));
  const dihedralRad = Math.atan2(Math.abs(dihedralZ), kiteW * 0.5);
  const kiteOriginY = plinthTopY + 0.058 * S;
  const kiteOriginZ = -0.020 * S;
  const kiteTiltX = -0.10;
  const rSpar = 0.013 * S;
  const rSpool = 0.054 * S;
  const spoolX = -plinthW * 0.30;
  const spoolZ = 0.068 * S;

  const L = strictLayout({
    S, plinthW, plinthD, plinthH, footH, plinthTopY,
    kiteW, kiteH, hubY, dihedralZ, wingSpan, dihedralRad,
    kiteOriginY, kiteOriginZ, kiteTiltX, rSpar, rSpool, spoolX, spoolZ,
    hasSailPanel, hasTailRibbons
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_kite_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matTwine = makeMat('mat_kite_twine', 'cloth_accent', {
    color: pal.twine, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matSail = makeMat('mat_kite_sail', 'cloth_accent', {
    color: pal.sail, roughness: 0.60, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matRibbon = makeMat('mat_kite_ribbon', 'cloth_accent', {
    color: ribbonHex, roughness: 0.54, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_kite_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_kite_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
  });
  const matCharmGlow = makeMat('mat_kite_charm_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cedar_craft;
    const gHex = rHex(applied.accentColor, p.glow);
    const rHexCol = rHex(applied.accentColor, p.ribbon);
    if (matByName.mat_kite_wood) matByName.mat_kite_wood.color.set(p.wood);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.woodDark);
    if (matByName.mat_kite_twine) matByName.mat_kite_twine.color.set(p.twine);
    if (matByName.mat_kite_sail) matByName.mat_kite_sail.color.set(p.sail);
    if (matByName.mat_kite_ribbon) matByName.mat_kite_ribbon.color.set(rHexCol);
    if (matByName.mat_kite_brass) matByName.mat_kite_brass.color.set(p.brass);
    if (matByName.mat_kite_iron) matByName.mat_kite_iron.color.set(p.iron);
    if (matByName.mat_kite_charm_glow) {
      matByName.mat_kite_charm_glow.color.set(gHex);
      setDayEmissive(matByName.mat_kite_charm_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_kite_charm_glow, gHex, 1.35);
    }
  });

  // ---- 1. Workshop Display Plinth & Cradle Stand ----
  const standGroup = makeGroup('stand_assembly');
  animGroup.add(standGroup);

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.014 * S, 2, smoothVal, 0.96));
  const plinthMesh = markNamedPart(makeMesh('stand_base', plinthGeo, matWoodDark));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  standGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeLatheProfile(
    [[0, 0], [0.026 * S, 0], [0.030 * S, L.footH * 0.45], [0.024 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]],
    10
  );
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.plinthW * 0.42), 0, sz * (L.plinthD * 0.36));
      standGroup.add(foot);
    }
  }
  footGeo.dispose();

  const restGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.072 * S, 0.088 * S, 0.012 * S, 2, smoothVal));
  const bottomRest = markNamedPart(makeMesh('stand_bottom_rest', restGeo, matWood));
  bottomRest.position.set(0, L.plinthTopY + 0.028 * S, L.kiteOriginZ);
  standGroup.add(bottomRest);
  restGeo.dispose();

  const postH = 0.245 * S;
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, postH, 0.034 * S, 0.006 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const post = markNamedPart(makeMesh(`stand_cradle_${tag}`, postGeo, matWood));
    post.position.set(sx * 0.052 * S, L.plinthTopY + postH * 0.5 - 0.012 * S, L.kiteOriginZ - 0.024 * S);
    post.rotation.z = -sx * 0.04;
    standGroup.add(post);

    makeStrutBetween(
      `stand_back_brace_${tag}`,
      [sx * 0.052 * S, L.plinthTopY + 0.19 * S, L.kiteOriginZ - 0.028 * S],
      [sx * 0.098 * S, L.plinthTopY + 0.004 * S, -L.plinthD * 0.36],
      [0.010 * S, 0.012 * S],
      matWoodDark,
      { embed: 0.012 * S, radialSeg: 8, parent: standGroup }
    );
  }
  postGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.146 * S, 0.034 * S, 0.042 * S, 0.008 * S, 1, 2.6));
  const cradleClamp = markNamedPart(makeMesh('stand_cradle_clamp', clampGeo, matIron));
  cradleClamp.position.set(0, L.plinthTopY + 0.215 * S, L.kiteOriginZ - 0.016 * S);
  standGroup.add(cradleClamp);
  clampGeo.dispose();

  const pegGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const peg = makeMesh(`stand_clamp_rivet_${sx > 0 ? 'l' : 'r'}`, pegGeo, matBrass);
    peg.position.set(sx * 0.052 * S, L.plinthTopY + 0.215 * S, L.kiteOriginZ + 0.006 * S);
    standGroup.add(peg);
  }
  pegGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_kite_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3C2615';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF3DC';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('KITE CRAFT', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 64, roughness: 0.38, metalness: 0.18 });
  mountSurfaceDecal('stand_front_plaque', plinthMesh, matPlaqueDecal, [0.22 * S, 0.038 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: standGroup
  });

  // ---- 2. Sculpted Wooden Kite Frame Assembly ----
  const kiteFrameGroup = makeGroup('kite_frame_assembly');
  kiteFrameGroup.position.set(0, L.kiteOriginY, L.kiteOriginZ);
  kiteFrameGroup.rotation.set(L.kiteTiltX, 0, 0);
  animGroup.add(kiteFrameGroup);

  const pBot = [0, 0, 0];
  const pHub = [0, L.hubY, 0];
  const pTop = [0, L.kiteH, 0];
  const pLeft = [L.kiteW * 0.5, L.hubY, L.dihedralZ];
  const pRight = [-L.kiteW * 0.5, L.hubY, L.dihedralZ];

  const spineGeo = makeTaperedTube(
    [pBot, [0, L.hubY * 0.5, 0], pHub, [0, (L.hubY + L.kiteH) * 0.5, 0], pTop],
    [L.rSpar * 0.92, L.rSpar * 1.05, L.rSpar * 1.12, L.rSpar * 1.02, L.rSpar * 0.88],
    14, 8, { profile: 'round', capEnds: true }
  );
  const spineMesh = markNamedPart(makeMesh('kite_spine_spar', spineGeo, matWood));
  kiteFrameGroup.add(spineMesh);
  spineGeo.dispose();

  const crossPts = [
    pRight,
    [-L.kiteW * 0.25, L.hubY, L.dihedralZ * 0.35],
    [0, L.hubY, 0.004 * S],
    [L.kiteW * 0.25, L.hubY, L.dihedralZ * 0.35],
    pLeft
  ];
  const crossGeo = makeTaperedTube(
    crossPts,
    [L.rSpar * 0.85, L.rSpar * 1.02, L.rSpar * 1.08, L.rSpar * 1.02, L.rSpar * 0.85],
    16, 8, { profile: 'round', capEnds: true }
  );
  const crossMesh = markNamedPart(makeMesh('kite_cross_spar', crossGeo, matWood));
  kiteFrameGroup.add(crossMesh);
  crossGeo.dispose();

  const perimEdges = [
    ['kite_perimeter_tl', pTop, pLeft],
    ['kite_perimeter_tr', pTop, pRight],
    ['kite_perimeter_bl', pBot, pLeft],
    ['kite_perimeter_br', pBot, pRight]
  ];
  for (const [edgeName, a, b] of perimEdges) {
    markNamedPart(makeStrutBetween(edgeName, a, b, [L.rSpar * 0.68, L.rSpar * 0.68], matWood, {
      embed: 0.008 * S, radialSeg: 8, parent: kiteFrameGroup
    }));
  }

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `kite_brace_upper_${tag}`,
      [0, L.hubY + 0.16 * S, -0.004 * S],
      [sx * L.kiteW * 0.24, L.hubY, L.dihedralZ * 0.35 - 0.004 * S],
      [L.rSpar * 0.48, L.rSpar * 0.48],
      matWoodDark,
      { embed: 0.008 * S, radialSeg: 6, parent: kiteFrameGroup }
    );
    makeStrutBetween(
      `kite_brace_lower_${tag}`,
      [0, L.hubY - 0.20 * S, -0.004 * S],
      [sx * L.kiteW * 0.24, L.hubY, L.dihedralZ * 0.35 - 0.004 * S],
      [L.rSpar * 0.48, L.rSpar * 0.48],
      matWoodDark,
      { embed: 0.008 * S, radialSeg: 6, parent: kiteFrameGroup }
    );
  }

  // Center Hub Reinforcement Plate, Back Wedge & X-Twine Lashings
  const hubPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.056 * S], [0.052 * S, 0], [0, -0.056 * S], [-0.052 * S, 0]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const hubPlate = markNamedPart(makeMesh('kite_hub_plate', hubPlateGeo, matBrass));
  hubPlate.position.set(0, L.hubY, 0.012 * S);
  kiteFrameGroup.add(hubPlate);
  hubPlateGeo.dispose();

  const hubGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
  const hubGem = makeMesh('kite_hub_gem', hubGemGeo, matCharmGlow, false);
  hubGem.position.set(0, L.hubY, 0.026 * S);
  kiteFrameGroup.add(hubGem);
  hubGemGeo.dispose();

  const backWedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.072 * S, 0.024 * S, 0.008 * S, 1, 2.6));
  const backWedge = markNamedPart(makeMesh('kite_back_hub_cleat', backWedgeGeo, matWoodDark));
  backWedge.position.set(0, L.hubY, -0.014 * S);
  backWedge.rotation.z = Math.PI * 0.25;
  kiteFrameGroup.add(backWedge);
  backWedgeGeo.dispose();

  const lashRingGeo = new THREE.TorusGeometry(0.028 * S, 0.0075 * S, 8, 14);
  for (const [li, rotZ] of [[1, Math.PI * 0.25], [2, -Math.PI * 0.25]]) {
    const lash = makeMesh(`kite_hub_lashing_${li}`, lashRingGeo, matTwine);
    lash.position.set(0, L.hubY, 0.002 * S);
    lash.rotation.set(Math.PI * 0.5, rotZ, 0);
    kiteFrameGroup.add(lash);
  }
  lashRingGeo.dispose();

  // 4 Turned Brass Tip Caps & Corner Twine Bindings
  const rCap = L.rSpar * 1.42;
  const capGeo = makeLatheProfile(
    [[0, -0.022 * S], [rCap * 0.92, -0.022 * S], [rCap * 1.08, 0.006 * S], [rCap * 0.68, 0.032 * S], [0, 0.042 * S]],
    10
  );
  const cornerLashGeo = new THREE.TorusGeometry(L.rSpar * 1.25, 0.0055 * S, 6, 12);
  const cornerDefs = [
    { tag: 'top', pos: pTop, rot: [0, 0, 0] },
    { tag: 'bot', pos: pBot, rot: [Math.PI, 0, 0] },
    { tag: 'l',   pos: pLeft, rot: [0, L.dihedralRad, -Math.PI * 0.5] },
    { tag: 'r',   pos: pRight, rot: [0, -L.dihedralRad, Math.PI * 0.5] }
  ];
  for (const cd of cornerDefs) {
    const cap = markNamedPart(makeMesh(`kite_cap_${cd.tag}`, capGeo, matBrass));
    cap.position.set(cd.pos[0], cd.pos[1], cd.pos[2]);
    cap.rotation.set(cd.rot[0], cd.rot[1], cd.rot[2]);
    kiteFrameGroup.add(cap);

    const cLash = makeMesh(`kite_lashing_${cd.tag}`, cornerLashGeo, matTwine);
    cLash.position.set(cd.pos[0], cd.pos[1], cd.pos[2]);
    cLash.rotation.set(cd.rot[0] + Math.PI * 0.5, cd.rot[1], cd.rot[2]);
    kiteFrameGroup.add(cLash);
  }
  capGeo.dispose();
  cornerLashGeo.dispose();

  // Taut Perimeter Tension Twine Cord (offset slightly forward along +Z so zero Z-fighting with spars)
  const cordPts = [
    [pTop[0], pTop[1] - 0.028 * S, 0.011 * S],
    [pLeft[0] - 0.028 * S, pLeft[1], pLeft[2] + 0.011 * S],
    [pBot[0], pBot[1] + 0.028 * S, 0.011 * S],
    [pRight[0] + 0.028 * S, pRight[1], pRight[2] + 0.011 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, 0.0038 * S, 24, 6, { closed: true });
  const cordMesh = markNamedPart(makeMesh('kite_perimeter_twine', cordGeo, matTwine));
  kiteFrameGroup.add(cordMesh);
  cordGeo.dispose();

  // ---- 3. Optional Stretched Paper/Cloth Sail Panels (Structure Knob) ----
  if (hasSailPanel) {
    const inset = 0.018 * S;
    const uTop = L.kiteH - inset * 1.4;
    const uBot = inset * 1.4;
    const uSpan = L.wingSpan - inset * 1.2;

    const sailLeftPts = [[inset * 0.4, uTop], [uSpan, L.hubY], [inset * 0.4, uBot]];
    const sailRightPts = [[-inset * 0.4, uTop], [-inset * 0.4, uBot], [-uSpan, L.hubY]];

    const sailLGeo = makeBeveledExtrude(sailLeftPts, 0.007 * S, 0.0018 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 });
    const sailRGeo = makeBeveledExtrude(sailRightPts, 0.007 * S, 0.0018 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 });

    const sailLGroup = makeGroup('kite_sail_l_plane');
    sailLGroup.rotation.y = L.dihedralRad;
    kiteFrameGroup.add(sailLGroup);
    const sailL = markNamedPart(makeMesh('kite_sail_panel_l', sailLGeo, matSail));
    sailLGroup.add(sailL);

    const sailRGroup = makeGroup('kite_sail_r_plane');
    sailRGroup.rotation.y = -L.dihedralRad;
    kiteFrameGroup.add(sailRGroup);
    const sailR = markNamedPart(makeMesh('kite_sail_panel_r', sailRGeo, matSail));
    sailRGroup.add(sailR);

    sailLGeo.dispose();
    sailRGeo.dispose();

    const matSailStripeDecal = makeCanvasDecal('mat_kite_sail_emblem', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.fillStyle = ribbonHex;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = pal.brass;
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.14, 0, Math.PI * 2);
      ctx2d.fill();
    }, { size: 256, clipCircle: true, roughness: 0.52, metalness: 0.04 });

    mountSurfaceDecal('kite_sail_emblem_l', sailL, matSailStripeDecal, [0.14 * S, 0.14 * S], {
      face: '+z',
      shape: 'circle',
      offsetUV: [-0.02 * S, 0.04 * S],
      surfaceOffset: 0.0045 * S,
      parent: sailLGroup
    });
    mountSurfaceDecal('kite_sail_emblem_r', sailR, matSailStripeDecal, [0.14 * S, 0.14 * S], {
      face: '+z',
      shape: 'circle',
      offsetUV: [0.02 * S, 0.04 * S],
      surfaceOffset: 0.0045 * S,
      parent: sailRGroup
    });
  }

  // ---- 4. Front Bridle Lines, Brass Tow Ring & Mini Wind-Lantern Charm ----
  const pTow = [0, L.hubY - 0.035 * S, 0.165 * S];
  makeStrutBetween('kite_bridle_top', [0, L.hubY + 0.14 * S, 0.008 * S], pTow, 0.0032 * S, matTwine, { embed: 0.004 * S, radialSeg: 6, parent: kiteFrameGroup });
  makeStrutBetween('kite_bridle_bot', [0, L.hubY - 0.18 * S, 0.008 * S], pTow, 0.0032 * S, matTwine, { embed: 0.004 * S, radialSeg: 6, parent: kiteFrameGroup });
  makeStrutBetween('kite_bridle_l', [L.kiteW * 0.18, L.hubY, L.dihedralZ * 0.30 + 0.008 * S], pTow, 0.0030 * S, matTwine, { embed: 0.004 * S, radialSeg: 6, parent: kiteFrameGroup });
  makeStrutBetween('kite_bridle_r', [-L.kiteW * 0.18, L.hubY, L.dihedralZ * 0.30 + 0.008 * S], pTow, 0.0030 * S, matTwine, { embed: 0.004 * S, radialSeg: 6, parent: kiteFrameGroup });

  const rRing = 0.019 * S;
  const towRing = markNamedPart(makeMesh('kite_bridle_ring', new THREE.TorusGeometry(rRing, 0.0048 * S, 8, 14), matBrass));
  towRing.position.set(pTow[0], pTow[1], pTow[2]);
  towRing.rotation.y = Math.PI * 0.5;
  kiteFrameGroup.add(towRing);

  const charmY = pTow[1] - 0.056 * S;
  makeStrutBetween('kite_charm_link', [pTow[0], pTow[1] - rRing + 0.002 * S, pTow[2]], [pTow[0], charmY + 0.022 * S, pTow[2]], 0.0032 * S, matBrass, { embed: 0.004 * S, radialSeg: 6, parent: kiteFrameGroup });

  const charmCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const charmCore = markNamedPart(makeMesh('kite_charm_lantern', charmCoreGeo, matCharmGlow, false));
  charmCore.position.set(pTow[0], charmY, pTow[2]);
  kiteFrameGroup.add(charmCore);
  charmCoreGeo.dispose();

  const charmCapGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0.010 * S, 0.010 * S], [0, 0.012 * S]], 8);
  const charmTopCap = makeMesh('kite_charm_cap_top', charmCapGeo, matBrass);
  charmTopCap.position.set(pTow[0], charmY + 0.016 * S, pTow[2]);
  kiteFrameGroup.add(charmTopCap);
  const charmBotCap = makeMesh('kite_charm_cap_bot', charmCapGeo, matBrass);
  charmBotCap.position.set(pTow[0], charmY - 0.016 * S, pTow[2]);
  charmBotCap.rotation.x = Math.PI;
  kiteFrameGroup.add(charmBotCap);
  charmCapGeo.dispose();

  // ---- 5. Wooden Kite String Winder Spool (Hero Asymmetric Side Accent) ----
  const spoolGroup = makeGroup('kite_spool_assembly');
  spoolGroup.position.set(L.spoolX, L.plinthTopY, L.spoolZ);
  spoolGroup.rotation.y = 0.24;
  animGroup.add(spoolGroup);

  const chockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.022 * S, 0.088 * S, 0.006 * S, 1, 2.5));
  const spoolChock = makeMesh('spool_chock', chockGeo, matWood);
  spoolChock.position.set(0, 0.007 * S, 0);
  spoolGroup.add(spoolChock);
  chockGeo.dispose();

  const spoolAxisY = L.rSpool + 0.008 * S;
  const flangeGeo = makeLatheProfile(
    [[0, -0.008 * S], [L.rSpool, -0.008 * S], [L.rSpool, 0.008 * S], [0.016 * S, 0.011 * S], [0, 0.011 * S]],
    14
  );
  for (const sx of [-1, 1]) {
    const fl = markNamedPart(makeMesh(`spool_flange_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matWood));
    fl.position.set(sx * 0.048 * S, spoolAxisY, 0);
    fl.rotation.z = -sx * Math.PI * 0.5;
    spoolGroup.add(fl);
  }
  flangeGeo.dispose();

  const twineRollGeo = makeLatheProfile(
    [[0, -0.044 * S], [L.rSpool * 0.72, -0.044 * S], [L.rSpool * 0.78, 0], [L.rSpool * 0.72, 0.044 * S], [0, 0.044 * S]],
    14
  );
  const twineRoll = markNamedPart(makeMesh('spool_twine_roll', twineRollGeo, matTwine));
  twineRoll.position.set(0, spoolAxisY, 0);
  twineRoll.rotation.z = Math.PI * 0.5;
  spoolGroup.add(twineRoll);
  twineRollGeo.dispose();

  const handleGeo = makeLatheProfile(
    [[0, 0], [0.009 * S, 0], [0.012 * S, 0.026 * S], [0.008 * S, 0.034 * S], [0, 0.036 * S]],
    8
  );
  for (const sx of [-1, 1]) {
    const hnd = makeMesh(`spool_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matBrass);
    hnd.position.set(sx * 0.055 * S, spoolAxisY, 0);
    hnd.rotation.z = -sx * Math.PI * 0.5;
    spoolGroup.add(hnd);
  }
  handleGeo.dispose();

  const towWorldY = L.kiteOriginY + pTow[1] * Math.cos(L.kiteTiltX) - pTow[2] * Math.sin(L.kiteTiltX);
  const towWorldZ = L.kiteOriginZ + pTow[1] * Math.sin(L.kiteTiltX) + pTow[2] * Math.cos(L.kiteTiltX);
  makeStrutBetween(
    'spool_lead_line',
    [L.spoolX, L.plinthTopY + spoolAxisY + L.rSpool * 0.65, L.spoolZ],
    [0, towWorldY, towWorldZ],
    0.0028 * S,
    matTwine,
    { embed: 0.004 * S, radialSeg: 6, parent: animGroup }
  );

  // ---- 6. Optional Skinned Flowing Tail Cord & Knotted Ribbon Bows (Structure Knob) ----
  if (hasTailRibbons) {
    const tailPts = [
      [0, L.kiteOriginY, L.kiteOriginZ],
      [0.08 * S, L.plinthTopY + 0.036 * S, L.kiteOriginZ + 0.03 * S],
      [0.18 * S, L.plinthTopY + 0.018 * S, L.kiteOriginZ + 0.08 * S],
      [0.25 * S, L.plinthTopY + 0.016 * S, L.kiteOriginZ + 0.01 * S],
      [0.27 * S, L.plinthTopY + 0.014 * S, L.kiteOriginZ - 0.07 * S]
    ];
    const tailRig = makeSkinnedTube('flag_tail', tailPts, [0.0055 * S, 0.0048 * S, 0.0044 * S, 0.0040 * S, 0.0036 * S], matTwine, {
      boneCount: 4,
      bonePrefix: 'tail',
      parent: animGroup,
      pinRoot: true,
      tubularSeg: 18,
      radialSeg: 6
    });

    const bowPts = [
      [0, 0.006 * S], [0.036 * S, 0.022 * S], [0.040 * S, 0], [0.036 * S, -0.022 * S],
      [0, -0.006 * S], [-0.036 * S, -0.022 * S], [-0.040 * S, 0], [-0.036 * S, 0.022 * S]
    ];
    const bowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bowPts, 0.009 * S, 0.0022 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 }));
    const knotGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);

    for (const [bi, boneIdx] of [[1, 1], [2, 2], [3, 3]]) {
      const hostBone = tailRig.bones[boneIdx];
      if (!hostBone) continue;
      const bow = markNamedPart(makeMesh(`tail_ribbon_bow_${bi}`, bowGeo, matRibbon));
      bow.position.set(0, 0.006 * S, 0);
      bow.rotation.set(0.08 * (rand() - 0.5), 0.55 * bi, 0.08 * (rand() - 0.5));
      hostBone.add(bow);

      const knot = makeMesh(`tail_ribbon_knot_${bi}`, knotGeo, matTwine);
      knot.position.set(0, 0.008 * S, 0);
      hostBone.add(knot);
    }
    bowGeo.dispose();
    knotGeo.dispose();
  }

  // ---- 7. Sockets & Analytical Colliders ----
  addSocket('front_entry', standGroup, [0, L.plinthTopY, L.plinthD * 0.42], [0, 0, 0], {
    accepts: ['prop_small']
  });
  addSocket('slot_1', standGroup, [L.plinthW * 0.30, L.plinthTopY, 0.055 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('top_stack', kiteFrameGroup, [0, L.kiteH + 0.044 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });

  addAutoCollider(standGroup, {
    name: 'col_kite_stand',
    type: 'box',
    parentNode: standGroup,
    layer: 'prop'
  });
  addAutoCollider(kiteFrameGroup, {
    name: 'col_kite_frame',
    type: 'box',
    parentNode: kiteFrameGroup,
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