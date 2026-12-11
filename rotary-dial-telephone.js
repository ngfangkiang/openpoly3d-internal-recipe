// Asset: rotary_dial_telephone | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Articulated handset cradle (lever_pivot), rising hookswitch plungers (plunger_pivot), and 10-hole rotary finger wheel (dial_pivot).

export const meta = {
  id: 'rotary_dial_telephone',
  name: 'Rotary Dial Telephone',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.32,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'interactive_dial', 'liftable_handset', 'customizable_colorway'],
  sceneTags: ['retro', 'telephone', 'rotary', 'vintage', 'desk', 'office', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the cradle deck exposed when the handset is lifted off-hook',
    top_stack: 'Top crown of the handset grip for small status indicators or desk props',
    slot_1: 'Right-hand front shoulder mount for tiny call tags or indicator charms'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'bakelite_black',
      options: ['bakelite_black', 'cherry_crimson', 'mint_pastel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.34,
      max: 0.54,
      step: 0.02
    },
    hasExternalBells: {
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
      label: 'Classic Bakelite 500',
      values: { colorway: 'bakelite_black', accentColor: '', bodyWidth: 0.42, hasExternalBells: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Desk Mint',
      values: { colorway: 'mint_pastel', accentColor: '', bodyWidth: 0.34, hasExternalBells: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Crimson Ringer',
      values: { colorway: 'cherry_crimson', accentColor: '', bodyWidth: 0.52, hasExternalBells: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Switchboard',
      values: { colorway: 'bakelite_black', accentColor: '#00E5FF', bodyWidth: 0.44, hasExternalBells: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Streamlined Diner Red',
      values: { colorway: 'cherry_crimson', accentColor: '#FF9E2C', bodyWidth: 0.48, hasExternalBells: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_desk_lamp',
    'retro_rolodex_organizer',
    'classic_mechanical_typewriter',
    'midcentury_crt_monitor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['bakelite_black', 'cherry_crimson', 'mint_pastel'], 'bakelite_black');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.34, 0.54, 0.42);
  const hasExternalBells = options.hasExternalBells !== undefined ? Boolean(options.hasExternalBells) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasExternalBells, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    bakelite_black: { body: '#2B3038', cream: '#F5EDD9', chrome: '#C5CFD9', brass: '#D4A24C', rubber: '#1F2329', lamp: '#FF9E2C' },
    cherry_crimson: { body: '#C63848', cream: '#FFF6E5', chrome: '#CFD8E2', brass: '#D8A64E', rubber: '#262428', lamp: '#FF9E2C' },
    mint_pastel:    { body: '#5AA897', cream: '#FFF9ED', chrome: '#CBD5DF', brass: '#D4A24C', rubber: '#2A3032', lamp: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.bakelite_black;
  const lampHex = resolveHex(accentColor, pal.lamp);

  const S = scaleVal;
  const bodyW = bodyWidth * S;
  const bodyD = 0.36 * S;
  const halfD = bodyD * 0.5;
  const footH = 0.024 * S;
  const basePlateH = 0.024 * S;
  const basePlateTopY = footH + basePlateH;
  const frontLipH = 0.042 * S;
  const topDeckH = 0.185 * S;
  const slopeTopZ = -0.025 * S;
  const slopeDz = halfD - slopeTopZ;
  const slopeDy = topDeckH - frontLipH;
  const slopeLen = Math.hypot(slopeDz, slopeDy);
  const dialTiltX = Math.atan2(slopeDy, slopeDz);
  const dialFaceY = basePlateTopY + (frontLipH + topDeckH) * 0.5;
  const dialFaceZ = (halfD + slopeTopZ) * 0.5;
  const rDial = Math.min(bodyW * 0.31, slopeLen * 0.44);
  const rWheel = rDial * 0.88;
  const rHub = rWheel * 0.33;
  const rFingerHole = rWheel * 0.135;
  const cradleY = basePlateTopY + topDeckH;
  const cradleZ = -halfD * 0.46;
  const cradleHalfW = bodyW * 0.28;
  const handsetSpanHalf = bodyW * 0.58;
  const handsetArchY = 0.088 * S;
  const rCup = 0.058 * S;
  const rBell = 0.056 * S;
  const rCord = 0.0085 * S;

  const L = strictLayout({
    S, bodyW, bodyD, halfD, footH, basePlateH, basePlateTopY,
    frontLipH, topDeckH, slopeTopZ, slopeLen, dialTiltX,
    dialFaceY, dialFaceZ, rDial, rWheel, rHub, rFingerHole,
    cradleY, cradleZ, cradleHalfW, handsetSpanHalf, handsetArchY,
    rCup, rBell, rCord, hasExternalBells
  });

  const matBody = makeMat('mat_phone_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.36,
    metalness: 0.04,
    clearcoat: 0.32,
    clearcoatRoughness: 0.28,
    weathering: roleProfile.weatheringPreset
  });
  const matCream = makeMat('mat_phone_cream', 'secondary_trim', {
    color: pal.cream,
    roughness: 0.48,
    metalness: 0.02
  });
  const matChrome = makeMat('mat_phone_chrome', 'metal_hardware', {
    color: pal.chrome,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_phone_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_phone_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matAcrylic = makeMat('mat_phone_acrylic', 'glass_clear', {
    color: '#EAF6FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.54,
    depthWrite: false
  });
  const matLamp = makeMat('mat_phone_lamp', 'emissive_core', {
    color: lampHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: lampHex,
    emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: lampHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: lampHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.bakelite_black;
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_phone_body) matByName.mat_phone_body.color.set(p.body);
    if (matByName.mat_phone_cream) matByName.mat_phone_cream.color.set(p.cream);
    if (matByName.mat_phone_chrome) matByName.mat_phone_chrome.color.set(p.chrome);
    if (matByName.mat_phone_brass) matByName.mat_phone_brass.color.set(p.brass);
    if (matByName.mat_phone_rubber) matByName.mat_phone_rubber.color.set(p.rubber);
    if (matByName.mat_phone_lamp) {
      matByName.mat_phone_lamp.color.set(lHex);
      setDayEmissive(matByName.mat_phone_lamp, lHex, 0.14);
      setNightEmissive(matByName.mat_phone_lamp, lHex, 1.45);
    }
  });

  // 1. Baseplate & 4 Rubber Feet
  const basePlateGeo = makeRoundedBox(L.bodyW + 0.022 * S, L.basePlateH + 0.012 * S, L.bodyD + 0.022 * S, 0.010 * S, {
    segments: 2, smoothness: 2.3
  });
  const basePlate = markNamedPart(makeMesh('phone_baseplate', basePlateGeo, matRubber));
  basePlate.position.set(0, L.footH + L.basePlateH * 0.5, 0);
  animGroup.add(basePlate);
  basePlateGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.030 * S, 0],
    [0.032 * S, 0.008 * S],
    [0.026 * S, L.footH + 0.010 * S],
    [0, L.footH + 0.010 * S]
  ], lodSeg(14, 10));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`phone_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.042 * S), 0, sz * (L.halfD - 0.042 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Sculpted Sloped-Front Bakelite Housing (Extruded along X: 2D (u, v) -> 3D (-w, v, u))
  const bodyProfile2D = [
    [-L.halfD, 0],
    [L.halfD, 0],
    [L.halfD, L.frontLipH],
    [L.slopeTopZ, L.topDeckH],
    [-L.halfD + 0.028 * S, L.topDeckH],
    [-L.halfD, L.topDeckH - 0.032 * S]
  ];
  const bodyGeo = makeBeveledExtrude(bodyProfile2D, L.bodyW - 0.024 * S, 0.014 * S, {
    axis: 'x',
    cornerRadius: 0.020 * S,
    cornerSegments: 4,
    bevelSegments: 2,
    smoothBevel: true
  });
  const bodyMesh = markNamedPart(makeMesh('phone_housing', bodyGeo, matBody));
  bodyMesh.position.set(0, L.basePlateTopY - 0.006 * S, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Lower chrome perimeter trim strip
  const trimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.010 * S, 0.014 * S, L.bodyD + 0.010 * S, 0.006 * S, {
    segments: 2, smoothness: 2.4
  }));
  const trimBand = makeMesh('phone_lower_trim', trimBandGeo, matChrome);
  trimBand.position.set(0, L.basePlateTopY + 0.004 * S, 0);
  animGroup.add(trimBand);
  trimBandGeo.dispose();

  // Front-left status indicator lamp (Night-mode focal affordance)
  const lampBezelGeo = makeLatheProfile([
    [0, -0.010 * S],
    [0.018 * S, -0.010 * S],
    [0.018 * S, 0.006 * S],
    [0.013 * S, 0.010 * S],
    [0, 0.010 * S]
  ], lodSeg(14, 10));
  const lampBezel = makeMesh('phone_status_bezel', lampBezelGeo, matChrome);
  lampBezel.position.set(L.bodyW * 0.36, L.cradleY - 0.004 * S, L.slopeTopZ - 0.026 * S);
  animGroup.add(lampBezel);
  lampBezelGeo.dispose();

  const lampJewelGeo = new THREE.SphereGeometry(0.012 * S, 12, 8);
  const lampJewel = markNamedPart(makeMesh('phone_status_lamp', lampJewelGeo, matLamp, false));
  lampJewel.scale.set(1.0, 0.72, 1.0);
  lampJewel.position.set(L.bodyW * 0.36, L.cradleY + 0.007 * S, L.slopeTopZ - 0.026 * S);
  animGroup.add(lampJewel);
  lampJewelGeo.dispose();

  // 3. Rotary Dial Assembly (Mounted on inclined dial_mount_frame)
  const dialMountFrame = makeGroup('dial_mount_frame');
  dialMountFrame.position.set(0, L.dialFaceY, L.dialFaceZ);
  dialMountFrame.rotation.x = L.dialTiltX;
  animGroup.add(dialMountFrame);

  const dialBezelGeo = makeLatheProfile([
    [0, -0.020 * S],
    [L.rDial * 1.04, -0.020 * S],
    [L.rDial * 1.04, 0.008 * S],
    [L.rDial * 0.98, 0.018 * S],
    [L.rDial * 0.90, 0.018 * S],
    [L.rDial * 0.88, 0.006 * S],
    [0, 0.006 * S]
  ], lodSeg(32, 20));
  const dialBezel = markNamedPart(makeMesh('dial_bezel', dialBezelGeo, matChrome));
  dialMountFrame.add(dialBezel);
  dialBezelGeo.dispose();

  const dialCardGeo = makeLatheProfile([
    [0, 0.002 * S],
    [L.rDial * 0.88, 0.002 * S],
    [L.rDial * 0.88, 0.009 * S],
    [0, 0.009 * S]
  ], lodSeg(28, 18));
  const dialCardMesh = markNamedPart(makeMesh('dial_number_plate', dialCardGeo, matCream));
  dialMountFrame.add(dialCardMesh);
  dialCardGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_dial_number_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.48;
    ctx2d.fillStyle = '#FAF3E3';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#2B3038';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.93, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#C63848';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();

    const digits = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];
    const letters = ['', 'ABC', 'DEF', 'GHI', 'JKL', 'MNO', 'PRS', 'TUV', 'WXY', 'OPER'];
    const ringR = rad * 0.72;
    for (let i = 0; i < 10; i++) {
      const ang = (-54 - i * 26) * (Math.PI / 180);
      const px = cx + Math.cos(ang) * ringR;
      const py = cy + Math.sin(ang) * ringR;
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.strokeStyle = '#363C45';
      ctx2d.lineWidth = 3;
      ctx2d.beginPath();
      ctx2d.arc(px, py, rad * 0.125, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.stroke();

      ctx2d.fillStyle = '#1D2228';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(digits[i], px, py - 4, 48);

      if (letters[i]) {
        ctx2d.fillStyle = '#C63848';
        ctx2d.font = 'bold 12px sans-serif';
        ctx2d.fillText(letters[i], px, py + 17, 44);
      }
    }

    ctx2d.fillStyle = '#1D2228';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RETRO 500', cx, cy - 14, 150);
    ctx2d.fillStyle = '#5B6470';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('KL5-2368', cx, cy + 16, 150);
  }, { width: 512, height: 512, roughness: 0.42, metalness: 0.04, clipCircle: true });

  mountSurfaceDecal('dial_number_decal', dialCardMesh, matDialDecal, [L.rDial * 1.62, L.rDial * 1.62], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: dialMountFrame
  });

  // Articulated Rotary Finger Wheel (dial_pivot)
  const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', dialMountFrame, [0, 0.016 * S, 0], {
    role: 'rotary_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-240, 0] },
    defaultOpenRatio: openAmount
  }));
  const dialSpinOffset = makeOffsetGroup(dialPivot, 'dial_spin_offset', { rot: [0, -openAmount * 1.15, 0] });

  const wheelPts = [];
  const wheelSegs = lodSeg(32, 20);
  for (let i = 0; i < wheelSegs; i++) {
    const a = (i / wheelSegs) * Math.PI * 2;
    wheelPts.push([Math.cos(a) * L.rWheel, Math.sin(a) * L.rWheel]);
  }
  const holePaths = [];
  const holeSegs = 12;
  const holeOrbitR = L.rWheel * 0.72;
  for (let i = 0; i < 10; i++) {
    const ang = (54 + i * 26) * (Math.PI / 180);
    const hx = Math.cos(ang) * holeOrbitR;
    const hy = Math.sin(ang) * holeOrbitR;
    const hLoop = [];
    for (let j = 0; j < holeSegs; j++) {
      const ha = (j / holeSegs) * Math.PI * 2;
      hLoop.push([hx + Math.cos(ha) * L.rFingerHole, hy + Math.sin(ha) * L.rFingerHole]);
    }
    holePaths.push(hLoop);
  }
  const wheelGeo = makeBeveledExtrude(wheelPts, 0.008 * S, 0.002 * S, {
    axis: 'z',
    bevelSegments: 1,
    holes: holePaths
  });
  const wheelMesh = markNamedPart(makeMesh('dial_finger_wheel', wheelGeo, matAcrylic, false));
  wheelMesh.rotation.x = -Math.PI * 0.5;
  wheelMesh.position.set(0, 0.006 * S, 0);
  dialSpinOffset.add(wheelMesh);
  wheelGeo.dispose();

  // Center brushed chrome hub + brass retainer + subtle night backlight ring
  const hubGeo = makeLatheProfile([
    [0, -0.004 * S],
    [L.rHub, -0.004 * S],
    [L.rHub * 1.04, 0.008 * S],
    [L.rHub * 0.90, 0.015 * S],
    [0, 0.015 * S]
  ], lodSeg(24, 16));
  const hubMesh = markNamedPart(makeMesh('dial_center_hub', hubGeo, matChrome));
  hubMesh.position.set(0, 0.002 * S, 0);
  dialSpinOffset.add(hubMesh);
  hubGeo.dispose();

  const dialGlowRing = makeMesh('dial_backlight_ring', new THREE.TorusGeometry(L.rHub * 1.03, 0.0032 * S, 8, 24), matLamp, false);
  dialGlowRing.rotation.x = Math.PI * 0.5;
  dialGlowRing.position.set(0, 0.003 * S, 0);
  dialSpinOffset.add(dialGlowRing);

  // Curved chrome finger stop at ~4 o'clock on static dialMountFrame
  const stopAngle = -22 * (Math.PI / 180);
  const stopPts = [
    [Math.cos(stopAngle) * (L.rDial * 1.01), 0.004 * S, -Math.sin(stopAngle) * (L.rDial * 1.01)],
    [Math.cos(stopAngle) * (L.rDial * 1.02), 0.032 * S, -Math.sin(stopAngle) * (L.rDial * 1.02)],
    [Math.cos(stopAngle) * (L.rDial * 0.72), 0.034 * S, -Math.sin(stopAngle) * (L.rDial * 0.72)],
    [Math.cos(stopAngle) * (L.rDial * 0.52), 0.025 * S, -Math.sin(stopAngle) * (L.rDial * 0.52)]
  ];
  const stopGeo = bakeConvexEdgeHighlight(makeTaperedTube(stopPts, [0.008 * S, 0.0075 * S, 0.0065 * S, 0.005 * S], 14, 8, {
    profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0]
  }));
  const fingerStop = markNamedPart(makeMesh('dial_finger_stop', stopGeo, matChrome));
  dialMountFrame.add(fingerStop);
  stopGeo.dispose();

  // 4. Cradle Deck, Twin Cradle Horns & Spring-Loaded Hookswitch Plungers
  const cradlePadGeo = makeRoundedBox(L.cradleHalfW * 2.25, 0.018 * S, 0.095 * S, 0.007 * S, { segments: 2, smoothness: 2.3 });
  const cradlePad = makeMesh('cradle_deck_pad', cradlePadGeo, matBody);
  cradlePad.position.set(0, L.cradleY - 0.002 * S, L.cradleZ);
  animGroup.add(cradlePad);
  cradlePadGeo.dispose();

  const hornProfile = [
    [-0.042 * S, -0.012 * S],
    [0.042 * S, -0.012 * S],
    [0.046 * S, 0.048 * S],
    [0.028 * S, 0.056 * S],
    [0.020 * S, 0.022 * S],
    [-0.020 * S, 0.022 * S],
    [-0.028 * S, 0.056 * S],
    [-0.046 * S, 0.048 * S]
  ];
  const hornGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hornProfile, 0.028 * S, 0.006 * S, {
    axis: 'x',
    cornerRadius: 0.006 * S,
    bevelSegments: 2
  }));
  for (const sx of [-1, 1]) {
    const horn = markNamedPart(makeMesh(`cradle_horn_${sx > 0 ? 'l' : 'r'}`, hornGeo, matChrome));
    horn.position.set(sx * L.cradleHalfW, L.cradleY + 0.002 * S, L.cradleZ);
    animGroup.add(horn);
  }
  hornGeo.dispose();

  // Prismatic Hookswitch Plungers (rise when handset is lifted)
  const plungerPivot = markNamedPart(mountPivotAtLocal('plunger_pivot', animGroup, [0, L.cradleY, L.cradleZ], {
    role: 'hookswitch_plunger',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, 0.018 * S] },
    defaultOpenRatio: openAmount
  }));
  const plungerOffset = makeOffsetGroup(plungerPivot, 'plunger_offset', { rot: [0, 0, 0], pos: [0, openAmount * 0.016 * S, 0] });
  const plungerGeo = makeRoundedBox(0.016 * S, 0.036 * S, 0.022 * S, 0.005 * S, { segments: 1, smoothness: 2.5 });
  for (const sx of [-1, 1]) {
    const pMesh = makeMesh(`hookswitch_plunger_${sx > 0 ? 'l' : 'r'}`, plungerGeo, matCream);
    pMesh.position.set(sx * (L.cradleHalfW - 0.036 * S), 0.012 * S, 0);
    plungerOffset.add(pMesh);
  }
  plungerGeo.dispose();

  // 5. Articulated Handset (lever_pivot -> mandatory hinge_mechanism joint)
  const handsetRestY = L.cradleY + 0.038 * S;
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, handsetRestY, L.cradleZ - 0.038 * S], {
    role: 'handset_cradle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', {
    rot: [-openAmount * 0.62, 0, 0],
    pos: [0, openAmount * 0.048 * S, openAmount * 0.015 * S]
  });

  const handsetLocalZ = 0.038 * S;
  const archPts = [
    [-L.handsetSpanHalf * 0.86, 0.012 * S, handsetLocalZ],
    [-L.handsetSpanHalf * 0.56, L.handsetArchY * 0.84, handsetLocalZ],
    [-L.handsetSpanHalf * 0.26, L.handsetArchY * 1.02, handsetLocalZ],
    [0, L.handsetArchY * 1.06, handsetLocalZ],
    [L.handsetSpanHalf * 0.26, L.handsetArchY * 1.02, handsetLocalZ],
    [L.handsetSpanHalf * 0.56, L.handsetArchY * 0.84, handsetLocalZ],
    [L.handsetSpanHalf * 0.86, 0.012 * S, handsetLocalZ]
  ];
  const archRadii = [0.025 * S, 0.024 * S, 0.022 * S, 0.021 * S, 0.022 * S, 0.024 * S, 0.025 * S];
  const handleGeo = makeTaperedTube(archPts, archRadii, 24, 12, {
    profile: 'round', aspect: 0.78, normalHint: [0, 1, 0]
  });
  const handleMesh = markNamedPart(makeMesh('handset_handle', handleGeo, matBody));
  leverOffset.add(handleMesh);
  handleGeo.dispose();

  const cupGeo = makeLatheProfile([
    [0, -0.010 * S],
    [L.rCup * 0.42, -0.010 * S],
    [L.rCup * 0.52, 0.018 * S],
    [L.rCup * 0.94, 0.042 * S],
    [L.rCup, 0.056 * S],
    [L.rCup * 0.92, 0.064 * S],
    [0, 0.064 * S]
  ], lodSeg(22, 14));
  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rCup * 0.50, 0],
    [L.rCup * 0.53, 0.012 * S],
    [L.rCup * 0.46, 0.016 * S],
    [0, 0.016 * S]
  ], lodSeg(18, 12));
  const grilleGeo = makeLatheProfile([
    [0, 0],
    [L.rCup * 0.84, 0],
    [L.rCup * 0.84, 0.008 * S],
    [0, 0.011 * S]
  ], lodSeg(18, 12));

  for (const [sideTag, sx] of [['earpiece_l', 1], ['mouthpiece_r', -1]]) {
    const cupGroup = makeGroup(`handset_${sideTag}_frame`);
    cupGroup.position.set(sx * L.handsetSpanHalf * 0.86, 0.022 * S, handsetLocalZ);
    cupGroup.rotation.z = sx * (Math.PI - 0.34);
    leverOffset.add(cupGroup);

    const cup = markNamedPart(makeMesh(`handset_${sideTag}`, cupGeo, matBody));
    cupGroup.add(cup);

    const collar = makeMesh(`handset_collar_${sideTag}`, collarGeo, matChrome);
    collar.position.set(0, -0.006 * S, 0);
    cupGroup.add(collar);

    const grille = makeMesh(`handset_grille_${sideTag}`, grilleGeo, matRubber);
    grille.position.set(0, 0.060 * S, 0);
    cupGroup.add(grille);
  }
  cupGeo.dispose(); collarGeo.dispose(); grilleGeo.dispose();

  // 6. Helical Coiled Rubber Handset Cord (dynamically bridges left base grommet to lifted earpiece)
  const cordStart = [L.bodyW * 0.5 - 0.008 * S, L.basePlateTopY + 0.042 * S, 0.02 * S];
  const cordEnd = [
    L.handsetSpanHalf * 0.90,
    handsetRestY + 0.010 * S + openAmount * 0.055 * S,
    L.cradleZ + 0.015 * S + openAmount * 0.020 * S
  ];
  const cordPts = [];
  const coilTurns = 7;
  const coilSteps = 38;
  const coilR = 0.015 * S;
  for (let i = 0; i <= coilSteps; i++) {
    const t = i / coilSteps;
    const env = Math.sin(t * Math.PI);
    const bx = cordStart[0] + (cordEnd[0] - cordStart[0]) * t + env * 0.055 * S;
    const by = cordStart[1] + (cordEnd[1] - cordStart[1]) * t - env * 0.032 * S;
    const bz = cordStart[2] + (cordEnd[2] - cordStart[2]) * t + env * 0.028 * S;
    const ang = t * coilTurns * Math.PI * 2;
    const rLoop = coilR * Math.pow(env, 0.65);
    cordPts.push([bx + Math.cos(ang) * rLoop * 0.65, by + Math.sin(ang) * rLoop, bz + Math.cos(ang) * rLoop]);
  }
  const cordGeo = makeTaperedTube(cordPts, L.rCord, 40, 8, { profile: 'round' });
  const cordMesh = markNamedPart(makeMesh('handset_coiled_cord', cordGeo, matRubber));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const grommetGeo = makeLatheProfile([
    [0, -0.010 * S],
    [0.016 * S, -0.010 * S],
    [0.016 * S, 0.010 * S],
    [0.011 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 12);
  const grommet = makeMesh('cord_side_grommet', grommetGeo, matChrome);
  grommet.rotation.z = -Math.PI * 0.5;
  grommet.position.set(L.bodyW * 0.5 - 0.006 * S, L.basePlateTopY + 0.042 * S, 0.02 * S);
  animGroup.add(grommet);
  grommetGeo.dispose();

  // 7. Structure Knob: Twin External Brass Ringer Bells + Striker Hammer (or Streamlined Rear Louvers)
  if (L.hasExternalBells) {
    const bellBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBell * 3.1, 0.020 * S, 0.028 * S, 0.006 * S, { segments: 1, smoothness: 2.4 }));
    const bellBar = makeMesh('ringer_bell_bracket', bellBarGeo, matChrome);
    bellBar.position.set(0, L.cradleY - 0.042 * S, -L.halfD - 0.016 * S);
    animGroup.add(bellBar);
    bellBarGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `ringer_bell_post_${sx > 0 ? 'l' : 'r'}`,
        [sx * L.rBell * 1.15, L.cradleY - 0.042 * S, -L.halfD + 0.015 * S],
        [sx * L.rBell * 1.15, L.cradleY - 0.042 * S, -L.halfD - 0.026 * S],
        0.009 * S, matChrome, { parent: animGroup }
      );
    }

    const bellGeo = makeLatheProfile([
      [0, 0],
      [L.rBell * 0.96, 0],
      [L.rBell, 0.012 * S],
      [L.rBell * 0.88, 0.032 * S],
      [L.rBell * 0.58, 0.046 * S],
      [0, 0.052 * S]
    ], lodSeg(22, 14));
    const finialGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
    for (const sx of [-1, 1]) {
      const bell = markNamedPart(makeMesh(`ringer_bell_${sx > 0 ? 'l' : 'r'}`, bellGeo, matBrass));
      bell.rotation.x = -Math.PI * 0.5;
      bell.position.set(sx * L.rBell * 1.15, L.cradleY - 0.042 * S, -L.halfD - 0.022 * S);
      animGroup.add(bell);

      const finial = makeMesh(`ringer_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matChrome);
      finial.position.set(sx * L.rBell * 1.15, L.cradleY - 0.042 * S, -L.halfD - 0.076 * S);
      animGroup.add(finial);
    }
    bellGeo.dispose(); finialGeo.dispose();

    makeStrutBetween(
      'ringer_clapper_arm',
      [0, L.cradleY - 0.042 * S, -L.halfD - 0.012 * S],
      [0, L.cradleY - 0.004 * S, -L.halfD - 0.048 * S],
      0.005 * S, matChrome, { parent: animGroup }
    );
    const clapperBall = markNamedPart(makeMesh('ringer_clapper_ball', new THREE.SphereGeometry(0.013 * S, 10, 8), matBrass));
    clapperBall.position.set(0, L.cradleY - 0.002 * S, -L.halfD - 0.050 * S);
    animGroup.add(clapperBall);
  } else {
    const louverGeo = makeRecessedPanel(L.bodyW * 0.54, 0.058 * S, 0.020 * S, 0.010 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' });
    const louverMesh = markNamedPart(makeMesh('rear_acoustic_vent', louverGeo, matRubber));
    louverMesh.position.set(0, L.cradleY - 0.052 * S, -L.halfD - 0.004 * S);
    animGroup.add(louverMesh);
    louverGeo.dispose();
  }

  // 8. Back-3/4 Polish: Rear Spec Nameplate Decal, Line-Out Jack & Ringer Volume Thumbwheel
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.36, 0.046 * S, 0.014 * S, 0.004 * S, { segments: 1, smoothness: 2.5 }));
  const rearPlate = markNamedPart(makeMesh('rear_spec_plate', rearPlateGeo, matBrass));
  rearPlate.position.set(0, L.basePlateTopY + 0.048 * S, -L.halfD - 0.002 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_phone_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#23272E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5EDD9';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MODEL 500 · ROTARY', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('SER NO. 1968-RT', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 112, roughness: 0.38, metalness: 0.25 });

  mountSurfaceDecal('rear_spec_decal', rearPlate, matRearDecal, [L.bodyW * 0.32, 0.038 * S], {
    face: '-z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const thumbwheelGeo = makeLatheProfile([
    [0, -0.006 * S],
    [0.022 * S, -0.006 * S],
    [0.022 * S, 0.006 * S],
    [0, 0.006 * S]
  ], 16);
  const thumbwheel = makeMesh('ringer_volume_wheel', thumbwheelGeo, matChrome);
  thumbwheel.position.set(-L.bodyW * 0.34, L.basePlateTopY + 0.018 * S, -L.halfD - 0.006 * S);
  animGroup.add(thumbwheel);
  thumbwheelGeo.dispose();

  // 9. Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.cradleY + 0.012 * S, L.cradleZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', leverOffset, [0, L.handsetArchY + 0.022 * S, handsetLocalZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.bodyW * 0.36, L.cradleY + 0.006 * S, L.slopeTopZ - 0.026 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider([basePlate, bodyMesh, dialBezel], {
    name: 'col_phone_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(leverOffset, {
    name: 'col_phone_handset',
    type: 'box',
    parentNode: leverOffset,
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