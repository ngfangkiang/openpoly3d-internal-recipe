// Asset: retro_rotary_phone | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Mid-century Bakelite & brushed-brass rotary desk telephone with perforated finger wheel,
// articulated hookswitch lever, liftable handset, coiled cord, and optional twin ringer bells.

export const meta = {
  id: 'retro_rotary_phone',
  name: 'Retro Rotary Phone',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_dial', 'liftable_handset', 'customizable_colorway'],
  sceneTags: ['retro', 'phone', 'rotary', 'telephone', 'vintage', 'desk', 'communication', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of handset arch for status icons or small resting accents',
    slot_1: 'Upper shoulder indicator lamp mount for ringing or message-waiting VFX',
    port_a: 'Rear base wall-line port for connecting telephone cords or junction cables'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cherry_bakelite',
      options: ['cherry_bakelite', 'ivory_cream', 'mint_retro', 'obsidian_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.30,
      max: 0.44,
      step: 0.02
    },
    hasTwinBells: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    handsetLifted: {
      type: 'boolean',
      group: 'state',
      default: false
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
      label: 'Classic Cherry Desk Phone',
      values: { colorway: 'cherry_bakelite', accentColor: '', bodyWidth: 0.36, hasTwinBells: true, handsetLifted: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Ivory Model 500',
      values: { colorway: 'ivory_cream', accentColor: '', bodyWidth: 0.30, hasTwinBells: false, handsetLifted: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Executive Brass',
      values: { colorway: 'obsidian_brass', accentColor: '', bodyWidth: 0.44, hasTwinBells: true, handsetLifted: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Midnight Hotline Phone',
      values: { colorway: 'cherry_bakelite', accentColor: '#FF9E2C', bodyWidth: 0.38, hasTwinBells: true, handsetLifted: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sleek Mint Diner Phone',
      values: { colorway: 'mint_retro', accentColor: '#00E5FF', bodyWidth: 0.40, hasTwinBells: false, handsetLifted: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cassette_boombox',
    'crt_desktop_monitor',
    'vintage_typewriter',
    'analog_desk_clock'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cherry_bakelite', 'ivory_cream', 'mint_retro', 'obsidian_brass'], 'cherry_bakelite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.30, 0.44, 0.36);
  const hasTwinBells = options.hasTwinBells !== undefined ? Boolean(options.hasTwinBells) : true;
  const handsetLifted = Boolean(options.handsetLifted);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasTwinBells, handsetLifted, nightMode, scale: scaleVal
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
    cherry_bakelite: { body: '#B8323A', trim: '#5E2428', metal: '#D4A24C', rubber: '#2C3038', dialBg: '#F6EEDF', lamp: '#FF9E2C' },
    ivory_cream:     { body: '#EDE3CF', trim: '#A89B86', metal: '#C8A252', rubber: '#3C3A36', dialBg: '#FFFBF2', lamp: '#FF9E2C' },
    mint_retro:      { body: '#6BB8A4', trim: '#3B6E62', metal: '#CFD7DF', rubber: '#2F363D', dialBg: '#F7FAF8', lamp: '#00E5FF' },
    obsidian_brass:  { body: '#2D3138', trim: '#464C56', metal: '#D9A84E', rubber: '#1F2227', dialBg: '#F2E7D0', lamp: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.cherry_bakelite;
  const lampHex = resolveHex(accentColor, pal.lamp);

  const S = scaleVal;
  const bodyW = bodyWidth * S;
  const halfW = bodyW * 0.5;
  const bodyD = 0.29 * S;
  const halfD = bodyD * 0.5;
  const footH = 0.014 * S;
  const rFoot = 0.022 * S;
  const plinthH = 0.018 * S;
  const bodyBaseY = footH + plinthH * 0.7;
  const frontLipH = 0.026 * S;
  const rearLipH = 0.098 * S;
  const bodyTopY = 0.132 * S;
  const frontTopZ = 0.016 * S;
  const rearTopZ = -0.118 * S;
  const dzApron = halfD - frontTopZ;
  const dyApron = bodyTopY - frontLipH;
  const apronLen = Math.hypot(dzApron, dyApron);
  const dialTiltRad = Math.atan2(dzApron, dyApron);
  const dialCenterY = bodyBaseY + (frontLipH + bodyTopY) * 0.5;
  const dialCenterZ = (halfD + frontTopZ) * 0.5;
  const rDial = 0.068 * S;
  const rDialPlate = rDial * 0.85;
  const rWheel = rDial * 0.87;
  const rHoleRing = rWheel * 0.67;
  const rFingerHole = 0.0076 * S;
  const cradleW = bodyW * 0.58;
  const cradleH = 0.036 * S;
  const cradleD = 0.092 * S;
  const cradleZ = -0.056 * S;
  const cradleBaseY = bodyBaseY + bodyTopY - 0.006 * S;
  const switchY = cradleBaseY + cradleH * 0.55;
  const switchZ = cradleZ;
  const cradleSeatY = cradleBaseY + cradleH + 0.044 * S;
  const handsetLiftY = handsetLifted ? 0.055 * S : 0;
  const handsetSpan = bodyW * 0.96;
  const rCup = 0.042 * S;
  const rearPlateW = bodyW * 0.36;
  const rearPlateH = 0.036 * S;
  const rearCordY = bodyBaseY + 0.032 * S;
  const lampX = halfW * 0.64;
  const lampY = bodyBaseY + bodyTopY + 0.010 * S;
  const lampZ = -0.012 * S;
  const rBell = 0.040 * S;
  const bellY = bodyBaseY + bodyTopY + 0.042 * S;
  const bellZ = -0.104 * S;
  const bellOffsetX = bodyW * 0.25;

  const L = strictLayout({
    S, bodyW, halfW, bodyD, halfD, footH, rFoot, plinthH, bodyBaseY,
    frontLipH, rearLipH, bodyTopY, frontTopZ, rearTopZ, dzApron, dyApron,
    apronLen, dialTiltRad, dialCenterY, dialCenterZ, rDial, rDialPlate,
    rWheel, rHoleRing, rFingerHole, cradleW, cradleH, cradleD, cradleZ,
    cradleBaseY, switchY, switchZ, cradleSeatY, handsetLiftY, handsetSpan,
    rCup, rearPlateW, rearPlateH, rearCordY, lampX, lampY, lampZ,
    rBell, bellY, bellZ, bellOffsetX,
    smoothness: roleProfile.smoothness
  });

  const matBody = makeMat('mat_phone_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.04,
    clearcoat: 0.55, clearcoatRoughness: 0.18,
    hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.12
  });
  const matTrim = makeMat('mat_phone_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.62, metalness: 0.06
  });
  const matMetal = makeMat('mat_phone_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_phone_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matDialBase = makeMat('mat_phone_dial_base', 'primary_surface', {
    color: pal.dialBg, roughness: 0.42, metalness: 0.02
  });
  const matAcrylic = makeMat('mat_phone_acrylic', 'glass_clear', {
    color: '#F2F8FC', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.52, depthWrite: false
  });
  const matLamp = makeMat('mat_phone_lamp', 'emissive_core', {
    color: lampHex, roughness: 0.14, metalness: 0.12,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.16,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cherry_bakelite;
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_phone_body) matByName.mat_phone_body.color.set(p.body);
    if (matByName.mat_phone_trim) matByName.mat_phone_trim.color.set(p.trim);
    if (matByName.mat_phone_metal) matByName.mat_phone_metal.color.set(p.metal);
    if (matByName.mat_phone_rubber) matByName.mat_phone_rubber.color.set(p.rubber);
    if (matByName.mat_phone_dial_base) matByName.mat_phone_dial_base.color.set(p.dialBg);
    if (matByName.mat_phone_lamp) {
      matByName.mat_phone_lamp.color.set(lHex);
      setDayEmissive(matByName.mat_phone_lamp, lHex, 0.16);
      setNightEmissive(matByName.mat_phone_lamp, lHex, 1.45);
    }
  });

  // 1. Rubber feet + metal base plinth
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.92, 0], [L.rFoot, L.footH * 0.35],
    [L.rFoot * 0.88, L.footH], [0, L.footH]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`phone_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.halfW - 0.044 * S), 0, sz * (L.halfD - 0.042 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.96, L.plinthH, L.bodyD * 0.96, 0.008 * S, 1, 2.5));
  const plinthMesh = markNamedPart(makeMesh('phone_base_plinth', plinthGeo, matRubber));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5 - 0.002 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Main sculpted sloped Bakelite shell (extruded along X: u -> +Z, v -> +Y)
  const shellProfile = [
    [-L.halfD, 0],
    [L.halfD, 0],
    [L.halfD, L.frontLipH],
    [L.frontTopZ, L.bodyTopY],
    [L.rearTopZ, L.bodyTopY],
    [-L.halfD, L.rearLipH]
  ];
  const shellGeo = makeBeveledExtrude(shellProfile, L.bodyW - 0.032 * S, 0.016 * S, {
    axis: 'x', cornerRadius: 0.022 * S, cornerSegments: 4, bevelSegments: 2, smoothBevel: true
  });
  const shellMesh = markNamedPart(makeMesh('phone_main_body', shellGeo, matBody));
  shellMesh.position.set(0, L.bodyBaseY, 0);
  animGroup.add(shellMesh);
  shellGeo.dispose();

  // Side accent trim strips along lower waist
  const trimStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.014 * S, L.bodyD * 0.82, 0.004 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const strip = makeMesh(`phone_waist_trim_${sx > 0 ? 'l' : 'r'}`, trimStripGeo, matMetal);
    strip.position.set(sx * (L.halfW + 0.002 * S), L.bodyBaseY + 0.018 * S, 0);
    animGroup.add(strip);
  }
  trimStripGeo.dispose();

  // Upper shoulder message-waiting indicator jewel
  const lampBezelGeo = makeLatheProfile([
    [0, 0], [0.013 * S, 0], [0.013 * S, 0.006 * S], [0.009 * S, 0.009 * S], [0, 0.009 * S]
  ], 14);
  const lampBezel = makeMesh('phone_lamp_bezel', lampBezelGeo, matMetal);
  lampBezel.position.set(L.lampX, L.lampY - 0.012 * S, L.lampZ);
  animGroup.add(lampBezel);
  lampBezelGeo.dispose();

  const lampJewelGeo = makeLatheProfile([
    [0, 0], [0.0085 * S, 0], [0.0085 * S, 0.004 * S], [0.0055 * S, 0.009 * S], [0, 0.011 * S]
  ], 14);
  const lampJewel = markNamedPart(makeMesh('phone_status_lamp', lampJewelGeo, matLamp, false));
  lampJewel.position.set(L.lampX, L.lampY - 0.006 * S, L.lampZ);
  animGroup.add(lampJewel);
  lampJewelGeo.dispose();

  // 3. Upper cradle bridge + twin brass forks + articulated hookswitch lever_pivot
  const cradleGeo = makeRoundedBox(L.cradleW, L.cradleH, L.cradleD, 0.012 * S, { segments: 2, smoothness: 2.3, taper: 0.88 });
  const cradleMesh = markNamedPart(makeMesh('phone_cradle_deck', cradleGeo, matBody));
  cradleMesh.position.set(0, L.cradleBaseY + L.cradleH * 0.5, L.cradleZ);
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  const forkPostGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.013 * S, 0.010 * S], [0.010 * S, 0.032 * S], [0, 0.032 * S]
  ], 12));
  const forkProngGeo = makeTaperedTube([
    [0, 0.022 * S, -0.032 * S],
    [0, 0.006 * S, -0.022 * S],
    [0, 0.000 * S, 0],
    [0, 0.006 * S, 0.022 * S],
    [0, 0.022 * S, 0.032 * S]
  ], [0.0065 * S, 0.0075 * S, 0.008 * S, 0.0075 * S, 0.0065 * S], 14, 8);
  for (const sx of [-1, 1]) {
    const fx = sx * (L.cradleW * 0.34);
    const fPost = makeMesh(`cradle_post_${sx > 0 ? 'l' : 'r'}`, forkPostGeo, matMetal);
    fPost.position.set(fx, L.cradleBaseY + L.cradleH - 0.006 * S, L.cradleZ);
    animGroup.add(fPost);

    const fProng = markNamedPart(makeMesh(`cradle_fork_${sx > 0 ? 'l' : 'r'}`, forkProngGeo, matMetal));
    fProng.position.set(fx, L.cradleBaseY + L.cradleH + 0.024 * S, L.cradleZ);
    animGroup.add(fProng);
  }
  forkPostGeo.dispose();
  forkProngGeo.dispose();

  // Hookswitch rocker (mandatory hinge_mechanism baseline pivot)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.switchY, L.switchZ], {
    role: 'hookswitch_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-18, 0] },
    defaultOpenRatio: handsetLifted ? 1.0 : 0.0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_actuate_offset', {
    rot: [handsetLifted ? -0.24 : 0, 0, 0]
  });

  const barGeo = makeRoundedBox(L.cradleW * 0.56, 0.010 * S, 0.016 * S, 0.003 * S, 1, 2.4);
  const switchBar = makeMesh('hookswitch_crossbar', barGeo, matMetal);
  switchBar.position.set(0, 0.006 * S, 0.006 * S);
  leverOffset.add(switchBar);
  barGeo.dispose();

  const plungerGeo = makeLatheProfile([
    [0, 0], [0.008 * S, 0], [0.008 * S, 0.032 * S], [0.010 * S, 0.036 * S], [0.007 * S, 0.040 * S], [0, 0.041 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const plunger = makeMesh(`hookswitch_plunger_${sx > 0 ? 'l' : 'r'}`, plungerGeo, matMetal);
    plunger.position.set(sx * (L.cradleW * 0.17), 0.004 * S, 0.010 * S);
    leverOffset.add(plunger);
  }
  plungerGeo.dispose();

  // 4. Rotary Dial Assembly (mounted flush on slanted front apron)
  const dialMountFrame = makeGroup('dial_mount_frame');
  dialMountFrame.position.set(0, L.dialCenterY, L.dialCenterZ);
  dialMountFrame.rotation.x = -L.dialTiltRad;
  animGroup.add(dialMountFrame);

  // Outer brass bezel housing
  const bezelGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rDial * 1.04, -0.012 * S],
    [L.rDial * 1.04, 0.008 * S],
    [L.rDial * 0.96, 0.018 * S],
    [L.rDial * 0.84, 0.018 * S],
    [L.rDial * 0.82, 0.006 * S],
    [0, 0.006 * S]
  ], 28);
  const bezelMesh = markNamedPart(makeMesh('dial_outer_bezel', bezelGeo, matMetal));
  bezelMesh.rotation.x = Math.PI * 0.5;
  dialMountFrame.add(bezelMesh);
  bezelGeo.dispose();

  // Subtle localized backlight ring inside dial rim
  const glowRingGeo = new THREE.TorusGeometry(L.rDial * 0.86, 0.0028 * S, 8, 28);
  const glowRing = makeMesh('dial_backlight_ring', glowRingGeo, matLamp, false);
  glowRing.position.set(0, 0, 0.010 * S);
  dialMountFrame.add(glowRing);
  glowRingGeo.dispose();

  // Enamel number plate disc
  const plateGeo = makeLatheProfile([
    [0, 0], [L.rDialPlate, 0], [L.rDialPlate, 0.006 * S], [0, 0.006 * S]
  ], 28);
  const dialPlateMesh = markNamedPart(makeMesh('dial_number_plate', plateGeo, matDialBase));
  dialPlateMesh.rotation.x = Math.PI * 0.5;
  dialPlateMesh.position.set(0, 0, 0.004 * S);
  dialMountFrame.add(dialPlateMesh);
  plateGeo.dispose();

  // High-res 512px circular rotary dial decal (numbers 1-9, 0 + center exchange card)
  const matDialDecal = makeCanvasDecal('mat_rotary_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.48;
    ctx2d.fillStyle = '#F7EFE0';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#36322D';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.94, 0, Math.PI * 2);
    ctx2d.stroke();

    const digits = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];
    const letters = ['', 'ABC', 'DEF', 'GHI', 'JKL', 'MNO', 'PRS', 'TUV', 'WXY', 'OPR'];
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (let i = 0; i < 10; i++) {
      const angDeg = 52 - i * 28;
      const ang = (angDeg * Math.PI) / 180;
      const rx = cx + Math.cos(ang) * r * 0.69;
      const ry = cy - Math.sin(ang) * r * 0.69;
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.beginPath();
      ctx2d.arc(rx, ry, r * 0.135, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#2A2622';
      ctx2d.lineWidth = 3;
      ctx2d.stroke();

      ctx2d.fillStyle = '#1E1B18';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.fillText(digits[i], rx, ry - 4, 44);
      if (letters[i]) {
        ctx2d.fillStyle = '#9C2B2B';
        ctx2d.font = 'bold 13px sans-serif';
        ctx2d.fillText(letters[i], rx, ry + 18, 46);
      }
    }

    // Center vintage exchange label
    ctx2d.fillStyle = '#FFFDF7';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.36, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#B89242';
    ctx2d.lineWidth = 5;
    ctx2d.stroke();

    ctx2d.fillStyle = '#221E1A';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('KL5-5501', cx, cy - 10, 140);
    ctx2d.fillStyle = '#7A6852';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('MODEL 500', cx, cy + 16, 120);
  }, { size: 512, clipCircle: true, transparent: true, roughness: 0.34, metalness: 0.04 });

  mountSurfaceDecal('dial_number_decal', dialPlateMesh, matDialDecal, [L.rDialPlate * 1.84, L.rDialPlate * 1.84], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0026 * S,
    parent: dialMountFrame
  });

  // Articulated spinning finger wheel (zeroed dial_pivot inside tilted dialMountFrame)
  const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', dialMountFrame, [0, 0, 0.015 * S], {
    role: 'rotary_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-300, 0] },
    defaultOpenRatio: handsetLifted ? 0.35 : 0.0
  }));
  const dialOffset = makeOffsetGroup(dialPivot, 'dial_spin_offset', {
    rot: [0, 0, handsetLifted ? -1.05 : 0]
  });

  const outerRingPts = [];
  const wheelSegs = 28;
  for (let i = 0; i < wheelSegs; i++) {
    const a = (i / wheelSegs) * Math.PI * 2;
    outerRingPts.push([Math.cos(a) * L.rWheel, Math.sin(a) * L.rWheel]);
  }
  const fingerHoles = [];
  for (let i = 0; i < 10; i++) {
    const ang = ((52 - i * 28) * Math.PI) / 180;
    const hx = Math.cos(ang) * L.rHoleRing;
    const hy = Math.sin(ang) * L.rHoleRing;
    const hole = [];
    for (let j = 0; j < 12; j++) {
      const ha = (j / 12) * Math.PI * 2;
      hole.push([hx + Math.cos(ha) * L.rFingerHole, hy + Math.sin(ha) * L.rFingerHole]);
    }
    fingerHoles.push(hole);
  }
  const wheelGeo = makeBeveledExtrude(outerRingPts, 0.006 * S, 0.0014 * S, {
    axis: 'z', bevelSegments: 1, holes: fingerHoles
  });
  const wheelMesh = markNamedPart(makeMesh('dial_finger_wheel', wheelGeo, matAcrylic));
  dialOffset.add(wheelMesh);
  wheelGeo.dispose();

  // Central brass retaining cap on finger wheel
  const hubGeo = makeLatheProfile([
    [0, 0], [L.rWheel * 0.36, 0], [L.rWheel * 0.34, 0.006 * S], [L.rWheel * 0.28, 0.008 * S], [0, 0.009 * S]
  ], 20);
  const hubCap = makeMesh('dial_center_cap', hubGeo, matMetal);
  hubCap.rotation.x = Math.PI * 0.5;
  hubCap.position.set(0, 0, 0.002 * S);
  dialOffset.add(hubCap);
  hubGeo.dispose();

  // Stationary curved brass finger stop at 4 o'clock (-34 deg)
  const stopAng = (-34 * Math.PI) / 180;
  const stopGeo = makeTaperedTube([
    [Math.cos(stopAng) * L.rDial * 0.96, Math.sin(stopAng) * L.rDial * 0.96, 0.012 * S],
    [Math.cos(stopAng) * L.rDial * 0.88, Math.sin(stopAng) * L.rDial * 0.88, 0.025 * S],
    [Math.cos(stopAng - 0.14) * L.rHoleRing * 0.92, Math.sin(stopAng - 0.14) * L.rHoleRing * 0.92, 0.026 * S]
  ], [0.0055 * S, 0.0048 * S, 0.0038 * S], 12, 8);
  const fingerStop = markNamedPart(makeMesh('dial_finger_stop', stopGeo, matMetal));
  dialMountFrame.add(fingerStop);
  stopGeo.dispose();

  // 5. Articulated Handset (handset_pivot + sculpted curved handle + earpiece/mouthpiece cups)
  const handsetPivot = markNamedPart(mountPivotAtLocal('handset_pivot', animGroup, [0, L.cradleSeatY, L.cradleZ], {
    role: 'handset_lift',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, 0.14 * S] },
    defaultOpenRatio: handsetLifted ? 0.4 : 0.0
  }));
  const handsetOffset = makeOffsetGroup(handsetPivot, 'handset_lift_offset', {
    rot: [0, 0, 0],
    pos: [0, L.handsetLiftY, 0]
  });

  const hsHalf = L.handsetSpan * 0.5;
  const handlePts = [
    [-hsHalf * 0.82, -0.008 * S, 0],
    [-hsHalf * 0.48, 0.024 * S, 0],
    [0, 0.036 * S, 0],
    [hsHalf * 0.48, 0.024 * S, 0],
    [hsHalf * 0.82, -0.008 * S, 0]
  ];
  const handleGeo = makeTaperedTube(handlePts, [0.019 * S, 0.017 * S, 0.016 * S, 0.017 * S, 0.019 * S], 22, 12, {
    profile: 'd_trim', aspect: 1.12, normalHint: [0, 1, 0]
  });
  const handleMesh = markNamedPart(makeMesh('handset_handle', handleGeo, matBody));
  handsetOffset.add(handleMesh);
  handleGeo.dispose();

  const cupBellGeo = makeLatheProfile([
    [0, -0.024 * S],
    [L.rCup * 0.96, -0.024 * S],
    [L.rCup, -0.014 * S],
    [L.rCup * 0.82, 0.006 * S],
    [L.rCup * 0.52, 0.024 * S],
    [0, 0.026 * S]
  ], 20);
  const cupCapGeo = makeLatheProfile([
    [0, -0.006 * S],
    [L.rCup * 0.92, -0.006 * S],
    [L.rCup * 0.94, 0.002 * S],
    [L.rCup * 0.78, 0.006 * S],
    [0, 0.007 * S]
  ], 20);
  const grilleRingGeo = new THREE.TorusGeometry(L.rCup * 0.48, 0.003 * S, 6, 16);

  for (const sx of [-1, 1]) {
    const cupGroup = makeGroup(`handset_cup_group_${sx > 0 ? 'mic' : 'ear'}`);
    cupGroup.position.set(sx * hsHalf * 0.86, -0.018 * S, 0);
    cupGroup.rotation.z = sx * 0.34;
    handsetOffset.add(cupGroup);

    const cupBell = markNamedPart(makeMesh(`handset_bell_${sx > 0 ? 'mic' : 'ear'}`, cupBellGeo, matBody));
    cupGroup.add(cupBell);

    const cupCap = makeMesh(`handset_cap_${sx > 0 ? 'mic' : 'ear'}`, cupCapGeo, matTrim);
    cupCap.position.set(0, -0.024 * S, 0);
    cupGroup.add(cupCap);

    const gRing = makeMesh(`handset_grille_${sx > 0 ? 'mic' : 'ear'}`, grilleRingGeo, matMetal);
    gRing.rotation.x = Math.PI * 0.5;
    gRing.position.set(0, -0.030 * S, 0);
    cupGroup.add(gRing);
  }
  cupBellGeo.dispose();
  cupCapGeo.dispose();
  grilleRingGeo.dispose();

  // 6. Coiled helical handset cord (connects base left grommet to handset left end)
  const cordStartX = -L.halfW + 0.002 * S;
  const cordStartY = L.bodyBaseY + 0.042 * S;
  const cordStartZ = -0.022 * S;
  const cordEndX = -hsHalf * 0.92;
  const cordEndY = L.cradleSeatY + L.handsetLiftY - 0.026 * S;
  const cordEndZ = L.cradleZ;

  const grommetGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.010 * S, 0.014 * S], [0.007 * S, 0.020 * S], [0, 0.020 * S]
  ], 10);
  const baseGrommet = makeMesh('cord_base_grommet', grommetGeo, matRubber);
  baseGrommet.rotation.z = Math.PI * 0.5;
  baseGrommet.position.set(cordStartX, cordStartY, cordStartZ);
  animGroup.add(baseGrommet);
  grommetGeo.dispose();

  const helixPts = [];
  const helixSamples = 36;
  const coilTurns = 7.5;
  const rCoil = 0.010 * S;
  for (let i = 0; i <= helixSamples; i++) {
    const t = i / helixSamples;
    const env = Math.sin(t * Math.PI);
    const bx = cordStartX + (cordEndX - cordStartX) * t - 0.044 * S * env;
    const by = cordStartY + (cordEndY - cordStartY) * t - 0.024 * S * env;
    const bz = cordStartZ + (cordEndZ - cordStartZ) * t + 0.012 * S * env;
    const ang = t * coilTurns * Math.PI * 2;
    const amp = rCoil * Math.min(1, env * 2.4);
    helixPts.push([
      bx + Math.cos(ang) * amp * 0.65,
      by + Math.sin(ang) * amp,
      bz + Math.cos(ang) * amp * 0.75
    ]);
  }
  const cordGeo = makeTaperedTube(helixPts, 0.0038 * S, 56, 6);
  const cordMesh = markNamedPart(makeMesh('handset_coiled_cord', cordGeo, matRubber));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // 7. Optional Twin Brass Ringer Bells + Clapper (Structure Knob: hasTwinBells)
  if (hasTwinBells) {
    const bellDomeGeo = makeLatheProfile([
      [0, 0], [L.rBell, 0], [L.rBell * 0.98, 0.010 * S],
      [L.rBell * 0.78, 0.024 * S], [L.rBell * 0.42, 0.032 * S], [0, 0.035 * S]
    ], 22);
    const finialGeo = makeLatheProfile([
      [0, 0], [0.007 * S, 0], [0.008 * S, 0.006 * S], [0.004 * S, 0.012 * S], [0, 0.013 * S]
    ], 10);

    for (const sx of [-1, 1]) {
      const bx = sx * L.bellOffsetX;
      makeStrutBetween(
        `bell_stanchion_${sx > 0 ? 'l' : 'r'}`,
        [bx, L.bodyBaseY + L.bodyTopY - 0.010 * S, L.bellZ],
        [bx, L.bellY + 0.008 * S, L.bellZ],
        [0.008 * S, 0.007 * S],
        matMetal,
        { parent: animGroup }
      );
      const bell = markNamedPart(makeMesh(`ringer_bell_${sx > 0 ? 'l' : 'r'}`, bellDomeGeo, matMetal));
      bell.position.set(bx, L.bellY, L.bellZ);
      animGroup.add(bell);

      const finial = makeMesh(`ringer_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matMetal);
      finial.position.set(bx, L.bellY + 0.034 * S, L.bellZ);
      animGroup.add(finial);
    }
    bellDomeGeo.dispose();
    finialGeo.dispose();

    // Central brass clapper hammer
    makeStrutBetween(
      'ringer_clapper_stem',
      [0, L.bodyBaseY + L.bodyTopY - 0.008 * S, L.bellZ + 0.008 * S],
      [0, L.bellY + 0.018 * S, L.bellZ + 0.018 * S],
      0.0045 * S,
      matMetal,
      { parent: animGroup }
    );
    const clapperHead = makeMesh('ringer_clapper_head', new THREE.SphereGeometry(0.010 * S, 10, 8), matMetal);
    clapperHead.position.set(0, L.bellY + 0.018 * S, L.bellZ + 0.018 * S);
    animGroup.add(clapperHead);
  }

  // 8. Rear Detail (Back-3/4 Polish): ringer louvers, brass serial plate, wall-line cord stub
  const louverGeo = makeRoundedBox(L.bodyW * 0.56, 0.007 * S, 0.012 * S, 0.0025 * S, 1, 2.4);
  for (let i = 0; i < 3; i++) {
    const louver = makeMesh(`rear_louver_${i + 1}`, louverGeo, matTrim);
    louver.position.set(0, L.bodyBaseY + 0.068 * S + i * 0.013 * S, -L.halfD - 0.003 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rearPlateW, L.rearPlateH, 0.008 * S, 0.002 * S, 1, 2.6));
  const rearPlateMesh = markNamedPart(makeMesh('rear_serial_plate', rearPlateGeo, matMetal));
  rearPlateMesh.position.set(0, L.bodyBaseY + 0.036 * S, -L.halfD - 0.004 * S);
  animGroup.add(rearPlateMesh);
  rearPlateGeo.dispose();

  const matSerialDecal = makeCanvasDecal('mat_phone_serial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B251E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2D078';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('MODEL 500-R', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = '#C9B488';
    ctx2d.font = '16px sans-serif';
    ctx2d.fillText('SER. 1958-042', w * 0.5, h * 0.68, w - 36);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.25 });

  mountSurfaceDecal('rear_serial_decal', rearPlateMesh, matSerialDecal, [L.rearPlateW * 0.88, L.rearPlateH * 0.82], {
    face: '-z',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  // Rear wall-line strain relief & braided cable stub
  const wallCordGeo = makeTaperedTube([
    [L.halfW * 0.55, L.rearCordY, -L.halfD + 0.008 * S],
    [L.halfW * 0.55, L.rearCordY - 0.006 * S, -L.halfD - 0.022 * S],
    [L.halfW * 0.62, L.footH + 0.006 * S, -L.halfD - 0.048 * S]
  ], [0.0075 * S, 0.0052 * S, 0.0046 * S], 10, 8);
  const wallCord = makeMesh('rear_wall_cord_stub', wallCordGeo, matRubber);
  animGroup.add(wallCord);
  wallCordGeo.dispose();

  // 9. Standard Sockets & Analytical Colliders
  addSocket('top_stack', handsetOffset, [0, 0.048 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.lampX, L.lampY + 0.008 * S, L.lampZ], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('port_a', animGroup, [L.halfW * 0.55, L.rearCordY, -L.halfD - 0.018 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider([shellMesh, plinthMesh, cradleMesh], {
    name: 'col_phone_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(handsetOffset, {
    name: 'col_phone_handset',
    type: 'box',
    parentNode: handsetOffset,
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