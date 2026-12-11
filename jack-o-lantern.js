// Asset: jack_o_lantern | Pack: holiday | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'jack_o_lantern',
  name: 'Carved Jack-o-Lantern',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'light_source', 'holiday_decor', 'customizable_colorway'],
  sceneTags: ['holiday', 'halloween', 'pumpkin', 'lantern', 'candle', 'prop', 'autumn'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollowed pumpkin cavity for candles, glowing orbs, or hidden pickups',
    top_stack: 'Top crown of the hinged pumpkin lid for stacking small hats or holiday props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'harvest_orange',
      options: ['harvest_orange', 'midnight_violet', 'ghostly_ivory']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pumpkinRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.42,
      step: 0.02
    },
    hasVineCluster: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Harvest Lantern',
      values: { colorway: 'harvest_orange', accentColor: '', pumpkinRadius: 0.34, hasVineCluster: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Ghost Gourd',
      values: { colorway: 'ghostly_ivory', accentColor: '', pumpkinRadius: 0.26, hasVineCluster: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Patch Pumpkin',
      values: { colorway: 'harvest_orange', accentColor: '#FF9E2C', pumpkinRadius: 0.42, hasVineCluster: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Arcane Lantern',
      values: { colorway: 'midnight_violet', accentColor: '#00E5FF', pumpkinRadius: 0.36, hasVineCluster: true, openAmount: 0.3, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Clean Carved Lantern',
      values: { colorway: 'harvest_orange', accentColor: '#FF3B6B', pumpkinRadius: 0.38, hasVineCluster: false, openAmount: 0.4, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'spooky_witch_cauldron',
    'autumn_harvest_scarecrow',
    'gothic_iron_lantern_post',
    'candy_trick_treat_bucket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['harvest_orange', 'midnight_violet', 'ghostly_ivory'], 'harvest_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pumpkinRadius = clamp(options.pumpkinRadius, 0.26, 0.42, 0.34);
  const hasVineCluster = options.hasVineCluster !== undefined ? Boolean(options.hasVineCluster) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, pumpkinRadius, hasVineCluster, openAmount, nightMode, scale: scaleVal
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
    harvest_orange:  { rind: '#E66A1F', rindDark: '#B84A12', stem: '#6E4726', vine: '#3B7A42', leaf: '#C94B2B', iron: '#3A414A', brass: '#D4A24C', wax: '#FFF6E5', glow: '#FF9E2C', mini: '#E6A02E' },
    midnight_violet: { rind: '#4D326B', rindDark: '#331E4A', stem: '#4A3B32', vine: '#2E6655', leaf: '#7A3E82', iron: '#2C323B', brass: '#B8C4D0', wax: '#EDE8F5', glow: '#00E5FF', mini: '#6A4C8C' },
    ghostly_ivory:   { rind: '#E8DFCF', rindDark: '#C4B69E', stem: '#5E4B3C', vine: '#4A6E50', leaf: '#B87D3B', iron: '#3E4550', brass: '#C99B42', wax: '#FFFDF7', glow: '#FF8C42', mini: '#D6C8B0' }
  };
  const pal = PALETTES[colorway] || PALETTES.harvest_orange;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rBody = pumpkinRadius * S;
  const bodyH = rBody * 1.24;
  const rRimOuter = rBody * 0.62;
  const rRimInner = rBody * 0.48;
  const innerFloorY = 0.068 * S;
  const lidH = rBody * 0.34;
  const lidHingeY = bodyH;
  const lidHingeZ = -rRimOuter * 0.96;
  const rCandle = rBody * 0.21;
  const candleH = bodyH * 0.48;
  const rMini = rBody * 0.30;
  const rStemBase = rBody * 0.14;
  const ribCount = 10;

  const L = strictLayout({
    S, rBody, bodyH, rRimOuter, rRimInner, innerFloorY,
    lidH, lidHingeY, lidHingeZ, rCandle, candleH, rMini, rStemBase, ribCount
  });

  const matRind = makeMat('mat_pumpkin_rind', 'primary_surface', {
    color: pal.rind, roughness: 0.44, metalness: 0.03,
    microTexture: true, microKind: 'leather', weathering: roleProfile.weatheringPreset || 'subtle',
    aoMode: 'warm'
  });
  const matRindCut = makeMat('mat_pumpkin_cut', 'secondary_trim', {
    color: pal.rindDark, roughness: 0.58, metalness: 0.02, aoMode: 'warm'
  });
  const matStem = makeMat('mat_pumpkin_stem', 'wood_natural', {
    color: pal.stem, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'bark', aoMode: 'warm'
  });
  const matVine = makeMat('mat_pumpkin_vine', 'organic_skin', {
    color: pal.vine, roughness: 0.66, metalness: 0.02, aoMode: 'warm'
  });
  const matLeaf = makeMat('mat_autumn_leaf', 'cloth_accent', {
    color: pal.leaf, roughness: 0.72, metalness: 0.02, aoMode: 'warm'
  });
  const matMini = makeMat('mat_mini_gourd', 'primary_surface', {
    color: pal.mini, roughness: 0.46, metalness: 0.03, aoMode: 'warm'
  });
  const matIron = makeMat('mat_lantern_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_lantern_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWax = makeMat('mat_candle_wax', 'secondary_trim', {
    color: pal.wax, roughness: 0.48, metalness: 0.02, aoMode: 'warm'
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.harvest_orange;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pumpkin_rind) matByName.mat_pumpkin_rind.color.set(p.rind);
    if (matByName.mat_pumpkin_cut) matByName.mat_pumpkin_cut.color.set(p.rindDark);
    if (matByName.mat_pumpkin_stem) matByName.mat_pumpkin_stem.color.set(p.stem);
    if (matByName.mat_pumpkin_vine) matByName.mat_pumpkin_vine.color.set(p.vine);
    if (matByName.mat_autumn_leaf) matByName.mat_autumn_leaf.color.set(p.leaf);
    if (matByName.mat_mini_gourd) matByName.mat_mini_gourd.color.set(p.mini);
    if (matByName.mat_lantern_iron) matByName.mat_lantern_iron.color.set(p.iron);
    if (matByName.mat_lantern_brass) matByName.mat_lantern_brass.color.set(p.brass);
    if (matByName.mat_candle_wax) matByName.mat_candle_wax.color.set(p.wax);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.38);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.65);
    }
  });

  // 1. Hollow thick-walled pumpkin shell (watertight closed lathe profile)
  const bodyProfile = [
    [0, 0.006 * S],
    [L.rBody * 0.54, 0.008 * S],
    [L.rBody * 0.80, L.bodyH * 0.14],
    [L.rBody * 0.94, L.bodyH * 0.42],
    [L.rBody * 0.92, L.bodyH * 0.70],
    [L.rBody * 0.78, L.bodyH * 0.90],
    [L.rRimOuter, L.bodyH],
    [L.rRimInner, L.bodyH - 0.006 * S],
    [L.rBody * 0.72, L.bodyH * 0.74],
    [L.rBody * 0.74, L.bodyH * 0.42],
    [L.rBody * 0.56, L.innerFloorY + 0.020 * S],
    [L.rBody * 0.38, L.innerFloorY],
    [0, L.innerFloorY]
  ];
  const bodyGeo = makeLatheProfile(bodyProfile, lodSeg(24, 14));
  const bodyMesh = markNamedPart(makeMesh('pumpkin_body_shell', bodyGeo, matRind));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Sculpted cut-rim bevel ring (shows carved pumpkin flesh at lid opening)
  const rimCollarGeo = makeLatheProfile([
    [L.rRimInner - 0.004 * S, L.bodyH - 0.014 * S],
    [L.rRimOuter + 0.006 * S, L.bodyH - 0.014 * S],
    [L.rRimOuter + 0.008 * S, L.bodyH + 0.004 * S],
    [L.rRimInner - 0.002 * S, L.bodyH + 0.004 * S],
    [L.rRimInner - 0.004 * S, L.bodyH - 0.014 * S]
  ], lodSeg(20, 12));
  const rimCollar = markNamedPart(makeMesh('pumpkin_rim_collar', rimCollarGeo, matRindCut));
  animGroup.add(rimCollar);
  rimCollarGeo.dispose();

  // 2. Chunky radial pumpkin ribs (lobes) around the outer silhouette
  const ribPts = [
    [0, 0.028 * S, L.rBody * 0.56],
    [0, L.bodyH * 0.22, L.rBody * 0.88],
    [0, L.bodyH * 0.50, L.rBody * 0.97],
    [0, L.bodyH * 0.78, L.rBody * 0.87],
    [0, L.bodyH * 0.96, L.rRimOuter * 1.02]
  ];
  const ribRadii = [L.rBody * 0.13, L.rBody * 0.22, L.rBody * 0.24, L.rBody * 0.20, L.rBody * 0.10];
  const ribGeo = makeTaperedTube(ribPts, ribRadii, lodSeg(10, 6), lodSeg(8, 6), {
    profile: 'round', aspect: 0.78, capEnds: true
  });
  for (let i = 0; i < L.ribCount; i++) {
    const ang = (i / L.ribCount) * Math.PI * 2 + Math.PI / L.ribCount;
    const ribMesh = makeMesh(`pumpkin_rib_${i + 1}`, ribGeo, matRind);
    ribMesh.rotation.y = ang;
    animGroup.add(ribMesh);
  }
  ribGeo.dispose();

  // 3. Sculpted 3D Carved Face (+Z hero focal affordance)
  const faceZ = L.rBody * 0.93;
  const eyeFramePts = [[-0.068 * S, -0.044 * S], [0.068 * S, -0.044 * S], [0.004 * S, 0.066 * S]];
  const eyeCorePts = [[-0.050 * S, -0.030 * S], [0.050 * S, -0.030 * S], [0.003 * S, 0.048 * S]];
  const eyeFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(eyeFramePts, 0.065 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1
  }));
  const eyeCoreGeo = makeBeveledExtrude(eyeCorePts, 0.022 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
  });

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const eyeAngY = sx * 0.34;
    const eyeX = sx * L.rBody * 0.34;
    const eyeY = L.bodyH * 0.62;
    const eyeZ = faceZ * Math.cos(eyeAngY);

    const eyeFrame = markNamedPart(makeMesh(`face_eye_frame_${tag}`, eyeFrameGeo, matRindCut));
    eyeFrame.position.set(eyeX, eyeY, eyeZ);
    eyeFrame.rotation.set(-0.08, eyeAngY, -sx * 0.16);
    animGroup.add(eyeFrame);

    const eyeCore = makeMesh(`face_eye_glow_${tag}`, eyeCoreGeo, matGlow, false);
    eyeCore.position.set(eyeX + sx * 0.014 * S, eyeY, eyeZ + 0.032 * S);
    eyeCore.rotation.set(-0.08, eyeAngY, -sx * 0.16);
    animGroup.add(eyeCore);
  }
  eyeFrameGeo.dispose();
  eyeCoreGeo.dispose();

  // Carved triangular nose
  const noseFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.036 * S, -0.028 * S], [0.036 * S, -0.028 * S], [0, 0.038 * S]],
    0.062 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const noseFrame = markNamedPart(makeMesh('face_nose_frame', noseFrameGeo, matRindCut));
  noseFrame.position.set(0, L.bodyH * 0.47, faceZ + 0.012 * S);
  animGroup.add(noseFrame);
  noseFrameGeo.dispose();

  const noseCoreGeo = makeBeveledExtrude(
    [[-0.023 * S, -0.018 * S], [0.023 * S, -0.018 * S], [0, 0.024 * S]],
    0.020 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  );
  const noseCore = makeMesh('face_nose_glow', noseCoreGeo, matGlow, false);
  noseCore.position.set(0, L.bodyH * 0.47, faceZ + 0.044 * S);
  animGroup.add(noseCore);
  noseCoreGeo.dispose();

  // Expressive toothy carved grin
  const mW = L.rBody * 0.56;
  const mouthFramePts = [
    [-mW, 0.045 * S],
    [-mW * 0.52, 0.008 * S],
    [-mW * 0.34, 0.018 * S],
    [-mW * 0.24, -0.008 * S],
    [0.24 * mW, -0.008 * S],
    [mW * 0.34, 0.018 * S],
    [mW * 0.52, 0.008 * S],
    [mW, 0.045 * S],
    [mW * 0.72, -0.058 * S],
    [mW * 0.22, -0.082 * S],
    [mW * 0.12, -0.048 * S],
    [-mW * 0.12, -0.048 * S],
    [-mW * 0.22, -0.082 * S],
    [-mW * 0.72, -0.058 * S]
  ];
  const mouthFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(mouthFramePts, 0.085 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const mouthFrame = markNamedPart(makeMesh('face_mouth_frame', mouthFrameGeo, matRindCut));
  mouthFrame.position.set(0, L.bodyH * 0.30, faceZ - 0.012 * S);
  mouthFrame.rotation.x = 0.12;
  animGroup.add(mouthFrame);
  mouthFrameGeo.dispose();

  const mouthCorePts = mouthFramePts.map(([px, py]) => [px * 0.84, py * 0.76 - 0.006 * S]);
  const mouthCoreGeo = makeBeveledExtrude(mouthCorePts, 0.024 * S, 0.004 * S, {
    axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1
  });
  const mouthCore = markNamedPart(makeMesh('face_mouth_glow', mouthCoreGeo, matGlow, false));
  mouthCore.position.set(0, L.bodyH * 0.30, faceZ + 0.028 * S);
  mouthCore.rotation.x = 0.12;
  animGroup.add(mouthCore);
  mouthCoreGeo.dispose();

  // 4. Interior Pillar Candle, Melted Wax Drips, Wick & Flame
  const candleGeo = makeLatheProfile([
    [0, 0],
    [L.rCandle * 1.04, 0],
    [L.rCandle * 1.02, L.candleH * 0.18],
    [L.rCandle * 0.96, L.candleH * 0.58],
    [L.rCandle * 1.00, L.candleH * 0.94],
    [L.rCandle * 0.82, L.candleH],
    [L.rCandle * 0.45, L.candleH - 0.014 * S],
    [0, L.candleH - 0.018 * S]
  ], lodSeg(16, 10));
  const candleMesh = markNamedPart(makeMesh('interior_pillar_candle', candleGeo, matWax));
  candleMesh.position.set(0, L.innerFloorY - 0.004 * S, 0);
  animGroup.add(candleMesh);
  candleGeo.dispose();

  const dripGeo = makeTaperedTube(
    [[0, L.candleH * 0.92, L.rCandle * 0.96], [0, L.candleH * 0.62, L.rCandle * 1.03], [0, L.candleH * 0.36, L.rCandle * 1.00]],
    [0.011 * S, 0.013 * S, 0.008 * S], lodSeg(6, 5), lodSeg(6, 5), { capEnds: true }
  );
  for (const [dIdx, dAng] of [0.4, 2.2, 4.1].entries()) {
    const drip = makeMesh(`candle_wax_drip_${dIdx + 1}`, dripGeo, matWax);
    drip.position.set(0, L.innerFloorY, 0);
    drip.rotation.y = dAng;
    animGroup.add(drip);
  }
  dripGeo.dispose();

  const wickGeo = new THREE.CylinderGeometry(0.0035 * S, 0.0045 * S, 0.022 * S, 6);
  const wickMesh = makeMesh('candle_wick', wickGeo, matIron, false);
  wickMesh.position.set(0, L.innerFloorY + L.candleH - 0.006 * S, 0);
  animGroup.add(wickMesh);
  wickGeo.dispose();

  const flameGeo = makeLatheProfile([
    [0, 0],
    [0.016 * S, 0.010 * S],
    [0.022 * S, 0.026 * S],
    [0.014 * S, 0.052 * S],
    [0.005 * S, 0.074 * S],
    [0, 0.084 * S]
  ], lodSeg(12, 8));
  const flameMesh = markNamedPart(makeMesh('candle_flame', flameGeo, matGlow, false));
  flameMesh.position.set(0, L.innerFloorY + L.candleH + 0.002 * S, 0);
  animGroup.add(flameMesh);
  flameGeo.dispose();

  // 5. Forged-Iron Side Carry Rings, Rear Hinge Bracket & Brass Medallion (back_34 detail)
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.072 * S, 0.056 * S, 0.008 * S, 1, 3.0));
  const ringGeo = new THREE.TorusGeometry(0.044 * S, 0.0095 * S, 8, 14);
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const lug = markNamedPart(makeMesh(`lantern_side_lug_${tag}`, lugGeo, matIron));
    lug.position.set(sx * (L.rBody * 0.94), L.bodyH * 0.56, 0);
    animGroup.add(lug);

    const ring = makeMesh(`lantern_side_ring_${tag}`, ringGeo, matBrass);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(sx * (L.rBody * 0.99), L.bodyH * 0.50, 0);
    animGroup.add(ring);

    const riv = makeMesh(`lantern_side_rivet_${tag}`, rivetGeo, matBrass);
    riv.position.set(sx * (L.rBody * 0.96), L.bodyH * 0.58, 0);
    animGroup.add(riv);
  }
  lugGeo.dispose();
  ringGeo.dispose();

  // Rear forged hinge base strap + brass medallion plaque on back (-Z)
  const rearStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.135 * S, 0.028 * S, 0.008 * S, 1, 3.0));
  const rearStrap = markNamedPart(makeMesh('rear_hinge_strap_base', rearStrapGeo, matIron));
  rearStrap.position.set(0, L.bodyH * 0.80, -L.rBody * 0.85);
  rearStrap.rotation.x = 0.24;
  animGroup.add(rearStrap);
  rearStrapGeo.dispose();

  const hingeBarrelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.028 * S, 0.028 * S, 0.010 * S, 1, 2.4));
  const hingeBarrel = markNamedPart(makeMesh('rear_hinge_knuckle', hingeBarrelGeo, matBrass));
  hingeBarrel.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingeBarrel);
  hingeBarrelGeo.dispose();

  // Rear circular brass harvest seal plaque + decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.11 * S, 0.024 * S, 0.010 * S, 1, 3.2));
  const plaqueMesh = markNamedPart(makeMesh('rear_harvest_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.bodyH * 0.44, -L.rBody * 0.96);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matSealDecal = makeCanvasDecal('mat_harvest_seal_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3A2512';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.45, w * 0.16, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#3A2512';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.57, h * 0.41, w * 0.13, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('OCT 31', w * 0.5, h * 0.78, w * 0.64);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.32 });
  mountSurfaceDecal('rear_harvest_seal_decal', plaqueMesh, matSealDecal, [0.092 * S, 0.092 * S], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Front brass keeper stud for lid latch
  const frontKeeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.022 * S, 0.006 * S, 1, 3.0));
  const frontKeeper = makeMesh('front_latch_keeper', frontKeeperGeo, matBrass);
  frontKeeper.position.set(0, L.bodyH * 0.94, L.rRimOuter * 1.06);
  animGroup.add(frontKeeper);
  frontKeeperGeo.dispose();

  // 6. Hinged Carved Pumpkin Lid (Zeroed Rest Pose + lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });
  const lidCenterZ = -L.lidHingeZ;

  // Watertight concave-underside domed pumpkin cap
  const lidGeo = makeLatheProfile([
    [0, 0.024 * S],
    [L.rRimInner * 0.88, 0.018 * S],
    [L.rRimInner * 0.96, -0.016 * S],
    [L.rRimOuter * 1.04, -0.004 * S],
    [L.rRimOuter * 0.96, L.lidH * 0.36],
    [L.rRimOuter * 0.62, L.lidH * 0.78],
    [L.rStemBase * 1.15, L.lidH],
    [0, L.lidH]
  ], lodSeg(22, 12));
  const lidMesh = markNamedPart(makeMesh('pumpkin_lid_cap', lidGeo, matRind));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Lid radial ribs for crisp top-down scalloping
  const lidRibGeo = makeTaperedTube(
    [[0, L.lidH * 0.92, L.rStemBase * 0.9], [0, L.lidH * 0.56, L.rRimOuter * 0.62], [0, 0.006 * S, L.rRimOuter * 0.98]],
    [L.rBody * 0.055, L.rBody * 0.095, L.rBody * 0.072], lodSeg(7, 5), lodSeg(6, 5), { aspect: 0.75, capEnds: true }
  );
  for (let i = 0; i < L.ribCount; i++) {
    const ang = (i / L.ribCount) * Math.PI * 2 + Math.PI / L.ribCount;
    const lr = makeMesh(`lid_rib_${i + 1}`, lidRibGeo, matRind);
    lr.position.set(0, 0, lidCenterZ);
    lr.rotation.y = ang;
    lidOffset.add(lr);
  }
  lidRibGeo.dispose();

  // 5-pointed star calyx base collar around stem
  const calyxPts = [];
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const rad = (i % 2 === 0 ? 1.0 : 0.48) * L.rStemBase * 1.85;
    calyxPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
  }
  const calyxGeo = makeBeveledExtrude(calyxPts, 0.022 * S, 0.006 * S, {
    axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1
  });
  const calyxMesh = markNamedPart(makeMesh('lid_stem_calyx', calyxGeo, matStem));
  calyxMesh.position.set(0, L.lidH - 0.006 * S, lidCenterZ);
  lidOffset.add(calyxMesh);
  calyxGeo.dispose();

  // Gnarled asymmetric curved pumpkin stem (hero silhouette accent)
  const stemPts = [
    [0, L.lidH - 0.010 * S, lidCenterZ],
    [0.018 * S, L.lidH + 0.062 * S, lidCenterZ - 0.012 * S],
    [0.058 * S, L.lidH + 0.125 * S, lidCenterZ - 0.036 * S],
    [0.098 * S, L.lidH + 0.148 * S, lidCenterZ - 0.018 * S]
  ];
  const stemGeo = makeTaperedTube(stemPts, [L.rStemBase * 0.92, L.rStemBase * 0.68, L.rStemBase * 0.50, L.rStemBase * 0.34], lodSeg(10, 6), lodSeg(7, 5), {
    profile: 'round', capEnds: true
  });
  const stemMesh = markNamedPart(makeMesh('lid_curved_stem', stemGeo, matStem));
  lidOffset.add(stemMesh);
  stemGeo.dispose();

  // Lid front brass latch hasp & rear hinge upper strap
  const lidHaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.048 * S, 0.018 * S, 0.005 * S, 1, 3.0));
  const lidHasp = makeMesh('lid_front_hasp', lidHaspGeo, matBrass);
  lidHasp.position.set(0, -0.012 * S, lidCenterZ + L.rRimOuter * 1.05);
  lidOffset.add(lidHasp);
  lidHaspGeo.dispose();

  const lidRearStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.022 * S, 0.076 * S, 0.006 * S, 1, 3.0));
  const lidRearStrap = makeMesh('lid_rear_hinge_strap', lidRearStrapGeo, matIron);
  lidRearStrap.position.set(0, 0.018 * S, 0.036 * S);
  lidOffset.add(lidRearStrap);
  lidRearStrapGeo.dispose();

  for (const sx of [-1, 1]) {
    const lidRiv = makeMesh(`lid_hinge_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    lidRiv.position.set(sx * 0.020 * S, 0.030 * S, 0.046 * S);
    lidOffset.add(lidRiv);
  }
  rivetGeo.dispose();

  // 7. Structural Knob: Curling Vines, Autumn Leaves & Companion Baby Gourd
  if (hasVineCluster) {
    // Upper curling vine tendril attached to lidOffset so it lifts cleanly with the lid
    const lidTendrilPts = [];
    for (let i = 0; i <= 12; i++) {
      const t = i / 12;
      const ang = t * Math.PI * 2.6 + 0.4;
      const rad = (0.045 + t * 0.075) * S;
      lidTendrilPts.push([
        -0.025 * S - Math.cos(ang) * rad * 0.55 - t * 0.065 * S,
        L.lidH + 0.022 * S + Math.sin(t * Math.PI) * 0.038 * S - t * 0.022 * S,
        lidCenterZ + Math.sin(ang) * rad * 0.55 + t * 0.042 * S
      ]);
    }
    const lidTendrilGeo = makeTaperedTube(lidTendrilPts, [0.014 * S, 0.010 * S, 0.005 * S], lodSeg(14, 8), lodSeg(6, 5), { capEnds: true });
    const lidTendril = markNamedPart(makeMesh('lid_vine_tendril', lidTendrilGeo, matVine));
    lidOffset.add(lidTendril);
    lidTendrilGeo.dispose();

    // Ground vine runner hugging front-right base (clear of rear hinge sweep)
    const groundVinePts = [
      [L.rBody * 0.65, 0.024 * S, L.rBody * 0.52],
      [L.rBody * 0.92, 0.022 * S, L.rBody * 0.72],
      [L.rBody * 1.12, 0.020 * S, L.rBody * 0.42],
      [L.rBody * 1.04, 0.020 * S, L.rBody * 0.12]
    ];
    const groundVineGeo = makeTaperedTube(groundVinePts, [0.016 * S, 0.014 * S, 0.011 * S, 0.006 * S], lodSeg(10, 6), lodSeg(6, 5), { capEnds: true });
    const groundVine = markNamedPart(makeMesh('base_vine_runner', groundVineGeo, matVine));
    animGroup.add(groundVine);
    groundVineGeo.dispose();

    // 3 Sculpted autumn leaves resting along the base rim with subtle micro-tilts
    const leafGeo = makeBeveledExtrude([
      [0, -0.045 * S], [0.042 * S, -0.022 * S], [0.056 * S, 0.016 * S],
      [0.024 * S, 0.022 * S], [0, 0.068 * S], [-0.024 * S, 0.022 * S],
      [-0.056 * S, 0.016 * S], [-0.042 * S, -0.022 * S]
    ], 0.010 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 });

    const leafSpecs = [
      [L.rBody * 0.92, 0.010 * S, L.rBody * 0.70, 0.6],
      [-L.rBody * 0.88, 0.010 * S, L.rBody * 0.62, -0.8],
      [L.rBody * 1.06, 0.010 * S, L.rBody * 0.22, 1.4]
    ];
    for (const [idx, [lx, ly, lz, rotY]] of leafSpecs.entries()) {
      const leaf = makeMesh(`autumn_leaf_${idx + 1}`, leafGeo, matLeaf);
      leaf.position.set(lx, ly, lz);
      leaf.rotation.set((rand() - 0.5) * 0.06, rotY, (rand() - 0.5) * 0.06);
      animGroup.add(leaf);
    }
    leafGeo.dispose();

    // Companion baby pumpkin spaced strictly via Sum-of-Radii clearance (flat on y >= 0)
    const miniDist = L.rBody + L.rMini + 0.022 * S;
    const miniAng = 0.58;
    const miniX = -Math.sin(miniAng) * miniDist;
    const miniZ = Math.cos(miniAng) * miniDist;
    const miniH = L.rMini * 1.38;

    const miniGeo = makeSmoothBlob(L.rMini, {
      wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8), amp: 0.06, freq: 5.0,
      scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0, seed: 19
    });
    const miniMesh = markNamedPart(makeMesh('companion_mini_gourd', miniGeo, matMini));
    miniMesh.position.set(miniX, miniH * 0.50, miniZ);
    animGroup.add(miniMesh);
    miniGeo.dispose();

    const miniStemGeo = makeTaperedTube(
      [[0, 0, 0], [0.008 * S, 0.032 * S, -0.004 * S], [0.018 * S, 0.048 * S, 0.004 * S]],
      [0.014 * S, 0.010 * S, 0.006 * S], lodSeg(6, 5), lodSeg(6, 5), { capEnds: true }
    );
    const miniStem = makeMesh('companion_mini_stem', miniStemGeo, matStem);
    miniStem.position.set(miniX, miniH * 0.90, miniZ);
    animGroup.add(miniStem);
    miniStemGeo.dispose();
  }

  // 8. Hardware Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.innerFloorY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.012 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_jack_o_lantern_body',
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