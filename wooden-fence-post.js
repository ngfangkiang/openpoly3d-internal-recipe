// Asset: wooden_fence_post | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Cozy artisan timber fence post with stone plinth, forged iron straps, hemp lashing, optional mortise rails, and hanging camp lantern.
export const meta = {
  id: 'wooden_fence_post',
  name: 'Wooden Fence Post',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'boundary_marker', 'light_source', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'fence', 'post', 'wood', 'lantern', 'ranch', 'trail'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the post cap for stacking birds, small props, or trail markers',
    wall_mount: 'Front mounting point for lanterns, signs, or hanging pouches'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cedar_ranch',
      options: ['cedar_ranch', 'weathered_pine', 'charred_timber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.35,
      min: 1.05,
      max: 1.75,
      step: 0.05
    },
    railStyle: {
      type: 'select',
      group: 'structure',
      default: 'double_stub',
      options: ['double_stub', 'single_stub', 'bare_post']
    },
    hasLanternHook: {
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
      label: 'Cedar Ranch Lantern Post',
      values: { colorway: 'cedar_ranch', accentColor: '', postHeight: 1.35, railStyle: 'double_stub', hasLanternHook: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Trail Post',
      values: { colorway: 'weathered_pine', accentColor: '', postHeight: 1.05, railStyle: 'bare_post', hasLanternHook: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Tall Outpost Corner Post',
      values: { colorway: 'cedar_ranch', accentColor: '#FF9E2C', postHeight: 1.70, railStyle: 'double_stub', hasLanternHook: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lit Camp Night Post',
      values: { colorway: 'charred_timber', accentColor: '#FF9E2C', postHeight: 1.40, railStyle: 'single_stub', hasLanternHook: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Weathered Single-Rail Post',
      values: { colorway: 'weathered_pine', accentColor: '#00E5FF', postHeight: 1.25, railStyle: 'single_stub', hasLanternHook: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'camp_wooden_signpost',
    'rustic_timber_rail_gate',
    'brass_trail_lantern',
    'split_firewood_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight, makeGroundFoliageClump, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cedar_ranch', 'weathered_pine', 'charred_timber'], 'cedar_ranch');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 1.05, 1.75, 1.35);
  const railStyle = pick(options.railStyle, ['double_stub', 'single_stub', 'bare_post'], 'double_stub');
  const hasLanternHook = options.hasLanternHook !== undefined ? Boolean(options.hasLanternHook) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, railStyle, hasLanternHook, nightMode, scale: scaleVal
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
    cedar_ranch: {
      wood: '#9C6B3F',
      darkWood: '#6E4726',
      stone: '#7A828E',
      iron: '#3A414A',
      brass: '#D4A24C',
      rope: '#C7A97A',
      grass: '#56A846',
      glow: '#FF9E2C'
    },
    weathered_pine: {
      wood: '#8C7A65',
      darkWood: '#5D5144',
      stone: '#878E94',
      iron: '#434952',
      brass: '#C49A52',
      rope: '#B8A689',
      grass: '#5C9E4C',
      glow: '#FFD166'
    },
    charred_timber: {
      wood: '#5A4434',
      darkWood: '#3B2C22',
      stone: '#646B75',
      iron: '#2C3138',
      brass: '#D9A441',
      rope: '#B5986D',
      grass: '#458A3E',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cedar_ranch;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = postHeight * S;
  const plinthH = 0.14 * S;
  const postW = 0.21 * S;
  const postD = 0.21 * S;
  const capCollarH = 0.045 * S;
  const capPyrH = 0.085 * S;
  const shaftEmbed = 0.036 * S;
  const shaftH = Math.max(0.55 * S, totalH - plinthH - capCollarH - capPyrH + shaftEmbed);
  const shaftTopY = plinthH - shaftEmbed + shaftH;
  const capTopY = shaftTopY + capCollarH + capPyrH;
  const stubLen = 0.24 * S;
  const stubH = 0.095 * S;
  const stubD = 0.068 * S;
  const lanternX = postW * 0.5 + 0.24 * S;
  const lanternHookY = shaftTopY - 0.11 * S;
  const rLantern = 0.088 * S;
  const rRivet = 0.011 * S;

  const L = strictLayout({
    S, totalH, plinthH, postW, postD, capCollarH, capPyrH,
    shaftEmbed, shaftH, shaftTopY, capTopY,
    stubLen, stubH, stubD, lanternX, lanternHookY, rLantern, rRivet,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matWood = makeMat('mat_post_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_post_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matStone = makeMat('mat_post_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_post_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_post_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matRope = makeMat('mat_post_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.84, metalness: 0.0, microKind: 'woven_basket'
  });
  const matGrass = makeMat('mat_post_grass', 'cloth_accent', {
    color: pal.grass, roughness: 0.72, metalness: 0.0
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matEmber = makeMat('mat_lantern_ember', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cedar_ranch;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_post_wood) matByName.mat_post_wood.color.set(p.wood);
    if (matByName.mat_post_dark_wood) matByName.mat_post_dark_wood.color.set(p.darkWood);
    if (matByName.mat_post_stone) matByName.mat_post_stone.color.set(p.stone);
    if (matByName.mat_post_iron) matByName.mat_post_iron.color.set(p.iron);
    if (matByName.mat_post_brass) matByName.mat_post_brass.color.set(p.brass);
    if (matByName.mat_post_rope) matByName.mat_post_rope.color.set(p.rope);
    if (matByName.mat_post_grass) matByName.mat_post_grass.color.set(p.grass);
    if (matByName.mat_lantern_ember) {
      matByName.mat_lantern_ember.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_ember, gHex, 0.28);
      setNightEmissive(matByName.mat_lantern_ember, gHex, 1.65);
    }
  });

  // 1. Primary: Stone footing plinth & corner anchor cobbles
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.postW * 1.72, L.plinthH, L.postD * 1.72, 0.030 * S,
    { segments: 2, smoothness: L.smoothness, taper: 0.86 }
  ));
  const plinthMesh = markNamedPart(makeMesh('post_stone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const cobbleOffsets = [
    [-0.145 * S, 0.048 * S, 0.135 * S, 1.15, 0.72, 0.95],
    [0.140 * S, 0.045 * S, 0.142 * S, 0.95, 0.68, 1.12],
    [-0.138 * S, 0.046 * S, -0.140 * S, 1.05, 0.70, 0.92],
    [0.148 * S, 0.044 * S, -0.132 * S, 0.92, 0.65, 1.08]
  ];
  for (let i = 0; i < cobbleOffsets.length; i++) {
    const [cx, cy, cz, sx, sy, sz] = cobbleOffsets[i];
    const cobGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.068 * S, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.6, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 11 + i * 7
    })));
    const cob = makeMesh(`footing_stone_${i + 1}`, cobGeo, matStone);
    cob.position.set(cx, cy, cz);
    cob.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI, (rand() - 0.5) * 0.08);
    animGroup.add(cob);
    cobGeo.dispose();
  }

  // 2. Primary: Main tapered timber post shaft & stepped pyramid cap
  const shaftGeo = makeRoundedBox(
    L.postW, L.shaftH, L.postD, 0.024 * S,
    { segments: 2, smoothness: L.smoothness, taper: 0.93 }
  );
  const shaftMesh = markNamedPart(makeMesh('post_timber_shaft', shaftGeo, matWood));
  shaftMesh.position.set(0, L.plinthH - L.shaftEmbed + L.shaftH * 0.5, 0);
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.postW * 1.16, L.capCollarH, L.postD * 1.16, 0.014 * S,
    { segments: 2, smoothness: 2.4, taper: 0.96 }
  ));
  const capCollar = markNamedPart(makeMesh('post_cap_collar', collarGeo, matDarkWood));
  capCollar.position.set(0, L.shaftTopY + L.capCollarH * 0.5 - 0.008 * S, 0);
  animGroup.add(capCollar);
  collarGeo.dispose();

  const pyrGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.postW * 1.06, L.capPyrH, L.postD * 1.06, 0.016 * S,
    { segments: 2, smoothness: 2.5, taper: 0.30 }
  ));
  const capPyr = markNamedPart(makeMesh('post_pyramid_cap', pyrGeo, matDarkWood));
  capPyr.position.set(0, L.shaftTopY + L.capCollarH + L.capPyrH * 0.5 - 0.014 * S, 0);
  animGroup.add(capPyr);
  pyrGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.032 * S, 0.012 * S],
    [0.018 * S, 0.022 * S],
    [0.028 * S, 0.040 * S],
    [0.018 * S, 0.056 * S],
    [0, 0.064 * S]
  ], 12);
  const capFinial = markNamedPart(makeMesh('post_cap_finial', finialGeo, matBrass));
  capFinial.position.set(0, L.capTopY - 0.020 * S, 0);
  animGroup.add(capFinial);
  finialGeo.dispose();

  // 3. Secondary: Forged iron binding straps & domed rivets (all 4 faces for 360° polish)
  const bandYs = [L.plinthH + 0.14 * S, L.shaftTopY - 0.17 * S];
  const bandNames = ['iron_band_lower', 'iron_band_upper'];
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (let b = 0; b < bandYs.length; b++) {
    const by = bandYs[b];
    const tFrac = (by - (L.plinthH - L.shaftEmbed)) / L.shaftH;
    const localW = L.postW * (1 - 0.07 * tFrac);
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      localW + 0.026 * S, 0.044 * S, localW + 0.026 * S, 0.008 * S,
      { segments: 1, smoothness: 2.8 }
    ));
    const band = markNamedPart(makeMesh(bandNames[b], bandGeo, matIron));
    band.position.set(0, by, 0);
    animGroup.add(band);
    bandGeo.dispose();

    const rOff = localW * 0.5 + 0.013 * S;
    const rivetPositions = [
      ['f', 0, by, rOff],
      ['b', 0, by, -rOff],
      ['l', rOff, by, 0],
      ['r', -rOff, by, 0]
    ];
    for (const [tag, rx, ry, rz] of rivetPositions) {
      const riv = makeMesh(`band_${b + 1}_rivet_${tag}`, rivetGeo, matBrass);
      riv.position.set(rx, ry, rz);
      animGroup.add(riv);
    }
  }
  rivetGeo.dispose();

  // 4. Secondary: Hemp rope lashing wrap & rear forged iron cleat
  const ropeY0 = L.shaftTopY - 0.34 * S;
  const ropeY1 = L.shaftTopY - 0.23 * S;
  const ropeGeo = wrapRibbonOnSurface(L.postW * 0.525, ropeY0, ropeY1, {
    turns: 4.5, samples: 72, thickness: 0.015 * S, width: 0.020 * S, embed: 0.004 * S, profile: 'round'
  });
  const ropeMesh = markNamedPart(makeMesh('post_rope_wrap', ropeGeo, matRope));
  animGroup.add(ropeMesh);
  ropeGeo.dispose();

  const cleatY = L.plinthH + L.shaftH * 0.46;
  const cleatBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.075 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  const cleatBase = makeMesh('rope_cleat_base', cleatBaseGeo, matIron);
  cleatBase.position.set(0, cleatY, -(L.postD * 0.5 + 0.006 * S));
  animGroup.add(cleatBase);
  cleatBaseGeo.dispose();

  const cleatHornGeo = makeTaperedTube([
    [0, cleatY + 0.068 * S, -(L.postD * 0.5 + 0.036 * S)],
    [0, cleatY + 0.016 * S, -(L.postD * 0.5 + 0.026 * S)],
    [0, cleatY - 0.016 * S, -(L.postD * 0.5 + 0.026 * S)],
    [0, cleatY - 0.068 * S, -(L.postD * 0.5 + 0.036 * S)]
  ], [0.007 * S, 0.012 * S, 0.012 * S, 0.007 * S], 14, 8, { capEnds: true });
  const cleatHorn = markNamedPart(makeMesh('rope_cleat_horn', cleatHornGeo, matIron));
  animGroup.add(cleatHorn);
  cleatHornGeo.dispose();

  // 5. Tertiary: Carved front trail marker plaque + canvas decal
  const plaqueY = L.plinthH + L.shaftH * 0.54;
  const plaqueW = L.postW * 0.84;
  const plaqueH = 0.145 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.024 * S, 0.007 * S, 1, 2.5));
  const plaqueMesh = markNamedPart(makeMesh('post_marker_plaque', plaqueGeo, matDarkWood));
  plaqueMesh.position.set(0, plaqueY, L.postD * 0.5 + 0.008 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const nailGeo = new THREE.SphereGeometry(0.008 * S, 6, 5);
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const nail = makeMesh(`plaque_nail_${tag}`, nailGeo, matBrass);
    nail.position.set(sx * (plaqueW * 0.38), plaqueY + plaqueH * 0.34, L.postD * 0.5 + 0.021 * S);
    animGroup.add(nail);
  }
  nailGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_post_marker_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A311C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TRAIL 04', w * 0.5, h * 0.42, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('NORTH RIDGE', w * 0.5, h * 0.74, w - 36);
  }, { width: 256, height: 160, roughness: 0.58, metalness: 0.08 });
  mountSurfaceDecal('post_marker_decal', plaqueMesh, matPlaqueDecal, [plaqueW * 0.86, plaqueH * 0.80], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 6. Structure Knob: Side rail mortise stubs + iron brackets + dowel pegs
  if (railStyle !== 'bare_post') {
    const railFracs = railStyle === 'double_stub' ? [0.35, 0.67] : [0.63];
    const stubGeo = makeRoundedBox(L.stubLen, L.stubH, L.stubD, 0.012 * S, { segments: 2, smoothness: 2.3 });
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.stubH + 0.022 * S, L.stubD + 0.022 * S, 0.007 * S, 1, 2.8));
    const pegGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, L.stubD + 0.032 * S, 8);
    pegGeo.rotateX(Math.PI * 0.5);

    for (let ti = 0; ti < railFracs.length; ti++) {
      const ry = L.plinthH + L.shaftH * railFracs[ti];
      for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const stubX = sgn * (L.postW * 0.5 + L.stubLen * 0.5 - 0.034 * S);
        const stub = markNamedPart(makeMesh(`rail_stub_${ti + 1}_${sideTag}`, stubGeo, matWood));
        stub.position.set(stubX, ry, 0);
        stub.rotation.z = sgn * ((rand() - 0.5) * 0.04);
        animGroup.add(stub);

        const brk = makeMesh(`rail_bracket_${ti + 1}_${sideTag}`, bracketGeo, matIron);
        brk.position.set(sgn * (L.postW * 0.5 + 0.016 * S), ry, 0);
        animGroup.add(brk);

        const peg = makeMesh(`rail_peg_${ti + 1}_${sideTag}`, pegGeo, matDarkWood);
        peg.position.set(sgn * (L.postW * 0.5 + 0.020 * S), ry, 0);
        animGroup.add(peg);
      }
    }
    stubGeo.dispose();
    bracketGeo.dispose();
    pegGeo.dispose();
  }

  // 7. Structure Knob: Asymmetric forged lantern arm & hanging camp lantern
  if (hasLanternHook) {
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.16 * S, 0.072 * S, 0.007 * S, 1, 2.8));
    const wallPlate = markNamedPart(makeMesh('lantern_wall_plate', plateGeo, matIron));
    wallPlate.position.set(L.postW * 0.5 + 0.004 * S, L.lanternHookY - 0.04 * S, 0);
    animGroup.add(wallPlate);
    plateGeo.dispose();

    const armGeo = makeTaperedTube([
      [L.postW * 0.5 - 0.01 * S, L.lanternHookY, 0],
      [L.postW * 0.5 + 0.10 * S, L.lanternHookY + 0.045 * S, 0],
      [L.lanternX, L.lanternHookY + 0.030 * S, 0],
      [L.lanternX + 0.025 * S, L.lanternHookY - 0.012 * S, 0],
      [L.lanternX, L.lanternHookY - 0.026 * S, 0]
    ], [0.014 * S, 0.012 * S, 0.011 * S, 0.009 * S, 0.008 * S], 18, 8, { capEnds: true });
    const hookArm = markNamedPart(makeMesh('lantern_hook_arm', armGeo, matIron));
    animGroup.add(hookArm);
    armGeo.dispose();

    makeStrutBetween(
      'lantern_brace_strut',
      [L.postW * 0.5 + 0.004 * S, L.lanternHookY - 0.105 * S, 0],
      [L.postW * 0.5 + 0.14 * S, L.lanternHookY + 0.028 * S, 0],
      0.009 * S, matIron, { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );

    const ringY = L.lanternHookY - 0.040 * S;
    const hangRing = makeMesh('lantern_hang_ring', new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12), matIron);
    hangRing.position.set(L.lanternX, ringY, 0);
    animGroup.add(hangRing);

    const lanternTopY = ringY - 0.036 * S;
    makeStrutBetween(
      'lantern_bail_link',
      [L.lanternX, ringY - 0.010 * S, 0],
      [L.lanternX, lanternTopY + 0.005 * S, 0],
      0.005 * S, matIron, { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
    );

    const hoodGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 1.12, 0],
      [L.rLantern * 0.96, 0.022 * S],
      [L.rLantern * 0.58, 0.056 * S],
      [L.rLantern * 0.34, 0.072 * S],
      [0, 0.078 * S]
    ], 14);
    const hoodMesh = markNamedPart(makeMesh('lantern_hood', hoodGeo, matBrass));
    hoodMesh.position.set(L.lanternX, lanternTopY - 0.074 * S, 0);
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    const glassH = 0.135 * S;
    const glassBotY = lanternTopY - 0.074 * S - glassH;
    const baseGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.65, 0],
      [L.rLantern * 0.98, 0.018 * S],
      [L.rLantern * 0.92, 0.034 * S],
      [0, 0.034 * S]
    ], 14);
    const baseMesh = markNamedPart(makeMesh('lantern_base', baseGeo, matBrass));
    baseMesh.position.set(L.lanternX, glassBotY - 0.026 * S, 0);
    animGroup.add(baseMesh);
    baseGeo.dispose();

    const glassGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.72, 0],
      [L.rLantern * 0.86, glassH * 0.45],
      [L.rLantern * 0.78, glassH],
      [0, glassH]
    ], 14);
    const glassMesh = markNamedPart(makeMesh('lantern_glass', glassGeo, matGlass, false));
    glassMesh.position.set(L.lanternX, glassBotY, 0);
    animGroup.add(glassMesh);
    glassGeo.dispose();

    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    const emberMesh = markNamedPart(makeMesh('lantern_ember_core', emberGeo, matEmber, false));
    emberMesh.position.set(L.lanternX, glassBotY + glassH * 0.48, 0);
    emberMesh.scale.set(0.85, 1.35, 0.85);
    animGroup.add(emberMesh);
    emberGeo.dispose();

    for (let ci = 0; ci < 4; ci++) {
      const ang = (ci * Math.PI * 0.5) + Math.PI * 0.25;
      const cx = L.lanternX + Math.cos(ang) * L.rLantern * 0.94;
      const cz = Math.sin(ang) * L.rLantern * 0.94;
      makeStrutBetween(
        `lantern_cage_bar_${ci + 1}`,
        [cx, glassBotY + 0.004 * S, cz],
        [cx, glassBotY + glassH - 0.004 * S, cz],
        0.0045 * S, matIron, { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }

  // 8. Grounding: Stylized grass tufts nestled against stone plinth
  const tuftCoords = [
    [-0.175 * S, 0, 0.105 * S, 0.4],
    [0.165 * S, 0, -0.115 * S, 2.3]
  ];
  for (let gi = 0; gi < tuftCoords.length; gi++) {
    const [gx, gy, gz, gRot] = tuftCoords[gi];
    const tuft = makeGroundFoliageClump(`post_grass_tuft_${gi + 1}`, matGrass, {
      blades: 5, width: 0.034 * S, height: 0.11 * S, tiltDeg: 26
    });
    tuft.position.set(gx, gy, gz);
    tuft.rotation.y = gRot;
    animGroup.add(tuft);
  }

  // 9. Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, L.capTopY + 0.044 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('wall_mount', animGroup, [0, plaqueY, L.postD * 0.5 + 0.022 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_fence_post_main',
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