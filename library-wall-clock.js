// Asset: library_wall_clock | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Heritage wooden wall clock with Roman numeral dial, hinged glass bezel door, articulated hands, optional pendulum cabinet & pediment crown.

export const meta = {
  id: 'library_wall_clock',
  name: 'Library Wall Clock',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mounted', 'openable_bezel', 'timepiece_display', 'customizable_colorway'],
  sceneTags: ['library', 'clock', 'wall_clock', 'vintage', 'study', 'timepiece', 'retro_tech', 'wood'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall-mounting anchor flush at the back plane',
    interior_socket: 'Recessed dial chamber accessible when the brass bezel door is opened',
    top_stack: 'Top crown crest point for small decorative props or status effects'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mahogany_brass',
      options: ['mahogany_brass', 'walnut_verdigris', 'ebony_gilded']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    dialDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.42,
      max: 0.68,
      step: 0.02
    },
    hasPendulumBox: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCrownPediment: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Heirloom Library Regulator',
      values: {
        colorway: 'mahogany_brass',
        accentColor: '',
        dialDiameter: 0.54,
        hasPendulumBox: true,
        hasCrownPediment: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Study Round Clock',
      values: {
        colorway: 'walnut_verdigris',
        accentColor: '',
        dialDiameter: 0.42,
        hasPendulumBox: false,
        hasCrownPediment: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Reading Hall Clock',
      values: {
        colorway: 'ebony_gilded',
        accentColor: '',
        dialDiameter: 0.68,
        hasPendulumBox: true,
        hasCrownPediment: true,
        openAmount: 0.5,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Midnight Study Illuminated',
      values: {
        colorway: 'mahogany_brass',
        accentColor: '#FF9E2C',
        dialDiameter: 0.58,
        hasPendulumBox: true,
        hasCrownPediment: false,
        openAmount: 0.0,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Crowned Gallery Dial',
      values: {
        colorway: 'walnut_verdigris',
        accentColor: '#00E5FF',
        dialDiameter: 0.50,
        hasPendulumBox: false,
        hasCrownPediment: true,
        openAmount: 0.4,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'library_bankers_lamp',
    'antique_brass_globe',
    'mahogany_reading_lectern',
    'wooden_card_catalog_cabinet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mahogany_brass', 'walnut_verdigris', 'ebony_gilded'], 'mahogany_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const dialDiameter = clamp(options.dialDiameter, 0.42, 0.68, 0.54);
  const hasPendulumBox = options.hasPendulumBox !== undefined ? Boolean(options.hasPendulumBox) : true;
  const hasCrownPediment = options.hasCrownPediment !== undefined ? Boolean(options.hasCrownPediment) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, dialDiameter, hasPendulumBox, hasCrownPediment, openAmount, nightMode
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
    mahogany_brass: {
      wood: '#6E3424',
      woodDark: '#4A2016',
      brass: '#D4A24C',
      iron: '#3E444E',
      velvet: '#5C1F28',
      dialBg: '#F6EBD8',
      hands: '#222A36',
      glow: '#FF9E2C'
    },
    walnut_verdigris: {
      wood: '#7A5236',
      woodDark: '#4E3320',
      brass: '#C89B4B',
      iron: '#486E65',
      velvet: '#244236',
      dialBg: '#F2ECDC',
      hands: '#283038',
      glow: '#FFB347'
    },
    ebony_gilded: {
      wood: '#33303A',
      woodDark: '#222028',
      brass: '#E2B54C',
      iron: '#454C58',
      velvet: '#1E2B44',
      dialBg: '#F8F3E6',
      hands: '#7A242D',
      glow: '#FFCA58'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.mahogany_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = dialDiameter / 0.54;
  const rDial = dialDiameter * 0.5;
  const rCase = rDial + 0.068 * S;
  const rBezel = rDial + 0.018 * S;
  const rBezelTube = 0.014 * S;
  const caseD = 0.135 * S;
  const dialFaceZ = caseD - 0.022 * S;
  const handHourZ = dialFaceZ + 0.011 * S;
  const handMinZ = dialFaceZ + 0.020 * S;
  const bezelHingeZ = caseD + 0.004 * S;
  const dialY = 0;

  const pendBoxW = rCase * 1.16;
  const pendBoxH = 0.44 * S;
  const pendBoxD = caseD * 0.88;
  const pendBoxCenterY = dialY - rCase - pendBoxH * 0.5 + 0.032 * S;
  const pendPivotY = pendBoxCenterY + pendBoxH * 0.40;
  const pendPlaneZ = pendBoxD * 0.54;
  const pendRodLen = pendBoxH * 0.62;
  const rBob = 0.056 * S;

  const crownH = 0.165 * S;
  const topY = dialY + rCase + (hasCrownPediment ? crownH : 0.012 * S);

  const L = strictLayout({
    S, rDial, rCase, rBezel, rBezelTube, caseD, dialFaceZ,
    handHourZ, handMinZ, bezelHingeZ, dialY,
    pendBoxW, pendBoxH, pendBoxD, pendBoxCenterY, pendPivotY, pendPlaneZ, pendRodLen, rBob,
    crownH, topY,
    hasPendulumBox, hasCrownPediment
  });

  const matWood = makeMat('mat_clock_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.68,
    metalness: 0.03,
    weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_clock_wood_dark', 'secondary_trim', {
    color: pal.woodDark,
    roughness: 0.74,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood'
  });
  const matBrass = makeMat('mat_clock_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_clock_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matVelvet = makeMat('mat_clock_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matDialPlate = makeMat('mat_clock_dial_plate', 'primary_surface', {
    color: pal.dialBg,
    roughness: 0.46,
    metalness: 0.02
  });
  const matHands = makeMat('mat_clock_hands', 'metal_hardware', {
    color: pal.hands,
    roughness: 0.28,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matGlass = makeMat('mat_clock_glass', 'glass_clear', {
    color: '#DDF0FA',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.24,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matGlow = makeMat('mat_clock_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_clock_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.49;

    const grad = ctx2d.createRadialGradient(cx, cy, rad * 0.08, cx, cy, rad);
    grad.addColorStop(0, '#FBF4E4');
    grad.addColorStop(0.76, '#F2E5CA');
    grad.addColorStop(1, '#D8C29D');
    ctx2d.fillStyle = grad;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#3B2A1A';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.94, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 60; i++) {
      const ang = (i / 60) * Math.PI * 2 - Math.PI * 0.5;
      const isHour = i % 5 === 0;
      const rIn = rad * (isHour ? 0.84 : 0.88);
      const rOut = rad * 0.94;
      ctx2d.strokeStyle = isHour ? '#221810' : '#4E3B28';
      ctx2d.lineWidth = isHour ? 4.5 : 1.8;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * rIn, cy + Math.sin(ang) * rIn);
      ctx2d.lineTo(cx + Math.cos(ang) * rOut, cy + Math.sin(ang) * rOut);
      ctx2d.stroke();
    }

    const numerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
    ctx2d.fillStyle = '#1E1610';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
      const rNum = rad * 0.71;
      ctx2d.save();
      ctx2d.translate(cx + Math.cos(ang) * rNum, cy + Math.sin(ang) * rNum);
      ctx2d.rotate(ang + Math.PI * 0.5);
      ctx2d.fillText(numerals[i], 0, 0, 62);
      ctx2d.restore();
    }

    ctx2d.strokeStyle = '#B8893A';
    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.54, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#4B3624';
    ctx2d.font = 'bold 18px Georgia, serif';
    ctx2d.fillText('BIBLIOTHECA', cx, cy - rad * 0.25, rad * 0.78);
    ctx2d.font = '14px Georgia, serif';
    ctx2d.fillText('ANNO · MDCCCXCIV', cx, cy + rad * 0.30, rad * 0.74);

    for (const sx of [-1, 1]) {
      const kx = cx + sx * rad * 0.24;
      const ky = cy + rad * 0.14;
      ctx2d.fillStyle = '#B8893A';
      ctx2d.beginPath();
      ctx2d.arc(kx, ky, 10, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#1E1610';
      ctx2d.beginPath();
      ctx2d.arc(kx, ky, 5.5, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, {
    width: 512,
    height: 512,
    clipCircle: true,
    roughness: 0.44,
    metalness: 0.04,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 0.38 : 0.0,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.38,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_clock_wood) matByName.mat_clock_wood.color.set(p.wood);
    if (matByName.mat_clock_wood_dark) matByName.mat_clock_wood_dark.color.set(p.woodDark);
    if (matByName.mat_clock_brass) matByName.mat_clock_brass.color.set(p.brass);
    if (matByName.mat_clock_iron) matByName.mat_clock_iron.color.set(p.iron);
    if (matByName.mat_clock_velvet) matByName.mat_clock_velvet.color.set(p.velvet);
    if (matByName.mat_clock_dial_plate) matByName.mat_clock_dial_plate.color.set(p.dialBg);
    if (matByName.mat_clock_hands) matByName.mat_clock_hands.color.set(p.hands);
    if (matByName.mat_clock_glow) {
      matByName.mat_clock_glow.color.set(gHex);
      setDayEmissive(matByName.mat_clock_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_clock_glow, gHex, 1.35);
    }
    if (matByName.mat_clock_dial_decal) {
      setDayEmissive(matByName.mat_clock_dial_decal, gHex, 0.0);
      setNightEmissive(matByName.mat_clock_dial_decal, gHex, 0.38);
    }
  });

  // 1. Primary Carved Wooden Drum Case (Stepped ogee molding with recessed front dial well)
  const drumProfile = [
    [0, 0],
    [L.rCase * 0.94, 0],
    [L.rCase * 0.96, 0.016 * S],
    [L.rCase * 0.91, 0.028 * S],
    [L.rCase * 0.92, L.caseD * 0.56],
    [L.rCase * 1.00, L.caseD * 0.68],
    [L.rCase * 1.00, L.caseD * 0.84],
    [L.rCase * 0.95, L.caseD * 0.94],
    [L.rBezel + 0.008 * S, L.caseD],
    [L.rDial + 0.006 * S, L.caseD],
    [L.rDial + 0.004 * S, L.dialFaceZ - 0.004 * S],
    [0, L.dialFaceZ - 0.004 * S]
  ];
  const drumGeo = makeLatheProfile(drumProfile, 32, null, 34);
  const drumMesh = markNamedPart(makeMesh('clock_drum_case', drumGeo, matWood));
  drumMesh.rotation.x = Math.PI * 0.5;
  drumMesh.position.set(0, L.dialY, 0);
  animGroup.add(drumMesh);
  drumGeo.dispose();

  // Dark walnut inner cove accent ring around drum waist
  const waistRingGeo = new THREE.TorusGeometry(L.rCase * 0.935, 0.010 * S, 8, 32);
  const waistRing = makeMesh('clock_drum_waist_trim', waistRingGeo, matWoodDark);
  waistRing.position.set(0, L.dialY, L.caseD * 0.42);
  animGroup.add(waistRing);
  waistRingGeo.dispose();

  // Back-view detail: Rear movement access hatch + keyhole hanger + 4 screws
  const rearHatchGeo = makeLatheProfile([
    [0, 0],
    [L.rCase * 0.56, 0],
    [L.rCase * 0.58, 0.006 * S],
    [L.rCase * 0.54, 0.010 * S],
    [0, 0.010 * S]
  ], 24);
  const rearHatch = makeMesh('clock_rear_hatch', rearHatchGeo, matWoodDark);
  rearHatch.rotation.x = -Math.PI * 0.5;
  rearHatch.position.set(0, L.dialY - 0.02 * S, 0.004 * S);
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  const hangerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.095 * S, 0.010 * S, 0.008 * S, 1, 2.8));
  const rearHanger = makeMesh('clock_rear_hanger', hangerGeo, matBrass);
  rearHanger.position.set(0, L.dialY + L.rCase * 0.64, 0.004 * S);
  animGroup.add(rearHanger);
  hangerGeo.dispose();

  const screwGeo = new THREE.SphereGeometry(0.007 * S, 6, 5);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const sc = makeMesh(`clock_rear_screw_${i + 1}`, screwGeo, matBrass);
    sc.position.set(Math.cos(a) * L.rCase * 0.46, L.dialY - 0.02 * S + Math.sin(a) * L.rCase * 0.46, -0.005 * S);
    animGroup.add(sc);
  }

  // Side acoustic chime medallions + right-side brass winding boss (hero asymmetry)
  const sideGrilleGeo = makeLatheProfile([
    [0, 0],
    [0.038 * S, 0],
    [0.038 * S, 0.008 * S],
    [0.026 * S, 0.013 * S],
    [0, 0.013 * S]
  ], 16);
  for (const sx of [-1, 1]) {
    const grille = makeMesh(`clock_side_grille_${sx > 0 ? 'l' : 'r'}`, sideGrilleGeo, matBrass);
    grille.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    grille.position.set(sx * (L.rCase * 0.92), L.dialY, L.caseD * 0.44);
    animGroup.add(grille);
  }
  sideGrilleGeo.dispose();

  const sideBossGeo = makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.018 * S, 0.016 * S],
    [0.012 * S, 0.024 * S],
    [0, 0.024 * S]
  ], 12);
  const sideBoss = makeMesh('clock_side_chime_lever_boss', sideBossGeo, matIron);
  sideBoss.rotation.z = Math.PI * 0.5;
  sideBoss.position.set(-L.rCase * 0.91, L.dialY - L.rCase * 0.30, L.caseD * 0.46);
  animGroup.add(sideBoss);
  sideBossGeo.dispose();

  // 2. Dial Plate + Circular 512px Roman Numeral Decal + Cardinal Brass Pips
  const dialGeo = makeLatheProfile([
    [0, 0],
    [L.rDial, 0],
    [L.rDial, 0.008 * S],
    [0, 0.008 * S]
  ], 32);
  const dialMesh = markNamedPart(makeMesh('clock_dial_plate', dialGeo, matDialPlate));
  dialMesh.rotation.x = Math.PI * 0.5;
  dialMesh.position.set(0, L.dialY, L.dialFaceZ - 0.004 * S);
  animGroup.add(dialMesh);
  dialGeo.dispose();

  mountSurfaceDecal('clock_dial_decal', dialMesh, matDialDecal, [L.rDial * 1.84, L.rDial * 1.84], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const pipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.024 * S, 0.006 * S, 0.003 * S, 1, 2.5));
  const lumeGeo = new THREE.SphereGeometry(0.0055 * S, 6, 5);
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2;
    const pip = makeMesh(`clock_cardinal_pip_${i + 1}`, pipGeo, matBrass);
    pip.position.set(Math.sin(ang) * L.rDial * 0.87, L.dialY + Math.cos(ang) * L.rDial * 0.87, L.dialFaceZ + 0.004 * S);
    pip.rotation.z = -ang;
    animGroup.add(pip);

    const lume = makeMesh(`clock_cardinal_lume_${i + 1}`, lumeGeo, matGlow, false);
    lume.position.set(Math.sin(ang) * L.rDial * 0.87, L.dialY + Math.cos(ang) * L.rDial * 0.87, L.dialFaceZ + 0.0075 * S);
    animGroup.add(lume);
  }
  pipGeo.dispose();
  lumeGeo.dispose();

  // 3. Articulated Clock Hands (Zeroed Rest Pose + 10:10 Horological Showcase Offset)
  const handHourPivot = markNamedPart(mountPivotAtLocal('hand_hour_pivot', animGroup, [0, L.dialY, L.handHourZ], {
    role: 'clock_hand_hour',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: -0.0014, spinAxis: 'z' }
  }));
  const handHourOffset = makeOffsetGroup(handHourPivot, 'hand_hour_offset', { rot: [0, 0, Math.PI * 0.31] });
  const hourHandLen = L.rDial * 0.56;
  const hourHandGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.009 * S, -0.042 * S],
    [0.009 * S, -0.042 * S],
    [0.011 * S, hourHandLen * 0.56],
    [0.022 * S, hourHandLen * 0.72],
    [0, hourHandLen],
    [-0.022 * S, hourHandLen * 0.72],
    [-0.011 * S, hourHandLen * 0.56]
  ], 0.005 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 }));
  const hourHandMesh = makeMesh('clock_hand_hour', hourHandGeo, matHands);
  handHourOffset.add(hourHandMesh);
  hourHandGeo.dispose();

  const handMinPivot = markNamedPart(mountPivotAtLocal('hand_minute_pivot', animGroup, [0, L.dialY, L.handMinZ], {
    role: 'clock_hand_minute',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: -0.0167, spinAxis: 'z' }
  }));
  const handMinOffset = makeOffsetGroup(handMinPivot, 'hand_minute_offset', { rot: [0, 0, -Math.PI * 0.33] });
  const minHandLen = L.rDial * 0.80;
  const minHandGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.007 * S, -0.052 * S],
    [0.007 * S, -0.052 * S],
    [0.008 * S, minHandLen * 0.74],
    [0.014 * S, minHandLen * 0.84],
    [0, minHandLen],
    [-0.014 * S, minHandLen * 0.84],
    [-0.008 * S, minHandLen * 0.74]
  ], 0.005 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 }));
  const minHandMesh = makeMesh('clock_hand_minute', minHandGeo, matHands);
  handMinOffset.add(minHandMesh);
  minHandGeo.dispose();

  const capNutGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.022 * S, 0.008 * S],
    [0.015 * S, 0.016 * S],
    [0.006 * S, 0.020 * S],
    [0, 0.021 * S]
  ], 16);
  const centerBoss = makeMesh('clock_center_boss', capNutGeo, matBrass);
  centerBoss.rotation.x = Math.PI * 0.5;
  centerBoss.position.set(0, L.dialY, L.handHourZ - 0.004 * S);
  animGroup.add(centerBoss);
  capNutGeo.dispose();

  // 4. Hinged Brass Bezel & Convex Glass Door (Mandatory hinge_mechanism baseline)
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.rBezel, L.dialY, L.bezelHingeZ], {
    role: 'bezel_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const bezelGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rBezel, L.rBezelTube, 10, 32));
  const bezelMesh = markNamedPart(makeMesh('clock_bezel_ring', bezelGeo, matBrass));
  bezelMesh.position.set(L.rBezel, 0, 0);
  doorOffset.add(bezelMesh);
  bezelGeo.dispose();

  const innerBezelGeo = new THREE.TorusGeometry(L.rBezel - L.rBezelTube * 0.72, L.rBezelTube * 0.48, 8, 32);
  const innerBezel = makeMesh('clock_bezel_inner_step', innerBezelGeo, matBrass);
  innerBezel.position.set(L.rBezel, 0, -0.004 * S);
  doorOffset.add(innerBezel);
  innerBezelGeo.dispose();

  const glassDomeGeo = makeLatheProfile([
    [0, 0.018 * S],
    [L.rDial * 0.45, 0.016 * S],
    [L.rDial * 0.80, 0.010 * S],
    [L.rBezel - 0.004 * S, 0.001 * S],
    [L.rBezel - 0.004 * S, -0.002 * S],
    [L.rDial * 0.80, 0.007 * S],
    [L.rDial * 0.45, 0.013 * S],
    [0, 0.015 * S]
  ], 28);
  const bezelGlass = makeMesh('clock_bezel_glass', glassDomeGeo, matGlass, false);
  bezelGlass.rotation.x = Math.PI * 0.5;
  bezelGlass.position.set(L.rBezel, 0, 0.004 * S);
  doorOffset.add(bezelGlass);
  glassDomeGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.036 * S, 8);
  for (const sy of [-1, 1]) {
    const hPin = makeMesh(`clock_bezel_hinge_${sy > 0 ? 't' : 'b'}`, hingePinGeo, matIron);
    hPin.position.set(-0.004 * S, sy * L.rBezel * 0.24, -0.004 * S);
    doorOffset.add(hPin);
  }
  hingePinGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.056 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  const bezelLatch = makeMesh('clock_bezel_latch', latchGeo, matBrass);
  bezelLatch.position.set(L.rBezel * 2 + 0.010 * S, 0, 0.002 * S);
  doorOffset.add(bezelLatch);
  latchGeo.dispose();

  // 5. Optional Structure 1: Lower Heirloom Pendulum Cabinet & Swinging Brass Pendulum
  let pendCabMesh = null;
  if (L.hasPendulumBox) {
    const pendCabGeo = makeRecessedPanel(
      L.pendBoxW,
      L.pendBoxH,
      L.pendBoxD,
      0.044 * S,
      L.pendBoxD * 0.66,
      0.010 * S,
      { upAxis: '+z' }
    );
    pendCabMesh = markNamedPart(makeMesh('pendulum_cabinet', pendCabGeo, matWood));
    pendCabMesh.position.set(0, L.pendBoxCenterY, L.pendBoxD * 0.5);
    animGroup.add(pendCabMesh);
    pendCabGeo.dispose();

    const velvetBackGeo = makeRoundedBox(L.pendBoxW - 0.096 * S, L.pendBoxH - 0.096 * S, 0.010 * S, 0.003 * S, 1, 2.4);
    const velvetBack = makeMesh('pendulum_velvet_back', velvetBackGeo, matVelvet);
    velvetBack.position.set(0, L.pendBoxCenterY, L.pendBoxD * 0.35);
    animGroup.add(velvetBack);
    velvetBackGeo.dispose();

    const pilasterGeo = makeLatheProfile([
      [0, 0],
      [0.022 * S, 0],
      [0.024 * S, 0.032 * S],
      [0.015 * S, 0.048 * S],
      [0.018 * S, L.pendBoxH * 0.5],
      [0.015 * S, L.pendBoxH - 0.048 * S],
      [0.024 * S, L.pendBoxH - 0.032 * S],
      [0.022 * S, L.pendBoxH],
      [0, L.pendBoxH]
    ], 14);
    const capTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.022 * S, 0.054 * S, 0.005 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      const pil = makeMesh(`pendulum_pilaster_${sx > 0 ? 'l' : 'r'}`, pilasterGeo, matWoodDark);
      pil.position.set(sx * (L.pendBoxW * 0.5 - 0.014 * S), L.pendBoxCenterY - L.pendBoxH * 0.5, L.pendBoxD - 0.012 * S);
      animGroup.add(pil);

      for (const sy of [-1, 1]) {
        const cap = makeMesh(`pendulum_pilaster_cap_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, capTrimGeo, matBrass);
        cap.position.set(sx * (L.pendBoxW * 0.5 - 0.014 * S), L.pendBoxCenterY + sy * (L.pendBoxH * 0.5 - 0.014 * S), L.pendBoxD - 0.012 * S);
        animGroup.add(cap);
      }
    }
    pilasterGeo.dispose();
    capTrimGeo.dispose();

    const apronGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-L.pendBoxW * 0.52, 0.024 * S],
      [L.pendBoxW * 0.52, 0.024 * S],
      [L.pendBoxW * 0.44, -0.022 * S],
      [L.pendBoxW * 0.20, -0.036 * S],
      [0, -0.068 * S],
      [-L.pendBoxW * 0.20, -0.036 * S],
      [-L.pendBoxW * 0.44, -0.022 * S]
    ], L.pendBoxD * 0.86, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
    const apron = makeMesh('pendulum_bottom_apron', apronGeo, matWoodDark);
    apron.position.set(0, L.pendBoxCenterY - L.pendBoxH * 0.5 - 0.006 * S, L.pendBoxD * 0.46);
    animGroup.add(apron);
    apronGeo.dispose();

    const dropFinialGeo = makeLatheProfile([
      [0, -0.085 * S],
      [0.006 * S, -0.072 * S],
      [0.020 * S, -0.044 * S],
      [0.011 * S, -0.022 * S],
      [0.018 * S, -0.008 * S],
      [0.014 * S, 0.012 * S],
      [0, 0.012 * S]
    ], 14);
    const centerDrop = makeMesh('pendulum_finial_center', dropFinialGeo, matBrass);
    centerDrop.position.set(0, L.pendBoxCenterY - L.pendBoxH * 0.5 - 0.062 * S, L.pendBoxD * 0.56);
    animGroup.add(centerDrop);
    for (const sx of [-1, 1]) {
      const sideDrop = makeMesh(`pendulum_finial_${sx > 0 ? 'l' : 'r'}`, dropFinialGeo, matBrass);
      sideDrop.scale.set(0.75, 0.72, 0.75);
      sideDrop.position.set(sx * (L.pendBoxW * 0.42), L.pendBoxCenterY - L.pendBoxH * 0.5 - 0.018 * S, L.pendBoxD * 0.62);
      animGroup.add(sideDrop);
    }
    dropFinialGeo.dispose();

    // Front brass window frame + clear glass pane
    const winGlassGeo = makeRoundedBox(L.pendBoxW - 0.094 * S, L.pendBoxH - 0.094 * S, 0.006 * S, 0.002 * S, 1, 2.0);
    const winGlass = makeMesh('pendulum_window_glass', winGlassGeo, matGlass, false);
    winGlass.position.set(0, L.pendBoxCenterY, L.pendBoxD - 0.012 * S);
    animGroup.add(winGlass);
    winGlassGeo.dispose();

    const winMullionGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pendBoxW - 0.088 * S, 0.014 * S, 0.012 * S, 0.003 * S, 1, 2.5));
    const winMullion = makeMesh('pendulum_window_mullion', winMullionGeo, matBrass);
    winMullion.position.set(0, L.pendBoxCenterY + L.pendBoxH * 0.14, L.pendBoxD - 0.006 * S);
    animGroup.add(winMullion);
    winMullionGeo.dispose();

    // Articulated Swinging Pendulum
    const pendulumPivot = markNamedPart(mountPivotAtLocal('pendulum_pivot', animGroup, [0, L.pendPivotY, L.pendPlaneZ], {
      role: 'pendulum_swing',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-18, 18] },
      idleMotion: { swayAmpDeg: 9, swayHz: 0.5 }
    }));
    const pendulumOffset = makeOffsetGroup(pendulumPivot, 'pendulum_swing_offset', { rot: [0, 0, 0.10] });

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `pendulum_lyre_rod_${sx > 0 ? 'l' : 'r'}`,
        [sx * 0.010 * S, 0.010 * S, 0],
        [sx * 0.014 * S, -L.pendRodLen, 0],
        0.0045 * S,
        matBrass,
        { parent: pendulumOffset, radialSeg: 8 }
      );
    }
    const bobGeo = makeLatheProfile([
      [0, -0.018 * S],
      [L.rBob * 0.45, -0.016 * S],
      [L.rBob * 0.88, -0.008 * S],
      [L.rBob, 0],
      [L.rBob * 0.88, 0.008 * S],
      [L.rBob * 0.45, 0.016 * S],
      [0, 0.018 * S]
    ], 24);
    const bobMesh = markNamedPart(makeMesh('pendulum_brass_bob', bobGeo, matBrass));
    bobMesh.rotation.x = Math.PI * 0.5;
    bobMesh.position.set(0, -L.pendRodLen, 0);
    pendulumOffset.add(bobMesh);
    bobGeo.dispose();

    const bobNutGeo = new THREE.CylinderGeometry(0.008 * S, 0.006 * S, 0.022 * S, 8);
    const bobNut = makeMesh('pendulum_rating_nut', bobNutGeo, matIron);
    bobNut.position.set(0, -L.pendRodLen - L.rBob - 0.008 * S, 0);
    pendulumOffset.add(bobNut);
    bobNutGeo.dispose();
  }

  // 6. Optional Structure 2: Carved Scroll Pediment Crown & Turned Brass Finials
  if (L.hasCrownPediment) {
    const pedW = L.rCase * 1.18;
    const pedGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-pedW * 0.52, -0.024 * S],
      [pedW * 0.52, -0.024 * S],
      [pedW * 0.44, 0.042 * S],
      [pedW * 0.24, 0.072 * S],
      [0, 0.105 * S],
      [-pedW * 0.24, 0.072 * S],
      [-pedW * 0.44, 0.042 * S]
    ], L.caseD * 0.72, 0.010 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }));
    const pedMesh = markNamedPart(makeMesh('crown_pediment_arch', pedGeo, matWoodDark));
    pedMesh.position.set(0, L.dialY + L.rCase - 0.018 * S, L.caseD * 0.46);
    animGroup.add(pedMesh);
    pedGeo.dispose();

    const crestMedallionGeo = makeLatheProfile([
      [0, 0],
      [0.036 * S, 0],
      [0.036 * S, 0.008 * S],
      [0.022 * S, 0.014 * S],
      [0, 0.014 * S]
    ], 16);
    const crestMedallion = makeMesh('crown_crest_medallion', crestMedallionGeo, matBrass);
    crestMedallion.rotation.x = Math.PI * 0.5;
    crestMedallion.position.set(0, L.dialY + L.rCase + 0.026 * S, L.caseD * 0.82);
    animGroup.add(crestMedallion);
    crestMedallionGeo.dispose();

    const crestJewel = makeMesh('crown_crest_gem', new THREE.SphereGeometry(0.012 * S, 8, 6), matGlow, false);
    crestJewel.position.set(0, L.dialY + L.rCase + 0.026 * S, L.caseD * 0.82 + 0.014 * S);
    animGroup.add(crestJewel);

    const urnFinialGeo = makeLatheProfile([
      [0, -0.012 * S],
      [0.022 * S, -0.012 * S],
      [0.020 * S, 0.010 * S],
      [0.011 * S, 0.024 * S],
      [0.025 * S, 0.048 * S],
      [0.018 * S, 0.074 * S],
      [0.008 * S, 0.094 * S],
      [0.012 * S, 0.106 * S],
      [0, 0.118 * S]
    ], 16);
    const centerUrn = markNamedPart(makeMesh('crown_finial_center', urnFinialGeo, matBrass));
    centerUrn.position.set(0, L.dialY + L.rCase + 0.072 * S, L.caseD * 0.50);
    animGroup.add(centerUrn);

    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.032 * S, 0.056 * S, 0.006 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
      const shX = sx * L.rCase * 0.62;
      const shY = L.dialY + L.rCase * 0.78;
      const plinth = makeMesh(`crown_shoulder_plinth_${sx > 0 ? 'l' : 'r'}`, plinthGeo, matWoodDark);
      plinth.position.set(shX, shY, L.caseD * 0.50);
      animGroup.add(plinth);

      const sideUrn = makeMesh(`crown_finial_${sx > 0 ? 'l' : 'r'}`, urnFinialGeo, matBrass);
      sideUrn.scale.set(0.72, 0.76, 0.72);
      sideUrn.position.set(shX, shY + 0.014 * S, L.caseD * 0.50);
      animGroup.add(sideUrn);
    }
    urnFinialGeo.dispose();
    plinthGeo.dispose();
  }

  screwGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('wall_mount', animGroup, [0, L.dialY, 0], [0, 0, 0], {
    accepts: ['prop_small']
  });
  addSocket('interior_socket', animGroup, [0, L.dialY, L.dialFaceZ + 0.008 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.topY, L.caseD * 0.50], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(drumMesh, {
    name: 'col_clock_drum',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (pendCabMesh) {
    addAutoCollider(pendCabMesh, {
      name: 'col_pendulum_cabinet',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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