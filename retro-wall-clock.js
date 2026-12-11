// Asset: retro_wall_clock | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: rotary_mechanism | Pivot: wall-back

export const meta = {
  id: 'retro_wall_clock',
  name: 'Retro Wall Clock',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'timepiece_display', 'kinetic_hands', 'customizable_colorway'],
  sceneTags: ['clock', 'wall_clock', 'retro', 'interior', 'timepiece', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear keyhole mounting bracket for flush wall attachment',
    top_stack: 'Top crown mount for small decorative topper or charm'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'mint_chrome', 'midnight_copper']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    dialDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.32,
      max: 0.56,
      step: 0.02
    },
    hasPendulum: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTopBells: {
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
      label: 'Walnut Brass Regulator',
      values: { colorway: 'walnut_brass', accentColor: '', dialDiameter: 0.44, hasPendulum: true, hasTopBells: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Diner Clock',
      values: { colorway: 'mint_chrome', accentColor: '', dialDiameter: 0.34, hasPendulum: false, hasTopBells: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Gallery Regulator',
      values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', dialDiameter: 0.54, hasPendulum: true, hasTopBells: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Luminous Midnight Clock',
      values: { colorway: 'midnight_copper', accentColor: '#00E5FF', dialDiameter: 0.46, hasPendulum: true, hasTopBells: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Twin-Bell Studio Clock',
      values: { colorway: 'mint_chrome', accentColor: '#FF3B6B', dialDiameter: 0.42, hasPendulum: false, hasTopBells: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_desk_radio',
    'retro_flip_alarm_clock',
    'brass_wall_barometer',
    'midcentury_wall_sconce'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeCogPoints, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'mint_chrome', 'midnight_copper'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const dialDiameter = clamp(options.dialDiameter, 0.32, 0.56, 0.44);
  const hasPendulum = options.hasPendulum !== undefined ? Boolean(options.hasPendulum) : true;
  const hasTopBells = options.hasTopBells !== undefined ? Boolean(options.hasTopBells) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, dialDiameter, hasPendulum, hasTopBells, nightMode, scale: scaleVal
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
    walnut_brass: {
      caseCol: '#7B4E2D',
      trimCol: '#D4A24C',
      dialBg: '#FFF6E5',
      dialInk: '#2B221B',
      handCol: '#2C2622',
      backCol: '#4A3A2E',
      secondCol: '#C93B4B',
      lumeCol: '#FF9E2C'
    },
    mint_chrome: {
      caseCol: '#69B3A2',
      trimCol: '#C4CFD9',
      dialBg: '#F7FBF9',
      dialInk: '#22333B',
      handCol: '#243038',
      backCol: '#48565E',
      secondCol: '#E64B50',
      lumeCol: '#00E5FF'
    },
    midnight_copper: {
      caseCol: '#2C3545',
      trimCol: '#C87D55',
      dialBg: '#1F2633',
      dialInk: '#EAEFF5',
      handCol: '#D4A24C',
      backCol: '#1E232D',
      secondCol: '#FF6B4A',
      lumeCol: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const lumeHex = resolveHex(accentColor, pal.lumeCol);
  const secondHex = resolveHex(accentColor, pal.secondCol);

  const S = scaleVal;
  const rDial = dialDiameter * 0.5 * S;
  const bezelW = 0.036 * S;
  const rBezelInner = rDial * 0.96;
  const rBezelOuter = rDial + bezelW;
  const rCase = rBezelOuter + 0.014 * S;
  const caseD = 0.088 * S;
  const dialZ = caseD - 0.022 * S;
  const bezelFrontZ = caseD + 0.028 * S;
  const hourHandZ = dialZ + 0.015 * S;
  const minHandZ = hourHandZ + 0.009 * S;
  const secHandZ = minHandZ + 0.008 * S;
  const centerCapZ = secHandZ + 0.006 * S;
  const glassBaseZ = bezelFrontZ - 0.008 * S;
  const glassDomeH = 0.024 * S;
  const rBell = 0.064 * S;
  const rGear = rDial * 0.14;
  const pendBoxW = rCase * 0.92;
  const pendBoxH = rCase * 1.18;
  const pendBoxD = caseD * 0.78;
  const pendBoxY = -rCase - pendBoxH * 0.42;
  const pendPivotY = -rCase * 0.76;
  const pendRodLen = pendBoxH * 0.64;
  const rBob = pendBoxW * 0.25;
  const topSocketY = hasTopBells ? rCase + 0.135 * S : rCase + 0.012 * S;

  const L = strictLayout({
    S, rDial, bezelW, rBezelInner, rBezelOuter, rCase, caseD,
    dialZ, bezelFrontZ, hourHandZ, minHandZ, secHandZ, centerCapZ,
    glassBaseZ, glassDomeH, rBell, rGear,
    pendBoxW, pendBoxH, pendBoxD, pendBoxY, pendPivotY, pendRodLen, rBob,
    topSocketY
  });

  const isWoodCase = colorway === 'walnut_brass';
  const matCase = makeMat('mat_clock_case', isWoodCase ? 'wood_natural' : 'primary_surface', {
    color: pal.caseCol,
    roughness: isWoodCase ? 0.74 : 0.44,
    metalness: isWoodCase ? 0.03 : 0.08,
    microTexture: true,
    microKind: isWoodCase ? 'wood' : 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_clock_trim', 'metal_hardware', {
    color: pal.trimCol,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBack = makeMat('mat_clock_back', 'secondary_trim', {
    color: pal.backCol,
    roughness: 0.46,
    metalness: 0.42,
    hdrMetalness: 0.76
  });
  const matDial = makeMat('mat_clock_dial', 'primary_surface', {
    color: pal.dialBg,
    roughness: 0.58,
    metalness: 0.02
  });
  const matHand = makeMat('mat_clock_hand', 'metal_hardware', {
    color: pal.handCol,
    roughness: 0.30,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matSecond = makeMat('mat_clock_second', 'secondary_trim', {
    color: secondHex,
    roughness: 0.34,
    metalness: 0.22
  });
  const matGlass = makeMat('mat_clock_glass', 'glass_clear', {
    color: '#DDF2FF',
    roughness: 0.08,
    metalness: 0.12,
    transparent: true,
    opacity: 0.24,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLume = makeMat('mat_clock_lume', 'emissive_core', {
    color: lumeHex,
    roughness: 0.18,
    metalness: 0.08,
    emissive: lumeHex,
    emissiveIntensity: nightMode ? 1.35 : 0.12,
    dayEmissive: lumeHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: lumeHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const lHex = rHex(applied.accentColor, p.lumeCol);
    const sHex = rHex(applied.accentColor, p.secondCol);
    if (matByName.mat_clock_case) matByName.mat_clock_case.color.set(p.caseCol);
    if (matByName.mat_clock_trim) matByName.mat_clock_trim.color.set(p.trimCol);
    if (matByName.mat_clock_back) matByName.mat_clock_back.color.set(p.backCol);
    if (matByName.mat_clock_dial) matByName.mat_clock_dial.color.set(p.dialBg);
    if (matByName.mat_clock_hand) matByName.mat_clock_hand.color.set(p.handCol);
    if (matByName.mat_clock_second) matByName.mat_clock_second.color.set(sHex);
    if (matByName.mat_clock_lume) {
      matByName.mat_clock_lume.color.set(lHex);
      setDayEmissive(matByName.mat_clock_lume, lHex, 0.12);
      setNightEmissive(matByName.mat_clock_lume, lHex, 1.35);
    }
  });

  const radialSeg = lodSeg(32, 20);

  // 1. Primary Outer Case Drum (watertight lathe rotated +Y -> +Z)
  const caseGeo = makeLatheProfile([
    [0, 0],
    [L.rCase * 0.88, 0],
    [L.rCase * 0.96, L.caseD * 0.12],
    [L.rCase, L.caseD * 0.36],
    [L.rCase, L.caseD * 0.72],
    [L.rCase * 0.96, L.caseD * 0.92],
    [L.rBezelInner, L.caseD],
    [L.rBezelInner, L.dialZ - 0.008 * S],
    [0, L.dialZ - 0.008 * S]
  ], radialSeg, null, 34);
  const caseMesh = markNamedPart(makeMesh('clock_case_drum', caseGeo, matCase));
  caseMesh.rotation.x = Math.PI / 2;
  animGroup.add(caseMesh);
  caseGeo.dispose();

  // 2. Sculpted Front Bezel Ring (watertight closed ring profile)
  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBezelInner, L.bezelFrontZ - 0.006 * S],
    [L.rBezelInner, L.dialZ - 0.004 * S],
    [L.rBezelOuter * 0.99, L.caseD - 0.018 * S],
    [L.rBezelOuter, L.caseD + 0.006 * S],
    [L.rBezelOuter * 0.975, L.bezelFrontZ - 0.004 * S],
    [L.rBezelInner + L.bezelW * 0.32, L.bezelFrontZ],
    [L.rBezelInner, L.bezelFrontZ - 0.006 * S]
  ], radialSeg, null, 38));
  const bezelMesh = markNamedPart(makeMesh('clock_bezel_ring', bezelGeo, matTrim));
  bezelMesh.rotation.x = Math.PI / 2;
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  // 4 Decorative Bezel Lugs (1.5x chunky hardware rivets at 12, 3, 6, 9)
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.022 * S, 0.018 * S, 0.005 * S, 1, 2.5));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2;
    const lug = makeMesh(`clock_bezel_lug_${i + 1}`, lugGeo, matTrim);
    const rLug = L.rBezelOuter - 0.004 * S;
    lug.position.set(Math.cos(ang) * rLug, Math.sin(ang) * rLug, L.caseD + 0.010 * S);
    lug.rotation.z = ang;
    animGroup.add(lug);
  }
  lugGeo.dispose();

  // Asymmetric Right-Side Winding / Chime Crown Knob (-X flank)
  const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.011 * S, 0],
    [0.011 * S, 0.016 * S],
    [0.020 * S, 0.020 * S],
    [0.022 * S, 0.030 * S],
    [0.017 * S, 0.036 * S],
    [0, 0.038 * S]
  ], lodSeg(16, 10), null, 35));
  const sideCrown = markNamedPart(makeMesh('clock_side_crown', crownGeo, matTrim));
  sideCrown.rotation.z = Math.PI / 2;
  sideCrown.position.set(-(L.rCase - 0.010 * S), 0.02 * S, L.caseD * 0.52);
  animGroup.add(sideCrown);
  crownGeo.dispose();

  // 3. Back-3/4 Polish: Rear Movement Box, Keyhole Hanger, Setting Wheel & 4 Case Screws
  const backBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rCase * 0.68, L.rCase * 0.72, 0.020 * S, 0.006 * S, 1, 2.4));
  const backBox = markNamedPart(makeMesh('clock_back_housing', backBoxGeo, matBack));
  backBox.position.set(0, -0.010 * S, 0.012 * S);
  animGroup.add(backBox);
  backBoxGeo.dispose();

  const knobGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(12, 0.022 * S, 0.018 * S, 0.48),
    0.012 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }
  ));
  const settingKnob = markNamedPart(makeMesh('clock_setting_knob', knobGeo, matTrim));
  settingKnob.position.set(0, -0.010 * S, 0.006 * S);
  animGroup.add(settingKnob);
  knobGeo.dispose();

  const hangerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, 0.008 * S, 0.003 * S, 1, 2.4));
  const keyholePlate = markNamedPart(makeMesh('clock_keyhole_plate', hangerGeo, matTrim));
  keyholePlate.position.set(0, L.rCase * 0.54, 0.006 * S);
  animGroup.add(keyholePlate);
  hangerGeo.dispose();

  const screwGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.008 * S, 8);
  for (let i = 0; i < 4; i++) {
    const ang = Math.PI * 0.25 + (i * Math.PI) / 2;
    const screw = makeMesh(`clock_rear_screw_${i + 1}`, screwGeo, matTrim);
    screw.rotation.x = Math.PI / 2;
    screw.position.set(Math.cos(ang) * L.rCase * 0.72, Math.sin(ang) * L.rCase * 0.72, 0.005 * S);
    animGroup.add(screw);
  }
  screwGeo.dispose();

  // 4. Dial Plate & 512px Circular Face Decal
  const dialGeo = makeLatheProfile([
    [0, 0],
    [L.rBezelInner + 0.006 * S, 0],
    [L.rBezelInner + 0.006 * S, 0.010 * S],
    [0, 0.010 * S]
  ], radialSeg, null, 45);
  const dialMesh = markNamedPart(makeMesh('clock_dial_plate', dialGeo, matDial));
  dialMesh.rotation.x = Math.PI / 2;
  dialMesh.position.set(0, 0, L.dialZ - 0.010 * S);
  animGroup.add(dialMesh);
  dialGeo.dispose();

  const matFaceDecal = makeCanvasDecal('mat_clock_face_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.48;
    ctx2d.fillStyle = pal.dialBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();

    // Outer railroad minute track
    ctx2d.strokeStyle = pal.dialInk;
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.92, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 1.5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.85, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let m = 0; m < 60; m++) {
      const a = (m / 60) * Math.PI * 2 - Math.PI / 2;
      const isHour = m % 5 === 0;
      const r0 = rOuter * (isHour ? 0.82 : 0.85);
      const r1 = rOuter * 0.92;
      ctx2d.strokeStyle = isHour ? pal.trimCol : pal.dialInk;
      ctx2d.lineWidth = isHour ? 5 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx2d.stroke();
    }

    // Inner brass filigree ring
    ctx2d.strokeStyle = pal.trimCol;
    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.52, 0, Math.PI * 2);
    ctx2d.stroke();

    // Crisp retro numerals 1..12
    ctx2d.fillStyle = pal.dialInk;
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (let hr = 1; hr <= 12; hr++) {
      const a = (hr / 12) * Math.PI * 2 - Math.PI / 2;
      const rNum = rOuter * 0.68;
      ctx2d.fillText(String(hr), cx + Math.cos(a) * rNum, cy + Math.sin(a) * rNum, 56);
    }

    // Vintage dial typography
    ctx2d.fillStyle = pal.dialInk;
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('CHRONO', cx, cy - rOuter * 0.24, w * 0.36);
    ctx2d.fillStyle = pal.trimCol;
    ctx2d.font = '600 13px sans-serif';
    ctx2d.fillText('QUARTZ · V1', cx, cy - rOuter * 0.16, w * 0.34);
  }, {
    width: 512,
    height: 512,
    clipCircle: true,
    roughness: 0.52,
    metalness: 0.04
  });

  const decalSize = L.rBezelInner * 1.84;
  mountSurfaceDecal('clock_face_decal', dialMesh, matFaceDecal, [decalSize, decalSize], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 12 Sculpted 3D Hour Markers (cardinal batons + luminous pips)
  const batonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.011 * S, 0.026 * S, 0.006 * S, 0.002 * S, 1, 2.4));
  const pipGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (let i = 0; i < 12; i++) {
    const ang = (i / 12) * Math.PI * 2;
    const isCardinal = i % 3 === 0;
    const rMark = L.rDial * 0.80;
    const mx = Math.sin(ang) * rMark;
    const my = Math.cos(ang) * rMark;
    if (isCardinal) {
      const baton = makeMesh(`clock_marker_${i}`, batonGeo, matTrim);
      baton.position.set(mx, my, L.dialZ + 0.007 * S);
      baton.rotation.z = -ang;
      animGroup.add(baton);

      const pip = makeMesh(`clock_lume_pip_${i}`, pipGeo, matLume, false);
      pip.position.set(Math.sin(ang) * (L.rDial * 0.87), Math.cos(ang) * (L.rDial * 0.87), L.dialZ + 0.008 * S);
      animGroup.add(pip);
    } else {
      const pip = makeMesh(`clock_lume_pip_${i}`, pipGeo, matLume, false);
      pip.position.set(mx, my, L.dialZ + 0.007 * S);
      animGroup.add(pip);
    }
  }
  batonGeo.dispose();
  pipGeo.dispose();

  // Exposed Mini Escapement Gear at 6 o'clock (gear_pivot)
  const escapementY = -L.rDial * 0.34;
  const escRingGeo = new THREE.TorusGeometry(L.rGear * 1.18, 0.0038 * S, 8, 18);
  const escRing = makeMesh('clock_escapement_ring', escRingGeo, matTrim);
  escRing.position.set(0, escapementY, L.dialZ + 0.006 * S);
  animGroup.add(escRing);
  escRingGeo.dispose();

  const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, escapementY, L.dialZ + 0.0065 * S], {
    role: 'escapement_gear',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 6, spinAxis: 'z' }
  }));
  const gearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(10, L.rGear, L.rGear * 0.72, 0.44),
    0.004 * S, 0.001 * S, { axis: 'z', bevelSegments: 1 }
  ));
  const gearMesh = markNamedPart(makeMesh('clock_escapement_gear', gearGeo, matTrim));
  gearPivot.add(gearMesh);
  gearGeo.dispose();

  // 5. Center Arbor & Articulated Clock Hands (strictly zeroed pivots + Z-layered)
  const arborGeo = new THREE.CylinderGeometry(0.012 * S, 0.015 * S, L.centerCapZ - L.dialZ + 0.006 * S, 12);
  const arborMesh = makeMesh('clock_center_boss', arborGeo, matTrim);
  arborMesh.rotation.x = Math.PI / 2;
  arborMesh.position.set(0, 0, L.dialZ + (L.centerCapZ - L.dialZ) * 0.5);
  animGroup.add(arborMesh);
  arborGeo.dispose();

  // Hour Hand (ring_inner_pivot -> 10:08 preview via offset)
  const hourPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0, L.hourHandZ], {
    role: 'hour_hand',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: -1 / 720, spinAxis: 'z' }
  }));
  const hourOffset = makeOffsetGroup(hourPivot, 'hour_hand_offset', { rot: [0, 0, 0.98] });
  const hourLen = L.rDial * 0.52;
  const hourGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.010 * S, -0.024 * S],
    [0.010 * S, -0.024 * S],
    [0.012 * S, hourLen * 0.62],
    [0.018 * S, hourLen * 0.76],
    [0, hourLen],
    [-0.018 * S, hourLen * 0.76],
    [-0.012 * S, hourLen * 0.62]
  ], 0.005 * S, 0.0014 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 }));
  const hourMesh = markNamedPart(makeMesh('clock_hour_hand', hourGeo, matHand));
  hourOffset.add(hourMesh);
  hourGeo.dispose();

  const hourLumeGeo = makeRoundedBox(0.0055 * S, hourLen * 0.42, 0.0025 * S, 0.001 * S, 1, 2.2);
  const hourLume = makeMesh('clock_hour_lume', hourLumeGeo, matLume, false);
  hourLume.position.set(0, hourLen * 0.44, 0.0032 * S);
  hourOffset.add(hourLume);
  hourLumeGeo.dispose();

  // Minute Hand (ring_outer_pivot -> :10 preview via offset)
  const minPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0, L.minHandZ], {
    role: 'minute_hand',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: -1 / 60, spinAxis: 'z' }
  }));
  const minOffset = makeOffsetGroup(minPivot, 'minute_hand_offset', { rot: [0, 0, -1.047] });
  const minLen = L.rDial * 0.76;
  const minGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.008 * S, -0.028 * S],
    [0.008 * S, -0.028 * S],
    [0.009 * S, minLen * 0.80],
    [0, minLen],
    [-0.009 * S, minLen * 0.80]
  ], 0.0045 * S, 0.0012 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 }));
  const minMesh = markNamedPart(makeMesh('clock_minute_hand', minGeo, matHand));
  minOffset.add(minMesh);
  minGeo.dispose();

  const minLumeGeo = makeRoundedBox(0.0045 * S, minLen * 0.52, 0.0022 * S, 0.001 * S, 1, 2.2);
  const minLume = makeMesh('clock_minute_lume', minLumeGeo, matLume, false);
  minLume.position.set(0, minLen * 0.50, 0.003 * S);
  minOffset.add(minLume);
  minLumeGeo.dispose();

  // Second Hand (rotor_pivot -> :25 preview via offset)
  const secPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, 0, L.secHandZ], {
    role: 'second_hand',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: -1.0, spinAxis: 'z' }
  }));
  const secOffset = makeOffsetGroup(secPivot, 'second_hand_offset', { rot: [0, 0, -2.618] });
  const secLen = L.rDial * 0.84;
  const secGeo = makeBeveledExtrude([
    [-0.006 * S, -0.044 * S],
    [0.006 * S, -0.044 * S],
    [0.0035 * S, 0],
    [0.0028 * S, secLen * 0.92],
    [0, secLen],
    [-0.0028 * S, secLen * 0.92],
    [-0.0035 * S, 0]
  ], 0.0028 * S, 0.0008 * S, { axis: 'z', bevelSegments: 1 });
  const secMesh = markNamedPart(makeMesh('clock_second_hand', secGeo, matSecond));
  secOffset.add(secMesh);
  secGeo.dispose();

  // Domed Brass Center Nut Cap
  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.015 * S, 0.005 * S],
    [0.011 * S, 0.011 * S],
    [0, 0.014 * S]
  ], 14, null, 35));
  const centerCap = markNamedPart(makeMesh('clock_center_cap', capGeo, matTrim));
  centerCap.rotation.x = Math.PI / 2;
  centerCap.position.set(0, 0, L.centerCapZ);
  animGroup.add(centerCap);
  capGeo.dispose();

  // 6. Domed Front Crystal Lens (FrontSide, depthWrite: false, clear of centerCap)
  const rGlass = L.rBezelInner + 0.004 * S;
  const gThick = 0.004 * S;
  const glassGeo = makeLatheProfile([
    [0, L.glassDomeH - gThick],
    [rGlass * 0.45, L.glassDomeH * 0.82 - gThick],
    [rGlass * 0.80, L.glassDomeH * 0.42 - gThick],
    [rGlass - gThick, 0],
    [rGlass, 0],
    [rGlass * 0.82, L.glassDomeH * 0.45],
    [rGlass * 0.46, L.glassDomeH * 0.84],
    [0, L.glassDomeH]
  ], radialSeg, null, 45);
  const glassMesh = markNamedPart(makeMesh('clock_front_glass', glassGeo, matGlass, false));
  glassMesh.rotation.x = Math.PI / 2;
  glassMesh.position.set(0, 0, L.glassBaseZ);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 7. Structure Knob A: Twin Retro Alarm Bells + Arch Handle + Striker Hammer
  if (hasTopBells) {
    const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.rBell * 0.62],
      [L.rBell * 0.56, L.rBell * 0.48],
      [L.rBell * 0.88, L.rBell * 0.16],
      [L.rBell * 0.90, 0],
      [L.rBell, 0],
      [L.rBell * 0.98, L.rBell * 0.24],
      [L.rBell * 0.72, L.rBell * 0.60],
      [L.rBell * 0.34, L.rBell * 0.78],
      [0.012 * S, L.rBell * 0.82],
      [0.015 * S, L.rBell * 0.98],
      [0, L.rBell * 1.06]
    ], lodSeg(22, 14), null, 36));

    const bellSpreadDeg = 32;
    const bellRad = (bellSpreadDeg * Math.PI) / 180;
    const bellZ = L.caseD * 0.54;
    const bellRimDist = L.rCase + 0.022 * S;

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const ang = sx * bellRad;
      const stemBase = [Math.sin(ang) * (L.rCase - 0.016 * S), Math.cos(ang) * (L.rCase - 0.016 * S), bellZ];
      const stemTop = [Math.sin(ang) * (bellRimDist + L.rBell * 0.55), Math.cos(ang) * (bellRimDist + L.rBell * 0.55), bellZ];
      const stem = makeStrutBetween(`clock_bell_stem_${sideTag}`, stemBase, stemTop, 0.0085 * S, matTrim, {
        embed: 0.012 * S, radialSeg: 10, parent: animGroup
      });
      if (sideTag === 'l') markNamedPart(stem);

      const bell = markNamedPart(makeMesh(`clock_top_bell_${sideTag}`, bellGeo, matTrim));
      bell.position.set(Math.sin(ang) * bellRimDist, Math.cos(ang) * bellRimDist, bellZ);
      bell.rotation.z = -ang;
      animGroup.add(bell);
    }
    bellGeo.dispose();

    // Arch Carrying Handle bridging across both bell stems
    const handlePts = [];
    for (let i = 0; i <= 10; i++) {
      const u = -1 + (i / 10) * 2;
      const a = u * bellRad * 0.94;
      const rArc = L.rCase + 0.092 * S + (1 - u * u) * 0.026 * S;
      handlePts.push([Math.sin(a) * rArc, Math.cos(a) * rArc, bellZ]);
    }
    const handleGeo = makeTaperedTube(handlePts, 0.0075 * S, { tubularSeg: 16, radialSeg: 8, capEnds: true });
    const handleMesh = markNamedPart(makeMesh('clock_top_handle', handleGeo, matTrim));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    // Center Hammer Post & Striker Head
    makeStrutBetween('clock_hammer_post', [0, L.rCase - 0.014 * S, bellZ], [0, L.rCase + 0.056 * S, bellZ], 0.006 * S, matBack, {
      embed: 0.010 * S, radialSeg: 8, parent: animGroup
    });
    const hammerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.016 * S, 0.016 * S, 0.005 * S, 1, 2.5));
    const hammer = markNamedPart(makeMesh('clock_hammer_head', hammerGeo, matTrim));
    hammer.position.set(0, L.rCase + 0.058 * S, bellZ);
    animGroup.add(hammer);
    hammerGeo.dispose();
  }

  // 8. Structure Knob B: Lower Regulator Pendulum Case & Swinging Brass Pendulum
  let pendBoxMesh = null;
  if (hasPendulum) {
    const pBoxGeo = makeRecessedPanel(L.pendBoxW, L.pendBoxH, L.pendBoxD, 0.030 * S, L.pendBoxD * 0.72, 0.012 * S, { upAxis: '+z' });
    pendBoxMesh = markNamedPart(makeMesh('clock_pendulum_case', pBoxGeo, matCase));
    pendBoxMesh.position.set(0, L.pendBoxY, L.pendBoxD * 0.5);
    animGroup.add(pendBoxMesh);
    pBoxGeo.dispose();

    // Bottom Apron Molding & Turned Drop Finial
    const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pendBoxW * 1.08, 0.026 * S, L.pendBoxD * 1.08, 0.008 * S, 1, 2.6));
    const apron = makeMesh('clock_pendulum_apron', apronGeo, matCase);
    apron.position.set(0, L.pendBoxY - L.pendBoxH * 0.5 - 0.006 * S, L.pendBoxD * 0.5);
    animGroup.add(apron);
    apronGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.009 * S, 0.008 * S],
      [0.018 * S, 0.024 * S],
      [0.010 * S, 0.044 * S],
      [0.016 * S, 0.054 * S],
      [0, 0.058 * S]
    ], 14, null, 35));
    const finial = markNamedPart(makeMesh('clock_pendulum_finial', finialGeo, matTrim));
    finial.position.set(0, L.pendBoxY - L.pendBoxH * 0.5 - 0.068 * S, L.pendBoxD * 0.5);
    animGroup.add(finial);
    finialGeo.dispose();

    // Brass Window Trim Frame around pendulum bay
    const frameW = L.pendBoxW - 0.044 * S;
    const frameH = L.pendBoxH - 0.052 * S;
    const frameBarT = 0.012 * S;
    const frameZ = L.pendBoxD + 0.004 * S;
    const hBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameW + frameBarT, frameBarT, 0.010 * S, 0.003 * S, 1, 2.4));
    const vBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameBarT, frameH - frameBarT, 0.010 * S, 0.003 * S, 1, 2.4));
    for (const [tag, sy] of [['top', 1], ['bot', -1]]) {
      const bar = makeMesh(`clock_pend_frame_${tag}`, hBarGeo, matTrim);
      bar.position.set(0, L.pendBoxY + sy * frameH * 0.5, frameZ);
      animGroup.add(bar);
    }
    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
      const bar = makeMesh(`clock_pend_frame_${tag}`, vBarGeo, matTrim);
      bar.position.set(sx * frameW * 0.5, L.pendBoxY, frameZ);
      animGroup.add(bar);
    }
    hBarGeo.dispose();
    vBarGeo.dispose();

    // Pendulum Cavity Front Glass Pane
    const pGlassGeo = makeRoundedBox(frameW - 0.008 * S, frameH - 0.008 * S, 0.003 * S, 0.001 * S, 1, 2.0);
    const pGlass = makeMesh('clock_pendulum_glass', pGlassGeo, matGlass, false);
    pGlass.position.set(0, L.pendBoxY, L.pendBoxD - 0.002 * S);
    animGroup.add(pGlass);
    pGlassGeo.dispose();

    // Swinging Pendulum Pivot (zeroed rest pose, preview angle sunk in offset)
    const pendZ = L.pendBoxD * 0.56;
    const pendPivot = markNamedPart(mountPivotAtLocal('pendulum_pivot', animGroup, [0, L.pendPivotY, pendZ], {
      role: 'pendulum_swing',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-16, 16] },
      idleMotion: { swayAmpDeg: 10, swayHz: 0.5 }
    }));
    const pendOffset = makeOffsetGroup(pendPivot, 'pendulum_swing_offset', { rot: [0, 0, 0.14] });

    makeStrutBetween('clock_pendulum_rod', [0, 0, 0], [0, -L.pendRodLen, 0], 0.0055 * S, matTrim, {
      embed: 0.010 * S, radialSeg: 8, parent: pendOffset
    });

    const bobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.011 * S],
      [L.rBob * 0.65, -0.009 * S],
      [L.rBob, -0.003 * S],
      [L.rBob, 0.003 * S],
      [L.rBob * 0.65, 0.009 * S],
      [0, 0.011 * S]
    ], lodSeg(20, 12), null, 36));
    const bobMesh = markNamedPart(makeMesh('clock_pendulum_bob', bobGeo, matTrim));
    bobMesh.rotation.x = Math.PI / 2;
    bobMesh.position.set(0, -L.pendRodLen, 0);
    pendOffset.add(bobMesh);
    bobGeo.dispose();
  }

  // 9. Standard Sockets & Analytical Colliders
  addSocket('wall_mount', animGroup, [0, L.rCase * 0.54, 0], [0, Math.PI, 0], {
    provides: 'prop_small',
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.topSocketY, L.caseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(caseMesh, {
    name: 'col_clock_case',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (pendBoxMesh) {
    addAutoCollider(pendBoxMesh, {
      name: 'col_clock_pendulum',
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