// Asset: analog_depth_gauge | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'analog_depth_gauge',
  name: 'Analog Depth Gauge',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'interactive_dial', 'valve_lever', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'depth_gauge', 'gauge', 'dial', 'pressure', 'nautical', 'instrument', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left pressure manifold intake port for hose or pipe coupling',
    port_b: 'Rear pressure manifold auxiliary port for ballast or feed line',
    top_stack: 'Top instrument crown mount for status VFX or compact sensor attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'nautical_brass',
      options: ['nautical_brass', 'submersible_slate', 'abyssal_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    dialDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.36,
      max: 0.64,
      step: 0.04
    },
    hasProtectiveCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    depthReading: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Nautical Brass Gauge',
      values: { colorway: 'nautical_brass', accentColor: '', dialDiameter: 0.48, hasProtectiveCage: true, depthReading: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Slate Bench Gauge',
      values: { colorway: 'submersible_slate', accentColor: '', dialDiameter: 0.36, hasProtectiveCage: false, depthReading: 0.10, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Deep-Sea Abyssal Gauge',
      values: { colorway: 'abyssal_crimson', accentColor: '', dialDiameter: 0.64, hasProtectiveCage: true, depthReading: 0.85, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Watch Illuminated Gauge',
      values: { colorway: 'submersible_slate', accentColor: '#00E5FF', dialDiameter: 0.52, hasProtectiveCage: true, depthReading: 0.72, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open-Face Wide Brass Gauge',
      values: { colorway: 'nautical_brass', accentColor: '#FF9E2C', dialDiameter: 0.56, hasProtectiveCage: false, depthReading: 0.50, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'brass_pressure_valve_wheel',
    'submarine_telegraph_lever',
    'diving_helmet_stand',
    'vintage_sonar_console'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeLatheProfile,
    makeBeveledExtrude, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['nautical_brass', 'submersible_slate', 'abyssal_crimson'], 'nautical_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const dialDiameter = clamp(options.dialDiameter, 0.36, 0.64, 0.48);
  const hasProtectiveCage = options.hasProtectiveCage !== undefined ? Boolean(options.hasProtectiveCage) : true;
  const depthReading = clamp(options.depthReading, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, dialDiameter, hasProtectiveCage, depthReading, nightMode, scale: scaleVal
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
    nautical_brass:    { body: '#36414D', brass: '#D4A24C', steel: '#9BA8B6', rubber: '#262B32', grip: '#C93B4B', dialBg: '#F6EEDF', dialInk: '#1E2730', glow: '#FF9E2C' },
    submersible_slate: { body: '#2F3944', brass: '#B6C2CE', steel: '#6D7A88', rubber: '#20242A', grip: '#E07A2E', dialBg: '#1B2530', dialInk: '#DCE7F2', glow: '#00E5FF' },
    abyssal_crimson:   { body: '#7C2B33', brass: '#D9A84E', steel: '#4D5560', rubber: '#242326', grip: '#F2B83B', dialBg: '#F4ECDC', dialInk: '#241B1C', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.nautical_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rDial = (dialDiameter * 0.5) * S;
  const rDrum = rDial * 1.07;
  const rBezelOuter = rDial * 1.13;
  const rBezelInner = rDial * 0.89;
  const rBoltRing = rDial * 1.015;
  const rDialBacking = rDial * 0.905;
  const rGlass = rDial * 0.91;
  const rBeacon = 0.036 * S;
  const rBallast = 0.056 * S;

  const padH = 0.030 * S;
  const padW = rDial * 1.72;
  const padD = rDial * 1.24;
  const plinthH = 0.072 * S;
  const plinthW = rDial * 1.50;
  const plinthD = rDial * 1.04;
  const plinthTopY = padH + plinthH - 0.008 * S;

  const neckH = 0.135 * S;
  const manifoldW = rDial * 0.74;
  const manifoldD = rDial * 0.62;
  const manifoldY = plinthTopY + neckH * 0.48;

  const drumDepth = rDial * 0.76;
  const drumFrontZ = drumDepth * 0.36;
  const bezelDepth = 0.068 * S;
  const bezelFrontZ = drumFrontZ + bezelDepth;
  const dialCenterY = plinthTopY + neckH + rDrum * 0.86;
  const dialFaceZ = drumFrontZ + 0.015 * S;

  const leverX = manifoldW * 0.5 + 0.044 * S;
  const leverY = manifoldY + 0.012 * S;
  const leverZ = 0.015 * S;
  const leverOpenRatio = depthReading > 0.70 ? clamp((depthReading - 0.70) / 0.30, 0, 1, 0) : 0;

  const topBossY = dialCenterY + rDrum - 0.012 * S;
  const topStackY = topBossY + 0.095 * S;

  const L = strictLayout({
    S, rDial, rDrum, rBezelOuter, rBezelInner, rBoltRing, rDialBacking, rGlass, rBeacon, rBallast,
    padH, padW, padD, plinthH, plinthW, plinthD, plinthTopY,
    neckH, manifoldW, manifoldD, manifoldY,
    drumDepth, drumFrontZ, bezelDepth, bezelFrontZ, dialCenterY, dialFaceZ,
    leverX, leverY, leverZ, leverOpenRatio, topBossY, topStackY
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matBody = makeMat('mat_gauge_body', 'primary_surface', {
    color: pal.body, roughness: 0.48, metalness: 0.28, hdrMetalness: 0.64,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matRubber = makeMat('mat_gauge_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microKind: 'rubber'
  });
  const matBrass = makeMat('mat_gauge_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_gauge_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
  });
  const matGrip = makeMat('mat_gauge_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.40, metalness: 0.05
  });
  const matGlass = makeMat('mat_gauge_glass', 'glass_clear', {
    color: '#A8E0F8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_gauge_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_gauge_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.48;
    ctx2d.fillStyle = pal.dialBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = pal.dialInk;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.92, 0, Math.PI * 2);
    ctx2d.stroke();

    const startDeg = 135;
    const sweepDeg = 270;
    const dangerStart = (startDeg + sweepDeg * 0.70) * Math.PI / 180;
    const dangerEnd = (startDeg + sweepDeg) * Math.PI / 180;
    ctx2d.strokeStyle = '#D9383A';
    ctx2d.lineWidth = 22;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.80, dangerStart, dangerEnd);
    ctx2d.stroke();

    for (let i = 0; i <= 50; i++) {
      const frac = i / 50;
      const ang = (startDeg + frac * sweepDeg) * Math.PI / 180;
      const isMajor = i % 5 === 0;
      const r0 = rad * (isMajor ? 0.67 : 0.75);
      const r1 = rad * 0.87;
      ctx2d.strokeStyle = frac >= 0.70 ? '#D9383A' : pal.dialInk;
      ctx2d.lineWidth = isMajor ? 6 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
      ctx2d.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
      ctx2d.stroke();

      if (isMajor) {
        const val = String(i * 2);
        const rt = rad * 0.54;
        ctx2d.fillStyle = frac >= 0.70 ? '#D9383A' : pal.dialInk;
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(val, cx + Math.cos(ang) * rt, cy + Math.sin(ang) * rt, 58);
      }
    }

    ctx2d.fillStyle = pal.dialInk;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DEPTH', cx, cy - rad * 0.22, rad * 0.85);
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('METERS', cx, cy + rad * 0.36, rad * 0.75);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('BAR / PSI CAL.', cx, cy + rad * 0.52, rad * 0.70);
  }, {
    width: 512, height: 512, clipCircle: true,
    roughness: 0.38, metalness: 0.05,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.04,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.42,
    nightUseAccent: true
  });

  const matPlateDecal = makeCanvasDecal('mat_gauge_serial_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2D08B';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HYDRO-GAUGE DG-100', w * 0.5, h * 0.36, w - 44);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('MAX DEPTH 100M  TESTED', w * 0.5, h * 0.68, w - 44);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.28 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.nautical_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_gauge_body) matByName.mat_gauge_body.color.set(p.body);
    if (matByName.mat_gauge_brass) matByName.mat_gauge_brass.color.set(p.brass);
    if (matByName.mat_gauge_steel) matByName.mat_gauge_steel.color.set(p.steel);
    if (matByName.mat_gauge_rubber) matByName.mat_gauge_rubber.color.set(p.rubber);
    if (matByName.mat_gauge_grip) matByName.mat_gauge_grip.color.set(p.grip);
    if (matByName.mat_gauge_emissive) {
      matByName.mat_gauge_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_gauge_emissive, gHex, 0.20);
      setNightEmissive(matByName.mat_gauge_emissive, gHex, 1.40);
    }
    if (matByName.mat_gauge_dial_decal) {
      setDayEmissive(matByName.mat_gauge_dial_decal, gHex, 0.04);
      setNightEmissive(matByName.mat_gauge_dial_decal, gHex, 0.42);
    }
  });

  // 1. Pedestal Shock Pad & Cast-Iron Mounting Plinth
  const padGeo = makeRoundedBox(L.padW, L.padH, L.padD, 0.010 * S, { segments: 2, smoothness: smooth, taper: 0.96 });
  const padMesh = markNamedPart(makeMesh('gauge_rubber_pad', padGeo, matRubber));
  padMesh.position.set(0, L.padH * 0.5, 0);
  animGroup.add(padMesh);
  padGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.014 * S, { segments: 2, smoothness: smooth, taper: 0.90 }));
  const plinthMesh = markNamedPart(makeMesh('gauge_plinth', plinthGeo, matBody));
  plinthMesh.position.set(0, L.padH + L.plinthH * 0.5 - 0.008 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const hexBoltGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.022 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, hexBoltGeo, matBrass);
      bolt.position.set(sx * L.plinthW * 0.36, L.plinthTopY + 0.004 * S, sz * L.plinthD * 0.34);
      animGroup.add(bolt);
    }
  }
  hexBoltGeo.dispose();

  // 2. Pressure Manifold Neck & Pipe Port Couplings
  const manifoldGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.manifoldW, L.neckH + 0.03 * S, L.manifoldD, 0.016 * S, { segments: 2, smoothness: smooth }));
  const manifoldMesh = markNamedPart(makeMesh('pressure_manifold', manifoldGeo, matSteel));
  manifoldMesh.position.set(0, L.manifoldY, 0);
  animGroup.add(manifoldMesh);
  manifoldGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.044 * S, 0.016 * S],
    [0.034 * S, 0.022 * S], [0.034 * S, 0.046 * S],
    [0.042 * S, 0.050 * S], [0.042 * S, 0.068 * S], [0, 0.068 * S]
  ], 14);
  const leftPort = markNamedPart(makeMesh('manifold_port_left', collarGeo, matBrass));
  leftPort.rotation.z = Math.PI * 0.5;
  leftPort.position.set(-L.manifoldW * 0.5 + 0.012 * S, L.manifoldY, 0);
  animGroup.add(leftPort);

  const rearPort = markNamedPart(makeMesh('manifold_port_rear', collarGeo, matBrass));
  rearPort.rotation.x = -Math.PI * 0.5;
  rearPort.position.set(0, L.manifoldY, -L.manifoldD * 0.5 + 0.012 * S);
  animGroup.add(rearPort);
  collarGeo.dispose();

  // 3. Main Cylindrical Pressure Drum & Stepped Front Bezel
  const drumGeo = makeLatheProfile([
    [0, -L.drumDepth * 0.50],
    [L.rDrum * 0.72, -L.drumDepth * 0.50],
    [L.rDrum * 0.92, -L.drumDepth * 0.42],
    [L.rDrum * 1.00, -L.drumDepth * 0.28],
    [L.rDrum * 1.03, -L.drumDepth * 0.06],
    [L.rDrum * 1.03, L.drumDepth * 0.08],
    [L.rDrum * 1.00, L.drumDepth * 0.26],
    [L.rDrum * 1.04, L.drumFrontZ],
    [0, L.drumFrontZ]
  ], 28);
  const drumMesh = markNamedPart(makeMesh('gauge_drum_housing', drumGeo, matBody));
  drumMesh.rotation.x = Math.PI * 0.5;
  drumMesh.position.set(0, L.dialCenterY, 0);
  animGroup.add(drumMesh);
  drumGeo.dispose();

  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBezelInner, L.drumFrontZ - 0.014 * S],
    [L.rBezelOuter, L.drumFrontZ - 0.014 * S],
    [L.rBezelOuter, L.bezelFrontZ - 0.016 * S],
    [L.rBezelOuter * 0.96, L.bezelFrontZ],
    [L.rBezelInner * 1.03, L.bezelFrontZ],
    [L.rBezelInner, L.bezelFrontZ - 0.012 * S],
    [L.rBezelInner, L.drumFrontZ - 0.014 * S]
  ], 28));
  const bezelMesh = markNamedPart(makeMesh('gauge_front_bezel', bezelGeo, matBrass));
  bezelMesh.rotation.x = Math.PI * 0.5;
  bezelMesh.position.set(0, L.dialCenterY, 0);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const bezelBoltGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const b = makeMesh(`bezel_bolt_${i + 1}`, bezelBoltGeo, matSteel);
    b.position.set(Math.cos(ang) * L.rBoltRing, L.dialCenterY + Math.sin(ang) * L.rBoltRing, L.bezelFrontZ + 0.002 * S);
    animGroup.add(b);
  }
  bezelBoltGeo.dispose();

  // 4. Circular Dial Backing Plate & Clipped 512px Canvas Decal
  const dialBackingGeo = makeLatheProfile([
    [0, -0.008 * S],
    [L.rDialBacking, -0.008 * S],
    [L.rDialBacking, 0.008 * S],
    [0, 0.008 * S]
  ], 24);
  const dialBackingMesh = markNamedPart(makeMesh('dial_backing_plate', dialBackingGeo, matSteel));
  dialBackingMesh.rotation.x = Math.PI * 0.5;
  dialBackingMesh.position.set(0, L.dialCenterY, L.drumFrontZ + 0.007 * S);
  animGroup.add(dialBackingMesh);
  dialBackingGeo.dispose();

  const dialDecalSize = L.rDialBacking * 2 * 0.90;
  mountSurfaceDecal('depth_dial_face_decal', dialBackingMesh, matDialDecal, [dialDecalSize, dialDecalSize], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Inner Emissive Backlight Ring (Localized <= 10% Accent)
  const glowRingGeo = new THREE.TorusGeometry(L.rBezelInner * 0.96, 0.0065 * S, 8, 28);
  const glowRing = makeMesh('dial_backlight_ring', glowRingGeo, matEmissive, false);
  glowRing.position.set(0, L.dialCenterY, L.dialFaceZ + 0.008 * S);
  animGroup.add(glowRing);
  glowRingGeo.dispose();

  // 5. Articulated Dial Needle (Zeroed Rest Pose + Reading Offset)
  const needleRotZ = (135 - depthReading * 270) * (Math.PI / 180);
  const needlePivot = markNamedPart(mountPivotAtLocal('needle_pivot', animGroup, [0, L.dialCenterY, L.dialFaceZ + 0.018 * S], {
    role: 'gauge_needle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-135, 135] },
    defaultOpenRatio: depthReading
  }));
  const needleOffset = makeOffsetGroup(needlePivot, 'needle_reading_offset', { rot: [0, 0, needleRotZ] });

  const needleLen = L.rDial * 0.72;
  const needleBladeGeo = makeBeveledExtrude([
    [-0.015 * S, -needleLen * 0.24],
    [0.015 * S, -needleLen * 0.24],
    [0.010 * S, 0],
    [0.0035 * S, needleLen],
    [-0.0035 * S, needleLen],
    [-0.010 * S, 0]
  ], 0.006 * S, 0.0018 * S, { axis: 'z', bevelSegments: 1 });
  const needleBlade = markNamedPart(makeMesh('gauge_needle_blade', needleBladeGeo, matGrip));
  needleOffset.add(needleBlade);
  needleBladeGeo.dispose();

  const needleTipGeo = makeRoundedBox(0.010 * S, 0.036 * S, 0.009 * S, 0.003 * S, 1, 2.2);
  const needleTip = makeMesh('gauge_needle_lume_tip', needleTipGeo, matEmissive, false);
  needleTip.position.set(0, needleLen * 0.80, 0.002 * S);
  needleOffset.add(needleTip);
  needleTipGeo.dispose();

  const needleCapGeo = makeLatheProfile([
    [0, -0.006 * S], [0.026 * S, -0.006 * S], [0.024 * S, 0.008 * S],
    [0.016 * S, 0.016 * S], [0, 0.018 * S]
  ], 14);
  const needleCap = makeMesh('gauge_needle_hub', needleCapGeo, matBrass);
  needleCap.rotation.x = Math.PI * 0.5;
  needleOffset.add(needleCap);
  needleCapGeo.dispose();

  // 6. Convex Protective Glass Lens
  const glassGeo = makeLatheProfile([
    [0, 0.022 * S],
    [L.rGlass * 0.35, 0.020 * S],
    [L.rGlass * 0.68, 0.014 * S],
    [L.rGlass * 0.92, 0.006 * S],
    [L.rGlass, 0],
    [L.rGlass * 0.96, -0.005 * S],
    [0, 0.012 * S]
  ], 24);
  const glassMesh = markNamedPart(makeMesh('dial_glass_lens', glassGeo, matGlass, false));
  glassMesh.rotation.x = Math.PI * 0.5;
  glassMesh.position.set(0, L.dialCenterY, L.bezelFrontZ - 0.016 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 7. Side Pressure-Bleed Valve Lever (Mandatory hinge_mechanism lever_pivot)
  const bonnetGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.036 * S, 0.016 * S],
    [0.024 * S, 0.024 * S], [0.024 * S, 0.048 * S], [0, 0.052 * S]
  ], 12);
  const bonnetMesh = markNamedPart(makeMesh('valve_bonnet', bonnetGeo, matBrass));
  bonnetMesh.rotation.z = -Math.PI * 0.5;
  bonnetMesh.position.set(L.manifoldW * 0.5 - 0.010 * S, L.leverY, L.leverZ);
  animGroup.add(bonnetMesh);
  bonnetGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverX, L.leverY, L.leverZ], {
    role: 'valve_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 25] },
    defaultOpenRatio: L.leverOpenRatio
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pose_offset', { rot: [-L.leverOpenRatio * 0.85, 0, 0] });

  const leverArmLen = 0.145 * S;
  const leverArm = makeStrutBetween('valve_lever_arm', [0, 0, 0], [0.016 * S, leverArmLen, 0.032 * S], [0.012 * S, 0.009 * S], matSteel, {
    embedA: 0.010 * S, embedB: 0.010 * S, radialSeg: 10, parent: leverOffset
  });
  markNamedPart(leverArm);

  const leverGripGeo = makeLatheProfile([
    [0, -0.028 * S], [0.018 * S, -0.024 * S], [0.026 * S, 0],
    [0.024 * S, 0.022 * S], [0.012 * S, 0.032 * S], [0, 0.034 * S]
  ], 14);
  const leverGrip = markNamedPart(makeMesh('valve_lever_grip', leverGripGeo, matGrip));
  leverGrip.position.set(0.016 * S, leverArmLen + 0.014 * S, 0.032 * S);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  // 8. Top Crown Beacon & Pressure Relief Cap
  const bossGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.052 * S, 0.020 * S],
    [0.044 * S, 0.028 * S], [0.044 * S, 0.052 * S], [0, 0.052 * S]
  ], 16);
  const topBoss = markNamedPart(makeMesh('top_beacon_boss', bossGeo, matBrass));
  topBoss.position.set(0, L.topBossY, 0);
  animGroup.add(topBoss);
  bossGeo.dispose();

  const beaconGeo = makeLatheProfile([
    [0, 0], [L.rBeacon, 0], [L.rBeacon, 0.018 * S],
    [L.rBeacon * 0.88, 0.036 * S], [L.rBeacon * 0.52, 0.048 * S], [0, 0.052 * S]
  ], 16);
  const beaconDome = markNamedPart(makeMesh('top_warning_beacon', beaconGeo, matEmissive, false));
  beaconDome.position.set(0, L.topBossY + 0.048 * S, 0);
  animGroup.add(beaconDome);
  beaconGeo.dispose();

  // 9. Rear Bulkhead Ribs, Serial Nameplate & Calibration Knob (back_34 Polish)
  const ribGeo = makeRoundedBox(0.024 * S, L.rDrum * 0.72, 0.028 * S, 0.006 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI + Math.PI / 4;
    const rib = makeMesh(`rear_cooling_rib_${i + 1}`, ribGeo, matSteel);
    rib.position.set(Math.cos(ang) * L.rDrum * 0.42, L.dialCenterY + Math.sin(ang) * L.rDrum * 0.42, -L.drumDepth * 0.48);
    rib.rotation.z = ang + Math.PI * 0.5;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const plateBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.17 * S, 0.088 * S, 0.018 * S, 0.005 * S, 1, 2.4));
  const plateBack = markNamedPart(makeMesh('rear_serial_plate', plateBackGeo, matBrass));
  plateBack.position.set(0, L.dialCenterY + 0.024 * S, -L.drumDepth * 0.50 - 0.006 * S);
  animGroup.add(plateBack);
  plateBackGeo.dispose();

  mountSurfaceDecal('rear_serial_decal', plateBack, matPlateDecal, [0.15 * S, 0.072 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const knobGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.014 * S],
    [0.032 * S, 0.018 * S], [0.032 * S, 0.040 * S],
    [0.026 * S, 0.044 * S], [0, 0.044 * S]
  ], 14);
  const rearKnob = markNamedPart(makeMesh('rear_zero_adjust_knob', knobGeo, matBrass));
  rearKnob.rotation.x = -Math.PI * 0.5;
  rearKnob.position.set(0, L.dialCenterY - L.rDrum * 0.46, -L.drumDepth * 0.48);
  animGroup.add(rearKnob);
  knobGeo.dispose();

  // 10. Structure Toggle: Protective Bezel Guard Cage & Asymmetric Auxiliary Ballast Bottle
  if (hasProtectiveCage) {
    const guardZ = L.bezelFrontZ + 0.042 * S;
    for (const [idx, sy] of [[1, 1], [2, -1]]) {
      const yBar = L.dialCenterY + sy * L.rDial * 0.44;
      const xSpan = Math.sqrt(Math.max(0.01, L.rBoltRing * L.rBoltRing - (L.rDial * 0.44) * (L.rDial * 0.44)));
      const barGeo = makeTaperedTube([
        [-xSpan, yBar, L.bezelFrontZ - 0.010 * S],
        [-xSpan * 0.82, yBar, guardZ],
        [0, yBar, guardZ + 0.014 * S],
        [xSpan * 0.82, yBar, guardZ],
        [xSpan, yBar, L.bezelFrontZ - 0.010 * S]
      ], 0.011 * S, 16, 8);
      const bar = markNamedPart(makeMesh(`bezel_guard_bar_${idx}`, barGeo, matBrass));
      animGroup.add(bar);
      barGeo.dispose();
    }

    for (const [idx, sx] of [[1, -1], [2, 1]]) {
      const railGeo = makeTaperedTube([
        [sx * L.plinthW * 0.44, L.plinthTopY - 0.010 * S, 0.02 * S],
        [sx * (L.rDrum + 0.048 * S), L.dialCenterY - L.rDrum * 0.35, 0.02 * S],
        [sx * (L.rDrum + 0.052 * S), L.dialCenterY + L.rDrum * 0.22, 0.02 * S],
        [sx * (L.rDrum * 0.82), L.dialCenterY + L.rDrum * 0.54, 0.02 * S]
      ], 0.012 * S, 14, 8);
      const rail = makeMesh(`drum_bumper_rail_${idx}`, railGeo, matSteel);
      animGroup.add(rail);
      railGeo.dispose();
    }

    // Asymmetric Rear-Left Auxiliary Pressure Ballast Cylinder + Capillary Tube
    const ballastX = -(L.rDrum * 0.68);
    const ballastY = L.plinthTopY + 0.14 * S;
    const ballastZ = -L.drumDepth * 0.46 - L.rBallast * 0.55;
    const ballastGeo = makeLatheProfile([
      [0, -0.105 * S], [L.rBallast * 0.88, -0.105 * S], [L.rBallast, -0.088 * S],
      [L.rBallast, 0.082 * S], [L.rBallast * 0.82, 0.104 * S],
      [L.rBallast * 0.36, 0.114 * S], [L.rBallast * 0.36, 0.132 * S], [0, 0.132 * S]
    ], 16);
    const ballastMesh = markNamedPart(makeMesh('aux_ballast_cylinder', ballastGeo, matBrass));
    ballastMesh.position.set(ballastX, ballastY, ballastZ);
    animGroup.add(ballastMesh);
    ballastGeo.dispose();

    const clampBandGeo = makeRoundedBox(L.rBallast * 2.15, 0.022 * S, L.rBallast * 2.15, 0.006 * S, 1, 2.2);
    const clampBand = makeMesh('aux_ballast_clamp', clampBandGeo, matSteel);
    clampBand.position.set(ballastX, ballastY, ballastZ);
    animGroup.add(clampBand);
    clampBandGeo.dispose();

    const capTubeGeo = makeTaperedTube([
      [ballastX, ballastY + 0.125 * S, ballastZ],
      [ballastX * 0.92, ballastY + 0.185 * S, ballastZ * 0.72],
      [ballastX * 0.55, L.dialCenterY - L.rDrum * 0.20, -L.drumDepth * 0.34]
    ], 0.009 * S, 12, 8);
    const capTube = makeMesh('aux_capillary_tube', capTubeGeo, matBrass);
    animGroup.add(capTube);
    capTubeGeo.dispose();
  }

  // 11. Standard Sockets & Physics Colliders
  addSocket('port_a', animGroup, [-L.manifoldW * 0.5 - 0.056 * S, L.manifoldY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [0, L.manifoldY, -L.manifoldD * 0.5 - 0.056 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });
  addSocket('top_stack', animGroup, [0, L.topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_gauge_body',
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