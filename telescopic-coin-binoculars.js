// Asset: telescopic_coin_binoculars | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Coin-operated scenic viewpoint telescopic binoculars with panning yoke, tilting twin barrels, and optional viewing step.

export const meta = {
  id: 'telescopic_coin_binoculars',
  name: 'Telescopic Coin Binoculars',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_viewer', 'coin_operated', 'customizable_colorway'],
  sceneTags: ['binoculars', 'telescope', 'viewpoint', 'coin_op', 'retro_tech', 'overlook', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    turret_muzzle: 'Front optical axis center between objective lenses for lens glint or sightline VFX',
    top_stack: 'Top center of binocular bridge for small resting props or perched birds',
    slot_1: 'Viewer-side step platform or base rim for small accessories or dropped coins'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'park_enamel',
      options: ['park_enamel', 'vintage_brass', 'chrome_pier']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pedestalHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.38,
      min: 1.15,
      max: 1.60,
      step: 0.05
    },
    hasStepPlatform: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    panAngleDeg: {
      type: 'number',
      group: 'state',
      default: 0,
      min: -60,
      max: 60,
      step: 5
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Park Overlook Viewer',
      values: { colorway: 'park_enamel', accentColor: '', pedestalHeight: 1.38, hasStepPlatform: true, panAngleDeg: 0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pier Scope',
      values: { colorway: 'chrome_pier', accentColor: '', pedestalHeight: 1.15, hasStepPlatform: false, panAngleDeg: -20, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Brass Observatory',
      values: { colorway: 'vintage_brass', accentColor: '', pedestalHeight: 1.60, hasStepPlatform: true, panAngleDeg: 25, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Nighttime Boardwalk Viewer',
      values: { colorway: 'chrome_pier', accentColor: '#00E5FF', pedestalHeight: 1.40, hasStepPlatform: true, panAngleDeg: 15, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Slim Heritage Column',
      values: { colorway: 'vintage_brass', accentColor: '#FF9E2C', pedestalHeight: 1.45, hasStepPlatform: false, panAngleDeg: -30, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'scenic_overlook_railing',
    'park_trail_signpost',
    'vintage_coin_change_machine',
    'boardwalk_cast_iron_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeRecessedPanel,
    makeTaperedTube, makeCogPoints, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['park_enamel', 'vintage_brass', 'chrome_pier'], 'park_enamel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pedestalHeight = clamp(options.pedestalHeight, 1.15, 1.60, 1.38);
  const hasStepPlatform = options.hasStepPlatform !== undefined ? Boolean(options.hasStepPlatform) : true;
  const panAngleDeg = clamp(options.panAngleDeg, -60, 60, 0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, pedestalHeight, hasStepPlatform, panAngleDeg, nightMode, scale: scaleVal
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
    park_enamel:   { body: '#3B7A57', metal: '#B8C4D0', brass: '#D4A24C', iron: '#383F48', rubber: '#262A30', lens: '#4FA8D8', beacon: '#FF9E2C' },
    vintage_brass: { body: '#C9963B', metal: '#5C442E', brass: '#E2B454', iron: '#2F333A', rubber: '#242220', lens: '#5CC2A8', beacon: '#FFB347' },
    chrome_pier:   { body: '#2F6FD6', metal: '#C4CED8', brass: '#D4A24C', iron: '#353C46', rubber: '#232830', lens: '#72C8F8', beacon: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.park_enamel;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const baseH = 0.085 * S;
  const rBase = 0.255 * S;
  const rColBot = 0.095 * S;
  const rColMid = 0.068 * S;
  const rColTop = 0.056 * S;
  const yawY = pedestalHeight * S - 0.16 * S;
  const rTurntable = 0.082 * S;
  const yokeHalfW = 0.138 * S;
  const trunnionLocalY = 0.155 * S;
  const barrelSepX = 0.074 * S;
  const barrelLen = 0.34 * S;
  const rBarrelRear = 0.044 * S;
  const rBarrelFront = 0.066 * S;
  const rEyepiece = 0.026 * S;
  const stepTopY = 0.165 * S;
  const stepZ = -0.35 * S;
  const panRad = (panAngleDeg * Math.PI) / 180;
  const tiltRad = -0.09;
  const bridgeTopY = 0.072 * S;
  const barrelFrontZ = 0.275 * S;

  const L = strictLayout({
    S, baseH, rBase, rColBot, rColMid, rColTop, yawY, rTurntable,
    yokeHalfW, trunnionLocalY, barrelSepX, barrelLen, rBarrelRear,
    rBarrelFront, rEyepiece, stepTopY, stepZ, panRad, tiltRad,
    bridgeTopY, barrelFrontZ, hasStepPlatform
  });

  const matBody = makeMat('mat_bino_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.26, hdrMetalness: 0.54,
    weathering: roleProfile.weatheringPreset
  });
  const matMetal = makeMat('mat_bino_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_bino_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_bino_iron', 'stone_mineral', {
    color: pal.iron, roughness: 0.64, metalness: 0.32, hdrMetalness: 0.50,
    microTexture: true, microKind: 'metal', normalScale: 0.45
  });
  const matRubber = makeMat('mat_bino_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.55
  });
  const matLensBack = makeMat('mat_bino_lens_back', 'secondary_trim', {
    color: '#111A24', roughness: 0.18, metalness: 0.35
  });
  const matLens = makeMat('mat_bino_lens', 'glass_clear', {
    color: pal.lens, roughness: 0.09, metalness: 0.22,
    transparent: true, opacity: 0.62, side: THREE.FrontSide, depthWrite: false
  });
  const matBeacon = makeMat('mat_bino_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.16,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.park_enamel;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_bino_body) matByName.mat_bino_body.color.set(p.body);
    if (matByName.mat_bino_metal) matByName.mat_bino_metal.color.set(p.metal);
    if (matByName.mat_bino_brass) matByName.mat_bino_brass.color.set(p.brass);
    if (matByName.mat_bino_iron) matByName.mat_bino_iron.color.set(p.iron);
    if (matByName.mat_bino_rubber) matByName.mat_bino_rubber.color.set(p.rubber);
    if (matByName.mat_bino_lens) matByName.mat_bino_lens.color.set(p.lens);
    if (matByName.mat_bino_beacon) {
      matByName.mat_bino_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_bino_beacon, bHex, 0.16);
      setNightEmissive(matByName.mat_bino_beacon, bHex, 1.45);
    }
  });

  const latSeg = lodSeg(22, 12);

  const baseGeo = makeLatheProfile([
    [0, 0],
    [L.rBase, 0],
    [L.rBase, 0.028 * S],
    [L.rBase * 0.94, 0.044 * S],
    [L.rBase * 0.74, 0.056 * S],
    [L.rBase * 0.62, L.baseH],
    [0, L.baseH]
  ], latSeg);
  const baseMesh = markNamedPart(makeMesh('pedestal_base', baseGeo, matIron));
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.017 * S, 0], [0.017 * S, 0.016 * S], [0.012 * S, 0.022 * S], [0, 0.022 * S]
  ], 6));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const rBolt = L.rBase * 0.84;
    const bolt = makeMesh(`base_bolt_${i + 1}`, boltGeo, matMetal);
    bolt.position.set(Math.cos(ang) * rBolt, 0.036 * S, Math.sin(ang) * rBolt);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const colMidY = L.baseH + (L.yawY - L.baseH) * 0.44;
  const colGeo = makeLatheProfile([
    [0, L.baseH - 0.01 * S],
    [L.rColBot * 1.16, L.baseH - 0.01 * S],
    [L.rColBot * 1.05, L.baseH + 0.045 * S],
    [L.rColBot, L.baseH + 0.10 * S],
    [L.rColMid * 1.06, colMidY - 0.03 * S],
    [L.rColMid * 1.24, colMidY],
    [L.rColMid * 1.24, colMidY + 0.028 * S],
    [L.rColMid * 0.96, colMidY + 0.05 * S],
    [L.rColTop, L.yawY - 0.055 * S],
    [L.rTurntable * 1.04, L.yawY - 0.028 * S],
    [L.rTurntable * 1.04, L.yawY + 0.004 * S],
    [0, L.yawY + 0.004 * S]
  ], latSeg);
  const colMesh = markNamedPart(makeMesh('pedestal_column', colGeo, matBody));
  animGroup.add(colMesh);
  colGeo.dispose();

  const collarRingGeo = makeLatheProfile([
    [0, 0], [L.rColMid * 1.32, 0], [L.rColMid * 1.36, 0.014 * S],
    [L.rColMid * 1.32, 0.028 * S], [0, 0.028 * S]
  ], latSeg);
  const collarRing = makeMesh('column_brass_ring', collarRingGeo, matBrass);
  collarRing.position.set(0, colMidY, 0);
  animGroup.add(collarRing);
  collarRingGeo.dispose();

  const vaultY = colMidY + 0.16 * S;
  const vaultGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.195 * S, 0.105 * S, 0.016 * S, 2, 2.4));
  const vaultMesh = markNamedPart(makeMesh('coin_vault_box', vaultGeo, matIron));
  vaultMesh.position.set(-L.rColMid - 0.042 * S, vaultY, -0.01 * S);
  animGroup.add(vaultMesh);
  vaultGeo.dispose();

  const vaultDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.145 * S, 0.078 * S, 0.006 * S, 1, 2.5));
  const vaultDoor = makeMesh('coin_vault_door', vaultDoorGeo, matMetal);
  vaultDoor.position.set(-L.rColMid - 0.098 * S, vaultY, -0.01 * S);
  animGroup.add(vaultDoor);
  vaultDoorGeo.dispose();

  const vaultLockGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.015 * S, 0.014 * S], [0.011 * S, 0.018 * S], [0, 0.018 * S]
  ], 10);
  const vaultLock = makeMesh('coin_vault_keyhole', vaultLockGeo, matBrass);
  vaultLock.rotation.z = Math.PI * 0.5;
  vaultLock.position.set(-L.rColMid - 0.106 * S, vaultY + 0.032 * S, -0.01 * S);
  animGroup.add(vaultLock);
  vaultLockGeo.dispose();

  const plaqueY = L.yawY - 0.24 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.175 * S, 0.115 * S, 0.022 * S, 0.009 * S, 2, 2.4));
  const plaqueMesh = markNamedPart(makeMesh('info_plaque_plate', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, plaqueY, L.rColTop + 0.016 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_viewer_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20262E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#F6E8C8';
    ctx2d.textAlign = 'center';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText('SCENIC VIEWER', w * 0.5, 92, w - 56);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillRect(48, 114, w - 96, 6);
    ctx2d.fillStyle = '#E5F2FF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('INSERT COIN · 2 MIN', w * 0.5, 168, w - 56);
    ctx2d.fillStyle = '#9EB4C8';
    ctx2d.font = '24px sans-serif';
    ctx2d.fillText('PAN 360°  ·  TILT ±30°', w * 0.5, 214, w - 56);
  }, { width: 512, height: 256, roughness: 0.34, metalness: 0.22 });

  mountSurfaceDecal('viewer_plaque_decal', plaqueMesh, matPlaqueDecal, [0.152 * S, 0.092 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const plaqueLampGeo = makeRoundedBox(0.068 * S, 0.014 * S, 0.016 * S, 0.005 * S, 1, 2.4);
  const plaqueLamp = makeMesh('plaque_night_lamp', plaqueLampGeo, matBeacon, false);
  plaqueLamp.position.set(0, plaqueY + 0.062 * S, L.rColTop + 0.024 * S);
  animGroup.add(plaqueLamp);
  plaqueLampGeo.dispose();

  if (L.hasStepPlatform) {
    const stepW = 0.36 * S;
    const stepD = 0.21 * S;
    const stepH = 0.032 * S;
    const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(stepW, stepH, stepD, 0.012 * S, 2, 2.4));
    const stepMesh = markNamedPart(makeMesh('viewer_step_platform', stepGeo, matIron));
    stepMesh.position.set(0, L.stepTopY - stepH * 0.5, L.stepZ);
    animGroup.add(stepMesh);
    stepGeo.dispose();

    const treadGeo = makeRoundedBox(stepW * 0.84, 0.008 * S, 0.016 * S, 0.003 * S, 1, 2.5);
    for (let t = -2; t <= 2; t++) {
      const tread = makeMesh(`step_tread_${t + 3}`, treadGeo, matRubber);
      tread.position.set(0, L.stepTopY + 0.003 * S, L.stepZ + t * 0.032 * S);
      animGroup.add(tread);
    }
    treadGeo.dispose();

    for (const [sIdx, sx] of [[-1, -1], [1, 1]]) {
      const tag = sx > 0 ? 'l' : 'r';
      makeStrutBetween(
        `step_leg_${tag}`,
        [sx * 0.13 * S, 0.004 * S, L.stepZ - 0.065 * S],
        [sx * 0.125 * S, L.stepTopY - 0.018 * S, L.stepZ - 0.055 * S],
        [0.020 * S, 0.017 * S],
        matIron,
        { embedA: 0.004 * S, embedB: 0.014 * S, radialSeg: 10, parent: animGroup }
      );
      makeStrutBetween(
        `step_brace_${tag}`,
        [sx * 0.08 * S, L.baseH * 0.72, -L.rBase * 0.52],
        [sx * 0.115 * S, L.stepTopY - 0.016 * S, L.stepZ + 0.055 * S],
        [0.016 * S, 0.015 * S],
        matIron,
        { embed: 0.016 * S, radialSeg: 10, parent: animGroup }
      );
      if (sIdx === 1) {
        const footPadGeo = makeLatheProfile([
          [0, 0], [0.028 * S, 0], [0.028 * S, 0.012 * S], [0.022 * S, 0.018 * S], [0, 0.018 * S]
        ], 10);
        for (const px of [-1, 1]) {
          const pad = makeMesh(`step_foot_${px > 0 ? 'l' : 'r'}`, footPadGeo, matRubber);
          pad.position.set(px * 0.13 * S, 0, L.stepZ - 0.065 * S);
          animGroup.add(pad);
        }
        footPadGeo.dispose();
      }
    }
  }

  const yawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawY, 0], {
    role: 'turret_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));
  const yawOffset = makeOffsetGroup(yawPivot, 'yaw_pan_offset', { rot: [0, L.panRad, 0] });

  const swivelHubGeo = makeLatheProfile([
    [0, -0.006 * S],
    [L.rTurntable * 0.96, -0.006 * S],
    [L.rTurntable * 0.98, 0.024 * S],
    [L.rTurntable * 0.84, 0.044 * S],
    [L.rTurntable * 0.76, 0.058 * S],
    [0, 0.058 * S]
  ], latSeg);
  const swivelHub = markNamedPart(makeMesh('swivel_turntable_hub', swivelHubGeo, matMetal));
  yawOffset.add(swivelHub);
  swivelHubGeo.dispose();

  const yokeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 2 + 0.056 * S, 0.046 * S, 0.095 * S, 0.014 * S, 2, 2.4));
  const yokeBar = markNamedPart(makeMesh('yoke_crossbar', yokeBarGeo, matBody));
  yokeBar.position.set(0, 0.056 * S, 0);
  yawOffset.add(yokeBar);
  yokeBarGeo.dispose();

  const armProfile = [
    [-0.046 * S, 0.044 * S],
    [0.046 * S, 0.044 * S],
    [0.036 * S, L.trunnionLocalY + 0.028 * S],
    [-0.036 * S, L.trunnionLocalY + 0.028 * S]
  ];
  const yokeArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armProfile, 0.034 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.032 * S, 0.010 * S],
    [0.032 * S, 0.030 * S], [0.024 * S, 0.038 * S], [0, 0.038 * S]
  ], 14));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const arm = makeMesh(`yoke_arm_${tag}`, yokeArmGeo, matBody);
    arm.position.set(sx * (L.yokeHalfW + 0.008 * S), 0, 0);
    yawOffset.add(arm);

    const knob = makeMesh(`trunnion_knob_${tag}`, knobGeo, matBrass);
    knob.rotation.z = -sx * Math.PI * 0.5;
    knob.position.set(sx * (L.yokeHalfW + 0.024 * S), L.trunnionLocalY, 0);
    yawOffset.add(knob);
  }
  yokeArmGeo.dispose();
  knobGeo.dispose();

  const pitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', yawOffset, [0, L.trunnionLocalY, 0], {
    role: 'barrel_pitch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 30] }
  }));
  const pitchOffset = makeOffsetGroup(pitchPivot, 'pitch_tilt_offset', { rot: [L.tiltRad, 0, 0] });

  const axleGeo = makeLatheProfile([
    [0, -L.yokeHalfW], [0.018 * S, -L.yokeHalfW], [0.018 * S, L.yokeHalfW], [0, L.yokeHalfW]
  ], 12);
  const trunnionAxle = makeMesh('trunnion_axle', axleGeo, matMetal);
  trunnionAxle.rotation.z = Math.PI * 0.5;
  pitchOffset.add(trunnionAxle);
  axleGeo.dispose();

  const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.228 * S, 0.122 * S, 0.215 * S, 0.028 * S, 2, 2.35));
  const housingMesh = markNamedPart(makeMesh('binocular_housing', housingGeo, matBody));
  housingMesh.position.set(0, 0.004 * S, -0.012 * S);
  pitchOffset.add(housingMesh);
  housingGeo.dispose();

  const bridgeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.112 * S, 0.026 * S, 0.165 * S, 0.010 * S, 2, 2.4));
  const bridgeCap = makeMesh('binocular_bridge_cap', bridgeCapGeo, matMetal);
  bridgeCap.position.set(0, 0.068 * S, -0.006 * S);
  pitchOffset.add(bridgeCap);
  bridgeCapGeo.dispose();

  const compassBezelGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.034 * S, 0.012 * S], [0.029 * S, 0.018 * S], [0, 0.018 * S]
  ], 16);
  const compassBezel = markNamedPart(makeMesh('top_compass_bezel', compassBezelGeo, matBrass));
  compassBezel.position.set(0, 0.078 * S, 0.028 * S);
  pitchOffset.add(compassBezel);
  compassBezelGeo.dispose();

  const matCompassDecal = makeCanvasDecal('mat_viewer_compass_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#18222C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E65245';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - w * 0.30);
    ctx2d.lineTo(cx + w * 0.09, cy);
    ctx2d.lineTo(cx - w * 0.09, cy);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#DCE8F2';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy + w * 0.30);
    ctx2d.lineTo(cx + w * 0.09, cy);
    ctx2d.lineTo(cx - w * 0.09, cy);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#F6E8C8';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('N', cx, cy - w * 0.28, w * 0.35);
  }, { size: 256, clipCircle: true, roughness: 0.22, metalness: 0.18 });

  mountSurfaceDecal('viewer_compass_decal', compassBezel, matCompassDecal, [0.050 * S, 0.050 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: pitchOffset
  });

  const focusCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(12, 0.028 * S, 0.023 * S, 0.48),
    0.028 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }
  ));
  const focusWheel = markNamedPart(makeMesh('center_focus_wheel', focusCogGeo, matBrass));
  focusWheel.position.set(0, 0.082 * S, -0.055 * S);
  pitchOffset.add(focusWheel);
  focusCogGeo.dispose();

  const barrelGeo = makeLatheProfile([
    [0, 0],
    [L.rBarrelRear, 0],
    [L.rBarrelRear * 1.12, 0.025 * S],
    [L.rBarrelFront * 0.88, 0.14 * S],
    [L.rBarrelFront * 1.04, 0.16 * S],
    [L.rBarrelFront * 1.04, 0.185 * S],
    [L.rBarrelFront * 0.96, 0.20 * S],
    [L.rBarrelFront * 1.06, 0.275 * S],
    [L.rBarrelFront * 0.92, 0.275 * S],
    [L.rBarrelFront * 0.86, 0.225 * S],
    [0, 0.225 * S]
  ], latSeg);

  const hoodRingGeo = makeLatheProfile([
    [0, 0], [L.rBarrelFront * 1.09, 0], [L.rBarrelFront * 1.09, 0.016 * S],
    [L.rBarrelFront * 1.01, 0.016 * S], [0, 0.016 * S]
  ], latSeg);

  const lensBackGeo = new THREE.CylinderGeometry(L.rBarrelFront * 0.84, L.rBarrelFront * 0.84, 0.008 * S, latSeg);
  const lensDomeGeo = new THREE.SphereGeometry(L.rBarrelFront * 0.85, latSeg, 10);
  lensDomeGeo.scale(1, 1, 0.30);

  const eyepieceGeo = makeLatheProfile([
    [0, 0],
    [L.rEyepiece * 1.28, 0],
    [L.rEyepiece * 1.28, 0.024 * S],
    [L.rEyepiece * 1.02, 0.042 * S],
    [L.rEyepiece * 1.24, 0.072 * S],
    [L.rEyepiece * 1.12, 0.088 * S],
    [L.rEyepiece * 0.78, 0.088 * S],
    [L.rEyepiece * 0.72, 0.068 * S],
    [0, 0.068 * S]
  ], latSeg);

  const ocularLensGeo = new THREE.SphereGeometry(L.rEyepiece * 0.74, 14, 8);
  ocularLensGeo.scale(1, 1, 0.28);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bx = sx * L.barrelSepX;

    const barrel = markNamedPart(makeMesh(`objective_barrel_${tag}`, barrelGeo, matMetal));
    barrel.rotation.x = Math.PI * 0.5;
    barrel.position.set(bx, 0.004 * S, 0.018 * S);
    pitchOffset.add(barrel);

    const hoodRing = makeMesh(`barrel_brass_band_${tag}`, hoodRingGeo, matBrass);
    hoodRing.rotation.x = Math.PI * 0.5;
    hoodRing.position.set(bx, 0.004 * S, 0.180 * S);
    pitchOffset.add(hoodRing);

    const lensBack = makeMesh(`objective_backing_${tag}`, lensBackGeo, matLensBack, false);
    lensBack.rotation.x = Math.PI * 0.5;
    lensBack.position.set(bx, 0.004 * S, 0.244 * S);
    pitchOffset.add(lensBack);

    const lensDome = makeMesh(`objective_lens_${tag}`, lensDomeGeo, matLens, false);
    lensDome.position.set(bx, 0.004 * S, 0.256 * S);
    pitchOffset.add(lensDome);

    const eyepiece = markNamedPart(makeMesh(`eyepiece_cup_${tag}`, eyepieceGeo, matRubber));
    eyepiece.rotation.x = -Math.PI * 0.5;
    eyepiece.position.set(bx, 0.006 * S, -0.105 * S);
    pitchOffset.add(eyepiece);

    const ocular = makeMesh(`ocular_lens_${tag}`, ocularLensGeo, matLens, false);
    ocular.position.set(bx, 0.006 * S, -0.172 * S);
    pitchOffset.add(ocular);

    const handlePts = [
      [sx * 0.102 * S, -0.018 * S, 0.035 * S],
      [sx * 0.168 * S, -0.018 * S, 0.025 * S],
      [sx * 0.176 * S, -0.018 * S, -0.045 * S],
      [sx * 0.168 * S, -0.018 * S, -0.105 * S],
      [sx * 0.102 * S, -0.018 * S, -0.112 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.012 * S, 16, 10);
    const handleMesh = markNamedPart(makeMesh(`grab_handle_${tag}`, handleGeo, matMetal));
    pitchOffset.add(handleMesh);
    handleGeo.dispose();

    const gripPts = [
      [sx * 0.173 * S, -0.018 * S, 0.008 * S],
      [sx * 0.176 * S, -0.018 * S, -0.045 * S],
      [sx * 0.171 * S, -0.018 * S, -0.092 * S]
    ];
    const gripGeo = makeTaperedTube(gripPts, 0.017 * S, 10, 10);
    const gripMesh = makeMesh(`handle_grip_${tag}`, gripGeo, matRubber);
    pitchOffset.add(gripMesh);
    gripGeo.dispose();
  }
  barrelGeo.dispose();
  hoodRingGeo.dispose();
  lensBackGeo.dispose();
  lensDomeGeo.dispose();
  eyepieceGeo.dispose();
  ocularLensGeo.dispose();

  const coinBoxW = 0.056 * S;
  const coinBoxH = 0.095 * S;
  const coinBoxD = 0.125 * S;
  const coinBoxGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    coinBoxW, coinBoxH, coinBoxD, 0.014 * S, 0.018 * S, 0.008 * S, { upAxis: '+x' }
  ));
  const coinBox = markNamedPart(makeMesh('coin_slot_module', coinBoxGeo, matBrass));
  coinBox.position.set(0.118 * S, 0.028 * S, -0.025 * S);
  pitchOffset.add(coinBox);
  coinBoxGeo.dispose();

  const slotPlateGeo = makeRoundedBox(0.010 * S, 0.044 * S, 0.012 * S, 0.002 * S, 1, 2.5);
  const slotPlate = makeMesh('coin_slot_slit', slotPlateGeo, matRubber, false);
  slotPlate.position.set(0.136 * S, 0.032 * S, -0.008 * S);
  pitchOffset.add(slotPlate);
  slotPlateGeo.dispose();

  const returnBtnGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.011 * S, 0.014 * S], [0.008 * S, 0.018 * S], [0, 0.018 * S]
  ], 10);
  const returnBtn = makeMesh('coin_return_button', returnBtnGeo, matMetal);
  returnBtn.rotation.z = -Math.PI * 0.5;
  returnBtn.position.set(0.134 * S, 0.016 * S, -0.052 * S);
  pitchOffset.add(returnBtn);
  returnBtnGeo.dispose();

  const beaconGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
  const beaconMesh = markNamedPart(makeMesh('coin_timer_beacon', beaconGeo, matBeacon, false));
  beaconMesh.position.set(0.138 * S, 0.056 * S, -0.052 * S);
  pitchOffset.add(beaconMesh);
  beaconGeo.dispose();

  addSocket('turret_muzzle', pitchOffset, [0, 0.004 * S, L.barrelFrontZ], [0, 0, 0], {
    accepts: ['vfx_muzzle']
  });
  addSocket('top_stack', pitchOffset, [0, L.bridgeTopY + 0.024 * S, 0.028 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket(
    'slot_1',
    animGroup,
    L.hasStepPlatform ? [0, L.stepTopY + 0.006 * S, L.stepZ] : [0, L.baseH, -L.rBase * 0.62],
    [0, 0, 0],
    { accepts: ['pickup', 'prop_small'] }
  );

  addAutoCollider([baseMesh, colMesh, vaultMesh], {
    name: 'col_pedestal',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(pitchOffset, {
    name: 'col_binocular_head',
    type: 'box',
    parentNode: pitchOffset,
    layer: 'mechanism'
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