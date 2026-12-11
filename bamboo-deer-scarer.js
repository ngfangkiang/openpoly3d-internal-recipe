// Asset: bamboo_deer_scarer | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Traditional Japanese Shishi-Odoshi bamboo water-tipping deer scarer with stone tsukubai basin,
// articulated rocker arm (lever_pivot), water spout, mossy garden rocks, and optional stone toro lantern.

export const meta = {
  id: 'bamboo_deer_scarer',
  name: 'Bamboo Deer Scarer',
  pack: 'feudal_japan',
  archetype: 'nature_structure',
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
  affordances: ['placeable_floor', 'garden_water_feature', 'kinetic_rocker', 'night_lantern'],
  sceneTags: ['feudal_japan', 'zen', 'garden', 'bamboo', 'shishi_odoshi', 'fountain', 'diorama', 'vinyl_chibi'],
  region: ['east_asia', 'japan'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front garden plinth approach for placing stepping lanterns or small offerings',
    interior_socket: 'Center of stone water basin surface for floating blossoms or water ripple VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'fresh_bamboo',
      options: ['fresh_bamboo', 'aged_cedar', 'autumn_maple']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    basinWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.85,
      max: 1.25,
      step: 0.05
    },
    hasLanternAndMaple: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tipAmount: {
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
      label: 'Fresh Zen Garden',
      values: { colorway: 'fresh_bamboo', accentColor: '', basinWidth: 1.05, hasLanternAndMaple: true, tipAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimalist Cedar Basin',
      values: { colorway: 'aged_cedar', accentColor: '', basinWidth: 0.85, hasLanternAndMaple: false, tipAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Autumn Shrine',
      values: { colorway: 'autumn_maple', accentColor: '', basinWidth: 1.25, hasLanternAndMaple: true, tipAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern Lit Clack',
      values: { colorway: 'aged_cedar', accentColor: '#FF9E2C', basinWidth: 1.10, hasLanternAndMaple: true, tipAmount: 0.9, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Open Watercourse',
      values: { colorway: 'fresh_bamboo', accentColor: '#4ADE80', basinWidth: 1.15, hasLanternAndMaple: false, tipAmount: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'japanese_stone_lantern',
    'zen_koi_pond_bridge',
    'bamboo_garden_fence',
    'japanese_maple_tree'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeSmoothBlob, makeTaperedTube, makeStrutBetween,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['fresh_bamboo', 'aged_cedar', 'autumn_maple'], 'fresh_bamboo');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const basinWidth = clamp(options.basinWidth, 0.85, 1.25, 1.05);
  const hasLanternAndMaple = options.hasLanternAndMaple !== undefined ? Boolean(options.hasLanternAndMaple) : true;
  const tipAmount = clamp(options.tipAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, basinWidth, hasLanternAndMaple, tipAmount, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    fresh_bamboo: {
      bamboo: '#6FA34B', bambooInner: '#D8C78E', stone: '#767D84', darkStone: '#535A61',
      gravel: '#C9C4B8', moss: '#4A8E3F', foliage: '#3C7E44', water: '#5FC3D4', glow: '#FF9E2C'
    },
    aged_cedar: {
      bamboo: '#A98A4E', bambooInner: '#DFC999', stone: '#686E75', darkStone: '#494F56',
      gravel: '#BDB7AA', moss: '#4F7F3E', foliage: '#5D8A45', water: '#58B6C8', glow: '#FFAE38'
    },
    autumn_maple: {
      bamboo: '#8F9B4A', bambooInner: '#DCC995', stone: '#73767C', darkStone: '#4E5157',
      gravel: '#C5BCB0', moss: '#58823A', foliage: '#C94434', water: '#62BDD0', glow: '#FF922E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.fresh_bamboo;
  const glowHex = resolveHex(accentColor, pal.glow);

  const plinthW = basinWidth * S;
  const plinthD = 1.02 * S;
  const plinthH = 0.11 * S;
  const gravelTopY = plinthH + 0.014 * S;

  const basinX = 0;
  const basinZ = 0.21 * S;
  const rBasin = Math.min(0.245 * S, plinthW * 0.27);
  const basinH = 0.17 * S;
  const basinTopY = gravelTopY + basinH - 0.016 * S;

  const axleX = 0;
  const axleZ = -0.05 * S;
  const axleY = gravelTopY + 0.36 * S;
  const postSpreadX = 0.135 * S;
  const rPost = 0.026 * S;
  const rAxle = 0.012 * S;

  const rArm = 0.036 * S;
  const armFrontLen = 0.28 * S;
  const armRearLen = 0.23 * S;
  const tiltRad = (-0.24 + tipAmount * 0.56);

  const spoutPostX = 0;
  const spoutPostZ = -0.34 * S;
  const spoutPostH = 0.72 * S;
  const spoutPipeY = gravelTopY + 0.61 * S;
  const rSpout = 0.024 * S;
  const spoutEndZ = axleZ + armFrontLen * 0.74;

  const L = strictLayout({
    S, plinthW, plinthD, plinthH, gravelTopY,
    basinX, basinZ, rBasin, basinH, basinTopY,
    axleX, axleZ, axleY, postSpreadX, rPost, rAxle,
    rArm, armFrontLen, armRearLen, tiltRad,
    spoutPostX, spoutPostZ, spoutPostH, spoutPipeY, rSpout, spoutEndZ
  });

  const matStone = makeMat('mat_garden_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matDarkStone = makeMat('mat_garden_dark_stone', 'stone_mineral', {
    color: pal.darkStone, roughness: 0.84, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matGravel = makeMat('mat_garden_gravel', 'stone_mineral', {
    color: pal.gravel, roughness: 0.90, metalness: 0.01
  });
  const matBamboo = makeMat('mat_bamboo_culm', 'wood_natural', {
    color: pal.bamboo, roughness: 0.44, metalness: 0.04, weathering: 'subtle'
  });
  const matBambooInner = makeMat('mat_bamboo_inner', 'wood_natural', {
    color: pal.bambooInner, roughness: 0.72, metalness: 0.02
  });
  const matTwine = makeMat('mat_hemp_twine', 'cloth_accent', {
    color: '#2B2622', roughness: 0.84, metalness: 0.02, microKind: 'woven_basket'
  });
  const matBrass = makeMat('mat_brass_pin', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matMoss = makeMat('mat_garden_moss', 'primary_surface', {
    color: pal.moss, roughness: 0.86, metalness: 0.02
  });
  const matFoliage = makeMat('mat_garden_foliage', 'primary_surface', {
    color: pal.foliage, roughness: 0.74, metalness: 0.02
  });
  const matWater = makeMat('mat_water_surface', 'glass_clear', {
    color: pal.water, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.78, depthWrite: false
  });
  registerMaterialEffect(matWater, { pulseHz: 0.45, pulseAmpRange: [0.0, 0.06] });

  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.04,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.fresh_bamboo;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bamboo_culm) matByName.mat_bamboo_culm.color.set(p.bamboo);
    if (matByName.mat_bamboo_inner) matByName.mat_bamboo_inner.color.set(p.bambooInner);
    if (matByName.mat_garden_stone) matByName.mat_garden_stone.color.set(p.stone);
    if (matByName.mat_garden_dark_stone) matByName.mat_garden_dark_stone.color.set(p.darkStone);
    if (matByName.mat_garden_gravel) matByName.mat_garden_gravel.color.set(p.gravel);
    if (matByName.mat_garden_moss) matByName.mat_garden_moss.color.set(p.moss);
    if (matByName.mat_garden_foliage) matByName.mat_garden_foliage.color.set(p.foliage);
    if (matByName.mat_water_surface) matByName.mat_water_surface.color.set(p.water);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.45);
    }
  });

  const makeBambooCulmGeo = (length, rOuter, nodes = 2, hollowTop = false) => {
    const pts = [[0, 0], [rOuter * 0.96, 0], [rOuter * 1.02, length * 0.03]];
    for (let n = 1; n <= nodes; n++) {
      const yN = (n / (nodes + 1)) * length;
      pts.push([rOuter * 0.98, yN - 0.012 * S]);
      pts.push([rOuter * 1.15, yN]);
      pts.push([rOuter * 0.98, yN + 0.012 * S]);
    }
    if (hollowTop) {
      pts.push([rOuter * 1.01, length - 0.008 * S]);
      pts.push([rOuter * 0.95, length]);
      pts.push([rOuter * 0.72, length]);
      pts.push([rOuter * 0.68, length - 0.045 * S]);
      pts.push([0, length - 0.045 * S]);
    } else {
      pts.push([rOuter * 0.98, length - 0.006 * S]);
      pts.push([rOuter * 0.84, length]);
      pts.push([0, length]);
    }
    return makeLatheProfile(pts, 14);
  };

  // 1. Stepped Stone Garden Plinth & Zen Gravel Bed
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 2, 2.35, 0.96);
  const plinthMesh = markNamedPart(makeMesh('garden_stone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const gravelGeo = makeRoundedBox(L.plinthW - 0.08 * S, 0.032 * S, L.plinthD - 0.08 * S, 0.014 * S, 2, 2.4);
  const gravelMesh = markNamedPart(makeMesh('zen_gravel_bed', gravelGeo, matGravel));
  gravelMesh.position.set(0, L.gravelTopY - 0.016 * S, 0);
  animGroup.add(gravelMesh);
  gravelGeo.dispose();

  // Front Temple Crest Plaque (512px East Asian Wadang Motif)
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.068 * S, 0.028 * S, 0.008 * S, 1, 2.5));
  const plaqueMesh = markNamedPart(makeMesh('garden_crest_plaque', plaqueGeo, matDarkStone));
  plaqueMesh.position.set(0, L.plinthH * 0.52, L.plinthD * 0.5 + 0.004 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matMotifDecal = makeCanvasDecal('mat_wadang_crest', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: '#3E434A', primaryColor: '#D4A24C', accentColor: pal.bamboo
    });
  }, { width: 512, height: 512, roughness: 0.36, metalness: 0.22, clipCircle: true });
  mountSurfaceDecal('garden_plaque_crest', plaqueMesh, matMotifDecal, [0.056 * S, 0.056 * S], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 2. Hollow Carved Stone Water Basin (Tsukubai) + Water + Pebbles
  const basinProfile = [
    [0, 0],
    [L.rBasin * 0.78, 0],
    [L.rBasin * 0.96, L.basinH * 0.34],
    [L.rBasin * 1.04, L.basinH * 0.78],
    [L.rBasin * 0.98, L.basinH],
    [L.rBasin * 0.80, L.basinH],
    [L.rBasin * 0.74, L.basinH * 0.86],
    [L.rBasin * 0.66, L.basinH * 0.30],
    [0, L.basinH * 0.26]
  ];
  const basinGeo = makeLatheProfile(basinProfile, 18);
  const basinMesh = markNamedPart(makeMesh('stone_water_basin', basinGeo, matDarkStone));
  basinMesh.position.set(L.basinX, L.gravelTopY - 0.016 * S, L.basinZ);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  const waterY = L.basinTopY - 0.026 * S;
  const waterGeo = makeLatheProfile([
    [0, 0], [L.rBasin * 0.75, 0], [L.rBasin * 0.76, 0.008 * S], [0, 0.008 * S]
  ], 18);
  const waterMesh = markNamedPart(makeMesh('basin_water_surface', waterGeo, matWater, false));
  waterMesh.position.set(L.basinX, waterY, L.basinZ);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  const pebbleGeo = makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.58, scaleZ: 1.0, seed: 11 });
  for (const [pi, px, pz, pr] of [[1, -0.055, -0.02, 0.4], [2, 0.05, 0.04, 1.3], [3, -0.01, 0.07, 2.2]]) {
    const peb = makeMesh(`basin_pebble_${pi}`, pebbleGeo, matStone);
    peb.position.set(L.basinX + px * S, L.gravelTopY + L.basinH * 0.24, L.basinZ + pz * S);
    peb.rotation.y = pr;
    animGroup.add(peb);
  }
  pebbleGeo.dispose();

  // Bamboo Water Ladle (Hishaku) resting cleanly on the right rim of the basin
  const ladleHandleGeo = makeBambooCulmGeo(0.28 * S, 0.008 * S, 1, false);
  const ladleHandle = makeMesh('bamboo_ladle_handle', ladleHandleGeo, matBamboo);
  ladleHandle.position.set(L.basinX + L.rBasin * 0.58, L.basinTopY + 0.008 * S, L.basinZ - 0.10 * S);
  ladleHandle.rotation.set(Math.PI * 0.5, 0.12, 0);
  animGroup.add(ladleHandle);
  ladleHandleGeo.dispose();

  const ladleCupGeo = makeBambooCulmGeo(0.055 * S, 0.028 * S, 0, true);
  const ladleCup = markNamedPart(makeMesh('bamboo_ladle_cup', ladleCupGeo, matBamboo));
  ladleCup.position.set(L.basinX + L.rBasin * 0.56, L.basinTopY - 0.006 * S, L.basinZ + 0.14 * S);
  animGroup.add(ladleCup);
  ladleCupGeo.dispose();

  // 3. Twin Bamboo Support Posts, Hemp Lashings & Crossbar Axle
  const postH = (L.axleY - L.gravelTopY) + 0.095 * S;
  const supportPostGeo = makeBambooCulmGeo(postH, L.rPost, 2, false);
  const twineRingGeo = makeTaperedTube(
    Array.from({ length: 12 }, (_, i) => {
      const a = (i / 12) * Math.PI * 2;
      return [Math.cos(a) * (L.rPost + 0.006 * S), 0, Math.sin(a) * (L.rPost + 0.006 * S)];
    }),
    0.007 * S, 14, 6, { closed: true, profile: 'strap' }
  );

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const post = markNamedPart(makeMesh(`support_post_${tag}`, supportPostGeo, matBamboo));
    post.position.set(sgn * L.postSpreadX, L.gravelTopY - 0.018 * S, L.axleZ);
    post.rotation.z = -sgn * 0.035;
    animGroup.add(post);

    const wrap = makeMesh(`support_twine_${tag}`, twineRingGeo, matTwine);
    wrap.position.set(sgn * L.postSpreadX, L.axleY - 0.022 * S, L.axleZ);
    animGroup.add(wrap);

    const capPin = makeMesh(`axle_cap_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.032 * S, 0.032 * S, 0.006 * S, 1, 2.5)), matBrass);
    capPin.position.set(sgn * (L.postSpreadX + 0.032 * S), L.axleY, L.axleZ);
    animGroup.add(capPin);
  }
  supportPostGeo.dispose();
  twineRingGeo.dispose();

  makeStrutBetween(
    'rocker_axle_pin',
    [-L.postSpreadX - 0.036 * S, L.axleY, L.axleZ],
    [L.postSpreadX + 0.036 * S, L.axleY, L.axleZ],
    L.rAxle, matBambooInner, { parent: animGroup, embed: 0.004 * S, radialSeg: 10 }
  );

  // 4. Articulated Bamboo Rocker Arm (Zeroed Rest Pose lever_pivot -> lever_tilt_offset)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.axleX, L.axleY, L.axleZ], {
    role: 'rocker_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-24, 34] },
    defaultOpenRatio: tipAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_tilt_offset', { rot: [L.tiltRad, 0, 0] });

  const totalArmLen = L.armFrontLen + L.armRearLen;
  const armGeo = makeBambooCulmGeo(totalArmLen, L.rArm, 3, true);
  const armMesh = markNamedPart(makeMesh('rocker_bamboo_arm', armGeo, matBamboo));
  armMesh.rotation.x = Math.PI * 0.5;
  armMesh.position.set(0, 0, -L.armRearLen);
  leverOffset.add(armMesh);
  armGeo.dispose();

  const innerMouthGeo = makeLatheProfile([
    [0, 0], [L.rArm * 0.68, 0], [L.rArm * 0.70, 0.035 * S], [0, 0.035 * S]
  ], 12);
  const innerMouth = makeMesh('rocker_hollow_pith', innerMouthGeo, matBambooInner);
  innerMouth.rotation.x = Math.PI * 0.5;
  innerMouth.position.set(0, 0, L.armFrontLen - 0.042 * S);
  leverOffset.add(innerMouth);
  innerMouthGeo.dispose();

  const scoopGeo = makeRoundedBox(L.rArm * 1.55, 0.012 * S, 0.075 * S, 0.004 * S, 1, 2.6);
  const scoopLip = makeMesh('rocker_scoop_lip', scoopGeo, matBamboo);
  scoopLip.position.set(0, -L.rArm * 0.72, L.armFrontLen + 0.022 * S);
  scoopLip.rotation.x = 0.14;
  leverOffset.add(scoopLip);
  scoopGeo.dispose();

  const armBandGeo = makeTaperedTube(
    Array.from({ length: 14 }, (_, i) => {
      const a = (i / 14) * Math.PI * 2;
      return [Math.cos(a) * (L.rArm + 0.005 * S), Math.sin(a) * (L.rArm + 0.005 * S), 0];
    }),
    0.006 * S, 16, 6, { closed: true, profile: 'strap' }
  );
  for (const [bi, bz] of [[1, -0.055 * S], [2, 0.055 * S], [3, -L.armRearLen + 0.04 * S]]) {
    const band = makeMesh(`rocker_twine_band_${bi}`, armBandGeo, matTwine);
    band.position.set(0, 0, bz);
    leverOffset.add(band);
  }
  armBandGeo.dispose();

  // 5. Rear Bamboo Water Spout (Kakehi) & Water Stream
  const spoutPostGeo = makeBambooCulmGeo(L.spoutPostH, L.rPost * 1.18, 3, false);
  const spoutPost = markNamedPart(makeMesh('kakehi_supply_post', spoutPostGeo, matBamboo));
  spoutPost.position.set(L.spoutPostX, L.gravelTopY - 0.02 * S, L.spoutPostZ);
  animGroup.add(spoutPost);
  spoutPostGeo.dispose();

  const spoutLen = L.spoutEndZ - L.spoutPostZ + 0.04 * S;
  const spoutPipeGeo = makeBambooCulmGeo(spoutLen, L.rSpout, 2, true);
  const spoutPipe = markNamedPart(makeMesh('kakehi_water_spout', spoutPipeGeo, matBamboo));
  spoutPipe.rotation.x = Math.PI * 0.5 + 0.12;
  spoutPipe.position.set(L.spoutPostX, L.spoutPipeY, L.spoutPostZ - 0.02 * S);
  animGroup.add(spoutPipe);
  spoutPipeGeo.dispose();

  makeStrutBetween(
    'kakehi_brace_strut',
    [L.spoutPostX, L.gravelTopY + 0.34 * S, L.spoutPostZ],
    [L.spoutPostX, L.spoutPipeY - 0.03 * S, L.spoutPostZ + spoutLen * 0.48],
    0.015 * S, matBamboo, { parent: animGroup, embed: 0.018 * S, radialSeg: 8 }
  );

  const spoutTieGeo = makeTaperedTube(
    Array.from({ length: 12 }, (_, i) => {
      const a = (i / 12) * Math.PI * 2;
      return [Math.cos(a) * (L.rPost * 1.24 + 0.006 * S), 0, Math.sin(a) * (L.rPost * 1.24 + 0.006 * S)];
    }),
    0.008 * S, 14, 6, { closed: true, profile: 'strap' }
  );
  const spoutTie = makeMesh('kakehi_twine_lashing', spoutTieGeo, matTwine);
  spoutTie.position.set(L.spoutPostX, L.spoutPipeY - 0.006 * S, L.spoutPostZ);
  animGroup.add(spoutTie);
  spoutTieGeo.dispose();

  const spoutMouthY = L.spoutPipeY - Math.sin(0.12) * spoutLen;
  const streamTargetY = tipAmount > 0.45 ? waterY + 0.01 * S : L.axleY + Math.sin(0.24) * (L.armFrontLen * 0.72);
  const waterStreamGeo = makeTaperedTube(
    [
      [0, spoutMouthY - 0.005 * S, L.spoutEndZ],
      [0, (spoutMouthY + streamTargetY) * 0.5 + 0.02 * S, L.spoutEndZ + 0.022 * S],
      [0, streamTargetY, L.spoutEndZ + 0.034 * S]
    ],
    [0.011 * S, 0.009 * S, 0.007 * S], 12, 8, { profile: 'round' }
  );
  const waterStream = markNamedPart(makeMesh('kakehi_water_stream', waterStreamGeo, matWater, false));
  animGroup.add(waterStream);
  waterStreamGeo.dispose();

  // 6. Striking Stone (Uchi-ishi) & Mossy Garden Boulders
  const strikeRestY = L.axleY - Math.sin(0.24) * (L.armRearLen * 0.80) - L.rArm;
  const strikeH = Math.max(0.12 * S, strikeRestY - L.gravelTopY + 0.018 * S);
  const strikeGeo = makeSmoothBlob(0.088 * S, {
    wSeg: 10, hSeg: 8, amp: 0.09, freq: 2.6, scaleX: 1.15, scaleY: (strikeH / (0.176 * S)), scaleZ: 0.92, seed: 23
  });
  const strikingStone = markNamedPart(makeMesh('striking_stone', strikeGeo, matDarkStone));
  strikingStone.position.set(0, L.gravelTopY + strikeH * 0.44, L.axleZ - L.armRearLen * 0.78);
  animGroup.add(strikingStone);
  strikeGeo.dispose();

  const boulderDefs = [
    [1, -L.plinthW * 0.31, L.basinZ - 0.02 * S, 0.115 * S, 1.18, 0.78, 1.02, 31],
    [2, L.plinthW * 0.32, L.basinZ + 0.06 * S, 0.095 * S, 1.12, 0.72, 0.96, 37],
    [3, -L.plinthW * 0.28, -0.25 * S, 0.105 * S, 1.08, 0.86, 1.05, 43]
  ];
  for (const [bi, bx, bz, br, sx, sy, sz, bSeed] of boulderDefs) {
    const bGeo = makeFaceted(makeSmoothBlob(br, { wSeg: 9, hSeg: 7, amp: 0.12, freq: 2.8, scaleX: sx, scaleY: sy, scaleZ: sz, seed: bSeed }));
    const rock = makeMesh(`garden_boulder_${bi}`, bakeConvexEdgeHighlight(bGeo, 0.12), bi === 2 ? matDarkStone : matStone);
    rock.position.set(bx, L.gravelTopY + br * sy * 0.62, bz);
    rock.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI * 2, (rand() - 0.5) * 0.08);
    animGroup.add(rock);
  }

  const mossGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 7, amp: 0.14, scaleX: 1.35, scaleY: 0.46, scaleZ: 1.05, seed: 53 });
  for (const [mi, mx, my, mz] of [
    [1, -L.plinthW * 0.29, L.gravelTopY + 0.095 * S, L.basinZ - 0.01 * S],
    [2, -L.rBasin * 0.72, L.basinTopY - 0.01 * S, L.basinZ - 0.08 * S],
    [3, L.plinthW * 0.24, L.gravelTopY + 0.028 * S, -0.14 * S]
  ]) {
    const moss = makeMesh(`garden_moss_pad_${mi}`, mossGeo, matMoss);
    moss.position.set(mx, my, mz);
    moss.rotation.y = mi * 1.1;
    animGroup.add(moss);
  }
  mossGeo.dispose();

  // 7. Hero Asymmetric Japanese Stone Lantern (Toro) & Foliage Cluster
  if (hasLanternAndMaple) {
    const lanX = L.plinthW * 0.30;
    const lanZ = -0.24 * S;

    const lanBaseGeo = makeLatheProfile([
      [0, 0], [0.105 * S, 0], [0.112 * S, 0.035 * S], [0.072 * S, 0.065 * S],
      [0.056 * S, 0.22 * S], [0.092 * S, 0.255 * S], [0.096 * S, 0.285 * S], [0, 0.285 * S]
    ], 10);
    const lanBase = markNamedPart(makeMesh('toro_lantern_pedestal', lanBaseGeo, matStone));
    lanBase.position.set(lanX, L.gravelTopY - 0.015 * S, lanZ);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const fireboxY = L.gravelTopY + 0.335 * S;
    const fireboxGeo = makeRecessedPanel(0.135 * S, 0.13 * S, 0.135 * S, 0.026 * S, 0.045 * S, 0.008 * S);
    const firebox = markNamedPart(makeMesh('toro_lantern_firebox', fireboxGeo, matStone));
    firebox.position.set(lanX, fireboxY, lanZ);
    animGroup.add(firebox);
    fireboxGeo.dispose();

    const lanCoreGeo = makeRoundedBox(0.082 * S, 0.088 * S, 0.082 * S, 0.012 * S, 1, 2.5);
    const lanCore = markNamedPart(makeMesh('toro_lantern_glow_core', lanCoreGeo, matGlow, false));
    lanCore.position.set(lanX, fireboxY, lanZ);
    animGroup.add(lanCore);
    lanCoreGeo.dispose();

    const lanRoofGeo = makeLatheProfile([
      [0, 0], [0.165 * S, 0], [0.175 * S, 0.018 * S], [0.115 * S, 0.068 * S],
      [0.045 * S, 0.105 * S], [0.028 * S, 0.128 * S], [0.036 * S, 0.148 * S],
      [0.016 * S, 0.178 * S], [0, 0.195 * S]
    ], 6);
    const lanRoof = markNamedPart(makeMesh('toro_lantern_roof', lanRoofGeo, matDarkStone));
    lanRoof.position.set(lanX, fireboxY + 0.062 * S, lanZ);
    lanRoof.rotation.y = Math.PI / 6;
    animGroup.add(lanRoof);
    lanRoofGeo.dispose();

    // Opposite-side young bamboo shoots & sculpted foliage cloud puffs
    const shootGeo = makeBambooCulmGeo(0.46 * S, 0.015 * S, 2, false);
    const shoot1 = makeMesh('accent_bamboo_shoot_1', shootGeo, matBamboo);
    shoot1.position.set(-L.plinthW * 0.34, L.gravelTopY - 0.015 * S, -0.30 * S);
    shoot1.rotation.set(0.06, 0.2, 0.08);
    animGroup.add(shoot1);
    shootGeo.dispose();

    const leafPuffGeo = makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.32, scaleY: 0.68, scaleZ: 1.15, seed: 67 });
    for (const [li, lx, ly, lz, ls] of [
      [1, -L.plinthW * 0.33, L.gravelTopY + 0.44 * S, -0.28 * S, 1.0],
      [2, -L.plinthW * 0.25, L.gravelTopY + 0.37 * S, -0.34 * S, 0.82]
    ]) {
      const puff = makeMesh(`accent_foliage_puff_${li}`, leafPuffGeo, matFoliage);
      puff.position.set(lx, ly, lz);
      puff.scale.setScalar(ls);
      animGroup.add(puff);
    }
    leafPuffGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.46], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [L.basinX, waterY + 0.01 * S, L.basinZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_shishi_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(armMesh, {
    name: 'col_shishi_rocker',
    type: 'box',
    parentNode: leverOffset,
    layer: 'mechanism'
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