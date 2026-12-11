// Asset: rotary_dial_desk_phone | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Iconic mid-century rotary dial desk telephone with perforated finger wheel, coiled cord, articulated cradle switchhook & handset.
// Rig: hinge_mechanism (lever_pivot switchhook + handset_pivot + dial_rotor_pivot) | PBR Vinyl-Chibi Studio Tier.

export const meta = {
  id: 'rotary_dial_desk_phone',
  name: 'Rotary Dial Desk Phone',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'interactive_dial', 'liftable_handset', 'customizable_colorway'],
  sceneTags: ['retro', 'phone', 'telephone', 'rotary', 'desk', 'office', 'vintage', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top cradle center for stacking a small prop or status signifier when handset is lifted',
    slot_1: 'Front-right status lamp mount for incoming-call or notification VFX signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'bakelite_black',
      options: ['bakelite_black', 'crimson_hotline', 'mint_diner', 'ivory_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.20,
      max: 0.30,
      step: 0.01
    },
    hasExternalBells: {
      type: 'boolean',
      group: 'structure',
      default: false
    },
    handsetLift: {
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
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.7,
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Bakelite 500',
      values: { colorway: 'bakelite_black', accentColor: '', bodyWidth: 0.24, hasExternalBells: false, handsetLift: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Diner',
      values: { colorway: 'mint_diner', accentColor: '', bodyWidth: 0.20, hasExternalBells: false, handsetLift: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Ivory Twin-Bell',
      values: { colorway: 'ivory_brass', accentColor: '', bodyWidth: 0.28, hasExternalBells: true, handsetLift: 0.5, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Red Hotline Incoming',
      values: { colorway: 'crimson_hotline', accentColor: '#FF3B6B', bodyWidth: 0.25, hasExternalBells: false, handsetLift: 0.7, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Twin-Bell Bakelite',
      values: { colorway: 'bakelite_black', accentColor: '#FF9E2C', bodyWidth: 0.30, hasExternalBells: true, handsetLift: 0.0, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'vintage_desk_lamp',
    'retro_rolodex_organizer',
    'vintage_typewriter',
    'desk_memo_notepad'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['bakelite_black', 'crimson_hotline', 'mint_diner', 'ivory_brass'], 'bakelite_black');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.20, 0.30, 0.24);
  const hasExternalBells = Boolean(options.hasExternalBells);
  const handsetLift = clamp(options.handsetLift, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasExternalBells, handsetLift, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    bakelite_black:  { body: '#2B3038', trim: '#C8D2DC', dark: '#1D2128', cord: '#22262E', dialBg: '#F6EFE0', jewel: '#FF9E2C', wheel: '#DCE6F2' },
    crimson_hotline: { body: '#C9303E', trim: '#D6DEE8', dark: '#361A20', cord: '#8E202B', dialBg: '#FFF7E8', jewel: '#FF3B6B', wheel: '#E6EFF8' },
    mint_diner:      { body: '#6BBFA8', trim: '#D8E2EC', dark: '#2F4844', cord: '#4D9482', dialBg: '#FFF8EB', jewel: '#00E5FF', wheel: '#EBF5F2' },
    ivory_brass:     { body: '#EDE4CE', trim: '#D4A24C', dark: '#4A3D2C', cord: '#7A6348', dialBg: '#FFFDF5', jewel: '#FF9E2C', wheel: '#F2E5C4' }
  };
  const pal = PALETTES[colorway] || PALETTES.bakelite_black;
  const jewelHex = resolveHex(accentColor, pal.jewel);

  const S = scaleVal;
  const baseW = bodyWidth * S;
  const baseD = 0.275 * S;
  const footH = 0.014 * S;
  const plinthH = 0.018 * S;
  const bodyH = 0.132 * S;
  const bodyBaseY = footH + plinthH;
  const pFrontBotZ = baseD * 0.49;
  const pFrontBotY = bodyH * 0.22;
  const pFrontTopZ = baseD * 0.03;
  const pFrontTopY = bodyH * 0.93;
  const slopeDz = pFrontBotZ - pFrontTopZ;
  const slopeDy = pFrontTopY - pFrontBotY;
  const dialTiltX = -Math.atan2(slopeDz, slopeDy);
  const dialCenterY = bodyBaseY + (pFrontBotY + pFrontTopY) * 0.5;
  const dialCenterZ = (pFrontBotZ + pFrontTopZ) * 0.5;
  const rDial = Math.min(baseW * 0.34, 0.072 * S);
  const rDialPlate = rDial * 0.84;
  const rFingerHole = rDial * 0.132;
  const cradleHalfX = baseW * 0.30;
  const cradleZ = -baseD * 0.17;
  const cradleBaseY = bodyBaseY + bodyH * 0.92;
  const cradleH = 0.044 * S;
  const cradleSeatY = cradleBaseY + cradleH * 0.62;
  const handsetHalfW = Math.max(baseW * 0.62, 0.148 * S);
  const rEarCup = 0.042 * S;
  const rMouthCup = 0.038 * S;
  const rFoot = 0.018 * S;
  const rBell = 0.034 * S;
  const dialSpinRad = handsetLift * 1.15;

  const L = strictLayout({
    S, baseW, baseD, footH, plinthH, bodyH, bodyBaseY,
    pFrontBotZ, pFrontBotY, pFrontTopZ, pFrontTopY,
    dialTiltX, dialCenterY, dialCenterZ,
    rDial, rDialPlate, rFingerHole,
    cradleHalfX, cradleZ, cradleBaseY, cradleH, cradleSeatY,
    handsetHalfW, rEarCup, rMouthCup, rFoot, rBell, dialSpinRad
  });

  const matBody = makeMat('mat_phone_body', 'primary_surface', {
    color: pal.body, roughness: 0.28, metalness: 0.06,
    clearcoat: 0.42, clearcoatRoughness: 0.18,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_phone_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
  });
  const matDark = makeMat('mat_phone_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.52, metalness: 0.38, hdrMetalness: 0.72
  });
  const matRubber = makeMat('mat_phone_rubber', 'secondary_trim', {
    color: pal.cord, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matDialBg = makeMat('mat_phone_dial_bg', 'primary_surface', {
    color: pal.dialBg, roughness: 0.38, metalness: 0.02
  });
  const matWheel = makeMat('mat_phone_wheel', 'glass_clear', {
    color: pal.wheel, roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.64, side: THREE.FrontSide, depthWrite: false
  });
  const matJewel = makeMat('mat_phone_jewel', 'emissive_core', {
    color: jewelHex, roughness: 0.10, metalness: 0.12,
    emissive: jewelHex, emissiveIntensity: nightMode ? 1.55 : 0.16,
    dayEmissive: jewelHex, dayEmissiveIntensity: 0.16,
    nightEmissive: jewelHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.bakelite_black;
    const jHex = rHex(applied.accentColor, p.jewel);
    if (matByName.mat_phone_body) matByName.mat_phone_body.color.set(p.body);
    if (matByName.mat_phone_trim) matByName.mat_phone_trim.color.set(p.trim);
    if (matByName.mat_phone_dark) matByName.mat_phone_dark.color.set(p.dark);
    if (matByName.mat_phone_rubber) matByName.mat_phone_rubber.color.set(p.cord);
    if (matByName.mat_phone_dial_bg) matByName.mat_phone_dial_bg.color.set(p.dialBg);
    if (matByName.mat_phone_wheel) matByName.mat_phone_wheel.color.set(p.wheel);
    if (matByName.mat_phone_jewel) {
      matByName.mat_phone_jewel.color.set(jHex);
      setDayEmissive(matByName.mat_phone_jewel, jHex, 0.16);
      setNightEmissive(matByName.mat_phone_jewel, jHex, 1.55);
    }
  });

  // 1. Rubber Feet & Stepped Base Plinth
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot * 1.05, L.footH * 0.45],
    [L.rFoot * 0.88, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`phone_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.38), 0, sz * (L.baseD * 0.37));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = makeRoundedBox(L.baseW * 0.98, L.plinthH + 0.010 * S, L.baseD * 0.99, 0.008 * S, 2, 2.5);
  const plinthMesh = markNamedPart(makeMesh('phone_base_plinth', plinthGeo, matDark));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const trimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 1.01, 0.010 * S, L.baseD * 1.01, 0.004 * S, 1, 2.8));
  const trimBand = makeMesh('phone_base_trim', trimBandGeo, matTrim);
  trimBand.position.set(0, L.bodyBaseY + 0.004 * S, 0);
  animGroup.add(trimBand);
  trimBandGeo.dispose();

  // 2. Sculpted Sloped Main Housing (Side Profile Extruded Along X)
  const shellProfile = [
    [-L.baseD * 0.48, -0.006 * S],
    [L.pFrontBotZ, -0.006 * S],
    [L.pFrontBotZ, L.pFrontBotY],
    [L.pFrontTopZ, L.pFrontTopY],
    [-L.baseD * 0.34, L.bodyH * 0.96],
    [-L.baseD * 0.48, L.bodyH * 0.68]
  ];
  const shellGeo = makeBeveledExtrude(shellProfile, L.baseW * 0.88, 0.016 * S, {
    axis: 'x', cornerRadius: 0.020 * S, cornerSegments: 4, bevelSegments: 2, smoothBevel: true
  });
  const shellMesh = markNamedPart(makeMesh('phone_main_housing', shellGeo, matBody));
  shellMesh.position.set(0, L.bodyBaseY, 0);
  animGroup.add(shellMesh);
  shellGeo.dispose();

  // Rear Acoustic Vent Grille & Wall-Line Cord Grommet (Back-3/4 Polish)
  const rearGrilleGeo = makeRecessedPanel(L.baseW * 0.56, L.bodyH * 0.34, 0.024 * S, 0.010 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' });
  const rearGrille = markNamedPart(makeMesh('phone_rear_grille', rearGrilleGeo, matDark));
  rearGrille.position.set(0, L.bodyBaseY + L.bodyH * 0.34, -L.baseD * 0.475);
  animGroup.add(rearGrille);
  rearGrilleGeo.dispose();

  const louverGeo = makeRoundedBox(L.baseW * 0.44, 0.0045 * S, 0.008 * S, 0.0018 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const louv = makeMesh(`phone_rear_louver_${i + 1}`, louverGeo, matTrim);
    louv.position.set(0, L.bodyBaseY + L.bodyH * (0.24 + i * 0.068), -L.baseD * 0.482);
    animGroup.add(louv);
  }
  louverGeo.dispose();

  const rearGrommetGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.011 * S, 0.014 * S], [0.007 * S, 0.022 * S], [0, 0.022 * S]
  ], 10);
  const rearGrommet = makeMesh('phone_wall_cord_grommet', rearGrommetGeo, matRubber);
  rearGrommet.rotation.x = -Math.PI * 0.5;
  rearGrommet.position.set(-L.baseW * 0.24, L.bodyBaseY + 0.018 * S, -L.baseD * 0.47);
  animGroup.add(rearGrommet);
  rearGrommetGeo.dispose();

  const wallCordGeo = makeTaperedTube([
    [-L.baseW * 0.24, L.bodyBaseY + 0.018 * S, -L.baseD * 0.48],
    [-L.baseW * 0.28, L.footH + 0.009 * S, -L.baseD * 0.56],
    [-L.baseW * 0.16, L.footH + 0.006 * S, -L.baseD * 0.62]
  ], 0.0048 * S, 16, 6);
  const wallCord = makeMesh('phone_wall_cord_stub', wallCordGeo, matRubber);
  animGroup.add(wallCord);
  wallCordGeo.dispose();

  // Front-Right Incoming-Call Status Lamp (Affordance + Night Focal Accent)
  const lampPos = [L.baseW * 0.36, L.bodyBaseY + L.pFrontBotY + 0.012 * S, L.pFrontBotZ - 0.016 * S];
  const lampBezelGeo = makeLatheProfile([
    [0, -0.010 * S], [0.013 * S, -0.010 * S], [0.013 * S, 0.005 * S], [0.010 * S, 0.008 * S], [0, 0.008 * S]
  ], 14);
  const lampBezel = makeMesh('phone_status_bezel', lampBezelGeo, matTrim);
  lampBezel.rotation.x = Math.PI * 0.5 + L.dialTiltX;
  lampBezel.position.set(lampPos[0], lampPos[1], lampPos[2]);
  animGroup.add(lampBezel);
  lampBezelGeo.dispose();

  const lampJewelGeo = makeLatheProfile([
    [0, 0], [0.0095 * S, 0], [0.009 * S, 0.007 * S], [0.005 * S, 0.012 * S], [0, 0.013 * S]
  ], 14);
  const lampJewel = markNamedPart(makeMesh('phone_status_jewel', lampJewelGeo, matJewel, false));
  lampJewel.rotation.x = Math.PI * 0.5 + L.dialTiltX;
  lampJewel.position.set(lampPos[0], lampPos[1], lampPos[2]);
  animGroup.add(lampJewel);
  lampJewelGeo.dispose();

  // 3. Rotary Dial Assembly (Mounted Perpendicular to Sloped Front Face)
  const dialMountFrame = makeGroup('dial_mount_frame');
  dialMountFrame.position.set(0, L.dialCenterY, L.dialCenterZ);
  dialMountFrame.rotation.x = L.dialTiltX;
  animGroup.add(dialMountFrame);

  const bezelGeo = makeLatheProfile([
    [0, -0.014 * S], [L.rDial * 1.06, -0.014 * S], [L.rDial * 1.06, 0.006 * S],
    [L.rDial * 0.98, 0.013 * S], [L.rDial * 0.86, 0.013 * S], [L.rDial * 0.86, 0.003 * S],
    [0, 0.003 * S]
  ], 28);
  const bezelMesh = markNamedPart(makeMesh('dial_outer_bezel', bezelGeo, matTrim));
  bezelMesh.rotation.x = Math.PI * 0.5;
  dialMountFrame.add(bezelMesh);
  bezelGeo.dispose();

  const circlePts = (r, seg = 24, cx = 0, cy = 0) => {
    const pts = [];
    for (let i = 0; i < seg; i++) {
      const a = (i / seg) * Math.PI * 2;
      pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
    }
    return pts;
  };

  const dialPlateGeo = makeBeveledExtrude(circlePts(L.rDialPlate, 28), 0.006 * S, 0.0015 * S, {
    axis: 'z', bevelSegments: 1
  });
  const dialPlateMesh = markNamedPart(makeMesh('dial_number_plate', dialPlateGeo, matDialBg));
  dialPlateMesh.position.set(0, 0, 0.005 * S);
  dialMountFrame.add(dialPlateMesh);
  dialPlateGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_rotary_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.48;
    ctx2d.fillStyle = '#F8F2E4';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#2A2F38';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.94, 0, Math.PI * 2);
    ctx2d.stroke();

    const labels = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];
    const sub = ['', 'ABC', 'DEF', 'GHI', 'JKL', 'MNO', 'PRS', 'TUV', 'WXY', 'OPR'];
    for (let i = 0; i < 10; i++) {
      const deg = 52 + i * 26.5;
      const rad = (deg * Math.PI) / 180;
      const px = cx + Math.cos(rad) * r * 0.72;
      const py = cy - Math.sin(rad) * r * 0.72;

      ctx2d.fillStyle = '#242932';
      ctx2d.beginPath();
      ctx2d.arc(px, py, r * 0.125, 0, Math.PI * 2);
      ctx2d.fill();

      ctx2d.fillStyle = '#FFFDF7';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(labels[i], px, py - 5, r * 0.22);

      if (sub[i]) {
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 12px sans-serif';
        ctx2d.fillText(sub[i], px, py + 17, r * 0.22);
      }
    }

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.38, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#B89550';
    ctx2d.lineWidth = 5;
    ctx2d.stroke();

    ctx2d.fillStyle = '#242932';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('555-0192', cx, cy - 8, r * 0.64);
    ctx2d.fillStyle = '#7A828E';
    ctx2d.font = 'bold 15px sans-serif';
    ctx2d.fillText('BELL 500', cx, cy + 20, r * 0.60);
  }, {
    width: 512, height: 512, roughness: 0.34, metalness: 0.04,
    clipCircle: true,
    dayEmissive: '#FFF0D0', dayEmissiveIntensity: 0.0,
    nightEmissive: '#FFE4A8', nightEmissiveIntensity: nightMode ? 0.42 : 0.0
  });

  mountSurfaceDecal('dial_numbers_decal', dialPlateMesh, matDialDecal, [L.rDialPlate * 1.88, L.rDialPlate * 1.88], {
    face: '+z', shape: 'circle', surfaceOffset: 0.003 * S, parent: dialMountFrame
  });

  // Rotating Perforated Finger Wheel (Zeroed Pivot + Offset Sink)
  const dialRotorPivot = markNamedPart(mountPivotAtLocal('dial_rotor_pivot', dialMountFrame, [0, 0, 0.0155 * S], {
    role: 'rotary_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-300, 0] }
  }));
  const dialSpinOffset = makeOffsetGroup(dialRotorPivot, 'dial_spin_offset', { rot: [0, 0, -L.dialSpinRad] });

  const fingerHoles = [];
  for (let i = 0; i < 10; i++) {
    const deg = 52 + i * 26.5;
    const rad = (deg * Math.PI) / 180;
    const hx = Math.cos(rad) * L.rDial * 0.64;
    const hy = Math.sin(rad) * L.rDial * 0.64;
    fingerHoles.push(circlePts(L.rFingerHole, 12, hx, hy));
  }
  const wheelGeo = makeBeveledExtrude(circlePts(L.rDial * 0.89, 28), 0.0055 * S, 0.0018 * S, {
    axis: 'z', bevelSegments: 1, holes: fingerHoles
  });
  const wheelMesh = markNamedPart(makeMesh('dial_finger_wheel', wheelGeo, matWheel, false));
  dialSpinOffset.add(wheelMesh);
  wheelGeo.dispose();

  const centerCapGeo = makeLatheProfile([
    [0, 0], [L.rDial * 0.33, 0], [L.rDial * 0.35, 0.005 * S],
    [L.rDial * 0.31, 0.009 * S], [0, 0.010 * S]
  ], 20);
  const centerCap = makeMesh('dial_center_cap', centerCapGeo, matTrim);
  centerCap.rotation.x = Math.PI * 0.5;
  centerCap.position.set(0, 0, 0.002 * S);
  dialSpinOffset.add(centerCap);
  centerCapGeo.dispose();

  // Stationary Chrome Finger Stop Hook (4 o'clock)
  const stopAng = -0.62;
  const stopGeo = makeTaperedTube([
    [Math.cos(stopAng) * L.rDial * 0.96, Math.sin(stopAng) * L.rDial * 0.96, 0.005 * S],
    [Math.cos(stopAng) * L.rDial * 0.92, Math.sin(stopAng) * L.rDial * 0.92, 0.025 * S],
    [Math.cos(stopAng) * L.rDial * 0.62, Math.sin(stopAng) * L.rDial * 0.62, 0.026 * S],
    [Math.cos(stopAng) * L.rDial * 0.55, Math.sin(stopAng) * L.rDial * 0.55, 0.020 * S]
  ], [0.0042 * S, 0.0038 * S, 0.0036 * S, 0.0028 * S], 14, 8, { profile: 'strap', aspect: 1.4 });
  const fingerStop = markNamedPart(makeMesh('dial_finger_stop', stopGeo, matTrim));
  dialMountFrame.add(fingerStop);
  stopGeo.dispose();

  // 4. Cradle Forks & Articulated Switchhook Plungers (lever_pivot)
  const cradleForkProfile = [
    [-0.036 * S, -0.010 * S],
    [0.036 * S, -0.010 * S],
    [0.032 * S, L.cradleH],
    [0.018 * S, L.cradleH],
    [0.014 * S, L.cradleH * 0.42],
    [-0.014 * S, L.cradleH * 0.42],
    [-0.018 * S, L.cradleH],
    [-0.032 * S, L.cradleH]
  ];
  const cradleForkGeo = makeBeveledExtrude(cradleForkProfile, 0.024 * S, 0.005 * S, {
    axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1, smoothBevel: true
  });
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const fork = markNamedPart(makeMesh(`cradle_fork_${side}`, cradleForkGeo, matBody));
    fork.position.set(sx * L.cradleHalfX, L.cradleBaseY, L.cradleZ);
    animGroup.add(fork);
  }
  cradleForkGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.cradleBaseY + 0.006 * S, L.cradleZ], {
    role: 'switchhook_plunger',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, 0.016 * S] },
    defaultOpenRatio: handsetLift
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_slide_offset', { pos: [0, handsetLift * 0.014 * S, 0] });

  const plungerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.024 * S, 0.022 * S, 0.004 * S, 1, 2.6));
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const plunger = makeMesh(`switchhook_plunger_${side}`, plungerGeo, matTrim);
    plunger.position.set(sx * L.cradleHalfX * 0.56, 0.004 * S, 0);
    leverOffset.add(plunger);
  }
  plungerGeo.dispose();

  // Optional External Twin Brass/Chrome Ringer Bells (Structure Knob)
  if (hasExternalBells) {
    const bellGeo = makeLatheProfile([
      [0, 0], [L.rBell * 0.22, 0], [L.rBell * 0.22, 0.010 * S],
      [L.rBell, 0.010 * S], [L.rBell * 0.96, 0.026 * S],
      [L.rBell * 0.65, 0.038 * S], [0, 0.042 * S]
    ], 22);
    const finialGeo = makeLatheProfile([
      [0, 0], [0.006 * S, 0], [0.008 * S, 0.008 * S], [0, 0.013 * S]
    ], 10);
    const bellY = L.bodyBaseY + L.bodyH * 0.86;
    const bellZ = -L.baseD * 0.38;
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const bx = sx * L.baseW * 0.27;
      makeStrutBetween(`bell_post_${side}`, [bx, bellY - 0.020 * S, bellZ + 0.010 * S], [bx, bellY + 0.012 * S, bellZ - 0.006 * S], 0.0065 * S, matDark, { parent: animGroup });
      const bell = markNamedPart(makeMesh(`ringer_bell_${side}`, bellGeo, matTrim));
      bell.position.set(bx, bellY + 0.006 * S, bellZ - 0.004 * S);
      bell.rotation.x = -0.32;
      bell.rotation.z = -sx * 0.22;
      animGroup.add(bell);

      const finial = makeMesh(`ringer_finial_${side}`, finialGeo, matDark);
      finial.position.set(bx + sx * 0.009 * S, bellY + 0.046 * S, bellZ - 0.016 * S);
      finial.rotation.x = -0.32;
      finial.rotation.z = -sx * 0.22;
      animGroup.add(finial);
    }
    bellGeo.dispose();
    finialGeo.dispose();

    makeStrutBetween('bell_clapper_stem', [0, bellY - 0.016 * S, bellZ + 0.004 * S], [0, bellY + 0.030 * S, bellZ - 0.014 * S], 0.0038 * S, matTrim, { parent: animGroup });
    const clapperHead = makeMesh('bell_clapper_head', new THREE.SphereGeometry(0.010 * S, 10, 8), matTrim);
    clapperHead.position.set(0, bellY + 0.032 * S, bellZ - 0.015 * S);
    animGroup.add(clapperHead);
  } else {
    const carryBarGeo = makeRoundedBox(L.baseW * 0.36, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.5);
    const carryBar = makeMesh('phone_rear_carry_lip', carryBarGeo, matDark);
    carryBar.position.set(0, L.bodyBaseY + L.bodyH * 0.84, -L.baseD * 0.38);
    animGroup.add(carryBar);
    carryBarGeo.dispose();
  }

  // 5. Sculpted Classic Handset (handset_pivot -> handset_lift_offset)
  const liftPos = [0, handsetLift * 0.092 * S, handsetLift * 0.032 * S];
  const liftRot = [-handsetLift * 0.26, handsetLift * 0.20, handsetLift * 0.12];

  const handsetPivot = markNamedPart(mountPivotAtLocal('handset_pivot', animGroup, [0, L.cradleSeatY, L.cradleZ], {
    role: 'handset_lift',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-45, 25], y: [-45, 45], z: [-30, 30] },
    defaultOpenRatio: handsetLift
  }));
  const handsetOffset = makeOffsetGroup(handsetPivot, 'handset_lift_offset', { pos: liftPos, rot: liftRot });

  const handlePts = [
    [-L.handsetHalfW * 0.90, -0.012 * S, 0.004 * S],
    [-L.handsetHalfW * 0.56, 0.018 * S, -0.002 * S],
    [0, 0.028 * S, -0.004 * S],
    [L.handsetHalfW * 0.56, 0.018 * S, -0.002 * S],
    [L.handsetHalfW * 0.90, -0.012 * S, 0.004 * S]
  ];
  const handleRadii = [0.021 * S, 0.017 * S, 0.0155 * S, 0.017 * S, 0.021 * S];
  const handleGeo = makeTaperedTube(handlePts, handleRadii, 24, 12, { profile: 'rect', squareness: 0.42, aspect: 1.15 });
  const handleMesh = markNamedPart(makeMesh('handset_handle', handleGeo, matBody));
  handsetOffset.add(handleMesh);
  handleGeo.dispose();

  const buildHandsetCup = (namePrefix, sx, rCup) => {
    const cupGroup = makeGroup(`${namePrefix}_group`);
    cupGroup.position.set(sx * L.handsetHalfW * 0.92, -0.008 * S, 0.006 * S);
    cupGroup.rotation.z = sx * 0.26;
    cupGroup.rotation.x = 0.14;
    handsetOffset.add(cupGroup);

    const cupGeo = makeLatheProfile([
      [0, 0.018 * S], [rCup * 0.46, 0.018 * S], [rCup * 0.62, 0.006 * S],
      [rCup, -0.018 * S], [rCup * 0.96, -0.032 * S], [rCup * 0.80, -0.036 * S],
      [0, -0.036 * S]
    ], 22);
    const cupMesh = markNamedPart(makeMesh(`${namePrefix}_bell`, cupGeo, matBody));
    cupGroup.add(cupMesh);
    cupGeo.dispose();

    const ringGeo = makeLatheProfile([
      [rCup * 0.94, -0.020 * S], [rCup * 1.03, -0.022 * S],
      [rCup * 1.03, -0.030 * S], [rCup * 0.94, -0.032 * S]
    ], 20);
    const ringMesh = makeMesh(`${namePrefix}_trim_ring`, ringGeo, matTrim);
    cupGroup.add(ringMesh);
    ringGeo.dispose();

    const grilleGeo = makeLatheProfile([
      [0, -0.034 * S], [rCup * 0.74, -0.034 * S], [rCup * 0.72, -0.039 * S], [0, -0.040 * S]
    ], 18);
    const grilleMesh = makeMesh(`${namePrefix}_grille`, grilleGeo, matDark);
    cupGroup.add(grilleMesh);
    grilleGeo.dispose();
  };
  buildHandsetCup('handset_earpiece', -1, L.rEarCup);
  buildHandsetCup('handset_mouthpiece', 1, L.rMouthCup);

  // 6. Dynamic Helical Coiled Handset Cord (Tracks Lifted Handset Earpiece)
  const cordStart = new THREE.Vector3(-L.baseW * 0.44, L.bodyBaseY + 0.024 * S, -L.baseD * 0.04);
  const cordGrommet = makeMesh('phone_handset_cord_grommet', new THREE.CylinderGeometry(0.009 * S, 0.010 * S, 0.014 * S, 10), matRubber);
  cordGrommet.rotation.z = Math.PI * 0.5;
  cordGrommet.position.copy(cordStart);
  animGroup.add(cordGrommet);

  const cordEnd = new THREE.Vector3(-L.handsetHalfW * 0.94, -0.028 * S, 0.010 * S)
    .applyEuler(new THREE.Euler(liftRot[0], liftRot[1], liftRot[2], 'XYZ'))
    .add(new THREE.Vector3(liftPos[0], L.cradleSeatY + liftPos[1], L.cradleZ + liftPos[2]));

  const coilPts = [];
  const coilTurns = 12;
  const totalSteps = 84;
  const rCoil = 0.011 * S;
  const sagDrop = (0.048 - handsetLift * 0.024) * S;
  const outBulgeX = -0.056 * S;
  for (let i = 0; i <= totalSteps; i++) {
    const t = i / totalSteps;
    const basePt = new THREE.Vector3().lerpVectors(cordStart, cordEnd, t);
    const arch = Math.sin(t * Math.PI);
    basePt.x += outBulgeX * arch;
    basePt.y -= sagDrop * arch;
    basePt.z += 0.028 * S * arch;

    const env = Math.sin(t * Math.PI);
    const ang = t * coilTurns * Math.PI * 2;
    const offX = Math.cos(ang) * rCoil * env;
    const offZ = Math.sin(ang) * rCoil * env;
    coilPts.push([basePt.x + offX, Math.max(L.footH * 0.6, basePt.y), basePt.z + offZ]);
  }
  const coiledCordGeo = makeTaperedTube(coilPts, 0.0038 * S, totalSteps, 6);
  const coiledCord = markNamedPart(makeMesh('phone_coiled_cord', coiledCordGeo, matRubber));
  animGroup.add(coiledCord);
  coiledCordGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.cradleBaseY + L.cradleH + 0.032 * S, L.cradleZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [lampPos[0], lampPos[1] + 0.012 * S, lampPos[2] + 0.010 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_phone_body',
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