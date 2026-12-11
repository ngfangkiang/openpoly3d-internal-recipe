// Asset: airlock_pressure_gauge | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Wall-mounted sci-fi industrial airlock pressure gauge with calibrated 512px dial,
// articulated needle, emergency depressurize lever, warning beacon, and bypass valve.

export const meta = {
  id: 'airlock_pressure_gauge',
  name: 'Airlock Pressure Gauge',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'interactive_lever', 'pressure_readout', 'customizable_colorway'],
  sceneTags: ['airlock', 'pressure', 'gauge', 'valve', 'sci-fi', 'industrial', 'trigger', 'panel'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    port_bottom: 'Lower pressurized conduit intake port for modular pipe runs',
    vfx_status: 'Top alert emitter anchor for steam hiss or alarm status VFX',
    wall_mount: 'Rear bulkhead attachment center flush with z = 0 wall plane'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'industrial_steel',
      options: ['industrial_steel', 'hazard_amber', 'orbital_white']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    gaugeDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.30,
      max: 0.56,
      step: 0.02
    },
    accessoryTier: {
      type: 'select',
      group: 'structure',
      default: 'full_manifold',
      options: ['minimal', 'beacon_only', 'full_manifold']
    },
    pressureLevel: {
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
      min: 0.75,
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Standard Airlock Gauge',
      values: {
        colorway: 'industrial_steel',
        accentColor: '',
        gaugeDiameter: 0.42,
        accessoryTier: 'full_manifold',
        pressureLevel: 0.35,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Bulkhead Meter',
      values: {
        colorway: 'orbital_white',
        accentColor: '',
        gaugeDiameter: 0.30,
        accessoryTier: 'minimal',
        pressureLevel: 0.15,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Heavy Reactor Manifold',
      values: {
        colorway: 'hazard_amber',
        accentColor: '',
        gaugeDiameter: 0.56,
        accessoryTier: 'full_manifold',
        pressureLevel: 0.70,
        nightMode: false,
        scale: 1.30
      }
    },
    night_or_state: {
      label: 'Red Alert Depressurization',
      values: {
        colorway: 'industrial_steel',
        accentColor: '#FF3B30',
        gaugeDiameter: 0.44,
        accessoryTier: 'full_manifold',
        pressureLevel: 0.92,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Overhead Beacon Monitor',
      values: {
        colorway: 'orbital_white',
        accentColor: '#00E5FF',
        gaugeDiameter: 0.38,
        accessoryTier: 'beacon_only',
        pressureLevel: 0.50,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'bulkhead_airlock_door',
    'pressurized_pipe_manifold',
    'emergency_pull_lever',
    'corridor_warning_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['industrial_steel', 'hazard_amber', 'orbital_white'], 'industrial_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const gaugeDiameter = clamp(options.gaugeDiameter, 0.30, 0.56, 0.42);
  const accessoryTier = pick(options.accessoryTier, ['minimal', 'beacon_only', 'full_manifold'], 'full_manifold');
  const pressureLevel = clamp(options.pressureLevel, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, gaugeDiameter, accessoryTier, pressureLevel, nightMode, scale: scaleVal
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
    industrial_steel: {
      housing: '#4F5D6B',
      iron: '#2E353E',
      brass: '#D4A24C',
      grip: '#C93B4B',
      safe: '#3FB950',
      alert: '#FF9E2C',
      dialBg: '#F4EFE4',
      dialInk: '#1E242B'
    },
    hazard_amber: {
      housing: '#D99326',
      iron: '#2B3038',
      brass: '#B8C4D0',
      grip: '#C93B4B',
      safe: '#3FB950',
      alert: '#FF3B30',
      dialBg: '#232830',
      dialInk: '#F2F5F8'
    },
    orbital_white: {
      housing: '#DCE4EC',
      iron: '#3E4856',
      brass: '#B8C4D0',
      grip: '#2F6FD6',
      safe: '#00E5FF',
      alert: '#FF6B4A',
      dialBg: '#F7FAFC',
      dialInk: '#1D2530'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.industrial_steel;
  const alertHex = resolveHex(accentColor, pal.alert);
  const isHighPressure = pressureLevel >= 0.75;
  const hasBeacon = accessoryTier === 'beacon_only' || accessoryTier === 'full_manifold';
  const hasBypass = accessoryTier === 'full_manifold';

  const S = scaleVal;
  const rDrum = gaugeDiameter * 0.5 * S;
  const rBezel = rDrum * 1.06;
  const rDial = rDrum * 0.84;
  const plateD = 0.036 * S;
  const drumD = 0.145 * S;
  const bezelD = 0.038 * S;
  const plateW = rDrum * 2.55;
  const plateH = rDrum * 2.85;
  const dialCenterY = rDrum * 1.48 + 0.14 * S;
  const drumBackZ = plateD - 0.010 * S;
  const drumFrontZ = drumBackZ + drumD;
  const dialFaceZ = drumFrontZ - 0.012 * S;
  const needleZ = dialFaceZ + 0.012 * S;
  const glassBaseZ = drumFrontZ + 0.008 * S;
  const manifoldW = rDrum * 1.32;
  const manifoldH = 0.15 * S;
  const manifoldD = 0.13 * S;
  const manifoldY = dialCenterY - rDrum - manifoldH * 0.44;
  const rPipe = 0.034 * S;
  const pipeBotY = manifoldY - manifoldH * 0.5 - 0.13 * S;
  const leverX = rDrum + 0.072 * S;
  const leverY = dialCenterY - rDrum * 0.24;
  const leverZ = plateD + 0.056 * S;
  const rBeacon = 0.052 * S;
  const beaconBaseY = dialCenterY + rDrum + 0.125 * S;
  const beaconZ = plateD + 0.068 * S;
  const bypassX = -rDrum - 0.088 * S;
  const bypassY = manifoldY + 0.025 * S;
  const bypassZ = plateD + 0.068 * S;
  const rWheel = 0.078 * S;

  const L = strictLayout({
    S, rDrum, rBezel, rDial, plateD, drumD, bezelD, plateW, plateH,
    dialCenterY, drumBackZ, drumFrontZ, dialFaceZ, needleZ, glassBaseZ,
    manifoldW, manifoldH, manifoldD, manifoldY, rPipe, pipeBotY,
    leverX, leverY, leverZ, rBeacon, beaconBaseY, beaconZ,
    bypassX, bypassY, bypassZ, rWheel
  });

  const matHousing = makeMat('mat_gauge_housing', 'primary_surface', {
    color: pal.housing,
    roughness: 0.46,
    metalness: 0.34,
    hdrMetalness: 0.54,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matIron = makeMat('mat_gauge_iron', 'secondary_trim', {
    color: pal.iron,
    roughness: 0.72,
    metalness: 0.26,
    hdrMetalness: 0.48,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_gauge_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGrip = makeMat('mat_gauge_grip', 'cloth_accent', {
    color: pal.grip,
    roughness: 0.78,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_gauge_glass', 'glass_clear', {
    color: '#AEE4FA',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matBeaconLens = makeMat('mat_beacon_lens', 'glass_clear', {
    color: alertHex,
    roughness: 0.12,
    metalness: 0.10,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matSafeLed = makeMat('mat_led_safe', 'emissive_core', {
    color: pal.safe,
    roughness: 0.14,
    metalness: 0.10,
    emissive: pal.safe,
    emissiveIntensity: nightMode ? (isHighPressure ? 0.20 : 1.25) : (isHighPressure ? 0.08 : 0.35),
    dayEmissive: pal.safe,
    dayEmissiveIntensity: isHighPressure ? 0.08 : 0.35,
    nightEmissive: pal.safe,
    nightEmissiveIntensity: isHighPressure ? 0.20 : 1.25
  });
  const matAlertCore = makeMat('mat_alert_core', 'emissive_core', {
    color: alertHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: alertHex,
    emissiveIntensity: nightMode ? (isHighPressure ? 1.85 : 1.10) : (isHighPressure ? 0.85 : 0.22),
    dayEmissive: alertHex,
    dayEmissiveIntensity: isHighPressure ? 0.85 : 0.22,
    nightEmissive: alertHex,
    nightEmissiveIntensity: isHighPressure ? 1.85 : 1.10,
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
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 8, 0, Math.PI * 2);
    ctx2d.stroke();

    const startAng = (-90 - 130) * Math.PI / 180;
    const sweepTotal = 260 * Math.PI / 180;
    const zones = [
      { a0: 0.0, a1: 0.58, col: '#2EA043' },
      { a0: 0.58, a1: 0.80, col: '#E39A27' },
      { a0: 0.80, a1: 1.0, col: '#D9383A' }
    ];
    for (const z of zones) {
      ctx2d.strokeStyle = z.col;
      ctx2d.lineWidth = 22;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad * 0.78, startAng + z.a0 * sweepTotal, startAng + z.a1 * sweepTotal);
      ctx2d.stroke();
    }

    for (let i = 0; i <= 20; i++) {
      const t = i / 20;
      const ang = startAng + t * sweepTotal;
      const isMajor = i % 4 === 0;
      const rIn = rad * (isMajor ? 0.62 : 0.69);
      const rOut = rad * 0.86;
      ctx2d.strokeStyle = pal.dialInk;
      ctx2d.lineWidth = isMajor ? 5 : 2.5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * rIn, cy + Math.sin(ang) * rIn);
      ctx2d.lineTo(cx + Math.cos(ang) * rOut, cy + Math.sin(ang) * rOut);
      ctx2d.stroke();

      if (isMajor) {
        const val = Math.round(t * 100);
        const rTxt = rad * 0.49;
        ctx2d.fillStyle = pal.dialInk;
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(String(val), cx + Math.cos(ang) * rTxt, cy + Math.sin(ang) * rTxt, 68);
      }
    }

    ctx2d.fillStyle = pal.dialInk;
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AIRLOCK', cx, cy + rad * 0.34, w * 0.48);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillStyle = '#D9383A';
    ctx2d.fillText('kPa / ATM', cx, cy + rad * 0.50, w * 0.44);
  }, {
    width: 512,
    height: 512,
    clipCircle: true,
    roughness: 0.32,
    metalness: 0.05,
    dayEmissive: '#FFF6E5',
    dayEmissiveIntensity: 0.06,
    nightEmissive: '#AEE4FA',
    nightEmissiveIntensity: 0.68
  });

  const matHazardDecal = makeCanvasDecal('mat_hazard_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A82E';
    for (let sx = -h; sx < w + h; sx += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 0);
      ctx2d.lineTo(sx + 18, 0);
      ctx2d.lineTo(sx - 6, 26);
      ctx2d.lineTo(sx - 24, 26);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#E6A82E';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#F4F6F8';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AIRLOCK SEAL', w * 0.5, h * 0.66, w - 28);
  }, {
    width: 256,
    height: 96,
    roughness: 0.42,
    metalness: 0.12
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.industrial_steel;
    const aHex = rHex(applied.accentColor, p.alert);
    const highP = Number(applied.pressureLevel) >= 0.75;
    if (matByName.mat_gauge_housing) matByName.mat_gauge_housing.color.set(p.housing);
    if (matByName.mat_gauge_iron) matByName.mat_gauge_iron.color.set(p.iron);
    if (matByName.mat_gauge_brass) matByName.mat_gauge_brass.color.set(p.brass);
    if (matByName.mat_gauge_grip) matByName.mat_gauge_grip.color.set(p.grip);
    if (matByName.mat_beacon_lens) matByName.mat_beacon_lens.color.set(aHex);
    if (matByName.mat_led_safe) {
      matByName.mat_led_safe.color.set(p.safe);
      setDayEmissive(matByName.mat_led_safe, p.safe, highP ? 0.08 : 0.35);
      setNightEmissive(matByName.mat_led_safe, p.safe, highP ? 0.20 : 1.25);
    }
    if (matByName.mat_alert_core) {
      matByName.mat_alert_core.color.set(aHex);
      setDayEmissive(matByName.mat_alert_core, aHex, highP ? 0.85 : 0.22);
      setNightEmissive(matByName.mat_alert_core, aHex, highP ? 1.85 : 1.10);
    }
    if (matByName.mat_gauge_dial_decal) {
      setDayEmissive(matByName.mat_gauge_dial_decal, '#FFF6E5', 0.06);
      setNightEmissive(matByName.mat_gauge_dial_decal, '#AEE4FA', 0.68);
    }
  });

  // 1. Octagonal Wall Mounting Backplate & Rear Gasket
  const hw = L.plateW * 0.5;
  const hh = L.plateH * 0.5;
  const cut = Math.min(hw, hh) * 0.26;
  const platePts = [
    [-hw + cut, hh], [hw - cut, hh],
    [hw, hh - cut], [hw, -hh + cut],
    [hw - cut, -hh], [-hw + cut, -hh],
    [-hw, -hh + cut], [-hw, hh - cut]
  ];
  const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(platePts, L.plateD, 0.008 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const backplate = markNamedPart(makeMesh('gauge_backplate', plateGeo, matIron));
  backplate.position.set(0, L.dialCenterY - 0.035 * S, L.plateD * 0.5);
  animGroup.add(backplate);
  plateGeo.dispose();

  const gasketGeo = makeRoundedBox(L.plateW * 0.84, L.plateH * 0.84, 0.012 * S, 0.005 * S, 1, 2.6);
  const rearGasket = makeMesh('gauge_rear_gasket', gasketGeo, matHousing);
  rearGasket.position.set(0, L.dialCenterY - 0.035 * S, 0.006 * S);
  animGroup.add(rearGasket);
  gasketGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.008 * S],
    [0.016 * S, 0.009 * S], [0.016 * S, 0.022 * S],
    [0.010 * S, 0.026 * S], [0, 0.026 * S]
  ], 6));
  const boltOffsets = [
    [-hw + cut * 1.05, hh - cut * 1.05],
    [hw - cut * 1.05, hh - cut * 1.05],
    [-hw + cut * 1.05, -hh + cut * 1.05],
    [hw - cut * 1.05, -hh + cut * 1.05]
  ];
  for (const [idx, [bx, by]] of boltOffsets.entries()) {
    const bolt = makeMesh(`gauge_mount_bolt_${idx + 1}`, boltGeo, matBrass);
    bolt.rotation.x = Math.PI * 0.5;
    bolt.position.set(bx, L.dialCenterY - 0.035 * S + by, L.plateD - 0.004 * S);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 2. Main Cylindrical Pressure Drum & Stepped Bezel
  const radialSeg = lodSeg(28, 16);
  const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rDrum * 0.90, 0],
    [L.rDrum * 0.94, 0.018 * S],
    [L.rDrum * 1.00, 0.026 * S],
    [L.rDrum * 1.00, L.drumD * 0.42],
    [L.rDrum * 0.96, L.drumD * 0.48],
    [L.rDrum * 0.96, L.drumD * 0.62],
    [L.rDrum * 1.02, L.drumD * 0.68],
    [L.rDrum * 1.02, L.drumD],
    [L.rDial, L.drumD],
    [L.rDial, L.drumD - 0.012 * S],
    [0, L.drumD - 0.012 * S]
  ], radialSeg));
  const drumMesh = markNamedPart(makeMesh('gauge_drum_body', drumGeo, matHousing));
  drumMesh.rotation.x = Math.PI * 0.5;
  drumMesh.position.set(0, L.dialCenterY, L.drumBackZ);
  animGroup.add(drumMesh);
  drumGeo.dispose();

  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rDial * 0.97, 0],
    [L.rBezel, 0],
    [L.rBezel * 1.02, L.bezelD * 0.35],
    [L.rBezel * 0.98, L.bezelD * 0.82],
    [L.rDial * 1.01, L.bezelD],
    [L.rDial * 0.97, L.bezelD * 0.85],
    [L.rDial * 0.97, 0]
  ], radialSeg));
  const bezelMesh = markNamedPart(makeMesh('gauge_bezel_ring', bezelGeo, matBrass));
  bezelMesh.rotation.x = Math.PI * 0.5;
  bezelMesh.position.set(0, L.dialCenterY, L.drumFrontZ - 0.008 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const bezelRivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i * 60 + 30) * Math.PI / 180;
    const rPos = (L.rDial + L.rBezel) * 0.50;
    const riv = makeMesh(`bezel_rivet_${i + 1}`, bezelRivetGeo, matIron);
    riv.position.set(Math.cos(ang) * rPos, L.dialCenterY + Math.sin(ang) * rPos, L.drumFrontZ + L.bezelD * 0.68);
    animGroup.add(riv);
  }
  bezelRivetGeo.dispose();

  // 3. Recessed Circular Dial Plate & 512px Calibrated Decal
  const dialDiskGeo = makeLatheProfile([
    [0, 0], [L.rDial * 0.98, 0], [L.rDial * 0.98, 0.010 * S], [0, 0.010 * S]
  ], radialSeg);
  const dialDisk = markNamedPart(makeMesh('gauge_dial_plate', dialDiskGeo, matIron));
  dialDisk.rotation.x = Math.PI * 0.5;
  dialDisk.position.set(0, L.dialCenterY, L.dialFaceZ - 0.008 * S);
  animGroup.add(dialDisk);
  dialDiskGeo.dispose();

  const decalDiam = L.rDial * 2 * 0.90;
  mountSurfaceDecal('gauge_dial_decal', dialDisk, matDialDecal, [decalDiam, decalDiam], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Articulated Pressure Needle (Zeroed Pivot + Offset Sink)
  const needlePivot = markNamedPart(mountPivotAtLocal('needle_pivot', animGroup, [0, L.dialCenterY, L.needleZ], {
    role: 'dial_needle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-135, 135] },
    defaultOpenRatio: pressureLevel
  }));
  const needleAngleZ = (130 - pressureLevel * 260) * Math.PI / 180;
  const needleOffset = makeOffsetGroup(needlePivot, 'needle_offset', { rot: [0, 0, needleAngleZ] });

  const needleLen = L.rDial * 0.78;
  const needleTail = L.rDial * 0.24;
  const needleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, needleLen],
    [0.012 * S, 0.010 * S],
    [0.016 * S, -needleTail],
    [0, -needleTail * 1.18],
    [-0.016 * S, -needleTail],
    [-0.012 * S, 0.010 * S]
  ], 0.008 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }));
  const needleMesh = markNamedPart(makeMesh('gauge_needle', needleGeo, matGrip));
  needleMesh.position.set(0, 0, 0);
  needleOffset.add(needleMesh);
  needleGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.026 * S, 0.010 * S], [0.018 * S, 0.018 * S], [0, 0.020 * S]
  ], 14);
  const needleCap = makeMesh('gauge_needle_cap', capGeo, matBrass);
  needleCap.rotation.x = Math.PI * 0.5;
  needleCap.position.set(0, 0, 0.002 * S);
  needleOffset.add(needleCap);
  capGeo.dispose();

  // 5. Domed Protective Glass Lens
  const glassGeo = makeLatheProfile([
    [L.rDial * 0.99, 0],
    [L.rDial * 0.96, 0.014 * S],
    [L.rDial * 0.80, 0.030 * S],
    [L.rDial * 0.48, 0.042 * S],
    [0, 0.046 * S]
  ], radialSeg);
  const glassMesh = markNamedPart(makeMesh('gauge_glass_dome', glassGeo, matGlass, false));
  glassMesh.rotation.x = Math.PI * 0.5;
  glassMesh.position.set(0, L.dialCenterY, L.glassBaseZ);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 6. Bottom Intake Manifold, Wall-Return Pipe & Hazard Stencil
  const manifoldGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.manifoldW, L.manifoldH, L.manifoldD, 0.016 * S, 2, 2.5));
  const manifoldMesh = markNamedPart(makeMesh('gauge_manifold_block', manifoldGeo, matIron));
  manifoldMesh.position.set(0, L.manifoldY, L.plateD + L.manifoldD * 0.5 - 0.012 * S);
  animGroup.add(manifoldMesh);
  manifoldGeo.dispose();

  const stencilPlateGeo = makeRoundedBox(L.manifoldW * 0.78, L.manifoldH * 0.62, 0.014 * S, 0.004 * S, 1, 2.8);
  const stencilPlate = makeMesh('gauge_hazard_plate', stencilPlateGeo, matHousing);
  stencilPlate.position.set(0, L.manifoldY, L.plateD + L.manifoldD - 0.008 * S);
  animGroup.add(stencilPlate);
  stencilPlateGeo.dispose();

  mountSurfaceDecal('gauge_hazard_decal', stencilPlate, matHazardDecal, [L.manifoldW * 0.72, L.manifoldH * 0.54], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rPipe * 1.48, 0], [L.rPipe * 1.48, 0.022 * S],
    [L.rPipe * 1.24, 0.028 * S], [L.rPipe * 1.24, 0.068 * S],
    [L.rPipe * 1.44, 0.072 * S], [L.rPipe * 1.44, 0.095 * S], [0, 0.095 * S]
  ], 12));
  const neckCollar = makeMesh('gauge_neck_collar', neckCollarGeo, matBrass);
  neckCollar.position.set(0, L.manifoldY + L.manifoldH * 0.38, L.drumBackZ + L.drumD * 0.42);
  animGroup.add(neckCollar);
  neckCollarGeo.dispose();

  const intakePipeGeo = makeTaperedTube([
    [0, L.manifoldY - L.manifoldH * 0.35, L.plateD + L.manifoldD * 0.45],
    [0, L.pipeBotY + 0.03 * S, L.plateD + L.manifoldD * 0.45],
    [0, L.pipeBotY + 0.01 * S, L.plateD * 0.65],
    [0, L.pipeBotY + 0.01 * S, 0.008 * S]
  ], L.rPipe, 14, 10);
  const intakePipe = markNamedPart(makeMesh('intake_pipe_main', intakePipeGeo, matBrass));
  animGroup.add(intakePipe);
  intakePipeGeo.dispose();

  const wallFlangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rPipe * 1.75, 0], [L.rPipe * 1.75, 0.016 * S],
    [L.rPipe * 1.35, 0.022 * S], [L.rPipe * 1.35, 0.036 * S], [0, 0.036 * S]
  ], 12));
  const botFlange = makeMesh('intake_wall_flange', wallFlangeGeo, matIron);
  botFlange.rotation.x = Math.PI * 0.5;
  botFlange.position.set(0, L.pipeBotY + 0.01 * S, 0);
  animGroup.add(botFlange);
  wallFlangeGeo.dispose();

  // 7. Dual Status Indicator LEDs on Backplate Shoulders
  const ledBezelGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.024 * S, 0.014 * S], [0.018 * S, 0.020 * S], [0, 0.020 * S]
  ], 12);
  const ledDomeGeo = new THREE.SphereGeometry(0.015 * S, 10, 8);
  for (const [tag, sx, matLed] of [['safe', -1, matSafeLed], ['warn', 1, matAlertCore]]) {
    const lx = sx * (L.plateW * 0.34);
    const ly = L.manifoldY + 0.012 * S;
    const lBez = makeMesh(`status_led_bezel_${tag}`, ledBezelGeo, matBrass);
    lBez.rotation.x = Math.PI * 0.5;
    lBez.position.set(lx, ly, L.plateD - 0.004 * S);
    animGroup.add(lBez);

    const lDome = makeMesh(`status_led_${tag}`, ledDomeGeo, matLed, false);
    lDome.position.set(lx, ly, L.plateD + 0.014 * S);
    animGroup.add(lDome);
  }
  ledBezelGeo.dispose();
  ledDomeGeo.dispose();

  // 8. Emergency Depressurize Lever (Mandatory hinge_mechanism lever_pivot)
  const leverBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.13 * S, 0.088 * S, 0.012 * S, 2, 2.5));
  const leverBox = markNamedPart(makeMesh('lever_housing', leverBoxGeo, matHousing));
  leverBox.position.set(L.leverX - 0.016 * S, L.leverY, L.leverZ - 0.010 * S);
  animGroup.add(leverBox);
  leverBoxGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverX + 0.022 * S, L.leverY, L.leverZ], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 65] },
    defaultOpenRatio: pressureLevel
  }));
  const leverPitchX = (-0.78 + pressureLevel * 1.56);
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [leverPitchX, 0, 0] });

  const leverHubGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.028 * S, 0.022 * S], [0.020 * S, 0.030 * S], [0, 0.030 * S]
  ], 12);
  const leverHub = makeMesh('lever_hub', leverHubGeo, matBrass);
  leverHub.rotation.z = -Math.PI * 0.5;
  leverHub.position.set(-0.008 * S, 0, 0);
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  const leverArmGeo = makeTaperedTube([
    [0.010 * S, 0, 0],
    [0.024 * S, 0.095 * S, 0.022 * S],
    [0.028 * S, 0.185 * S, 0.038 * S]
  ], [0.014 * S, 0.012 * S, 0.011 * S], 10, 8);
  const leverArm = markNamedPart(makeMesh('lever_arm', leverArmGeo, matBrass));
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const gripGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.044 * S], [0.018 * S, -0.044 * S], [0.022 * S, -0.034 * S],
    [0.020 * S, -0.012 * S], [0.023 * S, 0], [0.020 * S, 0.012 * S],
    [0.022 * S, 0.034 * S], [0.018 * S, 0.044 * S], [0, 0.044 * S]
  ], 12));
  const leverGrip = markNamedPart(makeMesh('lever_grip', gripGeo, matGrip));
  leverGrip.rotation.z = -Math.PI * 0.5;
  leverGrip.position.set(0.028 * S, 0.192 * S, 0.038 * S);
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  // 9. Structure Tier: Top Armored Warning Strobe Beacon
  if (hasBeacon) {
    const riserGeo = makeTaperedTube([
      [0, L.dialCenterY + L.rDrum * 0.88, L.drumBackZ + L.drumD * 0.42],
      [0, L.beaconBaseY + 0.012 * S, L.beaconZ]
    ], 0.022 * S, 8, 8);
    const beaconRiser = makeMesh('beacon_conduit_riser', riserGeo, matBrass);
    animGroup.add(beaconRiser);
    riserGeo.dispose();

    const beaconBracket = makeStrutBetween(
      'beacon_wall_bracket',
      [0, L.beaconBaseY + 0.010 * S, 0.008 * S],
      [0, L.beaconBaseY + 0.010 * S, L.beaconZ],
      0.016 * S,
      matIron,
      { embed: 0.008 * S, parent: animGroup }
    );
    beaconBracket.name = 'beacon_wall_bracket';

    const beaconBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rBeacon * 1.18, 0], [L.rBeacon * 1.18, 0.026 * S],
      [L.rBeacon * 1.05, 0.036 * S], [L.rBeacon * 1.05, 0.048 * S], [0, 0.048 * S]
    ], 16));
    const beaconBase = markNamedPart(makeMesh('beacon_base', beaconBaseGeo, matIron));
    beaconBase.position.set(0, L.beaconBaseY, L.beaconZ);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.beaconBaseY + 0.088 * S, L.beaconZ], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: isHighPressure ? 60 : 18, spinAxis: 'y' }
    }));
    const bulbGeo = makeLatheProfile([
      [0, -0.028 * S], [L.rBeacon * 0.44, -0.024 * S], [L.rBeacon * 0.50, 0.005 * S],
      [L.rBeacon * 0.38, 0.032 * S], [0, 0.042 * S]
    ], 12);
    const beaconCore = makeMesh('beacon_core_bulb', bulbGeo, matAlertCore, false);
    corePivot.add(beaconCore);
    bulbGeo.dispose();

    const lensGeo = makeLatheProfile([
      [L.rBeacon * 0.94, 0], [L.rBeacon * 0.96, 0.055 * S],
      [L.rBeacon * 0.80, 0.095 * S], [L.rBeacon * 0.46, 0.115 * S], [0, 0.120 * S]
    ], 16);
    const beaconLens = markNamedPart(makeMesh('beacon_lens', lensGeo, matBeaconLens, false));
    beaconLens.position.set(0, L.beaconBaseY + 0.042 * S, L.beaconZ);
    animGroup.add(beaconLens);
    lensGeo.dispose();

    const cageCapGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 0.56, 0], [L.rBeacon * 0.52, 0.014 * S], [0, 0.016 * S]
    ], 12);
    const cageCap = makeMesh('beacon_cage_cap', cageCapGeo, matIron);
    cageCap.position.set(0, L.beaconBaseY + 0.160 * S, L.beaconZ);
    animGroup.add(cageCap);
    cageCapGeo.dispose();

    for (let c = 0; c < 4; c++) {
      const ang = (c * 90 + 45) * Math.PI / 180;
      const rB = L.rBeacon * 1.06;
      const rT = L.rBeacon * 0.48;
      makeStrutBetween(
        `beacon_cage_bar_${c + 1}`,
        [Math.cos(ang) * rB, L.beaconBaseY + 0.036 * S, L.beaconZ + Math.sin(ang) * rB],
        [Math.cos(ang) * rT, L.beaconBaseY + 0.164 * S, L.beaconZ + Math.sin(ang) * rT],
        0.0055 * S,
        matIron,
        { embed: 0.006 * S, parent: animGroup }
      );
    }
  }

  // 10. Structure Tier: Left Bypass Bleed Pipe & Articulated Handwheel
  if (hasBypass) {
    const bypassPipeGeo = makeTaperedTube([
      [-L.rDrum * 0.88, L.dialCenterY - 0.02 * S, L.drumBackZ + L.drumD * 0.45],
      [L.bypassX, L.dialCenterY - 0.04 * S, L.bypassZ],
      [L.bypassX, L.bypassY, L.bypassZ],
      [-L.manifoldW * 0.42, L.manifoldY, L.bypassZ]
    ], 0.020 * S, 16, 8);
    const bypassPipe = markNamedPart(makeMesh('bypass_bleed_pipe', bypassPipeGeo, matBrass));
    animGroup.add(bypassPipe);
    bypassPipeGeo.dispose();

    const valveBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.036 * S, 0], [0.036 * S, 0.044 * S],
      [0.024 * S, 0.052 * S], [0.024 * S, 0.072 * S], [0, 0.072 * S]
    ], 10));
    const valveBody = markNamedPart(makeMesh('bypass_valve_body', valveBodyGeo, matIron));
    valveBody.rotation.x = Math.PI * 0.5;
    valveBody.position.set(L.bypassX, L.bypassY, L.bypassZ - 0.010 * S);
    animGroup.add(valveBody);
    valveBodyGeo.dispose();

    const wheelPivot = markNamedPart(mountPivotAtLocal('valve_wheel_pivot', animGroup, [L.bypassX, L.bypassY, L.bypassZ + 0.068 * S], {
      role: 'valve_wheel',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-360, 360] }
    }));
    const wheelOffset = makeOffsetGroup(wheelPivot, 'valve_wheel_offset', { rot: [0, 0, pressureLevel * 1.8] });

    const rimGeo = new THREE.TorusGeometry(L.rWheel, 0.013 * S, 10, 18);
    const wheelRim = markNamedPart(makeMesh('valve_wheel_rim', rimGeo, matGrip));
    wheelOffset.add(wheelRim);
    rimGeo.dispose();

    const wheelNutGeo = makeLatheProfile([
      [0, -0.014 * S], [0.020 * S, -0.014 * S], [0.020 * S, 0.014 * S], [0, 0.016 * S]
    ], 6);
    const wheelNut = makeMesh('valve_wheel_hub', wheelNutGeo, matBrass);
    wheelNut.rotation.x = Math.PI * 0.5;
    wheelOffset.add(wheelNut);
    wheelNutGeo.dispose();

    for (let sp = 0; sp < 4; sp++) {
      const ang = (sp * 90 + 45) * Math.PI / 180;
      makeStrutBetween(
        `valve_wheel_spoke_${sp + 1}`,
        [0, 0, 0],
        [Math.cos(ang) * L.rWheel, Math.sin(ang) * L.rWheel, 0],
        0.008 * S,
        matBrass,
        { embed: 0.008 * S, parent: wheelOffset }
      );
    }
  }

  // 11. Standard Sockets & Analytical Collider
  addSocket('port_bottom', animGroup, [0, L.pipeBotY, L.plateD * 0.4], [Math.PI * 0.5, 0, 0], {
    accepts: ['pipe_port'],
    provides: 'pipe_port'
  });
  addSocket('vfx_status', animGroup, [0, hasBeacon ? L.beaconBaseY + 0.18 * S : L.dialCenterY + L.rDrum + 0.04 * S, L.beaconZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, L.dialCenterY - 0.035 * S, 0], [0, Math.PI, 0], {
    provides: 'prop_small'
  });

  addAutoCollider(animGroup, {
    name: 'col_airlock_gauge',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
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