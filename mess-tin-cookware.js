// Asset: mess_tin_cookware | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Articulated aluminum/enamel camping mess tin with hollow body, hinged lid, folding wire handle,
// optional folding pocket stove with glowing ember burner, and optional simmering camp meal + spork.

export const meta = {
  id: 'mess_tin_cookware',
  name: 'Mess Tin Cookware',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.38,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'cooking_station', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'cookware', 'mess_tin', 'stove', 'survival', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the hollow mess tin cavity for camp rations, broth, or steam VFX',
    top_stack: 'Top center of the hinged mess tin lid for stacking a camp mug or small gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'raw_aluminum',
      options: ['raw_aluminum', 'olive_field', 'enamel_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tinWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.32,
      max: 0.54,
      step: 0.02
    },
    hasCampStove: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCampMeal: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Trail Mess Tin',
      values: { colorway: 'raw_aluminum', accentColor: '', tinWidth: 0.42, hasCampStove: true, hasCampMeal: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Field Tin Only',
      values: { colorway: 'olive_field', accentColor: '', tinWidth: 0.34, hasCampStove: false, hasCampMeal: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Enamel Camp Feast',
      values: { colorway: 'enamel_cobalt', accentColor: '', tinWidth: 0.54, hasCampStove: true, hasCampMeal: true, openAmount: 0.65, nightMode: false }
    },
    night_or_state: {
      label: 'Night Campfire Simmer',
      values: { colorway: 'raw_aluminum', accentColor: '#FF7A1A', tinWidth: 0.44, hasCampStove: true, hasCampMeal: true, openAmount: 0.45, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Olive Ration Kit',
      values: { colorway: 'olive_field', accentColor: '#FF9E2C', tinWidth: 0.46, hasCampStove: false, hasCampMeal: true, openAmount: 0.55, nightMode: false }
    }
  },
  relatedAssets: [
    'camping_enamel_mug',
    'folding_camp_lantern',
    'portable_gas_canister',
    'wooden_camp_cutting_board'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['raw_aluminum', 'olive_field', 'enamel_cobalt'], 'raw_aluminum');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tinWidth = clamp(options.tinWidth, 0.32, 0.54, 0.42);
  const hasCampStove = options.hasCampStove !== undefined ? Boolean(options.hasCampStove) : true;
  const hasCampMeal = options.hasCampMeal !== undefined ? Boolean(options.hasCampMeal) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, tinWidth, hasCampStove, hasCampMeal, openAmount, nightMode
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
    raw_aluminum: {
      body: '#C6CED6',
      rim: '#DCE2E8',
      stove: '#3B424C',
      brass: '#D4A24C',
      grip: '#D65A31',
      leather: '#6E4726',
      ember: '#FF8A24',
      stew: '#B85B28',
      veg: '#56A846',
      decalInk: '#2D353F'
    },
    olive_field: {
      body: '#516645',
      rim: '#76866A',
      stove: '#32383F',
      brass: '#C99A45',
      grip: '#B88954',
      leather: '#5A3A22',
      ember: '#FF9E2C',
      stew: '#A84E24',
      veg: '#63AD4F',
      decalInk: '#EFE7D2'
    },
    enamel_cobalt: {
      body: '#2F65A6',
      rim: '#F2EAD9',
      stove: '#363D48',
      brass: '#D8824B',
      grip: '#9C6B3F',
      leather: '#5C3A21',
      ember: '#FF7A1A',
      stew: '#C4682D',
      veg: '#52A347',
      decalInk: '#FFF6E5'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.raw_aluminum;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = tinWidth / 0.42;
  const tinW = tinWidth;
  const tinD = 0.275 * S;
  const tinH = 0.165 * S;
  const wallT = 0.022 * S;
  const bevelR = 0.016 * S;
  const footH = 0.012 * S;
  const stoveH = 0.092 * S;
  const tinBaseY = hasCampStove ? stoveH : footH;
  const lidW = tinW + 0.014 * S;
  const lidD = tinD + 0.014 * S;
  const lidH = 0.044 * S;
  const lidHingeY = tinBaseY + tinH;
  const lidHingeZ = -tinD * 0.5;
  const handleMountX = tinW * 0.5;
  const handleMountY = tinBaseY + tinH * 0.54;
  const handleLen = 0.24 * S;
  const innerW = tinW - wallT * 2.2;
  const innerD = tinD - wallT * 2.2;
  const cavityFloorY = tinBaseY + tinH * 0.22;

  const L = strictLayout({
    S, tinW, tinD, tinH, wallT, bevelR, footH, stoveH, tinBaseY,
    lidW, lidH, lidD, lidHingeY, lidHingeZ,
    handleMountX, handleMountY, handleLen,
    innerW, innerD, cavityFloorY,
    hasCampStove, hasCampMeal
  });

  const isEnamel = colorway === 'enamel_cobalt';
  const isOlive = colorway === 'olive_field';
  const bodyRough = isEnamel ? 0.24 : (isOlive ? 0.46 : 0.28);
  const bodyMetal = isEnamel ? 0.16 : (isOlive ? 0.22 : 0.54);
  const bodyHdrMetal = isEnamel ? 0.28 : (isOlive ? 0.36 : 0.88);

  const matTinBody = makeMat('mat_tin_body', 'primary_surface', {
    color: pal.body,
    roughness: bodyRough,
    metalness: bodyMetal,
    hdrMetalness: bodyHdrMetal,
    weathering: roleProfile.weatheringPreset
  });
  const matTinRim = makeMat('mat_tin_rim', 'secondary_trim', {
    color: pal.rim,
    roughness: 0.26,
    metalness: isEnamel ? 0.12 : 0.56,
    hdrMetalness: isEnamel ? 0.20 : 0.90
  });
  const matStoveSteel = makeMat('mat_stove_steel', 'metal_hardware', {
    color: pal.stove,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_tin_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGrip = makeMat('mat_handle_grip', 'cloth_accent', {
    color: pal.grip,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: isEnamel ? 'wood' : 'rubber'
  });
  const matLeather = makeMat('mat_tin_leather', 'wood_natural', {
    color: pal.leather,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'leather'
  });
  const matStew = makeMat('mat_camp_stew', 'organic_skin', {
    color: pal.stew,
    roughness: 0.34,
    metalness: 0.04
  });
  const matVeg = makeMat('mat_camp_veg', 'organic_skin', {
    color: pal.veg,
    roughness: 0.58,
    metalness: 0.02
  });
  const matEmber = makeMat('mat_stove_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.raw_aluminum;
    const eHex = rHex(applied.accentColor, p.ember);
    const en = applied.colorway === 'enamel_cobalt';
    const ol = applied.colorway === 'olive_field';
    if (matByName.mat_tin_body) {
      matByName.mat_tin_body.color.set(p.body);
      setBasePbr(matByName.mat_tin_body, {
        roughness: en ? 0.24 : (ol ? 0.46 : 0.28),
        metalness: en ? 0.16 : (ol ? 0.22 : 0.54),
        hdrMetalness: en ? 0.28 : (ol ? 0.36 : 0.88)
      });
    }
    if (matByName.mat_tin_rim) matByName.mat_tin_rim.color.set(p.rim);
    if (matByName.mat_stove_steel) matByName.mat_stove_steel.color.set(p.stove);
    if (matByName.mat_tin_brass) matByName.mat_tin_brass.color.set(p.brass);
    if (matByName.mat_handle_grip) matByName.mat_handle_grip.color.set(p.grip);
    if (matByName.mat_tin_leather) matByName.mat_tin_leather.color.set(p.leather);
    if (matByName.mat_camp_stew) matByName.mat_camp_stew.color.set(p.stew);
    if (matByName.mat_camp_veg) matByName.mat_camp_veg.color.set(p.veg);
    if (matByName.mat_stove_ember) {
      matByName.mat_stove_ember.color.set(eHex);
      setDayEmissive(matByName.mat_stove_ember, eHex, 0.24);
      setNightEmissive(matByName.mat_stove_ember, eHex, 1.55);
    }
  });

  // --- Optional Folding Pocket Camp Stove Base ---
  if (L.hasCampStove) {
    const stoveTrayW = L.tinW * 0.84;
    const stoveTrayD = L.tinD * 0.86;
    const stoveTrayH = 0.018 * S;
    const stoveTrayGeo = bakeConvexEdgeHighlight(makeRoundedBox(stoveTrayW, stoveTrayH, stoveTrayD, 0.006 * S, 2, 2.5));
    const stoveTray = markNamedPart(makeMesh('stove_base_tray', stoveTrayGeo, matStoveSteel));
    stoveTray.position.set(0, stoveTrayH * 0.5, 0);
    animGroup.add(stoveTray);
    stoveTrayGeo.dispose();

    // Twin angled folding wind-shield side wings
    const wingPts = [
      [-stoveTrayD * 0.46, 0],
      [stoveTrayD * 0.46, 0],
      [stoveTrayD * 0.40, L.stoveH - stoveTrayH * 0.5],
      [-stoveTrayD * 0.40, L.stoveH - stoveTrayH * 0.5]
    ];
    const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.014 * S, 0.004 * S, {
      axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
    }));
    for (const sx of [-1, 1]) {
      const wing = markNamedPart(makeMesh(`stove_wing_${sx > 0 ? 'l' : 'r'}`, wingGeo, matStoveSteel));
      wing.position.set(sx * (stoveTrayW * 0.44), stoveTrayH * 0.65, 0);
      animGroup.add(wing);

      // Top pot-support rail on each wing
      const rail = makeMesh(`stove_pot_rail_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.020 * S, 0.012 * S, stoveTrayD * 0.84, 0.004 * S, 1, 2.6), matTinRim);
      rail.position.set(sx * (stoveTrayW * 0.44), L.stoveH - 0.002 * S, 0);
      animGroup.add(rail);
    }
    wingGeo.dispose();

    // Rear wind-baffle backplate for back-3/4 detail
    const baffleGeo = bakeConvexEdgeHighlight(makeRoundedBox(stoveTrayW * 0.82, L.stoveH * 0.62, 0.012 * S, 0.004 * S, 1, 2.6));
    const baffle = makeMesh('stove_rear_baffle', baffleGeo, matStoveSteel);
    baffle.position.set(0, stoveTrayH + L.stoveH * 0.28, -stoveTrayD * 0.42);
    animGroup.add(baffle);
    baffleGeo.dispose();

    // Solid-fuel brass burner cup + glowing ember flame core
    const rBurner = 0.056 * S;
    const burnerH = 0.036 * S;
    const burnerProfile = [
      [0, 0],
      [rBurner * 0.92, 0],
      [rBurner, burnerH * 0.35],
      [rBurner * 0.96, burnerH],
      [rBurner * 0.74, burnerH],
      [rBurner * 0.72, burnerH * 0.35],
      [0, burnerH * 0.35]
    ];
    const burnerGeo = bakeConvexEdgeHighlight(makeLatheProfile(burnerProfile, 16));
    const burnerCup = markNamedPart(makeMesh('stove_burner_cup', burnerGeo, matBrass));
    burnerCup.position.set(0, stoveTrayH * 0.85, 0);
    animGroup.add(burnerCup);
    burnerGeo.dispose();

    const rFlame = 0.034 * S;
    const flameGeo = makeFaceted(makeSmoothBlob(rFlame, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.05, scaleY: 0.88, scaleZ: 1.05, seed: 19
    }));
    const flameCore = markNamedPart(makeMesh('stove_ember_core', flameGeo, matEmber, false));
    flameCore.position.set(0, stoveTrayH + burnerH * 0.72, 0);
    animGroup.add(flameCore);
    flameGeo.dispose();

    // Front brass air-damper slider knob
    const damperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.6));
    const damper = makeMesh('stove_air_damper', damperGeo, matBrass);
    damper.position.set(0, stoveTrayH + 0.012 * S, stoveTrayD * 0.44);
    animGroup.add(damper);
    damperGeo.dispose();
  } else {
    // Four stamped low-profile rubber/aluminum base pads when standing directly on floor
    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.footH, 0.046 * S, 0.004 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const pad = makeMesh(`tin_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matStoveSteel);
        pad.position.set(sx * (L.tinW * 0.38), L.footH * 0.5, sz * (L.tinD * 0.34));
        animGroup.add(pad);
      }
    }
    padGeo.dispose();
  }

  // --- Primary Hollow Mess Tin Vessel ---
  const baseGeo = makeRecessedPanel(L.tinW, L.tinH, L.tinD, L.wallT, L.tinH * 0.78, L.bevelR, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('mess_tin_base', baseGeo, matTinBody));
  baseMesh.position.set(0, L.tinBaseY + L.tinH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Rolled top rim perimeter tube around vessel opening
  const rRim = 0.0085 * S;
  const rxRim = L.tinW * 0.5 + 0.002 * S;
  const rzRim = L.tinD * 0.5 + 0.002 * S;
  const rimPts = [
    [-rxRim + 0.018 * S, 0, -rzRim],
    [rxRim - 0.018 * S, 0, -rzRim],
    [rxRim, 0, -rzRim + 0.018 * S],
    [rxRim, 0, rzRim - 0.018 * S],
    [rxRim - 0.018 * S, 0, rzRim],
    [-rxRim + 0.018 * S, 0, rzRim],
    [-rxRim, 0, rzRim - 0.018 * S],
    [-rxRim, 0, -rzRim + 0.018 * S]
  ];
  const rimGeo = makeTaperedTube(rimPts, rRim, { closed: true, tubularSeg: 32, radialSeg: 8, profile: 'round' });
  const rimMesh = markNamedPart(makeMesh('mess_tin_rim', rimGeo, matTinRim));
  rimMesh.position.set(0, L.tinBaseY + L.tinH - rRim * 0.45, 0);
  animGroup.add(rimMesh);
  rimGeo.dispose();

  // Horizontal stamped stiffening bead ribs on front (+Z) and back (-Z) walls
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tinW * 0.76, 0.011 * S, 0.010 * S, 0.004 * S, 1, 2.5));
  for (const sz of [-1, 1]) {
    const rib = makeMesh(`mess_tin_rib_${sz > 0 ? 'f' : 'b'}`, ribGeo, matTinRim);
    rib.position.set(0, L.tinBaseY + L.tinH * 0.30, sz * (L.tinD * 0.5 + 0.003 * S));
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // Left-side (-X) leather carry strap loop + brass D-ring anchor (macro asymmetry)
  const strapBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.044 * S, 0.056 * S, 0.005 * S, 1, 2.6));
  const strapBracket = makeMesh('side_strap_bracket', strapBracketGeo, matBrass);
  strapBracket.position.set(-L.tinW * 0.5 - 0.005 * S, L.tinBaseY + L.tinH * 0.56, 0);
  animGroup.add(strapBracket);
  strapBracketGeo.dispose();

  const strapLoopPts = [
    [0, 0.012 * S, -0.016 * S],
    [-0.022 * S, -0.006 * S, -0.014 * S],
    [-0.026 * S, -0.036 * S, 0],
    [-0.022 * S, -0.006 * S, 0.014 * S],
    [0, 0.012 * S, 0.016 * S]
  ];
  const strapLoopGeo = makeTaperedTube(strapLoopPts, 0.0075 * S, { tubularSeg: 14, radialSeg: 8, profile: 'strap', aspect: 1.8 });
  const strapLoop = markNamedPart(makeMesh('side_carry_strap', strapLoopGeo, matLeather));
  strapLoop.position.set(-L.tinW * 0.5 - 0.004 * S, L.tinBaseY + L.tinH * 0.52, 0);
  animGroup.add(strapLoop);
  strapLoopGeo.dispose();

  // Front graduation scale decal on +Z face
  const matScaleDecal = makeCanvasDecal('mat_tin_scale_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.decalInk;
    ctx2d.fillStyle = pal.decalInk;
    ctx2d.lineWidth = 4;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    const marks = [['600', 0.24], ['400', 0.52], ['200 ml', 0.80]];
    for (const [label, frac] of marks) {
      const y = h * frac;
      ctx2d.beginPath();
      ctx2d.moveTo(16, y);
      ctx2d.lineTo(64, y);
      ctx2d.stroke();
      ctx2d.fillText(label, 76, y + 9, w - 92);
    }
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.10 });
  mountSurfaceDecal('mess_tin_graduations', baseMesh, matScaleDecal, [0.115 * S, 0.062 * S], {
    face: '+z',
    offsetUV: [-0.105 * S, 0.015 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Front spring-clip catch plate on tin body
  const catchPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  const catchPlate = markNamedPart(makeMesh('tin_front_catch', catchPlateGeo, matBrass));
  catchPlate.position.set(0, L.tinBaseY + L.tinH * 0.72, L.tinD * 0.5 + 0.005 * S);
  animGroup.add(catchPlate);
  catchPlateGeo.dispose();

  // --- Optional Interior Simmering Camp Meal & Nested Folding Spork ---
  if (L.hasCampMeal) {
    const stewGeo = makeSmoothBlob(L.innerW * 0.34, {
      wSeg: 14, hSeg: 8, amp: 0.05, freq: 3.2,
      scaleX: 1.28, scaleY: 0.26, scaleZ: (L.innerD / L.innerW) * 1.18, seed: 11
    });
    const stewMesh = markNamedPart(makeMesh('camp_meal_stew', stewGeo, matStew));
    stewMesh.position.set(0, L.cavityFloorY + 0.036 * S, 0);
    animGroup.add(stewMesh);
    stewGeo.dispose();

    const rCarrot = 0.020 * S;
    const carrotGeo = makeLatheProfile([
      [0, -0.008 * S], [rCarrot, -0.008 * S], [rCarrot, 0.008 * S], [0, 0.008 * S]
    ], 10);
    const herbGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.5, scaleX: 1.2, scaleY: 0.6, scaleZ: 0.9, seed: 23 });
    for (const [idx, cx, cz] of [[1, -0.072, 0.032], [2, 0.058, -0.028], [3, -0.012, -0.042]]) {
      const veg = makeMesh(`meal_veg_chunk_${idx}`, idx === 2 ? herbGeo : carrotGeo, idx === 2 ? matVeg : matGrip);
      veg.position.set(cx * S, L.cavityFloorY + 0.062 * S, cz * S);
      veg.rotation.set(0.18 * idx, 0.55 * idx, -0.14 * idx);
      animGroup.add(veg);
    }
    carrotGeo.dispose();
    herbGeo.dispose();

    // Nested titanium camp spoon resting cleanly inside cavity bounds
    const spoonStem = makeStrutBetween(
      'camp_spoon_stem',
      [-L.innerW * 0.32, L.cavityFloorY + 0.072 * S, -L.innerD * 0.20],
      [L.innerW * 0.22, L.cavityFloorY + 0.080 * S, L.innerD * 0.14],
      [0.0055 * S, 0.0065 * S],
      matTinRim,
      { embed: 0.004 * S, radialSeg: 8, parent: animGroup }
    );
    markNamedPart(spoonStem);
    const spoonBowlGeo = makeSmoothBlob(0.024 * S, { wSeg: 10, hSeg: 6, amp: 0.04, freq: 2.0, scaleX: 1.25, scaleY: 0.32, scaleZ: 0.85, seed: 5 });
    const spoonBowl = makeMesh('camp_spoon_bowl', spoonBowlGeo, matTinRim);
    spoonBowl.position.set(L.innerW * 0.24, L.cavityFloorY + 0.080 * S, L.innerD * 0.16);
    spoonBowl.rotation.y = -0.52;
    animGroup.add(spoonBowl);
    spoonBowlGeo.dispose();
  }

  // --- Articulated Folding Wire Handle (`handle_pivot` on +X side) ---
  const mountPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.062 * S, 0.092 * S, 0.005 * S, 1, 2.8));
  const mountPlate = markNamedPart(makeMesh('handle_mount_plate', mountPlateGeo, matStoveSteel));
  mountPlate.position.set(L.handleMountX + 0.005 * S, L.handleMountY, 0);
  animGroup.add(mountPlate);
  mountPlateGeo.dispose();

  const rRivet = 0.0075 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const [rIdx, rz] of [[1, -0.028 * S], [2, 0.028 * S]]) {
    const rv = makeMesh(`handle_rivet_${rIdx}`, rivetGeo, matBrass);
    rv.position.set(L.handleMountX + 0.013 * S, L.handleMountY, rz);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [L.handleMountX + 0.012 * S, L.handleMountY, 0], {
    role: 'handle_fold',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-25, 65] }
  }));
  const handleOffset = makeOffsetGroup(handlePivot, 'handle_fold_offset', { rot: [0, 0, 0.08] });

  const rWire = 0.0055 * S;
  const wirePts = [
    [-0.006 * S, 0, -0.026 * S],
    [L.handleLen * 0.45, 0.004 * S, -0.022 * S],
    [L.handleLen, 0.006 * S, -0.014 * S],
    [L.handleLen + 0.012 * S, 0.006 * S, 0],
    [L.handleLen, 0.006 * S, 0.014 * S],
    [L.handleLen * 0.45, 0.004 * S, 0.022 * S],
    [-0.006 * S, 0, 0.026 * S]
  ];
  const wireGeo = makeTaperedTube(wirePts, rWire, { tubularSeg: 24, radialSeg: 8, profile: 'round' });
  const wireMesh = markNamedPart(makeMesh('handle_wire_bail', wireGeo, matTinRim));
  handleOffset.add(wireMesh);
  wireGeo.dispose();

  const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handleLen * 0.56, 0.026 * S, 0.044 * S, 0.010 * S, 2, 2.4));
  const gripMesh = markNamedPart(makeMesh('handle_grip_sleeve', gripGeo, matGrip));
  gripMesh.position.set(L.handleLen * 0.72, 0.006 * S, 0);
  handleOffset.add(gripMesh);
  gripGeo.dispose();

  // --- Rear Twin Knuckle Hinges + Bridge Pin ---
  const rHinge = 0.011 * S;
  const hingeBarrelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, rHinge * 2.0, rHinge * 2.2, 0.005 * S, 1, 2.6));
  for (const [hIdx, hx] of [[1, -L.tinW * 0.28], [2, L.tinW * 0.28]]) {
    const barrel = makeMesh(`lid_hinge_barrel_${hIdx}`, hingeBarrelGeo, matStoveSteel);
    barrel.position.set(hx, L.lidHingeY - 0.004 * S, L.lidHingeZ - 0.006 * S);
    animGroup.add(barrel);
  }
  hingeBarrelGeo.dispose();
  makeStrutBetween(
    'lid_hinge_pin',
    [-L.tinW * 0.34, L.lidHingeY - 0.004 * S, L.lidHingeZ - 0.006 * S],
    [L.tinW * 0.34, L.lidHingeY - 0.004 * S, L.lidHingeZ - 0.006 * S],
    0.0055 * S,
    matBrass,
    { embed: 0.004 * S, radialSeg: 8, parent: animGroup }
  );

  // --- Articulated Hinged Lid (`lid_pivot` at upper-rear rim) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  // Inverted hollow lid shell so closed lid clears interior camp meal cleanly
  const lidGeo = makeRecessedPanel(L.lidW, L.lidH, L.lidD, L.wallT * 0.85, L.lidH * 0.62, L.bevelR * 0.85, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('mess_tin_lid', lidGeo, matTinBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.lidD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Raised stamped lid crown trim plate
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW * 0.80, 0.010 * S, L.lidD * 0.72, 0.005 * S, 2, 2.5));
  const crownMesh = makeMesh('lid_crown_plate', crownGeo, matTinRim);
  crownMesh.position.set(0, L.lidH + 0.002 * S, L.lidD * 0.5);
  lidOffset.add(crownMesh);
  crownGeo.dispose();

  // Lid top D-ring pull tab + bracket
  const pullBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.012 * S, 0.022 * S, 0.004 * S, 1, 2.6));
  const pullBracket = makeMesh('lid_pull_bracket', pullBracketGeo, matBrass);
  pullBracket.position.set(0, L.lidH + 0.010 * S, L.lidD * 0.76);
  lidOffset.add(pullBracket);
  pullBracketGeo.dispose();

  const pullRingGeo = new THREE.TorusGeometry(0.022 * S, 0.005 * S, 8, 14);
  const pullRing = markNamedPart(makeMesh('lid_pull_ring', pullRingGeo, matStoveSteel));
  pullRing.rotation.x = Math.PI * 0.42;
  pullRing.position.set(0, L.lidH + 0.016 * S, L.lidD * 0.70);
  lidOffset.add(pullRing);
  pullRingGeo.dispose();

  // Front lid latch clasp tongue
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.048 * S, 0.012 * S, 0.004 * S, 1, 2.6));
  const clasp = markNamedPart(makeMesh('lid_front_clasp', claspGeo, matBrass));
  clasp.position.set(0, -0.006 * S, L.lidD + 0.005 * S);
  lidOffset.add(clasp);
  claspGeo.dispose();

  // Top-down camp emblem decal on lid crown
  const matLidDecal = makeCanvasDecal('mat_tin_lid_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.decalInk;
    ctx2d.fillStyle = pal.decalInk;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.24, h * 0.62);
    ctx2d.lineTo(w * 0.42, h * 0.28);
    ctx2d.lineTo(w * 0.56, h * 0.52);
    ctx2d.lineTo(w * 0.68, h * 0.34);
    ctx2d.lineTo(w * 0.78, h * 0.62);
    ctx2d.stroke();
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CAMP 750ML', w * 0.5, h * 0.84, w - 52);
  }, { width: 256, height: 160, roughness: 0.40, metalness: 0.14 });
  mountSurfaceDecal('lid_camp_emblem', crownMesh, matLidDecal, [0.165 * S, 0.100 * S], {
    face: '+y',
    offsetUV: [0, 0.015 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: lidOffset
  });

  // --- Standard Sockets & Analytical Collider ---
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.03 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.008 * S, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_mess_tin_body',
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