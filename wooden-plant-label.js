// Asset: wooden_plant_label | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Cozy artisan wooden garden plant marker with 3 structural silhouettes, 512px botanical decal,
// rear nursery stamp, hanging charm tag, clip-on solar firefly lamp, and optional herb soil mound.

export const meta = {
  id: 'wooden_plant_label',
  name: 'Wooden Plant Label',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.26,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'readable_signage', 'garden_marker', 'customizable_colorway'],
  sceneTags: ['garden', 'botanical', 'plant_label', 'signage', 'wood', 'cozy', 'herb', 'marker'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the wooden plaque crest for perching tiny birds, butterflies, or clips',
    slot_1: 'Right-side brass hanging hook for mini seed packets, charms, or watering tags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_cedar',
      options: ['warm_cedar', 'slate_chalkboard', 'aged_birch']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plaqueWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.30,
      min: 0.22,
      max: 0.42,
      step: 0.02
    },
    labelStyle: {
      type: 'select',
      group: 'structure',
      default: 't_stake',
      options: ['t_stake', 'angled_lectern', 'twin_post']
    },
    hasSoilMoundAndSprout: {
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
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Warm Cedar Rosemary Stake',
      values: { colorway: 'warm_cedar', accentColor: '', plaqueWidth: 0.30, labelStyle: 't_stake', hasSoilMoundAndSprout: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Birch Herb Marker',
      values: { colorway: 'aged_birch', accentColor: '', plaqueWidth: 0.22, labelStyle: 't_stake', hasSoilMoundAndSprout: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Twin-Post Nursery Sign',
      values: { colorway: 'warm_cedar', accentColor: '', plaqueWidth: 0.42, labelStyle: 'twin_post', hasSoilMoundAndSprout: true, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Moonlit Slate Lectern Marker',
      values: { colorway: 'slate_chalkboard', accentColor: '#FF9E2C', plaqueWidth: 0.34, labelStyle: 'angled_lectern', hasSoilMoundAndSprout: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Slate Twin-Post Board',
      values: { colorway: 'slate_chalkboard', accentColor: '#56A846', plaqueWidth: 0.38, labelStyle: 'twin_post', hasSoilMoundAndSprout: false, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'terracotta_herb_planter',
    'brass_garden_watering_can',
    'wooden_seed_packet_crate',
    'garden_hand_trowel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeCurvedPatch,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_cedar', 'slate_chalkboard', 'aged_birch'], 'warm_cedar');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plaqueWidth = clamp(options.plaqueWidth, 0.22, 0.42, 0.30);
  const labelStyle = pick(options.labelStyle, ['t_stake', 'angled_lectern', 'twin_post'], 't_stake');
  const hasSoilMoundAndSprout = options.hasSoilMoundAndSprout !== undefined ? Boolean(options.hasSoilMoundAndSprout) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, plaqueWidth, labelStyle, hasSoilMoundAndSprout, nightMode, scale: scaleVal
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
    warm_cedar: {
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      face: '#C79B68',
      faceInk: '#3B2414',
      metal: '#D4A24C',
      iron: '#454C56',
      twine: '#C9AE82',
      leaf: '#4E9A44',
      lamp: '#FF9E2C',
      plantTitle: 'ROSEMARY',
      plantLatin: 'Salvia rosmarinus'
    },
    slate_chalkboard: {
      wood: '#6E4A2E',
      woodDark: '#4D321E',
      face: '#313842',
      faceInk: '#F4F1E6',
      metal: '#C89B4B',
      iron: '#343A44',
      twine: '#B89E76',
      leaf: '#5AA458',
      lamp: '#FFAE42',
      plantTitle: 'LAVENDER',
      plantLatin: 'Lavandula angustifolia'
    },
    aged_birch: {
      wood: '#C6A377',
      woodDark: '#8C6B47',
      face: '#E6D4B8',
      faceInk: '#4A3520',
      metal: '#BFA065',
      iron: '#525A64',
      twine: '#D8C39E',
      leaf: '#56A846',
      lamp: '#FF9E2C',
      plantTitle: 'SWEET BASIL',
      plantLatin: 'Ocimum basilicum'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_cedar;
  const lampHex = resolveHex(accentColor, pal.lamp);

  const S = scaleVal;
  const plaqueW = plaqueWidth * S;
  const plaqueH = 0.175 * S;
  const plaqueD = 0.032 * S;
  const stakeW = (labelStyle === 'twin_post' ? 0.034 : 0.048) * S;
  const stakeD = 0.024 * S;
  const tipH = 0.068 * S;
  const plaqueCenterY = (labelStyle === 'angled_lectern' ? 0.34 : 0.39) * S;
  const stakeTopY = labelStyle === 'angled_lectern'
    ? plaqueCenterY - 0.012 * S
    : plaqueCenterY + plaqueH * 0.24;
  const postOffsetX = plaqueW * 0.31;
  const soilH = 0.068 * S;
  const soilRx = Math.max(plaqueW * 0.44, 0.125 * S);
  const rRivet = 0.0068 * S;
  const rTwine = 0.0046 * S;
  const rHook = 0.011 * S;
  const rLamp = 0.015 * S;
  const rStem = 0.0048 * S;
  const tiltX = labelStyle === 'angled_lectern' ? -0.46 : 0;

  const L = strictLayout({
    S, plaqueW, plaqueH, plaqueD, stakeW, stakeD, tipH,
    plaqueCenterY, stakeTopY, postOffsetX, soilH, soilRx,
    rRivet, rTwine, rHook, rLamp, rStem, tiltX
  });

  const matWood = makeMat('mat_label_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_label_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matFace = makeMat('mat_label_face', 'primary_surface', {
    color: pal.face, roughness: 0.82, metalness: 0.02
  });
  const matBrass = makeMat('mat_label_brass', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_label_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matTwine = makeMat('mat_label_twine', 'cloth_accent', {
    color: pal.twine, roughness: 0.84, metalness: 0.0, microKind: 'woven_basket'
  });
  const matSoil = makeMat('mat_label_soil', 'stone_mineral', {
    color: '#5B4230', roughness: 0.90, metalness: 0.0
  });
  const matPebble = makeMat('mat_label_pebble', 'stone_mineral', {
    color: '#888E96', roughness: 0.86, metalness: 0.02
  });
  const matLeaf = makeMat('mat_label_leaf', 'organic_skin', {
    color: pal.leaf, roughness: 0.50, metalness: 0.02
  });
  const matGlass = makeMat('mat_label_glass', 'glass_clear', {
    color: '#FFF6E5', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.40, side: THREE.FrontSide, depthWrite: false
  });
  const matLampCore = makeMat('mat_label_lamp_core', 'emissive_core', {
    color: lampHex, roughness: 0.16, metalness: 0.10,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.65 : 0.15,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.15,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_cedar;
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_label_wood) matByName.mat_label_wood.color.set(p.wood);
    if (matByName.mat_label_wood_dark) matByName.mat_label_wood_dark.color.set(p.woodDark);
    if (matByName.mat_label_face) matByName.mat_label_face.color.set(p.face);
    if (matByName.mat_label_brass) matByName.mat_label_brass.color.set(p.metal);
    if (matByName.mat_label_iron) matByName.mat_label_iron.color.set(p.iron);
    if (matByName.mat_label_twine) matByName.mat_label_twine.color.set(p.twine);
    if (matByName.mat_label_leaf) matByName.mat_label_leaf.color.set(p.leaf);
    if (matByName.mat_label_lamp_core) {
      matByName.mat_label_lamp_core.color.set(lHex);
      setDayEmissive(matByName.mat_label_lamp_core, lHex, 0.15);
      setNightEmissive(matByName.mat_label_lamp_core, lHex, 1.65);
    }
  });

  // --- Primary Structure: Tapered Wooden Stake(s) & Cross-Rail / Lectern Brace ---
  const stakeProfile = [
    [-L.stakeW * 0.50, L.stakeTopY],
    [L.stakeW * 0.50, L.stakeTopY],
    [L.stakeW * 0.44, L.tipH],
    [0, 0],
    [-L.stakeW * 0.44, L.tipH]
  ];
  const stakeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stakeProfile, L.stakeD, 0.004 * S, {
    axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 2
  }));
  const tipCapProfile = [
    [-L.stakeW * 0.46, L.tipH + 0.008 * S],
    [L.stakeW * 0.46, L.tipH + 0.008 * S],
    [L.stakeW * 0.36, L.tipH * 0.52],
    [0, 0.002 * S],
    [-L.stakeW * 0.36, L.tipH * 0.52]
  ];
  const tipCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tipCapProfile, L.stakeD + 0.005 * S, 0.003 * S, {
    axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1
  }));

  const stakeXs = labelStyle === 'twin_post' ? [-L.postOffsetX, L.postOffsetX] : [0];
  const stakeZ = labelStyle === 'angled_lectern' ? -0.012 * S : -L.plaqueD * 0.5 - L.stakeD * 0.5 + 0.008 * S;

  for (const [idx, sx] of stakeXs.entries()) {
    const tag = stakeXs.length > 1 ? (idx === 0 ? '_l' : '_r') : '';
    const stake = markNamedPart(makeMesh(`label_stake${tag}`, stakeGeo, matWoodDark));
    stake.position.set(sx, 0, stakeZ);
    animGroup.add(stake);

    const tipCap = makeMesh(`label_tip_ferrule${tag}`, tipCapGeo, matIron);
    tipCap.position.set(sx, 0, stakeZ);
    animGroup.add(tipCap);

    // Twine cord neck wraps below the plaque
    const wrapBaseY = L.plaqueCenterY - L.plaqueH * 0.5 - 0.036 * S;
    for (let wIdx = 0; wIdx < 3; wIdx++) {
      const wy = wrapBaseY + wIdx * 0.0095 * S;
      const rx = L.stakeW * 0.52 + 0.003 * S;
      const rz = L.stakeD * 0.52 + 0.003 * S;
      const pts = [];
      for (let k = 0; k < 12; k++) {
        const a = (k / 12) * Math.PI * 2;
        pts.push([Math.cos(a) * rx, wy + Math.sin(a * 2) * 0.0012 * S, Math.sin(a) * rz]);
      }
      const wrapGeo = makeTaperedTube(pts, L.rTwine, 18, 6, { closed: true, profile: 'round' });
      const wrapMesh = makeMesh(`label_twine_wrap${tag}_${wIdx + 1}`, wrapGeo, matTwine);
      wrapMesh.position.set(sx, 0, stakeZ);
      animGroup.add(wrapMesh);
      wrapGeo.dispose();
    }
  }
  stakeGeo.dispose();
  tipCapGeo.dispose();

  // Twine side knot on primary/right post
  const knotGeo = makeSmoothBlob(0.0105 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.0, scaleX: 1.1, scaleY: 0.9, scaleZ: 0.9, seed: 19 });
  const knotMesh = makeMesh('label_twine_knot', knotGeo, matTwine);
  knotMesh.position.set(
    (labelStyle === 'twin_post' ? L.postOffsetX : 0) + L.stakeW * 0.54,
    L.plaqueCenterY - L.plaqueH * 0.5 - 0.026 * S,
    stakeZ
  );
  animGroup.add(knotMesh);
  knotGeo.dispose();

  if (labelStyle === 'twin_post') {
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postOffsetX * 2 + L.stakeW * 0.4, 0.026 * S, L.stakeD * 0.78, 0.005 * S, 2, 2.35));
    const rail = markNamedPart(makeMesh('label_cross_rail', railGeo, matWood));
    rail.position.set(0, L.plaqueCenterY * 0.44, stakeZ);
    animGroup.add(rail);
    railGeo.dispose();
  } else if (labelStyle === 'angled_lectern') {
    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stakeW * 1.45, 0.036 * S, 0.044 * S, 0.006 * S, 2, 2.35));
    const saddle = markNamedPart(makeMesh('label_lectern_saddle', saddleGeo, matWoodDark));
    saddle.position.set(0, L.plaqueCenterY - 0.018 * S, stakeZ + 0.004 * S);
    saddle.rotation.x = L.tiltX * 0.5;
    animGroup.add(saddle);
    saddleGeo.dispose();

    makeStrutBetween(
      'label_lectern_brace',
      [0, L.plaqueCenterY * 0.52, stakeZ - 0.004 * S],
      [0, L.plaqueCenterY + 0.026 * S, -0.040 * S],
      [0.011 * S, 0.009 * S],
      matWood,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // --- Plaque Assembly Group (Tilts cleanly in angled_lectern mode) ---
  const plaqueGroup = makeGroup('label_plaque_group');
  plaqueGroup.position.set(0, L.plaqueCenterY, 0);
  plaqueGroup.rotation.x = L.tiltX;
  animGroup.add(plaqueGroup);

  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.plaqueW, L.plaqueH, L.plaqueD, 0.019 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' }
  ));
  const plaqueFrame = markNamedPart(makeMesh('label_plaque_frame', plaqueFrameGeo, matWood));
  plaqueGroup.add(plaqueFrame);
  plaqueFrameGeo.dispose();

  const faceSlabGeo = makeRoundedBox(L.plaqueW - 0.040 * S, L.plaqueH - 0.040 * S, 0.008 * S, 0.003 * S, 2, 2.4);
  const faceSlab = markNamedPart(makeMesh('label_plaque_face_slab', faceSlabGeo, matFace));
  faceSlab.position.set(0, 0, L.plaqueD * 0.5 - 0.010 * S);
  plaqueGroup.add(faceSlab);
  faceSlabGeo.dispose();

  // Carved arched wooden crest molding along the top edge
  const crestPts = [
    [-L.plaqueW * 0.42, 0],
    [L.plaqueW * 0.42, 0],
    [L.plaqueW * 0.34, 0.018 * S],
    [L.plaqueW * 0.14, 0.028 * S],
    [0, 0.032 * S],
    [-L.plaqueW * 0.14, 0.028 * S],
    [-L.plaqueW * 0.34, 0.018 * S]
  ];
  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, L.plaqueD * 0.76, 0.004 * S, {
    axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2
  }));
  const crestMesh = markNamedPart(makeMesh('label_top_crest', crestGeo, matWoodDark));
  crestMesh.position.set(0, L.plaqueH * 0.5 - 0.005 * S, 0);
  plaqueGroup.add(crestMesh);
  crestGeo.dispose();

  // Rear carpentry batten & brass joinery brackets (Back 3/4 polish)
  const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW * 0.84, 0.028 * S, 0.016 * S, 0.004 * S, 2, 2.35));
  const batten = markNamedPart(makeMesh('label_back_batten', battenGeo, matWoodDark));
  batten.position.set(0, L.plaqueH * 0.23, -L.plaqueD * 0.5 - 0.005 * S);
  plaqueGroup.add(batten);
  battenGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.056 * S, 0.012 * S, 0.003 * S, 1, 2.6));
  const bracketXs = labelStyle === 'twin_post' ? [-L.postOffsetX, L.postOffsetX] : [-0.034 * S, 0.034 * S];
  for (const [bIdx, bx] of bracketXs.entries()) {
    const bracket = makeMesh(`label_back_bracket_${bIdx === 0 ? 'l' : 'r'}`, bracketGeo, matBrass);
    bracket.position.set(bx, L.plaqueH * 0.18, -L.plaqueD * 0.5 - 0.010 * S);
    plaqueGroup.add(bracket);
  }
  bracketGeo.dispose();

  // Chunky 1.5x domed brass corner rivets on front + 2 rear batten bolts
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const rv = makeMesh(`label_front_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.plaqueW * 0.5 - 0.012 * S), sy * (L.plaqueH * 0.5 - 0.012 * S), L.plaqueD * 0.5 + 0.0015 * S);
      rv.scale.set(1, 1, 0.62);
      plaqueGroup.add(rv);
    }
    const backBolt = makeMesh(`label_rear_bolt_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    backBolt.position.set(sx * (L.plaqueW * 0.34), L.plaqueH * 0.23, -L.plaqueD * 0.5 - 0.013 * S);
    backBolt.scale.set(1, 1, 0.65);
    plaqueGroup.add(backBolt);
  }
  rivetGeo.dispose();

  // --- Asymmetric Focal Accent 1: Right-Side Brass Hook & Hanging Mini Charm Tag ---
  const hookGeo = new THREE.TorusGeometry(L.rHook, 0.0032 * S, 8, 14);
  const hookMesh = markNamedPart(makeMesh('label_side_hook', hookGeo, matBrass));
  hookMesh.position.set(L.plaqueW * 0.5 + 0.005 * S, -L.plaqueH * 0.12, 0);
  plaqueGroup.add(hookMesh);
  hookGeo.dispose();

  const tagTopY = -L.plaqueH * 0.12 - 0.044 * S;
  makeStrutBetween(
    'label_hang_cord',
    [L.plaqueW * 0.5 + 0.009 * S, -L.plaqueH * 0.12 - L.rHook * 0.85, 0],
    [L.plaqueW * 0.5 + 0.011 * S, tagTopY - 0.004 * S, 0],
    0.0026 * S,
    matTwine,
    { embed: 0.005 * S, radialSeg: 6, parent: plaqueGroup }
  );

  const tagPts = [
    [-0.016 * S, 0.022 * S],
    [0, 0.032 * S],
    [0.016 * S, 0.022 * S],
    [0.018 * S, -0.024 * S],
    [-0.018 * S, -0.024 * S]
  ];
  const tagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tagPts, 0.009 * S, 0.0025 * S, {
    axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1
  }));
  const hangTag = markNamedPart(makeMesh('label_hang_tag', tagGeo, matWood));
  hangTag.position.set(L.plaqueW * 0.5 + 0.011 * S, tagTopY - 0.026 * S, 0);
  hangTag.rotation.z = (rand() - 0.5) * 0.10 + 0.06;
  plaqueGroup.add(hangTag);
  tagGeo.dispose();

  // --- Asymmetric Focal Accent 2: Upper-Left Clip-On Solar Firefly Mini-Lamp (Night Mode Hero) ---
  const lampX = -L.plaqueW * 0.34;
  const lampBaseY = L.plaqueH * 0.5;
  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.026 * S, L.plaqueD + 0.012 * S, 0.004 * S, 2, 2.5));
  const clipMesh = markNamedPart(makeMesh('solar_clip_clamp', clipGeo, matIron));
  clipMesh.position.set(lampX, lampBaseY - 0.004 * S, 0);
  plaqueGroup.add(clipMesh);
  clipGeo.dispose();

  const lampNeckGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.015 * S, 0.012 * S], [0.010 * S, 0.016 * S], [0, 0.016 * S]
  ], 12);
  const lampBase = makeMesh('solar_lamp_base', lampNeckGeo, matBrass);
  lampBase.position.set(lampX, lampBaseY + 0.006 * S, 0.002 * S);
  plaqueGroup.add(lampBase);
  lampNeckGeo.dispose();

  const lampGlassGeo = makeLatheProfile([
    [0, 0], [L.rLamp * 0.85, 0], [L.rLamp, 0.014 * S], [L.rLamp * 0.92, 0.032 * S], [0, 0.036 * S]
  ], 14);
  const lampGlass = markNamedPart(makeMesh('solar_lamp_glass', lampGlassGeo, matGlass, false));
  lampGlass.position.set(lampX, lampBaseY + 0.018 * S, 0.002 * S);
  plaqueGroup.add(lampGlass);
  lampGlassGeo.dispose();

  const lampCoreGeo = new THREE.OctahedronGeometry(0.0075 * S, 1);
  const lampCore = markNamedPart(makeMesh('solar_lamp_core', lampCoreGeo, matLampCore, false));
  lampCore.position.set(lampX, lampBaseY + 0.033 * S, 0.002 * S);
  plaqueGroup.add(lampCore);
  lampCoreGeo.dispose();

  const lampCapGeo = makeLatheProfile([
    [0, 0], [L.rLamp * 1.15, 0], [L.rLamp * 0.90, 0.009 * S], [0.005 * S, 0.013 * S], [0, 0.013 * S]
  ], 12);
  const lampCap = makeMesh('solar_lamp_cap', lampCapGeo, matIron);
  lampCap.position.set(lampX, lampBaseY + 0.049 * S, 0.002 * S);
  plaqueGroup.add(lampCap);
  lampCapGeo.dispose();

  // --- 512px Botanical Front Decal & Rear Nursery Stamp Decal ---
  const matFrontDecal = makeCanvasDecal('mat_label_front_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.faceInk;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);

    // Stylized botanical sprig on left
    ctx2d.strokeStyle = pal.leaf;
    ctx2d.fillStyle = pal.leaf;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(76, h - 46);
    ctx2d.quadraticCurveTo(84, h * 0.5, 96, 52);
    ctx2d.stroke();
    for (const [lx, ly, ang] of [[84, 178, -0.7], [88, 142, 0.65], [90, 114, -0.65], [94, 84, 0.6]]) {
      ctx2d.save();
      ctx2d.translate(lx, ly);
      ctx2d.rotate(ang);
      ctx2d.beginPath();
      ctx2d.ellipse(16, 0, 18, 8, 0, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.restore();
    }

    // Botanical typography with explicit maxWidth
    ctx2d.fillStyle = pal.faceInk;
    ctx2d.textAlign = 'center';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.fillText(pal.plantTitle, w * 0.60, h * 0.48, w * 0.64);
    ctx2d.font = 'italic 24px Georgia, serif';
    ctx2d.fillText(pal.plantLatin, w * 0.60, h * 0.66, w * 0.62);

    // Care sun & water droplet icons
    ctx2d.fillStyle = pal.metal;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.48, h * 0.80, 10, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#5BA8D9';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.68, h * 0.74);
    ctx2d.quadraticCurveTo(w * 0.72, h * 0.83, w * 0.68, h * 0.85);
    ctx2d.quadraticCurveTo(w * 0.64, h * 0.83, w * 0.68, h * 0.74);
    ctx2d.fill();
  }, { width: 512, height: 256, roughness: 0.78, metalness: 0.02 });

  mountSurfaceDecal('label_front_decal', faceSlab, matFrontDecal, [L.plaqueW - 0.052 * S, L.plaqueH - 0.052 * S], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: plaqueGroup
  });

  const matBackStamp = makeCanvasDecal('mat_label_back_stamp', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B2414';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#3B2414';
    ctx2d.textAlign = 'center';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('BOTANICAL NURSERY', w * 0.5, h * 0.48, w - 36);
    ctx2d.font = '20px sans-serif';
    ctx2d.fillText('FULL SUN • WATER DAILY', w * 0.5, h * 0.78, w - 36);
  }, { width: 256, height: 96, roughness: 0.80, metalness: 0.02 });

  mountSurfaceDecal('label_back_stamp_decal', plaqueFrame, matBackStamp, [L.plaqueW * 0.66, L.plaqueH * 0.34], {
    face: '-z',
    offsetUV: [0, -L.plaqueH * 0.21],
    surfaceOffset: 0.004 * S,
    parent: plaqueGroup
  });

  // --- Optional Structure: Soil Mound, Pebbles & Fresh Herb Sprout ---
  if (hasSoilMoundAndSprout) {
    const soilGeo = makeSmoothBlob(L.soilRx, {
      wSeg: 14, hSeg: 10, amp: 0.09, freq: 2.6, scaleX: 1.0, scaleY: L.soilH / L.soilRx, scaleZ: 0.76, seed: 31
    });
    const soilMesh = markNamedPart(makeMesh('label_soil_mound', soilGeo, matSoil));
    soilMesh.position.set(0, L.soilH * 0.36, stakeZ * 0.5);
    animGroup.add(soilMesh);
    soilGeo.dispose();

    const pebbleGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.016 * S, 0)));
    for (const [pIdx, px, py, pz, ps] of [
      [1, -0.062, 0.028, 0.042, 1.0],
      [2, 0.056, 0.024, 0.036, 0.85],
      [3, -0.022, 0.030, -0.048, 0.92]
    ]) {
      const pebble = makeMesh(`label_soil_pebble_${pIdx}`, pebbleGeo, matPebble);
      pebble.position.set(px * S, py * S, pz * S);
      pebble.scale.set(ps * 1.25, ps * 0.65, ps);
      pebble.rotation.set(0.2 * pIdx, 0.9 * pIdx, 0.15 * pIdx);
      animGroup.add(pebble);
    }
    pebbleGeo.dispose();

    const sproutX = -0.055 * S;
    const sproutZ = 0.032 * S;
    const stemPts = [
      [sproutX, L.soilH * 0.45, sproutZ],
      [sproutX - 0.008 * S, L.soilH + 0.042 * S, sproutZ + 0.008 * S],
      [sproutX - 0.016 * S, L.soilH + 0.088 * S, sproutZ + 0.014 * S]
    ];
    const stemGeo = makeTaperedTube(stemPts, [L.rStem, L.rStem * 0.75, L.rStem * 0.45], 10, 6, { capEnds: true });
    const stemMesh = markNamedPart(makeMesh('label_sprout_stem', stemGeo, matLeaf));
    animGroup.add(stemMesh);
    stemGeo.dispose();

    const leafGeo = makeCurvedPatch(0.046 * S, 0.026 * S, 0.004 * S, 0.32, 0.22, { segX: 5, segY: 4, oval: 0.92 });
    for (const [lIdx, angY, pitchX, yOff] of [
      [1, 0.4, -0.35, 0.086],
      [2, 2.5, -0.38, 0.082],
      [3, -1.6, -0.45, 0.068]
    ]) {
      const leaf = makeMesh(`label_sprout_leaf_${lIdx}`, leafGeo, matLeaf);
      leaf.position.set(
        sproutX - 0.014 * S + Math.cos(angY) * 0.016 * S,
        L.soilH + yOff * S,
        sproutZ + 0.012 * S + Math.sin(angY) * 0.016 * S
      );
      leaf.rotation.set(pitchX, angY, 0.18 * (lIdx - 2));
      animGroup.add(leaf);
    }
    leafGeo.dispose();
  }

  // --- Standard Sockets & Physics Collider ---
  addSocket('top_stack', plaqueGroup, [0, L.plaqueH * 0.5 + 0.030 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', plaqueGroup, [L.plaqueW * 0.5 + 0.014 * S, -L.plaqueH * 0.12 - 0.008 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_plant_label_body',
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