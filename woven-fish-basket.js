// Asset: woven_fish_basket | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Cozy artisan wicker fishing creel with hollow woven cavity, hinged vaulted lid, rope handles, brass dock lantern & sculpted fish catch.
export const meta = {
  id: 'woven_fish_basket',
  name: 'Woven Fish Basket',
  pack: 'fishing_cozy',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['fishing', 'cozy', 'basket', 'creel', 'wicker', 'fish', 'coastal', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow wicker cavity for fresh fish, bait, or cozy coastal pickups',
    top_stack: 'Top center of hinged wicker lid for stacking tackle tins, lanterns, or small props',
    slot_1: 'Left-side brass utility ring for hanging fishing tools or small pouches'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'natural_rattan',
      options: ['natural_rattan', 'weathered_driftwood', 'coastal_indigo']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    basketWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.82,
      step: 0.02
    },
    hasFishCatch: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Natural Rattan Creel',
      values: { colorway: 'natural_rattan', accentColor: '', basketWidth: 0.62, hasFishCatch: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Empty Driftwood Basket',
      values: { colorway: 'weathered_driftwood', accentColor: '', basketWidth: 0.48, hasFishCatch: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Indigo Catch Basket',
      values: { colorway: 'coastal_indigo', accentColor: '', basketWidth: 0.82, hasFishCatch: true, openAmount: 0.75, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Pier Lantern Creel',
      values: { colorway: 'coastal_indigo', accentColor: '#FF9E2C', basketWidth: 0.66, hasFishCatch: true, openAmount: 0.50, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Empty Driftwood Creel',
      values: { colorway: 'weathered_driftwood', accentColor: '#00E5FF', basketWidth: 0.76, hasFishCatch: false, openAmount: 0.25, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'bamboo_fishing_rod',
    'wooden_pier_tackle_box',
    'cozy_dock_oil_lantern',
    'wooden_bait_bucket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['natural_rattan', 'weathered_driftwood', 'coastal_indigo'], 'natural_rattan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const basketWidth = clamp(options.basketWidth, 0.48, 0.82, 0.62);
  const hasFishCatch = options.hasFishCatch !== undefined ? Boolean(options.hasFishCatch) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, basketWidth, hasFishCatch, openAmount, nightMode, scale: scaleVal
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
    natural_rattan: {
      wicker: '#B98850',
      rattanDark: '#7B522D',
      leather: '#5E3820',
      rope: '#D7C098',
      brass: '#D4A24C',
      fishPrimary: '#3D7EA6',
      fishBelly: '#D9E8EE',
      fishFin: '#D97B4A',
      reed: '#4C7A46',
      glow: '#FF9E2C'
    },
    weathered_driftwood: {
      wicker: '#9A8B7A',
      rattanDark: '#63584D',
      leather: '#4A372B',
      rope: '#C5BBA8',
      brass: '#B89558',
      fishPrimary: '#4B8B7B',
      fishBelly: '#DCE8E4',
      fishFin: '#C76D4B',
      reed: '#56754B',
      glow: '#FFAE42'
    },
    coastal_indigo: {
      wicker: '#A97E4F',
      rattanDark: '#365475',
      leather: '#4C2E1E',
      rope: '#E2D4B8',
      brass: '#DEAF54',
      fishPrimary: '#2F6FD6',
      fishBelly: '#E3EEF8',
      fishFin: '#E86F51',
      reed: '#3D7A56',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.natural_rattan;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = basketWidth * S;
  const baseH = 0.34 * S;
  const baseD = 0.42 * S;
  const footH = 0.032 * S;
  const wallT = 0.042 * S;
  const cavityDepth = baseH * 0.78;
  const cavityFloorY = footH + baseH - cavityDepth;
  const lidH = 0.085 * S;
  const archH = 0.068 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const smoothness = roleProfile.smoothness || 2.35;
  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallT, cavityDepth, cavityFloorY,
    lidH, archH, lidHingeY, lidHingeZ, smoothness
  });

  const matWicker = makeMat('mat_wicker_body', 'primary_surface', {
    color: pal.wicker, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket', normalScale: 1.35,
    aoMode: 'warm', weathering: roleProfile.weatheringPreset
  });
  const matRattanDark = makeMat('mat_rattan_dark', 'wood_natural', {
    color: pal.rattanDark, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'wood', normalScale: 0.9,
    aoMode: 'warm'
  });
  const matLeather = makeMat('mat_leather_strap', 'secondary_trim', {
    color: pal.leather, roughness: 0.66, metalness: 0.04,
    microTexture: true, microKind: 'leather', normalScale: 0.85,
    aoMode: 'warm'
  });
  const matRope = makeMat('mat_rope_hemp', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 1.0,
    aoMode: 'warm'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matFishBody = makeMat('mat_fish_scales', 'organic_skin', {
    color: pal.fishPrimary, roughness: 0.18, metalness: 0.18,
    clearcoat: 0.55, clearcoatRoughness: 0.18,
    microTexture: true, microKind: 'scales', normalScale: 0.75
  });
  const matFishBelly = makeMat('mat_fish_belly', 'organic_skin', {
    color: pal.fishBelly, roughness: 0.26, metalness: 0.10,
    clearcoat: 0.35, clearcoatRoughness: 0.22
  });
  const matFishFin = makeMat('mat_fish_fin', 'secondary_trim', {
    color: pal.fishFin, roughness: 0.38, metalness: 0.06
  });
  const matFishEye = makeMat('mat_fish_eye', 'glass_clear', {
    color: '#1A2028', roughness: 0.08, metalness: 0.18
  });
  const matReed = makeMat('mat_reed_bed', 'cloth_accent', {
    color: pal.reed, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.85
  });
  const matBobberRed = makeMat('mat_bobber_red', 'primary_surface', {
    color: '#D64545', roughness: 0.36, metalness: 0.04
  });
  const matLanternGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8F3FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.natural_rattan;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_wicker_body) matByName.mat_wicker_body.color.set(p.wicker);
    if (matByName.mat_rattan_dark) matByName.mat_rattan_dark.color.set(p.rattanDark);
    if (matByName.mat_leather_strap) matByName.mat_leather_strap.color.set(p.leather);
    if (matByName.mat_rope_hemp) matByName.mat_rope_hemp.color.set(p.rope);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_fish_scales) matByName.mat_fish_scales.color.set(p.fishPrimary);
    if (matByName.mat_fish_belly) matByName.mat_fish_belly.color.set(p.fishBelly);
    if (matByName.mat_fish_fin) matByName.mat_fish_fin.color.set(p.fishFin);
    if (matByName.mat_reed_bed) matByName.mat_reed_bed.color.set(p.reed);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.65);
    }
  });

  const footGeo = makeRoundedBox(L.baseW * 0.94, L.footH + 0.012 * S, L.baseD * 0.94, 0.014 * S, {
    segments: 2, smoothness: L.smoothness, taper: 0.96
  });
  const footMesh = markNamedPart(makeMesh('basket_foot_rim', footGeo, matRattanDark));
  footMesh.position.set(0, L.footH * 0.5, 0);
  animGroup.add(footMesh);
  footGeo.dispose();

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.020 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('basket_wicker_body', baseGeo, matWicker));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const hoopYs = [
    { name: 'basket_hoop_bot', y: L.footH + L.baseH * 0.16, rTube: 0.013 * S, pad: 0.008 * S, mat: matRattanDark },
    { name: 'basket_hoop_mid', y: L.footH + L.baseH * 0.54, rTube: 0.012 * S, pad: 0.008 * S, mat: matRattanDark },
    { name: 'basket_hoop_rim', y: L.lidHingeY - 0.016 * S, rTube: 0.018 * S, pad: 0.010 * S, mat: matRattanDark }
  ];
  for (const h of hoopYs) {
    const hw = L.baseW * 0.5 + h.pad;
    const hd = L.baseD * 0.5 + h.pad;
    const cw = hw * 0.88;
    const cd = hd * 0.86;
    const pts = [
      [-cw, h.y, hd], [0, h.y, hd + 0.004 * S], [cw, h.y, hd],
      [hw, h.y, cd], [hw + 0.004 * S, h.y, 0], [hw, h.y, -cd],
      [cw, h.y, -hd], [0, h.y, -hd - 0.004 * S], [-cw, h.y, -hd],
      [-hw, h.y, -cd], [-hw - 0.004 * S, h.y, 0], [-hw, h.y, cd]
    ];
    const hoopGeo = makeTaperedTube(pts, h.rTube, 36, 8, { closed: true, profile: 'd_trim', normalHint: [0, 1, 0] });
    const hoopMesh = markNamedPart(makeMesh(h.name, hoopGeo, h.mat));
    animGroup.add(hoopMesh);
    hoopGeo.dispose();
  }

  const staveGeo = makeRoundedBox(0.022 * S, L.baseH * 0.90, 0.016 * S, 0.006 * S, { segments: 1, smoothness: 2.6 });
  const staveSideGeo = makeRoundedBox(0.016 * S, L.baseH * 0.90, 0.022 * S, 0.006 * S, { segments: 1, smoothness: 2.6 });
  const staveFracs = [-0.36, -0.18, 0, 0.18, 0.36];
  for (const [idx, fx] of staveFracs.entries()) {
    for (const sz of [-1, 1]) {
      const stave = makeMesh(`basket_stave_${sz > 0 ? 'f' : 'b'}_${idx + 1}`, staveGeo, matRattanDark);
      stave.position.set(fx * L.baseW, L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 + 0.002 * S));
      stave.rotation.z = (rand() - 0.5) * 0.035;
      animGroup.add(stave);
    }
  }
  for (const [idx, fz] of [-0.26, 0.26].entries()) {
    for (const sx of [-1, 1]) {
      const sideStave = makeMesh(`basket_stave_${sx > 0 ? 'l' : 'r'}_${idx + 1}`, staveSideGeo, matRattanDark);
      sideStave.position.set(sx * (L.baseW * 0.5 + 0.002 * S), L.footH + L.baseH * 0.5, fz * L.baseD);
      sideStave.rotation.x = (rand() - 0.5) * 0.035;
      animGroup.add(sideStave);
    }
  }
  staveGeo.dispose();
  staveSideGeo.dispose();

  const strapGeo = makeRoundedBox(0.042 * S, L.baseH * 0.96, 0.014 * S, 0.005 * S, { segments: 1, smoothness: 2.5 });
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const [sIdx, sx] of [-L.baseW * 0.27, L.baseW * 0.27].entries()) {
    for (const sz of [-1, 1]) {
      const strap = makeMesh(`basket_strap_${sz > 0 ? 'f' : 'b'}_${sIdx + 1}`, strapGeo, matLeather);
      strap.position.set(sx, L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 + 0.010 * S));
      animGroup.add(strap);

      for (const [rIdx, ry] of [L.footH + L.baseH * 0.22, L.footH + L.baseH * 0.80].entries()) {
        const rivet = makeMesh(`basket_rivet_${sz > 0 ? 'f' : 'b'}_${sIdx + 1}_${rIdx + 1}`, rivetGeo, matBrass);
        rivet.position.set(sx, ry, sz * (L.baseD * 0.5 + 0.017 * S));
        animGroup.add(rivet);
      }
    }
  }
  strapGeo.dispose();
  rivetGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.036 * S, 0.036 * S, 0.006 * S, 1, 2.8));
  const eyeletGeo = new THREE.TorusGeometry(0.018 * S, 0.006 * S, 8, 12);
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const xWall = sx * (L.baseW * 0.5 + 0.008 * S);
    const yHandle = L.footH + L.baseH * 0.72;
    for (const [pIdx, dz] of [-0.075 * S, 0.075 * S].entries()) {
      const lug = makeMesh(`basket_handle_lug_${sideTag}_${pIdx + 1}`, lugGeo, matLeather);
      lug.position.set(xWall, yHandle, dz);
      animGroup.add(lug);

      const eye = makeMesh(`basket_handle_eye_${sideTag}_${pIdx + 1}`, eyeletGeo, matBrass);
      eye.position.set(xWall + sx * 0.012 * S, yHandle, dz);
      animGroup.add(eye);
    }
    const ropePts = [
      [xWall + sx * 0.014 * S, yHandle, -0.075 * S],
      [xWall + sx * 0.048 * S, yHandle - 0.048 * S, -0.048 * S],
      [xWall + sx * 0.056 * S, yHandle - 0.068 * S, 0],
      [xWall + sx * 0.048 * S, yHandle - 0.048 * S, 0.048 * S],
      [xWall + sx * 0.014 * S, yHandle, 0.075 * S]
    ];
    const ropeGeo = makeTaperedTube(ropePts, 0.014 * S, 16, 8, { profile: 'round' });
    const ropeMesh = markNamedPart(makeMesh(`basket_rope_handle_${sideTag}`, ropeGeo, matRope));
    animGroup.add(ropeMesh);
    ropeGeo.dispose();
  }
  lugGeo.dispose();
  eyeletGeo.dispose();

  const claspPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.042 * S, 0.036 * S], [0.042 * S, 0.036 * S], [0.034 * S, -0.042 * S], [0, -0.058 * S], [-0.034 * S, -0.042 * S]],
    0.016 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const claspPlate = markNamedPart(makeMesh('basket_front_clasp', claspPlateGeo, matBrass));
  claspPlate.position.set(0, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.012 * S);
  animGroup.add(claspPlate);
  claspPlateGeo.dispose();

  const tideGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)));
  const tideGem = markNamedPart(makeMesh('basket_clasp_gem', tideGemGeo, matLanternGlow, false));
  tideGem.position.set(0, L.lidHingeY - 0.046 * S, L.baseD * 0.5 + 0.025 * S);
  animGroup.add(tideGem);
  tideGemGeo.dispose();

  const matTagDecal = makeCanvasDecal('mat_creel_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A2F1B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CREEL 04', w * 0.5, h * 0.5, w - 36);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.18 });
  mountSurfaceDecal('basket_front_tag', baseMesh, matTagDecal, [0.16 * S, 0.072 * S], {
    face: '+z',
    offsetUV: [0, -0.075 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const lanternX = -(L.baseW * 0.5 + 0.052 * S);
  const lanternZ = L.baseD * 0.30;
  const lanternTopY = L.footH + L.baseH * 0.72;
  const hookPts = [
    [-L.baseW * 0.5 + 0.006 * S, lanternTopY + 0.026 * S, lanternZ],
    [-L.baseW * 0.5 - 0.028 * S, lanternTopY + 0.044 * S, lanternZ],
    [lanternX, lanternTopY + 0.024 * S, lanternZ],
    [lanternX, lanternTopY + 0.004 * S, lanternZ]
  ];
  const hookGeo = makeTaperedTube(hookPts, 0.006 * S, 12, 6);
  const hookMesh = markNamedPart(makeMesh('basket_lantern_hook', hookGeo, matBrass));
  animGroup.add(hookMesh);
  hookGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0.036 * S], [0.016 * S, 0.032 * S], [0.036 * S, 0.014 * S], [0.040 * S, 0.002 * S], [0, 0.002 * S]
  ], 14);
  const lanternCap = markNamedPart(makeMesh('basket_lantern_cap', capGeo, matBrass));
  lanternCap.position.set(lanternX, lanternTopY - 0.028 * S, lanternZ);
  animGroup.add(lanternCap);
  capGeo.dispose();

  const glassGeo = makeLatheProfile([
    [0, -0.042 * S], [0.026 * S, -0.042 * S], [0.032 * S, -0.014 * S], [0.030 * S, 0.016 * S], [0.024 * S, 0.034 * S], [0, 0.034 * S]
  ], 14);
  const lanternGlass = markNamedPart(makeMesh('basket_lantern_glass', glassGeo, matLanternGlass, false));
  lanternGlass.position.set(lanternX, lanternTopY - 0.058 * S, lanternZ);
  animGroup.add(lanternGlass);
  glassGeo.dispose();

  const wickGeo = makeLatheProfile([
    [0, -0.020 * S], [0.014 * S, -0.014 * S], [0.016 * S, 0.004 * S], [0.008 * S, 0.020 * S], [0, 0.026 * S]
  ], 12);
  const lanternWick = markNamedPart(makeMesh('basket_lantern_wick', wickGeo, matLanternGlow, false));
  lanternWick.position.set(lanternX, lanternTopY - 0.062 * S, lanternZ);
  animGroup.add(lanternWick);
  wickGeo.dispose();

  const lBaseGeo = makeLatheProfile([
    [0, -0.022 * S], [0.034 * S, -0.022 * S], [0.038 * S, -0.008 * S], [0.030 * S, 0.004 * S], [0, 0.004 * S]
  ], 14);
  const lanternBase = makeMesh('basket_lantern_base', lBaseGeo, matBrass);
  lanternBase.position.set(lanternX, lanternTopY - 0.098 * S, lanternZ);
  animGroup.add(lanternBase);
  lBaseGeo.dispose();

  const reedGeo = makeSmoothBlob(L.baseW * 0.30, {
    wSeg: 12, hSeg: 8, amp: 0.08, freq: 3.4, scaleX: 1.25, scaleY: 0.24, scaleZ: 0.82, seed: 19
  });
  const reedBed = markNamedPart(makeMesh('basket_reed_lining', reedGeo, matReed));
  reedBed.position.set(0, L.cavityFloorY + 0.038 * S, 0);
  animGroup.add(reedBed);
  reedGeo.dispose();

  if (hasFishCatch) {
    const fishBodyGeo = makeLatheProfile([
      [0, -0.105 * S], [0.014 * S, -0.088 * S], [0.036 * S, -0.042 * S],
      [0.044 * S, 0.008 * S], [0.038 * S, 0.056 * S], [0.022 * S, 0.088 * S], [0, 0.104 * S]
    ], 14, [0.58, 1.0, 1.0]);
    const fishBellyGeo = makeLatheProfile([
      [0, -0.082 * S], [0.026 * S, -0.036 * S], [0.032 * S, 0.012 * S],
      [0.024 * S, 0.056 * S], [0, 0.078 * S]
    ], 12, [0.46, 1.0, 0.78]);
    const tailFinGeo = makeBeveledExtrude(
      [[0, 0], [-0.048 * S, 0.044 * S], [-0.034 * S, 0], [-0.048 * S, -0.044 * S]],
      0.010 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }
    );
    const dorsalFinGeo = makeBeveledExtrude(
      [[-0.038 * S, 0], [-0.012 * S, 0.034 * S], [0.034 * S, 0.024 * S], [0.042 * S, 0]],
      0.009 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1 }
    );
    const fishEyeGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);

    const fishSpecs = [
      { id: 1, pos: [-L.baseW * 0.16, L.cavityFloorY + 0.125 * S, 0.025 * S], rot: [0.16, 0.28, -0.22], sc: 1.04 },
      { id: 2, pos: [L.baseW * 0.14, L.cavityFloorY + 0.142 * S, -0.022 * S], rot: [-0.14, -0.42, 0.26], sc: 0.96 },
      { id: 3, pos: [0.01 * S, L.cavityFloorY + 0.175 * S, 0.040 * S], rot: [0.22, 0.85, -0.18], sc: 1.08 }
    ];
    for (const f of fishSpecs) {
      const fGroup = markNamedPart(new THREE.Group());
      fGroup.name = `basket_fish_${f.id}`;
      fGroup.position.set(f.pos[0], f.pos[1], f.pos[2]);
      fGroup.rotation.set(f.rot[0], f.rot[1], f.rot[2]);
      fGroup.scale.setScalar(f.sc);

      const fBody = makeMesh(`fish_body_${f.id}`, fishBodyGeo, matFishBody);
      fBody.rotation.z = -Math.PI * 0.5;
      fGroup.add(fBody);

      const fBelly = makeMesh(`fish_belly_${f.id}`, fishBellyGeo, matFishBelly);
      fBelly.rotation.z = -Math.PI * 0.5;
      fBelly.position.set(0.004 * S, -0.014 * S, 0);
      fGroup.add(fBelly);

      const fTail = makeMesh(`fish_tail_${f.id}`, tailFinGeo, matFishFin);
      fTail.rotation.y = Math.PI * 0.5;
      fTail.position.set(-0.095 * S, 0, 0);
      fGroup.add(fTail);

      const fDorsal = makeMesh(`fish_dorsal_${f.id}`, dorsalFinGeo, matFishFin);
      fDorsal.rotation.y = Math.PI * 0.5;
      fDorsal.position.set(-0.006 * S, 0.036 * S, 0);
      fGroup.add(fDorsal);

      for (const ez of [-1, 1]) {
        const fEye = makeMesh(`fish_eye_${f.id}_${ez > 0 ? 'l' : 'r'}`, fishEyeGeo, matFishEye, false);
        fEye.position.set(0.068 * S, 0.010 * S, ez * 0.020 * S);
        fGroup.add(fEye);
      }
      animGroup.add(fGroup);
    }
    fishBodyGeo.dispose();
    fishBellyGeo.dispose();
    tailFinGeo.dispose();
    dorsalFinGeo.dispose();
    fishEyeGeo.dispose();

    const bobberTopGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0.002 * S], [0.022 * S, 0.018 * S], [0.008 * S, 0.032 * S], [0, 0.036 * S]
    ], 12);
    const bobberBotGeo = makeLatheProfile([
      [0, -0.034 * S], [0.008 * S, -0.028 * S], [0.022 * S, -0.014 * S], [0.024 * S, 0.002 * S], [0, 0.002 * S]
    ], 12);
    const bobberTop = makeMesh('basket_bobber_top', bobberTopGeo, matBobberRed);
    bobberTop.position.set(-L.baseW * 0.24, L.cavityFloorY + 0.165 * S, -0.065 * S);
    bobberTop.rotation.set(0.35, 0.2, -0.45);
    animGroup.add(bobberTop);

    const bobberBot = makeMesh('basket_bobber_bot', bobberBotGeo, matRope);
    bobberBot.position.copy(bobberTop.position);
    bobberBot.rotation.copy(bobberTop.rotation);
    animGroup.add(bobberBot);
    bobberTopGeo.dispose();
    bobberBotGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW * 1.01, L.baseW * 0.96, L.lidH, L.baseD * 1.01, L.baseD * 0.96, L.archH, {
    hollow: true, wallThickness: 0.030 * S
  });
  const lidMesh = markNamedPart(makeMesh('basket_lid_shell', lidGeo, matWicker));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = makeVaultedChestBox(0.048 * S, 0.046 * S, L.lidH + 0.012 * S, L.baseD * 1.02 + 0.014 * S, L.baseD * 0.98 + 0.014 * S, L.archH + 0.010 * S, {
    hollow: true, wallThickness: 0.022 * S
  });
  for (const [bIdx, bx] of [-L.baseW * 0.27, L.baseW * 0.27].entries()) {
    const band = makeMesh(`basket_lid_band_${bIdx + 1}`, lidBandGeo, matLeather);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  const slotFrameGeo = makeRecessedPanel(L.baseW * 0.34, 0.028 * S, 0.11 * S, 0.022 * S, 0.020 * S, 0.006 * S, { upAxis: '+y' });
  const slotFrame = markNamedPart(makeMesh('basket_lid_drop_slot', slotFrameGeo, matRattanDark));
  slotFrame.position.set(0, L.lidH + L.archH - 0.006 * S, L.baseD * 0.5);
  lidOffset.add(slotFrame);
  slotFrameGeo.dispose();

  const slotVoidGeo = makeRoundedBox(L.baseW * 0.24, 0.008 * S, 0.056 * S, 0.003 * S, 1, 2.5);
  const slotVoid = makeMesh('basket_lid_slot_dark', slotVoidGeo, matFishEye, false);
  slotVoid.position.set(0, L.lidH + L.archH - 0.008 * S, L.baseD * 0.5);
  lidOffset.add(slotVoid);
  slotVoidGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.062 * S, 8);
  hingePinGeo.rotateZ(Math.PI * 0.5);
  for (const [hIdx, hx] of [-L.baseW * 0.27, L.baseW * 0.27].entries()) {
    const knuckle = makeMesh(`basket_hinge_knuckle_${hIdx + 1}`, hingePinGeo, matBrass);
    knuckle.position.set(hx, 0.006 * S, -0.008 * S);
    lidOffset.add(knuckle);

    makeStrutBetween(`basket_hinge_brace_${hIdx + 1}`,
      [hx, -0.022 * S, -0.010 * S],
      [hx, 0.042 * S, 0.016 * S],
      0.011 * S, matLeather, { parent: lidOffset }
    );
  }
  hingePinGeo.dispose();

  const latchTongueGeo = makeRoundedBox(0.046 * S, 0.088 * S, 0.016 * S, 0.006 * S, 1, 2.8);
  const latchTongue = markNamedPart(makeMesh('basket_lid_latch_strap', latchTongueGeo, matLeather));
  latchTongue.position.set(0, -0.006 * S, L.baseD + 0.014 * S);
  lidOffset.add(latchTongue);
  latchTongueGeo.dispose();

  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.036 * S, 0.020 * S, 0.006 * S, 1, 3.0));
  const buckle = makeMesh('basket_lid_buckle', buckleGeo, matBrass);
  buckle.position.set(0, -0.020 * S, L.baseD + 0.020 * S);
  lidOffset.add(buckle);
  buckleGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.baseW * 0.5 + 0.055 * S, L.footH + L.baseH * 0.65, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['tool', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_basket_body',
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