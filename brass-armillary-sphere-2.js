// Asset: brass_armillary_sphere | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Concentric brass celestial armillary sphere with clockwork pedestal, engraved compass dial, and multi-axis rotary rig.

export const meta = {
  id: 'brass_armillary_sphere',
  name: 'Brass Armillary Sphere',
  pack: 'steampunk',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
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
  affordances: ['rotary_machinery', 'pipe_ports', 'observatory_instrument', 'customizable_colorway'],
  sceneTags: ['armillary', 'sphere', 'astronomy', 'steampunk', 'brass', 'orrery', 'clockwork', 'observatory'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left pedestal manifold port for steam or conduit hookup',
    port_b: 'Right pedestal manifold port for steam or conduit hookup',
    vfx_origin: 'Central celestial solar core anchor for status or arcane glow VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_brass',
      options: ['royal_brass', 'verdigris_antique', 'celestial_silver']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    sphereRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.44,
      step: 0.02
    },
    ringCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 5,
      step: 1
    },
    hasClockworkDrive: {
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
      label: 'Royal Brass Orrery',
      values: { colorway: 'royal_brass', accentColor: '', sphereRadius: 0.36, ringCount: 5, hasClockworkDrive: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Verdigris Sphere',
      values: { colorway: 'verdigris_antique', accentColor: '', sphereRadius: 0.28, ringCount: 3, hasClockworkDrive: false, nightMode: false, scale: 0.82 }
    },
    grand_max: {
      label: 'Grand Observatory Sphere',
      values: { colorway: 'royal_brass', accentColor: '#FF9E2C', sphereRadius: 0.44, ringCount: 5, hasClockworkDrive: true, nightMode: false, scale: 1.22 }
    },
    night_or_state: {
      label: 'Astral Silver Night Mode',
      values: { colorway: 'celestial_silver', accentColor: '#00E5FF', sphereRadius: 0.38, ringCount: 5, hasClockworkDrive: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Antique Four-Ring Relic',
      values: { colorway: 'verdigris_antique', accentColor: '#FF3B6B', sphereRadius: 0.40, ringCount: 4, hasClockworkDrive: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'steampunk_brass_telescope',
    'clockwork_celestial_globe',
    'observatory_orrery_desk',
    'brass_barometer_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferHeroMechVehicleRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCogPoints,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_brass', 'verdigris_antique', 'celestial_silver'], 'royal_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const sphereRadius = clamp(options.sphereRadius, 0.28, 0.44, 0.36);
  const ringCount = clampInt(options.ringCount, 3, 5, 5);
  const hasClockworkDrive = options.hasClockworkDrive !== undefined ? Boolean(options.hasClockworkDrive) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, sphereRadius, ringCount, hasClockworkDrive, nightMode, scale: S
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
    royal_brass: {
      stone: '#2B303A',
      wood: '#6E4124',
      iron: '#3A414A',
      brass: '#D4A24C',
      copper: '#C27442',
      enamel: '#244A7C',
      glow: '#FF9E2C'
    },
    verdigris_antique: {
      stone: '#333A3B',
      wood: '#4E3828',
      iron: '#2E3B3B',
      brass: '#6DA392',
      copper: '#B57B4C',
      enamel: '#2A5C56',
      glow: '#3FB950'
    },
    celestial_silver: {
      stone: '#242936',
      wood: '#3E3648',
      iron: '#384050',
      brass: '#C6D2E0',
      copper: '#D4A24C',
      enamel: '#2F5FA8',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rSphere = sphereRadius * S;
  const rOuter = rSphere;
  const rEcliptic = rSphere * 0.90;
  const rInner = rSphere * 0.72;
  const rCore = rSphere * 0.24;
  const rHorizon = rSphere + 0.095 * S;
  const rMeridian = rSphere + 0.048 * S;
  const rBase = Math.max(0.28 * S, rSphere * 0.82);
  const footH = 0.042 * S;
  const plinthH = 0.14 * S;
  const colH = 0.34 * S;
  const crownY = footH + plinthH + colH;
  const sphereY = crownY + rMeridian + 0.055 * S;
  const gearY = footH + plinthH + colH * 0.56;
  const gearZ = 0.135 * S;
  const rGear = 0.095 * S;
  const eclipticTiltRad = 0.41;

  const L = strictLayout({
    S, rSphere, rOuter, rEcliptic, rInner, rCore, rHorizon, rMeridian, rBase,
    footH, plinthH, colH, crownY, sphereY, gearY, gearZ, rGear, eclipticTiltRad,
    ringCount, hasClockworkDrive: hasClockworkDrive ? 1 : 0
  });

  const matStone = makeMat('mat_arm_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.03,
    weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_arm_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03,
    microKind: 'wood'
  });
  const matIron = makeMat('mat_arm_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.42,
    metalness: 0.50,
    hdrMetalness: 0.84,
    microKind: 'panel_lines'
  });
  const matBrass = makeMat('mat_arm_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matBrassSpinY = makeMat('mat_arm_brass_spin_y', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92,
    aoAxis: 'radial_y'
  });
  const matCopperSpinX = makeMat('mat_arm_copper_spin_x', 'metal_hardware', {
    color: pal.copper,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    aoAxis: 'radial_x'
  });
  const matGearSpinZ = makeMat('mat_arm_gear_spin_z', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92,
    aoAxis: 'radial_z'
  });
  const matEnamel = makeMat('mat_arm_enamel', 'primary_surface', {
    color: pal.enamel,
    roughness: 0.16,
    metalness: 0.14,
    hdrClearcoat: 0.75,
    hdrClearcoatRoughness: 0.12
  });
  const matGlow = makeMat('mat_arm_core_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_arm_stone) matByName.mat_arm_stone.color.set(p.stone);
    if (matByName.mat_arm_wood) matByName.mat_arm_wood.color.set(p.wood);
    if (matByName.mat_arm_iron) matByName.mat_arm_iron.color.set(p.iron);
    if (matByName.mat_arm_brass) matByName.mat_arm_brass.color.set(p.brass);
    if (matByName.mat_arm_brass_spin_y) matByName.mat_arm_brass_spin_y.color.set(p.brass);
    if (matByName.mat_arm_copper_spin_x) matByName.mat_arm_copper_spin_x.color.set(p.copper);
    if (matByName.mat_arm_gear_spin_z) matByName.mat_arm_gear_spin_z.color.set(p.brass);
    if (matByName.mat_arm_enamel) matByName.mat_arm_enamel.color.set(p.enamel);
    if (matByName.mat_arm_core_glow) {
      matByName.mat_arm_core_glow.color.set(gHex);
      setDayEmissive(matByName.mat_arm_core_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_arm_core_glow, gHex, 1.45);
    }
  });

  // --- 1. Stepped Pedestal Plinth & Scroll Feet ---
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBase, 0],
    [L.rBase * 1.02, L.plinthH * 0.32],
    [L.rBase * 0.90, L.plinthH * 0.44],
    [L.rBase * 0.86, L.plinthH * 0.78],
    [L.rBase * 0.72, L.plinthH],
    [0, L.plinthH]
  ], 8));
  const plinthMesh = markNamedPart(makeMesh('arm_stone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.footH, 0);
  plinthMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.footH + 0.016 * S, 0.11 * S, 0.014 * S, 2, 2.4));
  const boltGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.014 * S], [0.010 * S, 0.022 * S], [0, 0.022 * S]], 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const fx = Math.cos(ang) * (L.rBase * 0.84);
    const fz = Math.sin(ang) * (L.rBase * 0.84);
    const foot = makeMesh(`arm_brass_foot_${i + 1}`, footGeo, matBrass);
    foot.position.set(fx, (L.footH + 0.016 * S) * 0.5, fz);
    foot.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(foot);

    const bolt = makeMesh(`arm_plinth_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(Math.cos(ang) * (L.rBase * 0.76), L.footH + L.plinthH * 0.78, Math.sin(ang) * (L.rBase * 0.76));
    animGroup.add(bolt);
  }
  footGeo.dispose();
  boltGeo.dispose();

  // Front engraved brass nameplate on plinth
  const plaqueHostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.072 * S, 0.028 * S, 0.008 * S, 1, 2.8));
  const plaqueHost = markNamedPart(makeMesh('arm_front_plaque', plaqueHostGeo, matBrass));
  plaqueHost.position.set(0, L.footH + L.plinthH * 0.48, L.rBase * 0.88);
  animGroup.add(plaqueHost);
  plaqueHostGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_arm_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2218';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5BA64';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5D488';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARMILLARY', w * 0.5, h * 0.44, w - 34);
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('MDCCXLII', w * 0.5, h * 0.74, w - 40);
  }, { width: 256, height: 112, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('arm_plaque_text', plaqueHost, matPlaqueDecal, [0.15 * S, 0.056 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Side steam/conduit manifold ports on plinth (for port_a & port_b sockets)
  const portFlangeGeo = makeLatheProfile([
    [0, 0], [0.048 * S, 0], [0.048 * S, 0.018 * S],
    [0.034 * S, 0.018 * S], [0.034 * S, 0.062 * S], [0, 0.062 * S]
  ], 10);
  for (const sgn of [-1, 1]) {
    const portMesh = makeMesh(`arm_manifold_port_${sgn > 0 ? 'l' : 'r'}`, portFlangeGeo, matIron);
    portMesh.rotation.z = -sgn * Math.PI * 0.5;
    portMesh.position.set(sgn * (L.rBase * 0.80), L.footH + L.plinthH * 0.48, 0);
    animGroup.add(portMesh);
  }
  portFlangeGeo.dispose();

  // --- 2. Turned Pedestal Column & Compass Rose Hub ---
  const colGeo = makeLatheProfile([
    [0, -0.015 * S],
    [0.145 * S, -0.015 * S],
    [0.145 * S, 0.035 * S],
    [0.095 * S, 0.085 * S],
    [0.118 * S, 0.165 * S],
    [0.072 * S, 0.255 * S],
    [0.125 * S, 0.315 * S],
    [0.135 * S, L.colH],
    [0, L.colH]
  ], lodSeg(18, 12));
  const colMesh = markNamedPart(makeMesh('arm_pedestal_column', colGeo, matWood));
  colMesh.position.set(0, L.footH + L.plinthH, 0);
  animGroup.add(colMesh);
  colGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0.072 * S, 0], [0.155 * S, 0], [0.160 * S, 0.022 * S],
    [0.145 * S, 0.040 * S], [0.072 * S, 0.040 * S]
  ], lodSeg(16, 12));
  const lowerCollar = makeMesh('arm_lower_collar', collarGeo, matBrass);
  lowerCollar.position.set(0, L.footH + L.plinthH - 0.004 * S, 0);
  const upperCollar = makeMesh('arm_upper_collar', collarGeo, matBrass);
  upperCollar.position.set(0, L.crownY - 0.032 * S, 0);
  animGroup.add(lowerCollar, upperCollar);
  collarGeo.dispose();

  // Compass dial plate at crown top (circular cap + circular decal)
  const compassPlateGeo = makeLatheProfile([
    [0, 0], [0.125 * S, 0], [0.125 * S, 0.022 * S], [0.115 * S, 0.028 * S], [0, 0.028 * S]
  ], lodSeg(16, 12));
  const compassPlate = markNamedPart(makeMesh('arm_compass_plate', compassPlateGeo, matIron));
  compassPlate.position.set(0, L.crownY - 0.004 * S, 0);
  animGroup.add(compassPlate);
  compassPlateGeo.dispose();

  const matCompassDecal = makeCanvasDecal('mat_arm_compass_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#1C222D';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#F2D07B';
    ctx2d.lineWidth = 4;
    for (let t = 0; t < 16; t++) {
      const a = (t * Math.PI) / 8;
      const r0 = t % 4 === 0 ? rad * 0.62 : rad * 0.80;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - rad * 0.64);
    ctx2d.lineTo(cx + 14, cy);
    ctx2d.lineTo(cx, cy + rad * 0.64);
    ctx2d.lineTo(cx - 14, cy);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('N', cx, cy - rad * 0.82, 42);
    ctx2d.fillText('S', cx, cy + rad * 0.82, 42);
    ctx2d.fillText('E', cx + rad * 0.82, cy, 42);
    ctx2d.fillText('W', cx - rad * 0.82, cy, 42);
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.24,
    metalness: 0.20,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.05,
    nightUseAccent: true
  });
  mountSurfaceDecal('arm_compass_rose_decal', compassPlate, matCompassDecal, [0.20 * S, 0.20 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- 3. Horizon Table Ring, 4 Scroll Support Arms & Fixed Prime Meridian Cradle ---
  const horizonGeo = makeLatheProfile([
    [L.rHorizon - 0.034 * S, -0.015 * S],
    [L.rHorizon + 0.022 * S, -0.015 * S],
    [L.rHorizon + 0.026 * S, 0],
    [L.rHorizon + 0.022 * S, 0.015 * S],
    [L.rHorizon - 0.034 * S, 0.015 * S],
    [L.rHorizon - 0.038 * S, 0],
    [L.rHorizon - 0.034 * S, -0.015 * S]
  ], lodSeg(32, 20));
  const horizonRing = markNamedPart(makeMesh('arm_horizon_ring', horizonGeo, matBrass));
  horizonRing.position.set(0, L.sphereY, 0);
  animGroup.add(horizonRing);
  horizonGeo.dispose();

  // 4 Curved brass scroll arms connecting pedestal crown to horizon ring
  const armCurvePts = [
    [0.095 * S, L.crownY - 0.010 * S, 0],
    [L.rHorizon * 0.56, L.crownY + (L.sphereY - L.crownY) * 0.22, 0],
    [L.rHorizon * 0.94, L.crownY + (L.sphereY - L.crownY) * 0.62, 0],
    [L.rHorizon - 0.004 * S, L.sphereY - 0.004 * S, 0]
  ];
  const scrollArmGeo = makeTaperedTube(armCurvePts, [0.020 * S, 0.017 * S, 0.015 * S, 0.016 * S], {
    tubularSeg: lodSeg(14, 10),
    radialSeg: 8,
    profile: 'strap',
    aspect: 0.65,
    normalHint: [0, 0, 1]
  });
  const cardinalPinGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2;
    const arm = makeMesh(`arm_horizon_scroll_${i + 1}`, scrollArmGeo, matBrass);
    arm.rotation.y = ang;
    animGroup.add(arm);

    const pin = makeMesh(`arm_cardinal_finial_${i + 1}`, cardinalPinGeo, i === 0 ? matGlow : matIron, i !== 0);
    pin.position.set(Math.cos(ang) * (L.rHorizon + 0.022 * S), L.sphereY + 0.018 * S, Math.sin(ang) * (L.rHorizon + 0.022 * S));
    animGroup.add(pin);
  }
  scrollArmGeo.dispose();
  cardinalPinGeo.dispose();

  // Fixed Prime Meridian outer cradle (vertical in XY plane, anchored into pedestal crown & horizon ring)
  const meridianGeo = new THREE.TorusGeometry(L.rMeridian, 0.016 * S, 8, lodSeg(32, 20));
  const meridianRing = markNamedPart(makeMesh('arm_fixed_meridian', meridianGeo, matIron));
  meridianRing.position.set(0, L.sphereY, 0);
  animGroup.add(meridianRing);
  meridianGeo.dispose();

  // Pedestal-to-meridian clamp bracket
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.088 * S, 0.068 * S, 0.012 * S, 1, 2.6));
  const meridianClamp = makeMesh('arm_meridian_clamp', clampGeo, matBrass);
  meridianClamp.position.set(0, L.crownY + 0.032 * S, 0);
  animGroup.add(meridianClamp);
  clampGeo.dispose();

  // Top & bottom polar bearing caps on fixed meridian
  const bearingGeo = makeLatheProfile([
    [0, -0.022 * S], [0.026 * S, -0.022 * S], [0.032 * S, 0], [0.026 * S, 0.022 * S], [0, 0.022 * S]
  ], 10);
  for (const sy of [-1, 1]) {
    const bearing = makeMesh(`arm_polar_bearing_${sy > 0 ? 'top' : 'bot'}`, bearingGeo, matBrass);
    bearing.position.set(0, L.sphereY + sy * L.rMeridian, 0);
    animGroup.add(bearing);
  }
  bearingGeo.dispose();

  // Top finial spire above north polar bearing
  const spireGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.014 * S, 0.045 * S], [0.020 * S, 0.065 * S], [0.004 * S, 0.125 * S], [0, 0.132 * S]
  ], 10);
  const topSpire = markNamedPart(makeMesh('arm_north_finial', spireGeo, matBrass));
  topSpire.position.set(0, L.sphereY + L.rMeridian + 0.014 * S, 0);
  animGroup.add(topSpire);
  spireGeo.dispose();

  // --- 4. Concentric Rotating Celestial Rings (Zeroed Rest Pose) ---
  const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.sphereY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  // Polar axle shaft bridging outer ring to fixed meridian bearings
  const axleMesh = makeStrutBetween('arm_polar_axle', [0, -L.rMeridian, 0], [0, L.rMeridian, 0], 0.009 * S, matIron, {
    embed: 0.012 * S,
    radialSeg: 8,
    parent: ringOuterPivot
  });
  markNamedPart(axleMesh);

  // Outer Equatorial Ring (horizontal) + Colure Ring (vertical)
  const eqRingGeo = new THREE.TorusGeometry(L.rOuter, 0.014 * S, 8, lodSeg(30, 18));
  eqRingGeo.rotateX(Math.PI * 0.5);
  ringOuterPivot.add(markNamedPart(makeMesh('arm_equatorial_ring', eqRingGeo, matBrassSpinY)));
  eqRingGeo.dispose();

  const colureRingGeo = new THREE.TorusGeometry(L.rOuter - 0.004 * S, 0.012 * S, 8, lodSeg(28, 18));
  ringOuterPivot.add(makeMesh('arm_colure_ring', colureRingGeo, matBrassSpinY));
  colureRingGeo.dispose();

  // Tilted Zodiac Ecliptic Band (inside offset group so ring_outer_pivot stays zeroed)
  const eclipticOffset = makeOffsetGroup(ringOuterPivot, 'ecliptic_tilt_offset', { rot: [0, 0, L.eclipticTiltRad] });
  const eclipticBandGeo = makeLatheProfile([
    [L.rEcliptic - 0.010 * S, -0.036 * S],
    [L.rEcliptic + 0.010 * S, -0.036 * S],
    [L.rEcliptic + 0.014 * S, -0.028 * S],
    [L.rEcliptic + 0.014 * S, 0.028 * S],
    [L.rEcliptic + 0.010 * S, 0.036 * S],
    [L.rEcliptic - 0.010 * S, 0.036 * S],
    [L.rEcliptic - 0.010 * S, -0.036 * S]
  ], lodSeg(32, 20));
  eclipticOffset.add(markNamedPart(makeMesh('arm_zodiac_ecliptic_band', eclipticBandGeo, matBrassSpinY)));
  eclipticBandGeo.dispose();

  // 12 Zodiac degree studs around the ecliptic band
  const studGeo = new THREE.SphereGeometry(0.010 * S, 6, 6);
  for (let z = 0; z < 12; z++) {
    const a = (z * Math.PI * 2) / 12;
    const stud = makeMesh(`arm_zodiac_stud_${z + 1}`, studGeo, z % 3 === 0 ? matEnamel : matBrassSpinY);
    stud.position.set(Math.cos(a) * (L.rEcliptic + 0.014 * S), 0, Math.sin(a) * (L.rEcliptic + 0.014 * S));
    eclipticOffset.add(stud);
  }
  studGeo.dispose();

  // Optional Tropic of Cancer & Capricorn parallel rings (ringCount >= 4)
  if (ringCount >= 4) {
    const tropicY = L.rOuter * 0.42;
    const rTropic = Math.sqrt(Math.max(0.01, L.rOuter * L.rOuter - tropicY * tropicY));
    const tropicGeo = new THREE.TorusGeometry(rTropic, 0.009 * S, 6, lodSeg(26, 16));
    tropicGeo.rotateX(Math.PI * 0.5);
    for (const sy of [-1, 1]) {
      const tr = makeMesh(`arm_tropic_ring_${sy > 0 ? 'north' : 'south'}`, tropicGeo, matBrassSpinY);
      tr.position.set(0, sy * tropicY, 0);
      ringOuterPivot.add(tr);
    }
    tropicGeo.dispose();
  }

  // Inner Counter-Rotating Meridian & Lunar Orbit Ring
  const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', ringOuterPivot, [0, 0, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 11, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
  }));

  const innerRingGeo = new THREE.TorusGeometry(L.rInner, 0.012 * S, 8, lodSeg(26, 16));
  innerRingGeo.rotateY(Math.PI * 0.5);
  ringInnerPivot.add(markNamedPart(makeMesh('arm_inner_meridian_ring', innerRingGeo, matCopperSpinX)));
  innerRingGeo.dispose();

  // Trunnion pins coupling inner ring to outer equatorial ring
  for (const sz of [-1, 1]) {
    makeStrutBetween(`arm_inner_trunnion_${sz > 0 ? 'f' : 'b'}`, [0, 0, sz * L.rInner], [0, 0, sz * L.rOuter], 0.008 * S, matIron, {
      embed: 0.008 * S,
      radialSeg: 6,
      parent: ringOuterPivot
    });
  }

  // Optional 5th Ring: Orbiting Lunar Ring + Silver Moon Bead (ringCount >= 5)
  if (ringCount >= 5) {
    const rLunar = L.rInner * 0.78;
    const lunarGeo = new THREE.TorusGeometry(rLunar, 0.008 * S, 6, lodSeg(24, 16));
    lunarGeo.rotateX(Math.PI * 0.5);
    ringInnerPivot.add(markNamedPart(makeMesh('arm_lunar_orbit_ring', lunarGeo, matCopperSpinX)));
    lunarGeo.dispose();

    const moonOrb = makeMesh('arm_lunar_orb', new THREE.SphereGeometry(0.028 * S, 10, 8), matEnamel);
    moonOrb.position.set(rLunar, 0, 0);
    ringInnerPivot.add(moonOrb);
  }

  // --- 5. Central Celestial Solar Core (`core_pivot`) ---
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', ringInnerPivot, [0, 0, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const sunCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 1)));
  corePivot.add(markNamedPart(makeMesh('arm_solar_core', sunCoreGeo, matGlow, false)));
  sunCoreGeo.dispose();

  const coreBezelGeo = new THREE.TorusGeometry(L.rCore * 1.18, 0.011 * S, 8, 18);
  coreBezelGeo.rotateX(Math.PI * 0.5);
  corePivot.add(makeMesh('arm_core_bezel', coreBezelGeo, matBrassSpinY));
  coreBezelGeo.dispose();

  // --- 6. Optional Clockwork Drive Gear Train & Asymmetric Side Winding Crank ---
  if (hasClockworkDrive) {
    const gearHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.13 * S, 0.08 * S, 0.014 * S, 1, 2.6));
    const gearHousing = markNamedPart(makeMesh('arm_clockwork_housing', gearHousingGeo, matIron));
    gearHousing.position.set(0, L.gearY, L.gearZ * 0.62);
    animGroup.add(gearHousing);
    gearHousingGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.gearY, L.gearZ], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-360, 360] },
      idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const mainCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.48),
      0.026 * S,
      0.005 * S,
      { axis: 'z', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('arm_clockwork_main_gear', mainCogGeo, matGearSpinZ)));
    mainCogGeo.dispose();

    const gearHubGeo = makeLatheProfile([[0, -0.026 * S], [0.028 * S, -0.026 * S], [0.028 * S, 0.026 * S], [0, 0.026 * S]], 10);
    gearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('arm_clockwork_hub', gearHubGeo, matIron));
    gearHubGeo.dispose();

    // Asymmetric side winding crank handle on pedestal (+X side, well below ring sweep)
    makeStrutBetween('arm_crank_axle', [0.06 * S, L.gearY, 0], [0.165 * S, L.gearY, 0], 0.012 * S, matIron, {
      embed: 0.010 * S,
      radialSeg: 8,
      parent: animGroup
    });
    makeStrutBetween('arm_crank_arm', [0.16 * S, L.gearY, 0], [0.16 * S, L.gearY - 0.075 * S, 0.032 * S], 0.010 * S, matBrass, {
      embed: 0.008 * S,
      radialSeg: 8,
      parent: animGroup
    });
    const knobGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.018 * S, 0.024 * S], [0.014 * S, 0.048 * S], [0, 0.048 * S]], 8);
    const crankKnob = makeMesh('arm_crank_handle', knobGeo, matWood);
    crankKnob.rotation.z = -Math.PI * 0.5;
    crankKnob.position.set(0.158 * S, L.gearY - 0.075 * S, 0.032 * S);
    animGroup.add(crankKnob);
    knobGeo.dispose();
  }

  // --- 7. Sockets & Analytical Colliders ---
  addSocket('port_a', animGroup, [-(L.rBase * 0.80 + 0.062 * S), L.footH + L.plinthH * 0.48, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.rBase * 0.80 + 0.062 * S, L.footH + L.plinthH * 0.48, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([plinthMesh, colMesh], {
    name: 'col_armillary_pedestal',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider([horizonRing, meridianRing], {
    name: 'col_armillary_sphere',
    type: 'sphere',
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