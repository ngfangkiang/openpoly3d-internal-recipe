// Asset: pop_shield_mesh | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Dual-layer studio acoustic pop shield with desk/boom C-clamp, corrugated gooseneck, and tilt knuckle.

export const meta = {
  id: 'pop_shield_mesh',
  name: 'Studio Pop Shield Mesh',
  pack: 'creator_studio',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['studio_audio_accessory', 'adjustable_tilt', 'clamp_mountable', 'customizable_colorway'],
  sceneTags: ['pop_filter', 'pop_shield', 'microphone', 'podcast', 'creator_studio', 'audio', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'C-clamp jaw throat for mounting onto a microphone boom arm or desk edge',
    top_stack: 'Top crown bezel point for clipping a mini studio status badge or tally light'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_obsidian',
      options: ['studio_obsidian', 'broadcast_silver', 'copper_vintage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shieldDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.20,
      min: 0.15,
      max: 0.26,
      step: 0.01
    },
    hasDualLayer: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
      max: 1.0,
      step: 0.2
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Obsidian Broadcast Shield',
      values: { colorway: 'studio_obsidian', accentColor: '', shieldDiameter: 0.20, hasDualLayer: true, tiltAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Single-Mesh Filter',
      values: { colorway: 'broadcast_silver', accentColor: '', shieldDiameter: 0.15, hasDualLayer: false, tiltAmount: -0.4, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Dual-Baffle Pro Shield',
      values: { colorway: 'copper_vintage', accentColor: '', shieldDiameter: 0.26, hasDualLayer: true, tiltAmount: 0.4, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'On-Air Studio Session',
      values: { colorway: 'studio_obsidian', accentColor: '#FF3B6B', shieldDiameter: 0.21, hasDualLayer: true, tiltAmount: 0.2, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Large Open Silver Hoop',
      values: { colorway: 'broadcast_silver', accentColor: '#00E5FF', shieldDiameter: 0.24, hasDualLayer: false, tiltAmount: -0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'studio_condenser_mic',
    'articulated_boom_arm',
    'desktop_audio_interface',
    'acoustic_foam_panel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeRecessedPanel, makeCogPoints, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_obsidian', 'broadcast_silver', 'copper_vintage'], 'studio_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shieldDiameter = clamp(options.shieldDiameter, 0.15, 0.26, 0.20);
  const hasDualLayer = options.hasDualLayer !== undefined ? Boolean(options.hasDualLayer) : true;
  const tiltAmount = clamp(options.tiltAmount, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, shieldDiameter, hasDualLayer, tiltAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    studio_obsidian: {
      frame: '#2B303A', trim: '#8E99A8', metal: '#B8C4D0',
      rubber: '#1E2229', meshBg: '#191D24', glow: '#00E5FF'
    },
    broadcast_silver: {
      frame: '#C2CCD8', trim: '#46505E', metal: '#DCE4EE',
      rubber: '#2A303A', meshBg: '#232830', glow: '#2F6FD6'
    },
    copper_vintage: {
      frame: '#3A322E', trim: '#D4925A', metal: '#D4A24C',
      rubber: '#241F1D', meshBg: '#221C19', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_obsidian;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rShield = shieldDiameter * 0.5 * S;
  const rimWidth = 0.015 * S;
  const rInner = Math.max(0.045 * S, rShield - rimWidth);
  const L = strictLayout({
    S,
    rShield,
    rimWidth,
    rInner,
    hoopDepth: 0.018 * S,
    dualGapZ: 0.020 * S,
    baseW: 0.096 * S,
    baseH: 0.072 * S,
    baseD: 0.088 * S,
    padH: 0.008 * S,
    jawStroke: 0.032 * S,
    rGoose: 0.0085 * S,
    knuckleY: 0.255 * S,
    knuckleZ: 0.042 * S,
    shieldCenterY: 0.255 * S + 0.036 * S + rShield,
    shieldCenterZ: 0.056 * S,
    rKnob: 0.022 * S,
    rCollar: 0.017 * S
  });

  const matFrame = makeMat('mat_shield_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.44, metalness: 0.14,
    microKind: roleProfile.primaryMicroKind || 'panel_lines'
  });
  const matTrim = makeMat('mat_shield_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
  });
  const matMetal = makeMat('mat_shield_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_shield_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matMeshCore = makeMat('mat_shield_mesh_core', 'cloth_accent', {
    color: pal.meshBg, roughness: 0.82, metalness: 0.04, microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_shield_led', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matAcousticDecal = makeCanvasDecal('mat_acoustic_mesh_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.49;

    const grad = ctx2d.createRadialGradient(cx, cy * 0.85, rad * 0.1, cx, cy, rad);
    grad.addColorStop(0, '#2C323D');
    grad.addColorStop(0.7, '#1B2028');
    grad.addColorStop(1, '#12151B');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(205, 220, 238, 0.24)';
    ctx2d.lineWidth = 2;
    const step = 12;
    for (let x = -w; x < w * 2; x += step) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + h * 0.65, h);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.moveTo(x + h * 0.65, 0);
      ctx2d.lineTo(x, h);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = 'rgba(10, 12, 16, 0.55)';
    for (let y = 10; y < h; y += 14) {
      const xOff = (Math.floor(y / 14) % 2) * 7;
      for (let x = 10 + xOff; x < w; x += 14) {
        ctx2d.beginPath();
        ctx2d.arc(x, y, 3.2, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }

    ctx2d.strokeStyle = 'rgba(220, 232, 245, 0.35)';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = 'rgba(235, 242, 250, 0.68)';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ACOUSTIC MESH', cx, h * 0.84, w * 0.56);
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.72, metalness: 0.14 });

  const matSpecBadge = makeCanvasDecal('mat_clamp_spec_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D222A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA6B5';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6EEF8';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PRO-SHIELD V1', w * 0.5, h * 0.46, w - 32);
    ctx2d.fillStyle = '#8FA4BD';
    ctx2d.font = '18px monospace';
    ctx2d.fillText('DUAL-LAYER 48dB', w * 0.5, h * 0.76, w - 32);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.20 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_obsidian;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_shield_frame) matByName.mat_shield_frame.color.set(p.frame);
    if (matByName.mat_shield_trim) matByName.mat_shield_trim.color.set(p.trim);
    if (matByName.mat_shield_metal) matByName.mat_shield_metal.color.set(p.metal);
    if (matByName.mat_shield_rubber) matByName.mat_shield_rubber.color.set(p.rubber);
    if (matByName.mat_shield_mesh_core) matByName.mat_shield_mesh_core.color.set(p.meshBg);
    if (matByName.mat_shield_led) {
      matByName.mat_shield_led.color.set(gHex);
      setDayEmissive(matByName.mat_shield_led, gHex, 0.22);
      setNightEmissive(matByName.mat_shield_led, gHex, 1.45);
    }
  });

  // 1. Studio C-Clamp / Weighted Base Assembly
  const rubberFoot = markNamedPart(makeMesh(
    'clamp_rubber_foot',
    makeRoundedBox(L.baseW + 0.008 * S, L.padH, L.baseD + 0.008 * S, 0.004 * S, 1, 2.5),
    matRubber
  ));
  rubberFoot.position.set(0, L.padH * 0.5, 0);
  animGroup.add(rubberFoot);

  const clampBodyGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.baseW, L.baseH, L.baseD, 0.016 * S, 0.056 * S, 0.008 * S, { upAxis: '+z' })
  );
  const clampBody = markNamedPart(makeMesh('clamp_body', clampBodyGeo, matFrame));
  clampBody.position.set(0, L.padH + L.baseH * 0.5, 0);
  animGroup.add(clampBody);
  clampBodyGeo.dispose();

  const clampTopCap = makeMesh(
    'clamp_top_plate',
    bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.012 * S, 0.012 * S, L.baseD - 0.012 * S, 0.005 * S, 2, 2.5)),
    matTrim
  );
  clampTopCap.position.set(0, L.padH + L.baseH + 0.004 * S, 0);
  animGroup.add(clampTopCap);

  const upperGripPad = makeMesh(
    'clamp_upper_grip_pad',
    makeRoundedBox(L.baseW - 0.036 * S, 0.008 * S, 0.048 * S, 0.003 * S, 1, 2.5),
    matRubber
  );
  upperGripPad.position.set(0, L.padH + L.baseH - 0.018 * S, 0.014 * S);
  animGroup.add(upperGripPad);

  // Rear spec badge + cable guide clip for BACK 3/4 detail
  mountSurfaceDecal('clamp_rear_spec_badge', clampBody, matSpecBadge, [L.baseW * 0.72, L.baseH * 0.48], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const rearClip = makeMesh(
    'clamp_rear_cable_clip',
    bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.026 * S, 0.018 * S, 0.005 * S, 1, 2.5)),
    matTrim
  );
  rearClip.position.set(L.baseW * 0.28, L.padH + L.baseH * 0.25, -L.baseD * 0.5 - 0.005 * S);
  animGroup.add(rearClip);

  // Side reinforcement bolts on clamp housing
  const boltGeo = makeLatheProfile([[0, 0], [0.008 * S, 0], [0.008 * S, 0.007 * S], [0.005 * S, 0.010 * S], [0, 0.010 * S]], 8);
  for (const sgn of [-1, 1]) {
    const bolt = makeMesh(`clamp_side_bolt_${sgn > 0 ? 'l' : 'r'}`, boltGeo, matMetal);
    bolt.rotation.z = -sgn * Math.PI * 0.5;
    bolt.position.set(sgn * (L.baseW * 0.5 - 0.002 * S), L.padH + L.baseH * 0.52, -0.012 * S);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // Articulated Prismatic Clamp Jaw + Knurled Star Thumbscrew
  const clampJawPivot = markNamedPart(mountPivotAtLocal('clamp_jaw_pivot', animGroup, [0, L.padH + 0.024 * S, 0.016 * S], {
    role: 'clamp_jaw_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.jawStroke] },
    defaultOpenRatio: 0
  }));
  const clampJawOffset = makeOffsetGroup(clampJawPivot, 'clamp_jaw_offset', { pos: [0, 0, 0] });

  const jawPlate = markNamedPart(makeMesh(
    'clamp_jaw_plate',
    bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.010 * S, 0.044 * S, 0.004 * S, 1, 2.5)),
    matMetal
  ));
  jawPlate.position.set(0, 0.005 * S, 0);
  const jawPad = makeMesh(
    'clamp_jaw_rubber_pad',
    makeRoundedBox(0.038 * S, 0.006 * S, 0.038 * S, 0.003 * S, 1, 2.5),
    matRubber
  );
  jawPad.position.set(0, 0.012 * S, 0);
  const spindleGeo = makeLatheProfile([
    [0, -0.036 * S], [0.0065 * S, -0.036 * S], [0.0065 * S, 0.004 * S], [0, 0.004 * S]
  ], 10);
  const spindle = makeMesh('clamp_spindle', spindleGeo, matMetal);
  spindleGeo.dispose();

  const starKnobGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(7, L.rKnob, L.rKnob * 0.72, 0.45),
    0.016 * S, 0.004 * S, { axis: 'y', bevelSegments: 2 }
  ));
  const starKnob = markNamedPart(makeMesh('clamp_star_knob', starKnobGeo, matRubber));
  starKnob.position.set(0, -0.008 * S, 0.036 * S);
  starKnob.rotation.x = Math.PI * 0.5;
  starKnobGeo.dispose();

  const starKnobCap = makeMesh(
    'clamp_star_knob_cap',
    makeLatheProfile([[0, 0], [0.010 * S, 0], [0.010 * S, 0.006 * S], [0.007 * S, 0.009 * S], [0, 0.009 * S]], 10),
    matMetal
  );
  starKnobCap.rotation.x = Math.PI * 0.5;
  starKnobCap.position.set(0, -0.008 * S, 0.043 * S);
  clampJawOffset.add(jawPlate, jawPad, spindle, starKnob, starKnobCap);

  // 2. Flexible Corrugated Gooseneck Arm
  const baseCollarY = L.padH + L.baseH + 0.006 * S;
  const baseCollarGeo = makeLatheProfile([
    [0, -0.006 * S], [L.rCollar * 1.15, -0.006 * S], [L.rCollar * 1.15, 0.010 * S],
    [L.rCollar * 0.85, 0.022 * S], [L.rCollar * 0.68, 0.032 * S], [0, 0.032 * S]
  ], 14);
  const baseCollar = markNamedPart(makeMesh('arm_base_collar', baseCollarGeo, matMetal));
  baseCollar.position.set(0, baseCollarY, -0.014 * S);
  animGroup.add(baseCollar);
  baseCollarGeo.dispose();

  const goosePts = [
    [0, baseCollarY + 0.018 * S, -0.014 * S],
    [0, baseCollarY + 0.056 * S, -0.038 * S],
    [0, baseCollarY + 0.102 * S, -0.044 * S],
    [0, baseCollarY + 0.146 * S, -0.018 * S],
    [0, L.knuckleY - 0.022 * S, 0.020 * S],
    [0, L.knuckleY, L.knuckleZ]
  ];
  const gooseGeo = makeTaperedTube(goosePts, L.rGoose, 26, 12, { profile: 'round', capEnds: true });
  const gooseMesh = markNamedPart(makeMesh('gooseneck_arm', gooseGeo, matRubber));
  animGroup.add(gooseMesh);
  gooseGeo.dispose();

  const gooseCurve = new THREE.CatmullRomCurve3(goosePts.map(([x, y, z]) => new THREE.Vector3(x, y, z)));
  const ribGeo = new THREE.TorusGeometry(L.rGoose * 1.12, 0.0032 * S, 6, 14);
  const upVec = new THREE.Vector3(0, 0, 1);
  for (let i = 1; i <= 9; i++) {
    const t = i / 10;
    const pt = gooseCurve.getPoint(t);
    const tan = gooseCurve.getTangent(t).normalize();
    const rib = makeMesh(`gooseneck_rib_${i}`, ribGeo, i % 2 === 0 ? matTrim : matFrame);
    rib.position.copy(pt);
    rib.quaternion.setFromUnitVectors(upVec, tan);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // Mid-arm strain relief & cable clip
  const midPt = gooseCurve.getPoint(0.45);
  const midClip = makeMesh(
    'gooseneck_mid_clip',
    bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.016 * S, 0.028 * S, 0.005 * S, 1, 2.5)),
    matTrim
  );
  midClip.position.set(midPt.x, midPt.y, midPt.z - 0.006 * S);
  animGroup.add(midClip);

  // Upper gooseneck ferrule entering the knuckle
  const upperCollarGeo = makeLatheProfile([
    [0, -0.014 * S], [L.rGoose * 1.45, -0.014 * S], [L.rGoose * 1.55, 0.006 * S], [0, 0.006 * S]
  ], 12);
  const upperCollar = makeMesh('arm_upper_collar', upperCollarGeo, matMetal);
  upperCollar.position.set(0, L.knuckleY - 0.010 * S, L.knuckleZ - 0.010 * S);
  upperCollar.rotation.x = 0.55;
  animGroup.add(upperCollar);
  upperCollarGeo.dispose();

  // 3. Articulated Tilt Knuckle (lever_pivot, zeroed rest pose)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.knuckleY, L.knuckleZ], {
    role: 'shield_tilt_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: tiltAmount
  }));
  const shieldOffset = makeOffsetGroup(leverPivot, 'shield_tilt_offset', { rot: [tiltAmount * 0.45, 0, 0] });

  const knuckleHub = markNamedPart(makeMesh(
    'knuckle_hub',
    bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.034 * S, 0.032 * S, 0.008 * S, 2, 2.4)),
    matFrame
  ));
  shieldOffset.add(knuckleHub);

  // Tension thumb-knob on left (+X) side & brass nut on right (-X) side
  const tensionKnobGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(8, 0.016 * S, 0.0125 * S, 0.5),
    0.014 * S, 0.003 * S, { axis: 'x', bevelSegments: 1 }
  ));
  const tensionKnob = markNamedPart(makeMesh('knuckle_tension_knob', tensionKnobGeo, matMetal));
  tensionKnob.position.set(0.022 * S, 0, 0);
  tensionKnobGeo.dispose();

  const tensionNut = makeMesh(
    'knuckle_lock_nut',
    makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.008 * S], [0.007 * S, 0.011 * S], [0, 0.011 * S]], 6),
    matTrim
  );
  tensionNut.rotation.z = Math.PI * 0.5;
  tensionNut.position.set(-0.015 * S, 0, 0);

  // Localized ON-AIR studio status LED on the knuckle face
  const knuckleLed = makeMesh(
    'knuckle_status_led',
    makeRoundedBox(0.016 * S, 0.007 * S, 0.006 * S, 0.002 * S, 1, 2.4),
    matGlow,
    false
  );
  knuckleLed.position.set(0, 0.002 * S, 0.016 * S);
  shieldOffset.add(tensionKnob, tensionNut, knuckleLed);

  // Neck stem bridging knuckle into bottom of shield hoop
  const localShieldY = L.shieldCenterY - L.knuckleY;
  const localShieldZ = L.shieldCenterZ - L.knuckleZ;
  makeStrutBetween(
    'shield_neck_stem',
    [0, 0.008 * S, 0],
    [0, localShieldY - L.rShield + 0.012 * S, localShieldZ],
    [0.009 * S, 0.011 * S],
    matMetal,
    { parent: shieldOffset, embed: 0.010 * S }
  );

  // Collar saddle gripping the bottom of the shield hoop
  const hoopSaddle = markNamedPart(makeMesh(
    'shield_hoop_saddle',
    bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.024 * S, L.hoopDepth + 0.012 * S, 0.006 * S, 2, 2.5)),
    matTrim
  ));
  hoopSaddle.position.set(0, localShieldY - L.rShield + 0.005 * S, localShieldZ);
  shieldOffset.add(hoopSaddle);

  // 4. Sculpted Acoustic Pop Shield Hoop & Woven Mesh Screen
  const circlePts = (rad, segs, reverse) => {
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2 * (reverse ? -1 : 1);
      pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    return pts;
  };

  const outerHoopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    circlePts(L.rShield, 28, false),
    L.hoopDepth,
    0.004 * S,
    { axis: 'z', bevelSegments: 2, holes: [circlePts(L.rInner, 28, true)] }
  ));
  const outerHoop = markNamedPart(makeMesh('shield_outer_hoop', outerHoopGeo, matFrame));
  outerHoop.position.set(0, localShieldY, localShieldZ);
  shieldOffset.add(outerHoop);
  outerHoopGeo.dispose();

  // Outer metallic accent ring around perimeter
  const rimAccent = makeMesh(
    'shield_rim_accent',
    new THREE.TorusGeometry(L.rShield + 0.0015 * S, 0.0032 * S, 8, 28),
    matMetal
  );
  rimAccent.position.set(0, localShieldY, localShieldZ);
  shieldOffset.add(rimAccent);

  // 4 chunky radial tension clips around the hoop bezel (top, left, right, bottom-accent)
  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.020 * S, L.hoopDepth + 0.008 * S, 0.004 * S, 1, 2.5));
  for (const [cName, ang] of [['top', Math.PI * 0.5], ['l', 0], ['r', Math.PI]]) {
    const clip = makeMesh(`shield_rim_clip_${cName}`, clipGeo, matTrim);
    clip.position.set(
      Math.cos(ang) * (L.rShield - L.rimWidth * 0.35),
      localShieldY + Math.sin(ang) * (L.rShield - L.rimWidth * 0.35),
      localShieldZ
    );
    clip.rotation.z = ang - Math.PI * 0.5;
    shieldOffset.add(clip);
  }
  clipGeo.dispose();

  // Front woven acoustic mesh screen disk + front & rear circular woven decals
  const screenGeo = makeLatheProfile([
    [0, -0.0022 * S], [L.rInner + 0.004 * S, -0.0022 * S],
    [L.rInner + 0.004 * S, 0.0022 * S], [0, 0.0022 * S]
  ], 24);
  const frontScreen = markNamedPart(makeMesh('shield_mesh_front', screenGeo, matMeshCore));
  frontScreen.rotation.x = Math.PI * 0.5;
  frontScreen.position.set(0, localShieldY, localShieldZ + 0.002 * S);
  shieldOffset.add(frontScreen);

  const decalDiam = L.rInner * 1.84;
  mountSurfaceDecal('shield_mesh_decal_front', frontScreen, matAcousticDecal, [decalDiam, decalDiam], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: shieldOffset
  });
  mountSurfaceDecal('shield_mesh_decal_back', frontScreen, matAcousticDecal, [decalDiam, decalDiam], {
    face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: shieldOffset
  });

  // Subtle localized ON-AIR status bar at top of hoop saddle
  const saddleLed = makeMesh(
    'shield_onair_led',
    makeRoundedBox(0.022 * S, 0.005 * S, 0.005 * S, 0.002 * S, 1, 2.4),
    matGlow,
    false
  );
  saddleLed.position.set(0, localShieldY - L.rShield + 0.008 * S, localShieldZ + L.hoopDepth * 0.5 + 0.006 * S);
  shieldOffset.add(saddleLed);

  // 5. Optional Dual-Layer Secondary Rear Acoustic Baffle Hoop (structure knob)
  if (hasDualLayer) {
    const rearZ = localShieldZ - L.dualGapZ;
    const rearHoopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      circlePts(L.rShield * 0.94, 28, false),
      0.011 * S,
      0.003 * S,
      { axis: 'z', bevelSegments: 1, holes: [circlePts(L.rInner * 0.96, 28, true)] }
    ));
    const rearHoop = markNamedPart(makeMesh('shield_rear_baffle_hoop', rearHoopGeo, matTrim));
    rearHoop.position.set(0, localShieldY, rearZ);
    shieldOffset.add(rearHoop);
    rearHoopGeo.dispose();

    const rearScreen = markNamedPart(makeMesh('shield_mesh_rear', screenGeo, matMeshCore));
    rearScreen.rotation.x = Math.PI * 0.5;
    rearScreen.position.set(0, localShieldY, rearZ);
    shieldOffset.add(rearScreen);

    mountSurfaceDecal('shield_rear_mesh_decal', rearScreen, matAcousticDecal, [decalDiam * 0.94, decalDiam * 0.94], {
      face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: shieldOffset
    });

    const rSpacerRing = L.rShield * 0.89;
    for (let si = 0; si < 4; si++) {
      const a = (si * Math.PI * 0.5) + Math.PI * 0.25;
      const sx = Math.cos(a) * rSpacerRing;
      const sy = localShieldY + Math.sin(a) * rSpacerRing;
      makeStrutBetween(
        `shield_baffle_spacer_${si + 1}`,
        [sx, sy, localShieldZ - 0.004 * S],
        [sx, sy, rearZ + 0.003 * S],
        0.0045 * S,
        matMetal,
        { parent: shieldOffset, embed: 0.006 * S }
      );
    }
  }
  screenGeo.dispose();

  // Sockets & Colliders
  addSocket('slot_1', animGroup, [0, L.padH + L.baseH * 0.5, 0.022 * S], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });
  addSocket('top_stack', shieldOffset, [0, localShieldY + L.rShield + 0.006 * S, localShieldZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([clampBody, rubberFoot], {
    name: 'col_clamp_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(shieldOffset, {
    name: 'col_shield_head',
    type: 'box',
    parentNode: shieldOffset,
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