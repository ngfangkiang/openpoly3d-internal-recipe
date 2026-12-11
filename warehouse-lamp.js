// Asset: warehouse_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Blueprint: Industrial high-bay warehouse gooseneck stanchion lamp with cast-iron plinth, breaker junction box, ballast fins, wire safety cage, and optional auxiliary flood pod.

export const meta = {
  id: 'warehouse_lamp',
  name: 'Industrial Warehouse Lamp',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['warehouse', 'lamp', 'industrial', 'lighting', 'factory', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top of the ribbed ballast cap for mounting warning beacons or small sensor props',
    slot_1: 'Beneath the high-bay lamp diffuser for attaching volumetric light cones or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'factory_enamel',
      options: ['factory_enamel', 'hazard_yellow', 'rust_foundry']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lampHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.75,
      min: 2.20,
      max: 3.60,
      step: 0.10
    },
    hasSafetyCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasAuxPod: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Factory Enamel High-Bay',
      values: { colorway: 'factory_enamel', accentColor: '', lampHeight: 2.75, hasSafetyCage: true, hasAuxPod: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Foundry Lamp',
      values: { colorway: 'rust_foundry', accentColor: '', lampHeight: 2.20, hasSafetyCage: false, hasAuxPod: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Hazard Bay Light',
      values: { colorway: 'hazard_yellow', accentColor: '', lampHeight: 3.50, hasSafetyCage: true, hasAuxPod: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Shift Warehouse Lamp',
      values: { colorway: 'factory_enamel', accentColor: '#FF9E2C', lampHeight: 2.90, hasSafetyCage: true, hasAuxPod: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Caged Signal Bay Lamp',
      values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', lampHeight: 2.60, hasSafetyCage: true, hasAuxPod: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'warehouse_pallet_rack',
    'industrial_wall_sconce',
    'factory_breaker_panel',
    'heavy_cargo_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['factory_enamel', 'hazard_yellow', 'rust_foundry'], 'factory_enamel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lampHeight = clamp(options.lampHeight, 2.20, 3.60, 2.75);
  const hasSafetyCage = options.hasSafetyCage !== undefined ? Boolean(options.hasSafetyCage) : true;
  const hasAuxPod = options.hasAuxPod !== undefined ? Boolean(options.hasAuxPod) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, lampHeight, hasSafetyCage, hasAuxPod, nightMode, scale: scaleVal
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
    factory_enamel: {
      enamel: '#2E6F40',
      iron: '#3A414A',
      steel: '#B8C4D0',
      brass: '#D4A24C',
      rubber: '#2A2E35',
      glow: '#FF9E2C',
      stripe: '#E6B84C'
    },
    hazard_yellow: {
      enamel: '#D99B26',
      iron: '#353B45',
      steel: '#BCC7D4',
      brass: '#C9963E',
      rubber: '#252930',
      glow: '#FFE08A',
      stripe: '#2E333B'
    },
    rust_foundry: {
      enamel: '#8C4430',
      iron: '#433D3B',
      steel: '#9EA7B0',
      brass: '#C88D44',
      rubber: '#2C2827',
      glow: '#FF8A3D',
      stripe: '#D4A24C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.factory_enamel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = lampHeight * S;
  const footH = 0.045 * S;
  const plinthH = 0.14 * S;
  const rBase = 0.34 * S;
  const plinthTopY = footH + plinthH;
  const rMast = 0.056 * S;
  const mastTopY = totalH - 0.34 * S;
  const armReachZ = 0.52 * S;
  const armPeakY = totalH - 0.04 * S;
  const ballastTopY = mastTopY + 0.02 * S;
  const ballastH = 0.22 * S;
  const rBallast = 0.115 * S;
  const shadeTopY = ballastTopY - ballastH;
  const shadeH = 0.23 * S;
  const rShade = 0.29 * S;
  const shadeRimY = shadeTopY - shadeH;
  const rBulb = 0.075 * S;
  const rGlass = 0.125 * S;
  const jboxY = plinthTopY + (mastTopY - plinthTopY) * 0.44;
  const jboxW = 0.21 * S;
  const jboxH = 0.28 * S;
  const jboxD = 0.14 * S;
  const auxY = plinthTopY + (mastTopY - plinthTopY) * 0.68;

  const L = strictLayout({
    S, totalH, footH, plinthH, rBase, plinthTopY,
    rMast, mastTopY, armReachZ, armPeakY,
    ballastTopY, ballastH, rBallast,
    shadeTopY, shadeH, rShade, shadeRimY,
    rBulb, rGlass, jboxY, jboxW, jboxH, jboxD, auxY
  });

  const matEnamel = makeMat('mat_lamp_enamel', 'primary_surface', {
    color: pal.enamel,
    roughness: 0.36,
    metalness: 0.24,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_lamp_iron', 'secondary_trim', {
    color: pal.iron,
    roughness: 0.72,
    metalness: 0.18,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_lamp_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_lamp_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_lamp_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matReflectorInner = makeMat('mat_lamp_reflector', 'primary_surface', {
    color: '#EEF2F5',
    roughness: 0.26,
    metalness: 0.18
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: '#D8F1FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.40,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matBulb = makeMat('mat_lamp_bulb', 'emissive_core', {
    color: '#FFF6E5',
    roughness: 0.14,
    metalness: 0.06,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.85 : 0.24,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matPilot = makeMat('mat_lamp_pilot', 'emissive_core', {
    color: '#3FB950',
    roughness: 0.16,
    metalness: 0.08,
    emissive: nightMode ? glowHex : '#3FB950',
    emissiveIntensity: nightMode ? 1.40 : 0.28,
    dayEmissive: '#3FB950',
    dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  const matHazardDecal = makeCanvasDecal('mat_lamp_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6B84C';
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 14, 0);
      ctx2d.lineTo(x - 10, 26);
      ctx2d.lineTo(x - 24, 26);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HIGH BAY 240V', w * 0.5, h * 0.56, w - 36);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('BAY-04 // INDUSTRIAL', w * 0.5, h * 0.80, w - 36);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.15 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.factory_enamel;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lamp_enamel) matByName.mat_lamp_enamel.color.set(p.enamel);
    if (matByName.mat_lamp_iron) matByName.mat_lamp_iron.color.set(p.iron);
    if (matByName.mat_lamp_steel) matByName.mat_lamp_steel.color.set(p.steel);
    if (matByName.mat_lamp_brass) matByName.mat_lamp_brass.color.set(p.brass);
    if (matByName.mat_lamp_rubber) matByName.mat_lamp_rubber.color.set(p.rubber);
    if (matByName.mat_lamp_bulb) {
      setDayEmissive(matByName.mat_lamp_bulb, gHex, 0.24);
      setNightEmissive(matByName.mat_lamp_bulb, gHex, 1.85);
    }
    if (matByName.mat_lamp_pilot) {
      setDayEmissive(matByName.mat_lamp_pilot, '#3FB950', 0.28);
      setNightEmissive(matByName.mat_lamp_pilot, gHex, 1.40);
    }
  });

  // 1. Heavy Octagonal Cast-Iron Plinth & Rubber Stabilizer Feet
  const octPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    octPts.push([Math.cos(a) * L.rBase, Math.sin(a) * L.rBase]);
  }
  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH, 0.018 * S, {
    axis: 'y',
    cornerRadius: 0.024 * S,
    bevelSegments: 2
  }));
  const plinthMesh = markNamedPart(makeMesh('lamp_base_plinth', plinthGeo, matIron));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeRoundedBox(0.11 * S, L.footH + 0.012 * S, 0.11 * S, 0.014 * S, 2, 2.4);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const fx = Math.cos(a) * (L.rBase * 0.72);
    const fz = Math.sin(a) * (L.rBase * 0.72);
    const foot = makeMesh(`lamp_foot_${i + 1}`, footGeo, matRubber);
    foot.position.set(fx, (L.footH + 0.012 * S) * 0.5, fz);
    foot.rotation.y = -a;
    animGroup.add(foot);
  }
  footGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.60, 0],
    [L.rBase * 0.56, 0.055 * S],
    [L.rMast * 2.15, 0.075 * S],
    [L.rMast * 1.65, 0.15 * S],
    [L.rMast * 1.45, 0.21 * S],
    [0, 0.21 * S]
  ], lodSeg(18, 12));
  const collarMesh = markNamedPart(makeMesh('lamp_base_collar', collarGeo, matEnamel));
  collarMesh.position.set(0, L.plinthTopY - 0.012 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.16 * S, 0], [0.025 * S, 0.22 * S], [0, 0.22 * S]],
    0.026 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const gusset = makeMesh(`lamp_base_gusset_${i + 1}`, gussetGeo, matIron);
    gusset.position.set(Math.cos(a) * (L.rMast * 0.85), L.plinthTopY - 0.008 * S, Math.sin(a) * (L.rMast * 0.85));
    gusset.rotation.y = -a;
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.022 * S, 6);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const bolt = makeMesh(`lamp_base_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(Math.cos(a) * (L.rBase * 0.78), L.plinthTopY + 0.006 * S, Math.sin(a) * (L.rBase * 0.78));
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 2. Armored Vertical Mast, Clamps & Rear Power Inlet
  const mastSpan = L.mastTopY - L.plinthTopY;
  const mastGeo = makeLatheProfile([
    [0, 0],
    [L.rMast * 1.18, 0],
    [L.rMast * 1.18, mastSpan * 0.34],
    [L.rMast * 1.04, mastSpan * 0.38],
    [L.rMast * 0.96, mastSpan * 0.96],
    [L.rMast * 1.12, mastSpan],
    [0, mastSpan]
  ], lodSeg(16, 10));
  const mastMesh = markNamedPart(makeMesh('lamp_mast', mastGeo, matIron));
  mastMesh.position.set(0, L.plinthTopY, 0);
  animGroup.add(mastMesh);
  mastGeo.dispose();

  const bandGeo = new THREE.TorusGeometry(L.rMast * 1.16, 0.014 * S, 8, lodSeg(16, 10));
  for (const [bIdx, frac] of [0.24, 0.58, 0.86].entries()) {
    const band = makeMesh(`lamp_mast_clamp_${bIdx + 1}`, bandGeo, matSteel);
    band.rotation.x = Math.PI * 0.5;
    band.position.set(0, L.plinthTopY + mastSpan * frac, 0);
    animGroup.add(band);
  }
  bandGeo.dispose();

  // Back-view (-Z) industrial power inlet box & armored supply cord
  const rearInletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.15 * S, 0.075 * S, 0.012 * S, 2, 2.4));
  const rearInlet = markNamedPart(makeMesh('lamp_rear_inlet', rearInletGeo, matIron));
  rearInlet.position.set(0, L.plinthTopY + 0.24 * S, -(L.rMast + 0.025 * S));
  animGroup.add(rearInlet);
  rearInletGeo.dispose();

  const rearCordGeo = makeTaperedTube([
    [0, L.plinthTopY + 0.19 * S, -(L.rMast + 0.045 * S)],
    [0.04 * S, L.plinthTopY + 0.08 * S, -(L.rBase * 0.62)],
    [0.02 * S, L.footH + 0.04 * S, -(L.rBase * 0.84)]
  ], [0.016 * S, 0.014 * S, 0.015 * S], { tubularSeg: 14, radialSeg: 8, capEnds: true });
  const rearCord = makeMesh('lamp_rear_power_cord', rearCordGeo, matRubber);
  animGroup.add(rearCord);
  rearCordGeo.dispose();

  // 3. Recessed Electrical Breaker Junction Box + Hazard Decal + Switch Lever
  const jboxGeo = makeRecessedPanel(L.jboxW, L.jboxH, L.jboxD, 0.022 * S, 0.024 * S, 0.010 * S, { upAxis: '+z' });
  const jboxMesh = markNamedPart(makeMesh('lamp_junction_box', jboxGeo, matEnamel));
  jboxMesh.position.set(0, L.jboxY, L.rMast + L.jboxD * 0.42);
  animGroup.add(jboxMesh);
  jboxGeo.dispose();

  mountSurfaceDecal('lamp_hazard_stencil', jboxMesh, matHazardDecal, [L.jboxW * 0.78, L.jboxH * 0.34], {
    face: '+z',
    offsetUV: [0, L.jboxH * 0.20],
    insideRecess: true,
    recessDepth: 0.024 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const switchBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.064 * S, 0.026 * S, 0.006 * S, 1, 2.5));
  const switchBase = makeMesh('lamp_breaker_plate', switchBaseGeo, matSteel);
  switchBase.position.set(-0.028 * S, L.jboxY - L.jboxH * 0.22, L.rMast + L.jboxD * 0.76);
  animGroup.add(switchBase);
  switchBaseGeo.dispose();

  const leverGeo = makeRoundedBox(0.018 * S, 0.056 * S, 0.022 * S, 0.005 * S, 1, 2.4);
  const lever = makeMesh('lamp_breaker_lever', leverGeo, matBrass);
  lever.position.set(-0.028 * S, L.jboxY - L.jboxH * 0.20, L.rMast + L.jboxD * 0.90);
  lever.rotation.x = nightMode ? -0.45 : 0.42;
  animGroup.add(lever);
  leverGeo.dispose();

  const pilotGeo = new THREE.SphereGeometry(0.014 * S, 10, 8);
  const pilotMesh = makeMesh('lamp_status_led', pilotGeo, matPilot, false);
  pilotMesh.position.set(0.044 * S, L.jboxY - L.jboxH * 0.22, L.rMast + L.jboxD * 0.78);
  animGroup.add(pilotMesh);
  pilotGeo.dispose();

  // 4. Curved Gooseneck Boom Arm & Structural Strut
  const armPts = [
    [0, L.mastTopY - 0.04 * S, 0],
    [0, L.mastTopY + 0.14 * S, 0.04 * S],
    [0, L.armPeakY, 0.17 * S],
    [0, L.armPeakY + 0.02 * S, 0.34 * S],
    [0, L.armPeakY - 0.04 * S, L.armReachZ - 0.04 * S],
    [0, L.ballastTopY - 0.02 * S, L.armReachZ]
  ];
  const armGeo = makeTaperedTube(armPts, [0.046 * S, 0.044 * S, 0.040 * S, 0.038 * S, 0.036 * S, 0.038 * S], {
    tubularSeg: lodSeg(24, 16),
    radialSeg: lodSeg(12, 8),
    capEnds: true
  });
  const armMesh = markNamedPart(makeMesh('lamp_gooseneck_arm', armGeo, matIron));
  animGroup.add(armMesh);
  armGeo.dispose();

  const elbowCollarGeo = new THREE.TorusGeometry(0.054 * S, 0.015 * S, 8, lodSeg(14, 10));
  const elbowCollar = makeMesh('lamp_elbow_collar', elbowCollarGeo, matBrass);
  elbowCollar.rotation.x = Math.PI * 0.5;
  elbowCollar.position.set(0, L.mastTopY - 0.01 * S, 0);
  animGroup.add(elbowCollar);
  elbowCollarGeo.dispose();

  makeStrutBetween(
    'lamp_boom_brace',
    [0, L.mastTopY - 0.28 * S, L.rMast * 0.65],
    [0, L.armPeakY - 0.03 * S, L.armReachZ * 0.58],
    [0.018 * S, 0.016 * S],
    matSteel,
    { embed: 0.024 * S, radialSeg: 8, parent: animGroup }
  );

  // 5. Ribbed High-Bay Ballast Canister, Cooling Fins, Enamel Dome Shade, Bulb & Glass
  const ballastGeo = makeLatheProfile([
    [0, 0],
    [L.rBallast * 0.84, 0],
    [L.rBallast, 0.03 * S],
    [L.rBallast, L.ballastH - 0.045 * S],
    [L.rBallast * 0.72, L.ballastH - 0.015 * S],
    [L.rBallast * 0.52, L.ballastH],
    [0, L.ballastH]
  ], lodSeg(20, 12));
  const ballastMesh = markNamedPart(makeMesh('lamp_ballast_canister', ballastGeo, matIron));
  ballastMesh.position.set(0, L.shadeTopY, L.armReachZ);
  animGroup.add(ballastMesh);
  ballastGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.ballastH * 0.72, 0.052 * S, 0.004 * S, 1, 2.4));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const fin = makeMesh(`lamp_heatsink_fin_${i + 1}`, finGeo, matSteel);
    fin.position.set(
      Math.cos(a) * (L.rBallast + 0.014 * S),
      L.shadeTopY + L.ballastH * 0.46,
      L.armReachZ + Math.sin(a) * (L.rBallast + 0.014 * S)
    );
    fin.rotation.y = -a + Math.PI * 0.5;
    animGroup.add(fin);
  }
  finGeo.dispose();

  // Double-walled watertight flared enamel dome reflector
  const shadeGeo = makeLatheProfile([
    [0, L.shadeH + 0.012 * S],
    [L.rBallast * 0.88, L.shadeH + 0.012 * S],
    [L.rShade * 0.48, L.shadeH * 0.82],
    [L.rShade * 0.82, L.shadeH * 0.44],
    [L.rShade, 0.022 * S],
    [L.rShade + 0.014 * S, 0.008 * S],
    [L.rShade, -0.006 * S],
    [L.rShade - 0.020 * S, 0.008 * S],
    [L.rShade * 0.76, L.shadeH * 0.40],
    [L.rShade * 0.40, L.shadeH * 0.78],
    [0, L.shadeH * 0.84]
  ], lodSeg(26, 16));
  const shadeMesh = markNamedPart(makeMesh('lamp_reflector_shade', shadeGeo, matEnamel));
  shadeMesh.position.set(0, L.shadeRimY, L.armReachZ);
  animGroup.add(shadeMesh);
  shadeGeo.dispose();

  const innerDishGeo = makeLatheProfile([
    [0, 0.01 * S],
    [L.rShade * 0.62, 0.01 * S],
    [L.rShade * 0.72, -0.03 * S],
    [L.rShade * 0.68, -0.04 * S],
    [0, -0.005 * S]
  ], lodSeg(20, 12));
  const innerDish = makeMesh('lamp_inner_reflector', innerDishGeo, matReflectorInner);
  innerDish.position.set(0, L.shadeTopY - 0.055 * S, L.armReachZ);
  animGroup.add(innerDish);
  innerDishGeo.dispose();

  const bulbGeo = makeLatheProfile([
    [0, 0],
    [L.rBulb * 0.62, 0.014 * S],
    [L.rBulb, 0.062 * S],
    [L.rBulb * 0.86, 0.115 * S],
    [L.rBulb * 0.44, 0.155 * S],
    [0, 0.16 * S]
  ], lodSeg(16, 10));
  const bulbMesh = markNamedPart(makeMesh('lamp_bulb_core', bulbGeo, matBulb, false));
  bulbMesh.position.set(0, L.shadeRimY - 0.025 * S, L.armReachZ);
  animGroup.add(bulbMesh);
  bulbGeo.dispose();

  const glassGeo = makeLatheProfile([
    [0, -0.068 * S],
    [L.rGlass * 0.56, -0.060 * S],
    [L.rGlass * 0.94, -0.015 * S],
    [L.rGlass, 0.055 * S],
    [L.rGlass * 0.88, 0.115 * S],
    [0, 0.125 * S]
  ], lodSeg(20, 12));
  const glassMesh = markNamedPart(makeMesh('lamp_glass_diffuser', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.shadeRimY - 0.015 * S, L.armReachZ);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 6. Optional Protective Wire Safety Cage (Structure Knob)
  if (hasSafetyCage) {
    const rCageTop = L.rShade * 0.84;
    const rCageBot = L.rGlass * 1.18;
    const cageBotY = L.shadeRimY - 0.115 * S;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const ribGeo = makeTaperedTube([
        [ca * rCageTop, L.shadeRimY + 0.022 * S, L.armReachZ + sa * rCageTop],
        [ca * (rCageTop * 0.92), L.shadeRimY - 0.042 * S, L.armReachZ + sa * (rCageTop * 0.92)],
        [ca * (rCageBot * 1.12), cageBotY + 0.018 * S, L.armReachZ + sa * (rCageBot * 1.12)],
        [ca * (rCageBot * 0.42), cageBotY, L.armReachZ + sa * (rCageBot * 0.42)]
      ], 0.0085 * S, { tubularSeg: 12, radialSeg: 6, capEnds: true });
      animGroup.add(makeMesh(`lamp_cage_rib_${i + 1}`, ribGeo, matSteel));
      ribGeo.dispose();
    }
    const cageRingGeo = new THREE.TorusGeometry(rCageBot * 1.05, 0.009 * S, 8, lodSeg(20, 12));
    const cageRing = markNamedPart(makeMesh('lamp_cage_ring', cageRingGeo, matSteel));
    cageRing.rotation.x = Math.PI * 0.5;
    cageRing.position.set(0, cageBotY + 0.016 * S, L.armReachZ);
    animGroup.add(cageRing);
    cageRingGeo.dispose();

    const cageCapGeo = new THREE.CylinderGeometry(0.036 * S, 0.032 * S, 0.018 * S, 10);
    const cageCap = makeMesh('lamp_cage_cap', cageCapGeo, matBrass);
    cageCap.position.set(0, cageBotY, L.armReachZ);
    animGroup.add(cageCap);
    cageCapGeo.dispose();
  }

  // 7. Optional Side-Mounted Auxiliary Flood Pod & Armored Flex Cable (Structure Knob + Hero Asymmetry)
  if (hasAuxPod) {
    const podX = L.rMast + 0.16 * S;
    const podZ = 0.08 * S;
    makeStrutBetween(
      'lamp_aux_bracket',
      [0, L.auxY, 0],
      [podX, L.auxY + 0.02 * S, podZ],
      [0.018 * S, 0.016 * S],
      matIron,
      { embed: 0.020 * S, radialSeg: 8, parent: animGroup }
    );

    const podBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.12 * S, 0.13 * S, 0.016 * S, 2, 2.4));
    const podBody = markNamedPart(makeMesh('lamp_aux_pod_body', podBodyGeo, matEnamel));
    podBody.position.set(podX + 0.02 * S, L.auxY + 0.02 * S, podZ + 0.02 * S);
    podBody.rotation.set(0.24, 0.18, 0);
    animGroup.add(podBody);
    podBodyGeo.dispose();

    const podLensGeo = new THREE.CylinderGeometry(0.044 * S, 0.044 * S, 0.016 * S, 14);
    const podLens = makeMesh('lamp_aux_pod_bulb', podLensGeo, matBulb, false);
    podLens.rotation.x = Math.PI * 0.5 + 0.24;
    podLens.rotation.z = -0.18;
    podLens.position.set(podX + 0.034 * S, L.auxY + 0.004 * S, podZ + 0.084 * S);
    animGroup.add(podLens);
    podLensGeo.dispose();

    const podBezelGeo = new THREE.TorusGeometry(0.048 * S, 0.010 * S, 8, 14);
    const podBezel = makeMesh('lamp_aux_pod_bezel', podBezelGeo, matBrass);
    podBezel.position.set(podX + 0.034 * S, L.auxY + 0.004 * S, podZ + 0.086 * S);
    podBezel.rotation.set(0.24, 0.18, 0);
    animGroup.add(podBezel);
    podBezelGeo.dispose();

    const auxCableGeo = makeTaperedTube([
      [L.jboxW * 0.42, L.jboxY + L.jboxH * 0.28, L.rMast + L.jboxD * 0.36],
      [podX * 0.72, (L.jboxY + L.auxY) * 0.52, podZ + 0.06 * S],
      [podX, L.auxY - 0.02 * S, podZ + 0.01 * S]
    ], 0.011 * S, { tubularSeg: 14, radialSeg: 6, capEnds: true });
    animGroup.add(makeMesh('lamp_aux_cable', auxCableGeo, matRubber));
    auxCableGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.ballastTopY, L.armReachZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.shadeRimY - 0.12 * S, L.armReachZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([plinthMesh, mastMesh, jboxMesh], {
    name: 'col_lamp_mast',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([ballastMesh, shadeMesh], {
    name: 'col_lamp_head',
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