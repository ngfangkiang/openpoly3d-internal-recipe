// Asset: specimen_jar_preserved | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-stylized apothecary specimen jar with hinged brass dome lid, protective rib cage,
// rear pressure gauge, parchment catalog tag, and coiled bioluminescent specimen in preservative fluid.

export const meta = {
  id: 'specimen_jar_preserved',
  name: 'Preserved Specimen Jar',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'light_source', 'customizable_colorway'],
  sceneTags: ['specimen', 'jar', 'alchemy', 'laboratory', 'preserved', 'curiosity', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of preservative chamber for swapping custom specimens or bubble VFX',
    top_stack: 'Top center of closed brass dome lid for stacking notes, candles, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'formaldehyde_emerald',
      options: ['formaldehyde_emerald', 'amber_alchemist', 'abyssal_violet']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    jarHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.42,
      max: 0.74,
      step: 0.04
    },
    hasBrassCage: {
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
      label: 'Formaldehyde Emerald Jar',
      values: { colorway: 'formaldehyde_emerald', accentColor: '', jarHeight: 0.56, hasBrassCage: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Uncaged Vial',
      values: { colorway: 'amber_alchemist', accentColor: '', jarHeight: 0.42, hasBrassCage: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Abyssal Vat',
      values: { colorway: 'abyssal_violet', accentColor: '', jarHeight: 0.74, hasBrassCage: true, openAmount: 0.6, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Bioluminescent Night Specimen',
      values: { colorway: 'formaldehyde_emerald', accentColor: '#00E5FF', jarHeight: 0.60, hasBrassCage: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Amber Apothecary Jar',
      values: { colorway: 'amber_alchemist', accentColor: '#FF9E2C', jarHeight: 0.66, hasBrassCage: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'alchemist_distillation_stand',
    'botanical_herb_drying_rack',
    'brass_apothecary_scale',
    'laboratory_sample_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['formaldehyde_emerald', 'amber_alchemist', 'abyssal_violet'], 'formaldehyde_emerald');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const jarHeight = clamp(options.jarHeight, 0.42, 0.74, 0.56);
  const hasBrassCage = options.hasBrassCage !== undefined ? Boolean(options.hasBrassCage) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, jarHeight, hasBrassCage, openAmount, nightMode, scale: scaleVal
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
    formaldehyde_emerald: {
      wood: '#6E4726',
      brass: '#D4A24C',
      iron: '#3A414A',
      rubber: '#6B342A',
      glass: '#B8F2E6',
      fluid: '#279B74',
      specimen: '#9C5C84',
      glow: '#40FFB8',
      wax: '#B8333E'
    },
    amber_alchemist: {
      wood: '#85532E',
      brass: '#E0AC48',
      iron: '#423934',
      rubber: '#5A3224',
      glass: '#FCE8B8',
      fluid: '#C97B24',
      specimen: '#5E7C4E',
      glow: '#FFB833',
      wax: '#9E2A2B'
    },
    abyssal_violet: {
      wood: '#4B3A42',
      brass: '#B8A078',
      iron: '#2F3440',
      rubber: '#4A2B3D',
      glass: '#C9C4F8',
      fluid: '#5C3D9E',
      specimen: '#3C8894',
      glow: '#B366FF',
      wax: '#2E6B8A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.formaldehyde_emerald;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const footH = 0.028 * S;
  const baseH = 0.095 * S;
  const rBase = 0.175 * S;
  const rBelly = 0.145 * S;
  const rNeck = 0.118 * S;
  const glassBotY = footH + baseH - 0.012 * S;
  const glassH = jarHeight * S;
  const neckY = glassBotY + glassH;
  const collarH = 0.044 * S;
  const gasketH = 0.016 * S;
  const lidHingeY = neckY + collarH * 0.5 + gasketH;
  const lidHingeZ = -(rNeck + 0.022 * S);
  const lidDomeH = 0.092 * S;
  const lidTopLocalY = lidDomeH + 0.048 * S;
  const fluidBotY = glassBotY + 0.016 * S;
  const fluidBedH = 0.052 * S;
  const fluidTopY = glassBotY + glassH * 0.84;
  const chamberMidY = glassBotY + glassH * 0.46;
  const rGauge = 0.046 * S;

  const L = strictLayout({
    S, footH, baseH, rBase, rBelly, rNeck, glassBotY, glassH, neckY,
    collarH, gasketH, lidHingeY, lidHingeZ, lidDomeH, lidTopLocalY,
    fluidBotY, fluidBedH, fluidTopY, chamberMidY, rGauge, hasBrassCage
  });

  const matWood = makeMat('mat_jar_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matBrass = makeMat('mat_jar_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_jar_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_jar_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_jar_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.26, side: THREE.FrontSide, depthWrite: false,
    renderOrder: 6, transparentLayer: 'outer'
  });
  const matFluid = makeMat('mat_jar_fluid', 'emissive_core', {
    color: pal.fluid, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.65 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });
  const matSpecimen = makeMat('mat_jar_specimen', 'organic_skin', {
    color: pal.specimen, roughness: 0.44, metalness: 0.04, microTexture: true, microKind: 'scales'
  });
  const matGlow = makeMat('mat_jar_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matWax = makeMat('mat_jar_wax', 'cloth_accent', {
    color: pal.wax, roughness: 0.48, metalness: 0.03
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.formaldehyde_emerald;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_jar_wood) matByName.mat_jar_wood.color.set(p.wood);
    if (matByName.mat_jar_brass) matByName.mat_jar_brass.color.set(p.brass);
    if (matByName.mat_jar_iron) matByName.mat_jar_iron.color.set(p.iron);
    if (matByName.mat_jar_rubber) matByName.mat_jar_rubber.color.set(p.rubber);
    if (matByName.mat_jar_glass) matByName.mat_jar_glass.color.set(p.glass);
    if (matByName.mat_jar_specimen) matByName.mat_jar_specimen.color.set(p.specimen);
    if (matByName.mat_jar_wax) matByName.mat_jar_wax.color.set(p.wax);
    if (matByName.mat_jar_fluid) {
      matByName.mat_jar_fluid.color.set(p.fluid);
      setDayEmissive(matByName.mat_jar_fluid, gHex, 0.14);
      setNightEmissive(matByName.mat_jar_fluid, gHex, 0.65);
    }
    if (matByName.mat_jar_glow) {
      matByName.mat_jar_glow.color.set(gHex);
      setDayEmissive(matByName.mat_jar_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_jar_glow, gHex, 1.45);
    }
  });

  const radialSeg = lodSeg(24, 14);

  // 1. Primary Turned Wooden Pedestal & Iron Feet
  const baseGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.96, 0],
    [L.rBase, 0.014 * S],
    [L.rBase * 0.98, 0.032 * S],
    [L.rBase * 0.88, 0.052 * S],
    [L.rBase * 0.92, 0.072 * S],
    [L.rBelly * 1.04, L.baseH],
    [0, L.baseH]
  ], radialSeg);
  const baseMesh = markNamedPart(makeMesh('jar_pedestal_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.030 * S, L.footH * 0.45],
    [0.022 * S, L.footH + 0.010 * S],
    [0, L.footH + 0.010 * S]
  ], lodSeg(12, 8));
  for (let i = 0; i < 4; i++) {
    const ang = (i + 0.5) * Math.PI * 0.5;
    const foot = makeMesh(`jar_foot_${i + 1}`, footGeo, matIron);
    foot.position.set(Math.cos(ang) * (L.rBase * 0.72), 0, Math.sin(ang) * (L.rBase * 0.72));
    animGroup.add(foot);
  }
  footGeo.dispose();

  // Lower brass retention collar + rivets
  const lowCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBelly * 1.07, 0],
    [L.rBelly * 1.09, 0.018 * S],
    [L.rBelly * 1.05, 0.040 * S],
    [L.rBelly * 0.94, 0.044 * S],
    [0, 0.044 * S]
  ], radialSeg));
  const lowCollar = markNamedPart(makeMesh('jar_lower_collar', lowCollarGeo, matBrass));
  lowCollar.position.set(0, L.footH + L.baseH - 0.010 * S, 0);
  animGroup.add(lowCollar);
  lowCollarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2;
    const riv = makeMesh(`jar_base_rivet_${i + 1}`, rivetGeo, matBrass);
    riv.position.set(
      Math.cos(ang) * (L.rBelly * 1.08),
      L.footH + L.baseH + 0.010 * S,
      Math.sin(ang) * (L.rBelly * 1.08)
    );
    animGroup.add(riv);
  }

  // Front nameplate + parchment specimen catalog decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.142 * S, 0.056 * S, 0.022 * S, 0.007 * S, 1, 2.5));
  const plaque = markNamedPart(makeMesh('jar_front_plaque', plaqueGeo, matBrass));
  plaque.position.set(0, L.footH + L.baseH * 0.46, L.rBase * 0.93);
  animGroup.add(plaque);
  plaqueGeo.dispose();

  const matLabelDecal = makeCanvasDecal('mat_jar_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EFE2C6';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E4726';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#B8893A';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#3B2614';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SPECIMEN #042', w * 0.5, h * 0.40, w - 48);
    ctx2d.fillStyle = '#7A2E2A';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('PRESERVED · CLASS IV', w * 0.5, h * 0.70, w - 48);
  }, { width: 256, height: 128, roughness: 0.72, metalness: 0.02 });
  mountSurfaceDecal('jar_catalog_label', plaque, matLabelDecal, [0.118 * S, 0.042 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Interior Preservative Fluid Bed, Meniscus Ring & Coiled Preserved Specimen
  const fluidBedGeo = makeLatheProfile([
    [0, 0],
    [L.rBelly * 0.89, 0],
    [L.rBelly * 0.90, L.fluidBedH * 0.75],
    [L.rBelly * 0.86, L.fluidBedH],
    [0, L.fluidBedH]
  ], radialSeg);
  const fluidBed = markNamedPart(makeMesh('jar_fluid_bed', fluidBedGeo, matFluid, false));
  fluidBed.position.set(0, L.fluidBotY, 0);
  animGroup.add(fluidBed);
  fluidBedGeo.dispose();

  const meniscusGeo = new THREE.TorusGeometry(L.rBelly * 0.86, 0.0085 * S, 8, radialSeg);
  const meniscus = makeMesh('jar_fluid_meniscus', meniscusGeo, matFluid, false);
  meniscus.rotation.x = Math.PI * 0.5;
  meniscus.position.set(0, L.fluidTopY, 0);
  animGroup.add(meniscus);
  meniscusGeo.dispose();

  // Specimen anchor stem (grounds the specimen cleanly to the fluid bed)
  const specSpanH = (L.fluidTopY - L.fluidBotY - L.fluidBedH) * 0.86;
  const specBaseY = L.fluidBotY + L.fluidBedH * 0.72;
  const specStem = makeStrutBetween(
    'specimen_anchor_stem',
    [0, specBaseY - 0.012 * S, 0],
    [0, specBaseY + specSpanH * 0.36, 0],
    [0.011 * S, 0.008 * S],
    matBrass,
    { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
  );
  markNamedPart(specStem);

  // Sculpted coiled tentacle / spiral organism
  const coilPts = [];
  const coilRadii = [];
  const coilSteps = 15;
  for (let i = 0; i <= coilSteps; i++) {
    const t = i / coilSteps;
    const ang = t * Math.PI * 2.55 - 0.4;
    const rOrbit = L.rBelly * (0.34 * (1 - t * 0.48) + 0.06 * Math.sin(t * Math.PI * 2));
    const py = specBaseY + t * specSpanH;
    coilPts.push([Math.cos(ang) * rOrbit, py, Math.sin(ang) * rOrbit]);
    coilRadii.push((0.032 * (1 - t * 0.68) + 0.006 * Math.sin(t * Math.PI)) * S);
  }
  const tentacleGeo = makeTaperedTube(coilPts, coilRadii, lodSeg(20, 14), lodSeg(10, 8), {
    profile: 'round', capEnds: true
  });
  const tentacleMesh = markNamedPart(makeMesh('specimen_coiled_body', tentacleGeo, matSpecimen));
  animGroup.add(tentacleMesh);
  tentacleGeo.dispose();

  // Central bioluminescent specimen core bulb cradled inside the coil
  const coreY = specBaseY + specSpanH * 0.42;
  const coreBulbGeo = makeSmoothBlob(0.044 * S, {
    wSeg: 14, hSeg: 10, amp: 0.12, freq: 3.2, scaleX: 1.0, scaleY: 1.24, scaleZ: 0.96, seed: 19
  });
  const coreBulb = markNamedPart(makeMesh('specimen_core_bulb', coreBulbGeo, matSpecimen));
  coreBulb.position.set(0, coreY, 0);
  animGroup.add(coreBulb);
  coreBulbGeo.dispose();

  // Bioluminescent eye/spore nodes along the coil & core
  const nodeGeo = new THREE.SphereGeometry(0.0125 * S, 10, 8);
  const coreEye = makeMesh('specimen_core_eye', nodeGeo, matGlow, false);
  coreEye.position.set(0, coreY + 0.004 * S, 0.038 * S);
  coreEye.scale.set(1.25, 1.25, 0.72);
  animGroup.add(coreEye);

  for (let i = 0; i < 6; i++) {
    const idx = Math.min(coilSteps - 1, 2 + i * 2);
    const pt = coilPts[idx];
    const rLen = Math.hypot(pt[0], pt[2]) || 0.001;
    const nx = pt[0] / rLen;
    const nz = pt[2] / rLen;
    const node = makeMesh(`specimen_spore_node_${i + 1}`, nodeGeo, matGlow, false);
    node.position.set(pt[0] + nx * coilRadii[idx] * 0.78, pt[1], pt[2] + nz * coilRadii[idx] * 0.78);
    node.scale.setScalar(0.88 - i * 0.08);
    animGroup.add(node);
  }
  nodeGeo.dispose();

  // Suspended bubbles inside the preservative chamber
  const bubbleGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  const bubbleCoords = [
    [-0.068, 0.28, 0.042, 0.95],
    [0.072, 0.56, -0.035, 1.15],
    [-0.045, 0.74, -0.058, 0.78],
    [0.052, 0.82, 0.052, 0.85]
  ];
  for (let i = 0; i < bubbleCoords.length; i++) {
    const [bx, byFrac, bz, bScale] = bubbleCoords[i];
    const bub = makeMesh(`jar_bubble_${i + 1}`, bubbleGeo, matGlow, false);
    bub.position.set(bx * S, L.fluidBotY + L.fluidBedH + (L.fluidTopY - L.fluidBotY - L.fluidBedH) * byFrac, bz * S);
    bub.scale.setScalar(bScale);
    bub.userData.allowFloat = true;
    animGroup.add(bub);
  }
  bubbleGeo.dispose();

  // 3. Sculpted Bell-Jar Glass Chamber (FrontSide, depthWrite: false)
  const glassGeo = makeLatheProfile([
    [0, 0],
    [L.rBelly * 0.94, 0],
    [L.rBelly * 0.98, L.glassH * 0.08],
    [L.rBelly, L.glassH * 0.35],
    [L.rBelly * 0.99, L.glassH * 0.76],
    [L.rBelly * 0.90, L.glassH * 0.90],
    [L.rNeck * 0.96, L.glassH * 0.96],
    [L.rNeck, L.glassH],
    [0, L.glassH]
  ], radialSeg);
  const glassMesh = markNamedPart(makeMesh('jar_glass_vessel', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.glassBotY, 0);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 4. Upper Brass Neck Collar, Rubber Gasket & Wax Seal Tag
  const topCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rNeck * 1.10, 0],
    [L.rNeck * 1.14, L.collarH * 0.35],
    [L.rNeck * 1.14, L.collarH * 0.78],
    [L.rNeck * 1.06, L.collarH],
    [0, L.collarH]
  ], radialSeg));
  const topCollar = markNamedPart(makeMesh('jar_neck_collar', topCollarGeo, matBrass));
  topCollar.position.set(0, L.neckY - L.collarH * 0.5, 0);
  animGroup.add(topCollar);
  topCollarGeo.dispose();

  const gasketGeo = makeLatheProfile([
    [0, 0],
    [L.rNeck * 1.05, 0],
    [L.rNeck * 1.08, L.gasketH * 0.5],
    [L.rNeck * 1.04, L.gasketH],
    [0, L.gasketH]
  ], radialSeg);
  const gasketMesh = markNamedPart(makeMesh('jar_rubber_gasket', gasketGeo, matRubber));
  gasketMesh.position.set(0, L.neckY + L.collarH * 0.5, 0);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  // Asymmetric hanging wax seal medallion on front-right neck collar
  const waxAng = 0.58;
  const waxTopPos = [Math.sin(waxAng) * (L.rNeck * 1.10), L.neckY, Math.cos(waxAng) * (L.rNeck * 1.10)];
  const waxBotPos = [Math.sin(waxAng) * (L.rBelly * 1.06), L.neckY - 0.088 * S, Math.cos(waxAng) * (L.rBelly * 1.06)];
  makeStrutBetween('jar_wax_cord', waxTopPos, waxBotPos, 0.004 * S, matRubber, { embed: 0.008 * S, radialSeg: 6, parent: animGroup });

  const waxPts = [];
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const rad = (0.022 + (i % 2 === 0 ? 0.003 : -0.001) + (rand() - 0.5) * 0.002) * S;
    waxPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
  }
  const waxGeo = makeBeveledExtrude(waxPts, 0.010 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 });
  const waxSeal = makeMesh('jar_wax_seal', waxGeo, matWax);
  waxSeal.position.set(waxBotPos[0], waxBotPos[1], waxBotPos[2]);
  waxSeal.rotation.y = waxAng;
  animGroup.add(waxSeal);
  waxGeo.dispose();

  // 5. Optional Protective Brass Rib Cage, Mid Hoop & Side Handles (Structure Knob)
  if (L.hasBrassCage) {
    const midHoopY = L.glassBotY + L.glassH * 0.48;
    const midHoopGeo = new THREE.TorusGeometry(L.rBelly + 0.011 * S, 0.0085 * S, 8, radialSeg);
    const midHoop = markNamedPart(makeMesh('jar_cage_mid_hoop', midHoopGeo, matBrass));
    midHoop.rotation.x = Math.PI * 0.5;
    midHoop.position.set(0, midHoopY, 0);
    animGroup.add(midHoop);
    midHoopGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const ang = (i + 0.5) * Math.PI * 0.5;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const ribPts = [
        [ca * (L.rBelly * 1.04), L.footH + L.baseH + 0.014 * S, sa * (L.rBelly * 1.04)],
        [ca * (L.rBelly + 0.011 * S), L.glassBotY + L.glassH * 0.24, sa * (L.rBelly + 0.011 * S)],
        [ca * (L.rBelly + 0.012 * S), L.glassBotY + L.glassH * 0.62, sa * (L.rBelly + 0.012 * S)],
        [ca * (L.rBelly * 0.98 + 0.010 * S), L.glassBotY + L.glassH * 0.88, sa * (L.rBelly * 0.98 + 0.010 * S)],
        [ca * (L.rNeck * 1.08), L.neckY, sa * (L.rNeck * 1.08)]
      ];
      const ribGeo = makeTaperedTube(ribPts, 0.0085 * S, 12, 8, { profile: 'strap', capEnds: true });
      const rib = makeMesh(`jar_cage_rib_${i + 1}`, ribGeo, matBrass);
      animGroup.add(rib);
      ribGeo.dispose();

      const ribRiv = makeMesh(`jar_cage_rivet_${i + 1}`, rivetGeo, matIron);
      ribRiv.position.set(ca * (L.rBelly + 0.018 * S), midHoopY, sa * (L.rBelly + 0.018 * S));
      animGroup.add(ribRiv);
    }

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const hX = sx * (L.rBelly + 0.010 * S);
      const handlePts = [
        [hX, midHoopY + 0.052 * S, 0],
        [hX + sx * 0.036 * S, midHoopY + 0.036 * S, 0],
        [hX + sx * 0.042 * S, midHoopY, 0],
        [hX + sx * 0.036 * S, midHoopY - 0.036 * S, 0],
        [hX, midHoopY - 0.052 * S, 0]
      ];
      const handleGeo = makeTaperedTube(handlePts, 0.008 * S, 10, 8, { profile: 'round', capEnds: true });
      const handleMesh = makeMesh(`jar_side_handle_${sideTag}`, handleGeo, matIron);
      animGroup.add(handleMesh);
      handleGeo.dispose();
    }
  }
  rivetGeo.dispose();

  // 6. Rear Pressure Gauge Assembly (Back-3/4 Storytelling Detail)
  const gaugeY = L.neckY - 0.052 * S;
  const gaugeZ = -(L.rBelly + 0.046 * S);
  makeStrutBetween(
    'jar_gauge_pipe',
    [0, L.neckY - 0.004 * S, -(L.rNeck * 1.04)],
    [0, gaugeY, gaugeZ + 0.016 * S],
    0.011 * S,
    matBrass,
    { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
  );

  const gaugeDrumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.016 * S],
    [L.rGauge, -0.016 * S],
    [L.rGauge * 1.06, 0],
    [L.rGauge, 0.016 * S],
    [0, 0.016 * S]
  ], lodSeg(18, 12)));
  gaugeDrumGeo.rotateX(Math.PI * 0.5);
  const gaugeDrum = markNamedPart(makeMesh('jar_pressure_gauge', gaugeDrumGeo, matBrass));
  gaugeDrum.position.set(0, gaugeY, gaugeZ);
  animGroup.add(gaugeDrum);
  gaugeDrumGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_jar_gauge_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#F7F1E1';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    for (let t = 0; t <= 8; t++) {
      const a = Math.PI * 0.78 + (t / 8) * Math.PI * 1.44;
      ctx2d.strokeStyle = t >= 6 ? '#C93B4B' : '#3A414A';
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.72, cy + Math.sin(a) * rad * 0.72);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.90, cy + Math.sin(a) * rad * 0.90);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.56, cy - rad * 0.34);
    ctx2d.stroke();
    ctx2d.fillStyle = '#3A414A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.08 });
  mountSurfaceDecal('jar_gauge_dial_face', gaugeDrum, matDialDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Articulated Hinged Brass Dome Lid & Front Toggle Latch (Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  // Hinge knuckle barrel at pivot origin
  const hingeBarrelGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.068 * S, 10);
  hingeBarrelGeo.rotateZ(Math.PI * 0.5);
  const hingeBarrel = makeMesh('jar_hinge_knuckle', hingeBarrelGeo, matIron);
  hingeBarrel.position.set(0, 0, 0);
  lidPivot.add(hingeBarrel);
  hingeBarrelGeo.dispose();

  // Domed brass lid shell (offset forward by -L.lidHingeZ so it centers over jar axis)
  const lidCenterZ = -L.lidHingeZ;
  const lidGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rNeck * 1.12, 0],
    [L.rNeck * 1.16, 0.018 * S],
    [L.rNeck * 1.10, 0.034 * S],
    [L.rNeck * 0.92, L.lidDomeH * 0.65],
    [L.rNeck * 0.58, L.lidDomeH * 0.92],
    [L.rNeck * 0.26, L.lidDomeH],
    [0, L.lidDomeH]
  ], radialSeg));
  const lidMesh = markNamedPart(makeMesh('jar_brass_lid', lidGeo, matBrass));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Top finial stem + glowing indicator orb (Top-Down focal detail)
  const finialGeo = makeLatheProfile([
    [0, 0],
    [0.032 * S, 0],
    [0.018 * S, 0.018 * S],
    [0.024 * S, 0.030 * S],
    [0, 0.034 * S]
  ], lodSeg(14, 10));
  const finial = makeMesh('jar_lid_finial', finialGeo, matIron);
  finial.position.set(0, L.lidDomeH - 0.004 * S, lidCenterZ);
  lidOffset.add(finial);
  finialGeo.dispose();

  const lidOrbGeo = new THREE.SphereGeometry(0.016 * S, 10, 8);
  const lidOrb = makeMesh('jar_lid_indicator_orb', lidOrbGeo, matGlow, false);
  lidOrb.position.set(0, L.lidDomeH + 0.034 * S, lidCenterZ);
  lidOffset.add(lidOrb);
  lidOrbGeo.dispose();

  // Front brass toggle clasp & bail loop (high-contrast interactive affordance on +Z)
  const claspZ = lidCenterZ + L.rNeck * 1.15;
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, 0.020 * S, 0.006 * S, 1, 2.8));
  const clasp = markNamedPart(makeMesh('jar_front_clasp', claspGeo, matIron));
  clasp.position.set(0, -0.008 * S, claspZ);
  lidOffset.add(clasp);
  claspGeo.dispose();

  const claspGem = makeMesh('jar_clasp_gem', new THREE.SphereGeometry(0.010 * S, 8, 6), matGlow, false);
  claspGem.position.set(0, -0.006 * S, claspZ + 0.011 * S);
  lidOffset.add(claspGem);

  // 8. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.chamberMidY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidTopLocalY, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_specimen_jar_body',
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