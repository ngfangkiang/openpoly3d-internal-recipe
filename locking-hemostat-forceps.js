// Asset: locking_hemostat_forceps | Pack: science_edu | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'locking_hemostat_forceps',
  name: 'Locking Hemostat Forceps',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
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
  affordances: ['web3d_showcase', 'clinical_instrument', 'articulated_clamp', 'customizable_colorway'],
  sceneTags: ['medical', 'surgical', 'forceps', 'hemostat', 'science', 'clinical', 'instrument', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above the forceps jaw tips for floating clinical telemetry callouts or status icons',
    grip: 'Center of the hemostat finger-ring handle assembly for handheld tool mounting',
    tip_fx: 'Clamping tip apex for precision highlight or sterile indicator VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'surgical_steel',
      options: ['surgical_steel', 'titanium_blue', 'gold_tungsten']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    jawLength: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.48,
      step: 0.04
    },
    hasInstrumentTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.18,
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Kelly Surgical Hemostat',
      values: { colorway: 'surgical_steel', accentColor: '', jawLength: 0.36, hasInstrumentTray: true, openAmount: 0.18, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Halsted Mosquito Locked',
      values: { colorway: 'surgical_steel', accentColor: '', jawLength: 0.28, hasInstrumentTray: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Rochester-Pean Open Showcase',
      values: { colorway: 'gold_tungsten', accentColor: '', jawLength: 0.48, hasInstrumentTray: true, openAmount: 0.75, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'UV Autoclave Inspection',
      values: { colorway: 'titanium_blue', accentColor: '#00E5FF', jawLength: 0.4, hasInstrumentTray: true, openAmount: 0.35, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tungsten Minimalist Display',
      values: { colorway: 'gold_tungsten', accentColor: '#FF9E2C', jawLength: 0.44, hasInstrumentTray: false, openAmount: 0.55, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'surgical_scalpel_handle',
    'stainless_kidney_tray',
    'clinical_autoclave_sterilizer',
    'medical_suture_needle_holder'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['surgical_steel', 'titanium_blue', 'gold_tungsten'], 'surgical_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const jawLength = clamp(options.jawLength, 0.28, 0.48, 0.36);
  const hasInstrumentTray = options.hasInstrumentTray !== undefined ? Boolean(options.hasInstrumentTray) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.18);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, jawLength, hasInstrumentTray, openAmount, nightMode, scale: S
  });

  const PALETTES = {
    surgical_steel: {
      steel: '#C4CED8',
      ringAccent: '#9AA8B8',
      darkFrame: '#3A434F',
      enamel: '#E9EFF5',
      plinth: '#262E38',
      silicone: '#4A7C9B',
      glow: '#00E5FF'
    },
    titanium_blue: {
      steel: '#B6C6D8',
      ringAccent: '#3D78C4',
      darkFrame: '#2C3748',
      enamel: '#E2ECF7',
      plinth: '#1F2733',
      silicone: '#2F6FD6',
      glow: '#00E5FF'
    },
    gold_tungsten: {
      steel: '#C8D0D8',
      ringAccent: '#D8A642',
      darkFrame: '#383430',
      enamel: '#EFECE6',
      plinth: '#24272E',
      silicone: '#525E6B',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.surgical_steel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const footH = 0.022 * S;
  const plinthW = 0.78 * S;
  const plinthH = 0.135 * S;
  const plinthD = 0.48 * S;
  const deckH = 0.022 * S;
  const plinthTopY = footH + plinthH + deckH;
  const shankLen = 0.42 * S;
  const rRing = 0.088 * S;
  const jawLen = jawLength * S;
  const hubY = plinthTopY + shankLen + rRing * 1.48 + 0.085 * S;
  const rHub = 0.036 * S;
  const rScrew = 0.017 * S;
  const rGauge = 0.048 * S;
  const spineZ = -0.095 * S;
  const L = strictLayout({
    S, footH, plinthW, plinthH, plinthD, deckH, plinthTopY,
    shankLen, rRing, jawLen, hubY, rHub, rScrew, rGauge, spineZ,
    hasInstrumentTray
  });

  const matSteel = makeMat('mat_hemostat_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, microKind: 'metal'
  });
  const matRingAccent = makeMat('mat_hemostat_ring', 'metal_hardware', {
    color: pal.ringAccent, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.90
  });
  const matDarkFrame = makeMat('mat_hemostat_frame', 'metal_hardware', {
    color: pal.darkFrame, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.82
  });
  const matEnamel = makeMat('mat_hemostat_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.42, metalness: 0.06, hdrClearcoat: 0.55
  });
  const matPlinth = makeMat('mat_hemostat_plinth', 'secondary_trim', {
    color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
  });
  const matSilicone = makeMat('mat_hemostat_silicone', 'cloth_accent', {
    color: pal.silicone, roughness: 0.78, metalness: 0.02, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_hemostat_glow', 'emissive_core', {
    color: glowHex, roughness: 0.10, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.surgical_steel;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_hemostat_steel) matByName.mat_hemostat_steel.color.set(p.steel);
    if (matByName.mat_hemostat_ring) matByName.mat_hemostat_ring.color.set(p.ringAccent);
    if (matByName.mat_hemostat_frame) matByName.mat_hemostat_frame.color.set(p.darkFrame);
    if (matByName.mat_hemostat_enamel) matByName.mat_hemostat_enamel.color.set(p.enamel);
    if (matByName.mat_hemostat_plinth) matByName.mat_hemostat_plinth.color.set(p.plinth);
    if (matByName.mat_hemostat_silicone) matByName.mat_hemostat_silicone.color.set(p.silicone);
    if (matByName.mat_hemostat_glow) {
      matByName.mat_hemostat_glow.color.set(gHex);
      setDayEmissive(matByName.mat_hemostat_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_hemostat_glow, gHex, 1.45);
    }
  });

  // 1. Clinical Display Plinth & Feet
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness);
  const plinthMesh = markNamedPart(makeMesh('clinical_plinth_base', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5 - 0.004 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.008 * S, 2, 2.55));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDarkFrame);
      foot.position.set(sx * (L.plinthW * 0.39), L.footH * 0.5, sz * (L.plinthD * 0.36));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const deckGeo = makeRoundedBox(L.plinthW - 0.044 * S, L.deckH, L.plinthD - 0.044 * S, 0.012 * S, 2, 2.55);
  const deckMesh = markNamedPart(makeMesh('clinical_plinth_deck', deckGeo, matEnamel));
  deckMesh.position.set(0, L.footH + L.plinthH + L.deckH * 0.5 - 0.006 * S, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const ledStripGeo = makeRoundedBox(L.plinthW * 0.54, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.4);
  const ledStrip = makeMesh('uv_sterile_led_bar', ledStripGeo, matGlow, false);
  ledStrip.position.set(0, L.plinthTopY - 0.002 * S, L.plinthD * 0.34);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  // Front Spec Plaque (mounted via mountOnBounds + mountSurfaceDecal)
  const plaqueBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.088 * S, 0.036 * S, 0.010 * S, 2, 2.55));
  const plaqueBezel = markNamedPart(makeMesh('clinical_plaque_bezel', plaqueBezelGeo, matDarkFrame));
  mountOnBounds(plaqueBezel, plinthMesh, '+z', 0.010 * S, [0, 0, 0], animGroup);
  plaqueBezelGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_hemostat_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#121822';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(28, 32, 16, h - 64);
    ctx2d.fillStyle = '#F0F6FC';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText('HEMOSTAT 316L', 62, 74, w - 92);
    ctx2d.fillStyle = '#9BB0C4';
    ctx2d.font = '600 24px monospace';
    ctx2d.fillText('RATCHET LOCK · STERILE', 62, 114, w - 92);
  }, {
    width: 512, height: 144, roughness: 0.28, metalness: 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
  });
  mountSurfaceDecal('clinical_plaque_face', plaqueBezel, matPlaqueDecal, [0.31 * S, 0.064 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Rear Service Vent & Bolts for BACK 3/4 Polish
  const rearVentGeo = makeRecessedPanel(L.plinthW * 0.56, L.plinthH * 0.58, 0.028 * S, 0.018 * S, 0.018 * S, 0.005 * S, { face: '-z' });
  const rearVent = makeMesh('plinth_rear_vent', rearVentGeo, matDarkFrame);
  rearVent.position.set(0, L.footH + L.plinthH * 0.5 - 0.004 * S, -L.plinthD * 0.5 - 0.004 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.016 * S, 6);
  for (const sx of [-1, 1]) {
    const bolt = makeMesh(`plinth_rear_bolt_${sx > 0 ? 'l' : 'r'}`, boltGeo, matSteel);
    bolt.rotation.x = Math.PI * 0.5;
    bolt.position.set(sx * (L.plinthW * 0.38), L.footH + L.plinthH * 0.5, -L.plinthD * 0.5 - 0.004 * S);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 2. Vertical Display Stand Spine & Box-Lock Support Arm
  const standFlangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.032 * S, 0.14 * S, 0.010 * S, 2, 2.5));
  const standFlange = makeMesh('stand_base_flange', standFlangeGeo, matDarkFrame);
  standFlange.position.set(0, L.plinthTopY + 0.010 * S, L.spineZ);
  animGroup.add(standFlange);
  standFlangeGeo.dispose();

  const spineH = L.hubY - L.plinthTopY + 0.024 * S;
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, spineH, 0.044 * S, 0.012 * S, 2, 2.55));
  const spineMesh = markNamedPart(makeMesh('stand_vertical_spine', spineGeo, matDarkFrame));
  spineMesh.position.set(0, L.plinthTopY + spineH * 0.5 - 0.006 * S, L.spineZ);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const armLen = Math.abs(L.spineZ) - 0.006 * S;
  const saddleArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.044 * S, armLen, 0.009 * S, 2, 2.5));
  const saddleArm = makeMesh('stand_hub_arm', saddleArmGeo, matDarkFrame);
  saddleArm.position.set(0, L.hubY, L.spineZ * 0.5);
  animGroup.add(saddleArm);
  saddleArmGeo.dispose();

  // 3. Optional Clinical Sterilization Tray, Silicone Bumpers & Calibration Gauge
  if (L.hasInstrumentTray) {
    const trayGeo = makeRecessedPanel(L.plinthW * 0.44, 0.026 * S, L.plinthD * 0.52, 0.018 * S, 0.016 * S, 0.005 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('sterile_instrument_tray', trayGeo, matSteel));
    trayMesh.position.set(0, L.plinthTopY + 0.009 * S, 0.035 * S);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const bumperGeo = makeRoundedBox(0.036 * S, 0.032 * S, 0.11 * S, 0.010 * S, 2, 2.35);
    for (const sx of [-1, 1]) {
      const bumper = makeMesh(`silicone_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matSilicone);
      bumper.position.set(sx * 0.135 * S, L.plinthTopY + 0.018 * S, 0.035 * S);
      animGroup.add(bumper);
    }
    bumperGeo.dispose();

    const gaugeGeo = makeLatheProfile([
      [0, 0], [L.rGauge, 0], [L.rGauge, 0.036 * S], [L.rGauge * 0.88, 0.044 * S], [0, 0.044 * S]
    ], 20);
    const gaugeBody = markNamedPart(makeMesh('autoclave_gauge_housing', gaugeGeo, matDarkFrame));
    gaugeBody.position.set(L.plinthW * 0.34, L.plinthTopY - 0.004 * S, 0.02 * S);
    animGroup.add(gaugeBody);
    gaugeGeo.dispose();

    const matGaugeDial = makeCanvasDecal('mat_autoclave_gauge_dial', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = '#F5F9FC';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#263240';
      ctx2d.lineWidth = 10;
      ctx2d.stroke();
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 12;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.34, Math.PI * 0.85, Math.PI * 1.9);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + w * 0.24, cy - h * 0.18);
      ctx2d.stroke();
      ctx2d.fillStyle = '#1E2733';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
      ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.18, metalness: 0.05 });
    mountSurfaceDecal('autoclave_gauge_face', gaugeBody, matGaugeDial, [L.rGauge * 1.62, L.rGauge * 1.62], {
      face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const stripGeo = makeRoundedBox(0.11 * S, 0.016 * S, 0.042 * S, 0.004 * S, 1, 2.4);
    const stripMesh = makeMesh('autoclave_indicator_strip', stripGeo, matSilicone);
    stripMesh.position.set(-L.plinthW * 0.33, L.plinthTopY + 0.004 * S, 0.02 * S);
    animGroup.add(stripMesh);
    stripGeo.dispose();

    const rearPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.15 * S, 0.048 * S, 0.012 * S, 2, 2.5));
    const rearPod = makeMesh('stand_rear_telemetry_pod', rearPodGeo, matEnamel);
    rearPod.position.set(0, L.plinthTopY + spineH * 0.42, L.spineZ - 0.036 * S);
    animGroup.add(rearPod);
    rearPodGeo.dispose();
  }

  // 4. Static Box-Lock Center Boss & Pivot Screw Hardware
  const hubCollarGeo = makeLatheProfile([
    [0, -0.022 * S], [L.rHub, -0.022 * S], [L.rHub, 0.022 * S], [0, 0.022 * S]
  ], 18);
  const hubCollar = markNamedPart(makeMesh('boxlock_center_boss', hubCollarGeo, matDarkFrame));
  hubCollar.rotation.x = Math.PI * 0.5;
  hubCollar.position.set(0, L.hubY, 0);
  animGroup.add(hubCollar);
  hubCollarGeo.dispose();

  const screwHeadGeo = makeLatheProfile([
    [0, 0], [L.rScrew, 0], [L.rScrew, 0.010 * S], [L.rScrew * 0.86, 0.014 * S], [0, 0.014 * S]
  ], 16);
  const screwHead = makeMesh('boxlock_pivot_screw', screwHeadGeo, matRingAccent);
  screwHead.rotation.x = Math.PI * 0.5;
  screwHead.position.set(0, L.hubY, 0.017 * S);
  animGroup.add(screwHead);
  screwHeadGeo.dispose();

  const screwSlotGeo = makeRoundedBox(L.rScrew * 1.55, 0.005 * S, 0.005 * S, 0.0015 * S, 1, 2.4);
  const screwSlot = makeMesh('boxlock_screw_slot', screwSlotGeo, matDarkFrame);
  screwSlot.position.set(0, L.hubY, 0.030 * S);
  screwSlot.rotation.z = 0.42;
  animGroup.add(screwSlot);
  screwSlotGeo.dispose();

  const rearNutGeo = new THREE.CylinderGeometry(L.rScrew * 0.92, L.rScrew * 0.92, 0.012 * S, 6);
  const rearNut = makeMesh('boxlock_rear_nut', rearNutGeo, matRingAccent);
  rearNut.rotation.x = Math.PI * 0.5;
  rearNut.position.set(0, L.hubY, -0.022 * S);
  animGroup.add(rearNut);
  rearNutGeo.dispose();

  // 5. Two Articulated Hemostat Forceps Halves (Left +X Ring / -X Jaw; Right -X Ring / +X Jaw)
  const openRad = openAmount * 0.34;
  const jawSides = [
    { tag: 'l', sgn: 1, zLayer: 0.009 * S, openRotZ: openRad, limits: [-4, 28] },
    { tag: 'r', sgn: -1, zLayer: -0.009 * S, openRotZ: -openRad, limits: [-28, 4] }
  ];

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.072 * S, 0.013 * S, 0.004 * S, 2, 2.5));
  const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.014 * S, 0.016 * S, 0.003 * S, 1, 2.4));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.022 * S, 0.020 * S, 0.005 * S, 2, 2.4));
  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.036 * S, 0.020 * S, 0.006 * S, 2, 2.4));
  const ratchetNotchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.016 * S, 0.010 * S, 0.002 * S, 1, 2.4));

  for (const side of jawSides) {
    const { tag, sgn, zLayer, openRotZ, limits } = side;
    const jawPivot = markNamedPart(mountPivotAtLocal(`jaw_${tag}_pivot`, animGroup, [0, L.hubY, 0], {
      role: 'scissor_jaw',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: limits },
      defaultOpenRatio: openAmount
    }));
    const jawOffset = makeOffsetGroup(jawPivot, `jaw_${tag}_open_offset`, { rot: [0, 0, openRotZ] });

    // Box-lock cheek (stepped in Z so L & R never Z-fight)
    const cheek = makeMesh(`hemostat_cheek_${tag}`, cheekGeo, matSteel);
    cheek.position.set(0, 0, zLayer);
    jawOffset.add(cheek);

    // Tapered hemostat jaw (runs upward from box-lock to fine clamping tip)
    const jawPts = [
      [-sgn * 0.006 * S, 0.018 * S, zLayer * 0.72],
      [-sgn * 0.014 * S, L.jawLen * 0.28, zLayer * 0.35],
      [-sgn * 0.013 * S, L.jawLen * 0.62, 0.006 * S],
      [-sgn * 0.009 * S, L.jawLen * 0.86, 0.022 * S],
      [-sgn * 0.005 * S, L.jawLen, 0.036 * S]
    ];
    const jawRadii = [0.016 * S, 0.014 * S, 0.0115 * S, 0.009 * S, 0.0065 * S];
    const jawGeo = bakeConvexEdgeHighlight(makeTaperedTube(jawPts, jawRadii, 16, 10, {
      profile: 'rect', aspect: 0.76, widthHint: [0, 0, 1], capEnds: true
    }));
    const jawMesh = markNamedPart(makeMesh(`hemostat_jaw_${tag}`, jawGeo, matSteel));
    jawOffset.add(jawMesh);
    jawGeo.dispose();

    // Transverse inner jaw serration ridges
    for (let ti = 0; ti < 5; ti++) {
      const frac = 0.24 + ti * 0.14;
      const ty = L.jawLen * frac;
      const tz = frac > 0.5 ? (frac - 0.5) * 0.068 * S : zLayer * (0.45 - frac * 0.6);
      const tx = -sgn * (0.0065 * S - ti * 0.0005 * S);
      const tooth = makeMesh(`hemostat_jaw_serration_${tag}_${ti + 1}`, toothGeo, matRingAccent);
      tooth.position.set(tx, ty, tz);
      tooth.scale.set(0.85, 0.72, 0.88 - ti * 0.08);
      jawOffset.add(tooth);
    }

    // Tapered ergonomic shank (runs downward & outward to finger ring)
    const ringCenterX = sgn * 0.115 * S;
    const ringCenterY = -L.shankLen - L.rRing * 0.92;
    const shankPts = [
      [sgn * 0.006 * S, -0.020 * S, zLayer * 0.85],
      [sgn * 0.026 * S, -L.shankLen * 0.34, zLayer * 0.55],
      [sgn * 0.056 * S, -L.shankLen * 0.68, zLayer * 0.35],
      [ringCenterX - sgn * 0.024 * S, -L.shankLen, zLayer * 0.25]
    ];
    const shankRadii = [0.015 * S, 0.013 * S, 0.0115 * S, 0.0125 * S];
    const shankGeo = bakeConvexEdgeHighlight(makeTaperedTube(shankPts, shankRadii, 14, 10, {
      profile: 'rect', aspect: 0.72, widthHint: [0, 0, 1], capEnds: true
    }));
    const shankMesh = markNamedPart(makeMesh(`hemostat_shank_${tag}`, shankGeo, matSteel));
    jawOffset.add(shankMesh);
    shankGeo.dispose();

    // Mid-shank tactile collar
    const shankCollar = makeMesh(`hemostat_shank_collar_${tag}`, collarGeo, matRingAccent);
    shankCollar.position.set(sgn * 0.041 * S, -L.shankLen * 0.52, zLayer * 0.45);
    shankCollar.rotation.z = sgn * 0.16;
    jawOffset.add(shankCollar);

    // Ring-to-shank welded gusset boss
    const gusset = makeMesh(`hemostat_ring_gusset_${tag}`, gussetGeo, matRingAccent);
    gusset.position.set(ringCenterX - sgn * 0.018 * S, -L.shankLen - 0.008 * S, zLayer * 0.25);
    gusset.rotation.z = sgn * 0.22;
    jawOffset.add(gusset);

    // Sculpted Oval Surgical Finger Ring
    const ringPts = [];
    const ringSegs = 24;
    for (let ri = 0; ri < ringSegs; ri++) {
      const ang = (ri / ringSegs) * Math.PI * 2;
      const rx = ringCenterX + Math.cos(ang) * L.rRing * 0.88;
      const ry = ringCenterY + Math.sin(ang) * L.rRing * 1.06;
      ringPts.push([rx, ry, zLayer * 0.25]);
    }
    const fingerRingGeo = bakeConvexEdgeHighlight(makeTaperedTube(ringPts, 0.0135 * S, ringSegs, 10, {
      profile: 'round', closed: true
    }));
    const fingerRing = markNamedPart(makeMesh(`hemostat_finger_ring_${tag}`, fingerRingGeo, matRingAccent));
    jawOffset.add(fingerRing);
    fingerRingGeo.dispose();

    // Interlocking 3-Position Ratchet Lock Bar
    const ratchetY = -L.shankLen + 0.032 * S;
    const ratchetSpan = Math.abs(ringCenterX) - 0.012 * S;
    const ratchetBarPts = [
      [0, -0.010 * S],
      [sgn * (-ratchetSpan), -0.008 * S],
      [sgn * (-ratchetSpan), 0.010 * S],
      [0, 0.012 * S]
    ];
    const ratchetBarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ratchetBarPts, 0.010 * S, 0.0025 * S, {
      axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1
    }));
    const ratchetBar = markNamedPart(makeMesh(`hemostat_ratchet_bar_${tag}`, ratchetBarGeo, matSteel));
    ratchetBar.position.set(ringCenterX - sgn * 0.026 * S, ratchetY, zLayer * 0.95);
    jawOffset.add(ratchetBar);
    ratchetBarGeo.dispose();

    // 3 Ratchet Catch Teeth per side
    for (let ni = 0; ni < 3; ni++) {
      const nx = ringCenterX - sgn * (0.044 * S + ni * 0.022 * S);
      const ny = ratchetY + (sgn > 0 ? -0.012 * S : 0.012 * S);
      const notch = makeMesh(`hemostat_ratchet_tooth_${tag}_${ni + 1}`, ratchetNotchGeo, matRingAccent);
      notch.position.set(nx, ny, zLayer * 0.95);
      jawOffset.add(notch);
    }
  }

  cheekGeo.dispose();
  toothGeo.dispose();
  collarGeo.dispose();
  gussetGeo.dispose();
  ratchetNotchGeo.dispose();

  // 6. Standard Showcase & Tool Sockets + Analytical Collider
  addSocket('label_anchor', animGroup, [0, L.hubY + L.jawLen + 0.14 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('grip', animGroup, [0, L.hubY - L.shankLen * 0.72, 0], [0, 0, 0], {
    provides: 'tool'
  });
  addSocket('tip_fx', animGroup, [0, L.hubY + L.jawLen + 0.02 * S, 0.036 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_hemostat_showcase',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}