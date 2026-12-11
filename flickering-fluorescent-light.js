// Asset: flickering_fluorescent_light | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Wall-mounted industrial twin-tube T8 fluorescent bulkhead with flickering loose lower tube,
// charred filament rings, starter canister, side conduit switch box, and hinged service guard.

export const meta = {
  id: 'flickering_fluorescent_light',
  name: 'Flickering Fluorescent Light',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_wall',
    'light_source',
    'flickering_emissive',
    'serviceable_hinge',
    'customizable_colorway'
  ],
  sceneTags: ['lighting', 'fluorescent', 'lamp', 'industrial', 'flicker', 'retro', 'wall_mount', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside reflector trough between fluorescent tubes for electrical spark or hum VFX',
    top_stack: 'Outer front center of hinged wire guard or diffuser frame for tags or hanging props',
    slot_1: 'Upper side conduit hub for connecting modular electrical pipe runs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'industrial_mint',
      options: ['industrial_mint', 'clinical_white', 'hazard_rust']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    fixtureLength: {
      type: 'number',
      group: 'proportion',
      default: 1.24,
      min: 0.84,
      max: 1.64,
      step: 0.10
    },
    hasWireGuard: {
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
      label: 'Factory Mint Caged Fixture',
      values: { colorway: 'industrial_mint', accentColor: '', fixtureLength: 1.24, hasWireGuard: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Clinical Diffuser',
      values: { colorway: 'clinical_white', accentColor: '', fixtureLength: 0.84, hasWireGuard: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Rust Service Bay',
      values: { colorway: 'hazard_rust', accentColor: '', fixtureLength: 1.64, hasWireGuard: true, openAmount: 0.5, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Late-Night Cyan Flicker',
      values: { colorway: 'industrial_mint', accentColor: '#88F4FF', fixtureLength: 1.24, hasWireGuard: true, openAmount: 0.2, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Acrylic Eerie Glow',
      values: { colorway: 'clinical_white', accentColor: '#C8FF70', fixtureLength: 1.44, hasWireGuard: false, openAmount: 0.6, nightMode: true, scale: 1.0 }
    }
  },
  relatedAssets: [
    'industrial_conduit_switch',
    'emergency_exit_sign',
    'caged_bulkhead_lamp',
    'hanging_warehouse_pendant'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['industrial_mint', 'clinical_white', 'hazard_rust'], 'industrial_mint');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const fixtureLength = clamp(options.fixtureLength, 0.84, 1.64, 1.24);
  const hasWireGuard = options.hasWireGuard !== undefined ? Boolean(options.hasWireGuard) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, fixtureLength, hasWireGuard, openAmount, nightMode, scale: scaleVal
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
    industrial_mint: {
      housing: '#6E857D',
      trim: '#465450',
      reflector: '#E8EFEA',
      steel: '#B2BEC8',
      iron: '#3A414A',
      brass: '#D4A24C',
      gasket: '#2B3036',
      switchLever: '#D94336',
      tubeSteady: '#E2F8FF',
      tubeFlicker: '#C4F0E8',
      charred: '#3E3834'
    },
    clinical_white: {
      housing: '#DCE3EA',
      trim: '#8A96A4',
      reflector: '#F5F8FA',
      steel: '#C4CFD9',
      iron: '#48515C',
      brass: '#C9A45A',
      gasket: '#363C44',
      switchLever: '#E0483E',
      tubeSteady: '#F0FAFF',
      tubeFlicker: '#D6F5D6',
      charred: '#4A433E'
    },
    hazard_rust: {
      housing: '#8F5B3C',
      trim: '#524942',
      reflector: '#DED8C8',
      steel: '#9DA6AD',
      iron: '#34383E',
      brass: '#D49E42',
      gasket: '#26292E',
      switchLever: '#F0A830',
      tubeSteady: '#FFF2D6',
      tubeFlicker: '#FFE0A3',
      charred: '#332A24'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.industrial_mint;
  const steadyHex = resolveHex(accentColor, pal.tubeSteady);
  const flickerHex = resolveHex(accentColor, pal.tubeFlicker);

  const S = scaleVal;
  const totalW = fixtureLength * S;
  const backplateW = totalW + 0.056 * S;
  const backplateH = 0.236 * S;
  const backplateD = 0.018 * S;
  const ballastW = totalW - 0.04 * S;
  const ballastH = 0.184 * S;
  const ballastD = 0.058 * S;
  const troughW = totalW;
  const troughH = 0.228 * S;
  const troughD = 0.072 * S;
  const endcapW = 0.044 * S;
  const endcapH = troughH + 0.016 * S;
  const endcapD = troughD + 0.014 * S;
  const ballastZ = backplateD + ballastD * 0.5 - 0.004 * S;
  const troughZ = backplateD + ballastD + troughD * 0.5 - 0.010 * S;
  const housingFrontZ = troughZ + troughD * 0.5;
  const tubeSpanW = totalW - endcapW * 2 - 0.046 * S;
  const rTube = 0.020 * S;
  const rCore = 0.0145 * S;
  const tubeSpacingY = 0.044 * S;
  const tubeZ = troughZ + 0.012 * S;
  const lidHingeY = troughH * 0.5 + 0.008 * S;
  const lidHingeZ = troughZ - 0.006 * S;
  const cageDepth = 0.068 * S;
  const rWire = 0.0052 * S;
  const rBolt = 0.009 * S;
  const rStarter = 0.013 * S;
  const rConduit = 0.015 * S;
  const conduitBoxW = 0.074 * S;
  const conduitBoxH = 0.112 * S;
  const conduitBoxD = 0.058 * S;
  const conduitBoxX = totalW * 0.5 + endcapW * 0.5 + 0.042 * S + conduitBoxW * 0.5;

  const L = strictLayout({
    S,
    totalW,
    backplateW,
    backplateH,
    backplateD,
    ballastW,
    ballastH,
    ballastD,
    troughW,
    troughH,
    troughD,
    endcapW,
    endcapH,
    endcapD,
    ballastZ,
    troughZ,
    housingFrontZ,
    tubeSpanW,
    rTube,
    rCore,
    tubeSpacingY,
    tubeZ,
    lidHingeY,
    lidHingeZ,
    cageDepth,
    rWire,
    rBolt,
    rStarter,
    rConduit,
    conduitBoxW,
    conduitBoxH,
    conduitBoxD,
    conduitBoxX,
    hasWireGuard
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matHousing = makeMat('mat_fl_housing', 'primary_surface', {
    color: pal.housing,
    roughness: 0.48,
    metalness: 0.14,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_fl_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.56,
    metalness: 0.18,
    weathering: 'subtle'
  });
  const matReflector = makeMat('mat_fl_reflector', 'primary_surface', {
    color: pal.reflector,
    roughness: 0.26,
    metalness: 0.08
  });
  const matSteel = makeMat('mat_fl_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal'
  });
  const matIron = makeMat('mat_fl_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matBrass = makeMat('mat_fl_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGasket = makeMat('mat_fl_gasket', 'secondary_trim', {
    color: pal.gasket,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matSwitch = makeMat('mat_fl_switch', 'cloth_accent', {
    color: pal.switchLever,
    roughness: 0.42,
    metalness: 0.06
  });
  const matCharred = makeMat('mat_fl_charred', 'secondary_trim', {
    color: pal.charred,
    roughness: 0.82,
    metalness: 0.05
  });
  const matGlass = makeMat('mat_fl_glass', 'glass_clear', {
    color: '#DDF4FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matTubeSteady = makeMat('mat_fl_tube_steady', 'emissive_core', {
    color: steadyHex,
    roughness: 0.18,
    metalness: 0.02,
    emissive: steadyHex,
    emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: steadyHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: steadyHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matTubeFlicker = makeMat('mat_fl_tube_flicker', 'emissive_core', {
    color: flickerHex,
    roughness: 0.22,
    metalness: 0.02,
    emissive: flickerHex,
    emissiveIntensity: nightMode ? 1.15 : 0.14,
    dayEmissive: flickerHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: flickerHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  const matStarterLed = makeMat('mat_fl_starter_led', 'emissive_core', {
    color: '#FF9E2C',
    roughness: 0.14,
    metalness: 0.08,
    emissive: '#FF9E2C',
    emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: '#FF9E2C',
    dayEmissiveIntensity: 0.18,
    nightEmissive: '#FF9E2C',
    nightEmissiveIntensity: 1.35
  });

  registerMaterialEffect(matTubeFlicker, {
    pulseHz: 8.5,
    pulseAmpRange: [0.12, 1.55]
  });
  registerMaterialEffect(matStarterLed, {
    pulseHz: 4.2,
    pulseAmpRange: [0.25, 1.40]
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.industrial_mint;
    const sHex = rHex(applied.accentColor, p.tubeSteady);
    const fHex = rHex(applied.accentColor, p.tubeFlicker);
    if (matByName.mat_fl_housing) matByName.mat_fl_housing.color.set(p.housing);
    if (matByName.mat_fl_trim) matByName.mat_fl_trim.color.set(p.trim);
    if (matByName.mat_fl_reflector) matByName.mat_fl_reflector.color.set(p.reflector);
    if (matByName.mat_fl_steel) matByName.mat_fl_steel.color.set(p.steel);
    if (matByName.mat_fl_iron) matByName.mat_fl_iron.color.set(p.iron);
    if (matByName.mat_fl_brass) matByName.mat_fl_brass.color.set(p.brass);
    if (matByName.mat_fl_gasket) matByName.mat_fl_gasket.color.set(p.gasket);
    if (matByName.mat_fl_switch) matByName.mat_fl_switch.color.set(p.switchLever);
    if (matByName.mat_fl_charred) matByName.mat_fl_charred.color.set(p.charred);
    if (matByName.mat_fl_tube_steady) {
      matByName.mat_fl_tube_steady.color.set(sHex);
      setDayEmissive(matByName.mat_fl_tube_steady, sHex, 0.35);
      setNightEmissive(matByName.mat_fl_tube_steady, sHex, 1.45);
    }
    if (matByName.mat_fl_tube_flicker) {
      matByName.mat_fl_tube_flicker.color.set(fHex);
      setDayEmissive(matByName.mat_fl_tube_flicker, fHex, 0.14);
      setNightEmissive(matByName.mat_fl_tube_flicker, fHex, 1.15);
    }
    if (matByName.mat_fl_starter_led) {
      setDayEmissive(matByName.mat_fl_starter_led, '#FF9E2C', 0.18);
      setNightEmissive(matByName.mat_fl_starter_led, '#FF9E2C', 1.35);
    }
  });

  // 1. Primary Structural Shell: Wall Gasket, Backplate, Ballast Spine & Reflector Trough
  const gasketGeo = makeRoundedBox(L.backplateW + 0.016 * S, L.backplateH + 0.014 * S, 0.008 * S, 0.006 * S, 2, smoothVal);
  const gasketMesh = makeMesh('wall_gasket', gasketGeo, matGasket);
  gasketMesh.position.set(0, 0, 0.004 * S);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const backplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.backplateW, L.backplateH, L.backplateD, 0.010 * S, 2, smoothVal));
  const backplateMesh = markNamedPart(makeMesh('wall_backplate', backplateGeo, matIron));
  backplateMesh.position.set(0, 0, L.backplateD * 0.5 + 0.004 * S);
  animGroup.add(backplateMesh);
  backplateGeo.dispose();

  const rearHubGeo = makeLatheProfile(
    [[0, 0], [0.026 * S, 0], [0.026 * S, 0.010 * S], [0.018 * S, 0.014 * S], [0, 0.014 * S]],
    12
  );
  const rearHub = makeMesh('rear_cable_knockout', rearHubGeo, matGasket);
  rearHub.rotation.x = -Math.PI * 0.5;
  rearHub.position.set(-L.totalW * 0.22, 0, 0.006 * S);
  animGroup.add(rearHub);
  rearHubGeo.dispose();

  const ballastGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ballastW, L.ballastH, L.ballastD, 0.014 * S, 2, smoothVal));
  const ballastMesh = markNamedPart(makeMesh('ballast_housing', ballastGeo, matHousing));
  ballastMesh.position.set(0, 0, L.ballastZ);
  animGroup.add(ballastMesh);
  ballastGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.012 * S, 0.028 * S, 0.004 * S, 1, 2.6));
  const louverCount = 5;
  for (let i = 0; i < louverCount; i++) {
    const lx = (-0.36 + (i / (louverCount - 1)) * 0.72) * L.ballastW;
    for (const sy of [-1, 1]) {
      const louver = makeMesh(`ballast_louver_${sy > 0 ? 't' : 'b'}_${i + 1}`, louverGeo, matTrim);
      louver.position.set(lx, sy * (L.ballastH * 0.5 + 0.003 * S), L.ballastZ);
      animGroup.add(louver);
    }
  }
  louverGeo.dispose();

  const troughGeo = makeRecessedPanel(L.troughW, L.troughH, L.troughD, 0.020 * S, L.troughD * 0.72, 0.012 * S, { upAxis: '+z' });
  const troughMesh = markNamedPart(makeMesh('reflector_trough', troughGeo, matHousing));
  troughMesh.position.set(0, 0, L.troughZ);
  animGroup.add(troughMesh);
  troughGeo.dispose();

  const linerGeo = makeRoundedBox(L.troughW - 0.056 * S, L.troughH - 0.056 * S, 0.010 * S, 0.004 * S, 1, 2.4);
  const linerMesh = makeMesh('reflector_liner', linerGeo, matReflector);
  linerMesh.position.set(0, 0, L.troughZ - L.troughD * 0.5 + 0.026 * S);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const wingShape = [
    [-L.troughW * 0.46, 0],
    [L.troughW * 0.46, 0],
    [L.troughW * 0.44, 0.036 * S],
    [-L.troughW * 0.44, 0.036 * S]
  ];
  const wingGeo = makeBeveledExtrude(wingShape, 0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 });
  for (const sy of [-1, 1]) {
    const wing = makeMesh(`reflector_wing_${sy > 0 ? 'top' : 'bot'}`, wingGeo, matReflector);
    wing.position.set(0, sy * (L.troughH * 0.5 - 0.026 * S), L.troughZ - 0.006 * S);
    wing.rotation.x = sy * 0.42;
    animGroup.add(wing);
  }
  wingGeo.dispose();

  const endcapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.endcapW, L.endcapH, L.endcapD, 0.012 * S, 2, smoothVal));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.014 * S, 6);
  const washerGeo = new THREE.CylinderGeometry(L.rBolt * 1.45, L.rBolt * 1.45, 0.006 * S, 10);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const endcap = markNamedPart(makeMesh(`housing_endcap_${tag}`, endcapGeo, matTrim));
    endcap.position.set(sx * (L.totalW * 0.5 - L.endcapW * 0.35), 0, L.troughZ - 0.002 * S);
    animGroup.add(endcap);

    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`wall_bolt_${tag}_${sy > 0 ? 't' : 'b'}`, boltGeo, matSteel);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(sx * (L.backplateW * 0.5 - 0.022 * S), sy * (L.backplateH * 0.5 - 0.024 * S), L.backplateD + 0.008 * S);
      animGroup.add(bolt);

      const washer = makeMesh(`wall_washer_${tag}_${sy > 0 ? 't' : 'b'}`, washerGeo, matBrass);
      washer.rotation.x = Math.PI * 0.5;
      washer.position.set(sx * (L.backplateW * 0.5 - 0.022 * S), sy * (L.backplateH * 0.5 - 0.024 * S), L.backplateD + 0.005 * S);
      animGroup.add(washer);
    }
  }
  endcapGeo.dispose();
  boltGeo.dispose();
  washerGeo.dispose();

  // 2. Warning Spec Decal on Top Bevel of Ballast Housing
  const matWarnDecal = makeCanvasDecal('mat_fl_warning_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E6B830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#23262A';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 18, 0);
      ctx2d.lineTo(x + 18 - 22, 22);
      ctx2d.lineTo(x - 22, 22);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E2226';
    ctx2d.fillRect(10, 26, w - 20, h - 36);
    ctx2d.strokeStyle = '#E6B830';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(14, 30, w - 28, h - 44);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION 240V · T8 BALLAST', w * 0.5, h * 0.52, w - 44);
    ctx2d.fillStyle = '#E6B830';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('DISCONNECT BEFORE SERVICING', w * 0.5, h * 0.78, w - 44);
  }, { width: 512, height: 128, roughness: 0.36, metalness: 0.12 });

  mountSurfaceDecal('fixture_warning_decal', ballastMesh, matWarnDecal, [0.26 * S, 0.050 * S], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Asymmetric Side Conduit Junction Box, Pipe Stub, Toggle Switch & Glow Starter
  const boxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.conduitBoxW, L.conduitBoxH, L.conduitBoxD, 0.010 * S, 2, smoothVal));
  const conduitBox = markNamedPart(makeMesh('conduit_junction_box', boxGeo, matIron));
  conduitBox.position.set(L.conduitBoxX, 0, L.conduitBoxD * 0.5 + 0.008 * S);
  animGroup.add(conduitBox);
  boxGeo.dispose();

  makeStrutBetween(
    'conduit_nipple_bridge',
    [L.totalW * 0.5 - 0.012 * S, 0, L.conduitBoxD * 0.5 + 0.008 * S],
    [L.conduitBoxX - L.conduitBoxW * 0.42, 0, L.conduitBoxD * 0.5 + 0.008 * S],
    [L.rConduit * 0.92, L.rConduit * 0.92],
    matSteel,
    { embed: 0.014 * S, radialSeg: 10, parent: animGroup }
  );

  const conduitPath = [
    [L.conduitBoxX, L.conduitBoxH * 0.42, L.conduitBoxD * 0.5 + 0.008 * S],
    [L.conduitBoxX, L.conduitBoxH * 0.5 + 0.068 * S, L.conduitBoxD * 0.5 + 0.008 * S],
    [L.conduitBoxX + 0.012 * S, L.conduitBoxH * 0.5 + 0.132 * S, L.conduitBoxD * 0.5 + 0.002 * S]
  ];
  const conduitPipeGeo = makeTaperedTube(conduitPath, [L.rConduit, L.rConduit * 0.96, L.rConduit * 0.94], 12, 10, { capEnds: true });
  const conduitPipe = markNamedPart(makeMesh('conduit_pipe_stub', conduitPipeGeo, matSteel));
  animGroup.add(conduitPipe);
  conduitPipeGeo.dispose();

  const collarGeo = makeLatheProfile(
    [[0, 0], [L.rConduit * 1.48, 0], [L.rConduit * 1.48, 0.018 * S], [0, 0.018 * S]],
    10
  );
  const conduitCollar = makeMesh('conduit_top_collar', collarGeo, matBrass);
  conduitCollar.position.set(L.conduitBoxX, L.conduitBoxH * 0.5 - 0.004 * S, L.conduitBoxD * 0.5 + 0.008 * S);
  animGroup.add(conduitCollar);
  collarGeo.dispose();

  const switchBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.052 * S, 0.014 * S, 0.005 * S, 1, 2.5));
  const switchBase = makeMesh('switch_plate', switchBaseGeo, matSteel);
  switchBase.position.set(L.conduitBoxX, -0.004 * S, L.conduitBoxD + 0.012 * S);
  animGroup.add(switchBase);
  switchBaseGeo.dispose();

  const toggleGeo = makeLatheProfile(
    [[0, 0], [0.008 * S, 0], [0.006 * S, 0.022 * S], [0.011 * S, 0.032 * S], [0, 0.034 * S]],
    10
  );
  const toggleLever = markNamedPart(makeMesh('switch_toggle_lever', toggleGeo, matSwitch));
  toggleLever.position.set(L.conduitBoxX, -0.004 * S, L.conduitBoxD + 0.016 * S);
  toggleLever.rotation.x = nightMode ? 1.18 : 1.92;
  animGroup.add(toggleLever);
  toggleGeo.dispose();

  const starterGeo = makeLatheProfile(
    [[0, 0], [L.rStarter, 0], [L.rStarter, 0.034 * S], [L.rStarter * 0.85, 0.040 * S], [0, 0.040 * S]],
    12
  );
  const starterCan = markNamedPart(makeMesh('starter_canister', starterGeo, matBrass));
  starterCan.rotation.z = Math.PI * 0.5;
  starterCan.position.set(-L.totalW * 0.5 - L.endcapW * 0.12, -0.028 * S, L.troughZ);
  animGroup.add(starterCan);
  starterGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.0085 * S, 10, 8);
  const starterLed = makeMesh('starter_status_led', ledGeo, matStarterLed, false);
  starterLed.position.set(-L.totalW * 0.5 - L.endcapW * 0.12 - 0.040 * S, -0.028 * S, L.troughZ);
  animGroup.add(starterLed);
  ledGeo.dispose();

  // 4. Core Pivot & Twin T8 Fluorescent Tubes (Upper Steady + Lower Flickering/Loose)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, L.tubeZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-4, 4] }
  }));

  const tombstoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.048 * S, 0.044 * S, 0.006 * S, 1, 2.5));
  const capProfileGeo = makeLatheProfile(
    [[0, 0], [L.rTube * 1.06, 0], [L.rTube * 1.06, 0.026 * S], [L.rTube * 0.92, 0.030 * S], [0, 0.030 * S]],
    14
  );
  const glassCylGeo = new THREE.CylinderGeometry(L.rTube, L.rTube, L.tubeSpanW, 14);
  const coreCylGeo = new THREE.CylinderGeometry(L.rCore, L.rCore, L.tubeSpanW - 0.012 * S, 12);
  const burnRingGeo = new THREE.CylinderGeometry(L.rCore * 1.06, L.rCore * 1.06, 0.038 * S, 12);

  const tubeSpecs = [
    { key: 'upper', y: L.tubeSpacingY, tiltZ: 0, coreMat: matTubeSteady, isFlicker: false },
    { key: 'flicker', y: -L.tubeSpacingY, tiltZ: -0.028, coreMat: matTubeFlicker, isFlicker: true }
  ];

  for (const tSpec of tubeSpecs) {
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const sock = makeMesh(`tombstone_${tSpec.key}_${sideTag}`, tombstoneGeo, matReflector);
      sock.position.set(sx * (L.tubeSpanW * 0.5 + 0.012 * S), tSpec.y, -0.010 * S);
      corePivot.add(sock);
    }

    const tubeGroup = new THREE.Group();
    tubeGroup.name = `tube_${tSpec.key}_assembly`;
    tubeGroup.position.set(0, tSpec.y, 0);
    tubeGroup.rotation.z = tSpec.tiltZ;
    corePivot.add(tubeGroup);

    const coreMesh = markNamedPart(makeMesh(`tube_${tSpec.key}_core`, coreCylGeo, tSpec.coreMat, false));
    coreMesh.rotation.z = Math.PI * 0.5;
    tubeGroup.add(coreMesh);

    const glassMesh = makeMesh(`tube_${tSpec.key}_glass`, glassCylGeo, matGlass, false);
    glassMesh.rotation.z = Math.PI * 0.5;
    tubeGroup.add(glassMesh);

    for (const sx of [-1, 1]) {
      const cap = makeMesh(`tube_${tSpec.key}_cap_${sx > 0 ? 'l' : 'r'}`, capProfileGeo, matBrass);
      cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      cap.position.set(sx * (L.tubeSpanW * 0.5 - 0.014 * S), 0, 0);
      tubeGroup.add(cap);

      if (tSpec.isFlicker) {
        const burn = makeMesh(`tube_flicker_burn_${sx > 0 ? 'l' : 'r'}`, burnRingGeo, matCharred, false);
        burn.rotation.z = Math.PI * 0.5;
        burn.position.set(sx * (L.tubeSpanW * 0.5 - 0.044 * S), 0, 0);
        tubeGroup.add(burn);
      }
    }
  }
  tombstoneGeo.dispose();
  capProfileGeo.dispose();
  glassCylGeo.dispose();
  coreCylGeo.dispose();
  burnRingGeo.dispose();

  // 5. Hinged Protective Wire Guard or Frosted Acrylic Service Cover (Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const knuckleGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.048 * S, 10);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matIron);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * (L.totalW * 0.34), 0, 0);
    lidOffset.add(knuckle);
  }
  knuckleGeo.dispose();

  const localFrontZ = L.housingFrontZ - L.lidHingeZ;
  const localCenterY = -L.lidHingeY;
  const localBotY = -L.lidHingeY - L.troughH * 0.5;
  const guardHalfW = L.totalW * 0.5 - 0.012 * S;
  const frontApexZ = localFrontZ + L.cageDepth;

  if (hasWireGuard) {
    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `cage_hinge_arm_${sx > 0 ? 'l' : 'r'}`,
        [sx * (L.totalW * 0.34), 0, 0],
        [sx * (L.totalW * 0.34), -0.008 * S, localFrontZ + 0.006 * S],
        [0.007 * S, 0.007 * S],
        matIron,
        { embed: 0.008 * S, radialSeg: 8, parent: lidOffset }
      );
    }

    const railYList = [localCenterY + L.troughH * 0.36, localCenterY, localCenterY - L.troughH * 0.36];
    const railZList = [frontApexZ - 0.012 * S, frontApexZ, frontApexZ - 0.012 * S];
    for (let r = 0; r < railYList.length; r++) {
      makeStrutBetween(
        `cage_long_wire_${r + 1}`,
        [-guardHalfW, railYList[r], railZList[r]],
        [guardHalfW, railYList[r], railZList[r]],
        [L.rWire, L.rWire],
        matSteel,
        { embed: 0.006 * S, radialSeg: 8, parent: lidOffset }
      );
    }

    const ribCount = 5;
    for (let i = 0; i < ribCount; i++) {
      const rx = (-1 + (2 * i) / (ribCount - 1)) * (guardHalfW - 0.010 * S);
      const ribPts = [
        [rx, -0.006 * S, localFrontZ - 0.006 * S],
        [rx, localCenterY + L.troughH * 0.36, frontApexZ - 0.012 * S],
        [rx, localCenterY, frontApexZ],
        [rx, localCenterY - L.troughH * 0.36, frontApexZ - 0.012 * S],
        [rx, localBotY + 0.006 * S, localFrontZ - 0.006 * S]
      ];
      const ribGeo = makeTaperedTube(ribPts, L.rWire * 1.15, 14, 8, { capEnds: true });
      const ribMesh = makeMesh(`cage_cross_rib_${i + 1}`, ribGeo, matSteel);
      lidOffset.add(ribMesh);
      ribGeo.dispose();
    }

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.028 * S, 0.005 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
      const clasp = makeMesh(`cage_latch_clasp_${sx > 0 ? 'l' : 'r'}`, claspGeo, matBrass);
      clasp.position.set(sx * (L.totalW * 0.30), localBotY + 0.004 * S, localFrontZ - 0.002 * S);
      lidOffset.add(clasp);
    }
    claspGeo.dispose();
  } else {
    const frameBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.totalW - 0.024 * S, 0.020 * S, 0.022 * S, 0.005 * S, 1, 2.6));
    const topBar = makeMesh('diffuser_frame_top', frameBarGeo, matTrim);
    topBar.position.set(0, -0.008 * S, localFrontZ + 0.006 * S);
    lidOffset.add(topBar);
    const botBar = makeMesh('diffuser_frame_bot', frameBarGeo, matTrim);
    botBar.position.set(0, localBotY + 0.008 * S, localFrontZ + 0.006 * S);
    lidOffset.add(botBar);
    frameBarGeo.dispose();

    const lensGeo = makeRoundedBox(L.totalW - 0.044 * S, L.troughH - 0.026 * S, 0.032 * S, 0.012 * S, 2, 2.3);
    const lensMesh = markNamedPart(makeMesh('diffuser_acrylic_lens', lensGeo, matGlass, false));
    lensMesh.position.set(0, localCenterY, localFrontZ + 0.018 * S);
    lidOffset.add(lensMesh);
    lensGeo.dispose();

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.020 * S, 0.026 * S, 0.004 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
      const clip = makeMesh(`diffuser_clasp_${sx > 0 ? 'l' : 'r'}`, clipGeo, matSteel);
      clip.position.set(sx * (L.totalW * 0.32), localBotY + 0.006 * S, localFrontZ + 0.006 * S);
      lidOffset.add(clip);
    }
    clipGeo.dispose();
  }

  // 6. Standard Hardware Interface Sockets & Collider
  addSocket('interior_socket', animGroup, [0, 0, L.tubeZ + 0.018 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', lidOffset, [0, localCenterY, hasWireGuard ? frontApexZ + 0.006 * S : localFrontZ + 0.036 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.conduitBoxX + 0.012 * S, L.conduitBoxH * 0.5 + 0.132 * S, L.conduitBoxD * 0.5 + 0.002 * S], [0, 0, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_fluorescent_body',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}