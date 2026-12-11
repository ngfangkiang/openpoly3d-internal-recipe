// Asset: bubbling_retort_tube | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Stylized alchemical/laboratory bubbling retort tube on cast-iron plinth with burner, clamps, condenser coil, and receiving flask.
// Zeroed rest pose, day/night emissive reagent core, circular pressure gauge decal, and blind-plug sockets.

export const meta = {
  id: 'bubbling_retort_tube',
  name: 'Bubbling Retort Tube',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'emissive_light_source', 'customizable_colorway'],
  sceneTags: ['alchemy', 'chemistry', 'laboratory', 'retort', 'glassware', 'crafting', 'prop', 'potion'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top stopper port of the retort bulb for funnels, corks, or reagent vials',
    outlet_port: 'Distillate drip tip at the end of the curved retort tube for collecting vials',
    vfx_vapor: 'Vapor emitter point above the receiving flask mouth for steam or arcane mist'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alchemical_brass',
      options: ['alchemical_brass', 'clinical_steel', 'arcane_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 1.04,
      step: 0.06
    },
    hasCondenserCoil: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasReceivingFlask: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Alchemical Brass Retort',
      values: { colorway: 'alchemical_brass', accentColor: '', standHeight: 0.78, hasCondenserCoil: true, hasReceivingFlask: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Burner',
      values: { colorway: 'clinical_steel', accentColor: '', standHeight: 0.62, hasCondenserCoil: false, hasReceivingFlask: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Master Alembic',
      values: { colorway: 'alchemical_brass', accentColor: '#FF9E2C', standHeight: 1.04, hasCondenserCoil: true, hasReceivingFlask: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Luminescent Night Brew',
      values: { colorway: 'arcane_obsidian', accentColor: '#00E5FF', standHeight: 0.84, hasCondenserCoil: true, hasReceivingFlask: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Beak Lab Distiller',
      values: { colorway: 'clinical_steel', accentColor: '#FF3B6B', standHeight: 0.90, hasCondenserCoil: false, hasReceivingFlask: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'alchemical_mortar_pestle',
    'glass_potion_rack',
    'brass_spirit_burner',
    'wooden_apothecary_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeSmoothBlob, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alchemical_brass', 'clinical_steel', 'arcane_obsidian'], 'alchemical_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 0.62, 1.04, 0.78);
  const hasCondenserCoil = options.hasCondenserCoil !== undefined ? Boolean(options.hasCondenserCoil) : true;
  const hasReceivingFlask = options.hasReceivingFlask !== undefined ? Boolean(options.hasReceivingFlask) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, hasCondenserCoil, hasReceivingFlask, nightMode, scale: scaleVal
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
    alchemical_brass: {
      plinth: '#6E4726',
      iron: '#3A414A',
      hardware: '#D4A24C',
      coil: '#C87846',
      steel: '#B8C4D0',
      cork: '#A87C4F',
      glass: '#9EE0F8',
      liquid: '#38E08C',
      flame: '#FF9E2C'
    },
    clinical_steel: {
      plinth: '#4C5664',
      iron: '#2E343E',
      hardware: '#B8C4D0',
      coil: '#8FA4B8',
      steel: '#CFD9E3',
      cork: '#8F7A62',
      glass: '#BCEBFF',
      liquid: '#00C8FF',
      flame: '#4DA6FF'
    },
    arcane_obsidian: {
      plinth: '#2D2736',
      iron: '#1F1C26',
      hardware: '#C79B52',
      coil: '#9A6CB8',
      steel: '#7E8494',
      cork: '#6A4E3B',
      glass: '#A4D4F2',
      liquid: '#C94BFF',
      flame: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.alchemical_brass;
  const liquidHex = resolveHex(accentColor, pal.liquid);
  const flameHex = pal.flame;

  const S = scaleVal;
  const footH = 0.024 * S;
  const plinthW = 0.68 * S;
  const plinthH = 0.056 * S;
  const plinthD = 0.40 * S;
  const plinthTopY = footH + plinthH;
  const standH = standHeight * S;
  const rodX = -0.23 * S;
  const rodZ = -0.085 * S;
  const rRod = 0.015 * S;

  const bulbX = -0.075 * S;
  const bulbZ = 0.025 * S;
  const rBulb = 0.122 * S;
  const burnerH = 0.112 * S;
  const ringY = plinthTopY + burnerH + 0.058 * S;
  const bulbCenterY = ringY + rBulb * 0.74;
  const neckTopY = bulbCenterY + rBulb * 1.38;

  const tipX = 0.215 * S;
  const tipY = plinthTopY + 0.235 * S;
  const tipZ = bulbZ;
  const rFlask = 0.088 * S;
  const flaskH = 0.195 * S;
  const trayH = 0.022 * S;

  const L = strictLayout({
    S, footH, plinthW, plinthH, plinthD, plinthTopY, standH,
    rodX, rodZ, rRod, bulbX, bulbZ, rBulb, burnerH, ringY,
    bulbCenterY, neckTopY, tipX, tipY, tipZ, rFlask, flaskH, trayH,
    hasCondenserCoil, hasReceivingFlask
  });

  const matPlinth = makeMat('mat_retort_plinth', 'wood_natural', {
    color: pal.plinth,
    roughness: 0.76,
    metalness: 0.03,
    microTexture: true,
    microKind: colorway === 'alchemical_brass' ? 'wood' : 'panel_lines'
  });
  const matIron = makeMat('mat_retort_iron', 'secondary_trim', {
    color: pal.iron,
    roughness: 0.62,
    metalness: 0.36,
    hdrMetalness: 0.72,
    microTexture: true,
    microKind: 'metal'
  });
  const matRubber = makeMat('mat_retort_rubber', 'secondary_trim', {
    color: '#252930',
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matHardware = makeMat('mat_retort_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matCoil = makeMat('mat_retort_coil', 'metal_hardware', {
    color: pal.coil,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matSteel = makeMat('mat_retort_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.28,
    metalness: 0.55,
    hdrMetalness: 0.88
  });
  const matCork = makeMat('mat_retort_cork', 'wood_natural', {
    color: pal.cork,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cork'
  });
  const matGlass = makeMat('mat_retort_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.09,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    side: THREE.FrontSide,
    depthWrite: false,
    renderOrder: 8
  });
  const matLiquid = makeMat('mat_reagent_liquid', 'emissive_core', {
    color: liquidHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: liquidHex,
    emissiveIntensity: nightMode ? 1.55 : 0.36,
    dayEmissive: liquidHex,
    dayEmissiveIntensity: 0.36,
    nightEmissive: liquidHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_burner_flame', 'emissive_core', {
    color: flameHex,
    roughness: 0.16,
    metalness: 0.04,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.75 : 0.48,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.48,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.75
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alchemical_brass;
    const liqHex = rHex(applied.accentColor, p.liquid);
    if (matByName.mat_retort_plinth) matByName.mat_retort_plinth.color.set(p.plinth);
    if (matByName.mat_retort_iron) matByName.mat_retort_iron.color.set(p.iron);
    if (matByName.mat_retort_hardware) matByName.mat_retort_hardware.color.set(p.hardware);
    if (matByName.mat_retort_coil) matByName.mat_retort_coil.color.set(p.coil);
    if (matByName.mat_retort_steel) matByName.mat_retort_steel.color.set(p.steel);
    if (matByName.mat_retort_cork) matByName.mat_retort_cork.color.set(p.cork);
    if (matByName.mat_retort_glass) matByName.mat_retort_glass.color.set(p.glass);
    if (matByName.mat_reagent_liquid) {
      matByName.mat_reagent_liquid.color.set(liqHex);
      setDayEmissive(matByName.mat_reagent_liquid, liqHex, 0.36);
      setNightEmissive(matByName.mat_reagent_liquid, liqHex, 1.55);
    }
    if (matByName.mat_burner_flame) {
      matByName.mat_burner_flame.color.set(p.flame);
      setDayEmissive(matByName.mat_burner_flame, p.flame, 0.48);
      setNightEmissive(matByName.mat_burner_flame, p.flame, 1.75);
    }
  });

  // 1. Plinth base, leveling feet, corner brackets, and front nameplate decal
  const plinthGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.014 * S, 2, roleProfile.smoothness)
  );
  const plinthMesh = markNamedPart(makeMesh('retort_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const trimBandGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.plinthW + 0.014 * S, 0.016 * S, L.plinthD + 0.014 * S, 0.006 * S, 1, 2.6)
  );
  const trimBand = makeMesh('plinth_rim_band', trimBandGeo, matIron);
  trimBand.position.set(0, L.footH + 0.012 * S, 0);
  animGroup.add(trimBand);
  trimBandGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.032 * S, 0],
    [0.036 * S, 0.008 * S],
    [0.028 * S, L.footH + 0.006 * S],
    [0, L.footH + 0.006 * S]
  ], lodSeg(12, 8));
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.plinthW * 0.5 - 0.056 * S);
      const fz = sz * (L.plinthD * 0.5 - 0.052 * S);
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);

      const rivet = makeMesh(`plinth_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matHardware);
      rivet.position.set(sx * (L.plinthW * 0.5 - 0.032 * S), L.plinthTopY + 0.002 * S, sz * (L.plinthD * 0.5 - 0.030 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_retort_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2116';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2D17B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ALEMBIC NO. 04', w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 64, roughness: 0.32, metalness: 0.35 });
  mountSurfaceDecal('plinth_front_plaque', plinthMesh, matPlaqueDecal, [0.22 * S, 0.036 * S], {
    face: '+z',
    offsetUV: [0, 0.004 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Vertical retort stand rod, base socket collar, and finial
  const rodBossGeo = makeLatheProfile([
    [0, 0],
    [0.052 * S, 0],
    [0.048 * S, 0.018 * S],
    [0.034 * S, 0.034 * S],
    [0.026 * S, 0.068 * S],
    [0, 0.068 * S]
  ], lodSeg(16, 10));
  const rodBoss = markNamedPart(makeMesh('stand_rod_boss', rodBossGeo, matIron));
  rodBoss.position.set(L.rodX, L.plinthTopY - 0.008 * S, L.rodZ);
  animGroup.add(rodBoss);
  rodBossGeo.dispose();

  const rodGeo = makeLatheProfile([
    [0, 0],
    [L.rRod, 0],
    [L.rRod, L.standH],
    [0, L.standH]
  ], lodSeg(14, 8));
  const rodMesh = markNamedPart(makeMesh('stand_rod', rodGeo, matSteel));
  rodMesh.position.set(L.rodX, L.plinthTopY - 0.008 * S, L.rodZ);
  animGroup.add(rodMesh);
  rodGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0],
    [L.rRod * 1.35, 0],
    [L.rRod * 1.55, 0.012 * S],
    [L.rRod * 0.95, 0.022 * S],
    [L.rRod * 1.45, 0.038 * S],
    [0.006 * S, 0.056 * S],
    [0, 0.060 * S]
  ], lodSeg(14, 10));
  const finial = makeMesh('stand_finial', finialGeo, matHardware);
  finial.position.set(L.rodX, L.plinthTopY - 0.008 * S + L.standH - 0.006 * S, L.rodZ);
  animGroup.add(finial);
  finialGeo.dispose();

  // 3. Spirit / Bunsen burner assembly under the retort bulb + rotary valve pivot
  const burnerBaseGeo = makeLatheProfile([
    [0, 0],
    [0.074 * S, 0],
    [0.078 * S, 0.016 * S],
    [0.066 * S, 0.048 * S],
    [0.042 * S, 0.068 * S],
    [0.024 * S, 0.076 * S],
    [0.022 * S, L.burnerH],
    [0.028 * S, L.burnerH + 0.008 * S],
    [0, L.burnerH + 0.008 * S]
  ], lodSeg(18, 10));
  const burnerBase = markNamedPart(makeMesh('spirit_burner_body', burnerBaseGeo, matHardware));
  burnerBase.position.set(L.bulbX, L.plinthTopY - 0.006 * S, L.bulbZ);
  animGroup.add(burnerBase);
  burnerBaseGeo.dispose();

  const burnerCollarGeo = new THREE.TorusGeometry(0.027 * S, 0.0065 * S, 8, 14);
  const burnerCollar = makeMesh('burner_nozzle_ring', burnerCollarGeo, matIron);
  burnerCollar.rotation.x = Math.PI * 0.5;
  burnerCollar.position.set(L.bulbX, L.plinthTopY + L.burnerH - 0.006 * S, L.bulbZ);
  animGroup.add(burnerCollar);
  burnerCollarGeo.dispose();

  const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [L.bulbX, L.plinthTopY + 0.056 * S, L.bulbZ + 0.074 * S], {
    role: 'valve_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));
  const valveStemGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.036 * S, 8);
  const valveStem = makeMesh('burner_valve_stem', valveStemGeo, matSteel);
  valveStem.rotation.x = Math.PI * 0.5;
  valveStem.position.set(0, 0, -0.014 * S);
  valvePivot.add(valveStem);
  valveStemGeo.dispose();

  const valveWheelGeo = new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 8, 14);
  const valveWheel = makeMesh('burner_valve_wheel', valveWheelGeo, matIron);
  valveWheel.position.set(0, 0, 0.006 * S);
  valvePivot.add(valveWheel);
  valveWheelGeo.dispose();

  const flameGeo = makeLatheProfile([
    [0, 0],
    [0.018 * S, 0.006 * S],
    [0.024 * S, 0.022 * S],
    [0.016 * S, 0.044 * S],
    [0.006 * S, 0.062 * S],
    [0, 0.070 * S]
  ], lodSeg(14, 8));
  const flameMesh = markNamedPart(makeMesh('burner_flame_core', flameGeo, matFlame, false));
  flameMesh.position.set(L.bulbX, L.plinthTopY + L.burnerH - 0.002 * S, L.bulbZ);
  animGroup.add(flameMesh);
  flameGeo.dispose();

  // 4. Ring clamp cradling the retort bulb + upper neck clamp on stand rod
  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.048 * S, 0.044 * S, 0.008 * S, 1, 2.8));
  const ringBoss = markNamedPart(makeMesh('ring_clamp_boss', bossGeo, matIron));
  ringBoss.position.set(L.rodX, L.ringY, L.rodZ);
  animGroup.add(ringBoss);

  const thumbScrewGeo = makeLatheProfile([
    [0, 0],
    [0.006 * S, 0],
    [0.006 * S, 0.024 * S],
    [0.015 * S, 0.026 * S],
    [0.015 * S, 0.036 * S],
    [0, 0.036 * S]
  ], lodSeg(10, 8));
  const ringScrew = makeMesh('ring_clamp_screw', thumbScrewGeo, matHardware);
  ringScrew.rotation.z = Math.PI * 0.5;
  ringScrew.position.set(L.rodX - 0.014 * S, L.ringY, L.rodZ);
  animGroup.add(ringScrew);

  const rRing = L.rBulb * 0.72;
  const ringTorusGeo = new THREE.TorusGeometry(rRing, 0.010 * S, 10, lodSeg(24, 14));
  const ringTorus = markNamedPart(makeMesh('bulb_support_ring', ringTorusGeo, matHardware));
  ringTorus.rotation.x = Math.PI * 0.5;
  ringTorus.position.set(L.bulbX, L.ringY, L.bulbZ);
  animGroup.add(ringTorus);
  ringTorusGeo.dispose();

  makeStrutBetween(
    'ring_clamp_arm',
    [L.rodX, L.ringY, L.rodZ],
    [L.bulbX - rRing * 0.85, L.ringY, L.bulbZ - rRing * 0.45],
    [0.009 * S, 0.008 * S],
    matHardware,
    { embed: 0.012 * S, parent: animGroup }
  );

  const neckClampY = Math.min(L.plinthTopY + L.standH - 0.06 * S, L.bulbCenterY + L.rBulb * 1.06);
  const neckBoss = markNamedPart(makeMesh('neck_clamp_boss', bossGeo, matIron));
  neckBoss.position.set(L.rodX, neckClampY, L.rodZ);
  animGroup.add(neckBoss);
  bossGeo.dispose();

  const neckScrew = makeMesh('neck_clamp_screw', thumbScrewGeo, matHardware);
  neckScrew.rotation.z = Math.PI * 0.5;
  neckScrew.position.set(L.rodX - 0.014 * S, neckClampY, L.rodZ);
  animGroup.add(neckScrew);
  thumbScrewGeo.dispose();

  const neckJawGeo = new THREE.TorusGeometry(0.044 * S, 0.0085 * S, 8, 18, Math.PI * 1.45);
  const neckJaw = makeMesh('neck_clamp_jaw', neckJawGeo, matHardware);
  neckJaw.rotation.x = Math.PI * 0.5;
  neckJaw.rotation.z = -Math.PI * 0.25;
  neckJaw.position.set(L.bulbX, neckClampY, L.bulbZ);
  animGroup.add(neckJaw);
  neckJawGeo.dispose();

  makeStrutBetween(
    'neck_clamp_arm',
    [L.rodX, neckClampY, L.rodZ],
    [L.bulbX - 0.036 * S, neckClampY, L.bulbZ - 0.018 * S],
    [0.0085 * S, 0.008 * S],
    matHardware,
    { embed: 0.012 * S, parent: animGroup }
  );

  // 5. Hero glass retort bulb, internal boiling liquid, bubbling core_pivot, and cork stopper
  const bulbPts = [];
  const bulbSteps = 18;
  for (let i = 0; i <= bulbSteps; i++) {
    const t = i / bulbSteps;
    const ang = -Math.PI * 0.5 + t * Math.PI * 0.90;
    const rx = Math.max(0.001, Math.cos(ang) * L.rBulb);
    const ry = Math.sin(ang) * L.rBulb;
    bulbPts.push([i === 0 ? 0 : rx, ry]);
  }
  bulbPts.push([0.040 * S, L.rBulb * 1.02]);
  bulbPts.push([0.038 * S, L.rBulb * 1.28]);
  bulbPts.push([0.047 * S, L.rBulb * 1.36]);
  bulbPts.push([0.040 * S, L.rBulb * 1.40]);
  bulbPts.push([0, L.rBulb * 1.40]);

  const bulbGeo = makeLatheProfile(bulbPts, lodSeg(24, 14));
  const bulbMesh = markNamedPart(makeMesh('retort_bulb_glass', bulbGeo, matGlass, false));
  bulbMesh.position.set(L.bulbX, L.bulbCenterY, L.bulbZ);
  animGroup.add(bulbMesh);
  bulbGeo.dispose();

  const rLiq = L.rBulb - 0.013 * S;
  const liqPts = [];
  const liqSteps = 12;
  for (let i = 0; i <= liqSteps; i++) {
    const t = i / liqSteps;
    const ang = -Math.PI * 0.5 + t * Math.PI * 0.60;
    const rx = i === 0 ? 0 : Math.cos(ang) * rLiq;
    const ry = Math.sin(ang) * rLiq;
    liqPts.push([rx, ry]);
  }
  liqPts.push([rLiq * 0.84, rLiq * 0.34]);
  liqPts.push([0, rLiq * 0.32]);

  const liquidGeo = makeLatheProfile(liqPts, lodSeg(20, 12));
  const liquidMesh = markNamedPart(makeMesh('retort_liquid_body', liquidGeo, matLiquid, false));
  liquidMesh.position.set(L.bulbX, L.bulbCenterY, L.bulbZ);
  animGroup.add(liquidMesh);
  liquidGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.bulbX, L.bulbCenterY, L.bulbZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { bobAmpMeters: 0.006, bobHz: 1.4 }
  }));

  const bubbleSpecs = [
    [0.000, 0.036, 0.008, 0.025],
    [-0.042, 0.032, 0.026, 0.019],
    [0.045, 0.035, -0.018, 0.021],
    [-0.020, 0.038, -0.040, 0.016],
    [0.026, 0.056, 0.022, 0.015],
    [-0.014, 0.078, 0.004, 0.014],
    [0.018, 0.096, -0.006, 0.012]
  ];
  for (const [bIdx, [bx, by, bz, br]] of bubbleSpecs.entries()) {
    const bGeo = makeSmoothBlob(br * S, { wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.2, seed: 11 + bIdx });
    const bMesh = makeMesh(`retort_bubble_${bIdx + 1}`, bGeo, matLiquid, false);
    bMesh.position.set(bx * S, by * S, bz * S);
    corePivot.add(bMesh);
    bGeo.dispose();
  }

  const stopperGeo = makeLatheProfile([
    [0, 0],
    [0.030 * S, 0],
    [0.039 * S, 0.042 * S],
    [0.036 * S, 0.050 * S],
    [0, 0.050 * S]
  ], lodSeg(14, 8));
  const stopperMesh = markNamedPart(makeMesh('retort_cork_stopper', stopperGeo, matCork));
  stopperMesh.position.set(L.bulbX, L.neckTopY - 0.018 * S, L.bulbZ);
  animGroup.add(stopperMesh);
  stopperGeo.dispose();

  const stopperCapGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.022 * S, 0.014 * S],
    [0.010 * S, 0.022 * S],
    [0, 0.024 * S]
  ], lodSeg(12, 8));
  const stopperCap = makeMesh('retort_stopper_cap', stopperCapGeo, matHardware);
  stopperCap.position.set(L.bulbX, L.neckTopY + 0.026 * S, L.bulbZ);
  animGroup.add(stopperCap);
  stopperCapGeo.dispose();

  // 6. Sweeping glass retort tube / beak + glowing vapor stream + beak bubbles
  const beakPts = [
    [L.bulbX + L.rBulb * 0.42, L.bulbCenterY + L.rBulb * 0.56, L.bulbZ],
    [L.bulbX + L.rBulb * 0.92, L.bulbCenterY + L.rBulb * 1.12, L.bulbZ],
    [L.bulbX + L.rBulb * 1.48, L.bulbCenterY + L.rBulb * 0.98, L.bulbZ],
    [(L.bulbX + L.tipX) * 0.56, (L.bulbCenterY + L.tipY) * 0.58 + 0.03 * S, L.bulbZ],
    [L.tipX - 0.035 * S, L.tipY + 0.055 * S, L.tipZ],
    [L.tipX, L.tipY, L.tipZ]
  ];
  const beakRadii = [0.038 * S, 0.033 * S, 0.028 * S, 0.024 * S, 0.020 * S, 0.016 * S];
  const beakGeo = makeTaperedTube(beakPts, beakRadii, lodSeg(28, 16), lodSeg(14, 8), {
    capEnds: true
  });
  const beakMesh = markNamedPart(makeMesh('retort_beak_glass', beakGeo, matGlass, false));
  animGroup.add(beakMesh);
  beakGeo.dispose();

  const streamRadii = [0.016 * S, 0.013 * S, 0.011 * S, 0.009 * S, 0.008 * S, 0.006 * S];
  const streamGeo = makeTaperedTube(beakPts, streamRadii, lodSeg(24, 14), lodSeg(10, 6), {
    capEnds: true
  });
  const streamMesh = markNamedPart(makeMesh('retort_vapor_stream', streamGeo, matLiquid, false));
  animGroup.add(streamMesh);
  streamGeo.dispose();

  const beakBubbleGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const [idx, pt] of [beakPts[1], beakPts[2], beakPts[3]].entries()) {
    const bb = makeMesh(`beak_bubble_${idx + 1}`, beakBubbleGeo, matLiquid, false);
    bb.position.set(pt[0], pt[1] + 0.004 * S, pt[2]);
    animGroup.add(bb);
  }
  beakBubbleGeo.dispose();

  // 7. Optional helical brass/copper condenser coil + circular pressure gauge
  if (L.hasCondenserCoil) {
    const pStart = new THREE.Vector3(...beakPts[2]);
    const pEnd = new THREE.Vector3(...beakPts[4]);
    const axisDir = new THREE.Vector3().subVectors(pEnd, pStart).normalize();
    const refUp = new THREE.Vector3(0, 0, 1);
    const perpU = new THREE.Vector3().crossVectors(axisDir, refUp).normalize();
    const perpV = new THREE.Vector3().crossVectors(axisDir, perpU).normalize();

    const coilPts = [];
    const turns = 4.5;
    const samples = 44;
    const rCoil = 0.036 * S;
    for (let i = 0; i <= samples; i++) {
      const t = i / samples;
      const basePt = new THREE.Vector3().lerpVectors(pStart, pEnd, t);
      const ang = t * turns * Math.PI * 2;
      const px = basePt.x + (perpU.x * Math.cos(ang) + perpV.x * Math.sin(ang)) * rCoil;
      const py = basePt.y + (perpU.y * Math.cos(ang) + perpV.y * Math.sin(ang)) * rCoil;
      const pz = basePt.z + (perpU.z * Math.cos(ang) + perpV.z * Math.sin(ang)) * rCoil;
      coilPts.push([px, py, pz]);
    }
    const coilGeo = makeTaperedTube(coilPts, 0.0075 * S, lodSeg(48, 28), lodSeg(8, 6), {
      capEnds: true
    });
    const coilMesh = markNamedPart(makeMesh('condenser_coil', coilGeo, matCoil));
    animGroup.add(coilMesh);
    coilGeo.dispose();

    const collarGeo = new THREE.TorusGeometry(0.033 * S, 0.009 * S, 8, 16);
    const quatAlign = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), axisDir);
    for (const [cIdx, pt] of [pStart, pEnd].entries()) {
      const collar = makeMesh(`condenser_collar_${cIdx + 1}`, collarGeo, matHardware);
      collar.position.copy(pt);
      collar.quaternion.copy(quatAlign);
      animGroup.add(collar);
    }
    collarGeo.dispose();

    makeStrutBetween(
      'condenser_coolant_pipe',
      [pStart.x, pStart.y, pStart.z - 0.024 * S],
      [L.rodX, neckClampY, L.rodZ],
      [0.0075 * S, 0.0075 * S],
      matCoil,
      { embed: 0.012 * S, parent: animGroup }
    );

    // Circular pressure gauge mounted on upper stand stalk with circular dial decal
    const rGauge = 0.044 * S;
    const gaugeX = L.rodX + 0.004 * S;
    const gaugeY = Math.min(L.plinthTopY + L.standH - 0.025 * S, neckClampY + 0.11 * S);
    const gaugeZ = L.rodZ + 0.056 * S;

    makeStrutBetween(
      'pressure_gauge_stalk',
      [L.rodX, neckClampY + 0.02 * S, L.rodZ],
      [gaugeX, gaugeY, gaugeZ - 0.012 * S],
      [0.008 * S, 0.008 * S],
      matHardware,
      { embed: 0.012 * S, parent: animGroup }
    );

    const gaugePts = [];
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      gaugePts.push([Math.cos(a) * rGauge, Math.sin(a) * rGauge]);
    }
    const gaugeGeo = bakeConvexEdgeHighlight(
      makeBeveledExtrude(gaugePts, 0.026 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 })
    );
    const gaugeMesh = markNamedPart(makeMesh('pressure_gauge_body', gaugeGeo, matHardware));
    gaugeMesh.position.set(gaugeX, gaugeY, gaugeZ);
    animGroup.add(gaugeMesh);
    gaugeGeo.dispose();

    const matDialDecal = makeCanvasDecal('mat_pressure_gauge_dial', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const r = w * 0.44;
      ctx2d.fillStyle = '#F7F1DE';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#3A414A';
      ctx2d.lineWidth = 5;
      ctx2d.stroke();
      for (let i = 0; i <= 8; i++) {
        const a = Math.PI * 0.78 + (i / 8) * Math.PI * 1.44;
        ctx2d.strokeStyle = i >= 6 ? '#D93B3B' : '#2C313A';
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(a) * r * 0.68, cy + Math.sin(a) * r * 0.68);
        ctx2d.lineTo(cx + Math.cos(a) * r * 0.88, cy + Math.sin(a) * r * 0.88);
        ctx2d.stroke();
      }
      ctx2d.strokeStyle = '#D93B3B';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + r * 0.56, cy - r * 0.34);
      ctx2d.stroke();
      ctx2d.fillStyle = '#2C313A';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 8, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#3A414A';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('BAR', cx, cy + r * 0.55, r * 0.9);
    }, { size: 256, clipCircle: true, roughness: 0.22, metalness: 0.1 });

    mountSurfaceDecal('pressure_gauge_dial', gaugeMesh, matDialDecal, [rGauge * 1.62, rGauge * 1.62], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 8. Optional conical receiving flask, brass drip tray, collected liquid, and falling droplet
  if (L.hasReceivingFlask) {
    const trayGeo = makeLatheProfile([
      [0, 0],
      [L.rFlask + 0.024 * S, 0],
      [L.rFlask + 0.028 * S, L.trayH],
      [L.rFlask + 0.016 * S, L.trayH],
      [L.rFlask + 0.012 * S, 0.008 * S],
      [0, 0.008 * S]
    ], lodSeg(18, 10));
    const trayMesh = markNamedPart(makeMesh('receiving_drip_tray', trayGeo, matHardware));
    trayMesh.position.set(L.tipX, L.plinthTopY - 0.004 * S, L.tipZ);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const flaskBaseY = L.plinthTopY + 0.004 * S;
    const flaskGeo = makeLatheProfile([
      [0, 0],
      [L.rFlask * 0.88, 0],
      [L.rFlask, 0.020 * S],
      [L.rFlask * 0.82, 0.075 * S],
      [0.030 * S, L.flaskH * 0.72],
      [0.028 * S, L.flaskH * 0.94],
      [0.037 * S, L.flaskH],
      [0.028 * S, L.flaskH + 0.006 * S],
      [0, L.flaskH + 0.006 * S]
    ], lodSeg(20, 12));
    const flaskMesh = markNamedPart(makeMesh('receiving_flask_glass', flaskGeo, matGlass, false));
    flaskMesh.position.set(L.tipX, flaskBaseY, L.tipZ);
    animGroup.add(flaskMesh);
    flaskGeo.dispose();

    const recvLiqGeo = makeLatheProfile([
      [0, 0],
      [L.rFlask * 0.76, 0],
      [L.rFlask * 0.85, 0.018 * S],
      [L.rFlask * 0.72, 0.068 * S],
      [0, 0.066 * S]
    ], lodSeg(18, 10));
    const recvLiq = markNamedPart(makeMesh('receiving_liquid_body', recvLiqGeo, matLiquid, false));
    recvLiq.position.set(L.tipX, flaskBaseY + 0.008 * S, L.tipZ);
    animGroup.add(recvLiq);
    recvLiqGeo.dispose();

    const dropGeo = makeLatheProfile([
      [0, 0],
      [0.0085 * S, 0.008 * S],
      [0.005 * S, 0.018 * S],
      [0, 0.024 * S]
    ], lodSeg(10, 6));
    const dropMesh = makeMesh('distillate_droplet', dropGeo, matLiquid, false);
    dropMesh.position.set(L.tipX, L.tipY - 0.048 * S, L.tipZ);
    animGroup.add(dropMesh);
    dropGeo.dispose();

    makeStrutBetween(
      'receiving_flask_clip',
      [L.tipX - L.rFlask - 0.012 * S, L.plinthTopY + 0.008 * S, L.tipZ - 0.028 * S],
      [L.tipX - 0.028 * S, flaskBaseY + L.flaskH * 0.78, L.tipZ - 0.012 * S],
      [0.0065 * S, 0.0065 * S],
      matHardware,
      { embed: 0.010 * S, parent: animGroup }
    );
  }

  // 9. Rear reagent bottle rack (back-3/4 & top-down storytelling detail)
  const rackX = 0.06 * S;
  const rackZ = -0.115 * S;
  const rackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.036 * S, 0.088 * S, 0.008 * S, 1, 2.6));
  const rackMesh = markNamedPart(makeMesh('rear_reagent_rack', rackGeo, matIron));
  rackMesh.position.set(rackX, L.plinthTopY + 0.014 * S, rackZ);
  animGroup.add(rackMesh);
  rackGeo.dispose();

  const miniVialGeo = makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.026 * S, 0.064 * S],
    [0.014 * S, 0.080 * S],
    [0.014 * S, 0.098 * S],
    [0.018 * S, 0.104 * S],
    [0, 0.104 * S]
  ], lodSeg(12, 8));
  const miniCorkGeo = makeLatheProfile([
    [0, 0],
    [0.011 * S, 0],
    [0.014 * S, 0.022 * S],
    [0, 0.022 * S]
  ], lodSeg(10, 6));

  for (const [vIdx, vx] of [rackX - 0.036 * S, rackX + 0.036 * S].entries()) {
    const tiltZ = (rand() - 0.5) * 0.05;
    const vial = makeMesh(`rear_reagent_vial_${vIdx + 1}`, miniVialGeo, matGlass, false);
    vial.position.set(vx, L.plinthTopY + 0.024 * S, rackZ);
    vial.rotation.z = tiltZ;
    animGroup.add(vial);

    const vialCork = makeMesh(`rear_reagent_cork_${vIdx + 1}`, miniCorkGeo, matCork);
    vialCork.position.set(vx, L.plinthTopY + 0.120 * S, rackZ);
    vialCork.rotation.z = tiltZ;
    animGroup.add(vialCork);
  }
  miniVialGeo.dispose();
  miniCorkGeo.dispose();
  rivetGeo.dispose();

  // 10. Standard sockets and analytical colliders
  addSocket('top_stack', animGroup, [L.bulbX, L.neckTopY + 0.050 * S, L.bulbZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('outlet_port', animGroup, [L.tipX, L.tipY, L.tipZ], [0, 0, 0], {
    accepts: ['pipe_port', 'pickup']
  });
  addSocket('vfx_vapor', animGroup, [L.tipX, L.plinthTopY + L.flaskH + 0.045 * S, L.tipZ], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });

  addAutoCollider([plinthMesh], {
    name: 'col_retort_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_retort_assembly',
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