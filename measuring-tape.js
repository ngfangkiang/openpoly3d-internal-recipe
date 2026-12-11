// Asset: measuring_tape | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Retractable workshop measuring tape with prismatic steel blade, thumb lock, and hinged belt clip.

export const meta = {
  id: 'measuring_tape',
  name: 'Retractable Measuring Tape',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'retractable_tape', 'thumb_lock', 'customizable_colorway'],
  sceneTags: ['crafting', 'tool', 'measuring_tape', 'workshop', 'carpentry', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the measuring tape housing for stacking small tools or markers',
    tape_tip: 'Front steel hook at the extendable blade tip for measurement anchoring or VFX',
    lanyard_loop: 'Rear eyelet for hanging on a pegboard hook or toolbelt'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_yellow',
      options: ['safety_yellow', 'workshop_red', 'tactical_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseThickness: {
      type: 'number',
      group: 'proportion',
      default: 0.22,
      min: 0.17,
      max: 0.28,
      step: 0.01
    },
    hasBeltClipAndStrap: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    extendAmount: {
      type: 'number',
      group: 'state',
      default: 0.45,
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
      label: 'Safety Yellow Tape Measure',
      values: { colorway: 'safety_yellow', accentColor: '', caseThickness: 0.22, hasBeltClipAndStrap: true, extendAmount: 0.45, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pocket Tape',
      values: { colorway: 'workshop_red', accentColor: '', caseThickness: 0.17, hasBeltClipAndStrap: false, extendAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Contractor Tape',
      values: { colorway: 'tactical_slate', accentColor: '', caseThickness: 0.28, hasBeltClipAndStrap: true, extendAmount: 1.0, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Laser-Sight Night Tape',
      values: { colorway: 'tactical_slate', accentColor: '#00E5FF', caseThickness: 0.24, hasBeltClipAndStrap: true, extendAmount: 0.65, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Slim Bench Tape',
      values: { colorway: 'workshop_red', accentColor: '#FF9E2C', caseThickness: 0.20, hasBeltClipAndStrap: false, extendAmount: 0.75, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'carpenter_claw_hammer',
    'wooden_workbench_vise',
    'spirit_bubble_level',
    'workshop_tool_caddy'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_yellow', 'workshop_red', 'tactical_slate'], 'safety_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseThickness = clamp(options.caseThickness, 0.17, 0.28, 0.22);
  const hasBeltClipAndStrap = options.hasBeltClipAndStrap !== undefined ? Boolean(options.hasBeltClipAndStrap) : true;
  const extendAmount = clamp(options.extendAmount, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, caseThickness, hasBeltClipAndStrap, extendAmount, nightMode, scale: scaleVal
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
    safety_yellow:  { body: '#F2B729', rubber: '#2E333B', steel: '#B8C4D0', brass: '#D4A24C', blade: '#F9DC5C', strap: '#3A414A', glow: '#FF9E2C' },
    workshop_red:   { body: '#C93B4B', rubber: '#2B3038', steel: '#C2CDD8', brass: '#D4A24C', blade: '#FFF2B2', strap: '#424954', glow: '#FF9E2C' },
    tactical_slate: { body: '#4A5568', rubber: '#232830', steel: '#B4C0CC', brass: '#C99A49', blade: '#F7D859', strap: '#353C47', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_yellow;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyW = caseThickness * S;
  const bodyH = 0.36 * S;
  const bodyD = 0.42 * S;
  const footH = 0.016 * S;
  const mouthY = footH + 0.044 * S;
  const mouthZ = bodyD * 0.5;
  const bladeW = Math.min(bodyW * 0.54, 0.112 * S);
  const bladeLen = 0.35 * S;
  const maxExtend = 0.30 * S;
  const rHubOuter = 0.104 * S;
  const rHubInner = 0.084 * S;
  const rScrew = 0.012 * S;
  const rRivet = 0.0085 * S;
  const lockTrackY = footH + 0.215 * S;
  const lockTrackZ = 0.178 * S;
  const lockLocked = extendAmount > 0.08;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, mouthY, mouthZ,
    bladeW, bladeLen, maxExtend, rHubOuter, rHubInner,
    rScrew, rRivet, lockTrackY, lockTrackZ, lockLocked,
    hasBeltClipAndStrap
  });

  const matBody = makeMat('mat_tape_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_tape_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.55
  });
  const matSteel = makeMat('mat_tape_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_tape_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBlade = makeMat('mat_tape_blade', 'primary_surface', {
    color: pal.blade, roughness: 0.34, metalness: 0.28, hdrMetalness: 0.48
  });
  const matStrap = makeMat('mat_tape_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.45
  });
  const matGlow = makeMat('mat_tape_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_yellow;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tape_body) matByName.mat_tape_body.color.set(p.body);
    if (matByName.mat_tape_rubber) matByName.mat_tape_rubber.color.set(p.rubber);
    if (matByName.mat_tape_steel) matByName.mat_tape_steel.color.set(p.steel);
    if (matByName.mat_tape_brass) matByName.mat_tape_brass.color.set(p.brass);
    if (matByName.mat_tape_blade) matByName.mat_tape_blade.color.set(p.blade);
    if (matByName.mat_tape_strap) matByName.mat_tape_strap.color.set(p.strap);
    if (matByName.mat_tape_glow) {
      matByName.mat_tape_glow.color.set(gHex);
      setDayEmissive(matByName.mat_tape_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_tape_glow, gHex, 1.45);
    }
  });

  // 1. Primary sculpted D-shaped housing core (axis: 'x' maps 2D u->+Z, v->+Y)
  const shellProfile = [
    [-0.175 * S, L.footH],
    [0.188 * S, L.footH],
    [0.205 * S, L.footH + 0.132 * S],
    [0.155 * S, L.footH + 0.278 * S],
    [0.048 * S, L.footH + 0.348 * S],
    [-0.072 * S, L.footH + 0.348 * S],
    [-0.188 * S, L.footH + 0.268 * S],
    [-0.208 * S, L.footH + 0.145 * S]
  ];
  const shellGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    shellProfile, L.bodyW, 0.018 * S,
    { axis: 'x', cornerRadius: 0.032 * S, cornerSegments: 4, bevelSegments: 2, smoothBevel: true }
  ));
  const shellMesh = markNamedPart(makeMesh('tape_case_shell', shellGeo, matBody));
  animGroup.add(shellMesh);
  shellGeo.dispose();

  // 2. Rubber overmold armor jacket (inset in X, proud on top/back/bottom for crisp 2-tone silhouette)
  const armorProfile = [
    [-0.182 * S, L.footH - 0.004 * S],
    [0.180 * S, L.footH - 0.004 * S],
    [0.194 * S, L.footH + 0.128 * S],
    [0.148 * S, L.footH + 0.282 * S],
    [0.052 * S, L.footH + 0.362 * S],
    [-0.078 * S, L.footH + 0.362 * S],
    [-0.202 * S, L.footH + 0.276 * S],
    [-0.222 * S, L.footH + 0.146 * S]
  ];
  const armorGeo = makeBeveledExtrude(
    armorProfile, L.bodyW * 0.64, 0.014 * S,
    { axis: 'x', cornerRadius: 0.036 * S, cornerSegments: 4, bevelSegments: 2, smoothBevel: true }
  );
  const armorMesh = markNamedPart(makeMesh('tape_rubber_armor', armorGeo, matRubber));
  animGroup.add(armorMesh);
  armorGeo.dispose();

  // 3. Flat grounded rubber base pad + rear palm grip ribs (back-3/4 & top-down detail)
  const basePadGeo = makeRoundedBox(L.bodyW * 0.84, L.footH + 0.008 * S, 0.335 * S, 0.006 * S, 2, 2.5);
  const basePad = markNamedPart(makeMesh('tape_base_pad', basePadGeo, matRubber));
  basePad.position.set(0, (L.footH + 0.008 * S) * 0.5, 0.004 * S);
  animGroup.add(basePad);
  basePadGeo.dispose();

  const gripRibGeo = makeRoundedBox(L.bodyW * 0.72, 0.014 * S, 0.018 * S, 0.005 * S, 1, 2.4);
  const rearRibAnchors = [
    [-0.214 * S, L.footH + 0.088 * S, -0.22],
    [-0.224 * S, L.footH + 0.132 * S, -0.06],
    [-0.222 * S, L.footH + 0.178 * S, 0.14],
    [-0.208 * S, L.footH + 0.224 * S, 0.36],
    [-0.184 * S, L.footH + 0.268 * S, 0.58]
  ];
  for (const [idx, [rz, ry, pitch]] of rearRibAnchors.entries()) {
    const rib = makeMesh(`tape_rear_grip_rib_${idx + 1}`, gripRibGeo, matRubber);
    rib.position.set(0, ry, rz);
    rib.rotation.x = pitch;
    animGroup.add(rib);
  }
  gripRibGeo.dispose();

  const crownRibGeo = makeRoundedBox(L.bodyW * 0.68, 0.013 * S, 0.022 * S, 0.005 * S, 1, 2.4);
  for (const [idx, cz] of [-0.075 * S, -0.022 * S, 0.032 * S].entries()) {
    const cRib = makeMesh(`tape_crown_rib_${idx + 1}`, crownRibGeo, matRubber);
    cRib.position.set(0, L.footH + 0.362 * S, cz);
    animGroup.add(cRib);
  }
  crownRibGeo.dispose();

  // 4. Front shock bumper & recessed blade mouth collar
  const mouthCollarGeo = makeRecessedPanel(
    L.bladeW + 0.044 * S, 0.066 * S, 0.034 * S,
    0.014 * S, 0.020 * S, 0.006 * S, { upAxis: '+z' }
  );
  const mouthCollar = markNamedPart(makeMesh('tape_mouth_bumper', mouthCollarGeo, matRubber));
  mouthCollar.position.set(0, L.mouthY + 0.004 * S, L.mouthZ - 0.004 * S);
  animGroup.add(mouthCollar);
  mouthCollarGeo.dispose();

  // Laser-sight / high-vis night indicator bezel right above mouth
  const sightFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.46, 0.024 * S, 0.022 * S, 0.005 * S, 1, 2.8));
  const sightFrame = makeMesh('tape_sight_bezel', sightFrameGeo, matSteel);
  sightFrame.position.set(0, L.mouthY + 0.056 * S, L.mouthZ - 0.004 * S);
  animGroup.add(sightFrame);
  sightFrameGeo.dispose();

  const sightLensGeo = makeRoundedBox(L.bodyW * 0.34, 0.011 * S, 0.010 * S, 0.003 * S, 1, 2.2);
  const sightLens = markNamedPart(makeMesh('tape_sight_lens', sightLensGeo, matGlow, false));
  sightLens.position.set(0, L.mouthY + 0.056 * S, L.mouthZ + 0.005 * S);
  animGroup.add(sightLens);
  sightLensGeo.dispose();

  // 5. Left (+X) & Right (-X) circular hub medallions + brand label decal + recessed screws
  const hubBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.010 * S],
    [L.rHubOuter, -0.010 * S],
    [L.rHubOuter, 0.008 * S],
    [L.rHubOuter * 0.90, 0.015 * S],
    [L.rHubInner, 0.015 * S],
    [L.rHubInner, 0.009 * S],
    [0, 0.009 * S]
  ], 24));
  const hubPlateGeo = makeLatheProfile([
    [0, -0.006 * S],
    [L.rHubInner, -0.006 * S],
    [L.rHubInner, 0.011 * S],
    [0, 0.011 * S]
  ], 24);
  const hubCenterY = L.footH + 0.175 * S;
  const hubCenterZ = -0.012 * S;
  const sideFaceX = L.bodyW * 0.5 + 0.014 * S;

  const hubLeftBezel = markNamedPart(makeMesh('tape_hub_bezel_l', hubBezelGeo, matRubber));
  hubLeftBezel.rotation.z = -Math.PI * 0.5;
  hubLeftBezel.position.set(sideFaceX, hubCenterY, hubCenterZ);
  animGroup.add(hubLeftBezel);

  const hubLeftPlate = markNamedPart(makeMesh('tape_hub_plate_l', hubPlateGeo, matSteel));
  hubLeftPlate.rotation.z = -Math.PI * 0.5;
  hubLeftPlate.position.set(sideFaceX + 0.002 * S, hubCenterY, hubCenterZ);
  animGroup.add(hubLeftPlate);

  const hubRightBezel = markNamedPart(makeMesh('tape_hub_bezel_r', hubBezelGeo, matRubber));
  hubRightBezel.rotation.z = Math.PI * 0.5;
  hubRightBezel.position.set(-sideFaceX, hubCenterY, hubCenterZ);
  animGroup.add(hubRightBezel);

  const hubRightPlate = markNamedPart(makeMesh('tape_hub_plate_r', hubPlateGeo, matSteel));
  hubRightPlate.rotation.z = Math.PI * 0.5;
  hubRightPlate.position.set(-sideFaceX - 0.002 * S, hubCenterY, hubCenterZ);
  animGroup.add(hubRightPlate);
  hubBezelGeo.dispose();
  hubPlateGeo.dispose();

  const matHubDecal = makeCanvasDecal('mat_tape_hub_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#232830';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#F2B729';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 10, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('5M', cx, cy - 22, w * 0.68);
    ctx2d.fillStyle = '#F2B729';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('16 FT · PRO', cx, cy + 28, w * 0.70);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - 56, cy + 56);
    ctx2d.lineTo(cx + 56, cy + 56);
    ctx2d.stroke();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('tape_hub_label_l', hubLeftPlate, matHubDecal, [L.rHubInner * 1.72, L.rHubInner * 1.72], {
    face: '+x',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Housing assembly screws on +X side
  const screwGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.006 * S],
    [L.rScrew, -0.006 * S],
    [L.rScrew, 0.004 * S],
    [L.rScrew * 0.62, 0.008 * S],
    [0, 0.008 * S]
  ], 10));
  const screwCoords = [
    [0.125 * S, L.footH + 0.055 * S],
    [-0.130 * S, L.footH + 0.058 * S],
    [-0.128 * S, L.footH + 0.285 * S],
    [0.095 * S, L.footH + 0.275 * S]
  ];
  for (const [idx, [sz, sy]] of screwCoords.entries()) {
    const screw = makeMesh(`tape_case_screw_${idx + 1}`, screwGeo, matSteel);
    screw.rotation.z = -Math.PI * 0.5;
    screw.position.set(sideFaceX + 0.001 * S, sy, sz);
    animGroup.add(screw);
  }
  screwGeo.dispose();

  // 6. Optional Hinged Spring-Steel Belt Clip (-X) + Rear Wrist Lanyard Strap (structure knob)
  if (L.hasBeltClipAndStrap) {
    const clipPivot = markNamedPart(mountPivotAtLocal('belt_clip_pivot', animGroup, [-sideFaceX - 0.012 * S, hubCenterY, hubCenterZ], {
      role: 'belt_clip_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [0, 22] }
    }));
    const clipOffset = makeOffsetGroup(clipPivot, 'belt_clip_offset', { rot: [0, 0, 0] });

    const clipBoltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.010 * S],
      [0.022 * S, -0.010 * S],
      [0.022 * S, 0.008 * S],
      [0.014 * S, 0.014 * S],
      [0, 0.014 * S]
    ], 12));
    const clipBolt = makeMesh('belt_clip_bolt', clipBoltGeo, matBrass);
    clipBolt.rotation.z = Math.PI * 0.5;
    clipBolt.position.set(-0.008 * S, 0, 0);
    clipOffset.add(clipBolt);
    clipBoltGeo.dispose();

    const clipLeafGeo = makeTaperedTube([
      [0.002 * S, 0.016 * S, 0],
      [-0.016 * S, 0.010 * S, 0],
      [-0.024 * S, -0.032 * S, 0],
      [-0.020 * S, -0.098 * S, 0],
      [-0.012 * S, -0.132 * S, 0],
      [-0.032 * S, -0.148 * S, 0]
    ], [0.022 * S, 0.022 * S, 0.020 * S, 0.018 * S, 0.017 * S, 0.019 * S], 18, 8, {
      profile: 'strap', aspect: 0.24, normalHint: [1, 0, 0]
    });
    const clipLeaf = markNamedPart(makeMesh('belt_clip_leaf', clipLeafGeo, matSteel));
    clipOffset.add(clipLeaf);
    clipLeafGeo.dispose();

    // Rear lanyard eyelet & woven wrist strap
    const eyeletGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 8, 14);
    const eyelet = makeMesh('tape_lanyard_eyelet', eyeletGeo, matSteel);
    eyelet.rotation.y = Math.PI * 0.5;
    eyelet.position.set(0, L.footH + 0.056 * S, -0.198 * S);
    animGroup.add(eyelet);
    eyeletGeo.dispose();

    const strapGeo = makeTaperedTube([
      [0, L.footH + 0.056 * S, -0.206 * S],
      [0.024 * S, L.footH + 0.052 * S, -0.268 * S],
      [0.014 * S, L.footH + 0.088 * S, -0.328 * S],
      [-0.014 * S, L.footH + 0.096 * S, -0.326 * S],
      [-0.024 * S, L.footH + 0.056 * S, -0.268 * S]
    ], 0.011 * S, 24, 8, {
      profile: 'strap', aspect: 0.42, closed: true, normalHint: [0, 1, 0]
    });
    const strapMesh = markNamedPart(makeMesh('tape_wrist_strap', strapGeo, matStrap));
    animGroup.add(strapMesh);
    strapGeo.dispose();
  }

  // 7. Sliding Thumb-Lock Switch (prismatic_slide along sloped upper-front nose)
  const lockTrackGeo = makeRecessedPanel(
    L.bodyW * 0.42, 0.112 * S, 0.024 * S,
    0.012 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' }
  );
  const lockTrack = markNamedPart(makeMesh('tape_lock_track', lockTrackGeo, matRubber));
  lockTrack.position.set(0, L.lockTrackY, L.lockTrackZ);
  lockTrack.rotation.x = -0.34;
  animGroup.add(lockTrack);
  lockTrackGeo.dispose();

  const lockPivot = markNamedPart(mountPivotAtLocal('lock_switch_pivot', animGroup, [0, L.lockTrackY + 0.014 * S, L.lockTrackZ + 0.010 * S], {
    role: 'thumb_lock_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-0.032 * S, 0] },
    defaultOpenRatio: L.lockLocked ? 1.0 : 0.0
  }));
  const lockOffset = makeOffsetGroup(lockPivot, 'lock_switch_offset', {
    rot: [-0.34, 0, 0],
    pos: [0, L.lockLocked ? -0.026 * S : 0, L.lockLocked ? 0.009 * S : 0]
  });

  const lockThumbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.34, 0.058 * S, 0.026 * S, 0.007 * S, 2, 2.4));
  const lockThumb = markNamedPart(makeMesh('tape_lock_slider', lockThumbGeo, matBody));
  lockOffset.add(lockThumb);
  lockThumbGeo.dispose();

  const thumbRidgeGeo = makeRoundedBox(L.bodyW * 0.28, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  for (const [idx, ry] of [-0.014 * S, 0, 0.014 * S].entries()) {
    const ridge = makeMesh(`tape_lock_ridge_${idx + 1}`, thumbRidgeGeo, matRubber);
    ridge.position.set(0, ry, 0.013 * S);
    lockOffset.add(ridge);
  }
  thumbRidgeGeo.dispose();

  // 8. Retractable Steel Measuring Blade + Measurement Decal + True-Zero Riveted End Hook
  const bladePivot = markNamedPart(mountPivotAtLocal('tape_blade_pivot', animGroup, [0, L.mouthY, L.mouthZ], {
    role: 'tape_extend_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.maxExtend] },
    defaultOpenRatio: extendAmount
  }));
  const bladeOffset = makeOffsetGroup(bladePivot, 'tape_blade_offset', {
    pos: [0, 0, extendAmount * L.maxExtend]
  });

  const bladeCenterZ = -L.bladeLen * 0.5 + 0.012 * S;
  const bladeGeo = makeRoundedBox(L.bladeW, 0.006 * S, L.bladeLen, 0.002 * S, 1, 2.2);
  const bladeMesh = markNamedPart(makeMesh('tape_steel_blade', bladeGeo, matBlade));
  bladeMesh.position.set(0, 0, bladeCenterZ);
  bladeOffset.add(bladeMesh);
  bladeGeo.dispose();

  // Raised standout edge lips along +/-X of the steel blade
  const edgeRailGeo = makeRoundedBox(0.007 * S, 0.009 * S, L.bladeLen, 0.002 * S, 1, 2.2);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const rail = makeMesh(`tape_blade_edge_${sideTag}`, edgeRailGeo, matBlade);
    rail.position.set(sx * (L.bladeW * 0.5 - 0.003 * S), 0.0025 * S, bladeCenterZ);
    bladeOffset.add(rail);
  }
  edgeRailGeo.dispose();

  // High-res metric & imperial ruler scale decal along +Y top face of blade
  const matScaleDecal = makeCanvasDecal('mat_tape_scale_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F9DC5C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1D2229';
    ctx2d.strokeStyle = '#1D2229';
    // Ticks along both edges (u = X across blade width, v = Z along blade length)
    const rows = 24;
    for (let i = 1; i < rows; i++) {
      const y = (i / rows) * h;
      const isMajor = i % 4 === 0;
      const isMid = i % 2 === 0;
      const tickLen = isMajor ? w * 0.28 : (isMid ? w * 0.20 : w * 0.12);
      ctx2d.lineWidth = isMajor ? 5 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(0, y);
      ctx2d.lineTo(tickLen, y);
      ctx2d.moveTo(w, y);
      ctx2d.lineTo(w - tickLen, y);
      ctx2d.stroke();
      if (isMajor) {
        const num = String((rows - i) * 2);
        ctx2d.fillStyle = (i === 8 || i === 16) ? '#C93B4B' : '#1D2229';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(num, w * 0.5, y, w * 0.40);
      }
    }
  }, { width: 128, height: 512, roughness: 0.36, metalness: 0.14 });
  mountSurfaceDecal('tape_scale_marks', bladeMesh, matScaleDecal, [L.bladeW * 0.84, L.bladeLen * 0.90], {
    face: '+y',
    surfaceOffset: 0.0038 * S,
    conformToSurface: 'auto',
    parent: bladeOffset
  });

  // Riveted true-zero L-shaped metal end hook at front tip of blade
  const hookTipZ = bladeCenterZ + L.bladeLen * 0.5;
  const hookProfile = [
    [-0.036 * S, 0.004 * S],
    [0.012 * S, 0.004 * S],
    [0.012 * S, -0.044 * S],
    [0.002 * S, -0.044 * S],
    [0.002 * S, -0.004 * S],
    [-0.036 * S, -0.004 * S]
  ];
  const hookGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    hookProfile, L.bladeW + 0.006 * S, 0.0025 * S,
    { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1 }
  ));
  const hookMesh = markNamedPart(makeMesh('tape_end_hook', hookGeo, matSteel));
  hookMesh.position.set(0, 0.002 * S, hookTipZ);
  bladeOffset.add(hookMesh);
  hookGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const [idx, rx] of [-L.bladeW * 0.28, 0, L.bladeW * 0.28].entries()) {
    const riv = makeMesh(`tape_hook_rivet_${idx + 1}`, rivetGeo, matBrass);
    riv.scale.set(1, 0.55, 1);
    riv.position.set(rx, 0.007 * S, hookTipZ - 0.018 * S);
    bladeOffset.add(riv);
  }
  rivetGeo.dispose();

  // 9. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.footH + 0.372 * S, -0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('tape_tip', bladeOffset, [0, 0, hookTipZ + 0.014 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact'],
    provides: 'tool'
  });
  addSocket('lanyard_loop', animGroup, [0, L.footH + 0.056 * S, -0.218 * S], [0, Math.PI, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([shellMesh, armorMesh, basePad], {
    name: 'col_tape_housing',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([bladeMesh, hookMesh], {
    name: 'col_tape_blade',
    type: 'box',
    parentNode: bladeOffset,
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