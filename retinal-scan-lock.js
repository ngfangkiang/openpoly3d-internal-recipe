// Asset: retinal_scan_lock | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Wall-mounted biometric retinal scan lock with hinged armored visor shutter, rotating iris optical core, and optional keypad module.

export const meta = {
  id: 'retinal_scan_lock',
  name: 'Retinal Scan Lock',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['wall_mounted', 'interactive_trigger', 'openable_shutter', 'biometric_scanner', 'customizable_colorway'],
  sceneTags: ['scifi', 'security', 'biometric', 'retinal', 'scanner', 'lock', 'trigger', 'wall', 'vault'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Optical lens emitter focal point for retinal scan laser beam or status VFX',
    top_stack: 'Top center of hinged armored visor shutter for status beacons or small security tags',
    wall_mount: 'Rear wall mounting anchor facing outward along +Z'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vault_titanium',
      options: ['vault_titanium', 'hazard_amber', 'crimson_lockdown']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    housingWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.46,
      step: 0.02
    },
    hasKeypadModule: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      min: 0.75,
      max: 1.45,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Vault Titanium Scanner',
      values: { colorway: 'vault_titanium', accentColor: '', housingWidth: 0.36, hasKeypadModule: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sealed Unit',
      values: { colorway: 'vault_titanium', accentColor: '', housingWidth: 0.28, hasKeypadModule: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Industrial Vault Lock',
      values: { colorway: 'hazard_amber', accentColor: '', housingWidth: 0.46, hasKeypadModule: true, openAmount: 0.85, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Crimson Lockdown Active',
      values: { colorway: 'crimson_lockdown', accentColor: '#FF3B6B', housingWidth: 0.38, hasKeypadModule: true, openAmount: 0.75, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Hazard Optic Only',
      values: { colorway: 'hazard_amber', accentColor: '#00E5FF', housingWidth: 0.42, hasKeypadModule: false, openAmount: 0.6, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'keycard_access_terminal',
    'armored_vault_door',
    'wall_security_camera',
    'emergency_lockdown_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeCogPoints, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vault_titanium', 'hazard_amber', 'crimson_lockdown'], 'vault_titanium');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const housingWidth = clamp(options.housingWidth, 0.28, 0.46, 0.36);
  const hasKeypadModule = options.hasKeypadModule !== undefined ? Boolean(options.hasKeypadModule) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.45, 1.0);

  setAppliedOptions({
    colorway, accentColor, housingWidth, hasKeypadModule, openAmount, nightMode, scale: scaleVal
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
    vault_titanium:   { primary: '#B8C4D0', trim: '#2E333B', metal: '#D4A24C', darkMetal: '#3A414A', emissive: '#00E5FF', screenBg: '#091822' },
    hazard_amber:     { primary: '#D99B2E', trim: '#2B3038', metal: '#B8C4D0', darkMetal: '#3A414A', emissive: '#FF9E2C', screenBg: '#1D1408' },
    crimson_lockdown: { primary: '#49525E', trim: '#22262E', metal: '#C93B4B', darkMetal: '#303640', emissive: '#FF3B6B', screenBg: '#220912' }
  };
  const pal = PALETTES[colorway] || PALETTES.vault_titanium;
  const emissiveHex = resolveHex(accentColor, pal.emissive);

  const S = scaleVal;
  const bodyW = housingWidth * S;
  const bodyH = 0.34 * S;
  const bodyD = 0.14 * S;
  const recessD = 0.062 * S;
  const backD = 0.028 * S;
  const keypadH = hasKeypadModule ? 0.20 * S : 0.062 * S;
  const keypadD = hasKeypadModule ? 0.095 * S : 0.088 * S;
  const gapY = 0.012 * S;
  const totalH = bodyH + keypadH + gapY;
  const backW = bodyW + 0.072 * S;
  const backH = totalH + 0.056 * S;
  const bodyCenterY = (keypadH + gapY) * 0.5;
  const bodyCenterZ = backD + bodyD * 0.5 - 0.012 * S;
  const keypadCenterY = -(bodyH + gapY) * 0.5;
  const keypadCenterZ = backD + keypadD * 0.5 - 0.010 * S;
  const opticY = bodyCenterY;
  const opticZ = bodyCenterZ + bodyD * 0.5 - recessD;
  const rOptic = Math.min(bodyW, bodyH) * 0.34;
  const rBezel = rOptic * 0.94;
  const rIrisOuter = rBezel * 0.80;
  const rIrisInner = rBezel * 0.64;
  const rLaser = rBezel * 0.52;
  const rLens = rBezel * 0.72;
  const rBolt = 0.013 * S;
  const rHinge = 0.016 * S;
  const lidHingeY = bodyCenterY + bodyH * 0.5 + 0.008 * S;
  const lidHingeZ = bodyCenterZ - 0.014 * S;
  const shroudDepth = (bodyCenterZ + bodyD * 0.5 - lidHingeZ) + 0.036 * S;
  const shroudFrontH = bodyH * 0.78;
  const shroudW = bodyW * 0.86;
  const L = strictLayout({
    S, bodyW, bodyH, bodyD, recessD, backD, backW, backH,
    keypadH, keypadD, gapY, totalH,
    bodyCenterY, bodyCenterZ, keypadCenterY, keypadCenterZ,
    opticY, opticZ, rOptic, rBezel, rIrisOuter, rIrisInner, rLaser, rLens, rBolt, rHinge,
    lidHingeY, lidHingeZ, shroudDepth, shroudFrontH, shroudW
  });

  const matChassis = makeMat('mat_lock_chassis', 'primary_surface', {
    color: pal.primary,
    roughness: 0.44,
    metalness: 0.16,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_lock_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.82,
    metalness: 0.03,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_lock_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_lock_dark_metal', 'metal_hardware', {
    color: pal.darkMetal,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.85
  });
  const matGlass = makeMat('mat_lock_glass', 'glass_clear', {
    color: '#8FD3F4',
    roughness: 0.10,
    metalness: 0.14,
    transparent: true,
    opacity: 0.36,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matLaser = makeMat('mat_lock_emissive', 'emissive_core', {
    color: emissiveHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: emissiveHex,
    emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: emissiveHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: emissiveHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matReticleDecal = makeCanvasDecal('mat_reticle_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rMax = w * 0.46;
    ctx2d.fillStyle = '#07131B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = emissiveHex;
    ctx2d.lineWidth = 4;
    for (const frac of [0.84, 0.58, 0.30]) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rMax * frac, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.lineWidth = 3;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rMax * 0.36, cy + Math.sin(a) * rMax * 0.36);
      ctx2d.lineTo(cx + Math.cos(a) * rMax * 0.78, cy + Math.sin(a) * rMax * 0.78);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.08, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.18,
    metalness: 0.10,
    dayEmissive: emissiveHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: emissiveHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matVisorDecal = makeCanvasDecal('mat_visor_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = emissiveHex;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = emissiveHex;
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RETINA ID', w * 0.5, h * 0.38, w - 28);
    ctx2d.fillStyle = '#D8E6F2';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('SEC-LEVEL 04', w * 0.5, h * 0.72, w - 28);
  }, {
    width: 256,
    height: 96,
    transparent: false,
    roughness: 0.20,
    metalness: 0.08,
    dayEmissive: emissiveHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: emissiveHex,
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matKeypadScreenDecal = makeCanvasDecal('mat_keypad_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = emissiveHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = emissiveHex;
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const statusTxt = colorway === 'crimson_lockdown' ? 'LOCKDOWN' : 'SCAN READY';
    ctx2d.fillText(statusTxt, w * 0.5, h * 0.52, w - 24);
  }, {
    width: 256,
    height: 80,
    transparent: false,
    roughness: 0.18,
    metalness: 0.08,
    dayEmissive: emissiveHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: emissiveHex,
    nightEmissiveIntensity: 1.05,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vault_titanium;
    const eHex = rHex(applied.accentColor, p.emissive);
    if (matByName.mat_lock_chassis) matByName.mat_lock_chassis.color.set(p.primary);
    if (matByName.mat_lock_trim) matByName.mat_lock_trim.color.set(p.trim);
    if (matByName.mat_lock_metal) matByName.mat_lock_metal.color.set(p.metal);
    if (matByName.mat_lock_dark_metal) matByName.mat_lock_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_lock_emissive) {
      matByName.mat_lock_emissive.color.set(eHex);
      setDayEmissive(matByName.mat_lock_emissive, eHex, 0.28);
      setNightEmissive(matByName.mat_lock_emissive, eHex, 1.45);
    }
    if (matByName.mat_reticle_decal) {
      setDayEmissive(matByName.mat_reticle_decal, eHex, 0.24);
      setNightEmissive(matByName.mat_reticle_decal, eHex, 1.15);
    }
    if (matByName.mat_visor_label_decal) {
      setDayEmissive(matByName.mat_visor_label_decal, eHex, 0.18);
      setNightEmissive(matByName.mat_visor_label_decal, eHex, 0.95);
    }
    if (matByName.mat_keypad_screen_decal) {
      setDayEmissive(matByName.mat_keypad_screen_decal, eHex, 0.22);
      setNightEmissive(matByName.mat_keypad_screen_decal, eHex, 1.05);
    }
  });

  // 1. Rear Wall Mounting Plate, Anchor Flanges & Security Bolts
  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.backW, L.backH, L.backD, 0.014 * S, 2, 2.5));
  const backPlate = markNamedPart(makeMesh('wall_backplate', backPlateGeo, matTrim));
  backPlate.position.set(0, 0, L.backD * 0.5);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const rearJunctionGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.backW * 0.56, L.backH * 0.52, 0.010 * S, 0.004 * S, 1, 2.8));
  const rearJunction = makeMesh('rear_cable_junction', rearJunctionGeo, matDarkMetal);
  rearJunction.position.set(0, 0, 0.005 * S);
  animGroup.add(rearJunction);
  rearJunctionGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.022 * S, 0.008 * S, 1, 3.0));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.018 * S, 6);
  boltGeo.rotateX(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const fx = sx * (L.backW * 0.5 - 0.032 * S);
      const fy = sy * (L.backH * 0.5 - 0.032 * S);
      const flange = makeMesh(`mount_flange_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, flangeGeo, matDarkMetal);
      flange.position.set(fx, fy, L.backD + 0.004 * S);
      animGroup.add(flange);

      const bolt = makeMesh(`mount_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matMetal);
      bolt.position.set(fx, fy, L.backD + 0.016 * S);
      animGroup.add(bolt);
    }
  }
  flangeGeo.dispose();
  boltGeo.dispose();

  // 2. Primary Armored Scanner Housing (True Recessed Optical Bay)
  const chassisGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, 0.044 * S, L.recessD, 0.014 * S, { upAxis: '+z' })
  );
  const scannerChassis = markNamedPart(makeMesh('scanner_chassis', chassisGeo, matChassis));
  scannerChassis.position.set(0, L.bodyCenterY, L.bodyCenterZ);
  animGroup.add(scannerChassis);
  chassisGeo.dispose();

  // Chamfered Circular Bezel Ring Seated Inside Optical Bay
  const ringSeg = lodSeg(24, 14);
  const outerPts = [];
  const holePts = [];
  for (let i = 0; i < ringSeg; i++) {
    const a = (i / ringSeg) * Math.PI * 2;
    outerPts.push([Math.cos(a) * L.rBezel, Math.sin(a) * L.rBezel]);
    holePts.push([Math.cos(a) * (L.rBezel * 0.74), Math.sin(a) * (L.rBezel * 0.74)]);
  }
  const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, 0.036 * S, 0.007 * S, {
    axis: 'z',
    bevelSegments: 2,
    holes: [holePts]
  }));
  const opticBezel = markNamedPart(makeMesh('optic_bezel_ring', bezelGeo, matMetal));
  opticBezel.position.set(0, L.opticY, L.opticZ + 0.018 * S);
  animGroup.add(opticBezel);
  bezelGeo.dispose();

  // Opaque Sensor Backing Disc + Circular Retinal Target Reticle Decal
  const sensorBackGeo = makeLatheProfile([
    [0, 0],
    [L.rBezel * 0.75, 0],
    [L.rBezel * 0.75, 0.016 * S],
    [0, 0.016 * S]
  ], lodSeg(20, 12));
  sensorBackGeo.rotateX(Math.PI * 0.5);
  const sensorBacking = markNamedPart(makeMesh('optic_sensor_backing', sensorBackGeo, matDarkMetal));
  sensorBacking.position.set(0, L.opticY, L.opticZ - 0.002 * S);
  animGroup.add(sensorBacking);
  sensorBackGeo.dispose();

  mountSurfaceDecal('retinal_reticle_decal', sensorBacking, matReticleDecal, [L.rBezel * 1.28, L.rBezel * 1.28], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Rotating Energy Core Pivot (Iris Focus Cog, Aperture Blades & Retinal Laser Ring)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.opticY, L.opticZ + 0.022 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] },
    idleMotion: { spinRpm: 14, spinAxis: 'z' }
  }));

  const cogOuter = makeCogPoints(16, L.rIrisOuter, L.rIrisInner, 0.44);
  const cogHole = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    cogHole.push([Math.cos(a) * (L.rIrisInner * 0.82), Math.sin(a) * (L.rIrisInner * 0.82)]);
  }
  const irisCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogOuter, 0.014 * S, 0.003 * S, {
    axis: 'z',
    bevelSegments: 1,
    holes: [cogHole]
  }));
  const irisCog = markNamedPart(makeMesh('iris_cog_ring', irisCogGeo, matDarkMetal));
  irisCog.position.set(0, 0, 0);
  corePivot.add(irisCog);
  irisCogGeo.dispose();

  const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, -0.008 * S], [L.rIrisInner * 0.42, -0.016 * S], [L.rIrisInner * 0.48, 0.006 * S], [0.004 * S, 0.014 * S]],
    0.008 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }
  ));
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const blade = makeMesh(`iris_blade_${i + 1}`, bladeGeo, matMetal);
    blade.position.set(Math.cos(a) * (L.rIrisInner * 0.62), Math.sin(a) * (L.rIrisInner * 0.62), 0.006 * S);
    blade.rotation.z = a + Math.PI * 0.65;
    corePivot.add(blade);
  }
  bladeGeo.dispose();

  const laserRingGeo = new THREE.TorusGeometry(L.rLaser, 0.007 * S, 8, lodSeg(24, 14));
  const laserRing = markNamedPart(makeMesh('retinal_laser_ring', laserRingGeo, matLaser, false));
  laserRing.position.set(0, 0, 0.009 * S);
  corePivot.add(laserRing);
  laserRingGeo.dispose();

  // Convex Optical Glass Lens Dome (Closed Watertight FrontSide)
  const lensGeo = makeLatheProfile([
    [0, 0],
    [L.rLens, 0],
    [L.rLens * 0.94, 0.010 * S],
    [L.rLens * 0.66, 0.020 * S],
    [L.rLens * 0.30, 0.025 * S],
    [0, 0.026 * S]
  ], lodSeg(22, 12));
  lensGeo.rotateX(Math.PI * 0.5);
  const lensGlass = markNamedPart(makeMesh('scanner_lens_glass', lensGeo, matGlass, false));
  lensGlass.position.set(0, L.opticY, L.opticZ + 0.024 * S);
  animGroup.add(lensGlass);
  lensGeo.dispose();

  // 4. Hinged Armored Protective Shutter (Upper-Rear Hinge Z <= bodyCenterZ, Zeroed Rest Pose)
  const knuckleGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.044 * S, 10);
  knuckleGeo.rotateZ(Math.PI * 0.5);
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const kn = makeMesh(`hinge_knuckle_${side}`, knuckleGeo, matMetal);
    kn.position.set(sx * (L.shroudW * 0.36), L.lidHingeY, L.lidHingeZ);
    animGroup.add(kn);
  }
  knuckleGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(L.rHinge * 0.55, L.rHinge * 0.55, L.shroudW * 0.84, 8);
  pinGeo.rotateZ(Math.PI * 0.5);
  const hingePin = makeMesh('hinge_pin', pinGeo, matDarkMetal);
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  pinGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.24, 0, 0] });

  const shutterTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shroudW, 0.028 * S, L.shroudDepth, 0.008 * S, 2, 2.6));
  const shutterTop = markNamedPart(makeMesh('shutter_hood_top', shutterTopGeo, matChassis));
  shutterTop.position.set(0, 0.004 * S, L.shroudDepth * 0.5);
  lidOffset.add(shutterTop);
  shutterTopGeo.dispose();

  const shutterFrontGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.shroudW, L.shroudFrontH, 0.026 * S, 0.009 * S, 2, 2.5, { taper: 0.94, taperAnchor: 'top' })
  );
  const shutterFront = markNamedPart(makeMesh('shutter_hood_front', shutterFrontGeo, matChassis));
  shutterFront.position.set(0, -L.shroudFrontH * 0.5 + 0.006 * S, L.shroudDepth - 0.010 * S);
  lidOffset.add(shutterFront);
  shutterFrontGeo.dispose();

  const shutterLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shroudW * 0.54, 0.022 * S, 0.032 * S, 0.006 * S, 1, 3.0));
  const shutterLip = makeMesh('shutter_grab_lip', shutterLipGeo, matMetal);
  shutterLip.position.set(0, -L.shroudFrontH + 0.012 * S, L.shroudDepth + 0.008 * S);
  lidOffset.add(shutterLip);
  shutterLipGeo.dispose();

  mountSurfaceDecal('visor_status_decal', shutterFront, matVisorDecal, [L.shroudW * 0.72, L.shroudFrontH * 0.34], {
    face: '+z',
    offsetUV: [0, L.shroudFrontH * 0.14],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 5. Asymmetric Side Hardware (Left Conduit + Collars | Right Override Key Barrel + Status LED Bar)
  const conduitX = L.bodyW * 0.5 + 0.014 * S;
  const sidePipeGeo = makeTaperedTube([
    [conduitX - 0.022 * S, L.bodyCenterY + L.bodyH * 0.24, L.bodyCenterZ - 0.010 * S],
    [conduitX + 0.012 * S, L.bodyCenterY + L.bodyH * 0.20, L.bodyCenterZ - 0.010 * S],
    [conduitX + 0.014 * S, L.bodyCenterY - L.bodyH * 0.24, L.bodyCenterZ - 0.012 * S],
    [conduitX - 0.022 * S, L.bodyCenterY - L.bodyH * 0.28, L.backD + 0.010 * S]
  ], 0.014 * S, lodSeg(14, 8), lodSeg(8, 6));
  const sidePipe = markNamedPart(makeMesh('side_conduit_pipe', sidePipeGeo, matDarkMetal));
  animGroup.add(sidePipe);
  sidePipeGeo.dispose();

  const collarGeo = new THREE.CylinderGeometry(0.020 * S, 0.020 * S, 0.018 * S, 10);
  for (const [ci, cy] of [[1, L.bodyCenterY + L.bodyH * 0.08], [2, L.bodyCenterY - L.bodyH * 0.14]]) {
    const collar = makeMesh(`conduit_collar_${ci}`, collarGeo, matMetal);
    collar.position.set(conduitX + 0.013 * S, cy, L.bodyCenterZ - 0.011 * S);
    animGroup.add(collar);
  }
  collarGeo.dispose();

  const rightSideX = -(L.bodyW * 0.5 + 0.014 * S);
  const overrideBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.095 * S, 0.072 * S, 0.008 * S, 1, 2.8));
  const overrideHousing = markNamedPart(makeMesh('override_key_housing', overrideBoxGeo, matDarkMetal));
  overrideHousing.position.set(rightSideX, L.bodyCenterY - 0.045 * S, L.bodyCenterZ - 0.008 * S);
  animGroup.add(overrideHousing);
  overrideBoxGeo.dispose();

  const keyBarrelGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.020 * S, 10);
  keyBarrelGeo.rotateZ(Math.PI * 0.5);
  const keyBarrel = makeMesh('override_key_barrel', keyBarrelGeo, matMetal);
  keyBarrel.position.set(rightSideX - 0.018 * S, L.bodyCenterY - 0.045 * S, L.bodyCenterZ - 0.008 * S);
  animGroup.add(keyBarrel);
  keyBarrelGeo.dispose();

  const ledBarGeo = makeRoundedBox(0.014 * S, 0.092 * S, 0.016 * S, 0.004 * S, 1, 2.6);
  const statusLedBar = markNamedPart(makeMesh('status_led_bar', ledBarGeo, matLaser, false));
  statusLedBar.position.set(rightSideX - 0.004 * S, L.bodyCenterY + 0.068 * S, L.bodyCenterZ + 0.020 * S);
  animGroup.add(statusLedBar);
  ledBarGeo.dispose();

  // 6. Structural Knob: Lower Keypad + Card Reader Module vs. Compact Armored Chin Bumper
  if (hasKeypadModule) {
    const keypadW = L.bodyW * 0.90;
    const keypadGeo = bakeConvexEdgeHighlight(makeRoundedBox(keypadW, L.keypadH, L.keypadD, 0.012 * S, 2, 2.5));
    const keypadChassis = markNamedPart(makeMesh('keypad_chassis', keypadGeo, matChassis));
    keypadChassis.position.set(0, L.keypadCenterY, L.keypadCenterZ);
    animGroup.add(keypadChassis);
    keypadGeo.dispose();

    const screenFrameGeo = makeRoundedBox(keypadW * 0.78, 0.046 * S, 0.016 * S, 0.004 * S, 1, 2.8);
    const screenFrame = makeMesh('keypad_screen_frame', screenFrameGeo, matTrim);
    screenFrame.position.set(0, L.keypadCenterY + L.keypadH * 0.28, L.keypadCenterZ + L.keypadD * 0.5 + 0.002 * S);
    animGroup.add(screenFrame);
    screenFrameGeo.dispose();

    mountSurfaceDecal('keypad_screen_decal', screenFrame, matKeypadScreenDecal, [keypadW * 0.70, 0.036 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.020 * S, 0.016 * S, 0.004 * S, 1, 2.8));
    let btnIdx = 0;
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 3; col++) {
        btnIdx += 1;
        const bx = (col - 1) * 0.044 * S - 0.034 * S;
        const by = L.keypadCenterY - 0.006 * S - row * 0.030 * S;
        const btn = makeMesh(`keypad_btn_${btnIdx}`, btnGeo, matDarkMetal);
        btn.position.set(bx, by, L.keypadCenterZ + L.keypadD * 0.5 + 0.005 * S);
        animGroup.add(btn);
      }
    }
    btnGeo.dispose();

    const readerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.092 * S, 0.024 * S, 0.006 * S, 1, 2.8));
    const cardReader = markNamedPart(makeMesh('card_reader_slot', readerGeo, matTrim));
    cardReader.position.set(keypadW * 0.28, L.keypadCenterY - 0.032 * S, L.keypadCenterZ + L.keypadD * 0.5 + 0.004 * S);
    animGroup.add(cardReader);
    readerGeo.dispose();

    const lowerPipeGeo = makeTaperedTube([
      [0, L.keypadCenterY - L.keypadH * 0.42, L.keypadCenterZ],
      [0, L.keypadCenterY - L.keypadH * 0.54, L.keypadCenterZ - 0.006 * S],
      [0, L.keypadCenterY - L.keypadH * 0.52, L.backD * 0.65]
    ], 0.016 * S, lodSeg(10, 6), lodSeg(8, 6));
    const lowerPipe = makeMesh('lower_power_conduit', lowerPipeGeo, matDarkMetal);
    animGroup.add(lowerPipe);
    lowerPipeGeo.dispose();
  } else {
    const chinGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(L.bodyW * 0.84, L.keypadH, L.keypadD, 0.012 * S, 2, 2.5, { taper: 1.08, taperAnchor: 'bottom' })
    );
    const chinBumper = markNamedPart(makeMesh('lower_chin_bumper', chinGeo, matTrim));
    chinBumper.position.set(0, L.keypadCenterY, L.keypadCenterZ);
    animGroup.add(chinBumper);
    chinGeo.dispose();

    const chinLedGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const led = makeMesh(`chin_status_led_${side}`, chinLedGeo, matLaser, false);
      led.position.set(sx * (L.bodyW * 0.24), L.keypadCenterY, L.keypadCenterZ + L.keypadD * 0.5 + 0.002 * S);
      animGroup.add(led);
    }
    chinLedGeo.dispose();
  }

  // 7. Standard Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.opticY, L.opticZ + 0.050 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_muzzle']
  });
  addSocket('top_stack', lidOffset, [0, 0.018 * S, L.shroudDepth * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, 0, 0], [0, 0, 0], {
    provides: 'prop_small'
  });

  addAutoCollider(animGroup, {
    name: 'col_scanner_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(lidOffset, {
    name: 'col_shutter_hood',
    type: 'box',
    parentNode: lidOffset,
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