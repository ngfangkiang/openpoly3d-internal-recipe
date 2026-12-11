// Asset: halloween_lantern | Pack: holiday | OpenPoly3D V1.0 Recipe
// Sculpted ribbed Jack-o'-Lantern with hinged crown lid, candle core, and optional wrought-iron cage
// Rig: hinge_mechanism (lid_pivot, core_pivot, optional handle_pivot) | Align: bottom-only

export const meta = {
  id: 'halloween_lantern',
  name: 'Halloween Jack-o-Lantern',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'light_source', 'customizable_colorway'],
  sceneTags: ['halloween', 'lantern', 'pumpkin', 'holiday', 'spooky', 'light', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside pumpkin cavity for candles, charms, or glowing pickups',
    top_stack: 'Top of the hinged pumpkin crown lid for stacking small props',
    vfx_emitter: 'Candle flame tip anchor for flickering smoke or ember VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'harvest_orange',
      options: ['harvest_orange', 'ghostly_white', 'wicked_midnight']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lanternWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.34,
      max: 0.56,
      step: 0.02
    },
    hasIronCage: {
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
      min: 0.7,
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Harvest Caged Lantern',
      values: { colorway: 'harvest_orange', accentColor: '', lanternWidth: 0.44, hasIronCage: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Porch Mini Pumpkin',
      values: { colorway: 'harvest_orange', accentColor: '', lanternWidth: 0.34, hasIronCage: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Gothic Lantern',
      values: { colorway: 'wicked_midnight', accentColor: '#00E5FF', lanternWidth: 0.56, hasIronCage: true, openAmount: 0.4, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Haunted Night Glow',
      values: { colorway: 'harvest_orange', accentColor: '#FF9E2C', lanternWidth: 0.46, hasIronCage: true, openAmount: 0.2, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Pale Ghost Pumpkin',
      values: { colorway: 'ghostly_white', accentColor: '#FF3B6B', lanternWidth: 0.48, hasIronCage: false, openAmount: 0.5, nightMode: true, scale: 1.1 }
    }
  },
  relatedAssets: [
    'spooky_wrought_iron_lamp_post',
    'witch_cauldron_prop',
    'autumn_candy_bucket',
    'haunted_graveyard_signpost'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
    makeBeveledExtrude, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['harvest_orange', 'ghostly_white', 'wicked_midnight'], 'harvest_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lanternWidth = clamp(options.lanternWidth, 0.34, 0.56, 0.44);
  const hasIronCage = options.hasIronCage !== undefined ? Boolean(options.hasIronCage) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, lanternWidth, hasIronCage, openAmount, nightMode, scale: scaleVal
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
    harvest_orange: {
      rind: '#E66A1F',
      inner: '#3A1E12',
      stem: '#5C462A',
      leaf: '#4E7A38',
      iron: '#2E343D',
      brass: '#D4A24C',
      wax: '#FFF4DE',
      flame: '#FF9E2C'
    },
    ghostly_white: {
      rind: '#E8E3D9',
      inner: '#2F2A38',
      stem: '#4E473D',
      leaf: '#6B7D63',
      iron: '#3A404A',
      brass: '#C4B38A',
      wax: '#F7F5F0',
      flame: '#FF3B6B'
    },
    wicked_midnight: {
      rind: '#3B2D4F',
      inner: '#1B1426',
      stem: '#3D352B',
      leaf: '#3A5E4B',
      iron: '#232830',
      brass: '#B8954A',
      wax: '#E9E2D4',
      flame: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.harvest_orange;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const rBody = lanternWidth * 0.5 * S;
  const bodyH = rBody * 1.46;
  const footH = (hasIronCage ? 0.036 : 0.018) * S;
  const basePlateH = 0.030 * S;
  const baseTopY = footH + basePlateH;
  const rBase = rBody * (hasIronCage ? 0.94 : 0.78);
  const bodyCenterY = baseTopY + bodyH * 0.46;
  const lidHingeY = baseTopY + bodyH * 0.78;
  const rLid = rBody * 0.68;
  const lidHingeZ = -rLid * 0.92;
  const lidH = bodyH * 0.24;
  const stemH = rBody * 0.52;
  const rCage = rBody * 1.07;
  const cageTopY = lidHingeY - 0.016 * S;
  const rCandle = rBody * 0.22;
  const candleH = bodyH * 0.36;
  const rFlame = rCandle * 0.46;
  const flameH = candleH * 0.52;

  const L = strictLayout({
    S, rBody, bodyH, footH, basePlateH, baseTopY, rBase,
    bodyCenterY, lidHingeY, rLid, lidHingeZ, lidH, stemH,
    rCage, cageTopY, rCandle, candleH, rFlame, flameH,
    hasIronCage: hasIronCage ? 1 : 0
  });

  const matRind = makeMat('mat_pumpkin_rind', 'primary_surface', {
    color: pal.rind,
    roughness: 0.46,
    metalness: 0.03,
    aoMode: 'warm',
    microTexture: true,
    microKind: 'hide_wrinkle',
    weathering: roleProfile.weatheringPreset
  });
  const matInner = makeMat('mat_pumpkin_inner', 'organic_skin', {
    color: pal.inner,
    roughness: 0.80,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matStem = makeMat('mat_stem_wood', 'wood_natural', {
    color: pal.stem,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'bark',
    weathering: 'subtle'
  });
  const matLeaf = makeMat('mat_autumn_leaf', 'cloth_accent', {
    color: pal.leaf,
    roughness: 0.72,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matIron = makeMat('mat_iron_cage', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.32,
    metalness: 0.56,
    hdrMetalness: 0.88,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_brass_trim', 'secondary_trim', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matWax = makeMat('mat_candle_wax', 'stone_mineral', {
    color: pal.wax,
    roughness: 0.60,
    metalness: 0.02
  });
  const matFlame = makeMat('mat_flame_core', 'emissive_core', {
    color: flameHex,
    roughness: 0.14,
    metalness: 0.05,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.85 : 0.35,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.harvest_orange;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_pumpkin_rind) matByName.mat_pumpkin_rind.color.set(p.rind);
    if (matByName.mat_pumpkin_inner) matByName.mat_pumpkin_inner.color.set(p.inner);
    if (matByName.mat_stem_wood) matByName.mat_stem_wood.color.set(p.stem);
    if (matByName.mat_autumn_leaf) matByName.mat_autumn_leaf.color.set(p.leaf);
    if (matByName.mat_iron_cage) matByName.mat_iron_cage.color.set(p.iron);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_candle_wax) matByName.mat_candle_wax.color.set(p.wax);
    if (matByName.mat_flame_core) {
      matByName.mat_flame_core.color.set(fHex);
      setDayEmissive(matByName.mat_flame_core, fHex, 0.35);
      setNightEmissive(matByName.mat_flame_core, fHex, 1.85);
    }
  });

  // 1. Base Plinth & Feet
  const plinthPairs = [
    [0, 0],
    [L.rBase * 0.92, 0],
    [L.rBase, L.basePlateH * 0.38],
    [L.rBase * 0.96, L.basePlateH * 0.85],
    [L.rBase * 0.84, L.basePlateH],
    [0, L.basePlateH]
  ];
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile(plinthPairs, lodSeg(24, 14)));
  const plinthMesh = markNamedPart(makeMesh('lantern_base_plinth', plinthGeo, hasIronCage ? matIron : matStem));
  plinthMesh.position.set(0, L.footH, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.footH + 0.008 * S, 0.056 * S, 0.014 * S, 2, 2.4));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const fDist = L.rBase * 0.78;
    const foot = makeMesh(`lantern_foot_${i + 1}`, footGeo, hasIronCage ? matIron : matStem);
    foot.position.set(Math.cos(ang) * fDist, (L.footH + 0.008 * S) * 0.5, Math.sin(ang) * fDist);
    foot.rotation.y = -ang;
    animGroup.add(foot);
  }
  footGeo.dispose();

  // Front Brass Plaque + Canvas Decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.036 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('lantern_front_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.footH + L.basePlateH * 0.52, L.rBase + 0.004 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_lantern_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2118';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFE2A8';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OCT 31', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 80, roughness: 0.34, metalness: 0.20 });
  mountSurfaceDecal('lantern_plaque_text', plaqueMesh, matPlaqueDecal, [0.096 * S, 0.026 * S], {
    face: '+z',
    surfaceOffset: 0.0042 * S,
    parent: animGroup
  });

  // 2. Sculpted Ribbed Pumpkin Body (8 Overlapping Plump Lobes + Hollow Cavity Rim)
  const lobeH = L.bodyH * 0.84;
  const rLobe = L.rBody * 0.52;
  const lobePairs = [
    [0, 0],
    [rLobe * 0.55, lobeH * 0.04],
    [rLobe * 0.94, lobeH * 0.24],
    [rLobe * 1.04, lobeH * 0.52],
    [rLobe * 0.92, lobeH * 0.80],
    [rLobe * 0.62, lobeH * 0.96],
    [0, lobeH]
  ];
  const lobeGeo = makeLatheProfile(lobePairs, lodSeg(16, 10), [1.0, 1.0, 0.90]);
  const lobeOrbit = L.rBody * 0.49;
  for (let i = 0; i < 8; i++) {
    const ang = (i * Math.PI * 2) / 8 + Math.PI / 8;
    const lobe = makeMesh(`pumpkin_lobe_${i + 1}`, lobeGeo, matRind);
    lobe.position.set(Math.sin(ang) * lobeOrbit, L.baseTopY - 0.008 * S, Math.cos(ang) * lobeOrbit);
    lobe.rotation.y = ang;
    lobe.rotation.z = (rand() - 0.5) * 0.03;
    animGroup.add(lobe);
  }
  lobeGeo.dispose();

  // Inner Cavity Floor & Recessed Rim Collar (Zero Z-Fighting)
  const rimCollarPairs = [
    [L.rLid * 0.72, 0],
    [L.rLid * 0.98, 0],
    [L.rLid * 1.02, 0.022 * S],
    [L.rLid * 0.78, 0.022 * S],
    [L.rLid * 0.72, 0]
  ];
  const rimCollarGeo = makeLatheProfile(rimCollarPairs, lodSeg(20, 12));
  const rimCollar = markNamedPart(makeMesh('pumpkin_cut_rim', rimCollarGeo, matInner));
  rimCollar.position.set(0, L.lidHingeY - 0.020 * S, 0);
  rimCollar.userData.aoOccluder = false;
  animGroup.add(rimCollar);
  rimCollarGeo.dispose();

  const innerFloorGeo = makeLatheProfile([
    [0, 0],
    [L.rLid * 0.78, 0],
    [L.rLid * 0.78, 0.018 * S],
    [0, 0.018 * S]
  ], lodSeg(16, 10));
  const innerFloor = makeMesh('pumpkin_cavity_floor', innerFloorGeo, matInner);
  innerFloor.position.set(0, L.baseTopY + 0.025 * S, 0);
  innerFloor.userData.aoOccluder = false;
  animGroup.add(innerFloor);
  innerFloorGeo.dispose();

  // 3. Carved Jack-o'-Lantern Face on +Z (Charred Beveled Rim + Glowing Inner Core)
  const faceZ = L.rBody * 0.955;
  const eyeY = L.baseTopY + L.bodyH * 0.50;
  const eyeX = L.rBody * 0.34;

  const eyeRimPts = [
    [-0.062 * S, -0.028 * S],
    [0.056 * S, -0.028 * S],
    [0.012 * S, 0.058 * S]
  ];
  const eyeGlowPts = [
    [-0.046 * S, -0.018 * S],
    [0.042 * S, -0.018 * S],
    [0.008 * S, 0.042 * S]
  ];
  const eyeRimGeo = makeBeveledExtrude(eyeRimPts, 0.036 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 });
  const eyeGlowGeo = makeBeveledExtrude(eyeGlowPts, 0.030 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 });

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const eRim = markNamedPart(makeMesh(`pumpkin_eye_rim_${tag}`, eyeRimGeo, matInner));
    eRim.position.set(sx * eyeX, eyeY, faceZ - 0.016 * S);
    eRim.rotation.set(-0.08, sx * 0.34, sx * -0.14);
    animGroup.add(eRim);

    const eGlow = makeMesh(`pumpkin_eye_glow_${tag}`, eyeGlowGeo, matFlame, false);
    eGlow.position.set(sx * eyeX, eyeY, faceZ - 0.008 * S);
    eGlow.rotation.set(-0.08, sx * 0.34, sx * -0.14);
    animGroup.add(eGlow);
  }
  eyeRimGeo.dispose();
  eyeGlowGeo.dispose();

  const noseRimGeo = makeBeveledExtrude(
    [[-0.034 * S, -0.024 * S], [0.034 * S, -0.024 * S], [0, 0.036 * S]],
    0.034 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  );
  const noseRim = makeMesh('pumpkin_nose_rim', noseRimGeo, matInner);
  noseRim.position.set(0, L.baseTopY + L.bodyH * 0.37, faceZ - 0.004 * S);
  animGroup.add(noseRim);
  noseRimGeo.dispose();

  const noseGlowGeo = makeBeveledExtrude(
    [[-0.022 * S, -0.014 * S], [0.022 * S, -0.014 * S], [0, 0.022 * S]],
    0.026 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  );
  const noseGlow = makeMesh('pumpkin_nose_glow', noseGlowGeo, matFlame, false);
  noseGlow.position.set(0, L.baseTopY + L.bodyH * 0.37, faceZ + 0.003 * S);
  animGroup.add(noseGlow);
  noseGlowGeo.dispose();

  const mouthRimPts = [
    [-0.125 * S, 0.034 * S],
    [-0.068 * S, -0.004 * S],
    [-0.036 * S, 0.014 * S],
    [0, -0.006 * S],
    [0.036 * S, 0.014 * S],
    [0.068 * S, -0.004 * S],
    [0.125 * S, 0.034 * S],
    [0.086 * S, -0.044 * S],
    [0.024 * S, -0.056 * S],
    [-0.024 * S, -0.056 * S],
    [-0.086 * S, -0.044 * S]
  ];
  const mouthRimGeo = makeBeveledExtrude(mouthRimPts, 0.038 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 });
  const mouthRim = markNamedPart(makeMesh('pumpkin_mouth_rim', mouthRimGeo, matInner));
  mouthRim.position.set(0, L.baseTopY + L.bodyH * 0.22, faceZ - 0.016 * S);
  mouthRim.rotation.x = 0.12;
  animGroup.add(mouthRim);
  mouthRimGeo.dispose();

  const mouthGlowPts = [
    [-0.104 * S, 0.022 * S],
    [-0.062 * S, -0.012 * S],
    [-0.036 * S, 0.004 * S],
    [0, -0.014 * S],
    [0.036 * S, 0.004 * S],
    [0.062 * S, -0.012 * S],
    [0.104 * S, 0.022 * S],
    [0.072 * S, -0.034 * S],
    [0.020 * S, -0.044 * S],
    [-0.020 * S, -0.044 * S],
    [-0.072 * S, -0.034 * S]
  ];
  const mouthGlowGeo = makeBeveledExtrude(mouthGlowPts, 0.030 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 });
  const mouthGlow = makeMesh('pumpkin_mouth_glow', mouthGlowGeo, matFlame, false);
  mouthGlow.position.set(0, L.baseTopY + L.bodyH * 0.22, faceZ - 0.006 * S);
  mouthGlow.rotation.x = 0.12;
  animGroup.add(mouthGlow);
  mouthGlowGeo.dispose();

  // 4. Interior Beeswax Candle & Energy Core Flame (core_pivot)
  const candlePairs = [
    [0, 0],
    [L.rCandle * 1.06, 0],
    [L.rCandle * 0.98, L.candleH * 0.55],
    [L.rCandle * 1.02, L.candleH * 0.92],
    [L.rCandle * 0.82, L.candleH],
    [0, L.candleH * 0.94]
  ];
  const candleGeo = makeLatheProfile(candlePairs, lodSeg(16, 10));
  const candleMesh = markNamedPart(makeMesh('lantern_candle', candleGeo, matWax));
  candleMesh.position.set(0, L.baseTopY + 0.035 * S, 0);
  animGroup.add(candleMesh);
  candleGeo.dispose();

  const dripGeo = makeTaperedTube(
    [[L.rCandle * 0.92, L.candleH * 0.92, 0], [L.rCandle * 1.02, L.candleH * 0.62, 0.005 * S], [L.rCandle * 0.98, L.candleH * 0.34, 0]],
    [0.009 * S, 0.007 * S, 0.005 * S], 8, 6
  );
  for (let d = 0; d < 3; d++) {
    const drip = makeMesh(`candle_wax_drip_${d + 1}`, dripGeo, matWax);
    drip.position.set(0, L.baseTopY + 0.035 * S, 0);
    drip.rotation.y = d * 2.1 + 0.4;
    animGroup.add(drip);
  }
  dripGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.baseTopY + 0.035 * S + L.candleH, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { bobAmpMeters: 0.006 * S, bobHz: 1.8 }
  }));

  const wickGeo = new THREE.CylinderGeometry(0.003 * S, 0.0035 * S, 0.018 * S, 6);
  const wickMesh = makeMesh('candle_wick', wickGeo, matInner, false);
  wickMesh.position.set(0, 0.006 * S, 0);
  corePivot.add(wickMesh);
  wickGeo.dispose();

  const flamePairs = [
    [0, 0],
    [L.rFlame * 0.88, L.flameH * 0.22],
    [L.rFlame, L.flameH * 0.44],
    [L.rFlame * 0.56, L.flameH * 0.74],
    [0, L.flameH]
  ];
  const flameGeo = makeLatheProfile(flamePairs, lodSeg(14, 10));
  const flameMesh = markNamedPart(makeMesh('candle_flame_core', flameGeo, matFlame, false));
  flameMesh.position.set(0, 0.012 * S, 0);
  corePivot.add(flameMesh);
  flameGeo.dispose();

  // 5. Rear Hinge Knuckle, Front Latch & Back-3/4 Vine Detail
  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.044 * S, 0.034 * S, 0.008 * S, 1, 2.8));
  const hingeKnuckle = markNamedPart(makeMesh('lantern_rear_hinge', hingeKnuckleGeo, matBrass));
  hingeKnuckle.position.set(0, L.lidHingeY, L.lidHingeZ - 0.022 * S);
  animGroup.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const latchBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.052 * S, 0.024 * S, 0.007 * S, 1, 2.8));
  const latchBase = markNamedPart(makeMesh('lantern_front_latch', latchBaseGeo, matBrass));
  latchBase.position.set(0, L.lidHingeY - 0.018 * S, L.rLid * 0.98);
  animGroup.add(latchBase);
  latchBaseGeo.dispose();

  const backVinePts = [
    [0.05 * S, L.lidHingeY - 0.03 * S, -L.rBody * 0.88],
    [0.12 * S, L.lidHingeY - 0.09 * S, -L.rBody * 0.94],
    [0.16 * S, L.lidHingeY - 0.16 * S, -L.rBody * 0.86],
    [0.11 * S, L.lidHingeY - 0.21 * S, -L.rBody * 0.88]
  ];
  const backVineGeo = makeTaperedTube(backVinePts, [0.010 * S, 0.008 * S, 0.006 * S, 0.003 * S], 12, 6);
  const backVine = makeMesh('pumpkin_back_vine', backVineGeo, matLeaf);
  animGroup.add(backVine);
  backVineGeo.dispose();

  // 6. Hinged Carved Pumpkin Crown Lid (Zeroed Rest Pose)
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
  const lidCapPairs = [
    [0, 0],
    [L.rLid * 0.82, 0],
    [L.rLid * 1.04, L.lidH * 0.25],
    [L.rLid * 0.92, L.lidH * 0.72],
    [L.rLid * 0.44, L.lidH],
    [0, L.lidH]
  ];
  const lidCapGeo = makeLatheProfile(lidCapPairs, lodSeg(20, 12));
  const lidCapMesh = markNamedPart(makeMesh('pumpkin_lid_cap', lidCapGeo, matRind));
  lidCapMesh.position.set(0, -0.006 * S, lidCenterZ);
  lidOffset.add(lidCapMesh);
  lidCapGeo.dispose();

  const crownRibGeo = makeLatheProfile([
    [0, 0],
    [L.rLid * 0.42, L.lidH * 0.16],
    [L.rLid * 0.48, L.lidH * 0.56],
    [L.rLid * 0.28, L.lidH * 0.94],
    [0, L.lidH]
  ], lodSeg(12, 8));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const rib = makeMesh(`pumpkin_lid_rib_${i + 1}`, crownRibGeo, matRind);
    rib.position.set(Math.sin(ang) * L.rLid * 0.52, -0.004 * S, lidCenterZ + Math.cos(ang) * L.rLid * 0.52);
    lidOffset.add(rib);
  }
  crownRibGeo.dispose();

  // Asymmetric Gnarled Stem + Curly Tendril + Autumn Leaf
  const stemPts = [
    [0, L.lidH * 0.86, lidCenterZ],
    [0.012 * S, L.lidH + L.stemH * 0.38, lidCenterZ - 0.008 * S],
    [0.044 * S, L.lidH + L.stemH * 0.78, lidCenterZ - 0.022 * S],
    [0.072 * S, L.lidH + L.stemH * 0.96, lidCenterZ - 0.012 * S]
  ];
  const stemGeo = makeTaperedTube(stemPts, [0.036 * S, 0.024 * S, 0.018 * S, 0.014 * S], 12, 8);
  const stemMesh = markNamedPart(makeMesh('pumpkin_stem', stemGeo, matStem));
  lidOffset.add(stemMesh);
  stemGeo.dispose();

  const leafPts = [
    [0, 0],
    [0.042 * S, 0.018 * S],
    [0.078 * S, 0.056 * S],
    [0.052 * S, 0.072 * S],
    [0.018 * S, 0.105 * S],
    [-0.016 * S, 0.068 * S],
    [-0.054 * S, 0.042 * S],
    [-0.032 * S, 0.014 * S]
  ];
  const leafGeo = makeBeveledExtrude(leafPts, 0.010 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 });
  const heroLeaf = markNamedPart(makeMesh('pumpkin_hero_leaf', leafGeo, matLeaf));
  heroLeaf.position.set(-0.038 * S, L.lidH * 0.96, lidCenterZ + 0.032 * S);
  heroLeaf.rotation.set(0.28, -0.55, 0.22);
  lidOffset.add(heroLeaf);

  const rearLeaf = makeMesh('pumpkin_rear_leaf', leafGeo, matLeaf);
  rearLeaf.position.set(0.052 * S, L.lidH * 0.92, lidCenterZ - 0.048 * S);
  rearLeaf.rotation.set(-0.34, 2.35, -0.18);
  rearLeaf.scale.setScalar(0.82);
  lidOffset.add(rearLeaf);
  leafGeo.dispose();

  const tendrilPts = [
    [-0.018 * S, L.lidH + L.stemH * 0.22, lidCenterZ + 0.012 * S],
    [-0.058 * S, L.lidH + L.stemH * 0.42, lidCenterZ + 0.042 * S],
    [-0.092 * S, L.lidH + L.stemH * 0.26, lidCenterZ + 0.024 * S],
    [-0.072 * S, L.lidH + L.stemH * 0.14, lidCenterZ - 0.006 * S]
  ];
  const tendrilGeo = makeTaperedTube(tendrilPts, [0.008 * S, 0.006 * S, 0.005 * S, 0.003 * S], 12, 6);
  const tendrilMesh = makeMesh('pumpkin_stem_tendril', tendrilGeo, matLeaf);
  lidOffset.add(tendrilMesh);
  tendrilGeo.dispose();

  // 7. Conditional Wrought-Iron Cage, Collar Ring, Rivets & Swinging Bail Handle
  if (hasIronCage) {
    const collarGeo = new THREE.TorusGeometry(L.rCage * 0.86, 0.014 * S, 8, lodSeg(24, 14));
    const upperCollar = markNamedPart(makeMesh('lantern_iron_collar', collarGeo, matIron));
    upperCollar.rotation.x = Math.PI / 2;
    upperCollar.position.set(0, L.cageTopY, 0);
    animGroup.add(upperCollar);
    collarGeo.dispose();

    const lowerRingGeo = new THREE.TorusGeometry(L.rBase * 0.98, 0.013 * S, 8, lodSeg(24, 14));
    const lowerRing = makeMesh('lantern_iron_base_ring', lowerRingGeo, matIron);
    lowerRing.rotation.x = Math.PI / 2;
    lowerRing.position.set(0, L.baseTopY + 0.006 * S, 0);
    animGroup.add(lowerRing);
    lowerRingGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2 + Math.PI / 4;
      const cA = Math.cos(ang);
      const sA = Math.sin(ang);
      const ribPts = [
        [cA * L.rBase * 0.96, L.baseTopY, sA * L.rBase * 0.96],
        [cA * L.rCage * 1.04, L.baseTopY + L.bodyH * 0.28, sA * L.rCage * 1.04],
        [cA * L.rCage * 1.03, L.baseTopY + L.bodyH * 0.56, sA * L.rCage * 1.03],
        [cA * L.rCage * 0.86, L.cageTopY, sA * L.rCage * 0.86]
      ];
      const ribGeo = makeTaperedTube(ribPts, 0.012 * S, 12, 6, { profile: 'strap', aspect: 0.65 });
      const ribMesh = makeMesh(`lantern_cage_rib_${i + 1}`, ribGeo, matIron);
      animGroup.add(ribMesh);
      ribGeo.dispose();

      const rTop = makeMesh(`lantern_rivet_top_${i + 1}`, rivetGeo, matBrass);
      rTop.position.set(cA * (L.rCage * 0.86 + 0.012 * S), L.cageTopY, sA * (L.rCage * 0.86 + 0.012 * S));
      animGroup.add(rTop);

      const rBot = makeMesh(`lantern_rivet_bot_${i + 1}`, rivetGeo, matBrass);
      rBot.position.set(cA * (L.rBase * 0.98 + 0.011 * S), L.baseTopY + 0.006 * S, sA * (L.rBase * 0.98 + 0.011 * S));
      animGroup.add(rBot);
    }
    rivetGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.034 * S, 0.032 * S, 0.008 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      const lug = makeMesh(`lantern_handle_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matBrass);
      lug.position.set(sx * (L.rCage * 0.87), L.cageTopY, 0);
      animGroup.add(lug);
    }
    lugGeo.dispose();

    const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.cageTopY, 0], {
      role: 'bail_handle',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-65, 65] }
    }));
    const bailTilt = openAmount > 0.05 ? 0.38 : 0.0;
    const handleOffset = makeOffsetGroup(handlePivot, 'handle_tilt_offset', { rot: [bailTilt, 0, 0] });

    const rBail = L.rCage * 0.90;
    const bailH = L.lidH + L.stemH + 0.095 * S;
    const bailPts = [
      [-rBail, 0, 0],
      [-rBail * 1.02, bailH * 0.54, 0],
      [-rBail * 0.56, bailH * 0.94, 0],
      [0, bailH, 0],
      [rBail * 0.56, bailH * 0.94, 0],
      [rBail * 1.02, bailH * 0.54, 0],
      [rBail, 0, 0]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.011 * S, 18, 8);
    const bailMesh = markNamedPart(makeMesh('lantern_bail_handle', bailGeo, matIron));
    handleOffset.add(bailMesh);
    bailGeo.dispose();

    const hangRingGeo = new THREE.TorusGeometry(0.032 * S, 0.008 * S, 8, 16);
    const hangRing = makeMesh('lantern_hanging_ring', hangRingGeo, matBrass);
    hangRing.position.set(0, bailH + 0.026 * S, 0);
    handleOffset.add(hangRing);
    hangRingGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.baseTopY + L.bodyH * 0.36, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.stemH * 0.82, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('vfx_emitter', corePivot, [0, L.flameH + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });

  addAutoCollider(animGroup, {
    name: 'col_lantern_body',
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