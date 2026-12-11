// Asset: cloning_vat_tank | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Sci-Fi Bio-Containment Cloning Vat Tank (16C_precision_machinery · rotary_mechanism)
// Hero Features: Borosilicate chamber, rotating internal bio-scanner ring, suspended clone core, asymmetric vitals console & nutrient canisters

export const meta = {
  id: 'cloning_vat_tank',
  name: 'Cloning Vat Tank',
  pack: 'space_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'sci_fi_containment', 'customizable_colorway'],
  sceneTags: ['cloning', 'vat', 'tank', 'scifi', 'laboratory', 'bio', 'space', 'machinery', 'containment'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left lower cryo-nutrient flanged intake port for modular piping',
    port_b: 'Rear lower waste-return flanged pipe port for modular piping',
    top_stack: 'Top crown flat service pad for overhead sensors or status beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'cyber_slate', 'hazard_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tankHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.35,
      min: 1.05,
      max: 1.70,
      step: 0.05
    },
    hasSideConsole: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasNutrientCanisters: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical Bio-Lab Vat',
      values: { colorway: 'clinical_white', accentColor: '', tankHeight: 1.35, hasSideConsole: true, hasNutrientCanisters: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Specimen Pod',
      values: { colorway: 'cyber_slate', accentColor: '', tankHeight: 1.05, hasSideConsole: false, hasNutrientCanisters: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Genesis Chamber',
      values: { colorway: 'hazard_amber', accentColor: '', tankHeight: 1.70, hasSideConsole: true, hasNutrientCanisters: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Active Incubation',
      values: { colorway: 'cyber_slate', accentColor: '#00E5FF', tankHeight: 1.40, hasSideConsole: true, hasNutrientCanisters: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Telemetry Vat (No Canisters)',
      values: { colorway: 'hazard_amber', accentColor: '#3FB950', tankHeight: 1.50, hasSideConsole: true, hasNutrientCanisters: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'scifi_cryo_pipe_manifold',
    'bio_lab_telemetry_terminal',
    'specimen_transport_canister',
    'medbay_surgical_arm'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'cyber_slate', 'hazard_amber'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tankHeight = clamp(options.tankHeight, 1.05, 1.70, 1.35);
  const hasSideConsole = options.hasSideConsole !== undefined ? Boolean(options.hasSideConsole) : true;
  const hasNutrientCanisters = options.hasNutrientCanisters !== undefined ? Boolean(options.hasNutrientCanisters) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, tankHeight, hasSideConsole, hasNutrientCanisters, nightMode, scale: S
  });

  const roleProfile = inferHeroMechVehicleRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    clinical_white: { hull: '#DCE4EC', frame: '#3A414A', chrome: '#B8C4D0', plinth: '#2A2F38', specimen: '#A8D8D0', glow: '#00E5FF', beacon: '#FF9E2C' },
    cyber_slate:    { hull: '#46505E', frame: '#262C36', chrome: '#9AA8B8', plinth: '#1E222A', specimen: '#8CC8B8', glow: '#3FB950', beacon: '#FF3B6B' },
    hazard_amber:   { hull: '#C98A32', frame: '#343A42', chrome: '#D4A24C', plinth: '#252930', specimen: '#B4D4B0', glow: '#FF9E2C', beacon: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const plinthH = 0.14 * S;
  const plinthW = 1.18 * S;
  const plinthD = 1.12 * S;
  const baseH = 0.36 * S;
  const rBase = 0.50 * S;
  const tankH = tankHeight * S;
  const rGlass = 0.38 * S;
  const rRotor = 0.30 * S;
  const rStanchion = 0.445 * S;
  const capH = 0.32 * S;
  const rCap = 0.49 * S;
  const tankBotY = plinthH + baseH;
  const tankTopY = tankBotY + tankH;
  const tankMidY = tankBotY + tankH * 0.50;
  const scannerY = tankBotY + tankH * 0.62;
  const topCapTopY = tankTopY + capH;
  const portY = plinthH + baseH * 0.48;
  const portX = rBase + 0.13 * S;
  const portZ = rBase + 0.13 * S;
  const rGauge = 0.082 * S;
  const rCanister = 0.105 * S;
  const rValve = 0.115 * S;
  const conW = 0.44 * S;
  const conH = 0.32 * S;
  const conD = 0.10 * S;
  const conX = -(rBase + 0.28 * S);
  const conZ = 0.28 * S;
  const conY = plinthH + 0.78 * S;

  const L = strictLayout({
    S, plinthH, plinthW, plinthD, baseH, rBase, tankH, rGlass, rRotor, rStanchion,
    capH, rCap, tankBotY, tankTopY, tankMidY, scannerY, topCapTopY,
    portY, portX, portZ, rGauge, rCanister, rValve, conW, conH, conD, conX, conZ, conY,
    hasSideConsole, hasNutrientCanisters
  });

  const smooth = roleProfile.smoothness || 2.55;
  const matPlinth = makeMat('mat_vat_plinth', 'stone_mineral', { color: pal.plinth, roughness: 0.88, metalness: 0.04 });
  const matHull = makeMat('mat_vat_hull', 'primary_surface', { color: pal.hull, roughness: 0.42, metalness: 0.14, microKind: 'panel_lines' });
  const matFrame = makeMat('mat_vat_frame', 'secondary_trim', { color: pal.frame, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84 });
  const matChrome = makeMat('mat_vat_chrome', 'metal_hardware', { color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92 });
  const matRotor = makeMat('mat_vat_rotor', 'metal_hardware', { color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y' });
  const matValve = makeMat('mat_vat_valve', 'metal_hardware', { color: pal.beacon, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x' });
  const matHose = makeMat('mat_vat_hose', 'secondary_trim', { color: '#2B313A', roughness: 0.78, metalness: 0.04, microKind: 'rubber' });
  const matSpecimen = makeMat('mat_vat_specimen', 'organic_skin', { color: pal.specimen, roughness: 0.48, metalness: 0.02 });
  const matGlass = makeMat('mat_vat_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
  });
  const matBioGlow = makeMat('mat_vat_bio_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matBeacon = makeMat('mat_vat_beacon', 'emissive_core', {
    color: pal.beacon, roughness: 0.12, metalness: 0.08,
    emissive: pal.beacon, emissiveIntensity: nightMode ? 1.35 : 0.25,
    dayEmissive: pal.beacon, dayEmissiveIntensity: 0.25,
    nightEmissive: pal.beacon, nightEmissiveIntensity: 1.35
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_vat_plinth) matByName.mat_vat_plinth.color.set(p.plinth);
    if (matByName.mat_vat_hull) matByName.mat_vat_hull.color.set(p.hull);
    if (matByName.mat_vat_frame) matByName.mat_vat_frame.color.set(p.frame);
    if (matByName.mat_vat_chrome) matByName.mat_vat_chrome.color.set(p.chrome);
    if (matByName.mat_vat_rotor) matByName.mat_vat_rotor.color.set(p.chrome);
    if (matByName.mat_vat_valve) matByName.mat_vat_valve.color.set(p.beacon);
    if (matByName.mat_vat_specimen) matByName.mat_vat_specimen.color.set(p.specimen);
    if (matByName.mat_vat_bio_glow) {
      matByName.mat_vat_bio_glow.color.set(g);
      setDayEmissive(matByName.mat_vat_bio_glow, g, 0.35);
      setNightEmissive(matByName.mat_vat_bio_glow, g, 1.45);
    }
    if (matByName.mat_vat_beacon) {
      matByName.mat_vat_beacon.color.set(p.beacon);
      setDayEmissive(matByName.mat_vat_beacon, p.beacon, 0.25);
      setNightEmissive(matByName.mat_vat_beacon, p.beacon, 1.35);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 2, smooth));
  const plinthMesh = markNamedPart(makeMesh('vat_floor_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.045 * S, 0.18 * S, 0.012 * S, 1, 2.6));
  const boltGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.032 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`vat_corner_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matFrame);
      foot.position.set(sx * (L.plinthW * 0.44), L.plinthH + 0.014 * S, sz * (L.plinthD * 0.43));
      animGroup.add(foot);
      const bolt = makeMesh(`vat_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
      bolt.position.set(sx * (L.plinthW * 0.44), L.plinthH + 0.042 * S, sz * (L.plinthD * 0.43));
      animGroup.add(bolt);
    }
  }
  footGeo.dispose();
  boltGeo.dispose();

  const baseProfile = [
    [0, 0],
    [L.rBase * 1.04, 0],
    [L.rBase * 1.04, 0.06 * S],
    [L.rBase * 0.96, 0.10 * S],
    [L.rBase * 0.92, L.baseH - 0.09 * S],
    [L.rBase * 0.98, L.baseH - 0.06 * S],
    [L.rBase * 0.98, L.baseH],
    [L.rGlass * 0.88, L.baseH + 0.02 * S],
    [0, L.baseH + 0.02 * S]
  ];
  const basePedestalGeo = makeLatheProfile(baseProfile, 24);
  const basePedestal = markNamedPart(makeMesh('vat_lower_pedestal', basePedestalGeo, matHull));
  basePedestal.position.set(0, L.plinthH - 0.012 * S, 0);
  animGroup.add(basePedestal);
  basePedestalGeo.dispose();

  const lowerCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rGlass + 0.068 * S, 0],
    [L.rGlass + 0.068 * S, 0.055 * S],
    [L.rGlass + 0.032 * S, 0.085 * S],
    [0, 0.085 * S]
  ], 24);
  const lowerCollar = markNamedPart(makeMesh('vat_lower_collar', lowerCollarGeo, matFrame));
  lowerCollar.position.set(0, L.tankBotY - 0.028 * S, 0);
  animGroup.add(lowerCollar);
  lowerCollarGeo.dispose();

  const lowerEmitterGeo = new THREE.CylinderGeometry(L.rGlass * 0.72, L.rGlass * 0.78, 0.032 * S, 18);
  const lowerEmitter = makeMesh('vat_lower_bio_emitter', lowerEmitterGeo, matBioGlow, false);
  lowerEmitter.position.set(0, L.tankBotY + 0.052 * S, 0);
  animGroup.add(lowerEmitter);
  lowerEmitterGeo.dispose();

  const capProfile = [
    [0, -0.02 * S],
    [L.rGlass + 0.052 * S, -0.02 * S],
    [L.rCap, 0.03 * S],
    [L.rCap, 0.12 * S],
    [L.rCap * 0.90, 0.16 * S],
    [L.rCap * 0.82, 0.24 * S],
    [L.rCap * 0.56, L.capH],
    [0, L.capH]
  ];
  const topCapGeo = makeLatheProfile(capProfile, 24);
  const topCap = markNamedPart(makeMesh('vat_upper_cap', topCapGeo, matHull));
  topCap.position.set(0, L.tankTopY - 0.018 * S, 0);
  animGroup.add(topCap);
  topCapGeo.dispose();

  const upperCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rGlass + 0.068 * S, 0],
    [L.rGlass + 0.068 * S, 0.052 * S],
    [L.rGlass + 0.042 * S, 0.068 * S],
    [0, 0.068 * S]
  ], 24);
  const upperCollar = markNamedPart(makeMesh('vat_upper_collar', upperCollarGeo, matFrame));
  upperCollar.position.set(0, L.tankTopY - 0.045 * S, 0);
  animGroup.add(upperCollar);
  upperCollarGeo.dispose();

  const crownHatchGeo = makeLatheProfile([
    [0, 0],
    [L.rCap * 0.44, 0],
    [L.rCap * 0.44, 0.036 * S],
    [L.rCap * 0.36, 0.055 * S],
    [0, 0.055 * S]
  ], 16);
  const crownHatch = markNamedPart(makeMesh('vat_crown_hatch', crownHatchGeo, matChrome));
  crownHatch.position.set(0, L.topCapTopY - 0.025 * S, 0);
  animGroup.add(crownHatch);
  crownHatchGeo.dispose();

  const beaconBaseGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.042 * S, 0.032 * S], [0, 0.032 * S]], 10);
  const beaconBulbGeo = new THREE.SphereGeometry(0.038 * S, 10, 8);
  for (const sx of [-1, 1]) {
    const bBase = makeMesh(`vat_beacon_base_${sx > 0 ? 'l' : 'r'}`, beaconBaseGeo, matFrame);
    bBase.position.set(sx * 0.24 * S, L.topCapTopY - 0.045 * S, 0.14 * S);
    animGroup.add(bBase);
    const bBulb = makeMesh(`vat_status_beacon_${sx > 0 ? 'l' : 'r'}`, beaconBulbGeo, matBeacon, false);
    bBulb.position.set(sx * 0.24 * S, L.topCapTopY - 0.002 * S, 0.14 * S);
    animGroup.add(bBulb);
  }
  beaconBaseGeo.dispose();
  beaconBulbGeo.dispose();

  const stanchionAnglesDeg = [54, -54, 136, -136];
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.09 * S, 0.095 * S, 0.014 * S, 1, 2.6));
  for (const [idx, deg] of stanchionAnglesDeg.entries()) {
    const rad = (deg * Math.PI) / 180;
    const sx = Math.sin(rad) * L.rStanchion;
    const sz = Math.cos(rad) * L.rStanchion;
    const strut = makeStrutBetween(
      `vat_stanchion_${idx + 1}`,
      [sx, L.tankBotY - 0.02 * S, sz],
      [sx, L.tankTopY + 0.02 * S, sz],
      0.032 * S,
      matFrame,
      { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
    );
    if (idx === 0) markNamedPart(strut);

    for (const [cTag, cy] of [['bot', L.tankBotY + 0.05 * S], ['top', L.tankTopY - 0.05 * S]]) {
      const clampMesh = makeMesh(`vat_clamp_${idx + 1}_${cTag}`, clampGeo, matChrome);
      clampMesh.position.set(sx * 0.96, cy, sz * 0.96);
      clampMesh.rotation.y = rad;
      animGroup.add(clampMesh);
    }
  }
  clampGeo.dispose();

  const radiatorBack = makeMesh(
    'vat_rear_radiator_box',
    bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, L.baseH * 0.86, 0.20 * S, 0.024 * S, 2, 2.5)),
    matFrame
  );
  radiatorBack.position.set(0, L.plinthH + L.baseH * 0.45, -(L.rBase - 0.04 * S));
  animGroup.add(radiatorBack);

  const finGeo = makeRoundedBox(0.36 * S, 0.024 * S, 0.055 * S, 0.006 * S, 1, 2.5);
  for (let f = 0; f < 4; f++) {
    const fin = makeMesh(`vat_rear_fin_${f + 1}`, finGeo, matChrome);
    fin.position.set(0, L.plinthH + 0.08 * S + f * 0.068 * S, -(L.rBase + 0.065 * S));
    animGroup.add(fin);
  }
  finGeo.dispose();

  for (const sx of [-1, 1]) {
    const rearPipeGeo = makeTaperedTube([
      [sx * 0.16 * S, L.tankTopY + 0.10 * S, -(L.rCap * 0.78)],
      [sx * 0.22 * S, L.tankTopY + 0.04 * S, -(L.rCap + 0.10 * S)],
      [sx * 0.22 * S, L.tankBotY + 0.08 * S, -(L.rCap + 0.10 * S)],
      [sx * 0.14 * S, L.plinthH + L.baseH * 0.65, -(L.rBase - 0.02 * S)]
    ], 0.026 * S, 16, 8);
    animGroup.add(makeMesh(`vat_rear_conduit_${sx > 0 ? 'l' : 'r'}`, rearPipeGeo, matChrome));
    rearPipeGeo.dispose();
  }

  const flangeGeo = makeLatheProfile([
    [0.055 * S, 0],
    [0.115 * S, 0],
    [0.115 * S, 0.035 * S],
    [0.085 * S, 0.035 * S],
    [0.085 * S, 0.16 * S],
    [0.055 * S, 0.16 * S]
  ], 14);
  const portA = markNamedPart(makeMesh('vat_pipe_port_a', flangeGeo, matChrome));
  portA.rotation.z = Math.PI * 0.5;
  portA.position.set(L.rBase - 0.02 * S, L.portY, 0);
  animGroup.add(portA);

  const portB = markNamedPart(makeMesh('vat_pipe_port_b', flangeGeo, matChrome));
  portB.rotation.x = -Math.PI * 0.5;
  portB.position.set(0, L.portY, -(L.rBase - 0.02 * S));
  animGroup.add(portB);
  flangeGeo.dispose();

  const gaugeBodyGeo = makeLatheProfile([
    [0, -0.028 * S],
    [L.rGauge * 1.05, -0.028 * S],
    [L.rGauge * 1.05, 0.024 * S],
    [L.rGauge * 0.96, 0.034 * S],
    [0, 0.034 * S]
  ], 18);
  gaugeBodyGeo.rotateX(Math.PI * 0.5);
  const gaugeBody = markNamedPart(makeMesh('vat_pressure_gauge_body', gaugeBodyGeo, matChrome));
  gaugeBody.position.set(0, L.plinthH + L.baseH * 0.54, L.rBase - 0.015 * S);
  animGroup.add(gaugeBody);
  gaugeBodyGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_vat_pressure_gauge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#121820';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#3FB950';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.85, Math.PI * 1.65);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF3B6B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 1.65, Math.PI * 2.15);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.72, h * 0.28);
    ctx2d.stroke();
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.95
  });
  mountSurfaceDecal('vat_pressure_gauge_face', gaugeBody, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.scannerY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const ringGeo = new THREE.TorusGeometry(L.rRotor, 0.015 * S, 8, 24);
  ringGeo.rotateX(Math.PI * 0.5);
  rotorPivot.add(markNamedPart(makeMesh('vat_scanner_ring', ringGeo, matRotor)));
  ringGeo.dispose();

  const nodeGeo = makeRoundedBox(0.036 * S, 0.044 * S, 0.042 * S, 0.008 * S, 1, 2.5);
  const lensGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
  for (let i = 0; i < 3; i++) {
    const a = (i * Math.PI * 2) / 3;
    const nx = Math.sin(a) * L.rRotor;
    const nz = Math.cos(a) * L.rRotor;
    const node = makeMesh(`vat_scanner_node_${i + 1}`, nodeGeo, matRotor);
    node.position.set(nx, 0, nz);
    node.rotation.y = a;
    rotorPivot.add(node);
    const lens = makeMesh(`vat_scanner_lens_${i + 1}`, lensGeo, matBioGlow, false);
    lens.position.set(nx * 0.90, 0, nz * 0.90);
    rotorPivot.add(lens);
  }
  nodeGeo.dispose();
  lensGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.tankMidY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 4, spinAxis: 'y', bobAmpMeters: 0.035 * S, bobHz: 0.65 }
  }));

  const torsoBlobGeo = makeSmoothBlob(0.145 * S, {
    wSeg: 14, hSeg: 10, amp: 0.04, freq: 2.2, scaleX: 0.92, scaleY: 1.55, scaleZ: 0.78, seed: 11
  });
  const specimenTorso = markNamedPart(makeMesh('vat_specimen_torso', torsoBlobGeo, matSpecimen));
  specimenTorso.position.set(0, -0.02 * S, 0);
  corePivot.add(specimenTorso);
  torsoBlobGeo.dispose();

  const headBlobGeo = makeSmoothBlob(0.105 * S, {
    wSeg: 14, hSeg: 10, amp: 0.025, freq: 2.0, scaleX: 0.95, scaleY: 1.08, scaleZ: 1.02, seed: 19
  });
  const specimenHead = markNamedPart(makeMesh('vat_specimen_head', headBlobGeo, matSpecimen));
  specimenHead.position.set(0, 0.25 * S, 0.015 * S);
  corePivot.add(specimenHead);
  headBlobGeo.dispose();

  const visorGeo = makeRoundedBox(0.14 * S, 0.045 * S, 0.08 * S, 0.016 * S, 1, 2.4);
  const specimenVisor = makeMesh('vat_specimen_visor', visorGeo, matBioGlow, false);
  specimenVisor.position.set(0, 0.255 * S, 0.075 * S);
  corePivot.add(specimenVisor);
  visorGeo.dispose();

  const limbGeo = makeSmoothBlob(0.052 * S, { wSeg: 10, hSeg: 8, amp: 0.03, freq: 2.0, scaleX: 0.85, scaleY: 2.35, scaleZ: 0.85, seed: 23 });
  for (const sx of [-1, 1]) {
    const arm = makeMesh(`vat_specimen_arm_${sx > 0 ? 'l' : 'r'}`, limbGeo, matSpecimen);
    arm.position.set(sx * 0.145 * S, 0.03 * S, 0.035 * S);
    arm.rotation.set(-0.32, 0, sx * 0.22);
    corePivot.add(arm);

    const leg = makeMesh(`vat_specimen_leg_${sx > 0 ? 'l' : 'r'}`, limbGeo, matSpecimen);
    leg.position.set(sx * 0.068 * S, -0.27 * S, 0.02 * S);
    leg.rotation.set(0.24, 0, sx * 0.08);
    corePivot.add(leg);
  }
  limbGeo.dispose();

  const tetherTopGeo = makeTaperedTube([
    [0, 0.34 * S, -0.02 * S],
    [0, L.tankH * 0.42, -0.04 * S],
    [0, L.tankH * 0.50 + 0.02 * S, 0]
  ], 0.016 * S, 10, 6);
  corePivot.add(makeMesh('vat_umbilical_top', tetherTopGeo, matHose));
  tetherTopGeo.dispose();

  const bubbleGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
  const bubbleOffsets = [
    [-0.18, -0.32, 0.12, 1.0],
    [0.20, -0.18, -0.10, 0.85],
    [-0.14, 0.14, -0.16, 0.75],
    [0.16, 0.30, 0.14, 0.90],
    [0.06, -0.40, 0.19, 0.65]
  ];
  for (const [bi, [bx, by, bz, bs]] of bubbleOffsets.entries()) {
    const bub = makeMesh(`vat_bio_bubble_${bi + 1}`, bubbleGeo, matBioGlow, false);
    bub.position.set(bx * S, by * S, bz * S);
    bub.scale.setScalar(bs);
    bub.userData.allowFloat = true;
    corePivot.add(bub);
  }
  bubbleGeo.dispose();

  const glassGeo = makeLatheProfile([
    [0, 0],
    [L.rGlass, 0],
    [L.rGlass, L.tankH],
    [0, L.tankH]
  ], 28);
  const glassMesh = markNamedPart(makeMesh('vat_glass_chamber', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.tankBotY, 0);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  if (L.hasSideConsole) {
    const consoleGroup = makeGroup('vat_telemetry_console');
    animGroup.add(consoleGroup);

    const conFoot = makeMesh(
      'vat_console_base',
      bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.08 * S, 0.34 * S, 0.016 * S, 1, 2.5)),
      matFrame
    );
    conFoot.position.set(L.conX, 0.04 * S, L.conZ);
    consoleGroup.add(conFoot);

    const conPost = makeMesh(
      'vat_console_column',
      bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.conY - 0.12 * S, 0.14 * S, 0.018 * S, 1, 2.5)),
      matHull
    );
    conPost.position.set(L.conX, (L.conY - 0.04 * S) * 0.5, L.conZ);
    consoleGroup.add(conPost);

    const conHeadGroup = makeGroup('vat_console_head_group');
    conHeadGroup.position.set(L.conX, L.conY, L.conZ);
    conHeadGroup.rotation.set(-0.36, 0.32, 0);
    consoleGroup.add(conHeadGroup);

    const conBodyGeo = makeRecessedPanel(L.conW, L.conH, L.conD, 0.028 * S, 0.022 * S, 0.012 * S, { upAxis: '+z' });
    const conBody = markNamedPart(makeMesh('vat_console_housing', conBodyGeo, matFrame));
    conHeadGroup.add(conBody);
    conBodyGeo.dispose();

    const screenGeo = makeRoundedBox(L.conW - 0.068 * S, L.conH - 0.068 * S, 0.016 * S, 0.004 * S, 1, 2.5);
    const screenPlate = makeMesh('vat_console_screen_plate', screenGeo, matPlinth, false);
    screenPlate.position.set(0, 0, L.conD * 0.5 - 0.024 * S);
    conHeadGroup.add(screenPlate);
    screenGeo.dispose();

    const matVitalsDecal = makeCanvasDecal('mat_vat_vitals_display', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#0B1622';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#00E5FF';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#00E5FF';
      ctx2d.font = 'bold 28px monospace';
      ctx2d.fillText('CLONE VAT-09 // SYNC 98%', 24, 50, w - 48);
      ctx2d.strokeStyle = '#3FB950';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.moveTo(24, h * 0.58);
      ctx2d.lineTo(110, h * 0.58);
      ctx2d.lineTo(140, h * 0.34);
      ctx2d.lineTo(175, h * 0.74);
      ctx2d.lineTo(210, h * 0.58);
      ctx2d.lineTo(310, h * 0.58);
      ctx2d.lineTo(340, h * 0.38);
      ctx2d.lineTo(375, h * 0.68);
      ctx2d.lineTo(w - 24, h * 0.58);
      ctx2d.stroke();
      ctx2d.fillStyle = '#FF9E2C';
      ctx2d.fillRect(24, h - 54, w * 0.58, 18);
      ctx2d.fillStyle = '#DCE4EC';
      ctx2d.font = 'bold 20px monospace';
      ctx2d.fillText('O2: 99.4%   TEMP: 36.8C', 24, h - 68, w - 48);
    }, {
      width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.08,
      dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.38, nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.35
    });
    mountSurfaceDecal('vat_vitals_screen', screenPlate, matVitalsDecal, [L.conW - 0.076 * S, L.conH - 0.076 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: conHeadGroup
    });

    const hoseGeo = makeTaperedTube([
      [L.conX + 0.04 * S, 0.22 * S, L.conZ - 0.04 * S],
      [L.conX * 0.72, 0.10 * S, L.conZ * 0.52],
      [-(L.rBase - 0.06 * S), L.plinthH + 0.14 * S, 0.14 * S]
    ], 0.028 * S, 14, 8);
    consoleGroup.add(makeMesh('vat_console_cable', hoseGeo, matHose));
    hoseGeo.dispose();

    addAutoCollider(consoleGroup, { name: 'col_vat_console', type: 'box', parentNode: animGroup, layer: 'mechanism' });
  }

  if (L.hasNutrientCanisters) {
    const canRackX = L.rBase + 0.18 * S;
    const rackBracket = makeMesh(
      'vat_canister_rack',
      bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.10 * S, 0.48 * S, 0.016 * S, 1, 2.5)),
      matFrame
    );
    rackBracket.position.set(canRackX - 0.06 * S, L.plinthH + 0.34 * S, 0);
    animGroup.add(rackBracket);

    const canProfile = [
      [0, 0],
      [L.rCanister, 0],
      [L.rCanister, 0.54 * S],
      [L.rCanister * 0.72, 0.62 * S],
      [L.rCanister * 0.42, 0.66 * S],
      [0, 0.66 * S]
    ];
    const canGeo = makeLatheProfile(canProfile, 16);
    const bandGeo = new THREE.CylinderGeometry(L.rCanister + 0.008 * S, L.rCanister + 0.008 * S, 0.055 * S, 16);

    for (const [ci, cz] of [[1, -0.14 * S], [2, 0.14 * S]]) {
      const can = makeMesh(`vat_nutrient_canister_${ci}`, canGeo, matHull);
      can.position.set(canRackX, L.plinthH + 0.02 * S, cz);
      if (ci === 1) markNamedPart(can);
      animGroup.add(can);

      const band = makeMesh(`vat_canister_band_${ci}`, bandGeo, matBioGlow, false);
      band.position.set(canRackX, L.plinthH + 0.42 * S, cz);
      animGroup.add(band);

      const feedGeo = makeTaperedTube([
        [canRackX, L.plinthH + 0.65 * S, cz],
        [canRackX - 0.08 * S, L.plinthH + 0.76 * S, cz * 0.75],
        [L.rBase * 0.82, L.tankBotY - 0.04 * S, cz * 0.60]
      ], 0.018 * S, 12, 6);
      animGroup.add(makeMesh(`vat_canister_hose_${ci}`, feedGeo, matHose));
      feedGeo.dispose();
    }
    canGeo.dispose();
    bandGeo.dispose();

    const valvePivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [canRackX + L.rCanister + 0.06 * S, L.plinthH + 0.34 * S, 0], {
      role: 'valve_wheel',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));
    const stemGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.14 * S, 8);
    stemGeo.rotateZ(Math.PI * 0.5);
    const stem = makeMesh('vat_valve_stem', stemGeo, matChrome);
    stem.position.set(-0.06 * S, 0, 0);
    valvePivot.add(stem);
    stemGeo.dispose();

    const vRimGeo = new THREE.TorusGeometry(L.rValve, 0.018 * S, 8, 16);
    vRimGeo.rotateY(Math.PI * 0.5);
    valvePivot.add(makeMesh('vat_valve_rim', vRimGeo, matValve));
    vRimGeo.dispose();

    const vSpokeGeo = makeRoundedBox(0.020 * S, L.rValve * 1.92, 0.022 * S, 0.005 * S, 1, 2.5);
    const sp1 = makeMesh('vat_valve_spoke_1', vSpokeGeo, matValve);
    const sp2 = makeMesh('vat_valve_spoke_2', vSpokeGeo, matValve);
    sp2.rotation.x = Math.PI * 0.5;
    valvePivot.add(sp1, sp2);
    vSpokeGeo.dispose();
  }

  addSocket('port_a', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
  addSocket('port_b', animGroup, [0, L.portY, -L.portZ], [0, Math.PI, 0], { accepts: ['pipe_port'] });
  addSocket('top_stack', animGroup, [0, L.topCapTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

  addAutoCollider([plinthMesh, basePedestal, glassMesh, topCap], {
    name: 'col_vat_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}