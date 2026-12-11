// Asset: rotary_dial_phone | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Direct-to-Engine Zero-Rest-Pose

export const meta = {
  id: 'rotary_dial_phone',
  name: 'Rotary Dial Phone',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_dial', 'detachable_handset', 'customizable_colorway'],
  sceneTags: ['retro', 'phone', 'telephone', 'vintage', 'desk', 'office', 'prop', 'communication'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Cradle switch rest anchor for handset or status VFX',
    top_stack: 'Top center of handset grip for small status indicators or props',
    slot_1: 'Front memo pad or desk token placement slot'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'bakelite_black',
      options: ['bakelite_black', 'crimson_executive', 'mint_diner', 'ivory_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    baseWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.36,
      max: 0.54,
      step: 0.02
    },
    hasTwinBellsAndMemoPad: {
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
      label: 'Classic Bakelite Desk Phone',
      values: { colorway: 'bakelite_black', accentColor: '', baseWidth: 0.44, hasTwinBellsAndMemoPad: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Bedroom Extension',
      values: { colorway: 'mint_diner', accentColor: '', baseWidth: 0.36, hasTwinBellsAndMemoPad: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Crimson Hotline Off-Hook',
      values: { colorway: 'crimson_executive', accentColor: '', baseWidth: 0.54, hasTwinBellsAndMemoPad: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late Night Ringing Noir Phone',
      values: { colorway: 'bakelite_black', accentColor: '#FF9E2C', baseWidth: 0.46, hasTwinBellsAndMemoPad: true, openAmount: 0.40, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Ivory Brass Hotel Concierge Phone',
      values: { colorway: 'ivory_brass', accentColor: '#00E5FF', baseWidth: 0.50, hasTwinBellsAndMemoPad: false, openAmount: 0.25, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_typewriter_desk',
    'brass_banker_lamp',
    'retro_tube_radio',
    'rotary_intercom_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeRecessedPanel, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, makeStrutBetween,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['bakelite_black', 'crimson_executive', 'mint_diner', 'ivory_brass'], 'bakelite_black');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const baseWidth = clamp(options.baseWidth, 0.36, 0.54, 0.44);
  const hasTwinBellsAndMemoPad = options.hasTwinBellsAndMemoPad !== undefined ? Boolean(options.hasTwinBellsAndMemoPad) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, baseWidth, hasTwinBellsAndMemoPad, openAmount, nightMode, scale: scaleVal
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
    bakelite_black:    { shell: '#262A30', trim: '#D4A24C', chrome: '#B8C4D0', cord: '#1C1F24', rubber: '#3A414A', card: '#FFF6E5', lamp: '#FF9E2C' },
    crimson_executive: { shell: '#C93B4B', trim: '#D4A24C', chrome: '#DCE4EC', cord: '#6E222B', rubber: '#2E333B', card: '#FFF6E5', lamp: '#FF9E2C' },
    mint_diner:        { shell: '#3B8C5A', trim: '#B8C4D0', chrome: '#DCE4EC', cord: '#285E3D', rubber: '#3A414A', card: '#FFF6E5', lamp: '#00E5FF' },
    ivory_brass:       { shell: '#E2C285', trim: '#D4A24C', chrome: '#D4A24C', cord: '#6E4726', rubber: '#5A3A22', card: '#FFF6E5', lamp: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.bakelite_black;
  const lampHex = resolveHex(accentColor, pal.lamp);

  const S = scaleVal;
  const bodyW = baseWidth * S;
  const bodyD = 0.38 * S;
  const footH = 0.022 * S;
  const plinthH = 0.048 * S;
  const turretH = 0.165 * S;
  const turretTopY = footH + plinthH + turretH;
  const slopeAngleRad = 0.44;
  const dialCenterY = footH + plinthH + turretH * 0.56;
  const dialCenterZ = bodyD * 0.24;
  const rDial = Math.min(bodyW, bodyD) * 0.285;
  const cradleY = turretTopY + 0.024 * S;
  const cradleZ = -bodyD * 0.12;
  const handsetSpanX = bodyW * 1.14;
  const rEarCup = 0.068 * S;

  const L = strictLayout({
    S,
    bodyW,
    bodyD,
    footH,
    plinthH,
    turretH,
    turretTopY,
    slopeAngleRad,
    dialCenterY,
    dialCenterZ,
    rDial,
    cradleY,
    cradleZ,
    handsetSpanX,
    rEarCup,
    hasTwinBellsAndMemoPad,
    openAmount,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matShell = makeMat('mat_phone_shell', 'primary_surface', {
    color: pal.shell,
    roughness: 0.42,
    metalness: 0.06,
    hdrClearcoat: 0.35,
    hdrClearcoatRoughness: 0.22
  });
  const matTrim = makeMat('mat_phone_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matChrome = makeMat('mat_phone_chrome', 'metal_hardware', {
    color: pal.chrome,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matCord = makeMat('mat_phone_cord', 'secondary_trim', {
    color: pal.cord,
    roughness: 0.76,
    metalness: 0.03,
    microTexture: true,
    microKind: 'rubber'
  });
  const matRubber = makeMat('mat_phone_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matCard = makeMat('mat_phone_card', 'cloth_accent', {
    color: pal.card,
    roughness: 0.72,
    metalness: 0.02
  });
  const matLamp = makeMat('mat_phone_lamp', 'emissive_core', {
    color: lampHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: lampHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: lampHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: lampHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_phone_dial_decal', (ctx, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx.fillStyle = '#FFF6E5';
    ctx.beginPath();
    ctx.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#3A414A';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = '#D4A24C';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, cy, w * 0.21, 0, Math.PI * 2);
    ctx.stroke();

    const digits = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];
    ctx.fillStyle = '#1C1F24';
    ctx.font = 'bold 28px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const rRing = w * 0.335;
    for (let i = 0; i < 10; i++) {
      const ang = -Math.PI * 0.18 + i * (Math.PI * 1.42 / 9);
      const dx = cx + Math.cos(ang) * rRing;
      const dy = cy + Math.sin(ang) * rRing;
      ctx.fillStyle = '#EAE0CC';
      ctx.beginPath();
      ctx.arc(dx, dy, 19, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#8B7755';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#1C1F24';
      ctx.fillText(digits[i], dx, dy + 1, 28);
    }

    ctx.fillStyle = '#C93B4B';
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText('HOTLINE', cx, cy - 10, 72);
    ctx.fillStyle = '#262A30';
    ctx.font = 'bold 13px monospace';
    ctx.fillText('KL-5-0199', cx, cy + 10, 76);
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.36,
    metalness: 0.08,
    dayEmissive: '#FFF6E5',
    dayEmissiveIntensity: 0.04,
    nightEmissive: lampHex,
    nightEmissiveIntensity: 0.55
  });

  const matRearPlateDecal = makeCanvasDecal('mat_phone_rear_decal', (ctx, w, h) => {
    ctx.fillStyle = '#2A2F37';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#D4A24C';
    ctx.lineWidth = 6;
    ctx.strokeRect(8, 8, w - 16, h - 16);
    ctx.fillStyle = '#D4A24C';
    ctx.font = 'bold 20px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('TELEKOM SERIES V1', w * 0.5, h * 0.36, w - 32);
    ctx.fillStyle = '#B8C4D0';
    ctx.font = '16px monospace';
    ctx.fillText('600 OHM · PULSE', w * 0.5, h * 0.68, w - 32);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.35 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.bakelite_black;
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_phone_shell) matByName.mat_phone_shell.color.set(p.shell);
    if (matByName.mat_phone_trim) matByName.mat_phone_trim.color.set(p.trim);
    if (matByName.mat_phone_chrome) matByName.mat_phone_chrome.color.set(p.chrome);
    if (matByName.mat_phone_cord) matByName.mat_phone_cord.color.set(p.cord);
    if (matByName.mat_phone_rubber) matByName.mat_phone_rubber.color.set(p.rubber);
    if (matByName.mat_phone_card) matByName.mat_phone_card.color.set(p.card);
    if (matByName.mat_phone_lamp) {
      matByName.mat_phone_lamp.color.set(lHex);
      setDayEmissive(matByName.mat_phone_lamp, lHex, 0.20);
      setNightEmissive(matByName.mat_phone_lamp, lHex, 1.45);
    }
    if (matByName.mat_phone_dial_decal) {
      setDayEmissive(matByName.mat_phone_dial_decal, '#FFF6E5', 0.04);
      setNightEmissive(matByName.mat_phone_dial_decal, lHex, 0.55);
    }
  });

  // 1. Rubber Feet (4x) + Stepped Base Plinth + Brass Trim Collar
  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.040 * S, L.footH * 0.5],
    [0.034 * S, L.footH + 0.010 * S],
    [0, L.footH + 0.010 * S]
  ], 14));
  for (const [ix, sx] of [-1, 1].entries()) {
    for (const [iz, sz] of [-1, 1].entries()) {
      const foot = makeMesh(`phone_foot_${ix}_${iz}`, footGeo, matRubber);
      foot.position.set(
        sx * (L.bodyW * 0.40),
        0,
        sz * (L.bodyD * 0.38)
      );
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW,
    L.plinthH,
    L.bodyD,
    0.018 * S,
    { segments: 2, smoothness: L.smoothness, taper: 0.94, taperAnchor: 'bottom' }
  ));
  const plinthMesh = markNamedPart(makeMesh('phone_base_plinth', plinthGeo, matShell));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5 - 0.004 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW * 0.93,
    0.018 * S,
    L.bodyD * 0.92,
    0.006 * S,
    { segments: 2, smoothness: L.smoothness }
  ));
  const collarBand = makeMesh('phone_brass_collar', collarBandGeo, matTrim);
  collarBand.position.set(0, L.footH + L.plinthH - 0.002 * S, 0);
  animGroup.add(collarBand);
  collarBandGeo.dispose();

  // 2. Sculpted Sloped Turret Body (makeLoftSurface along Y with sloped front face)
  const turretPath = [
    [0, L.footH + L.plinthH - 0.008 * S, 0],
    [0, L.footH + L.plinthH + L.turretH * 0.48, -0.016 * S],
    [0, L.turretTopY, -0.044 * S]
  ];
  const turretStations = [
    { t: 0.0, profile: 'rect', scaleX: L.bodyW * 0.88, scaleY: L.bodyD * 0.86 },
    { t: 0.52, profile: 'rect', scaleX: L.bodyW * 0.78, scaleY: L.bodyD * 0.72 },
    { t: 1.0, profile: 'rect', scaleX: L.bodyW * 0.66, scaleY: L.bodyD * 0.48 }
  ];
  const turretGeo = bakeConvexEdgeHighlight(makeLoftSurface(turretPath, turretStations, {
    tubularSeg: 14,
    radialSeg: 20,
    normalHint: [1, 0, 0],
    binormalHint: [0, 0, 1],
    smoothCapNormals: true
  }));
  const turretMesh = markNamedPart(makeMesh('phone_turret_housing', turretGeo, matShell));
  animGroup.add(turretMesh);
  turretGeo.dispose();

  // Sloped Front Dial Escutcheon Boss (angled forward at slopeAngleRad)
  const dialMountGroup = makeOffsetGroup(animGroup, 'dial_mount_frame', {
    rot: [L.slopeAngleRad, 0, 0],
    pos: [0, L.dialCenterY, L.dialCenterZ - 0.022 * S]
  });

  const bezelDepth = 0.036 * S;
  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -bezelDepth * 0.5],
    [L.rDial * 1.12, -bezelDepth * 0.5],
    [L.rDial * 1.08, bezelDepth * 0.35],
    [L.rDial * 0.98, bezelDepth * 0.5],
    [0, bezelDepth * 0.5]
  ], 24));
  bezelGeo.rotateX(Math.PI * 0.5);
  const dialBezelMesh = markNamedPart(makeMesh('phone_dial_bezel', bezelGeo, matTrim));
  dialMountGroup.add(dialBezelMesh);
  bezelGeo.dispose();

  // Mount crisp circular number plate decal onto the flat front cap of dialBezelMesh
  mountSurfaceDecal('phone_dial_plate_decal', dialBezelMesh, matDialDecal, [L.rDial * 1.76, L.rDial * 1.76], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0035 * S,
    parent: dialMountGroup
  });

  // Finger Stop Bracket (stationary chrome bracket at bottom-right 4 o'clock of dial)
  const stopAng = Math.PI * 0.24;
  const stopPts = [
    [0, -0.012 * S],
    [0.056 * S, -0.008 * S],
    [0.056 * S, 0.008 * S],
    [0, 0.012 * S]
  ];
  const fingerStopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stopPts, 0.016 * S, 0.003 * S, {
    axis: 'z',
    cornerRadius: 0.003 * S,
    bevelSegments: 2
  }));
  const fingerStopMesh = markNamedPart(makeMesh('phone_finger_stop', fingerStopGeo, matChrome));
  fingerStopMesh.position.set(
    Math.cos(stopAng) * (L.rDial * 0.78),
    -Math.sin(stopAng) * (L.rDial * 0.78),
    bezelDepth * 0.5 + 0.012 * S
  );
  fingerStopMesh.rotation.z = Math.PI - stopAng;
  dialMountGroup.add(fingerStopMesh);
  fingerStopGeo.dispose();

  // 3. Articulated Rotary Wheel Pivot (`rotor_pivot` around local Z axis)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', dialMountGroup, [0, 0, bezelDepth * 0.5 + 0.010 * S], {
    role: 'rotary_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-285, 0] },
    defaultOpenRatio: L.openAmount
  }));
  const rotorOffset = makeOffsetGroup(rotorPivot, 'rotor_spin_offset', {
    rot: [0, 0, -L.openAmount * 2.2]
  });

  const wheelOuterPts = [
    [0, -0.006 * S],
    [L.rDial * 0.94, -0.006 * S],
    [L.rDial * 0.92, 0.007 * S],
    [L.rDial * 0.54, 0.007 * S],
    [L.rDial * 0.50, 0.012 * S],
    [0, 0.012 * S]
  ];
  const rotorWheelGeo = bakeConvexEdgeHighlight(makeLatheProfile(wheelOuterPts, 24));
  rotorWheelGeo.rotateX(Math.PI * 0.5);
  const rotorWheelMesh = markNamedPart(makeMesh('phone_rotor_wheel', rotorWheelGeo, matChrome));
  rotorOffset.add(rotorWheelMesh);
  rotorWheelGeo.dispose();

  // Center Call-Number Cap + Finger Wheel Grip Bosses around the rotary wheel
  const centerCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.005 * S],
    [L.rDial * 0.34, -0.005 * S],
    [L.rDial * 0.31, 0.014 * S],
    [0, 0.016 * S]
  ], 18));
  centerCapGeo.rotateX(Math.PI * 0.5);
  const centerCapMesh = makeMesh('phone_rotor_center_cap', centerCapGeo, matShell);
  centerCapMesh.position.set(0, 0, 0.006 * S);
  rotorOffset.add(centerCapMesh);
  centerCapGeo.dispose();

  const holeBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.004 * S],
    [0.016 * S, -0.004 * S],
    [0.014 * S, 0.008 * S],
    [0, 0.008 * S]
  ], 10));
  holeBossGeo.rotateX(Math.PI * 0.5);
  for (let i = 0; i < 6; i++) {
    const ang = -Math.PI * 0.15 + i * (Math.PI * 1.25 / 5);
    const boss = makeMesh(`phone_dial_boss_${i + 1}`, holeBossGeo, matTrim);
    boss.position.set(
      Math.cos(ang) * (L.rDial * 0.72),
      -Math.sin(ang) * (L.rDial * 0.72),
      0.005 * S
    );
    rotorOffset.add(boss);
  }
  holeBossGeo.dispose();

  // 4. Top Cradle Towers, Spring Plungers & Glowing Neon Ring Indicator Lamp
  const towerGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.056 * S,
    0.058 * S,
    0.078 * S,
    0.012 * S,
    { segments: 2, smoothness: L.smoothness, taper: 0.82 }
  ));
  const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.016 * S,
    0.034 * S,
    0.022 * S,
    0.005 * S,
    { segments: 1, smoothness: L.smoothness }
  ));

  for (const [idx, sx] of [-1, 1].entries()) {
    const sTag = sx > 0 ? 'l' : 'r';
    const tx = sx * (L.bodyW * 0.23);
    const tower = markNamedPart(makeMesh(`phone_cradle_tower_${sTag}`, towerGeo, matShell));
    tower.position.set(tx, L.turretTopY + 0.016 * S, L.cradleZ);
    animGroup.add(tower);

    for (const [pzIdx, sz] of [-1, 1].entries()) {
      const prong = makeMesh(`phone_cradle_prong_${sTag}_${pzIdx}`, prongGeo, matChrome);
      prong.position.set(tx, L.turretTopY + 0.048 * S, L.cradleZ + sz * 0.024 * S);
      prong.rotation.x = sz * 0.22;
      animGroup.add(prong);
    }
  }
  towerGeo.dispose();
  prongGeo.dispose();

  // Articulated Plunger Switch Pivot (`plunger_pivot` prismatic slide on Y)
  const plungerPivot = markNamedPart(mountPivotAtLocal('plunger_pivot', animGroup, [0, L.turretTopY + 0.028 * S, L.cradleZ], {
    role: 'hook_switch',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, 0.022 * S] },
    defaultOpenRatio: L.openAmount
  }));
  const plungerOffset = makeOffsetGroup(plungerPivot, 'plunger_slide_offset', [0, 0, 0], [0, L.openAmount * 0.018 * S, 0]);
  const plungerBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW * 0.38,
    0.018 * S,
    0.028 * S,
    0.006 * S,
    { segments: 2, smoothness: L.smoothness }
  ));
  const plungerBarMesh = markNamedPart(makeMesh('phone_hook_plunger', plungerBarGeo, matChrome));
  plungerOffset.add(plungerBarMesh);
  plungerBarGeo.dispose();

  // Neon Incoming-Call Indicator Lamp Jewel (between cradle towers)
  const lampBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.008 * S],
    [0.026 * S, -0.008 * S],
    [0.022 * S, 0.010 * S],
    [0, 0.010 * S]
  ], 16));
  const lampBezel = makeMesh('phone_lamp_bezel', lampBezelGeo, matTrim);
  lampBezel.position.set(0, L.turretTopY - 0.002 * S, L.cradleZ + 0.052 * S);
  animGroup.add(lampBezel);
  lampBezelGeo.dispose();

  const lampDomeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.004 * S],
    [0.018 * S, 0],
    [0.015 * S, 0.014 * S],
    [0.008 * S, 0.022 * S],
    [0, 0.025 * S]
  ], 16));
  const lampDome = markNamedPart(makeMesh('phone_indicator_lamp', lampDomeGeo, matLamp, false));
  lampDome.position.set(0, L.turretTopY + 0.004 * S, L.cradleZ + 0.052 * S);
  animGroup.add(lampDome);
  lampDomeGeo.dispose();

  // 5. Rear Inspection Details: Louver Grille Panel, Spec Plate Decal & Brass Terminal Posts
  const rearPanelGeo = makeRecessedPanel(
    L.bodyW * 0.56,
    L.turretH * 0.62,
    0.028 * S,
    0.016 * S,
    0.012 * S,
    0.005 * S,
    { upAxis: '-z' }
  );
  const rearPanelMesh = markNamedPart(makeMesh('phone_rear_recess', rearPanelGeo, matShell));
  rearPanelMesh.position.set(0, L.footH + L.plinthH + L.turretH * 0.42, -L.bodyD * 0.41);
  animGroup.add(rearPanelMesh);
  rearPanelGeo.dispose();

  mountSurfaceDecal('phone_rear_spec_decal', plinthMesh, matRearPlateDecal, [L.bodyW * 0.46, L.plinthH * 0.68], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Hero Asymmetry: Left Side Coiled Handset Cord + Rear Line Cord Strain Relief Grommet
  const grommetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.010 * S],
    [0.022 * S, -0.010 * S],
    [0.018 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 12));
  grommetGeo.rotateZ(-Math.PI * 0.5);
  const sideGrommet = makeMesh('phone_cord_grommet_l', grommetGeo, matRubber);
  sideGrommet.position.set(L.bodyW * 0.42, L.footH + L.plinthH + 0.032 * S, -0.02 * S);
  animGroup.add(sideGrommet);
  grommetGeo.dispose();

  // Sculpted Helical Coiled Telephone Cord on +X side connecting base to handset vicinity
  const coilPoints = [];
  const coilRadii = [];
  const coilSamples = 22;
  for (let i = 0; i <= coilSamples; i++) {
    const u = i / coilSamples;
    const ang = u * Math.PI * 6.0;
    const rHelix = 0.022 * S * Math.sin(u * Math.PI);
    const cx = L.bodyW * 0.43 + 0.055 * S * Math.sin(u * Math.PI) + Math.cos(ang) * rHelix;
    const cy = L.footH + L.plinthH + 0.032 * S + u * (L.cradleY - (L.footH + L.plinthH)) + Math.sin(ang) * rHelix * 0.6;
    const cz = -0.02 * S + (L.cradleZ + 0.02 * S) * u + Math.sin(ang) * rHelix;
    coilPoints.push([cx, cy, cz]);
    coilRadii.push(0.010 * S);
  }
  const cordGeo = makeTaperedTube(coilPoints, coilRadii, 28, 8, {
    profile: 'round',
    capEnds: true
  });
  const cordMesh = markNamedPart(makeMesh('phone_coiled_cord', cordGeo, matCord));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // 6. Structure Knob: Twin External Brass Ringer Bells + Front Brass Memo Pad
  if (L.hasTwinBellsAndMemoPad) {
    const bellGongGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.054 * S, 0.002 * S],
      [0.052 * S, 0.024 * S],
      [0.036 * S, 0.038 * S],
      [0, 0.042 * S]
    ], 18));
    const nutGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.004 * S],
      [0.011 * S, -0.004 * S],
      [0.009 * S, 0.012 * S],
      [0, 0.012 * S]
    ], 8));

    for (const [bIdx, sx] of [-1, 1].entries()) {
      const sTag = sx > 0 ? 'l' : 'r';
      const bellX = sx * (L.bodyW * 0.25);
      const bellY = L.footH + L.plinthH + L.turretH * 0.62;
      const bellZ = -L.bodyD * 0.44;

      const gong = markNamedPart(makeMesh(`phone_ringer_bell_${sTag}`, bellGongGeo, matTrim));
      gong.position.set(bellX, bellY, bellZ);
      gong.rotation.x = -Math.PI * 0.42;
      gong.rotation.z = -sx * 0.18;
      animGroup.add(gong);

      const nut = makeMesh(`phone_bell_nut_${sTag}`, nutGeo, matChrome);
      nut.position.set(bellX, bellY + 0.012 * S, bellZ - 0.036 * S);
      nut.rotation.x = -Math.PI * 0.42;
      animGroup.add(nut);

      makeStrutBetween(
        `phone_bell_post_${sTag}`,
        [bellX * 0.85, bellY - 0.010 * S, -L.bodyD * 0.28],
        [bellX, bellY + 0.004 * S, bellZ - 0.018 * S],
        0.009 * S,
        matChrome,
        { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
      );
    }
    bellGongGeo.dispose();
    nutGeo.dispose();

    // Central Clapper Hammer between the twin bells
    const clapperBallGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.014 * S],
      [0.014 * S, 0],
      [0, 0.014 * S]
    ], 10));
    const clapperBall = makeMesh('phone_bell_clapper', clapperBallGeo, matTrim);
    clapperBall.position.set(0, L.footH + L.plinthH + L.turretH * 0.68, -L.bodyD * 0.46);
    animGroup.add(clapperBall);
    clapperBallGeo.dispose();

    makeStrutBetween(
      'phone_clapper_arm',
      [0, L.footH + L.plinthH + L.turretH * 0.42, -L.bodyD * 0.34],
      [0, L.footH + L.plinthH + L.turretH * 0.68, -L.bodyD * 0.46],
      0.006 * S,
      matChrome,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );

    // Front Pull-Out Brass Directory / Memo Tray + Paper Card
    const trayW = L.bodyW * 0.58;
    const trayD = 0.095 * S;
    const trayH = 0.016 * S;
    const trayZ = L.bodyD * 0.5 + trayD * 0.42;
    const trayGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      trayW,
      trayH,
      trayD,
      0.005 * S,
      { segments: 2, smoothness: L.smoothness }
    ));
    const memoTray = markNamedPart(makeMesh('phone_memo_tray', trayGeo, matTrim));
    memoTray.position.set(0, L.footH + trayH * 0.5, trayZ);
    animGroup.add(memoTray);
    trayGeo.dispose();

    const cardGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      trayW * 0.86,
      0.008 * S,
      trayD * 0.78,
      0.002 * S,
      { segments: 1, smoothness: 2.0 }
    ));
    const memoCard = makeMesh('phone_memo_card', cardGeo, matCard);
    memoCard.position.set(0, L.footH + trayH + 0.003 * S, trayZ + 0.004 * S);
    animGroup.add(memoCard);
    cardGeo.dispose();
  }

  // 7. Articulated Handset Assembly on `lid_pivot` (Standard `hinge_mechanism` primary pivot)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.cradleY + 0.022 * S, L.cradleZ], {
    role: 'handset_cradle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-45, 35], z: [-35, 35] },
    defaultOpenRatio: L.openAmount
  }));
  const handsetOffset = makeOffsetGroup(lidPivot, 'handset_open_offset', {
    rot: [-L.openAmount * 0.38, 0, L.openAmount * 0.22],
    pos: [0, L.openAmount * 0.065 * S, L.openAmount * 0.025 * S]
  });

  // Sculpted Curved Ergonomic Bakelite Handset Grip Bar (`makeTaperedTube` arch along X)
  const halfSpan = L.handsetSpanX * 0.5;
  const gripPts = [
    [-halfSpan, -0.008 * S, 0],
    [-halfSpan * 0.55, 0.024 * S, 0],
    [0, 0.032 * S, 0],
    [halfSpan * 0.55, 0.024 * S, 0],
    [halfSpan, -0.008 * S, 0]
  ];
  const gripRadii = [0.028 * S, 0.022 * S, 0.025 * S, 0.022 * S, 0.028 * S];
  const gripBarGeo = bakeConvexEdgeHighlight(makeTaperedTube(gripPts, gripRadii, 20, 14, {
    profile: 'd_trim',
    aspect: 1.18,
    normalHint: [0, 1, 0],
    capEnds: true
  }));
  const gripBarMesh = markNamedPart(makeMesh('phone_handset_bar', gripBarGeo, matShell));
  handsetOffset.add(gripBarMesh);
  gripBarGeo.dispose();

  // Center Brass Band on Handset Grip
  const gripBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.018 * S],
    [0.029 * S, -0.018 * S],
    [0.029 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 14));
  gripBandGeo.rotateZ(Math.PI * 0.5);
  const gripBandMesh = makeMesh('phone_handset_center_ring', gripBandGeo, matTrim);
  gripBandMesh.position.set(0, 0.032 * S, 0);
  handsetOffset.add(gripBandMesh);
  gripBandGeo.dispose();

  // Left & Right Sculpted Earpiece / Mouthpiece Bells + Perforated Acoustic Caps + Brass Rings
  const bellCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.032 * S, 0],
    [0.044 * S, 0.024 * S],
    [L.rEarCup, 0.052 * S],
    [L.rEarCup * 0.94, 0.068 * S],
    [0, 0.068 * S]
  ], 20));
  const acousticCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rEarCup * 0.86, 0],
    [L.rEarCup * 0.76, 0.016 * S],
    [L.rEarCup * 0.42, 0.022 * S],
    [0, 0.020 * S]
  ], 20));
  const cupTrimRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.005 * S],
    [L.rEarCup * 1.03, -0.005 * S],
    [L.rEarCup * 1.03, 0.006 * S],
    [0, 0.006 * S]
  ], 20));

  for (const [idx, sx] of [-1, 1].entries()) {
    const sTag = sx > 0 ? 'l' : 'r';
    const cupGroup = makeOffsetGroup(handsetOffset, `handset_cup_frame_${sTag}`, {
      rot: [0, 0, sx * (Math.PI - 0.28)],
      pos: [sx * halfSpan, -0.004 * S, 0]
    });

    const cupMesh = markNamedPart(makeMesh(`phone_handset_cup_${sTag}`, bellCupGeo, matShell));
    cupGroup.add(cupMesh);

    const trimRing = makeMesh(`phone_handset_trim_${sTag}`, cupTrimRingGeo, matTrim);
    trimRing.position.set(0, 0.056 * S, 0);
    cupGroup.add(trimRing);

    const capMesh = markNamedPart(makeMesh(`phone_handset_cap_${sTag}`, acousticCapGeo, matChrome));
    capMesh.position.set(0, 0.064 * S, 0);
    cupGroup.add(capMesh);
  }
  bellCupGeo.dispose();
  acousticCapGeo.dispose();
  cupTrimRingGeo.dispose();

  // 8. Standard Sockets & Physics Colliders
  addSocket('interior_socket', animGroup, [0, L.cradleY + 0.015 * S, L.cradleZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', handsetOffset, [0, 0.062 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.footH + 0.024 * S, L.bodyD * 0.62], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_phone_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(handsetOffset, {
    name: 'col_phone_handset',
    type: 'box',
    parentNode: lidPivot,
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