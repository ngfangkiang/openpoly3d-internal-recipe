// Asset: lunchbox_metal | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: #11 interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'lunchbox_metal',
  name: 'Retro Metal Lunchbox',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway', 'interactive_prop'],
  sceneTags: ['retro', 'lunchbox', 'metal', 'tin', 'container', 'prop', 'vintage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lunchbox cavity for thermos, snacks, or small pickup props',
    top_stack: 'Top crown of closed lid for stacking small items'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_diner',
      options: ['crimson_diner', 'cobalt_astro', 'mint_vintage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.38,
      min: 0.30,
      max: 0.48,
      step: 0.02
    },
    hasLunchContents: {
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
      label: 'Crimson Diner Lunchbox',
      values: { colorway: 'crimson_diner', accentColor: '', boxWidth: 0.38, hasLunchContents: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Tin',
      values: { colorway: 'mint_vintage', accentColor: '', boxWidth: 0.30, hasLunchContents: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Astro Lunchbox',
      values: { colorway: 'cobalt_astro', accentColor: '', boxWidth: 0.48, hasLunchContents: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Luminous Night Edition',
      values: { colorway: 'cobalt_astro', accentColor: '#00E5FF', boxWidth: 0.40, hasLunchContents: true, openAmount: 0.50, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Retro Case',
      values: { colorway: 'mint_vintage', accentColor: '#FF9E2C', boxWidth: 0.44, hasLunchContents: false, openAmount: 0.35, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'retro_steel_thermos',
    'vintage_enamel_mug',
    'retro_desk_radio',
    'tin_picnic_cooler'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_diner', 'cobalt_astro', 'mint_vintage'], 'crimson_diner');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.30, 0.48, 0.38);
  const hasLunchContents = options.hasLunchContents !== undefined ? Boolean(options.hasLunchContents) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasLunchContents, openAmount, nightMode, scale: scaleVal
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
    crimson_diner: {
      body: '#C93B4B',
      bodyTrim: '#F5E9D3',
      chrome: '#C8D3DF',
      darkMetal: '#3A414A',
      grip: '#2B3038',
      thermos: '#2F6FD6',
      accent: '#FF9E2C'
    },
    cobalt_astro: {
      body: '#2C63B8',
      bodyTrim: '#E6F0FA',
      chrome: '#CFD8E3',
      darkMetal: '#323A46',
      grip: '#242B35',
      thermos: '#D94B4B',
      accent: '#00E5FF'
    },
    mint_vintage: {
      body: '#4FA389',
      bodyTrim: '#FFF6E5',
      chrome: '#C5D0DA',
      darkMetal: '#3E464D',
      grip: '#5A3A22',
      thermos: '#E59A38',
      accent: '#FF5E7E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_diner;
  const glowHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const baseW = boxWidth * S;
  const baseH = 0.145 * S;
  const baseD = 0.235 * S;
  const footH = 0.014 * S;
  const wallT = 0.016 * S;
  const cavityDepth = baseH * 0.80;
  const cavityFloorY = footH + baseH - cavityDepth;
  const linerTopY = cavityFloorY + 0.008 * S;
  const innerW = baseW - wallT * 2 - 0.010 * S;
  const innerD = baseD - wallT * 2 - 0.010 * S;
  const lidH = 0.044 * S;
  const archH = 0.046 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const handleHalfW = Math.min(0.068 * S, baseW * 0.21);
  const handleH = 0.056 * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallT, cavityDepth, cavityFloorY, linerTopY,
    innerW, innerD, lidH, archH, lidHingeY, lidHingeZ, handleHalfW, handleH, smoothness
  });

  const matEnamel = makeMat('mat_lunchbox_enamel', 'primary_surface', {
    color: pal.body, roughness: 0.34, metalness: 0.44, hdrMetalness: 0.72,
    microKind: 'panel_lines', weathering: 'subtle', aoMode: 'warm'
  });
  const matTrimEnamel = makeMat('mat_lunchbox_trim', 'secondary_trim', {
    color: pal.bodyTrim, roughness: 0.42, metalness: 0.08, hdrMetalness: 0.18
  });
  const matChrome = makeMat('mat_lunchbox_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matDarkMetal = makeMat('mat_lunchbox_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82
  });
  const matRubber = makeMat('mat_lunchbox_rubber', 'secondary_trim', {
    color: pal.grip, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matGrip = makeMat('mat_lunchbox_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.48, metalness: 0.04, microKind: 'knurled_grip'
  });
  const matGlow = makeMat('mat_lunchbox_badge_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matThermos = makeMat('mat_thermos_body', 'primary_surface', {
    color: pal.thermos, roughness: 0.32, metalness: 0.46, hdrMetalness: 0.78
  });
  const matBread = makeMat('mat_sandwich_bread', 'wood_natural', {
    color: '#D8A366', roughness: 0.86, metalness: 0.02
  });
  const matLettuce = makeMat('mat_sandwich_lettuce', 'cloth_accent', {
    color: '#58A846', roughness: 0.68, metalness: 0.02
  });
  const matCheese = makeMat('mat_sandwich_cheese', 'cloth_accent', {
    color: '#F2B83B', roughness: 0.54, metalness: 0.02
  });
  const matApple = makeMat('mat_lunch_apple', 'organic_skin', {
    color: '#D9383A', roughness: 0.16, metalness: 0.06
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_diner;
    const gHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_lunchbox_enamel) matByName.mat_lunchbox_enamel.color.set(p.body);
    if (matByName.mat_lunchbox_trim) matByName.mat_lunchbox_trim.color.set(p.bodyTrim);
    if (matByName.mat_lunchbox_chrome) matByName.mat_lunchbox_chrome.color.set(p.chrome);
    if (matByName.mat_lunchbox_dark_metal) matByName.mat_lunchbox_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_lunchbox_rubber) matByName.mat_lunchbox_rubber.color.set(p.grip);
    if (matByName.mat_lunchbox_grip) matByName.mat_lunchbox_grip.color.set(p.grip);
    if (matByName.mat_thermos_body) matByName.mat_thermos_body.color.set(p.thermos);
    if (matByName.mat_lunchbox_badge_glow) {
      matByName.mat_lunchbox_badge_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lunchbox_badge_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_lunchbox_badge_glow, gHex, 1.35);
    }
  });

  // 1. Primary Lower Pan (True Hollow Cavity)
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.008 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('lunchbox_base_pan', baseGeo, matEnamel));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Cream Enamel Interior Liner
  const linerGeo = makeRoundedBox(L.innerW, 0.006 * S, L.innerD, 0.002 * S, 1, 2.6);
  const linerMesh = markNamedPart(makeMesh('lunchbox_inner_liner', linerGeo, matTrimEnamel));
  linerMesh.position.set(0, L.cavityFloorY + 0.005 * S, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  // 2. Four Rubber Feet + Corner Bumper Guards + Rim Beading
  const footGeo = makeRoundedBox(0.042 * S, L.footH + 0.004 * S, 0.042 * S, 0.007 * S, 2, 2.3);
  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.baseH * 0.88, 0.028 * S, 0.007 * S, 2, L.smoothness));
  const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`lunchbox_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.036 * S), (L.footH + 0.004 * S) * 0.5, sz * (L.baseD * 0.5 - 0.034 * S));
      animGroup.add(foot);

      const guard = makeMesh(`lunchbox_corner_guard_${tag}`, cornerGuardGeo, matChrome);
      guard.position.set(sx * (L.baseW * 0.5 - 0.006 * S), L.footH + L.baseH * 0.48, sz * (L.baseD * 0.5 - 0.006 * S));
      animGroup.add(guard);

      const rivet = makeMesh(`lunchbox_corner_rivet_${tag}`, rivetGeo, matDarkMetal);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.004 * S), L.footH + L.baseH * 0.80, sz * (L.baseD * 0.5 + 0.007 * S));
      animGroup.add(rivet);
    }

    // Side D-Ring Strap Loops + Anchor Plates
    const sidePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.036 * S, 0.046 * S, 0.003 * S, 1, 2.6));
    const sidePlate = makeMesh(`lunchbox_side_plate_${sx > 0 ? 'l' : 'r'}`, sidePlateGeo, matChrome);
    sidePlate.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.footH + L.baseH * 0.62, 0);
    animGroup.add(sidePlate);
    sidePlateGeo.dispose();

    const loopGeo = new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 8, 14);
    const sideLoop = makeMesh(`lunchbox_side_loop_${sx > 0 ? 'l' : 'r'}`, loopGeo, matDarkMetal);
    sideLoop.rotation.y = Math.PI * 0.5;
    sideLoop.position.set(sx * (L.baseW * 0.5 + 0.011 * S), L.footH + L.baseH * 0.54, 0);
    animGroup.add(sideLoop);
    loopGeo.dispose();
  }
  footGeo.dispose();
  cornerGuardGeo.dispose();

  // Stepped Rolled Rim Trim Around Base Upper Lip
  const rimFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.014 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.5));
  const rimLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.014 * S, L.baseD + 0.004 * S, 0.004 * S, 1, 2.5));
  for (const sz of [-1, 1]) {
    const rimFB = makeMesh(`lunchbox_rim_${sz > 0 ? 'front' : 'back'}`, rimFBGeo, matTrimEnamel);
    rimFB.position.set(0, L.lidHingeY - 0.009 * S, sz * (L.baseD * 0.5 + 0.003 * S));
    animGroup.add(rimFB);
  }
  for (const sx of [-1, 1]) {
    const rimLR = makeMesh(`lunchbox_rim_${sx > 0 ? 'left' : 'right'}`, rimLRGeo, matTrimEnamel);
    rimLR.position.set(sx * (L.baseW * 0.5 + 0.003 * S), L.lidHingeY - 0.009 * S, 0);
    animGroup.add(rimLR);
  }
  rimFBGeo.dispose();
  rimLRGeo.dispose();

  // 3. Front Chrome Clasp Catch Plate (Lower Half)
  const catchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.028 * S, 0.018 * S], [0.028 * S, 0.018 * S], [0.024 * S, -0.020 * S], [0, -0.026 * S], [-0.024 * S, -0.020 * S]],
    0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const catchPlate = markNamedPart(makeMesh('lunchbox_clasp_catch', catchGeo, matChrome));
  catchPlate.position.set(0, L.lidHingeY - 0.024 * S, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(catchPlate);
  catchGeo.dispose();

  for (const sx of [-1, 1]) {
    const cr = makeMesh(`lunchbox_clasp_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matDarkMetal);
    cr.position.set(sx * 0.016 * S, L.lidHingeY - 0.028 * S, L.baseD * 0.5 + 0.015 * S);
    animGroup.add(cr);
  }

  // 4. Twin Rear Barrel Hinges (Back-3/4 Polish)
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.032 * S, 0.008 * S, 0.002 * S, 1, 2.6));
  const hingeBarrelGeo = new THREE.CylinderGeometry(0.0075 * S, 0.0075 * S, 0.048 * S, 10);
  hingeBarrelGeo.rotateZ(Math.PI * 0.5);
  for (const [hi, hx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const leafBot = makeMesh(`lunchbox_hinge_leaf_bot_${hi}`, hingeLeafGeo, matChrome);
    leafBot.position.set(hx, L.lidHingeY - 0.022 * S, L.lidHingeZ - 0.005 * S);
    animGroup.add(leafBot);

    const barrel = markNamedPart(makeMesh(`lunchbox_hinge_barrel_${hi}`, hingeBarrelGeo, matDarkMetal));
    barrel.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.006 * S);
    animGroup.add(barrel);
  }
  hingeLeafGeo.dispose();
  hingeBarrelGeo.dispose();

  // 5. Front & Back Retro Enamel Decals (Safe Unobstructed Placement + maxWidth)
  const matFrontDecal = makeCanvasDecal('mat_lunchbox_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2430';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);

    // Retro Starburst Left
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(84, h * 0.5, 26, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(84, h * 0.5, 11, 0, Math.PI * 2);
    ctx2d.fill();

    // Retro Typography with explicit maxWidth
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LUNCHBOX', w * 0.57, h * 0.43, w * 0.62);

    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('HEAVY STEEL · EST. 1968', w * 0.57, h * 0.72, w * 0.62);
  }, { width: 512, height: 256, roughness: 0.30, metalness: 0.15 });

  mountSurfaceDecal('lunchbox_front_emblem', baseMesh, matFrontDecal, [L.baseW * 0.58, L.baseH * 0.54], {
    face: '+z',
    offsetUV: [0, -0.020 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matBackDecal = makeCanvasDecal('mat_lunchbox_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(16, 16, w - 32, 34);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NAME TAG', w * 0.5, 33, w - 48);

    ctx2d.strokeStyle = '#8E99A8';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(28, 76);
    ctx2d.lineTo(w - 28, 76);
    ctx2d.moveTo(28, 102);
    ctx2d.lineTo(w - 28, 102);
    ctx2d.stroke();
  }, { width: 256, height: 128, roughness: 0.58, metalness: 0.04 });

  mountSurfaceDecal('lunchbox_back_nametag', baseMesh, matBackDecal, [L.baseW * 0.36, L.baseH * 0.44], {
    face: '-z',
    offsetUV: [0, -0.014 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Optional Interior Lunch Contents (Structure Knob)
  if (hasLunchContents) {
    // Metal Bay Divider
    const divGeo = makeRoundedBox(L.innerW - 0.008 * S, 0.056 * S, 0.008 * S, 0.002 * S, 1, 2.5);
    const divider = markNamedPart(makeMesh('lunchbox_inner_divider', divGeo, matChrome));
    divider.position.set(0, L.linerTopY + 0.028 * S, L.innerD * 0.02);
    animGroup.add(divider);
    divGeo.dispose();

    // Retro Steel Thermos (Watertight Lathe lying horizontally along X)
    const rThermos = Math.min(0.036 * S, L.innerD * 0.20);
    const thermosLen = L.innerW * 0.80;
    const thermosGeo = makeLatheProfile([
      [0, -thermosLen * 0.5],
      [rThermos * 0.88, -thermosLen * 0.5],
      [rThermos, -thermosLen * 0.44],
      [rThermos, thermosLen * 0.22],
      [rThermos * 0.84, thermosLen * 0.30],
      [rThermos * 0.80, thermosLen * 0.36],
      [0, thermosLen * 0.36]
    ], 16);
    thermosGeo.rotateZ(-Math.PI * 0.5);
    const thermosBody = markNamedPart(makeMesh('lunchbox_thermos_body', thermosGeo, matThermos));
    thermosBody.position.set(-thermosLen * 0.04, L.linerTopY + rThermos, -L.innerD * 0.25);
    animGroup.add(thermosBody);
    thermosGeo.dispose();

    // Thermos Screw-On Cup Cap
    const capGeo = makeLatheProfile([
      [0, 0],
      [rThermos * 0.90, 0],
      [rThermos * 0.94, thermosLen * 0.22],
      [rThermos * 0.78, thermosLen * 0.25],
      [0, thermosLen * 0.25]
    ], 16);
    capGeo.rotateZ(-Math.PI * 0.5);
    const thermosCap = makeMesh('lunchbox_thermos_cap', capGeo, matTrimEnamel);
    thermosCap.position.set(thermosLen * 0.24, L.linerTopY + rThermos, -L.innerD * 0.25);
    animGroup.add(thermosCap);
    capGeo.dispose();

    // Thermos Chrome Accent Ring
    const ringGeo = new THREE.TorusGeometry(rThermos * 1.01, 0.0035 * S, 8, 16);
    ringGeo.rotateY(Math.PI * 0.5);
    const thermosRing = makeMesh('lunchbox_thermos_ring', ringGeo, matChrome);
    thermosRing.position.set(-thermosLen * 0.10, L.linerTopY + rThermos, -L.innerD * 0.25);
    animGroup.add(thermosRing);
    ringGeo.dispose();

    // Chunky Club Sandwich (Front-Left Bay)
    const swW = Math.min(0.098 * S, L.innerW * 0.36);
    const swD = Math.min(0.072 * S, L.innerD * 0.38);
    const swX = -L.innerW * 0.20;
    const swZ = L.innerD * 0.26;
    const breadGeo = makeRoundedBox(swW, 0.014 * S, swD, 0.004 * S, 1, 2.2);
    const breadBot = markNamedPart(makeMesh('lunchbox_sandwich_bot', breadGeo, matBread));
    breadBot.position.set(swX, L.linerTopY + 0.007 * S, swZ);
    breadBot.rotation.y = 0.08;
    animGroup.add(breadBot);

    const cheeseGeo = makeRoundedBox(swW * 0.96, 0.007 * S, swD * 0.96, 0.002 * S, 1, 2.2);
    const cheese = makeMesh('lunchbox_sandwich_cheese', cheeseGeo, matCheese);
    cheese.position.set(swX, L.linerTopY + 0.018 * S, swZ);
    cheese.rotation.y = 0.22;
    animGroup.add(cheese);
    cheeseGeo.dispose();

    const lettuceGeo = makeSmoothBlob(swW * 0.42, {
      wSeg: 10, hSeg: 6, amp: 0.14, freq: 4.5, scaleX: 1.15, scaleY: 0.18, scaleZ: 0.88, seed: 11
    });
    const lettuce = makeMesh('lunchbox_sandwich_lettuce', lettuceGeo, matLettuce);
    lettuce.position.set(swX, L.linerTopY + 0.026 * S, swZ);
    animGroup.add(lettuce);
    lettuceGeo.dispose();

    const breadTop = makeMesh('lunchbox_sandwich_top', breadGeo, matBread);
    breadTop.position.set(swX, L.linerTopY + 0.036 * S, swZ);
    breadTop.rotation.y = 0.05;
    animGroup.add(breadTop);
    breadGeo.dispose();

    // Glossy Stylized Apple (Front-Right Bay)
    const rApple = Math.min(0.031 * S, L.innerD * 0.18);
    const apX = L.innerW * 0.24;
    const apZ = L.innerD * 0.26;
    const appleGeo = makeSmoothBlob(rApple, {
      wSeg: 12, hSeg: 10, amp: 0.05, freq: 2.5, scaleX: 1.04, scaleY: 0.92, scaleZ: 1.04, seed: 23
    });
    const appleMesh = markNamedPart(makeMesh('lunchbox_apple', appleGeo, matApple));
    appleMesh.position.set(apX, L.linerTopY + rApple * 0.90, apZ);
    animGroup.add(appleMesh);
    appleGeo.dispose();

    const stemGeo = makeTaperedTube(
      [[0, 0, 0], [0.004 * S, 0.012 * S, 0], [0.008 * S, 0.020 * S, -0.003 * S]],
      [0.003 * S, 0.0022 * S, 0.0018 * S], 6, 6
    );
    const stemMesh = makeMesh('lunchbox_apple_stem', stemGeo, matGrip);
    stemMesh.position.set(apX, L.linerTopY + rApple * 1.65, apZ);
    animGroup.add(stemMesh);
    stemGeo.dispose();
  }

  // 7. Hinged Hollow Vaulted Steel Lid (Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW + 0.004 * S, L.baseW * 0.94, L.lidH, L.baseD + 0.004 * S, L.baseD * 0.94, L.archH, {
    hollow: true, wallThickness: 0.015 * S
  });
  const lidMesh = markNamedPart(makeMesh('lunchbox_lid_shell', lidGeo, matEnamel));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Twin Embossed Structural Lid Ribs (Hollow to prevent interior clipping)
  const ribGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.026 * S, 0.024 * S, L.lidH + 0.008 * S, L.baseD + 0.012 * S, L.baseD * 0.95 + 0.010 * S, L.archH + 0.007 * S,
    { hollow: true, wallThickness: 0.012 * S }
  ));
  for (const [ri, rx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const rib = makeMesh(`lunchbox_lid_rib_${ri}`, ribGeo, matTrimEnamel);
    rib.position.set(rx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  // Upper Hinge Leaves Mounted on Lid Rear
  const topLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.026 * S, 0.008 * S, 0.002 * S, 1, 2.6));
  for (const [hi, hx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const leafTop = makeMesh(`lunchbox_hinge_leaf_top_${hi}`, topLeafGeo, matChrome);
    leafTop.position.set(hx, 0.018 * S, -0.005 * S);
    lidOffset.add(leafTop);
  }
  topLeafGeo.dispose();

  // Front Chrome Toggle Latch Lever + Luminous Retro Focal Badge
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.046 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const latchMesh = markNamedPart(makeMesh('lunchbox_clasp_latch', latchGeo, matChrome));
  latchMesh.position.set(0, 0.006 * S, L.baseD + 0.012 * S);
  lidOffset.add(latchMesh);
  latchGeo.dispose();

  const badgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.013 * S, 0.009 * S], [0.013 * S, 0.009 * S], [0.013 * S, -0.009 * S], [-0.013 * S, -0.009 * S]],
    0.007 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  const badgeMesh = markNamedPart(makeMesh('lunchbox_clasp_glow_badge', badgeGeo, matGlow, false));
  badgeMesh.position.set(0, 0.010 * S, L.baseD + 0.020 * S);
  lidOffset.add(badgeMesh);
  badgeGeo.dispose();

  // 8. Top Folding Carry Handle (Articulated Child Pivot on lidOffset)
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, 0.026 * S, 0.004 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const brk = makeMesh(`lunchbox_handle_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matChrome);
    brk.position.set(sx * L.handleHalfW, L.lidH + L.archH - 0.004 * S, L.baseD * 0.5);
    lidOffset.add(brk);

    const bRiv = makeMesh(`lunchbox_handle_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matDarkMetal);
    bRiv.position.set(sx * (L.handleHalfW + 0.009 * S), L.lidH + L.archH + 0.002 * S, L.baseD * 0.5);
    lidOffset.add(bRiv);
  }
  bracketGeo.dispose();
  rivetGeo.dispose();

  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', lidOffset, [0, L.lidH + L.archH + 0.002 * S, L.baseD * 0.5], {
    role: 'carry_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 85] }
  }));
  const handleOffset = makeOffsetGroup(handlePivot, 'handle_pose_offset', { rot: [0.16, 0, 0] });

  const bailGeo = makeTaperedTube([
    [-L.handleHalfW, 0, 0],
    [-L.handleHalfW, L.handleH * 0.72, 0],
    [-L.handleHalfW * 0.76, L.handleH, 0],
    [L.handleHalfW * 0.76, L.handleH, 0],
    [L.handleHalfW, L.handleH * 0.72, 0],
    [L.handleHalfW, 0, 0]
  ], 0.0055 * S, 20, 8);
  const bailMesh = markNamedPart(makeMesh('lunchbox_handle_bail', bailGeo, matChrome));
  handleOffset.add(bailMesh);
  bailGeo.dispose();

  const gripHalfL = L.handleHalfW * 0.62;
  const rGrip = 0.013 * S;
  const gripGeo = makeLatheProfile([
    [0, -gripHalfL],
    [rGrip * 0.78, -gripHalfL],
    [rGrip * 0.96, -gripHalfL * 0.80],
    [rGrip * 1.08, 0],
    [rGrip * 0.96, gripHalfL * 0.80],
    [rGrip * 0.78, gripHalfL],
    [0, gripHalfL]
  ], 14);
  gripGeo.rotateZ(-Math.PI * 0.5);
  const gripMesh = markNamedPart(makeMesh('lunchbox_handle_grip', gripGeo, matGrip));
  gripMesh.position.set(0, L.handleH, 0);
  handleOffset.add(gripMesh);
  gripGeo.dispose();

  // 9. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.linerTopY + 0.025 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.004 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_lunchbox_body',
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