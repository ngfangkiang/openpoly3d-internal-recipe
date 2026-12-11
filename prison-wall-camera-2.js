// Asset: prison_wall_camera | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Wall-mounted armored prison CCTV surveillance camera with pan-tilt rotary gimbal & IR night-vision ring.

export const meta = {
  id: 'prison_wall_camera',
  name: 'Prison Wall Security Camera',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'surveillance_trigger', 'pan_tilt_gimbal', 'night_vision_ir', 'customizable_colorway'],
  sceneTags: ['prison', 'security', 'camera', 'cctv', 'stealth', 'trigger', 'industrial', 'wall_mount'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    turret_muzzle: 'Front optical lens center for spotlight cone, vision frustum, or laser scanner VFX',
    port_a: 'Bottom conduit port on wall junction box for connecting power or alarm pipes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cellblock_steel',
      options: ['cellblock_steel', 'warden_amber', 'blackout_tactical']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armLength: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.24,
      max: 0.56,
      step: 0.04
    },
    hasArmorCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    panAngle: {
      type: 'number',
      group: 'state',
      default: 0,
      min: -60,
      max: 60,
      step: 10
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
      max: 1.45,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cellblock Armored CCTV',
      values: { colorway: 'cellblock_steel', accentColor: '', armLength: 0.36, hasArmorCage: true, panAngle: 0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Corridor Cam',
      values: { colorway: 'blackout_tactical', accentColor: '', armLength: 0.24, hasArmorCage: false, panAngle: 0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Yard Tower Cam',
      values: { colorway: 'warden_amber', accentColor: '', armLength: 0.56, hasArmorCage: true, panAngle: 30, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Lockdown IR Night Alert',
      values: { colorway: 'blackout_tactical', accentColor: '#FF2A4B', armLength: 0.40, hasArmorCage: true, panAngle: -30, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Extended Uncaged Patrol Cam',
      values: { colorway: 'warden_amber', accentColor: '#FF9E2C', armLength: 0.48, hasArmorCage: false, panAngle: 20, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'prison_alarm_siren',
    'prison_keycard_terminal',
    'prison_cell_intercom',
    'prison_wall_spotlight'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cellblock_steel', 'warden_amber', 'blackout_tactical'], 'cellblock_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armLength = clamp(options.armLength, 0.24, 0.56, 0.36);
  const hasArmorCage = options.hasArmorCage !== undefined ? Boolean(options.hasArmorCage) : true;
  const panAngle = clamp(options.panAngle, -60, 60, 0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.45, 1.0);

  setAppliedOptions({
    colorway, accentColor, armLength, hasArmorCage, panAngle, nightMode, scale: scaleVal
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
    cellblock_steel:   { body: '#8D98A4', trim: '#2E343D', metal: '#5C6673', stripe: '#D99B26', led: '#FF334B' },
    warden_amber:      { body: '#C68B38', trim: '#2B3038', metal: '#4B535E', stripe: '#E8B838', led: '#FF3B30' },
    blackout_tactical: { body: '#3C434E', trim: '#1F242B', metal: '#6A7482', stripe: '#D6453D', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.cellblock_steel;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const plateW = 0.24 * S;
  const plateH = 0.28 * S;
  const plateD = 0.026 * S;
  const armLen = armLength * S;
  const armY = 0.04 * S;
  const armThick = 0.044 * S;
  const armTipZ = plateD + armLen;
  const jBoxW = 0.095 * S;
  const jBoxH = 0.145 * S;
  const jBoxD = 0.068 * S;
  const jBoxX = -plateW * 0.5 - jBoxW * 0.42;
  const rDrum = 0.044 * S;
  const drumH = 0.062 * S;
  const turretY = armY - armThick * 0.5 - 0.008 * S;
  const yokeDrop = 0.088 * S;
  const yokeHalfW = 0.072 * S;
  const camW = 0.148 * S;
  const camH = 0.128 * S;
  const camD = 0.275 * S;
  const rLens = 0.042 * S;
  const lensLen = 0.048 * S;
  const rBolt = 0.013 * S;
  const rCable = 0.011 * S;
  const rCageBar = 0.0075 * S;
  const panRad = (panAngle * Math.PI) / 180;
  const tiltRad = 0.22;

  const L = strictLayout({
    S, plateW, plateH, plateD, armLen, armY, armThick, armTipZ,
    jBoxW, jBoxH, jBoxD, jBoxX,
    rDrum, drumH, turretY, yokeDrop, yokeHalfW,
    camW, camH, camD, rLens, lensLen, rBolt, rCable, rCageBar,
    panRad, tiltRad, hasArmorCage
  });

  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);
  const matBody = makeMat('mat_cam_body', 'primary_surface', {
    color: pal.body, roughness: 0.54, metalness: 0.16,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_cam_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.04,
    microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_cam_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
    weathering: 'subtle'
  });
  const matStripe = makeMat('mat_cam_stripe', 'secondary_trim', {
    color: pal.stripe, roughness: 0.44, metalness: 0.12
  });
  const matOpticCore = makeMat('mat_cam_optic_core', 'metal_hardware', {
    color: '#19202B', roughness: 0.18, metalness: 0.46, hdrMetalness: 0.78
  });
  const matLensGlass = makeMat('mat_cam_lens_glass', 'glass_clear', {
    color: '#72B8DF', roughness: 0.10, metalness: 0.22,
    transparent: true, opacity: 0.72, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_cam_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.35,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cellblock_steel;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_cam_body) matByName.mat_cam_body.color.set(p.body);
    if (matByName.mat_cam_trim) matByName.mat_cam_trim.color.set(p.trim);
    if (matByName.mat_cam_metal) matByName.mat_cam_metal.color.set(p.metal);
    if (matByName.mat_cam_stripe) matByName.mat_cam_stripe.color.set(p.stripe);
    if (matByName.mat_cam_led) {
      matByName.mat_cam_led.color.set(lHex);
      setDayEmissive(matByName.mat_cam_led, lHex, 0.35);
      setNightEmissive(matByName.mat_cam_led, lHex, 1.45);
    }
  });

  // ---- 1. Wall Mounting Backplate, Junction Box & Cantilever Arm ----
  const wallMountGroup = makeGroup('wall_mount_assembly');
  animGroup.add(wallMountGroup);

  const backplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.012 * S, 2, smooth));
  const backplate = markNamedPart(makeMesh('wall_backplate', backplateGeo, matMetal));
  backplate.position.set(0, 0, L.plateD * 0.5);
  wallMountGroup.add(backplate);
  backplateGeo.dispose();

  const gasketGeo = makeRoundedBox(L.plateW + 0.014 * S, L.plateH + 0.014 * S, 0.008 * S, 0.004 * S, 1, 2.8);
  const gasket = makeMesh('wall_rubber_gasket', gasketGeo, matTrim);
  gasket.position.set(0, 0, 0.004 * S);
  wallMountGroup.add(gasket);
  gasketGeo.dispose();

  const washerGeo = new THREE.CylinderGeometry(L.rBolt * 1.45, L.rBolt * 1.45, 0.006 * S, 8);
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.016 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bx = sx * (L.plateW * 0.5 - 0.032 * S);
      const by = sy * (L.plateH * 0.5 - 0.032 * S);
      const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const washer = makeMesh(`wall_washer_${tag}`, washerGeo, matTrim);
      washer.rotation.x = Math.PI * 0.5;
      washer.position.set(bx, by, L.plateD + 0.002 * S);
      wallMountGroup.add(washer);

      const bolt = makeMesh(`wall_bolt_${tag}`, boltGeo, matMetal);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(bx, by, L.plateD + 0.009 * S);
      wallMountGroup.add(bolt);
    }
  }
  washerGeo.dispose();
  boltGeo.dispose();

  // Asymmetric side electrical junction box + bottom conduit port
  const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.jBoxW, L.jBoxH, L.jBoxD, 0.010 * S, 2, smooth));
  const jBox = markNamedPart(makeMesh('wall_junction_box', jBoxGeo, matBody));
  jBox.position.set(L.jBoxX, -0.02 * S, L.jBoxD * 0.5 + 0.004 * S);
  wallMountGroup.add(jBox);
  jBoxGeo.dispose();

  const conduitGeo = makeLatheProfile([
    [0, -0.055 * S], [0.020 * S, -0.055 * S], [0.020 * S, -0.044 * S],
    [0.014 * S, -0.042 * S], [0.014 * S, 0.012 * S], [0, 0.012 * S]
  ], lodSeg(12, 8));
  const conduitStub = markNamedPart(makeMesh('wall_conduit_stub', conduitGeo, matMetal));
  conduitStub.position.set(L.jBoxX, -0.02 * S - L.jBoxH * 0.5, L.jBoxD * 0.5 + 0.004 * S);
  wallMountGroup.add(conduitStub);
  conduitGeo.dispose();

  const matWarnDecal = makeCanvasDecal('mat_cam_warn_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5A924';
    ctx2d.fillRect(6, 6, w - 12, 26);
    ctx2d.fillStyle = '#181C22';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CCTV 24H', w * 0.5, 19, w - 20);
    ctx2d.fillStyle = '#E6ECF2';
    ctx2d.font = 'bold 14px monospace';
    ctx2d.fillText('CELLBLOCK-04', w * 0.5, 56, w - 20);
    ctx2d.strokeStyle = '#E5A924';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
  }, { width: 128, height: 80, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('junction_warn_placard', jBox, matWarnDecal, [L.jBoxW * 0.78, L.jBoxH * 0.42], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: wallMountGroup
  });

  // Sculpted cantilevered mounting arm + angled support gusset
  const flangeGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.056 * S, 0.018 * S],
    [0.038 * S, 0.032 * S], [0.034 * S, 0.048 * S], [0, 0.048 * S]
  ], lodSeg(14, 10));
  const armFlange = makeMesh('arm_wall_flange', flangeGeo, matMetal);
  armFlange.rotation.x = Math.PI * 0.5;
  armFlange.position.set(0, L.armY, L.plateD - 0.004 * S);
  wallMountGroup.add(armFlange);
  flangeGeo.dispose();

  const armBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.armThick, L.armLen + 0.018 * S, 0.010 * S, 2, smooth));
  const armBeam = markNamedPart(makeMesh('wall_cantilever_arm', armBeamGeo, matBody));
  armBeam.position.set(0, L.armY, L.plateD + L.armLen * 0.5);
  wallMountGroup.add(armBeam);
  armBeamGeo.dispose();

  makeStrutBetween(
    'arm_support_gusset',
    [0, -L.plateH * 0.34, L.plateD],
    [0, L.armY - L.armThick * 0.35, L.plateD + L.armLen * 0.62],
    [0.016 * S, 0.013 * S],
    matMetal,
    { embed: 0.016 * S, radialSeg: 8, parent: wallMountGroup }
  );

  const armEndCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, L.armThick + 0.014 * S, 0.068 * S, 0.012 * S, 2, smooth));
  const armEndCap = makeMesh('arm_turret_cap', armEndCapGeo, matMetal);
  armEndCap.position.set(0, L.armY, L.armTipZ);
  wallMountGroup.add(armEndCap);
  armEndCapGeo.dispose();

  // Armored flex conduit from junction box into cantilever arm
  const flexCableGeo = makeTaperedTube([
    [L.jBoxX + L.jBoxW * 0.35, 0.02 * S, L.jBoxD * 0.55],
    [L.jBoxX + L.jBoxW * 0.72, L.armY + 0.01 * S, L.plateD + L.armLen * 0.22],
    [-0.016 * S, L.armY, L.plateD + L.armLen * 0.42]
  ], L.rCable, lodSeg(12, 8), 8, { profile: 'round' });
  const flexCable = makeMesh('wall_flex_conduit', flexCableGeo, matTrim);
  wallMountGroup.add(flexCable);
  flexCableGeo.dispose();

  // ---- 2. Pan Gimbal (turret_yaw_pivot) ----
  const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.turretY, L.armTipZ], {
    role: 'turret_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-75, 75] }
  }));
  const turretYawOffset = makeOffsetGroup(turretYawPivot, 'turret_yaw_offset', { rot: [0, L.panRad, 0] });

  const drumGeo = makeLatheProfile([
    [0, 0.014 * S], [L.rDrum * 0.88, 0.014 * S], [L.rDrum, 0.004 * S],
    [L.rDrum, -L.drumH * 0.45], [L.rDrum * 1.08, -L.drumH * 0.52],
    [L.rDrum * 1.08, -L.drumH * 0.76], [L.rDrum * 0.94, -L.drumH], [0, -L.drumH]
  ], lodSeg(18, 12));
  const motorDrum = markNamedPart(makeMesh('gimbal_pan_drum', drumGeo, matMetal));
  turretYawOffset.add(motorDrum);
  drumGeo.dispose();

  const yokeBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 2 + 0.024 * S, 0.024 * S, 0.056 * S, 0.007 * S, 1, smooth));
  const yokeBridge = makeMesh('gimbal_yoke_bridge', yokeBridgeGeo, matTrim);
  yokeBridge.position.set(0, -L.drumH - 0.006 * S, 0);
  turretYawOffset.add(yokeBridge);
  yokeBridgeGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.yokeDrop + 0.028 * S, 0.048 * S, 0.007 * S, 1, smooth));
  const trunnionCapGeo = makeLatheProfile([
    [0, -0.014 * S], [0.020 * S, -0.014 * S], [0.020 * S, 0.008 * S],
    [0.014 * S, 0.014 * S], [0, 0.014 * S]
  ], lodSeg(12, 8));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cheek = makeMesh(`gimbal_yoke_cheek_${tag}`, cheekGeo, matMetal);
    cheek.position.set(sx * L.yokeHalfW, -L.drumH - L.yokeDrop * 0.5, 0);
    turretYawOffset.add(cheek);

    const cap = makeMesh(`gimbal_trunnion_cap_${tag}`, trunnionCapGeo, matTrim);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * (L.yokeHalfW + 0.012 * S), -L.drumH - L.yokeDrop, 0);
    turretYawOffset.add(cap);
  }
  cheekGeo.dispose();
  trunnionCapGeo.dispose();

  // ---- 3. Tilt Gimbal & Camera Housing (barrel_pitch_pivot) ----
  const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawOffset, [0, -L.drumH - L.yokeDrop, 0], {
    role: 'barrel_pitch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-15, 60] }
  }));
  const barrelPitchOffset = makeOffsetGroup(barrelPitchPivot, 'barrel_pitch_offset', { rot: [L.tiltRad, 0, 0] });

  // Main armored camera chassis
  const camBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.camW, L.camH, L.camD, 0.018 * S, 2, smooth, 0.94));
  const camBody = markNamedPart(makeMesh('camera_housing_body', camBodyGeo, matBody));
  camBody.position.set(0, 0, 0.012 * S);
  barrelPitchOffset.add(camBody);
  camBodyGeo.dispose();

  // Top overhanging sunshield / rain hood
  const hoodPts = [
    [-L.camD * 0.48, 0],
    [L.camD * 0.56, 0],
    [L.camD * 0.68, -0.022 * S],
    [L.camD * 0.52, -0.024 * S],
    [-L.camD * 0.48, -0.014 * S]
  ];
  const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, L.camW + 0.024 * S, 0.005 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const sunshield = markNamedPart(makeMesh('camera_sunshield_hood', hoodGeo, matStripe));
  sunshield.position.set(0, L.camH * 0.5 + 0.022 * S, 0.012 * S);
  barrelPitchOffset.add(sunshield);
  hoodGeo.dispose();

  // Rear service bulkhead, cooling fins & coaxial gland (back_34 detail)
  const rearBayGeo = makeRecessedPanel(L.camW * 0.78, L.camH * 0.74, 0.022 * S, 0.014 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('camera_rear_panel', rearBayGeo, matTrim));
  rearBay.position.set(0, 0, 0.012 * S - L.camD * 0.5 - 0.004 * S);
  barrelPitchOffset.add(rearBay);
  rearBayGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.camW * 0.66, 0.008 * S, 0.016 * S, 0.0025 * S, 1, 2.8));
  for (let fi = 0; fi < 4; fi++) {
    const fin = makeMesh(`camera_rear_fin_${fi + 1}`, finGeo, matMetal);
    fin.position.set(0, (fi - 1.5) * 0.019 * S, 0.012 * S - L.camD * 0.5 - 0.012 * S);
    barrelPitchOffset.add(fin);
  }
  finGeo.dispose();

  const glandGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.015 * S, 0.016 * S],
    [0.010 * S, 0.024 * S], [0.010 * S, 0.036 * S], [0, 0.036 * S]
  ], 10);
  const rearGland = makeMesh('camera_rear_gland', glandGeo, matMetal);
  rearGland.rotation.x = -Math.PI * 0.5;
  rearGland.position.set(0, -L.camH * 0.22, 0.012 * S - L.camD * 0.5 - 0.006 * S);
  barrelPitchOffset.add(rearGland);
  glandGeo.dispose();

  // Front recessed lens bay + stepped optical barrel + coated dome glass
  const frontZ = 0.012 * S + L.camD * 0.5;
  const frontBayGeo = makeRecessedPanel(L.camW * 0.84, L.camH * 0.80, 0.024 * S, 0.014 * S, 0.014 * S, 0.004 * S, { upAxis: '+z' });
  const frontBay = markNamedPart(makeMesh('camera_front_bezel', frontBayGeo, matTrim));
  frontBay.position.set(0, 0, frontZ + 0.004 * S);
  barrelPitchOffset.add(frontBay);
  frontBayGeo.dispose();

  const lensBarrelGeo = makeLatheProfile([
    [0, -0.010 * S], [L.rLens * 1.12, -0.010 * S], [L.rLens * 1.12, L.lensLen * 0.35],
    [L.rLens * 0.98, L.lensLen * 0.42], [L.rLens * 0.98, L.lensLen * 0.88],
    [L.rLens * 0.86, L.lensLen], [0, L.lensLen]
  ], lodSeg(20, 14));
  const lensBarrel = markNamedPart(makeMesh('camera_lens_barrel', lensBarrelGeo, matOpticCore));
  lensBarrel.rotation.x = Math.PI * 0.5;
  lensBarrel.position.set(0, -0.004 * S, frontZ + 0.006 * S);
  barrelPitchOffset.add(lensBarrel);
  lensBarrelGeo.dispose();

  const apertureRingGeo = new THREE.TorusGeometry(L.rLens * 0.84, 0.005 * S, 8, lodSeg(18, 12));
  const apertureRing = makeMesh('camera_aperture_ring', apertureRingGeo, matMetal);
  apertureRing.position.set(0, -0.004 * S, frontZ + 0.006 * S + L.lensLen);
  barrelPitchOffset.add(apertureRing);
  apertureRingGeo.dispose();

  const glassGeo = makeLatheProfile([
    [0, 0], [L.rLens * 0.78, 0], [L.rLens * 0.72, 0.008 * S],
    [L.rLens * 0.42, 0.015 * S], [0, 0.017 * S]
  ], lodSeg(18, 12));
  const lensGlass = markNamedPart(makeMesh('camera_lens_glass', glassGeo, matLensGlass, false));
  lensGlass.rotation.x = Math.PI * 0.5;
  lensGlass.position.set(0, -0.004 * S, frontZ + 0.006 * S + L.lensLen - 0.004 * S);
  barrelPitchOffset.add(lensGlass);
  glassGeo.dispose();

  // 6-diode Infrared (IR) night-vision LED ring + top-right recording status beacon
  const irGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  const rIrRing = L.rLens * 1.24;
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const irLed = makeMesh(`camera_ir_led_${i + 1}`, irGeo, matLed, false);
    irLed.position.set(Math.cos(ang) * rIrRing, -0.004 * S + Math.sin(ang) * rIrRing, frontZ + 0.012 * S);
    barrelPitchOffset.add(irLed);
  }
  irGeo.dispose();

  const beaconBezelGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.014 * S, 0.010 * S], [0.010 * S, 0.013 * S], [0, 0.013 * S]
  ], 10);
  const beaconBezel = makeMesh('camera_status_bezel', beaconBezelGeo, matMetal);
  beaconBezel.position.set(-L.camW * 0.28, L.camH * 0.5 + 0.022 * S, frontZ - 0.036 * S);
  barrelPitchOffset.add(beaconBezel);
  beaconBezelGeo.dispose();

  const beaconDomeGeo = new THREE.SphereGeometry(0.010 * S, 10, 8);
  const beaconDome = markNamedPart(makeMesh('camera_status_beacon', beaconDomeGeo, matLed, false));
  beaconDome.position.set(-L.camW * 0.28, L.camH * 0.5 + 0.036 * S, frontZ - 0.036 * S);
  barrelPitchOffset.add(beaconDome);
  beaconDomeGeo.dispose();

  // Side institutional serial decals
  const matSideDecal = makeCanvasDecal('mat_cam_side_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A825';
    for (let sx = -h; sx < w; sx += 24) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, h);
      ctx2d.lineTo(sx + 12, h);
      ctx2d.lineTo(sx + 26, h - 18);
      ctx2d.lineTo(sx + 14, h - 18);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SEC-04', w * 0.5, h * 0.36, w - 20);
  }, { width: 192, height: 80, roughness: 0.40, metalness: 0.14 });

  mountSurfaceDecal('camera_stencil_l', camBody, matSideDecal, [L.camD * 0.42, L.camH * 0.40], {
    face: '+x',
    offsetUV: [0.032 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: barrelPitchOffset
  });
  mountSurfaceDecal('camera_stencil_r', camBody, matSideDecal, [L.camD * 0.42, L.camH * 0.40], {
    face: '-x',
    offsetUV: [-0.032 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: barrelPitchOffset
  });

  // ---- 4. Optional Anti-Tamper Prison Armor Cage (Structure Knob) ----
  if (L.hasArmorCage) {
    const cageHalfW = L.camW * 0.5 + 0.024 * S;
    const cageHalfH = L.camH * 0.5 + 0.024 * S;
    const cageFrontZ = frontZ + L.lensLen + 0.028 * S;
    const cageRearZ = 0.012 * S - L.camD * 0.22;

    const hoopPts = [
      [-cageHalfW, -cageHalfH, 0],
      [cageHalfW, -cageHalfH, 0],
      [cageHalfW, cageHalfH, 0],
      [-cageHalfW, cageHalfH, 0]
    ];
    const hoopGeo = makeTaperedTube(hoopPts, L.rCageBar * 1.15, 16, 8, { closed: true, profile: 'round' });
    const frontHoop = markNamedPart(makeMesh('cage_front_hoop', hoopGeo, matMetal));
    frontHoop.position.set(0, 0, cageFrontZ);
    barrelPitchOffset.add(frontHoop);

    const rearHoop = makeMesh('cage_rear_hoop', hoopGeo, matMetal);
    rearHoop.position.set(0, 0, cageRearZ);
    barrelPitchOffset.add(rearHoop);
    hoopGeo.dispose();

    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
        makeStrutBetween(
          `cage_guard_bar_${tag}`,
          [sx * cageHalfW, sy * cageHalfH, cageRearZ],
          [sx * cageHalfW, sy * cageHalfH, cageFrontZ],
          L.rCageBar,
          matMetal,
          { embed: 0.006 * S, radialSeg: 8, parent: barrelPitchOffset }
        );
      }

      // Rear mounting brackets bridging cage back into camera chassis
      makeStrutBetween(
        `cage_mount_stay_${sx > 0 ? 'l' : 'r'}`,
        [sx * (L.camW * 0.44), 0, cageRearZ],
        [sx * cageHalfW, 0, cageRearZ],
        L.rCageBar * 1.1,
        matTrim,
        { embed: 0.008 * S, radialSeg: 8, parent: barrelPitchOffset }
      );
    }

    // Top-center front crossbar shield above optical axis
    makeStrutBetween(
      'cage_front_crossbar_top',
      [-cageHalfW, cageHalfH * 0.62, cageFrontZ],
      [cageHalfW, cageHalfH * 0.62, cageFrontZ],
      L.rCageBar * 0.9,
      matMetal,
      { embed: 0.006 * S, radialSeg: 8, parent: barrelPitchOffset }
    );
    makeStrutBetween(
      'cage_front_crossbar_bot',
      [-cageHalfW, -cageHalfH * 0.68, cageFrontZ],
      [cageHalfW, -cageHalfH * 0.68, cageFrontZ],
      L.rCageBar * 0.9,
      matMetal,
      { embed: 0.006 * S, radialSeg: 8, parent: barrelPitchOffset }
    );
  }

  // ---- 5. Standard Sockets & Analytical Colliders ----
  addSocket('turret_muzzle', barrelPitchOffset, [0, -0.004 * S, frontZ + L.lensLen + 0.018 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addSocket('port_a', animGroup, [L.jBoxX, -0.02 * S - L.jBoxH * 0.5 - 0.055 * S, L.jBoxD * 0.5 + 0.004 * S], [Math.PI * 0.5, 0, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(wallMountGroup, {
    name: 'col_wall_bracket',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(barrelPitchOffset, {
    name: 'col_camera_head',
    type: 'box',
    parentNode: barrelPitchOffset,
    layer: 'mechanism'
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