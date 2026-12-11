// Asset: banjo_barometer | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Antique wall-mounted wheel barometer with swan-neck pediment, articulated dial pointer,
// recessed thermometer, hygrometer, spirit level, and rear brass inspection hardware.

export const meta = {
  id: 'banjo_barometer',
  name: 'Antique Banjo Barometer',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'interactive_gauge', 'customizable_colorway'],
  sceneTags: ['barometer', 'antique', 'weather', 'instrument', 'wall_prop', 'retro', 'brass'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 34, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall-mounting anchor flush with back plate for hanging on walls or panels',
    vfx_status: 'Front main dial center for subtle weather or status indicator effects'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mahogany_brass',
      options: ['mahogany_brass', 'ebony_silver', 'walnut_verdigris']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    pedimentStyle: {
      type: 'select',
      group: 'structure',
      default: 'swan_neck',
      options: ['swan_neck', 'arched_crown', 'minimal_cap']
    },
    hasSecondaryGauges: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pressureReading: {
      type: 'number',
      group: 'state',
      default: 0.65,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Georgian Mahogany Hero',
      values: { colorway: 'mahogany_brass', accentColor: '', scale: 1.0, pedimentStyle: 'swan_neck', hasSecondaryGauges: true, pressureReading: 0.65, nightMode: false }
    },
    compact_min: {
      label: 'Compact Cabin Barometer',
      values: { colorway: 'walnut_verdigris', accentColor: '', scale: 0.78, pedimentStyle: 'minimal_cap', hasSecondaryGauges: false, pressureReading: 0.20, nightMode: false }
    },
    grand_max: {
      label: 'Grand Observatory Wheel',
      values: { colorway: 'mahogany_brass', accentColor: '#FFCA3A', scale: 1.25, pedimentStyle: 'swan_neck', hasSecondaryGauges: true, pressureReading: 0.85, nightMode: false }
    },
    night_or_state: {
      label: 'Storm Watch Night Dial',
      values: { colorway: 'ebony_silver', accentColor: '#00E5FF', scale: 1.05, pedimentStyle: 'arched_crown', hasSecondaryGauges: true, pressureReading: 0.12, nightMode: true }
    },
    alt_silhouette: {
      label: 'Arched Minimalist Ebony',
      values: { colorway: 'ebony_silver', accentColor: '#FF9E2C', scale: 0.95, pedimentStyle: 'arched_crown', hasSecondaryGauges: false, pressureReading: 0.50, nightMode: false }
    }
  },
  relatedAssets: [
    'brass_ship_chronometer',
    'antique_wall_pendulum_clock',
    'brass_anemometer_station',
    'victorian_storm_glass'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mahogany_brass', 'ebony_silver', 'walnut_verdigris'], 'mahogany_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);
  const pedimentStyle = pick(options.pedimentStyle, ['swan_neck', 'arched_crown', 'minimal_cap'], 'swan_neck');
  const hasSecondaryGauges = options.hasSecondaryGauges !== undefined ? Boolean(options.hasSecondaryGauges) : true;
  const pressureReading = clamp(options.pressureReading, 0.0, 1.0, 0.65);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, scale: scaleVal, pedimentStyle, hasSecondaryGauges, pressureReading, nightMode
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
    mahogany_brass:   { wood: '#6E3622', inlay: '#9C6B3F', metal: '#D4A24C', steel: '#2E3642', dial: '#F3EAD8', fluid: '#C93B4B', glow: '#FF9E2C' },
    ebony_silver:     { wood: '#302C2E', inlay: '#5A555C', metal: '#B8C4D0', steel: '#1E2530', dial: '#EBF0F5', fluid: '#2F6FD6', glow: '#00E5FF' },
    walnut_verdigris: { wood: '#7D5434', inlay: '#5C7C6B', metal: '#B9985A', steel: '#333C45', dial: '#EFE6D2', fluid: '#3B8C5A', glow: '#56E39F' }
  };
  const pal = PALETTES[colorway] || PALETTES.mahogany_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const caseH = 0.94 * S;
  const caseD = 0.056 * S;
  const frontZ = caseD * 0.5;
  const backZ = -caseD * 0.5;
  const rDrum = 0.152 * S;
  const rBezel = 0.130 * S;
  const rDial = 0.108 * S;
  const dialY = 0.315 * S;
  const dialFaceZ = frontZ + 0.014 * S;
  const knobY = 0.150 * S;
  const levelY = 0.088 * S;
  const levelW = 0.106 * S;
  const levelH = 0.036 * S;
  const levelD = 0.024 * S;
  const thermY = 0.595 * S;
  const thermW = 0.072 * S;
  const thermH = 0.196 * S;
  const thermD = 0.032 * S;
  const hygroY = 0.768 * S;
  const rHygroBezel = 0.042 * S;
  const rHygroDial = 0.033 * S;
  const crownTopY = 0.848 * S;
  const neckHalfW = 0.056 * S;

  const L = strictLayout({
    S, caseH, caseD, frontZ, backZ,
    rDrum, rBezel, rDial, dialY, dialFaceZ,
    knobY, levelY, levelW, levelH, levelD,
    thermY, thermW, thermH, thermD,
    hygroY, rHygroBezel, rHygroDial, crownTopY, neckHalfW
  });

  const matWood = makeMat('mat_barometer_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matInlay = makeMat('mat_barometer_inlay', 'secondary_trim', {
    color: pal.inlay,
    roughness: 0.64,
    metalness: 0.06,
    microTexture: true,
    microKind: 'wood'
  });
  const matMetal = makeMat('mat_barometer_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_barometer_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.30,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matDialBase = makeMat('mat_barometer_dial_base', 'primary_surface', {
    color: pal.dial,
    roughness: 0.44,
    metalness: 0.08
  });
  const matGlass = makeMat('mat_barometer_glass', 'glass_clear', {
    color: '#D8F1FF',
    roughness: 0.10,
    metalness: 0.14,
    transparent: true,
    opacity: 0.24,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matFluid = makeMat('mat_barometer_fluid', 'emissive_core', {
    color: pal.fluid,
    roughness: 0.14,
    metalness: 0.12,
    emissive: pal.fluid,
    emissiveIntensity: nightMode ? 0.95 : 0.14,
    dayEmissive: pal.fluid,
    dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });
  const matGlowRing = makeMat('mat_barometer_glow_ring', 'emissive_core', {
    color: glowHex,
    roughness: 0.20,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.25 : 0.08,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_barometer_wood) matByName.mat_barometer_wood.color.set(p.wood);
    if (matByName.mat_barometer_inlay) matByName.mat_barometer_inlay.color.set(p.inlay);
    if (matByName.mat_barometer_metal) matByName.mat_barometer_metal.color.set(p.metal);
    if (matByName.mat_barometer_steel) matByName.mat_barometer_steel.color.set(p.steel);
    if (matByName.mat_barometer_dial_base) matByName.mat_barometer_dial_base.color.set(p.dial);
    if (matByName.mat_barometer_fluid) {
      matByName.mat_barometer_fluid.color.set(p.fluid);
      setDayEmissive(matByName.mat_barometer_fluid, p.fluid, 0.14);
      setNightEmissive(matByName.mat_barometer_fluid, gHex, 0.95);
    }
    if (matByName.mat_barometer_glow_ring) {
      matByName.mat_barometer_glow_ring.color.set(gHex);
      setDayEmissive(matByName.mat_barometer_glow_ring, gHex, 0.08);
      setNightEmissive(matByName.mat_barometer_glow_ring, gHex, 1.25);
    }
  });

  // Helper-free inline Banjo Silhouette 2D profile (symmetric right-to-left loop)
  const halfProfile = [
    [0.000, 0.018],
    [0.042, 0.032],
    [0.072, 0.068],
    [0.076, 0.118],
    [0.088, 0.162],
    [0.126, 0.212],
    [0.150, 0.268],
    [0.156, 0.315],
    [0.150, 0.365],
    [0.124, 0.420],
    [0.082, 0.465],
    [0.060, 0.505],
    [0.056, 0.595],
    [0.058, 0.695],
    [0.064, 0.768],
    [0.058, 0.822],
    [0.046, 0.848],
    [0.000, 0.854]
  ];
  const casePts = [];
  const backRimPts = [];
  for (let i = 0; i < halfProfile.length; i++) {
    const [px, py] = halfProfile[i];
    casePts.push([px * S, py * S]);
    const expandX = px > 0 ? (px + 0.010) * S : 0;
    const expandY = i === 0 ? (py - 0.010) * S : (i === halfProfile.length - 1 ? (py + 0.008) * S : py * S);
    backRimPts.push([expandX, expandY]);
  }
  for (let i = halfProfile.length - 2; i >= 1; i--) {
    const [px, py] = halfProfile[i];
    casePts.push([-px * S, py * S]);
    backRimPts.push([-(px + 0.010) * S, py * S]);
  }

  const caseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(casePts, L.caseD, 0.008 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2, smoothBevel: true
  }));
  const caseMesh = markNamedPart(makeMesh('barometer_case_body', caseGeo, matWood));
  caseMesh.position.set(0, 0, 0);
  animGroup.add(caseMesh);
  caseGeo.dispose();

  const backRimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(backRimPts, 0.022 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2, smoothBevel: true
  }));
  const backRimMesh = markNamedPart(makeMesh('barometer_back_molding', backRimGeo, matInlay));
  backRimMesh.position.set(0, 0, L.backZ + 0.001 * S);
  animGroup.add(backRimMesh);
  backRimGeo.dispose();

  // Front decorative stringing inlay collar around neck waist
  const neckCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.neckHalfW * 2.08, 0.018 * S, L.caseD + 0.012 * S, 0.005 * S, 2, 2.4));
  const neckCollarLower = makeMesh('barometer_waist_molding', neckCollarGeo, matInlay);
  neckCollarLower.position.set(0, 0.482 * S, 0);
  animGroup.add(neckCollarLower);
  const neckCollarUpper = makeMesh('barometer_crown_molding', neckCollarGeo, matInlay);
  neckCollarUpper.position.set(0, 0.712 * S, 0);
  animGroup.add(neckCollarUpper);
  neckCollarGeo.dispose();

  // ---- Main Barometer Dial Assembly ----
  const discPts = [];
  const discSeg = lodSeg(28, 18);
  for (let i = 0; i < discSeg; i++) {
    const a = (i / discSeg) * Math.PI * 2;
    discPts.push([Math.cos(a) * L.rDial, Math.sin(a) * L.rDial]);
  }
  const dialPlateGeo = makeBeveledExtrude(discPts, 0.012 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 });
  const dialPlateMesh = markNamedPart(makeMesh('barometer_main_dial_plate', dialPlateGeo, matDialBase));
  dialPlateMesh.position.set(0, L.dialY, L.frontZ + 0.008 * S);
  animGroup.add(dialPlateMesh);
  dialPlateGeo.dispose();

  const matMainDialDecal = makeCanvasDecal('mat_barometer_main_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.48;
    const grad = ctx2d.createRadialGradient(cx, cy, r * 0.08, cx, cy, r);
    grad.addColorStop(0, '#FFFDF7');
    grad.addColorStop(0.76, '#F2E7D0');
    grad.addColorStop(1, '#D7C4A2');
    ctx2d.fillStyle = grad;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#2B241B';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.92, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#8C6A36';
    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, 0, Math.PI * 2);
    ctx2d.stroke();

    // Degree tick marks across top 260 degrees
    for (let i = 0; i <= 40; i++) {
      const frac = i / 40;
      const ang = (-220 + frac * 260) * (Math.PI / 180);
      const isMajor = i % 5 === 0;
      const r0 = r * (isMajor ? 0.78 : 0.84);
      const r1 = r * 0.91;
      ctx2d.strokeStyle = '#2B241B';
      ctx2d.lineWidth = isMajor ? 3.5 : 1.8;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
      ctx2d.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
      ctx2d.stroke();
    }

    // Center compass rose
    ctx2d.fillStyle = '#B8893D';
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const len = i % 2 === 0 ? r * 0.24 : r * 0.15;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + Math.cos(a - 0.16) * (r * 0.06), cy + Math.sin(a - 0.16) * (r * 0.06));
      ctx2d.lineTo(cx + Math.cos(a) * len, cy + Math.sin(a) * len);
      ctx2d.lineTo(cx + Math.cos(a + 0.16) * (r * 0.06), cy + Math.sin(a + 0.16) * (r * 0.06));
      ctx2d.closePath();
      ctx2d.fill();
    }

    ctx2d.fillStyle = '#241D15';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 24px Georgia, serif';
    ctx2d.fillText('CHANGE', cx, cy - r * 0.58, 150);
    ctx2d.font = 'bold 20px Georgia, serif';
    ctx2d.fillText('RAIN', cx - r * 0.44, cy - r * 0.30, 110);
    ctx2d.fillText('FAIR', cx + r * 0.44, cy - r * 0.30, 110);
    ctx2d.font = 'bold 18px Georgia, serif';
    ctx2d.fillText('STORMY', cx - r * 0.48, cy + r * 0.18, 110);
    ctx2d.fillText('VERY DRY', cx + r * 0.46, cy + r * 0.18, 110);
    ctx2d.font = 'bold 19px Georgia, serif';
    ctx2d.fillText('BAROMETER', cx, cy + r * 0.44, 170);
    ctx2d.font = '15px Georgia, serif';
    ctx2d.fillText('LONDON · 1824', cx, cy + r * 0.62, 160);
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.42, metalness: 0.06 });

  mountSurfaceDecal('barometer_main_dial_face', dialPlateMesh, matMainDialDecal, [L.rDial * 1.84, L.rDial * 1.84], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Main brass bezel (watertight lathe ring)
  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rDial * 0.96, 0.000],
    [L.rBezel * 1.02, 0.000],
    [L.rBezel * 1.05, 0.008 * S],
    [L.rBezel * 0.98, 0.024 * S],
    [L.rBezel * 0.92, 0.036 * S],
    [L.rDial * 0.96, 0.036 * S],
    [L.rDial * 0.94, 0.020 * S],
    [L.rDial * 0.96, 0.000]
  ], lodSeg(32, 20), null, 38));
  const mainBezel = markNamedPart(makeMesh('barometer_main_bezel', bezelGeo, matMetal));
  mainBezel.rotation.x = Math.PI * 0.5;
  mainBezel.position.set(0, L.dialY, L.frontZ - 0.004 * S);
  animGroup.add(mainBezel);
  bezelGeo.dispose();

  // Localized night-mode backlight ring tucked inside bezel inner rim
  const glowRingMesh = makeMesh('barometer_dial_backlight_ring', new THREE.TorusGeometry(L.rDial * 0.95, 0.0042 * S, 8, lodSeg(28, 18)), matGlowRing, false);
  glowRingMesh.position.set(0, L.dialY, L.dialFaceZ + 0.014 * S);
  animGroup.add(glowRingMesh);

  // Articulated barometer pointer needle (zeroed pivot + offset group)
  const pointerAngleRad = (0.5 - pressureReading) * 2.25;
  const pointerPivot = markNamedPart(mountPivotAtLocal('pointer_pivot', animGroup, [0, L.dialY, L.dialFaceZ + 0.011 * S], {
    role: 'barometer_needle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-135, 135] }
  }));
  const pointerOffset = makeOffsetGroup(pointerPivot, 'pointer_reading_offset', { rot: [0, 0, pointerAngleRad] });
  const needleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.005 * S, -0.026 * S],
    [0.005 * S, -0.026 * S],
    [0.007 * S, 0.000],
    [0.003 * S, L.rDial * 0.72],
    [0.009 * S, L.rDial * 0.74],
    [0.000, L.rDial * 0.88],
    [-0.009 * S, L.rDial * 0.74],
    [-0.003 * S, L.rDial * 0.72],
    [-0.007 * S, 0.000]
  ], 0.0038 * S, 0.0008 * S, { axis: 'z', bevelSegments: 1 }));
  const needleMesh = markNamedPart(makeMesh('barometer_pointer_hand', needleGeo, matSteel));
  pointerOffset.add(needleMesh);
  needleGeo.dispose();

  // Brass reference set-hand (stepped forward in Z to prevent Z-fighting)
  const setHandPivot = markNamedPart(mountPivotAtLocal('set_hand_pivot', animGroup, [0, L.dialY, L.dialFaceZ + 0.017 * S], {
    role: 'reference_hand',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-135, 135] }
  }));
  const setHandOffset = makeOffsetGroup(setHandPivot, 'set_hand_offset', { rot: [0, 0, (0.5 - clamp(pressureReading - 0.08, 0, 1, 0.5)) * 2.25] });
  const setNeedleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.003 * S, -0.016 * S],
    [0.003 * S, -0.016 * S],
    [0.0022 * S, L.rDial * 0.78],
    [0.000, L.rDial * 0.84],
    [-0.0022 * S, L.rDial * 0.78]
  ], 0.0028 * S, 0.0006 * S, { axis: 'z', bevelSegments: 1 }));
  const setNeedleMesh = makeMesh('barometer_set_hand', setNeedleGeo, matMetal);
  setHandOffset.add(setNeedleMesh);
  setNeedleGeo.dispose();

  // Center brass boss nut
  const hubCapGeo = makeLatheProfile([
    [0.000, 0.000],
    [0.014 * S, 0.000],
    [0.013 * S, 0.008 * S],
    [0.008 * S, 0.014 * S],
    [0.000, 0.016 * S]
  ], 14);
  const hubCap = makeMesh('barometer_dial_center_cap', hubCapGeo, matMetal);
  hubCap.rotation.x = Math.PI * 0.5;
  hubCap.position.set(0, L.dialY, L.dialFaceZ + 0.008 * S);
  animGroup.add(hubCap);
  hubCapGeo.dispose();

  // Domed front glass lens over main dial (watertight lathe dome, clear of needles)
  const mainGlassGeo = makeLatheProfile([
    [0.000, 0.000],
    [L.rDial * 0.96, 0.000],
    [L.rDial * 0.96, 0.003 * S],
    [L.rDial * 0.70, 0.010 * S],
    [L.rDial * 0.35, 0.014 * S],
    [0.000, 0.0155 * S]
  ], lodSeg(28, 18));
  const mainGlass = markNamedPart(makeMesh('barometer_main_glass', mainGlassGeo, matGlass, false));
  mainGlass.rotation.x = Math.PI * 0.5;
  mainGlass.position.set(0, L.dialY, L.frontZ + 0.030 * S);
  animGroup.add(mainGlass);
  mainGlassGeo.dispose();

  // Brass setting knob below main dial
  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0.000, 0.000],
    [0.018 * S, 0.000],
    [0.017 * S, 0.006 * S],
    [0.008 * S, 0.010 * S],
    [0.008 * S, 0.020 * S],
    [0.015 * S, 0.024 * S],
    [0.015 * S, 0.034 * S],
    [0.011 * S, 0.038 * S],
    [0.000, 0.039 * S]
  ], 16));
  const setKnob = markNamedPart(makeMesh('barometer_setting_knob', knobGeo, matMetal));
  setKnob.rotation.x = Math.PI * 0.5;
  setKnob.position.set(0, L.knobY, L.frontZ - 0.004 * S);
  animGroup.add(setKnob);
  knobGeo.dispose();

  // ---- Recessed Thermometer Box (Middle Neck) ----
  const thermFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.thermW, L.thermH, L.thermD, 0.010 * S, 0.018 * S, 0.004 * S, { upAxis: '+z' }
  ));
  const thermFrame = markNamedPart(makeMesh('barometer_thermometer_box', thermFrameGeo, matInlay));
  thermFrame.position.set(0, L.thermY, L.frontZ + 0.010 * S);
  animGroup.add(thermFrame);
  thermFrameGeo.dispose();

  const thermPlateGeo = makeRoundedBox(L.thermW - 0.022 * S, L.thermH - 0.022 * S, 0.004 * S, 0.0015 * S, 1, 2.5);
  const thermPlate = makeMesh('barometer_thermometer_scale', thermPlateGeo, matDialBase);
  thermPlate.position.set(0, L.thermY, L.frontZ + 0.011 * S);
  animGroup.add(thermPlate);
  thermPlateGeo.dispose();

  const matThermDecal = makeCanvasDecal('mat_barometer_therm_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F3EAD8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E5128';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);

    ctx2d.fillStyle = '#241D15';
    ctx2d.font = 'bold 20px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('°F    °C', w * 0.5, 34, w - 24);

    const labelsF = ['100', '80', '60', '40', '20'];
    const labelsC = ['38', '27', '16', '4', '-7'];
    ctx2d.font = 'bold 18px Georgia, serif';
    for (let i = 0; i < 5; i++) {
      const y = 74 + i * 76;
      ctx2d.strokeStyle = '#2B241B';
      ctx2d.lineWidth = 3;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.28, y);
      ctx2d.lineTo(w * 0.42, y);
      ctx2d.moveTo(w * 0.58, y);
      ctx2d.lineTo(w * 0.72, y);
      ctx2d.stroke();
      ctx2d.textAlign = 'right';
      ctx2d.fillText(labelsF[i], w * 0.26, y + 6, 54);
      ctx2d.textAlign = 'left';
      ctx2d.fillText(labelsC[i], w * 0.74, y + 6, 54);
    }
    ctx2d.strokeStyle = '#9C6B3F';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 50);
    ctx2d.lineTo(w * 0.5, h - 38);
    ctx2d.stroke();
  }, { width: 256, height: 512, transparent: false, roughness: 0.44, metalness: 0.06 });

  mountSurfaceDecal('barometer_thermometer_face', thermPlate, matThermDecal, [L.thermW - 0.024 * S, L.thermH - 0.024 * S], {
    face: '+z',
    surfaceOffset: 0.0042 * S,
    parent: animGroup
  });

  // Thermometer fluid column + bulb + brass clip + front glass
  const fluidFrac = 0.28 + pressureReading * 0.52;
  const colH = (L.thermH - 0.056 * S) * fluidFrac;
  const bulbY = L.thermY - L.thermH * 0.36;
  const thermBulb = makeMesh('barometer_thermometer_bulb', new THREE.SphereGeometry(0.0085 * S, 10, 8), matFluid, false);
  thermBulb.position.set(0, bulbY, L.frontZ + 0.020 * S);
  animGroup.add(thermBulb);

  const thermCol = makeMesh('barometer_thermometer_column', new THREE.CylinderGeometry(0.0028 * S, 0.0028 * S, colH, 8), matFluid, false);
  thermCol.position.set(0, bulbY + colH * 0.5, L.frontZ + 0.020 * S);
  animGroup.add(thermCol);

  const thermTube = makeMesh('barometer_thermometer_tube', new THREE.CylinderGeometry(0.0046 * S, 0.0046 * S, L.thermH - 0.044 * S, 8), matGlass, false);
  thermTube.position.set(0, L.thermY + 0.004 * S, L.frontZ + 0.020 * S);
  animGroup.add(thermTube);

  const clipGeo = makeRoundedBox(0.018 * S, 0.007 * S, 0.010 * S, 0.002 * S, 1, 2.5);
  for (const [ci, cy] of [[1, L.thermY - 0.045 * S], [2, L.thermY + 0.052 * S]]) {
    const clip = makeMesh(`barometer_therm_clip_${ci}`, clipGeo, matMetal);
    clip.position.set(0, cy, L.frontZ + 0.019 * S);
    animGroup.add(clip);
  }
  clipGeo.dispose();

  const thermGlassGeo = makeRoundedBox(L.thermW - 0.018 * S, L.thermH - 0.018 * S, 0.003 * S, 0.001 * S, 1, 2.5);
  const thermGlass = makeMesh('barometer_thermometer_glass', thermGlassGeo, matGlass, false);
  thermGlass.position.set(0, L.thermY, L.frontZ + 0.0255 * S);
  animGroup.add(thermGlass);
  thermGlassGeo.dispose();

  // ---- Secondary Gauges (Upper Hygrometer + Lower Spirit Level) ----
  if (hasSecondaryGauges) {
    // Upper Hygrometer Dial
    const hDiscPts = [];
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2;
      hDiscPts.push([Math.cos(a) * L.rHygroDial, Math.sin(a) * L.rHygroDial]);
    }
    const hygroPlateGeo = makeBeveledExtrude(hDiscPts, 0.008 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 });
    const hygroPlate = markNamedPart(makeMesh('barometer_hygrometer_plate', hygroPlateGeo, matDialBase));
    hygroPlate.position.set(0, L.hygroY, L.frontZ + 0.006 * S);
    animGroup.add(hygroPlate);
    hygroPlateGeo.dispose();

    const matHygroDecal = makeCanvasDecal('mat_barometer_hygro_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const r = w * 0.47;
      ctx2d.fillStyle = '#F5ECD8';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#2B241B';
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#241D15';
      ctx2d.textAlign = 'center';
      ctx2d.font = 'bold 24px Georgia, serif';
      ctx2d.fillText('DAMP', cx - r * 0.36, cy + 6, 86);
      ctx2d.fillText('DRY', cx + r * 0.36, cy + 6, 86);
      ctx2d.font = 'bold 18px Georgia, serif';
      ctx2d.fillText('HYGROMETER', cx, cy - r * 0.42, 160);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.44, metalness: 0.06 });

    mountSurfaceDecal('barometer_hygrometer_face', hygroPlate, matHygroDecal, [L.rHygroDial * 1.82, L.rHygroDial * 1.82], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0042 * S,
      parent: animGroup
    });

    const hygroBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rHygroDial * 0.95, 0.000],
      [L.rHygroBezel, 0.000],
      [L.rHygroBezel * 1.04, 0.006 * S],
      [L.rHygroBezel * 0.94, 0.020 * S],
      [L.rHygroDial * 0.95, 0.020 * S],
      [L.rHygroDial * 0.95, 0.000]
    ], 22));
    const hygroBezel = markNamedPart(makeMesh('barometer_hygrometer_bezel', hygroBezelGeo, matMetal));
    hygroBezel.rotation.x = Math.PI * 0.5;
    hygroBezel.position.set(0, L.hygroY, L.frontZ - 0.003 * S);
    animGroup.add(hygroBezel);
    hygroBezelGeo.dispose();

    const hygroPivot = markNamedPart(mountPivotAtLocal('hygro_pivot', animGroup, [0, L.hygroY, L.frontZ + 0.015 * S], {
      role: 'hygrometer_needle',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-110, 110] }
    }));
    const hygroOffset = makeOffsetGroup(hygroPivot, 'hygro_reading_offset', { rot: [0, 0, (pressureReading - 0.5) * 1.6] });
    const hNeedleGeo = makeRoundedBox(0.0035 * S, L.rHygroDial * 1.15, 0.0025 * S, 0.0008 * S, 1, 2.5);
    const hNeedle = makeMesh('barometer_hygro_needle', hNeedleGeo, matSteel);
    hNeedle.position.set(0, L.rHygroDial * 0.22, 0);
    hygroOffset.add(hNeedle);
    hNeedleGeo.dispose();

    const hygroGlassGeo = makeLatheProfile([
      [0.000, 0.000],
      [L.rHygroDial * 0.95, 0.000],
      [L.rHygroDial * 0.55, 0.006 * S],
      [0.000, 0.008 * S]
    ], 18);
    const hygroGlass = makeMesh('barometer_hygrometer_glass', hygroGlassGeo, matGlass, false);
    hygroGlass.rotation.x = Math.PI * 0.5;
    hygroGlass.position.set(0, L.hygroY, L.frontZ + 0.018 * S);
    animGroup.add(hygroGlass);
    hygroGlassGeo.dispose();

    // Lower Spirit Level Housing
    const levelBoxGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
      L.levelW, L.levelH, L.levelD, 0.007 * S, 0.012 * S, 0.003 * S, { upAxis: '+z' }
    ));
    const levelBox = markNamedPart(makeMesh('barometer_spirit_level_box', levelBoxGeo, matMetal));
    levelBox.position.set(0, L.levelY, L.frontZ + 0.006 * S);
    animGroup.add(levelBox);
    levelBoxGeo.dispose();

    const levelVial = makeMesh('barometer_spirit_level_vial', new THREE.CylinderGeometry(0.0065 * S, 0.0065 * S, L.levelW - 0.022 * S, 10), matFluid, false);
    levelVial.rotation.z = Math.PI * 0.5;
    levelVial.position.set(0, L.levelY, L.frontZ + 0.012 * S);
    animGroup.add(levelVial);

    const levelBubble = makeMesh('barometer_spirit_level_bubble', new THREE.SphereGeometry(0.0052 * S, 8, 6), matDialBase, false);
    levelBubble.scale.set(1.6, 0.85, 0.85);
    levelBubble.position.set(0, L.levelY + 0.002 * S, L.frontZ + 0.016 * S);
    animGroup.add(levelBubble);

    const levelGlassGeo = makeRoundedBox(L.levelW - 0.014 * S, L.levelH - 0.014 * S, 0.0025 * S, 0.0008 * S, 1, 2.5);
    const levelGlass = makeMesh('barometer_spirit_level_glass', levelGlassGeo, matGlass, false);
    levelGlass.position.set(0, L.levelY, L.frontZ + 0.0175 * S);
    animGroup.add(levelGlass);
    levelGlassGeo.dispose();
  }

  // ---- Pediment Crown & Brass Finial (Structure Knob) ----
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0.000, 0.000],
    [0.016 * S, 0.000],
    [0.018 * S, 0.008 * S],
    [0.009 * S, 0.016 * S],
    [0.019 * S, 0.032 * S],
    [0.016 * S, 0.048 * S],
    [0.007 * S, 0.058 * S],
    [0.010 * S, 0.068 * S],
    [0.004 * S, 0.078 * S],
    [0.000, 0.084 * S]
  ], 16));

  if (pedimentStyle === 'swan_neck') {
    for (const sx of [-1, 1]) {
      const scrollGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        [sx * 0.062 * S, L.crownTopY - 0.012 * S, 0],
        [sx * 0.052 * S, L.crownTopY + 0.024 * S, 0],
        [sx * 0.036 * S, L.crownTopY + 0.052 * S, 0],
        [sx * 0.019 * S, L.crownTopY + 0.046 * S, 0],
        [sx * 0.022 * S, L.crownTopY + 0.032 * S, 0]
      ], [0.016 * S, 0.014 * S, 0.012 * S, 0.011 * S, 0.009 * S], 14, 8, {
        profile: 'rect', aspect: 1.45, normalHint: [0, 0, 1]
      }));
      const scrollMesh = markNamedPart(makeMesh(`barometer_pediment_scroll_${sx > 0 ? 'l' : 'r'}`, scrollGeo, matWood));
      animGroup.add(scrollMesh);
      scrollGeo.dispose();

      const rosette = makeMesh(`barometer_pediment_rosette_${sx > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.010 * S, 12), matMetal);
      rosette.rotation.x = Math.PI * 0.5;
      rosette.position.set(sx * 0.022 * S, L.crownTopY + 0.033 * S, L.frontZ * 0.55);
      animGroup.add(rosette);
    }

    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.024 * S, L.caseD * 0.85, 0.005 * S, 1, 2.8));
    const plinth = makeMesh('barometer_finial_plinth', plinthGeo, matInlay);
    plinth.position.set(0, L.crownTopY + 0.010 * S, 0);
    animGroup.add(plinth);
    plinthGeo.dispose();

    const urnFinial = markNamedPart(makeMesh('barometer_brass_finial', finialGeo, matMetal));
    urnFinial.position.set(0, L.crownTopY + 0.018 * S, 0);
    animGroup.add(urnFinial);
  } else if (pedimentStyle === 'arched_crown') {
    const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.064 * S, 0.000],
      [0.064 * S, 0.000],
      [0.054 * S, 0.032 * S],
      [0.028 * S, 0.052 * S],
      [0.000, 0.058 * S],
      [-0.028 * S, 0.052 * S],
      [-0.054 * S, 0.032 * S]
    ], L.caseD + 0.010 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }));
    const archCrown = markNamedPart(makeMesh('barometer_arched_crown', archGeo, matInlay));
    archCrown.position.set(0, L.crownTopY - 0.006 * S, 0);
    animGroup.add(archCrown);
    archGeo.dispose();

    const crownFinial = markNamedPart(makeMesh('barometer_brass_finial', finialGeo, matMetal));
    crownFinial.scale.set(0.85, 0.85, 0.85);
    crownFinial.position.set(0, L.crownTopY + 0.046 * S, 0);
    animGroup.add(crownFinial);
  } else {
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.022 * S, L.caseD + 0.012 * S, 0.005 * S, 2, 2.5));
    const capMesh = markNamedPart(makeMesh('barometer_minimal_cap', capGeo, matInlay));
    capMesh.position.set(0, L.crownTopY + 0.006 * S, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    const buttonFinial = markNamedPart(makeMesh('barometer_brass_finial', new THREE.SphereGeometry(0.014 * S, 12, 10), matMetal));
    buttonFinial.position.set(0, L.crownTopY + 0.024 * S, 0);
    animGroup.add(buttonFinial);
  }
  finialGeo.dispose();

  // ---- Back-3/4 Polish: Rear Mercury Access Door, Keyhole Hanger & Wall Bumpers ----
  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.340 * S, 0.012 * S, 0.004 * S, 1, 2.8));
  const rearHatch = markNamedPart(makeMesh('barometer_rear_access_door', hatchGeo, matWood));
  rearHatch.position.set(0, 0.440 * S, L.backZ - 0.010 * S);
  animGroup.add(rearHatch);
  hatchGeo.dispose();

  const drumCoverGeo = new THREE.CylinderGeometry(L.rDial * 0.72, L.rDial * 0.75, 0.012 * S, 20);
  const drumCover = makeMesh('barometer_rear_drum_cover', drumCoverGeo, matInlay);
  drumCover.rotation.x = Math.PI * 0.5;
  drumCover.position.set(0, L.dialY, L.backZ - 0.011 * S);
  animGroup.add(drumCover);
  drumCoverGeo.dispose();

  const latchGeo = makeRoundedBox(0.018 * S, 0.007 * S, 0.006 * S, 0.0015 * S, 1, 2.5);
  for (const [li, ly] of [[1, 0.560 * S], [2, 0.205 * S]]) {
    const latch = makeMesh(`barometer_rear_latch_${li}`, latchGeo, matMetal);
    latch.position.set(0, ly, L.backZ - 0.017 * S);
    animGroup.add(latch);
  }
  latchGeo.dispose();

  const hangerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.018 * S, -0.022 * S],
    [0.018 * S, -0.022 * S],
    [0.014 * S, 0.024 * S],
    [0.000, 0.032 * S],
    [-0.014 * S, 0.024 * S]
  ], 0.008 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }));
  const hangerPlate = markNamedPart(makeMesh('barometer_wall_hanger_plate', hangerGeo, matMetal));
  hangerPlate.position.set(0, 0.805 * S, L.backZ - 0.012 * S);
  animGroup.add(hangerPlate);
  hangerGeo.dispose();

  const bumperGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.008 * S, 10);
  for (const sx of [-1, 1]) {
    const bumper = makeMesh(`barometer_rear_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matSteel);
    bumper.rotation.x = Math.PI * 0.5;
    bumper.position.set(sx * 0.095 * S, L.dialY - 0.065 * S, L.backZ - 0.012 * S);
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  // ---- Sockets & Analytical Collider ----
  addSocket('wall_mount', animGroup, [0, L.caseH * 0.5, L.backZ - 0.016 * S], [0, Math.PI, 0], {
    provides: 'prop_small'
  });
  addSocket('vfx_status', animGroup, [0, L.dialY, L.frontZ + 0.048 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_barometer_body',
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