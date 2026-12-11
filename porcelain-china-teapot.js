// Asset: porcelain_china_teapot | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Traditional glazed Chinese porcelain teapot with S-curve spout, hinged lotus lid, silk tassel, and gongfu tea tray.

export const meta = {
  id: 'porcelain_china_teapot',
  name: 'Porcelain China Teapot',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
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
  affordances: ['collectible_pickup', 'consumable_drink', 'tabletop_prop', 'customizable_colorway'],
  sceneTags: ['teapot', 'china', 'porcelain', 'tea', 'ceramic', 'food', 'pickup', 'east_asian', 'vinyl_chibi'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Primary pickup anchor at teapot center of mass',
    spout_fx: 'Spout pouring lip for steam or pouring tea VFX',
    cup_slot: 'Optional teacup resting point on the gongfu tea tray'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'qinghua_cobalt',
      options: ['qinghua_cobalt', 'celadon_jade', 'imperial_famille']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bellyPlumpness: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.82,
      max: 1.22,
      step: 0.05
    },
    hasTeaTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSilkTassel: {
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
      label: 'Ming Qinghua Tea Set',
      values: { colorway: 'qinghua_cobalt', accentColor: '', bellyPlumpness: 1.0, hasTeaTray: true, hasSilkTassel: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Celadon Pot',
      values: { colorway: 'celadon_jade', accentColor: '', bellyPlumpness: 0.85, hasTeaTray: false, hasSilkTassel: false, nightMode: false, scale: 0.82 }
    },
    grand_max: {
      label: 'Grand Imperial Gongfu Set',
      values: { colorway: 'imperial_famille', accentColor: '', bellyPlumpness: 1.20, hasTeaTray: true, hasSilkTassel: true, nightMode: false, scale: 1.22 }
    },
    night_or_state: {
      label: 'Lantern-Lit Evening Steep',
      values: { colorway: 'qinghua_cobalt', accentColor: '#FF9E2C', bellyPlumpness: 1.05, hasTeaTray: true, hasSilkTassel: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Celadon Scholar Pot',
      values: { colorway: 'celadon_jade', accentColor: '#2E8B57', bellyPlumpness: 0.90, hasTeaTray: false, hasSilkTassel: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'porcelain_gaiwan_teacup',
    'bamboo_tea_caddy_jar',
    'lacquered_dim_sum_steamer',
    'carved_rosewood_tea_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    mountPivotAtLocal, makeOffsetGroup,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeRecessedPanel,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    makeSkinnedTube, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['qinghua_cobalt', 'celadon_jade', 'imperial_famille'], 'qinghua_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bellyPlumpness = clamp(options.bellyPlumpness, 0.82, 1.22, 1.0);
  const hasTeaTray = options.hasTeaTray !== undefined ? Boolean(options.hasTeaTray) : true;
  const hasSilkTassel = options.hasSilkTassel !== undefined ? Boolean(options.hasSilkTassel) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, bellyPlumpness, hasTeaTray, hasSilkTassel, nightMode, scale: scaleVal
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity: colorway === 'imperial_famille' ? 'legendary' : colorway === 'celadon_jade' ? 'rare' : 'epic'
  });

  const PALETTES = {
    qinghua_cobalt: {
      porcelain: '#F5F2EA',
      glazeTrim: '#1F4E9E',
      brass: '#D4A24C',
      wood: '#5E3622',
      silk: '#C83745',
      tea: '#FFAE36',
      bore: '#2C231D'
    },
    celadon_jade: {
      porcelain: '#AED0BE',
      glazeTrim: '#3C6E5B',
      brass: '#BE9248',
      wood: '#8F643A',
      silk: '#D6A142',
      tea: '#52D999',
      bore: '#22312B'
    },
    imperial_famille: {
      porcelain: '#F3C74D',
      glazeTrim: '#B8293D',
      brass: '#E6B94D',
      wood: '#3E261E',
      silk: '#2567A8',
      tea: '#FF7D33',
      bore: '#331E18'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.qinghua_cobalt;
  const teaHex = resolveHex(accentColor, pal.tea);
  const trimHex = resolveHex(accentColor, pal.glazeTrim);

  const S = scaleVal;
  const trayFootH = hasTeaTray ? 0.014 * S : 0;
  const trayBodyH = hasTeaTray ? 0.028 * S : 0;
  const potBaseY = hasTeaTray ? trayFootH + trayBodyH - 0.004 * S : 0;
  const rBelly = 0.132 * bellyPlumpness * S;
  const rFoot = rBelly * 0.56;
  const rNeck = rBelly * 0.45;
  const rRim = rNeck * 1.15;
  const bodyH = 0.225 * S;
  const lidH = 0.052 * S;
  const knobH = 0.044 * S;
  const rCup = 0.044 * S;
  const cupH = 0.062 * S;
  const cupX = rBelly * 0.78;
  const cupZ = rBelly + rCup + 0.030 * S;
  const trayW = rBelly * 2.0 + 0.26 * S;
  const trayD = rBelly * 2.0 + 0.24 * S;
  const trayCenterX = 0.018 * S;
  const trayCenterZ = 0.042 * S;

  const L = strictLayout({
    S,
    trayFootH,
    trayBodyH,
    potBaseY,
    rBelly,
    rFoot,
    rNeck,
    rRim,
    bodyH,
    lidH,
    knobH,
    rCup,
    cupH,
    cupX,
    cupZ,
    trayW,
    trayD,
    trayCenterX,
    trayCenterZ
  });

  const matPorcelain = makeMat('mat_teapot_porcelain', 'primary_surface', {
    color: pal.porcelain,
    roughness: 0.16,
    metalness: 0.04,
    clearcoat: 0.72,
    clearcoatRoughness: 0.10,
    aoMode: 'warm'
  });
  const matGlazeTrim = makeMat('mat_teapot_glaze_trim', 'secondary_trim', {
    color: trimHex,
    roughness: 0.22,
    metalness: 0.06,
    clearcoat: 0.55,
    clearcoatRoughness: 0.14
  });
  const matBrass = makeMat('mat_teapot_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_teapot_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microKind: 'wood'
  });
  const matSilk = makeMat('mat_teapot_silk', 'cloth_accent', {
    color: pal.silk,
    roughness: 0.84,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matBore = makeMat('mat_teapot_bore', 'stone_mineral', {
    color: pal.bore,
    roughness: 0.88,
    metalness: 0.0
  });
  const matTea = makeMat('mat_teapot_tea_glow', 'emissive_core', {
    color: teaHex,
    roughness: 0.12,
    metalness: 0.08,
    emissive: teaHex,
    emissiveIntensity: nightMode ? 1.25 : 0.12,
    dayEmissive: teaHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: teaHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.qinghua_cobalt;
    const tHex = rHex(applied.accentColor, p.tea);
    const gTrimHex = rHex(applied.accentColor, p.glazeTrim);
    if (matByName.mat_teapot_porcelain) matByName.mat_teapot_porcelain.color.set(p.porcelain);
    if (matByName.mat_teapot_glaze_trim) matByName.mat_teapot_glaze_trim.color.set(gTrimHex);
    if (matByName.mat_teapot_brass) matByName.mat_teapot_brass.color.set(p.brass);
    if (matByName.mat_teapot_wood) matByName.mat_teapot_wood.color.set(p.wood);
    if (matByName.mat_teapot_silk) matByName.mat_teapot_silk.color.set(p.silk);
    if (matByName.mat_teapot_bore) matByName.mat_teapot_bore.color.set(p.bore);
    if (matByName.mat_teapot_tea_glow) {
      matByName.mat_teapot_tea_glow.color.set(tHex);
      setDayEmissive(matByName.mat_teapot_tea_glow, tHex, 0.12);
      setNightEmissive(matByName.mat_teapot_tea_glow, tHex, 1.25);
    }
  });

  const bodyGeo = makeLatheProfile([
    [0, L.potBaseY],
    [L.rFoot * 0.92, L.potBaseY],
    [L.rFoot * 1.02, L.potBaseY + 0.016 * S],
    [L.rBelly * 0.80, L.potBaseY + L.bodyH * 0.20],
    [L.rBelly * 0.99, L.potBaseY + L.bodyH * 0.44],
    [L.rBelly * 0.97, L.potBaseY + L.bodyH * 0.62],
    [L.rBelly * 0.78, L.potBaseY + L.bodyH * 0.80],
    [L.rNeck, L.potBaseY + L.bodyH * 0.90],
    [L.rRim, L.potBaseY + L.bodyH * 0.98],
    [L.rRim * 0.92, L.potBaseY + L.bodyH],
    [L.rNeck * 0.86, L.potBaseY + L.bodyH - 0.014 * S],
    [0, L.potBaseY + L.bodyH - 0.018 * S]
  ], 24);
  const bodyMesh = markNamedPart(makeMesh('teapot_body', bodyGeo, matPorcelain));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const footBrassGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rFoot * 0.94, L.potBaseY + 0.002 * S],
    [L.rFoot * 1.06, L.potBaseY + 0.004 * S],
    [L.rFoot * 1.08, L.potBaseY + 0.020 * S],
    [L.rFoot * 0.98, L.potBaseY + 0.022 * S]
  ], 20));
  animGroup.add(makeMesh('teapot_foot_brass', footBrassGeo, matBrass));
  footBrassGeo.dispose();

  const bellyBandGeo = makeLatheProfile([
    [L.rBelly * 0.985, L.potBaseY + L.bodyH * 0.34],
    [L.rBelly * 1.025, L.potBaseY + L.bodyH * 0.36],
    [L.rBelly * 1.025, L.potBaseY + L.bodyH * 0.41],
    [L.rBelly * 0.985, L.potBaseY + L.bodyH * 0.43]
  ], 24);
  animGroup.add(makeMesh('teapot_belly_band', bellyBandGeo, matGlazeTrim));
  bellyBandGeo.dispose();

  const shoulderBandGeo = makeLatheProfile([
    [L.rBelly * 0.75, L.potBaseY + L.bodyH * 0.77],
    [L.rBelly * 0.81, L.potBaseY + L.bodyH * 0.79],
    [L.rBelly * 0.73, L.potBaseY + L.bodyH * 0.84],
    [L.rBelly * 0.67, L.potBaseY + L.bodyH * 0.83]
  ], 24);
  animGroup.add(makeMesh('teapot_shoulder_band', shoulderBandGeo, matGlazeTrim));
  shoulderBandGeo.dispose();

  const rimBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rRim * 0.90, L.potBaseY + L.bodyH - 0.010 * S],
    [L.rRim * 1.05, L.potBaseY + L.bodyH - 0.006 * S],
    [L.rRim * 1.05, L.potBaseY + L.bodyH + 0.005 * S],
    [L.rRim * 0.90, L.potBaseY + L.bodyH + 0.005 * S]
  ], 20));
  animGroup.add(makeMesh('teapot_rim_bezel', rimBezelGeo, matBrass));
  rimBezelGeo.dispose();

  const petalGeo = makeRoundedBox(0.024 * S, 0.030 * S, 0.012 * S, 0.005 * S, 1, 2.3);
  for (let i = 0; i < 4; i++) {
    const ang = (i * 0.5 + 0.25) * Math.PI;
    const petal = makeMesh(`teapot_shoulder_petal_${i + 1}`, petalGeo, matGlazeTrim);
    const rPetal = L.rBelly * 0.82;
    petal.position.set(Math.cos(ang) * rPetal, L.potBaseY + L.bodyH * 0.74, Math.sin(ang) * rPetal);
    petal.rotation.set(0, -ang + Math.PI * 0.5, 0);
    animGroup.add(petal);
  }
  petalGeo.dispose();

  const spoutPts = [
    [L.rBelly * 0.68, L.potBaseY + L.bodyH * 0.34, 0],
    [L.rBelly * 1.08, L.potBaseY + L.bodyH * 0.38, 0],
    [L.rBelly * 1.36, L.potBaseY + L.bodyH * 0.60, 0],
    [L.rBelly * 1.54, L.potBaseY + L.bodyH * 0.88, 0],
    [L.rBelly * 1.72, L.potBaseY + L.bodyH * 0.97, 0]
  ];
  const spoutRadii = [0.032 * S, 0.028 * S, 0.022 * S, 0.017 * S, 0.015 * S];
  const spoutGeo = makeTaperedTube(spoutPts, spoutRadii, 16, 12, { profile: 'round' });
  animGroup.add(markNamedPart(makeMesh('teapot_spout', spoutGeo, matPorcelain)));
  spoutGeo.dispose();

  const spoutCollarGeo = makeTaperedTube([
    [L.rBelly * 0.86, L.potBaseY + L.bodyH * 0.35, 0],
    [L.rBelly * 1.04, L.potBaseY + L.bodyH * 0.38, 0]
  ], [0.038 * S, 0.033 * S], 6, 12, { profile: 'round' });
  animGroup.add(makeMesh('teapot_spout_collar', spoutCollarGeo, matGlazeTrim));
  spoutCollarGeo.dispose();

  const spoutTipGeo = bakeConvexEdgeHighlight(makeTaperedTube([
    [L.rBelly * 1.62, L.potBaseY + L.bodyH * 0.92, 0],
    [L.rBelly * 1.73, L.potBaseY + L.bodyH * 0.975, 0]
  ], [0.018 * S, 0.017 * S], 6, 12, { profile: 'round' }));
  animGroup.add(makeMesh('teapot_spout_tip', spoutTipGeo, matBrass));
  spoutTipGeo.dispose();

  const boreGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.010 * S, 10);
  const spoutBore = makeMesh('teapot_spout_bore', boreGeo, matBore, false);
  spoutBore.position.set(L.rBelly * 1.72, L.potBaseY + L.bodyH * 0.972, 0);
  spoutBore.rotation.z = -Math.PI * 0.36;
  animGroup.add(spoutBore);
  boreGeo.dispose();

  const handlePts = [
    [-L.rBelly * 0.62, L.potBaseY + L.bodyH * 0.78, 0],
    [-L.rBelly * 1.18, L.potBaseY + L.bodyH * 0.86, 0],
    [-L.rBelly * 1.52, L.potBaseY + L.bodyH * 0.68, 0],
    [-L.rBelly * 1.44, L.potBaseY + L.bodyH * 0.42, 0],
    [-L.rBelly * 1.12, L.potBaseY + L.bodyH * 0.26, 0],
    [-L.rBelly * 0.70, L.potBaseY + L.bodyH * 0.28, 0]
  ];
  const handleRadii = [0.018 * S, 0.017 * S, 0.016 * S, 0.015 * S, 0.015 * S, 0.017 * S];
  const handleGeo = makeTaperedTube(handlePts, handleRadii, 18, 10, { profile: 'd_trim', aspect: 1.25 });
  animGroup.add(markNamedPart(makeMesh('teapot_handle', handleGeo, matPorcelain)));
  handleGeo.dispose();

  const bolsterGeo = makeRoundedBox(0.030 * S, 0.036 * S, 0.036 * S, 0.008 * S, 1, 2.3);
  const bolsterTop = makeMesh('teapot_handle_bolster_top', bolsterGeo, matGlazeTrim);
  bolsterTop.position.set(-L.rBelly * 0.76, L.potBaseY + L.bodyH * 0.78, 0);
  animGroup.add(bolsterTop);

  const bolsterBot = makeMesh('teapot_handle_bolster_bot', bolsterGeo, matGlazeTrim);
  bolsterBot.position.set(-L.rBelly * 0.84, L.potBaseY + L.bodyH * 0.28, 0);
  animGroup.add(bolsterBot);
  bolsterGeo.dispose();

  const thumbRestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.022 * S, 0.026 * S, 0.007 * S, 1, 2.4));
  const thumbRest = makeMesh('teapot_thumb_rest', thumbRestGeo, matBrass);
  thumbRest.position.set(-L.rBelly * 1.26, L.potBaseY + L.bodyH * 0.87, 0);
  thumbRest.rotation.z = 0.25;
  animGroup.add(thumbRest);
  thumbRestGeo.dispose();

  const lidHingeY = L.potBaseY + L.bodyH + 0.004 * S;
  const lidHingeZ = -L.rRim * 0.92;
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, lidHingeY, lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 0] }
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_rest_offset', { rot: [0, 0, 0] });

  const lidDomeGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rNeck * 0.84, -0.012 * S],
    [L.rRim * 0.96, 0],
    [L.rRim * 0.98, L.lidH * 0.28],
    [L.rRim * 0.76, L.lidH * 0.68],
    [L.rRim * 0.38, L.lidH * 0.96],
    [0, L.lidH]
  ], 22);
  const lidDome = markNamedPart(makeMesh('teapot_lid_dome', lidDomeGeo, matPorcelain));
  lidDome.position.set(0, 0, L.rRim * 0.92);
  lidOffset.add(lidDome);
  lidDomeGeo.dispose();

  const lidRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rRim * 0.90, 0.002 * S],
    [L.rRim * 1.03, 0.005 * S],
    [L.rRim * 1.03, 0.016 * S],
    [L.rRim * 0.90, 0.018 * S]
  ], 20));
  const lidRim = makeMesh('teapot_lid_rim_brass', lidRimGeo, matBrass);
  lidRim.position.set(0, 0, L.rRim * 0.92);
  lidOffset.add(lidRim);
  lidRimGeo.dispose();

  const finialCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.lidH - 0.004 * S],
    [L.rRim * 0.34, L.lidH - 0.002 * S],
    [L.rRim * 0.28, L.lidH + 0.010 * S],
    [0, L.lidH + 0.010 * S]
  ], 16));
  const finialCollar = makeMesh('teapot_lid_finial_collar', finialCollarGeo, matBrass);
  finialCollar.position.set(0, 0, L.rRim * 0.92);
  lidOffset.add(finialCollar);
  finialCollarGeo.dispose();

  const finialBudGeo = makeLatheProfile([
    [0, L.lidH + 0.006 * S],
    [0.014 * S, L.lidH + 0.008 * S],
    [0.025 * S, L.lidH + L.knobH * 0.56],
    [0.016 * S, L.lidH + L.knobH * 0.88],
    [0, L.lidH + L.knobH]
  ], 16);
  const finialBud = markNamedPart(makeMesh('teapot_lid_finial_bud', finialBudGeo, matGlazeTrim));
  finialBud.position.set(0, 0, L.rRim * 0.92);
  lidOffset.add(finialBud);
  finialBudGeo.dispose();

  const finialGem = makeMesh('teapot_lid_finial_gem', new THREE.SphereGeometry(0.011 * S, 10, 8), matTea, false);
  finialGem.position.set(0, L.lidH + L.knobH + 0.003 * S, L.rRim * 0.92);
  lidOffset.add(finialGem);

  const matMedallion = makeCanvasDecal('mat_teapot_medallion', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: pal.porcelain,
      primaryColor: trimHex,
      accentColor: pal.brass,
      transparentBg: false
    });
    ctx2d.strokeStyle = trimHex;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { width: 256, height: 256, roughness: 0.20, metalness: 0.06, clipCircle: true });

  const decalSize = L.rBelly * 0.92;
  mountSurfaceDecal('teapot_front_medallion', bodyMesh, matMedallion, [decalSize, decalSize], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.004 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });
  mountSurfaceDecal('teapot_back_medallion', bodyMesh, matMedallion, [decalSize, decalSize], {
    face: '-z',
    shape: 'circle',
    offsetUV: [0, 0.004 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  if (hasSilkTassel) {
    const knotX = -L.rBelly * 1.50;
    const knotY = L.potBaseY + L.bodyH * 0.58;
    const cordPts = [
      [-L.rBelly * 1.24, L.potBaseY + L.bodyH * 0.85, 0],
      [-L.rBelly * 1.54, L.potBaseY + L.bodyH * 0.74, 0.012 * S],
      [knotX, knotY, 0.014 * S]
    ];
    const cordGeo = makeTaperedTube(cordPts, 0.0055 * S, 10, 6, { profile: 'round' });
    animGroup.add(makeMesh('teapot_silk_cord', cordGeo, matSilk));
    cordGeo.dispose();

    const beadMesh = markNamedPart(makeMesh('teapot_jade_bead', new THREE.SphereGeometry(0.014 * S, 10, 8), matTea, false));
    beadMesh.position.set(knotX, knotY - 0.008 * S, 0.014 * S);
    animGroup.add(beadMesh);

    const tasselLen = Math.min(0.095 * S, knotY - L.potBaseY - 0.032 * S);
    const tasselPts = [
      [knotX, knotY - 0.016 * S, 0.014 * S],
      [knotX - 0.004 * S, knotY - 0.016 * S - tasselLen * 0.45, 0.016 * S],
      [knotX - 0.008 * S, knotY - 0.016 * S - tasselLen, 0.018 * S]
    ];
    makeSkinnedTube('teapot_silk_tassel', tasselPts, [0.007 * S, 0.013 * S, 0.016 * S], matSilk, {
      boneCount: 3,
      bonePrefix: 'tassel',
      parent: animGroup,
      pinRoot: true,
      tubularSeg: 10,
      radialSeg: 8
    });
  }

  if (hasTeaTray) {
    const trayGeo = makeRecessedPanel(L.trayW, L.trayBodyH, L.trayD, 0.028 * S, L.trayBodyH * 0.36, 0.008 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('gongfu_tea_tray', trayGeo, matWood));
    trayMesh.position.set(L.trayCenterX, L.trayFootH + L.trayBodyH * 0.5, L.trayCenterZ);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const trayFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.trayFootH, 0.044 * S, 0.006 * S, 1, 2.6));
    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.trayBodyH + 0.004 * S, 0.034 * S, 0.005 * S, 1, 3.0));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tf = makeMesh(`tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, trayFootGeo, matWood);
        tf.position.set(L.trayCenterX + sx * (L.trayW * 0.5 - 0.034 * S), L.trayFootH * 0.5, L.trayCenterZ + sz * (L.trayD * 0.5 - 0.034 * S));
        animGroup.add(tf);

        const cl = makeMesh(`tray_corner_clasp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, claspGeo, matBrass);
        cl.position.set(L.trayCenterX + sx * (L.trayW * 0.5 - 0.012 * S), L.trayFootH + L.trayBodyH * 0.5, L.trayCenterZ + sz * (L.trayD * 0.5 - 0.012 * S));
        animGroup.add(cl);
      }
    }
    trayFootGeo.dispose();
    claspGeo.dispose();

    const coasterGeo = makeLatheProfile([
      [0, L.potBaseY - 0.006 * S],
      [L.rFoot * 1.32, L.potBaseY - 0.006 * S],
      [L.rFoot * 1.28, L.potBaseY + 0.002 * S],
      [0, L.potBaseY + 0.002 * S]
    ], 18);
    animGroup.add(makeMesh('teapot_coaster_plinth', coasterGeo, matWood));
    coasterGeo.dispose();

    const cupBaseY = L.trayFootH + L.trayBodyH - 0.004 * S;
    const cupGeo = makeLatheProfile([
      [0, cupBaseY],
      [L.rCup * 0.58, cupBaseY],
      [L.rCup * 0.96, cupBaseY + L.cupH * 0.48],
      [L.rCup * 1.04, cupBaseY + L.cupH],
      [L.rCup * 0.88, cupBaseY + L.cupH],
      [L.rCup * 0.76, cupBaseY + L.cupH * 0.40],
      [0, cupBaseY + 0.014 * S]
    ], 18);
    const cupMesh = markNamedPart(makeMesh('matching_teacup', cupGeo, matPorcelain));
    cupMesh.position.set(L.cupX, 0, L.cupZ);
    animGroup.add(cupMesh);
    cupGeo.dispose();

    const cupBandGeo = makeLatheProfile([
      [L.rCup * 0.94, cupBaseY + L.cupH * 0.62],
      [L.rCup * 1.03, cupBaseY + L.cupH * 0.66],
      [L.rCup * 1.05, cupBaseY + L.cupH * 0.78],
      [L.rCup * 0.96, cupBaseY + L.cupH * 0.82]
    ], 18);
    const cupBand = makeMesh('teacup_glaze_band', cupBandGeo, matGlazeTrim);
    cupBand.position.set(L.cupX, 0, L.cupZ);
    animGroup.add(cupBand);
    cupBandGeo.dispose();

    const teaDiskGeo = makeLatheProfile([
      [0, cupBaseY + L.cupH * 0.64],
      [L.rCup * 0.80, cupBaseY + L.cupH * 0.64],
      [L.rCup * 0.82, cupBaseY + L.cupH * 0.72],
      [0, cupBaseY + L.cupH * 0.72]
    ], 16);
    const teaDisk = makeMesh('teacup_steeping_tea', teaDiskGeo, matTea, false);
    teaDisk.position.set(L.cupX, 0, L.cupZ);
    animGroup.add(teaDisk);
    teaDiskGeo.dispose();

    addSocket('cup_slot', animGroup, [L.cupX, cupBaseY, L.cupZ], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  }

  addSocket('pickup_center', animGroup, [0, L.potBaseY + L.bodyH * 0.50, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('spout_fx', animGroup, [L.rBelly * 1.74, L.potBaseY + L.bodyH * 0.98, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });

  addAutoCollider(animGroup, {
    name: 'col_teapot_main',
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