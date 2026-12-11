// Asset: neon_flamingo_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Standing Art-Deco Neon Flamingo Marquee Lamp with smoked-acrylic halo, brass stanchions, and tropical synthwave accents.

export const meta = {
  id: 'neon_flamingo_lamp',
  name: 'Neon Flamingo Lamp',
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
  sceneTags: ['neon', 'flamingo', 'lamp', 'retro', 'miami', 'synthwave', 'lighting', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown apex above the neon flamingo arch for floating VFX signifiers',
    front_entry: 'Front plinth control panel focus point for interaction prompts',
    vfx_halo: 'Flamingo chest neon core anchor for ambient bloom or sparkle VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'miami_vice',
      options: ['miami_vice', 'sunset_gold', 'cyber_orchid']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lampHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.40,
      min: 1.80,
      max: 3.00,
      step: 0.10
    },
    hasBackingHalo: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTropicalBase: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Miami Vice Hero Lamp',
      values: { colorway: 'miami_vice', accentColor: '', lampHeight: 2.40, hasBackingHalo: true, hasTropicalBase: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimalist Studio Neon',
      values: { colorway: 'cyber_orchid', accentColor: '', lampHeight: 1.80, hasBackingHalo: false, hasTropicalBase: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Sunset Marquee',
      values: { colorway: 'sunset_gold', accentColor: '', lampHeight: 3.00, hasBackingHalo: true, hasTropicalBase: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Club Glow',
      values: { colorway: 'miami_vice', accentColor: '#00E5FF', lampHeight: 2.50, hasBackingHalo: true, hasTropicalBase: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open-Frame Tropical Flamingo',
      values: { colorway: 'sunset_gold', accentColor: '#FF3B6B', lampHeight: 2.20, hasBackingHalo: false, hasTropicalBase: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'neon_palm_sign',
    'retro_jukebox_console',
    'art_deco_bar_stool',
    'synthwave_floor_uplight'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['miami_vice', 'sunset_gold', 'cyber_orchid'], 'miami_vice');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lampHeight = clamp(options.lampHeight, 1.80, 3.00, 2.40);
  const hasBackingHalo = options.hasBackingHalo !== undefined ? Boolean(options.hasBackingHalo) : true;
  const hasTropicalBase = options.hasTropicalBase !== undefined ? Boolean(options.hasTropicalBase) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, lampHeight, hasBackingHalo, hasTropicalBase, nightMode, scale: scaleVal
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
    miami_vice:   { base: '#2B2F3D', metal: '#D4A24C', neonMain: '#FF3B8D', neonAccent: '#00E5FF', beak: '#FFB347', palm: '#2E8B78', acrylic: '#1E2A44' },
    sunset_gold:  { base: '#332830', metal: '#E0B25A', neonMain: '#FF5E7E', neonAccent: '#FF9E2C', beak: '#FFF0A8', palm: '#3C7A58', acrylic: '#331E2E' },
    cyber_orchid: { base: '#232636', metal: '#B8C4D0', neonMain: '#E040FB', neonAccent: '#00E5FF', beak: '#FF70A6', palm: '#3B6EA5', acrylic: '#1C223B' }
  };
  const pal = PALETTES[colorway] || PALETTES.miami_vice;
  const accentHex = resolveHex(accentColor, pal.neonAccent);

  const S = scaleVal;
  const H = lampHeight * S;
  const hScale = H / 2.40;
  const footH = 0.032 * S;
  const plinthH = 0.24 * S;
  const plinthTopY = footH + plinthH;
  const rPlinth = 0.36 * S;
  const rTube = 0.023 * S;
  const rAccentTube = 0.017 * S;
  const rSpine = 0.018 * S;
  const rArch = 0.016 * S;
  const rBoot = 0.030 * S;
  const rEye = 0.022 * S;
  const spineZ = -0.058 * S;
  const haloZ = -0.095 * S;
  const figBaseY = plinthTopY;
  const figH = H - plinthTopY;
  const bodyCenterY = figBaseY + figH * 0.44;
  const bodyW = 0.34 * hScale;
  const bodyH = 0.22 * hScale;
  const neckTopY = figBaseY + figH * 0.89;
  const archHalfW = 0.48 * hScale;
  const archTopY = figBaseY + figH * 0.98;
  const L = strictLayout({
    S, H, hScale, footH, plinthH, plinthTopY, rPlinth, rTube, rAccentTube,
    rSpine, rArch, rBoot, rEye, spineZ, haloZ, figBaseY, figH,
    bodyCenterY, bodyW, bodyH, neckTopY, archHalfW, archTopY,
    hasBackingHalo, hasTropicalBase
  });

  const matBase = makeMat('mat_lamp_base', 'primary_surface', {
    color: pal.base,
    roughness: 0.78,
    metalness: 0.08,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_lamp_rubber', 'secondary_trim', {
    color: '#22252C',
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matBrass = makeMat('mat_lamp_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matDarkIron = makeMat('mat_lamp_spine', 'metal_hardware', {
    color: '#343A45',
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matPalm = makeMat('mat_lamp_palm', 'cloth_accent', {
    color: pal.palm,
    roughness: 0.46,
    metalness: 0.14
  });
  const matAcrylic = makeMat('mat_lamp_acrylic', 'glass_clear', {
    color: pal.acrylic,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.28,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matNeonPink = makeMat('mat_neon_pink', 'emissive_core', {
    color: pal.neonMain,
    roughness: 0.14,
    metalness: 0.08,
    emissive: pal.neonMain,
    emissiveIntensity: nightMode ? 1.65 : 0.35,
    dayEmissive: pal.neonMain,
    dayEmissiveIntensity: 0.35,
    nightEmissive: pal.neonMain,
    nightEmissiveIntensity: 1.65
  });
  const matNeonAccent = makeMat('mat_neon_accent', 'emissive_core', {
    color: accentHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: accentHex,
    emissiveIntensity: nightMode ? 1.50 : 0.30,
    dayEmissive: accentHex,
    dayEmissiveIntensity: 0.30,
    nightEmissive: accentHex,
    nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });
  const matNeonBeak = makeMat('mat_neon_beak', 'emissive_core', {
    color: pal.beak,
    roughness: 0.16,
    metalness: 0.08,
    emissive: pal.beak,
    emissiveIntensity: nightMode ? 1.35 : 0.24,
    dayEmissive: pal.beak,
    dayEmissiveIntensity: 0.24,
    nightEmissive: pal.beak,
    nightEmissiveIntensity: 1.35
  });
  const matEyeGloss = makeMat('mat_flamingo_eye', 'secondary_trim', {
    color: '#14171F',
    roughness: 0.10,
    metalness: 0.20
  });

  registerMaterialEffect(matNeonPink, { pulseHz: 0.55, pulseAmpRange: [0.92, 1.08] });
  registerMaterialEffect(matNeonAccent, { pulseHz: 0.42, pulseAmpRange: [0.90, 1.10] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.miami_vice;
    const aHex = rHex(applied.accentColor, p.neonAccent);
    if (matByName.mat_lamp_base) matByName.mat_lamp_base.color.set(p.base);
    if (matByName.mat_lamp_metal) matByName.mat_lamp_metal.color.set(p.metal);
    if (matByName.mat_lamp_palm) matByName.mat_lamp_palm.color.set(p.palm);
    if (matByName.mat_lamp_acrylic) matByName.mat_lamp_acrylic.color.set(p.acrylic);
    if (matByName.mat_neon_pink) {
      matByName.mat_neon_pink.color.set(p.neonMain);
      setDayEmissive(matByName.mat_neon_pink, p.neonMain, 0.35);
      setNightEmissive(matByName.mat_neon_pink, p.neonMain, 1.65);
    }
    if (matByName.mat_neon_accent) {
      matByName.mat_neon_accent.color.set(aHex);
      setDayEmissive(matByName.mat_neon_accent, aHex, 0.30);
      setNightEmissive(matByName.mat_neon_accent, aHex, 1.50);
    }
    if (matByName.mat_neon_beak) {
      matByName.mat_neon_beak.color.set(p.beak);
      setDayEmissive(matByName.mat_neon_beak, p.beak, 0.24);
      setNightEmissive(matByName.mat_neon_beak, p.beak, 1.35);
    }
  });

  // 1. Stepped Art-Deco Transformer Plinth & Feet
  const plinthProfile = [
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.plinthH * 0.28],
    [L.rPlinth * 0.90, L.plinthH * 0.34],
    [L.rPlinth * 0.88, L.plinthH * 0.72],
    [L.rPlinth * 0.74, L.plinthH * 0.82],
    [L.rPlinth * 0.72, L.plinthH],
    [0, L.plinthH]
  ];
  const plinthGeo = makeLatheProfile(plinthProfile, lodSeg(28, 18));
  const plinthMesh = markNamedPart(makeMesh('lamp_plinth_base', plinthGeo, matBase));
  plinthMesh.position.set(0, L.footH, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const decoRimGeo = new THREE.TorusGeometry(L.rPlinth * 0.915, 0.012 * S, 8, lodSeg(28, 18));
  const decoRim = markNamedPart(makeMesh('plinth_deco_rim', decoRimGeo, matBrass));
  decoRim.rotation.x = Math.PI * 0.5;
  decoRim.position.set(0, L.footH + L.plinthH * 0.33, 0);
  animGroup.add(decoRim);
  decoRimGeo.dispose();

  const topCollarGeo = new THREE.TorusGeometry(L.rPlinth * 0.73, 0.010 * S, 8, lodSeg(24, 16));
  const topCollar = makeMesh('plinth_top_rim', topCollarGeo, matBrass);
  topCollar.rotation.x = Math.PI * 0.5;
  topCollar.position.set(0, L.plinthTopY - 0.008 * S, 0);
  animGroup.add(topCollar);
  topCollarGeo.dispose();

  const footGeo = makeRoundedBox(0.085 * S, L.footH + 0.012 * S, 0.085 * S, 0.012 * S, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
    const fx = Math.cos(ang) * L.rPlinth * 0.76;
    const fz = Math.sin(ang) * L.rPlinth * 0.76;
    const foot = makeMesh(`plinth_foot_${i + 1}`, footGeo, matRubber);
    foot.position.set(fx, (L.footH + 0.012 * S) * 0.5, fz);
    foot.rotation.y = -ang;
    animGroup.add(foot);
  }
  footGeo.dispose();

  // Front Transformer Control Box + Dimmer Dial + Toggle Switch + Nameplate Decal
  const ctrlW = 0.24 * S;
  const ctrlH = 0.13 * S;
  const ctrlD = 0.085 * S;
  const ctrlGeo = makeRecessedPanel(ctrlW, ctrlH, ctrlD, 0.016 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' });
  const ctrlBox = markNamedPart(makeMesh('transformer_control_box', ctrlGeo, matDarkIron));
  ctrlBox.position.set(0, L.footH + L.plinthH * 0.48, L.rPlinth * 0.84);
  animGroup.add(ctrlBox);
  ctrlGeo.dispose();

  const dialGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.020 * S, 0.024 * S], [0.015 * S, 0.028 * S], [0, 0.028 * S]], 14);
  const dialMesh = markNamedPart(makeMesh('dimmer_dial', dialGeo, matBrass));
  dialMesh.rotation.x = Math.PI * 0.5;
  dialMesh.position.set(-0.062 * S, L.footH + L.plinthH * 0.48, L.rPlinth * 0.84 + ctrlD * 0.38);
  animGroup.add(dialMesh);
  dialGeo.dispose();

  const switchBaseGeo = makeRoundedBox(0.032 * S, 0.044 * S, 0.018 * S, 0.005 * S, 1, 2.5);
  const switchBase = makeMesh('power_switch_base', switchBaseGeo, matBrass);
  switchBase.position.set(0.062 * S, L.footH + L.plinthH * 0.48, L.rPlinth * 0.84 + ctrlD * 0.36);
  animGroup.add(switchBase);
  switchBaseGeo.dispose();

  const switchLeverGeo = makeRoundedBox(0.012 * S, 0.032 * S, 0.026 * S, 0.004 * S, 1, 2.4);
  const switchLever = markNamedPart(makeMesh('power_switch_lever', switchLeverGeo, matNeonPink, false));
  switchLever.position.set(0.062 * S, L.footH + L.plinthH * 0.50, L.rPlinth * 0.84 + ctrlD * 0.54);
  switchLever.rotation.x = nightMode ? -0.35 : 0.35;
  animGroup.add(switchLever);
  switchLeverGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.010 * S, 10, 8);
  const statusLed = makeMesh('power_status_led', ledGeo, matNeonAccent, false);
  statusLed.position.set(0, L.footH + L.plinthH * 0.62, L.rPlinth * 0.84 + ctrlD * 0.42);
  animGroup.add(statusLed);
  ledGeo.dispose();

  const matNameplate = makeCanvasDecal('mat_lamp_nameplate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E222D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7E3B5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FLAMINGO CLUB', w * 0.5, h * 0.42, w - 34);
    ctx2d.fillStyle = '#FF5E9C';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('NEON 120V · MIAMI', w * 0.5, h * 0.74, w - 36);
  }, { width: 256, height: 112, roughness: 0.30, metalness: 0.25, transparent: false });
  mountSurfaceDecal('lamp_front_nameplate', ctrlBox, matNameplate, [0.165 * S, 0.062 * S], {
    face: '+z',
    offsetUV: [0, -0.022 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Back-3/4 Craftsmanship: Rear Louver Vent Plate + Strain-Relief Grommet + Braided Power Cord
  const rearVentGeo = makeRecessedPanel(0.20 * S, 0.11 * S, 0.045 * S, 0.014 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' });
  const rearVent = markNamedPart(makeMesh('plinth_rear_vent', rearVentGeo, matBrass));
  rearVent.position.set(0, L.footH + L.plinthH * 0.48, -L.rPlinth * 0.85);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const grommetGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.018 * S, 0.032 * S], [0.012 * S, 0.042 * S], [0, 0.042 * S]], 12);
  const grommet = makeMesh('rear_cord_grommet', grommetGeo, matRubber);
  grommet.rotation.x = -Math.PI * 0.5;
  grommet.position.set(0.08 * S, L.footH + L.plinthH * 0.24, -L.rPlinth * 0.88);
  animGroup.add(grommet);
  grommetGeo.dispose();

  const cordPts = [
    [0.08 * S, L.footH + L.plinthH * 0.24, -L.rPlinth * 0.90],
    [0.10 * S, L.footH + 0.045 * S, -L.rPlinth * 1.05],
    [0.14 * S, 0.016 * S, -L.rPlinth * 1.12],
    [0.04 * S, 0.014 * S, -L.rPlinth * 1.18],
    [-0.08 * S, 0.014 * S, -L.rPlinth * 1.08]
  ];
  const cordGeo = makeTaperedTube(cordPts, 0.010 * S, lodSeg(16, 10), 8, { capEnds: true });
  const powerCord = markNamedPart(makeMesh('rear_power_cord', cordGeo, matRubber));
  animGroup.add(powerCord);
  cordGeo.dispose();

  // 2. Structural Rear Support Spine & Tube Clamps (Zero-Floating Backbone)
  const spineTopY = L.bodyCenterY + L.bodyH * 1.55;
  const spinePost = markNamedPart(makeStrutBetween(
    'flamingo_rear_spine',
    [-0.04 * L.hScale, L.plinthTopY - 0.025 * S, L.spineZ],
    [-0.04 * L.hScale, spineTopY, L.spineZ],
    [L.rSpine, L.rSpine * 0.82],
    matDarkIron,
    { embed: 0.012 * S, radialSeg: 10, parent: animGroup }
  ));

  const spineSocketGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.036 * S, 0.028 * S], [0.026 * S, 0.045 * S], [0, 0.045 * S]], 14);
  const spineSocket = makeMesh('spine_base_collar', spineSocketGeo, matBrass);
  spineSocket.position.set(-0.04 * L.hScale, L.plinthTopY - 0.008 * S, L.spineZ);
  animGroup.add(spineSocket);

  const legSocket = makeMesh('standing_leg_collar', spineSocketGeo, matBrass);
  legSocket.position.set(-0.06 * L.hScale, L.plinthTopY - 0.008 * S, 0);
  animGroup.add(legSocket);
  spineSocketGeo.dispose();

  // 3. Optional Smoked-Acrylic Art-Deco Halo Shield & Twin Brass Arch Frame (Structure Knob 1)
  if (L.hasBackingHalo) {
    const archPts2D = [];
    const archSegs = lodSeg(18, 12);
    const springY = L.figBaseY + L.figH * 0.56;
    archPts2D.push([-L.archHalfW, L.plinthTopY + 0.02 * S]);
    archPts2D.push([-L.archHalfW, springY]);
    for (let i = 1; i < archSegs; i++) {
      const ang = Math.PI - (i / archSegs) * Math.PI;
      const ax = Math.cos(ang) * L.archHalfW;
      const ay = springY + Math.sin(ang) * (L.archTopY - springY);
      archPts2D.push([ax, ay]);
    }
    archPts2D.push([L.archHalfW, springY]);
    archPts2D.push([L.archHalfW, L.plinthTopY + 0.02 * S]);

    const acrylicGeo = makeBeveledExtrude(archPts2D, 0.016 * S, 0.004 * S, {
      axis: 'z',
      cornerRadius: 0.012 * S,
      bevelSegments: 1
    });
    const acrylicHalo = markNamedPart(makeMesh('acrylic_halo_shield', acrylicGeo, matAcrylic, false));
    acrylicHalo.position.set(0, 0, L.haloZ);
    animGroup.add(acrylicHalo);
    acrylicGeo.dispose();

    const archRailPts = archPts2D.map(([px, py]) => [px, py, L.haloZ]);
    archRailPts.unshift([-L.archHalfW * 0.52, L.plinthTopY - 0.02 * S, L.haloZ * 0.65]);
    archRailPts.push([L.archHalfW * 0.52, L.plinthTopY - 0.02 * S, L.haloZ * 0.65]);
    const archFrameGeo = makeTaperedTube(archRailPts, L.rArch, lodSeg(34, 22), 10, { capEnds: true });
    const archFrame = markNamedPart(makeMesh('brass_arch_frame', archFrameGeo, matBrass));
    animGroup.add(archFrame);
    archFrameGeo.dispose();

    const standoffPts = [
      [-L.archHalfW * 0.72, L.figBaseY + L.figH * 0.25],
      [L.archHalfW * 0.72, L.figBaseY + L.figH * 0.25],
      [-L.archHalfW * 0.68, L.figBaseY + L.figH * 0.68],
      [L.archHalfW * 0.68, L.figBaseY + L.figH * 0.68]
    ];
    const capGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.012 * S, 10);
    for (let i = 0; i < standoffPts.length; i++) {
      const [sx, sy] = standoffPts[i];
      makeStrutBetween(
        `halo_standoff_${i + 1}`,
        [sx, sy, L.haloZ - 0.022 * S],
        [sx, sy, L.haloZ + 0.024 * S],
        0.009 * S,
        matBrass,
        { embed: 0.004 * S, radialSeg: 8, parent: animGroup }
      );
      const cap = makeMesh(`halo_standoff_cap_${i + 1}`, capGeo, matBrass);
      cap.rotation.x = Math.PI * 0.5;
      cap.position.set(sx, sy, L.haloZ + 0.026 * S);
      animGroup.add(cap);
    }
    capGeo.dispose();

    // Bridge spine to acrylic arch at top and mid
    makeStrutBetween(
      'spine_halo_bridge_top',
      [-0.04 * L.hScale, spineTopY - 0.04 * S, L.spineZ],
      [-0.04 * L.hScale, spineTopY - 0.04 * S, L.haloZ],
      0.011 * S,
      matBrass,
      { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      'spine_halo_bridge_mid',
      [-0.04 * L.hScale, L.bodyCenterY, L.spineZ],
      [-0.04 * L.hScale, L.bodyCenterY, L.haloZ],
      0.011 * S,
      matBrass,
      { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // 4. Hero Neon Flamingo Glass Sculpture (Core Pivot + S-Neck + Body + Wings + Asymmetric Legs)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bodyCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-15, 15] }
  }));

  // Flamingo Main Teardrop Body Loop (relative to corePivot at [0, bodyCenterY, 0])
  const bodyPts = [
    [-0.30 * L.hScale, -0.02 * L.hScale, 0],
    [-0.24 * L.hScale, -0.14 * L.hScale, 0],
    [-0.06 * L.hScale, -0.19 * L.hScale, 0],
    [0.14 * L.hScale, -0.16 * L.hScale, 0],
    [0.27 * L.hScale, -0.06 * L.hScale, 0],
    [0.28 * L.hScale, 0.08 * L.hScale, 0],
    [0.18 * L.hScale, 0.16 * L.hScale, 0],
    [0.02 * L.hScale, 0.15 * L.hScale, 0],
    [-0.16 * L.hScale, 0.12 * L.hScale, 0],
    [-0.27 * L.hScale, 0.06 * L.hScale, 0],
    [-0.30 * L.hScale, -0.02 * L.hScale, 0]
  ];
  const bodyTubeGeo = makeTaperedTube(bodyPts, L.rTube, lodSeg(34, 22), 10, { closed: true });
  const flamingoBody = markNamedPart(makeMesh('flamingo_neon_body', bodyTubeGeo, matNeonPink, false));
  corePivot.add(flamingoBody);
  bodyTubeGeo.dispose();

  // Iconic Graceful S-Curve Neck & Crown Head
  const neckPts = [
    [0.20 * L.hScale, 0.11 * L.hScale, 0],
    [0.24 * L.hScale, 0.28 * L.hScale, 0],
    [0.14 * L.hScale, 0.46 * L.hScale, 0],
    [0.00 * L.hScale, 0.62 * L.hScale, 0],
    [-0.06 * L.hScale, 0.78 * L.hScale, 0],
    [0.04 * L.hScale, 0.90 * L.hScale, 0],
    [0.17 * L.hScale, 0.88 * L.hScale, 0],
    [0.23 * L.hScale, 0.80 * L.hScale, 0]
  ];
  const neckRadii = [
    L.rTube * 1.05, L.rTube * 0.96, L.rTube * 0.90, L.rTube * 0.88,
    L.rTube * 0.92, L.rTube * 1.15, L.rTube * 1.10, L.rTube * 0.85
  ];
  const neckGeo = makeTaperedTube(neckPts, neckRadii, lodSeg(30, 20), 10, { capEnds: true });
  const flamingoNeck = markNamedPart(makeMesh('flamingo_neon_neck', neckGeo, matNeonPink, false));
  corePivot.add(flamingoNeck);
  neckGeo.dispose();

  // Hooked Flamingo Beak in Contrasting Warm Gold/Amber Neon
  const beakPts = [
    [0.21 * L.hScale, 0.82 * L.hScale, 0],
    [0.31 * L.hScale, 0.79 * L.hScale, 0],
    [0.36 * L.hScale, 0.71 * L.hScale, 0],
    [0.34 * L.hScale, 0.62 * L.hScale, 0]
  ];
  const beakRadii = [L.rTube * 0.92, L.rTube * 0.78, L.rTube * 0.56, L.rTube * 0.28];
  const beakGeo = makeTaperedTube(beakPts, beakRadii, 14, 8, { capEnds: true });
  const flamingoBeak = markNamedPart(makeMesh('flamingo_neon_beak', beakGeo, matNeonBeak, false));
  corePivot.add(flamingoBeak);
  beakGeo.dispose();

  // Glossy Eye Bead on Both Sides of Head (Front & Back-3/4 readable)
  const eyeGeo = new THREE.SphereGeometry(L.rEye, 10, 8);
  const eyeFront = makeMesh('flamingo_eye_front', eyeGeo, matEyeGloss);
  eyeFront.position.set(0.14 * L.hScale, 0.86 * L.hScale, L.rTube * 0.92);
  corePivot.add(eyeFront);
  const eyeBack = makeMesh('flamingo_eye_back', eyeGeo, matEyeGloss);
  eyeBack.position.set(0.14 * L.hScale, 0.86 * L.hScale, -L.rTube * 0.92);
  corePivot.add(eyeBack);
  eyeGeo.dispose();

  // Layered Secondary Wing Plume Arcs (Stepped cleanly in +Z for zero Z-fighting)
  const wingZ = 0.022 * S;
  const wingCurves = [
    [
      [-0.22 * L.hScale, 0.04 * L.hScale, wingZ],
      [-0.08 * L.hScale, 0.07 * L.hScale, wingZ],
      [0.09 * L.hScale, 0.04 * L.hScale, wingZ],
      [0.16 * L.hScale, -0.02 * L.hScale, wingZ]
    ],
    [
      [-0.25 * L.hScale, -0.02 * L.hScale, wingZ],
      [-0.09 * L.hScale, -0.01 * L.hScale, wingZ],
      [0.07 * L.hScale, -0.04 * L.hScale, wingZ],
      [0.13 * L.hScale, -0.08 * L.hScale, wingZ]
    ],
    [
      [-0.18 * L.hScale, -0.09 * L.hScale, wingZ],
      [-0.05 * L.hScale, -0.10 * L.hScale, wingZ],
      [0.08 * L.hScale, -0.11 * L.hScale, wingZ]
    ]
  ];
  for (let i = 0; i < wingCurves.length; i++) {
    const wGeo = makeTaperedTube(wingCurves[i], L.rAccentTube, 14, 8, { capEnds: true });
    const wMesh = makeMesh(`flamingo_wing_plume_${i + 1}`, wGeo, i === 1 ? matNeonAccent : matNeonPink, false);
    corePivot.add(wMesh);
    wGeo.dispose();
  }

  // Asymmetric Iconic Flamingo Legs (Straight Standing Leg + Tucked Bent Leg)
  const standingLegBotLocalY = L.plinthTopY - L.bodyCenterY - 0.018 * S;
  const standingLegPts = [
    [-0.06 * L.hScale, -0.17 * L.hScale, 0],
    [-0.06 * L.hScale, standingLegBotLocalY * 0.52, 0],
    [-0.06 * L.hScale, standingLegBotLocalY, 0]
  ];
  const standLegGeo = makeTaperedTube(standingLegPts, L.rAccentTube * 1.05, 12, 8, { capEnds: true });
  const standingLeg = markNamedPart(makeMesh('flamingo_standing_leg', standLegGeo, matNeonPink, false));
  corePivot.add(standingLeg);
  standLegGeo.dispose();

  const bentLegPts = [
    [0.05 * L.hScale, -0.16 * L.hScale, 0],
    [0.17 * L.hScale, -0.36 * L.hScale, 0],
    [0.04 * L.hScale, -0.49 * L.hScale, 0],
    [-0.05 * L.hScale, -0.46 * L.hScale, 0]
  ];
  const bentLegGeo = makeTaperedTube(bentLegPts, L.rAccentTube * 1.02, 16, 8, { capEnds: true });
  const bentLeg = markNamedPart(makeMesh('flamingo_tucked_leg', bentLegGeo, matNeonPink, false));
  corePivot.add(bentLeg);
  bentLegGeo.dispose();

  // Silicone Electrode Boots at Key Tube Junctions (Industrial Realism)
  const bootGeo = makeLatheProfile([[0, 0], [L.rBoot, 0], [L.rBoot * 0.85, 0.042 * S], [0, 0.042 * S]], 10);
  const bootPositions = [
    [0.20 * L.hScale, 0.11 * L.hScale, 0, 0.18],
    [0.21 * L.hScale, 0.82 * L.hScale, 0, -1.25],
    [-0.06 * L.hScale, -0.18 * L.hScale, 0, Math.PI],
    [0.05 * L.hScale, -0.17 * L.hScale, 0, Math.PI + 0.38]
  ];
  for (let i = 0; i < bootPositions.length; i++) {
    const [bx, by, bz, rz] = bootPositions[i];
    const boot = makeMesh(`neon_electrode_boot_${i + 1}`, bootGeo, matRubber);
    boot.position.set(bx, by, bz);
    boot.rotation.z = rz;
    corePivot.add(boot);
  }
  bootGeo.dispose();

  // Brass Tube-Clamp Standoffs Bridging Spine -> Flamingo Tubes (Zero Floating)
  const clampAnchors = [
    [[-0.04 * L.hScale, L.bodyCenterY + 0.14 * L.hScale, L.spineZ], [-0.04 * L.hScale, L.bodyCenterY + 0.14 * L.hScale, 0]],
    [[-0.04 * L.hScale, L.bodyCenterY - 0.18 * L.hScale, L.spineZ], [-0.04 * L.hScale, L.bodyCenterY - 0.18 * L.hScale, 0]],
    [[-0.04 * L.hScale, L.bodyCenterY + 0.64 * L.hScale, L.spineZ], [0.00 * L.hScale, L.bodyCenterY + 0.62 * L.hScale, 0]],
    [[-0.04 * L.hScale, L.figBaseY + L.figH * 0.22, L.spineZ], [-0.06 * L.hScale, L.figBaseY + L.figH * 0.22, 0]]
  ];
  for (let i = 0; i < clampAnchors.length; i++) {
    makeStrutBetween(
      `tube_clamp_standoff_${i + 1}`,
      clampAnchors[i][0],
      clampAnchors[i][1],
      0.008 * S,
      matBrass,
      { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // 5. Optional Tropical Synthwave Horizon Ripple & Art-Deco Palm Fronds (Structure Knob 2)
  if (L.hasTropicalBase) {
    const waveY = L.plinthTopY + 0.085 * S;
    const wavePts = [
      [-0.31 * L.hScale, waveY, 0.04 * S],
      [-0.18 * L.hScale, waveY + 0.032 * S, 0.05 * S],
      [-0.05 * L.hScale, waveY - 0.012 * S, 0.05 * S],
      [0.09 * L.hScale, waveY + 0.032 * S, 0.05 * S],
      [0.24 * L.hScale, waveY - 0.010 * S, 0.04 * S],
      [0.33 * L.hScale, waveY + 0.018 * S, 0.03 * S]
    ];
    const waveGeo = makeTaperedTube(wavePts, L.rAccentTube * 0.92, 22, 8, { capEnds: true });
    const waveMesh = markNamedPart(makeMesh('synthwave_water_ripple', waveGeo, matNeonAccent, false));
    animGroup.add(waveMesh);
    waveGeo.dispose();

    // Twin brass clips anchoring the neon ripple wave to the plinth
    for (const [ci, cx] of [[1, -0.18 * L.hScale], [2, 0.14 * L.hScale]]) {
      makeStrutBetween(
        `wave_standoff_${ci}`,
        [cx, L.plinthTopY - 0.012 * S, 0.045 * S],
        [cx, waveY + 0.012 * S, 0.048 * S],
        0.007 * S,
        matBrass,
        { embed: 0.006 * S, radialSeg: 8, parent: animGroup }
      );
    }

    // Twin Sculpted Art-Deco Enameled Palm Fronds Flanking Plinth
    const frond2D = [
      [0, 0],
      [0.045 * S, 0.09 * S],
      [0.115 * S, 0.22 * S],
      [0.155 * S, 0.36 * S],
      [0.095 * S, 0.44 * S],
      [0.025 * S, 0.38 * S],
      [-0.018 * S, 0.20 * S]
    ];
    const frondGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(frond2D, 0.014 * S, 0.004 * S, {
      axis: 'z',
      cornerRadius: 0.008 * S,
      bevelSegments: 1
    }));
    const frondL = markNamedPart(makeMesh('deco_palm_frond_l', frondGeo, matPalm));
    frondL.position.set(0.19 * S, L.plinthTopY - 0.020 * S, -0.02 * S);
    frondL.rotation.set(-0.10, -0.22, -0.34);
    animGroup.add(frondL);

    const frondR = markNamedPart(makeMesh('deco_palm_frond_r', frondGeo, matPalm));
    frondR.position.set(-0.20 * S, L.plinthTopY - 0.020 * S, -0.02 * S);
    frondR.rotation.set(-0.08, Math.PI + 0.24, -0.30);
    animGroup.add(frondR);
    frondGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.archTopY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, L.footH + L.plinthH * 0.5, L.rPlinth + 0.06 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('vfx_halo', corePivot, [0, 0, 0.04 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });

  addCollider({
    name: 'col_lamp_plinth',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.plinthTopY * 0.5, 0],
    halfExtents: [L.rPlinth, L.plinthTopY * 0.5, L.rPlinth],
    layer: 'prop'
  });
  addCollider({
    name: 'col_lamp_sculpture',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.plinthTopY + L.figH * 0.5, -0.02 * S],
    halfExtents: [L.archHalfW, L.figH * 0.5, 0.14 * S],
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