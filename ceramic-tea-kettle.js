// Asset: ceramic_tea_kettle | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Cozy artisan glazed ceramic tea kettle with hinged lid, articulated rattan-wrapped bail handle, and optional tea-light warmer.

export const meta = {
  id: 'ceramic_tea_kettle',
  name: 'Ceramic Tea Kettle',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway'],
  sceneTags: ['cozy', 'tea', 'kettle', 'ceramic', 'hearth', 'artisan', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow kettle cavity for tea infusers, herbs, or aroma VFX',
    top_stack: 'Crown of lid finial for stacking small decorative trinkets or status markers',
    spout_fx: 'Spout pouring tip for steam wisps or liquid pour VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'celadon_glaze',
      options: ['celadon_glaze', 'cobalt_porcelain', 'terracotta_hearth']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bellyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.26,
      min: 0.22,
      max: 0.32,
      step: 0.02
    },
    hasTeaWarmer: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      label: 'Celadon Hearth Kettle',
      values: { colorway: 'celadon_glaze', accentColor: '', bellyWidth: 0.26, hasTeaWarmer: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Terracotta Pot',
      values: { colorway: 'terracotta_hearth', accentColor: '', bellyWidth: 0.22, hasTeaWarmer: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Porcelain Kettle',
      values: { colorway: 'cobalt_porcelain', accentColor: '', bellyWidth: 0.32, hasTeaWarmer: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Candlelight Brew',
      values: { colorway: 'terracotta_hearth', accentColor: '#FF9E2C', bellyWidth: 0.28, hasTeaWarmer: true, openAmount: 0.3, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Minimalist Teapot',
      values: { colorway: 'cobalt_porcelain', accentColor: '#00E5FF', bellyWidth: 0.30, hasTeaWarmer: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'ceramic_tea_cup_set',
    'bamboo_serving_tray',
    'ceramic_tea_caddy',
    'cozy_table_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['celadon_glaze', 'cobalt_porcelain', 'terracotta_hearth'], 'celadon_glaze');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bellyWidth = clamp(options.bellyWidth, 0.22, 0.32, 0.26);
  const hasTeaWarmer = options.hasTeaWarmer !== undefined ? Boolean(options.hasTeaWarmer) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bellyWidth, hasTeaWarmer, openAmount, nightMode, scale: scaleVal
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
    celadon_glaze:     { ceramic: '#8FB5A3', clay: '#C8B29A', wood: '#8B5A32', rattan: '#C99E67', brass: '#D4A24C', tea: '#6B3410', flame: '#FF9E2C', motif: '#2E5B47' },
    cobalt_porcelain:  { ceramic: '#EEF3F7', clay: '#2C4E8A', wood: '#5E3A24', rattan: '#B58952', brass: '#E2B659', tea: '#5C2C0E', flame: '#FFAE42', motif: '#244A8F' },
    terracotta_hearth: { ceramic: '#B85D43', clay: '#6E4736', wood: '#7A4E2D', rattan: '#D4A96A', brass: '#C99642', tea: '#4E230A', flame: '#FF8C24', motif: '#FFF1DC' }
  };
  const pal = PALETTES[colorway] || PALETTES.celadon_glaze;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const rBelly = bellyWidth * 0.5 * S;
  const rFoot = rBelly * 0.66;
  const rNeck = Math.min(rBelly * 0.48, 0.064 * S);
  const bodyH = 0.195 * S;
  const warmerH = hasTeaWarmer ? 0.088 * S : 0;
  const kettleBaseY = hasTeaWarmer ? warmerH - 0.006 * S : 0;
  const rWarmer = Math.max(rFoot * 1.18, 0.098 * S);
  const lidHingeY = kettleBaseY + bodyH;
  const lidHingeZ = -rNeck * 0.96;
  const lugY = kettleBaseY + bodyH * 0.78;
  const lugX = rBelly * 0.84;
  const handleArchH = 0.165 * S;
  const handlePeakY = lidHingeY + handleArchH;
  const spoutTipY = kettleBaseY + bodyH * 0.95;
  const spoutTipZ = rBelly + 0.128 * S;
  const rBail = 0.0075 * S;
  const rFlame = 0.014 * S;

  const L = strictLayout({
    S, rBelly, rFoot, rNeck, bodyH, warmerH, kettleBaseY, rWarmer,
    lidHingeY, lidHingeZ, lugY, lugX, handleArchH, handlePeakY,
    spoutTipY, spoutTipZ, rBail, rFlame
  });

  const matCeramic = makeMat('mat_kettle_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.34, metalness: 0.04,
    clearcoat: 0.45, clearcoatRoughness: 0.16,
    weathering: roleProfile.weatheringPreset
  });
  const matClay = makeMat('mat_kettle_clay', 'stone_mineral', {
    color: pal.clay, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'stone'
  });
  const matWood = makeMat('mat_kettle_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matRattan = makeMat('mat_kettle_rattan', 'cloth_accent', {
    color: pal.rattan, roughness: 0.80, metalness: 0.01,
    microTexture: true, microKind: 'woven_basket'
  });
  const matBrass = makeMat('mat_kettle_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTea = makeMat('mat_kettle_tea', 'secondary_trim', {
    color: pal.tea, roughness: 0.10, metalness: 0.08
  });
  const matBore = makeMat('mat_kettle_bore', 'secondary_trim', {
    color: '#231C18', roughness: 0.88, metalness: 0.02
  });
  const matWax = makeMat('mat_warmer_wax', 'secondary_trim', {
    color: '#FFF4E0', roughness: 0.52, metalness: 0.02
  });
  const matFlame = makeMat('mat_warmer_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.04,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.60 : 0.24,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.24,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.60,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.celadon_glaze;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_kettle_ceramic) matByName.mat_kettle_ceramic.color.set(p.ceramic);
    if (matByName.mat_kettle_clay) matByName.mat_kettle_clay.color.set(p.clay);
    if (matByName.mat_kettle_wood) matByName.mat_kettle_wood.color.set(p.wood);
    if (matByName.mat_kettle_rattan) matByName.mat_kettle_rattan.color.set(p.rattan);
    if (matByName.mat_kettle_brass) matByName.mat_kettle_brass.color.set(p.brass);
    if (matByName.mat_kettle_tea) matByName.mat_kettle_tea.color.set(p.tea);
    if (matByName.mat_warmer_flame) {
      matByName.mat_warmer_flame.color.set(fHex);
      setDayEmissive(matByName.mat_warmer_flame, fHex, 0.24);
      setNightEmissive(matByName.mat_warmer_flame, fHex, 1.60);
    }
  });

  // ---- Optional Tea-Light Warmer Stand ----
  if (hasTeaWarmer) {
    const basePlinthGeo = makeLatheProfile([
      [0, 0],
      [L.rWarmer * 1.06, 0],
      [L.rWarmer * 1.08, 0.008 * S],
      [L.rWarmer * 1.02, 0.018 * S],
      [L.rWarmer * 0.92, 0.020 * S],
      [0, 0.020 * S]
    ], 24);
    const basePlinth = markNamedPart(makeMesh('warmer_base_plinth', basePlinthGeo, matWood));
    animGroup.add(basePlinth);
    basePlinthGeo.dispose();

    const pillarH = L.warmerH - 0.016 * S;
    const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, pillarH, 0.026 * S, 0.006 * S, 2, 2.4, 0.92));
    for (let i = 0; i < 4; i++) {
      const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
      const pR = L.rWarmer * 0.80;
      const pillar = makeMesh(`warmer_pillar_${i + 1}`, pillarGeo, matClay);
      pillar.position.set(Math.cos(ang) * pR, 0.014 * S + pillarH * 0.5, Math.sin(ang) * pR);
      pillar.rotation.y = -ang;
      animGroup.add(pillar);
    }
    pillarGeo.dispose();

    const trivetRingGeo = new THREE.TorusGeometry(L.rWarmer * 0.82, 0.0085 * S, 10, 24);
    const trivetRing = markNamedPart(makeMesh('warmer_trivet_ring', trivetRingGeo, matBrass));
    trivetRing.rotation.x = Math.PI * 0.5;
    trivetRing.position.set(0, L.warmerH - 0.006 * S, 0);
    animGroup.add(trivetRing);
    trivetRingGeo.dispose();

    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.012 * S, 0.036 * S, 0.004 * S, 1, 2.5));
    for (let i = 0; i < 4; i++) {
      const ang = i * Math.PI * 0.5;
      const pad = makeMesh(`warmer_trivet_pad_${i + 1}`, padGeo, matBrass);
      pad.position.set(Math.cos(ang) * (L.rWarmer * 0.72), L.warmerH - 0.004 * S, Math.sin(ang) * (L.rWarmer * 0.72));
      pad.rotation.y = -ang + Math.PI * 0.5;
      animGroup.add(pad);
    }
    padGeo.dispose();

    const cupGeo = makeLatheProfile([
      [0, 0.016 * S],
      [0.028 * S, 0.016 * S],
      [0.030 * S, 0.036 * S],
      [0.026 * S, 0.036 * S],
      [0.025 * S, 0.021 * S],
      [0, 0.021 * S]
    ], 18);
    const cupMesh = markNamedPart(makeMesh('warmer_candle_cup', cupGeo, matBrass));
    animGroup.add(cupMesh);
    cupGeo.dispose();

    const waxGeo = makeLatheProfile([
      [0, 0.020 * S],
      [0.0245 * S, 0.020 * S],
      [0.0245 * S, 0.033 * S],
      [0, 0.033 * S]
    ], 16);
    const waxMesh = makeMesh('warmer_candle_wax', waxGeo, matWax);
    animGroup.add(waxMesh);
    waxGeo.dispose();

    const flameGeo = makeLatheProfile([
      [0, 0.032 * S],
      [L.rFlame * 0.78, 0.042 * S],
      [L.rFlame * 0.92, 0.052 * S],
      [L.rFlame * 0.42, 0.066 * S],
      [0, 0.075 * S]
    ], 12);
    const flameMesh = markNamedPart(makeMesh('warmer_candle_flame', flameGeo, matFlame, false));
    animGroup.add(flameMesh);
    flameGeo.dispose();
  }

  // ---- Primary Hollow Glazed Ceramic Kettle Body ----
  const bodyGeo = makeLatheProfile([
    [0, 0.012 * S],
    [L.rFoot * 0.96, 0.012 * S],
    [L.rBelly * 0.86, L.bodyH * 0.16],
    [L.rBelly, L.bodyH * 0.42],
    [L.rBelly * 0.97, L.bodyH * 0.64],
    [L.rBelly * 0.78, L.bodyH * 0.82],
    [L.rNeck * 1.06, L.bodyH * 0.91],
    [L.rNeck * 1.09, L.bodyH * 0.98],
    [L.rNeck * 1.02, L.bodyH],
    [L.rNeck * 0.88, L.bodyH],
    [L.rNeck * 0.86, L.bodyH * 0.87],
    [L.rBelly * 0.78, L.bodyH * 0.68],
    [L.rBelly * 0.72, L.bodyH * 0.34],
    [0, L.bodyH * 0.24]
  ], 28);
  const kettleBody = markNamedPart(makeMesh('kettle_body', bodyGeo, matCeramic));
  kettleBody.position.set(0, L.kettleBaseY, 0);
  animGroup.add(kettleBody);
  bodyGeo.dispose();

  const footRingGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 1.02, 0],
    [L.rFoot * 1.06, 0.010 * S],
    [L.rFoot * 0.98, 0.022 * S],
    [0, 0.022 * S]
  ], 24);
  const footRing = markNamedPart(makeMesh('kettle_foot_ring', footRingGeo, matClay));
  footRing.position.set(0, L.kettleBaseY, 0);
  animGroup.add(footRing);
  footRingGeo.dispose();

  const shoulderBandGeo = new THREE.TorusGeometry(L.rBelly * 0.895, 0.0055 * S, 8, 28);
  const shoulderBand = makeMesh('kettle_shoulder_band', shoulderBandGeo, matClay);
  shoulderBand.rotation.x = Math.PI * 0.5;
  shoulderBand.position.set(0, L.kettleBaseY + L.bodyH * 0.72, 0);
  animGroup.add(shoulderBand);
  shoulderBandGeo.dispose();

  // ---- Interior Tea Liquid & Brass Infuser Rim ----
  const teaSurfGeo = makeLatheProfile([
    [0, 0],
    [L.rBelly * 0.72, 0],
    [L.rBelly * 0.72, 0.008 * S],
    [0, 0.008 * S]
  ], 20);
  const teaSurf = makeMesh('kettle_tea_surface', teaSurfGeo, matTea, false);
  teaSurf.position.set(0, L.kettleBaseY + L.bodyH * 0.58, 0);
  animGroup.add(teaSurf);
  teaSurfGeo.dispose();

  const infuserRimGeo = new THREE.TorusGeometry(L.rNeck * 0.87, 0.0042 * S, 8, 24);
  const infuserRim = makeMesh('kettle_infuser_rim', infuserRimGeo, matBrass, false);
  infuserRim.rotation.x = Math.PI * 0.5;
  infuserRim.position.set(0, L.kettleBaseY + L.bodyH * 0.93, 0);
  animGroup.add(infuserRim);
  infuserRimGeo.dispose();

  // ---- Sculpted Gooseneck Spout (+Z) ----
  const spoutCollarGeo = makeLatheProfile([
    [0, -0.014 * S],
    [0.032 * S, -0.014 * S],
    [0.034 * S, 0.004 * S],
    [0.025 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 18);
  const spoutCollar = makeMesh('kettle_spout_collar', spoutCollarGeo, matClay);
  spoutCollar.rotation.x = Math.PI * 0.5 - 0.24;
  spoutCollar.position.set(0, L.kettleBaseY + L.bodyH * 0.42, L.rBelly * 0.92);
  animGroup.add(spoutCollar);
  spoutCollarGeo.dispose();

  const spoutPts = [
    [0, L.kettleBaseY + L.bodyH * 0.36, L.rBelly * 0.70],
    [0, L.kettleBaseY + L.bodyH * 0.42, L.rBelly * 1.08],
    [0, L.kettleBaseY + L.bodyH * 0.64, L.rBelly + 0.072 * S],
    [0, L.kettleBaseY + L.bodyH * 0.88, L.rBelly + 0.098 * S],
    [0, L.spoutTipY, L.spoutTipZ]
  ];
  const spoutRadii = [0.027 * S, 0.023 * S, 0.017 * S, 0.0135 * S, 0.0125 * S];
  const spoutGeo = makeTaperedTube(spoutPts, spoutRadii, 18, 14, { normalHint: [0, 1, 0], capEnds: true });
  const spoutMesh = markNamedPart(makeMesh('kettle_spout_tube', spoutGeo, matCeramic));
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const spoutLipGeo = makeLatheProfile([
    [0, -0.008 * S],
    [0.013 * S, -0.008 * S],
    [0.0165 * S, 0.006 * S],
    [0.0125 * S, 0.009 * S],
    [0, 0.005 * S]
  ], 16);
  const spoutLip = makeMesh('kettle_spout_lip', spoutLipGeo, matBrass);
  spoutLip.position.set(0, L.spoutTipY, L.spoutTipZ);
  spoutLip.rotation.x = Math.PI * 0.38;
  animGroup.add(spoutLip);
  spoutLipGeo.dispose();

  const spoutBoreGeo = makeLatheProfile([
    [0, 0],
    [0.0085 * S, 0],
    [0.0085 * S, 0.004 * S],
    [0, 0.004 * S]
  ], 12);
  const spoutBore = makeMesh('kettle_spout_bore', spoutBoreGeo, matBore, false);
  spoutBore.position.set(0, L.spoutTipY + 0.0015 * S, L.spoutTipZ + 0.0045 * S);
  spoutBore.rotation.x = Math.PI * 0.38;
  animGroup.add(spoutBore);
  spoutBoreGeo.dispose();

  // ---- Shoulder Lugs, Rear Hinge Knuckle & Asymmetric Kiln Charm ----
  const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.016 * S, -0.016 * S], [0.016 * S, -0.016 * S], [0.013 * S, 0.018 * S], [0, 0.025 * S], [-0.013 * S, 0.018 * S]],
    0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const pinGeo = makeLatheProfile([
    [0, -0.016 * S],
    [0.007 * S, -0.016 * S],
    [0.0095 * S, 0.012 * S],
    [0.007 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 12);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const lug = markNamedPart(makeMesh(`kettle_lug_${tag}`, lugGeo, matClay));
    lug.position.set(sx * L.lugX, L.lugY, 0);
    animGroup.add(lug);

    const pin = makeMesh(`kettle_lug_pin_${tag}`, pinGeo, matBrass);
    pin.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    pin.position.set(sx * (L.lugX + 0.006 * S), L.lugY + 0.006 * S, 0);
    animGroup.add(pin);
  }
  lugGeo.dispose();
  pinGeo.dispose();

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.5));
  const hingeKnuckle = markNamedPart(makeMesh('kettle_hinge_knuckle', hingeKnuckleGeo, matBrass));
  hingeKnuckle.position.set(0, L.lidHingeY - 0.002 * S, L.lidHingeZ - 0.004 * S);
  animGroup.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  // ---- Articulated Hinged Ceramic Lid (lid_pivot -> lid_open_offset) ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const lidCenterZ = -L.lidHingeZ;
  const lidDomeGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rNeck * 0.80, -0.012 * S],
    [L.rNeck * 0.82, 0.001 * S],
    [L.rNeck * 1.06, 0.002 * S],
    [L.rNeck * 1.04, 0.012 * S],
    [L.rNeck * 0.72, 0.026 * S],
    [L.rNeck * 0.32, 0.033 * S],
    [0, 0.035 * S]
  ], 24);
  const lidDome = markNamedPart(makeMesh('kettle_lid_dome', lidDomeGeo, matCeramic));
  lidDome.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidDome);
  lidDomeGeo.dispose();

  const lidRimGeo = new THREE.TorusGeometry(L.rNeck * 1.04, 0.0042 * S, 8, 24);
  const lidRim = makeMesh('kettle_lid_rim', lidRimGeo, matBrass);
  lidRim.rotation.x = Math.PI * 0.5;
  lidRim.position.set(0, 0.005 * S, lidCenterZ);
  lidOffset.add(lidRim);
  lidRimGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0.028 * S],
    [0.010 * S, 0.028 * S],
    [0.007 * S, 0.042 * S],
    [0.018 * S, 0.052 * S],
    [0.017 * S, 0.064 * S],
    [0.009 * S, 0.070 * S],
    [0, 0.072 * S]
  ], 18);
  const lidKnob = markNamedPart(makeMesh('kettle_lid_knob', knobGeo, matWood));
  lidKnob.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidKnob);
  knobGeo.dispose();

  const knobCapGeo = makeLatheProfile([
    [0, 0.067 * S],
    [0.008 * S, 0.067 * S],
    [0.006 * S, 0.074 * S],
    [0, 0.075 * S]
  ], 12);
  const knobCap = makeMesh('kettle_lid_knob_cap', knobCapGeo, matBrass);
  knobCap.position.set(0, 0, lidCenterZ);
  lidOffset.add(knobCap);
  knobCapGeo.dispose();

  const ventGeo = new THREE.TorusGeometry(0.0052 * S, 0.0018 * S, 6, 12);
  const ventMesh = makeMesh('kettle_lid_vent', ventGeo, matBrass, false);
  ventMesh.rotation.x = Math.PI * 0.5;
  ventMesh.position.set(0, 0.025 * S, lidCenterZ + L.rNeck * 0.52);
  lidOffset.add(ventMesh);
  ventGeo.dispose();

  // ---- Articulated Overhead Bail Handle (handle_pivot) ----
  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.lugY + 0.006 * S, 0], {
    role: 'handle_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 85] },
    defaultOpenRatio: 0.0
  }));

  const archRelPeakY = L.handlePeakY - (L.lugY + 0.006 * S);
  const bailHalfW = L.lugX + 0.011 * S;
  const bailPts = [];
  const bailSegs = 16;
  for (let i = 0; i <= bailSegs; i++) {
    const t = i / bailSegs;
    const ang = Math.PI * (1 - t);
    const px = Math.cos(ang) * bailHalfW;
    const py = Math.sin(ang) * archRelPeakY;
    bailPts.push([px, py, 0]);
  }
  const bailGeo = makeTaperedTube(bailPts, L.rBail, 22, 10, { normalHint: [0, 0, 1], capEnds: true });
  const bailMesh = markNamedPart(makeMesh('kettle_bail_arch', bailGeo, matBrass));
  handlePivot.add(bailMesh);
  bailGeo.dispose();

  const wrapPts = [];
  for (let i = 0; i <= 10; i++) {
    const t = 0.28 + (i / 10) * 0.44;
    const ang = Math.PI * (1 - t);
    wrapPts.push([Math.cos(ang) * bailHalfW, Math.sin(ang) * archRelPeakY, 0]);
  }
  const wrapGeo = makeTaperedTube(wrapPts, L.rBail * 1.92, 16, 12, { normalHint: [0, 0, 1], capEnds: true });
  const wrapMesh = markNamedPart(makeMesh('kettle_rattan_wrap', wrapGeo, matRattan));
  handlePivot.add(wrapMesh);
  wrapGeo.dispose();

  const ferruleGeo = makeLatheProfile([
    [0, -0.009 * S],
    [L.rBail * 2.10, -0.009 * S],
    [L.rBail * 2.15, 0.009 * S],
    [0, 0.009 * S]
  ], 14);
  for (const [fIdx, ft] of [[1, 0.275], [2, 0.725]]) {
    const ang = Math.PI * (1 - ft);
    const fx = Math.cos(ang) * bailHalfW;
    const fy = Math.sin(ang) * archRelPeakY;
    const tx = Math.sin(ang) * bailHalfW;
    const ty = -Math.cos(ang) * archRelPeakY;
    const ferrule = makeMesh(`kettle_ferrule_${fIdx === 1 ? 'l' : 'r'}`, ferruleGeo, matBrass);
    ferrule.position.set(fx, fy, 0);
    ferrule.rotation.z = Math.atan2(ty, tx) - Math.PI * 0.5;
    handlePivot.add(ferrule);
  }
  ferruleGeo.dispose();

  // Asymmetric hanging tea-tag charm on right lug (-X)
  const cordGeo = makeTaperedTube([
    [-bailHalfW, 0, 0],
    [-bailHalfW - 0.010 * S, -0.022 * S, 0.006 * S],
    [-bailHalfW - 0.012 * S, -0.048 * S, 0.010 * S]
  ], 0.0028 * S, 8, 6, { normalHint: [0, 0, 1], capEnds: true });
  const cordMesh = makeMesh('kettle_charm_cord', cordGeo, matRattan, false);
  handlePivot.add(cordMesh);
  cordGeo.dispose();

  const tagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.011 * S, 0.014 * S], [0.011 * S, 0.014 * S], [0.014 * S, -0.014 * S], [0, -0.022 * S], [-0.014 * S, -0.014 * S]],
    0.006 * S, 0.0018 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  const tagMesh = markNamedPart(makeMesh('kettle_charm_tag', tagGeo, matWood));
  tagMesh.position.set(-bailHalfW - 0.012 * S, -0.056 * S, 0.010 * S);
  tagMesh.rotation.set(0.06, 0.18, -0.08);
  handlePivot.add(tagMesh);
  tagGeo.dispose();

  // ---- Hand-Painted Botanical Medallions & Back Kiln Stamp Decals ----
  const matBotanicalDecal = makeCanvasDecal('mat_kettle_botanical_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.motif;
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.motif;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ctx2d.save();
      ctx2d.translate(w * 0.5 + Math.cos(a) * w * 0.16, h * 0.5 + Math.sin(a) * h * 0.16);
      ctx2d.rotate(a);
      ctx2d.beginPath();
      ctx2d.ellipse(0, 0, w * 0.10, h * 0.048, 0, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.restore();
    }
    ctx2d.fillStyle = pal.brass;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.065, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.08 });

  const decalSize = L.rBelly * 0.82;
  mountSurfaceDecal('kettle_motif_l', kettleBody, matBotanicalDecal, [decalSize, decalSize], {
    face: '+x',
    shape: 'circle',
    offsetUV: [0, -0.010 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });
  mountSurfaceDecal('kettle_motif_r', kettleBody, matBotanicalDecal, [decalSize, decalSize], {
    face: '-x',
    shape: 'circle',
    offsetUV: [0, -0.010 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matKilnStamp = makeCanvasDecal('mat_kettle_kiln_stamp', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.motif;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.motif;
    ctx2d.font = 'bold 44px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TEA', w * 0.5, h * 0.5, w * 0.64);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.42, metalness: 0.05 });

  mountSurfaceDecal('kettle_kiln_stamp', kettleBody, matKilnStamp, [L.rBelly * 0.42, L.rBelly * 0.42], {
    face: '-z',
    shape: 'circle',
    offsetUV: [0, -0.012 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // ---- Standard Hardware Sockets & Analytical Collider ----
  addSocket('interior_socket', animGroup, [0, L.kettleBaseY + L.bodyH * 0.66, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.075 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('spout_fx', animGroup, [0, L.spoutTipY + 0.006 * S, L.spoutTipZ + 0.010 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_kettle_body',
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