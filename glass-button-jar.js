// Asset: glass_button_jar | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi bail-top apothecary glass jar packed with sculpted sewing buttons, cork coaster, brass wire clasp, and kraft label.
// Rig: hinge_mechanism (`lid_pivot` at rear neck hinge opening around -X) with `interior_socket` and `top_stack` sockets.

export const meta = {
  id: 'glass_button_jar',
  name: 'Glass Button Jar',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_container', 'crafting_material', 'customizable_colorway'],
  sceneTags: ['crafting', 'sewing', 'buttons', 'glass', 'jar', 'cozy', 'atelier', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside jar cavity above the button pile for tiny pickups or fairy lights',
    top_stack: 'Top center of closed lid finial for stacking small craft props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tailor_vintage',
      options: ['tailor_vintage', 'pastel_atelier', 'apothecary_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    jarHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.48,
      step: 0.02
    },
    fillLevel: {
      type: 'select',
      group: 'structure',
      default: 'full',
      options: ['half', 'full', 'overflow']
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
      label: 'Vintage Tailor Jar',
      values: { colorway: 'tailor_vintage', accentColor: '', jarHeight: 0.36, fillLevel: 'full', openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Half-Full Mini Jar',
      values: { colorway: 'pastel_atelier', accentColor: '', jarHeight: 0.28, fillLevel: 'half', openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Overflowing Atelier Jar',
      values: { colorway: 'apothecary_amber', accentColor: '', jarHeight: 0.46, fillLevel: 'overflow', openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Firefly Craft Jar',
      values: { colorway: 'tailor_vintage', accentColor: '#FF9E2C', jarHeight: 0.38, fillLevel: 'full', openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Spilled Jar',
      values: { colorway: 'pastel_atelier', accentColor: '#FF3B6B', jarHeight: 0.32, fillLevel: 'overflow', openAmount: 0.8, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'wooden_thread_spool_rack',
    'vintage_pincushion_tomato',
    'brass_tailor_shears',
    'woven_sewing_basket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeStrutBetween, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tailor_vintage', 'pastel_atelier', 'apothecary_amber'], 'tailor_vintage');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const jarHeight = clamp(options.jarHeight, 0.28, 0.48, 0.36);
  const fillLevel = pick(options.fillLevel, ['half', 'full', 'overflow'], 'full');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, jarHeight, fillLevel, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    tailor_vintage: {
      glass: '#D6EEF8',
      metal: '#D4A24C',
      gasket: '#C94A38',
      cork: '#B08556',
      twine: '#C8A679',
      tag: '#F4E4C8',
      btnA: '#C93B4B',
      btnB: '#2F6FD6',
      btnC: '#FFF6E5',
      btnD: '#3B8C5A',
      wood: '#7A4E2D',
      glow: '#FF9E2C'
    },
    pastel_atelier: {
      glass: '#E2F4FC',
      metal: '#C4CCD6',
      gasket: '#FF8A80',
      cork: '#C29B6E',
      twine: '#D8BFA0',
      tag: '#FFF7EC',
      btnA: '#F48FB1',
      btnB: '#64B5F6',
      btnC: '#FFF3C4',
      btnD: '#81C784',
      wood: '#9C6B3F',
      glow: '#00E5FF'
    },
    apothecary_amber: {
      glass: '#E8C58E',
      metal: '#B8843B',
      gasket: '#6E3B2B',
      cork: '#8F643E',
      twine: '#A88255',
      tag: '#EBD5B3',
      btnA: '#D96B27',
      btnB: '#3B7A75',
      btnC: '#F6E8CE',
      btnD: '#8C3B4A',
      wood: '#5C3820',
      glow: '#FFAE42'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.tailor_vintage;
  const glowHex = resolveHex(accentColor, pal.glow);
  const btnAHex = resolveHex(accentColor, pal.btnA);

  const S = scaleVal;
  const coasterH = 0.018 * S;
  const bodyH = jarHeight * S;
  const rCoaster = 0.138 * S;
  const rBase = 0.112 * S;
  const rBelly = 0.132 * S;
  const rNeck = 0.088 * S;
  const rLip = 0.096 * S;
  const wallT = 0.011 * S;
  const floorT = 0.022 * S;
  const rInnerBelly = rBelly - wallT - 0.004 * S;
  const yJarBase = coasterH - 0.004 * S;
  const yBellyBot = yJarBase + bodyH * 0.14;
  const yBellyTop = yJarBase + bodyH * 0.68;
  const yNeckBot = yJarBase + bodyH * 0.80;
  const yNeckTop = yJarBase + bodyH * 0.91;
  const yRimTop = yJarBase + bodyH;
  const hingeY = yNeckTop - 0.008 * S;
  const hingeZ = -(rNeck + 0.018 * S);
  const lidDomeH = 0.044 * S;
  const finialH = 0.028 * S;
  const L = strictLayout({
    S, coasterH, bodyH, rCoaster, rBase, rBelly, rNeck, rLip, wallT, floorT,
    rInnerBelly, yJarBase, yBellyBot, yBellyTop, yNeckBot, yNeckTop, yRimTop,
    hingeY, hingeZ, lidDomeH, finialH
  });

  const matGlass = makeMat('mat_jar_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    side: THREE.FrontSide,
    depthWrite: false,
    transparentLayer: 'outer',
    renderOrder: 8
  });
  const matMetal = makeMat('mat_jar_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matGasket = makeMat('mat_jar_gasket', 'secondary_trim', {
    color: pal.gasket,
    roughness: 0.72,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matCork = makeMat('mat_jar_cork', 'wood_natural', {
    color: pal.cork,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cork'
  });
  const matTwine = makeMat('mat_jar_twine', 'cloth_accent', {
    color: pal.twine,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matTag = makeMat('mat_jar_tag', 'secondary_trim', {
    color: pal.tag,
    roughness: 0.82,
    metalness: 0.02
  });
  const matBtnA = makeMat('mat_btn_primary', 'primary_surface', {
    color: btnAHex,
    roughness: 0.38,
    metalness: 0.06
  });
  const matBtnB = makeMat('mat_btn_blue', 'cloth_accent', {
    color: pal.btnB,
    roughness: 0.36,
    metalness: 0.06
  });
  const matBtnC = makeMat('mat_btn_pearl', 'secondary_trim', {
    color: pal.btnC,
    roughness: 0.24,
    metalness: 0.14
  });
  const matBtnD = makeMat('mat_btn_green', 'primary_surface', {
    color: pal.btnD,
    roughness: 0.42,
    metalness: 0.05
  });
  const matBtnWood = makeMat('mat_btn_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02
  });
  const matGlowBead = makeMat('mat_jar_glow_bead', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tailor_vintage;
    const gHex = rHex(applied.accentColor, p.glow);
    const aHex = rHex(applied.accentColor, p.btnA);
    if (matByName.mat_jar_glass) matByName.mat_jar_glass.color.set(p.glass);
    if (matByName.mat_jar_metal) matByName.mat_jar_metal.color.set(p.metal);
    if (matByName.mat_jar_gasket) matByName.mat_jar_gasket.color.set(p.gasket);
    if (matByName.mat_jar_cork) matByName.mat_jar_cork.color.set(p.cork);
    if (matByName.mat_jar_twine) matByName.mat_jar_twine.color.set(p.twine);
    if (matByName.mat_jar_tag) matByName.mat_jar_tag.color.set(p.tag);
    if (matByName.mat_btn_primary) matByName.mat_btn_primary.color.set(aHex);
    if (matByName.mat_btn_blue) matByName.mat_btn_blue.color.set(p.btnB);
    if (matByName.mat_btn_pearl) matByName.mat_btn_pearl.color.set(p.btnC);
    if (matByName.mat_btn_green) matByName.mat_btn_green.color.set(p.btnD);
    if (matByName.mat_btn_wood) matByName.mat_btn_wood.color.set(p.wood);
    if (matByName.mat_jar_glow_bead) {
      matByName.mat_jar_glow_bead.color.set(gHex);
      setDayEmissive(matByName.mat_jar_glow_bead, gHex, 0.16);
      setNightEmissive(matByName.mat_jar_glow_bead, gHex, 1.45);
    }
  });

  const radSeg = lodSeg(26, 16);

  // 1. Sculpted Cork Coaster Plinth (grounding base at y = 0)
  const coasterGeo = makeLatheProfile([
    [0, 0],
    [L.rCoaster * 0.94, 0],
    [L.rCoaster, L.coasterH * 0.28],
    [L.rCoaster, L.coasterH * 0.78],
    [L.rCoaster * 0.95, L.coasterH],
    [L.rBase * 0.92, L.coasterH],
    [L.rBase * 0.88, L.coasterH * 0.72],
    [0, L.coasterH * 0.72]
  ], radSeg);
  const coasterMesh = markNamedPart(makeMesh('jar_cork_coaster', coasterGeo, matCork));
  animGroup.add(coasterMesh);
  coasterGeo.dispose();

  // 2. Watertight Hollow Glass Jar Body
  const jarProfile = [
    [0, L.yJarBase],
    [L.rBase * 0.84, L.yJarBase],
    [L.rBase, L.yJarBase + 0.012 * S],
    [L.rBelly * 0.98, L.yBellyBot],
    [L.rBelly, (L.yBellyBot + L.yBellyTop) * 0.5],
    [L.rBelly * 0.97, L.yBellyTop],
    [L.rBelly * 0.86, L.yBellyTop + (L.yNeckBot - L.yBellyTop) * 0.45],
    [L.rNeck, L.yNeckBot],
    [L.rNeck * 0.97, (L.yNeckBot + L.yNeckTop) * 0.5],
    [L.rLip, L.yNeckTop],
    [L.rLip, L.yRimTop - 0.006 * S],
    [L.rLip - 0.005 * S, L.yRimTop],
    [L.rLip - L.wallT, L.yRimTop],
    [L.rNeck - L.wallT, L.yNeckBot],
    [L.rInnerBelly, L.yBellyTop - 0.01 * S],
    [L.rInnerBelly, L.yBellyBot],
    [L.rBase - L.wallT - 0.006 * S, L.yJarBase + L.floorT],
    [0, L.yJarBase + L.floorT]
  ];
  const jarGeo = makeLatheProfile(jarProfile, radSeg);
  const jarMesh = markNamedPart(makeMesh('jar_glass_body', jarGeo, matGlass, false));
  animGroup.add(jarMesh);
  jarGeo.dispose();

  // 3. Sculpted Sewing Buttons Inside Jar (Layered + Staggered)
  const rBtnBase = 0.029 * S;
  const btnThick = 0.009 * S;
  const buttonGeo = makeLatheProfile([
    [0, -btnThick * 0.5],
    [rBtnBase * 0.86, -btnThick * 0.5],
    [rBtnBase, -btnThick * 0.18],
    [rBtnBase, btnThick * 0.28],
    [rBtnBase * 0.86, btnThick * 0.52],
    [rBtnBase * 0.70, btnThick * 0.52],
    [rBtnBase * 0.62, btnThick * 0.24],
    [0, btnThick * 0.20]
  ], lodSeg(14, 10));

  const stitchGeo = makeBeveledExtrude(
    [[-0.008 * S, -0.002 * S], [0.008 * S, -0.002 * S], [0.008 * S, 0.002 * S], [-0.008 * S, 0.002 * S]],
    0.0026 * S, 0.0008 * S, { axis: 'y' }
  );

  const btnMats = [matBtnA, matBtnB, matBtnC, matBtnD, matBtnWood, matMetal];
  const layerCount = fillLevel === 'half' ? 3 : (fillLevel === 'full' ? 5 : 6);
  const yInnerStart = L.yJarBase + L.floorT + btnThick * 0.9;
  const yFillMax = fillLevel === 'half'
    ? L.yJarBase + L.bodyH * 0.44
    : (fillLevel === 'full' ? L.yJarBase + L.bodyH * 0.69 : L.yJarBase + L.bodyH * 0.77);
  const yStep = layerCount > 1 ? (yFillMax - yInnerStart) / (layerCount - 1) : 0;

  let btnIdx = 0;
  for (let ly = 0; ly < layerCount; ly++) {
    const yCur = yInnerStart + ly * yStep;
    const isTopLayer = ly === layerCount - 1;
    const ringCount = ly === 0 ? 4 : (isTopLayer && fillLevel === 'overflow' ? 4 : 5);
    const maxRingR = Math.max(0.02 * S, L.rInnerBelly - rBtnBase * 1.08);
    const rRing = ly % 2 === 0 ? maxRingR * 0.84 : maxRingR * 0.72;

    // Center button in each layer
    btnIdx += 1;
    const isGlowCenter = isTopLayer && ly >= 2;
    const centerMat = isGlowCenter ? matGlowBead : btnMats[(btnIdx + ly) % btnMats.length];
    const centerBtn = makeMesh(`jar_button_${btnIdx}`, buttonGeo, centerMat);
    const cScale = 0.86 + rand() * 0.26;
    centerBtn.scale.set(cScale, 1.0, cScale);
    centerBtn.position.set((rand() - 0.5) * 0.014 * S, yCur + (rand() - 0.5) * 0.005 * S, (rand() - 0.5) * 0.014 * S);
    centerBtn.rotation.set((rand() - 0.5) * 0.48, rand() * Math.PI * 2, (rand() - 0.5) * 0.48);
    animGroup.add(centerBtn);

    if (isTopLayer) {
      const st1 = makeMesh(`jar_button_stitch_${btnIdx}_a`, stitchGeo, matTwine, false);
      st1.position.set(0, btnThick * 0.24, 0);
      st1.rotation.y = Math.PI * 0.25;
      centerBtn.add(st1);
      const st2 = makeMesh(`jar_button_stitch_${btnIdx}_b`, stitchGeo, matTwine, false);
      st2.position.set(0, btnThick * 0.26, 0);
      st2.rotation.y = -Math.PI * 0.25;
      centerBtn.add(st2);
    }

    for (let i = 0; i < ringCount; i++) {
      btnIdx += 1;
      const ang = (i / ringCount) * Math.PI * 2 + ly * 0.68 + (rand() - 0.5) * 0.25;
      const rad = rRing * (0.86 + rand() * 0.14);
      const isFairy = isTopLayer && i === 0;
      const bMat = isFairy ? matGlowBead : btnMats[(btnIdx * 3 + ly) % btnMats.length];
      const bMesh = makeMesh(`jar_button_${btnIdx}`, buttonGeo, bMat);
      const bScale = 0.80 + rand() * 0.30;
      bMesh.scale.set(bScale, 1.0, bScale);
      bMesh.position.set(
        Math.cos(ang) * rad,
        yCur + (rand() - 0.5) * 0.012 * S,
        Math.sin(ang) * rad
      );
      bMesh.rotation.set(
        (rand() - 0.5) * 0.85,
        ang + rand() * 1.4,
        (rand() - 0.5) * 0.85
      );
      animGroup.add(bMesh);
    }
  }

  // Overflow spilled buttons resting on tabletop outside coaster
  if (fillLevel === 'overflow') {
    const spillSpecs = [
      { id: 1, x: L.rCoaster + rBtnBase * 1.25, z: 0.068 * S, y: btnThick * 0.5, rx: 0, rz: 0, mat: matBtnA, sc: 1.08 },
      { id: 2, x: L.rCoaster + rBtnBase * 0.72, z: 0.118 * S, y: btnThick * 0.5, rx: 0, rz: 0, mat: matBtnC, sc: 0.94 },
      { id: 3, x: -(L.rCoaster + rBtnBase * 1.05), z: 0.088 * S, y: btnThick * 0.5, rx: 0, rz: 0, mat: matBtnB, sc: 1.02 },
      { id: 4, x: L.rCoaster + rBtnBase * 1.55, z: 0.102 * S, y: btnThick * 1.35, rx: 0.22, rz: -0.26, mat: matBtnWood, sc: 0.90 }
    ];
    for (const sp of spillSpecs) {
      const sBtn = markNamedPart(makeMesh(`spilled_button_${sp.id}`, buttonGeo, sp.mat));
      sBtn.scale.set(sp.sc, 1.0, sp.sc);
      sBtn.position.set(sp.x, sp.y, sp.z);
      sBtn.rotation.set(sp.rx, sp.id * 1.1, sp.rz);
      animGroup.add(sBtn);
    }
  }
  buttonGeo.dispose();
  stitchGeo.dispose();

  // 4. Brass Neck Clamping Band, Rear Hinge Knuckle & Front Bail Clasp
  const collarGeo = new THREE.TorusGeometry(L.rNeck + 0.006 * S, 0.0055 * S, 8, radSeg);
  const collarMesh = markNamedPart(makeMesh('jar_neck_collar', collarGeo, matMetal));
  collarMesh.rotation.x = Math.PI * 0.5;
  collarMesh.position.set(0, L.hingeY, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const hingeBarrelGeo = new THREE.CylinderGeometry(0.0085 * S, 0.0085 * S, 0.044 * S, 10);
  const hingeBarrel = markNamedPart(makeMesh('jar_rear_hinge_barrel', hingeBarrelGeo, matMetal));
  hingeBarrel.rotation.z = Math.PI * 0.5;
  hingeBarrel.position.set(0, L.hingeY, L.hingeZ);
  animGroup.add(hingeBarrel);
  hingeBarrelGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `jar_hinge_ear_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.018 * S, L.hingeY, -(L.rNeck + 0.003 * S)],
      [sx * 0.018 * S, L.hingeY, L.hingeZ],
      0.0045 * S, matMetal, { embed: 0.004 * S, parent: animGroup }
    );
  }

  // Front bail wire lever clasp (+Z affordance)
  const claspAnchorZ = L.rNeck + 0.014 * S;
  const frontBracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.016 * S, -0.010 * S], [0.016 * S, -0.010 * S], [0.012 * S, 0.010 * S], [-0.012 * S, 0.010 * S]],
    0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S }
  ));
  const frontBracket = markNamedPart(makeMesh('jar_front_clasp_anchor', frontBracketGeo, matMetal));
  frontBracket.position.set(0, L.hingeY, L.rNeck + 0.007 * S);
  animGroup.add(frontBracket);
  frontBracketGeo.dispose();

  const bailLeverPts = [
    [-0.018 * S, L.hingeY, claspAnchorZ],
    [-0.024 * S, L.hingeY - 0.028 * S, claspAnchorZ + 0.014 * S],
    [-0.016 * S, L.hingeY - 0.056 * S, claspAnchorZ + 0.016 * S],
    [0, L.hingeY - 0.062 * S, claspAnchorZ + 0.018 * S],
    [0.016 * S, L.hingeY - 0.056 * S, claspAnchorZ + 0.016 * S],
    [0.024 * S, L.hingeY - 0.028 * S, claspAnchorZ + 0.014 * S],
    [0.018 * S, L.hingeY, claspAnchorZ]
  ];
  const bailLeverGeo = makeTaperedTube(bailLeverPts, 0.0036 * S, 18, 8);
  const bailLever = markNamedPart(makeMesh('jar_front_bail_lever', bailLeverGeo, matMetal));
  animGroup.add(bailLever);
  bailLeverGeo.dispose();

  // 5. Braided Twine Collar + Hanging Asymmetric Kraft Craft Tag
  const twineGeo = wrapRibbonOnSurface(L.rNeck + 0.004 * S, L.yNeckBot + 0.002 * S, L.yNeckBot + 0.022 * S, {
    turns: 2.2,
    samples: 42,
    thickness: 0.0045 * S,
    width: 0.007 * S,
    embed: 0.001 * S,
    startDeg: 35,
    profile: 'strap'
  });
  const twineMesh = markNamedPart(makeMesh('jar_neck_twine', twineGeo, matTwine));
  animGroup.add(twineMesh);
  twineGeo.dispose();

  const tagAnchorX = -(L.rNeck + 0.006 * S) * 0.76;
  const tagAnchorZ = (L.rNeck + 0.006 * S) * 0.65;
  const tagTopX = -(L.rBelly + 0.004 * S) * 0.74;
  const tagTopY = L.yBellyTop - 0.016 * S;
  const tagTopZ = (L.rBelly + 0.004 * S) * 0.64;

  const knotGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  const knotMesh = makeMesh('jar_twine_knot', knotGeo, matTwine);
  knotMesh.position.set(tagAnchorX, L.yNeckBot + 0.010 * S, tagAnchorZ);
  animGroup.add(knotMesh);
  knotGeo.dispose();

  makeStrutBetween(
    'jar_tag_cord',
    [tagAnchorX, L.yNeckBot + 0.010 * S, tagAnchorZ],
    [tagTopX, tagTopY + 0.014 * S, tagTopZ],
    0.0022 * S, matTwine, { embed: 0.003 * S, parent: animGroup }
  );

  const tagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.014 * S, 0.022 * S],
      [0.014 * S, 0.022 * S],
      [0.022 * S, 0.008 * S],
      [0.022 * S, -0.028 * S],
      [-0.022 * S, -0.028 * S],
      [-0.022 * S, 0.008 * S]
    ],
    0.0045 * S, 0.0012 * S, { axis: 'z', cornerRadius: 0.0025 * S }
  ));
  const tagMesh = markNamedPart(makeMesh('jar_kraft_tag', tagGeo, matTag));
  tagMesh.position.set(tagTopX, tagTopY - 0.006 * S, tagTopZ);
  tagMesh.rotation.set(0.18, -0.78, 0.12);
  animGroup.add(tagMesh);
  tagGeo.dispose();

  const eyeletGeo = new THREE.TorusGeometry(0.0042 * S, 0.0014 * S, 6, 10);
  const eyelet = makeMesh('jar_tag_eyelet', eyeletGeo, matMetal);
  eyelet.position.set(0, 0.015 * S, 0.002 * S);
  tagMesh.add(eyelet);
  eyeletGeo.dispose();

  // 6. Front Curved Vintage Apothecary Label Decal
  const matLabelDecal = makeCanvasDecal('mat_jar_label_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const pad = 10;
    ctx2d.fillStyle = '#F7EAD2';
    ctx2d.beginPath();
    ctx2d.roundRect(pad, pad, w - pad * 2, h - pad * 2, 24);
    ctx2d.fill();

    ctx2d.strokeStyle = '#7A4E2D';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.roundRect(pad + 10, pad + 10, w - (pad + 10) * 2, h - (pad + 10) * 2, 16);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.roundRect(pad + 20, pad + 20, w - (pad + 20) * 2, h - (pad + 20) * 2, 12);
    ctx2d.stroke();

    // Small illustrated 4-hole button emblem
    const cx = w * 0.5;
    const cy = h * 0.36;
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 26, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#6E4726';
    ctx2d.lineWidth = 4;
    ctx2d.stroke();
    ctx2d.fillStyle = '#5A3A22';
    for (const [hx, hy] of [[-7, -7], [7, -7], [-7, 7], [7, 7]]) {
      ctx2d.beginPath();
      ctx2d.arc(cx + hx, cy + hy, 3.5, 0, Math.PI * 2);
      ctx2d.fill();
    }

    ctx2d.fillStyle = '#4A2E19';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BUTTONS', cx, h * 0.66, w - 76);

    ctx2d.fillStyle = '#8C5230';
    ctx2d.font = 'bold 24px Georgia, serif';
    ctx2d.fillText('ATELIER · NO. 42', cx, h * 0.83, w - 86);
  }, { width: 512, height: 256, roughness: 0.78, metalness: 0.02 });

  mountSurfaceDecal('jar_front_label', jarMesh, matLabelDecal, [0.135 * S, 0.072 * S], {
    face: '+z',
    offsetUV: [0, -0.018 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 7. Hinged Bail Lid Assembly (`lid_pivot` -> `lid_open_offset`)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  const lidCenterZ = -L.hingeZ;
  const lidBaseY = L.yRimTop - L.hingeY;

  // Rubber sealing gasket ring + asymmetric pull-tab (+X)
  const gasketGeo = new THREE.TorusGeometry(L.rLip - 0.001 * S, 0.0075 * S, 10, radSeg);
  const gasketMesh = markNamedPart(makeMesh('jar_lid_gasket', gasketGeo, matGasket));
  gasketMesh.rotation.x = Math.PI * 0.5;
  gasketMesh.position.set(0, lidBaseY + 0.002 * S, lidCenterZ);
  lidOffset.add(gasketMesh);
  gasketGeo.dispose();

  const pullTabGeo = makeBeveledExtrude(
    [[0, -0.012 * S], [0.026 * S, -0.008 * S], [0.028 * S, 0.008 * S], [0, 0.012 * S]],
    0.006 * S, 0.0018 * S, { axis: 'y', cornerRadius: 0.004 * S }
  );
  const pullTab = makeMesh('jar_gasket_pulltab', pullTabGeo, matGasket);
  pullTab.position.set(L.rLip - 0.002 * S, lidBaseY + 0.002 * S, lidCenterZ);
  lidOffset.add(pullTab);
  pullTabGeo.dispose();

  // Domed Glass Lid + Chunky Finial Knob
  const lidProfile = [
    [0, lidBaseY - 0.008 * S],
    [L.rLip - L.wallT - 0.004 * S, lidBaseY - 0.008 * S],
    [L.rLip - L.wallT, lidBaseY + 0.002 * S],
    [L.rLip + 0.004 * S, lidBaseY + 0.004 * S],
    [L.rLip + 0.004 * S, lidBaseY + 0.016 * S],
    [L.rLip * 0.86, lidBaseY + L.lidDomeH * 0.72],
    [L.rLip * 0.44, lidBaseY + L.lidDomeH],
    [0.018 * S, lidBaseY + L.lidDomeH + 0.004 * S],
    [0.026 * S, lidBaseY + L.lidDomeH + L.finialH * 0.55],
    [0.022 * S, lidBaseY + L.lidDomeH + L.finialH],
    [0, lidBaseY + L.lidDomeH + L.finialH + 0.003 * S]
  ];
  const lidGeo = makeLatheProfile(lidProfile, radSeg);
  const lidMesh = markNamedPart(makeMesh('jar_glass_lid', lidGeo, matGlass, false));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Wire Bail Crown Arch connecting hinge knuckle over the lid dome to front catch
  const crownWirePts = [
    [-0.018 * S, 0, 0],
    [-0.022 * S, lidBaseY + 0.016 * S, lidCenterZ - L.rLip * 0.96],
    [-0.016 * S, lidBaseY + L.lidDomeH * 0.92, lidCenterZ - L.rLip * 0.45],
    [0, lidBaseY + L.lidDomeH + 0.006 * S, lidCenterZ],
    [0.016 * S, lidBaseY + L.lidDomeH * 0.92, lidCenterZ + L.rLip * 0.45],
    [0.020 * S, lidBaseY + 0.016 * S, lidCenterZ + L.rLip * 1.02],
    [0, lidBaseY + 0.008 * S, lidCenterZ + L.rLip * 1.08],
    [-0.020 * S, lidBaseY + 0.016 * S, lidCenterZ + L.rLip * 1.02]
  ];
  const crownWireGeo = makeTaperedTube(crownWirePts, 0.0034 * S, 24, 8);
  const crownWire = markNamedPart(makeMesh('jar_lid_wire_bail', crownWireGeo, matMetal));
  lidOffset.add(crownWire);
  crownWireGeo.dispose();

  makeStrutBetween(
    'jar_lid_hinge_arm_r',
    [0.018 * S, 0, 0],
    [0.016 * S, lidBaseY + L.lidDomeH * 0.88, lidCenterZ - L.rLip * 0.45],
    0.0034 * S, matMetal, { embed: 0.003 * S, parent: lidOffset }
  );

  // 8. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.yJarBase + L.bodyH * 0.62, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, lidBaseY + L.lidDomeH + L.finialH + 0.004 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_glass_button_jar',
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