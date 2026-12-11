// Asset: fingertip_pulse_oximeter | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Clinical-grade spring-hinged fingertip pulse oximeter with OLED SpO2/PR display, PPG red LED sensor, and showcase stand.
export const meta = {
  id: 'fingertip_pulse_oximeter',
  name: 'Fingertip Pulse Oximeter',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'openable_clamp', 'medical_telemetry', 'customizable_colorway'],
  sceneTags: ['medical', 'oximeter', 'clinical', 'health', 'electronics', 'product', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Floating callout anchor above the OLED display for clinical telemetry labels',
    interior_socket: 'Inside the silicone fingertip sensor chamber for optical status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'cobalt_sport', 'obsidian_pro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyLength: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.78,
      max: 1.08,
      step: 0.06
    },
    hasDisplayStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.15,
      min: 0.0,
      max: 1.0,
      step: 0.15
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
      label: 'Clinical White Showcase',
      values: { colorway: 'clinical_white', accentColor: '', bodyLength: 0.92, hasDisplayStand: true, openAmount: 0.15, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sport Clip',
      values: { colorway: 'cobalt_sport', accentColor: '', bodyLength: 0.78, hasDisplayStand: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Obsidian Pro Open Clamp',
      values: { colorway: 'obsidian_pro', accentColor: '', bodyLength: 1.08, hasDisplayStand: true, openAmount: 0.75, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Ward Telemetry',
      values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', bodyLength: 0.96, hasDisplayStand: true, openAmount: 0.45, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Handheld Open Clinic Unit',
      values: { colorway: 'clinical_white', accentColor: '#3FB950', bodyLength: 1.02, hasDisplayStand: false, openAmount: 0.60, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'digital_forehead_thermometer',
    'portable_blood_pressure_monitor',
    'smart_medical_pill_dispenser',
    'compact_handheld_ecg_sensor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'cobalt_sport', 'obsidian_pro'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyLength = clamp(options.bodyLength, 0.78, 1.08, 0.92);
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.15);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyLength, hasDisplayStand, openAmount, nightMode, scale: S
  });

  const PALETTES = {
    clinical_white: { shell: '#EEF3F8', bezel: '#141922', silicone: '#4A5666', metal: '#C2CEDB', plinth: '#262D38', accent: '#00D8FF' },
    cobalt_sport:   { shell: '#2B62C6', bezel: '#121720', silicone: '#2D3542', metal: '#D0DBE6', plinth: '#1E2530', accent: '#3FB950' },
    obsidian_pro:   { shell: '#2B313C', bezel: '#0E1218', silicone: '#3C4452', metal: '#D4B06A', plinth: '#1B1F26', accent: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const accentHex = resolveHex(accentColor, pal.accent);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const oxL = bodyLength * S;
  const oxW = oxL * 0.58;
  const lowerH = oxL * 0.24;
  const upperH = oxL * 0.26;
  const chamberGap = 0.055 * S;
  const plinthW = oxW * 1.48;
  const plinthH = 0.14 * S;
  const plinthD = oxL * 1.18;
  const footH = 0.022 * S;
  const cradleLift = hasDisplayStand ? (plinthH + 0.085 * S) : footH;
  const hingeY = cradleLift + lowerH + chamberGap * 0.5;
  const hingeZ = -oxL * 0.22;
  const bezelW = oxW * 0.72;
  const bezelD = oxL * 0.44;
  const rPin = 0.022 * S;
  const rBtn = 0.056 * S;
  const rLed = 0.024 * S;

  const L = strictLayout({
    S, oxL, oxW, lowerH, upperH, chamberGap,
    plinthW, plinthH, plinthD, footH, cradleLift,
    hingeY, hingeZ, bezelW, bezelD, rPin, rBtn, rLed
  });

  const matShell = makeMat('mat_ox_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.34, metalness: 0.06, hdrClearcoat: 0.55, hdrClearcoatRoughness: 0.18
  });
  const matBezel = makeMat('mat_ox_bezel', 'secondary_trim', {
    color: pal.bezel, roughness: 0.14, metalness: 0.12, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.10
  });
  const matSilicone = makeMat('mat_ox_silicone', 'secondary_trim', {
    color: pal.silicone, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_ox_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matPlinth = makeMat('mat_ox_plinth', 'secondary_trim', {
    color: pal.plinth, roughness: 0.80, metalness: 0.06, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_ox_glass', 'glass_clear', {
    color: '#B8E8FF', roughness: 0.08, metalness: 0.10, transparent: true, opacity: 0.26, depthWrite: false
  });
  const matRedLed = makeMat('mat_ox_led_red', 'emissive_core', {
    color: '#FF2A4A', roughness: 0.12, metalness: 0.08,
    emissive: '#FF2A4A', emissiveIntensity: nightMode ? 1.55 : 0.38,
    dayEmissive: '#FF2A4A', dayEmissiveIntensity: 0.38,
    nightEmissive: '#FF2A4A', nightEmissiveIntensity: 1.55
  });
  const matAccentGlow = makeMat('mat_ox_accent_glow', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.08,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.26,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.26,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matOledDecal = makeCanvasDecal('mat_ox_oled_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#070B12';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E2C3E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('SpO2 %', 28, 46, 180);
    ctx2d.font = 'bold 118px sans-serif';
    ctx2d.fillText('98', 24, 166, 210);

    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('PR bpm', 276, 46, 180);
    ctx2d.font = 'bold 96px sans-serif';
    ctx2d.fillText('72', 274, 152, 180);

    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('PI 4.2%', 280, 198, 170);

    for (let i = 0; i < 6; i++) {
      ctx2d.fillStyle = i < 5 ? '#00E5FF' : '#263445';
      ctx2d.fillRect(462, 172 - i * 24, 22, 16);
    }

    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    const pts = [
      [24, 268], [76, 268], [98, 250], [116, 212], [134, 278], [154, 256], [176, 268],
      [232, 268], [254, 250], [272, 212], [290, 278], [310, 256], [332, 268],
      [388, 268], [410, 250], [428, 212], [446, 278], [468, 264], [488, 268]
    ];
    for (let i = 0; i < pts.length; i++) {
      if (i === 0) ctx2d.moveTo(pts[i][0], pts[i][1]);
      else ctx2d.lineTo(pts[i][0], pts[i][1]);
    }
    ctx2d.stroke();
  }, {
    width: 512, height: 320, transparent: false, roughness: 0.16, metalness: 0.04,
    dayEmissive: '#8CEBFF', dayEmissiveIntensity: 0.48,
    nightEmissive: '#B8F4FF', nightEmissiveIntensity: 1.35
  });

  const matPlaqueDecal = makeCanvasDecal('mat_ox_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#101620';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = accentHex;
    ctx2d.lineWidth = 7;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('PULSE OXIMETER', 36, 68, w - 72);
    ctx2d.fillStyle = accentHex;
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('CLINICAL SpO2 · PR · PPG', 36, 118, w - 72);
  }, {
    width: 512, height: 160, transparent: false, roughness: 0.22, metalness: 0.08,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.22,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_ox_shell) matByName.mat_ox_shell.color.set(p.shell);
    if (matByName.mat_ox_bezel) matByName.mat_ox_bezel.color.set(p.bezel);
    if (matByName.mat_ox_silicone) matByName.mat_ox_silicone.color.set(p.silicone);
    if (matByName.mat_ox_metal) matByName.mat_ox_metal.color.set(p.metal);
    if (matByName.mat_ox_plinth) matByName.mat_ox_plinth.color.set(p.plinth);
    if (matByName.mat_ox_accent_glow) {
      matByName.mat_ox_accent_glow.color.set(aHex);
      setDayEmissive(matByName.mat_ox_accent_glow, aHex, 0.26);
      setNightEmissive(matByName.mat_ox_accent_glow, aHex, 1.45);
    }
    if (matByName.mat_ox_led_red) {
      setDayEmissive(matByName.mat_ox_led_red, '#FF2A4A', 0.38);
      setNightEmissive(matByName.mat_ox_led_red, '#FF2A4A', 1.55);
    }
    if (matByName.mat_ox_oled_decal) {
      setDayEmissive(matByName.mat_ox_oled_decal, '#8CEBFF', 0.48);
      setNightEmissive(matByName.mat_ox_oled_decal, '#B8F4FF', 1.35);
    }
    if (matByName.mat_ox_plaque_decal) {
      setDayEmissive(matByName.mat_ox_plaque_decal, aHex, 0.22);
      setNightEmissive(matByName.mat_ox_plaque_decal, aHex, 1.15);
    }
  });

  // ---- Lower Jaw Chassis & Finger Sensor Chamber ----
  const lowerChassisGeo = makeRoundedBox(L.oxW, L.lowerH, L.oxL, 0.052 * S, 3, roleProfile.smoothness, 0.96);
  const lowerChassis = markNamedPart(makeMesh('ox_lower_chassis', lowerChassisGeo, matShell));
  lowerChassis.position.set(0, L.cradleLift + L.lowerH * 0.5, 0);
  animGroup.add(lowerChassis);
  lowerChassisGeo.dispose();

  const lowerCradleGeo = makeRecessedPanel(L.oxW * 0.72, 0.068 * S, L.oxL * 0.70, 0.044 * S, 0.046 * S, 0.010 * S, { upAxis: '+y' });
  const lowerCradle = markNamedPart(makeMesh('ox_lower_finger_cradle', lowerCradleGeo, matSilicone));
  lowerCradle.position.set(0, L.cradleLift + L.lowerH - 0.014 * S, L.oxL * 0.12);
  animGroup.add(lowerCradle);
  lowerCradleGeo.dispose();

  const diodePad = makeMesh('ox_photodiode_pad', makeRoundedBox(0.11 * S, 0.020 * S, 0.14 * S, 0.008 * S, 2, 2.5), matBezel);
  diodePad.position.set(0, L.cradleLift + L.lowerH - 0.022 * S, L.oxL * 0.14);
  const diodeLens = makeMesh('ox_photodiode_lens', makeRoundedBox(0.055 * S, 0.014 * S, 0.065 * S, 0.005 * S, 2, 2.6), matGlass, false);
  diodeLens.position.set(0, L.cradleLift + L.lowerH - 0.011 * S, L.oxL * 0.14);
  animGroup.add(diodePad, diodeLens);

  const sideGripGeo = makeRecessedPanel(0.028 * S, L.lowerH * 0.56, L.oxL * 0.52, 0.014 * S, 0.014 * S, 0.006 * S, { upAxis: '+x' });
  const sideGripL = makeMesh('ox_lower_grip_l', sideGripGeo, matSilicone);
  sideGripL.position.set(L.oxW * 0.5 - 0.006 * S, L.cradleLift + L.lowerH * 0.50, L.oxL * 0.06);
  animGroup.add(sideGripL);
  sideGripGeo.dispose();

  const sideGripRGeo = makeRecessedPanel(0.028 * S, L.lowerH * 0.56, L.oxL * 0.52, 0.014 * S, 0.014 * S, 0.006 * S, { upAxis: '-x' });
  const sideGripR = makeMesh('ox_lower_grip_r', sideGripRGeo, matSilicone);
  sideGripR.position.set(-L.oxW * 0.5 + 0.006 * S, L.cradleLift + L.lowerH * 0.50, L.oxL * 0.06);
  animGroup.add(sideGripR);
  sideGripRGeo.dispose();

  // Rear battery door, latch & certification plate (back_34 polish)
  const battDoor = markNamedPart(makeMesh('ox_battery_door', makeRecessedPanel(L.oxW * 0.62, L.lowerH * 0.58, 0.032 * S, 0.018 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' }), matSilicone));
  battDoor.position.set(0, L.cradleLift + L.lowerH * 0.46, -L.oxL * 0.5 + 0.006 * S);
  const battLatch = makeMesh('ox_battery_latch', bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.026 * S, 0.022 * S, 0.006 * S, 2, 2.5)), matMetal);
  battLatch.position.set(0, L.cradleLift + L.lowerH * 0.68, -L.oxL * 0.5 - 0.004 * S);
  animGroup.add(battDoor, battLatch);

  // Rear pinch grip ribs on lower tail
  const ribGeo = makeRoundedBox(L.oxW * 0.48, 0.014 * S, 0.018 * S, 0.005 * S, 1, 2.5);
  for (let i = 0; i < 3; i++) {
    const rib = makeMesh(`ox_lower_pinch_rib_${i + 1}`, ribGeo, matSilicone);
    rib.position.set(0, L.cradleLift + 0.008 * S, -L.oxL * 0.30 - i * 0.042 * S);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // 4 non-slip silicone feet on lower chassis
  const oxFootGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.038 * S, L.footH], [0, L.footH]], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const f = makeMesh(`ox_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, oxFootGeo, matSilicone);
      f.position.set(sx * (L.oxW * 0.34), L.cradleLift - L.footH + 0.006 * S, sz * (L.oxL * 0.34));
      animGroup.add(f);
    }
  }
  oxFootGeo.dispose();

  // Rear spring hinge knuckles, steel axle pin & torsion spring coils
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.092 * S, 0.088 * S, 0.022 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    const kMesh = makeMesh(`ox_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matMetal);
    kMesh.position.set(sx * (L.oxW * 0.48), L.hingeY, L.hingeZ);
    animGroup.add(kMesh);
  }
  knuckleGeo.dispose();

  const pinGeo = makeLatheProfile([[0, -L.oxW * 0.54], [L.rPin, -L.oxW * 0.54], [L.rPin, L.oxW * 0.54], [0, L.oxW * 0.54]], 12);
  const hingePin = markNamedPart(makeMesh('ox_hinge_pin', pinGeo, matMetal));
  hingePin.rotation.z = -Math.PI * 0.5;
  hingePin.position.set(0, L.hingeY, L.hingeZ);
  animGroup.add(hingePin);
  pinGeo.dispose();

  const coilGeo = new THREE.TorusGeometry(0.032 * S, 0.008 * S, 8, 16);
  for (const [ci, cx] of [[1, -0.09 * S], [2, -0.045 * S], [3, 0.045 * S], [4, 0.09 * S]]) {
    const coil = makeMesh(`ox_spring_coil_${ci}`, coilGeo, matMetal);
    coil.rotation.y = Math.PI * 0.5;
    coil.position.set(cx, L.hingeY, L.hingeZ);
    animGroup.add(coil);
  }
  coilGeo.dispose();

  // Lanyard eyelet & braided wrist strap at rear-left corner
  const eyelet = makeMesh('ox_lanyard_eyelet', new THREE.TorusGeometry(0.026 * S, 0.008 * S, 8, 14), matMetal);
  eyelet.rotation.x = Math.PI * 0.5;
  eyelet.position.set(L.oxW * 0.42, L.cradleLift + L.lowerH * 0.38, -L.oxL * 0.49);
  animGroup.add(eyelet);

  const strapPts = [
    [L.oxW * 0.42, L.cradleLift + L.lowerH * 0.38, -L.oxL * 0.51],
    [L.oxW * 0.56, L.cradleLift + L.lowerH * 0.28, -L.oxL * 0.58],
    [L.oxW * 0.62, L.cradleLift + 0.06 * S, -L.oxL * 0.52],
    [L.oxW * 0.54, L.cradleLift + 0.05 * S, -L.oxL * 0.36],
    [L.oxW * 0.45, L.cradleLift + L.lowerH * 0.26, -L.oxL * 0.46]
  ];
  const strapGeo = makeTaperedTube(strapPts, 0.011 * S, 18, 8, { profile: 'strap', aspect: 1.6, closed: true, widthHint: [0, 1, 0] });
  const lanyardStrap = markNamedPart(makeMesh('ox_lanyard_strap', strapGeo, matSilicone));
  animGroup.add(lanyardStrap);
  strapGeo.dispose();

  // ---- Upper Hinged Clamshell Jaw (Zeroed Rest Pose + Offset Sink) ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-28, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 0.42, 0, 0] });

  const upperRelZ = -L.hingeZ;
  const upperCenterY = L.chamberGap * 0.5 + L.upperH * 0.5;

  const upperChassisGeo = makeRoundedBox(L.oxW, L.upperH, L.oxL, 0.056 * S, 3, roleProfile.smoothness, 0.94);
  const upperChassis = markNamedPart(makeMesh('ox_upper_chassis', upperChassisGeo, matShell));
  upperChassis.position.set(0, upperCenterY, upperRelZ);
  lidOffset.add(upperChassis);
  upperChassisGeo.dispose();

  // Upper interior silicone cushion & glowing 660nm red PPG optical emitter
  const upperPad = makeMesh('ox_upper_silicone_pad', makeRoundedBox(L.oxW * 0.64, 0.048 * S, L.oxL * 0.62, 0.018 * S, 2, 2.4), matSilicone);
  upperPad.position.set(0, L.chamberGap * 0.5 + 0.010 * S, upperRelZ + L.oxL * 0.14);
  const redEmitterHousing = makeMesh('ox_ppg_emitter_housing', makeRoundedBox(0.095 * S, 0.022 * S, 0.095 * S, 0.008 * S, 2, 2.5), matBezel);
  redEmitterHousing.position.set(0, L.chamberGap * 0.5 - 0.010 * S, upperRelZ + L.oxL * 0.14);
  const redLedGeo = makeLatheProfile([[0, 0], [L.rLed, 0], [L.rLed * 0.85, 0.014 * S], [0, 0.018 * S]], 12);
  const redLedCore = markNamedPart(makeMesh('ox_ppg_led_core', redLedGeo, matRedLed, false));
  redLedCore.rotation.x = Math.PI;
  redLedCore.position.set(0, L.chamberGap * 0.5 - 0.014 * S, upperRelZ + L.oxL * 0.14);
  lidOffset.add(upperPad, redEmitterHousing, redLedCore);
  redLedGeo.dispose();

  // Top OLED Display Bezel, Full-Bleed Screen Decal & Flush Glass Cover
  const topDeckY = L.chamberGap * 0.5 + L.upperH;
  const screenZ = upperRelZ - L.oxL * 0.04;

  const bezelGeo = makeRecessedPanel(L.bezelW, 0.036 * S, L.bezelD, 0.026 * S, 0.020 * S, 0.008 * S, { upAxis: '+y' });
  const oledBezel = markNamedPart(makeMesh('ox_oled_bezel', bezelGeo, matBezel));
  oledBezel.position.set(0, topDeckY + 0.008 * S, screenZ);
  lidOffset.add(oledBezel);
  bezelGeo.dispose();

  const oledBacking = makeMesh('ox_oled_backing', makeRoundedBox(L.bezelW - 0.056 * S, 0.010 * S, L.bezelD - 0.056 * S, 0.003 * S, 1, 2.6), matBezel);
  oledBacking.position.set(0, topDeckY + 0.007 * S, screenZ);
  lidOffset.add(oledBacking);

  mountSurfaceDecal('ox_oled_screen_face', oledBacking, matOledDecal, [L.bezelW - 0.068 * S, L.bezelD - 0.068 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const oledGlass = makeMesh('ox_oled_glass_lens', makeRoundedBox(L.bezelW - 0.046 * S, 0.008 * S, L.bezelD - 0.046 * S, 0.004 * S, 1, 2.6), matGlass, false);
  oledGlass.position.set(0, topDeckY + 0.022 * S, screenZ);
  lidOffset.add(oledGlass);

  // Tactile Power/Mode Button + Illuminated Status Ring forward of screen
  const btnZ = upperRelZ + L.oxL * 0.30;
  const btnRing = makeMesh('ox_power_button_ring', new THREE.TorusGeometry(L.rBtn * 1.08, 0.009 * S, 8, 20), matAccentGlow, false);
  btnRing.rotation.x = Math.PI * 0.5;
  btnRing.position.set(0, topDeckY + 0.005 * S, btnZ);
  const btnCapGeo = makeLatheProfile([[0, 0], [L.rBtn, 0], [L.rBtn * 0.92, 0.022 * S], [L.rBtn * 0.72, 0.028 * S], [0, 0.026 * S]], 16);
  const btnCap = markNamedPart(makeMesh('ox_power_button_cap', btnCapGeo, matMetal));
  btnCap.position.set(0, topDeckY - 0.004 * S, btnZ);
  lidOffset.add(btnRing, btnCap);
  btnCapGeo.dispose();

  // Rear top thumb-press pinch pad (top_down & back_34 polish)
  const pinchPad = makeMesh('ox_upper_pinch_pad', makeRoundedBox(L.oxW * 0.54, 0.018 * S, L.oxL * 0.16, 0.008 * S, 2, 2.4), matSilicone);
  pinchPad.position.set(0, topDeckY + 0.002 * S, upperRelZ - L.oxL * 0.36);
  lidOffset.add(pinchPad);

  // Brushed stainless side trim rails on upper clamshell
  const trimRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.036 * S, L.oxL * 0.64, 0.008 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`ox_upper_trim_${sx > 0 ? 'l' : 'r'}`, trimRailGeo, matMetal);
    rail.position.set(sx * (L.oxW * 0.5 - 0.002 * S), upperCenterY + 0.025 * S, upperRelZ + L.oxL * 0.04);
    lidOffset.add(rail);
  }
  trimRailGeo.dispose();

  // ---- Optional Clinical Showcase Stand & Spec Plaque ----
  if (hasDisplayStand) {
    const plinth = markNamedPart(makeMesh('ox_stand_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, 2.6), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const accentStrip = makeMesh('ox_stand_accent_strip', makeRoundedBox(L.plinthW * 0.86, 0.014 * S, L.plinthD * 0.94, 0.006 * S, 2, 2.6), matAccentGlow, false);
    accentStrip.position.set(0, L.plinthH - 0.012 * S, 0);
    animGroup.add(accentStrip);

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.125 * S, L.oxL * 0.44, 0.018 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
      const cradle = makeMesh(`ox_stand_cradle_${sx > 0 ? 'l' : 'r'}`, cradleGeo, matMetal);
      cradle.position.set(sx * (L.oxW * 0.32), L.plinthH + 0.046 * S, 0);
      animGroup.add(cradle);
    }
    cradleGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh('ox_stand_plaque_bezel', makeRoundedBox(0.38 * S, 0.092 * S, 0.042 * S, 0.012 * S, 2, 2.6), matMetal));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('ox_stand_plaque_face', plaqueHousing, matPlaqueDecal, [0.33 * S, 0.068 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const standFootGeo = makeRoundedBox(0.11 * S, 0.022 * S, 0.11 * S, 0.008 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const sf = makeMesh(`ox_stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, standFootGeo, matMetal);
        sf.position.set(sx * (L.plinthW * 0.40), 0.011 * S, sz * (L.plinthD * 0.40));
        animGroup.add(sf);
      }
    }
    standFootGeo.dispose();
  }

  // ---- Sockets & Colliders ----
  addSocket('label_anchor', animGroup, [0, L.hingeY + L.upperH + 0.22 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.hingeY, L.oxL * 0.16], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_oximeter_main',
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