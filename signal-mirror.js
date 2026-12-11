// Asset: signal_mirror | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Clamshell survival signal mirror with StarFlash sighting reticle, Morse card & rescue lanyard
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'signal_mirror',
  name: 'Survival Signal Mirror',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway', 'night_beacon'],
  sceneTags: ['camping', 'outdoor', 'survival', 'signal', 'mirror', 'rescue', 'gear', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of reflective signaling mirror bay for glint VFX or small survival tokens',
    top_stack: 'Outer top face of clamshell lid for stacking compasses or small camping gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rescue_orange',
      options: ['rescue_orange', 'ranger_olive', 'expedition_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mirrorWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.34,
      max: 0.54,
      step: 0.02
    },
    hasLanyardKit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.65,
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Rescue Orange Deployed',
      values: { colorway: 'rescue_orange', accentColor: '', mirrorWidth: 0.42, hasLanyardKit: true, openAmount: 0.65, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Olive Sealed',
      values: { colorway: 'ranger_olive', accentColor: '', mirrorWidth: 0.34, hasLanyardKit: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Expedition Brass Heliograph',
      values: { colorway: 'expedition_brass', accentColor: '', mirrorWidth: 0.54, hasLanyardKit: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Tritium Night Sight',
      values: { colorway: 'ranger_olive', accentColor: '#00E5FF', mirrorWidth: 0.44, hasLanyardKit: true, openAmount: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Field Brass Pocket Case',
      values: { colorway: 'expedition_brass', accentColor: '#FF9E2C', mirrorWidth: 0.48, hasLanyardKit: false, openAmount: 0.45, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'field_pocket_compass',
    'camp_flare_launcher',
    'waterproof_match_case',
    'expedition_first_aid_kit'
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
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rescue_orange', 'ranger_olive', 'expedition_brass'], 'rescue_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mirrorWidth = clamp(options.mirrorWidth, 0.34, 0.54, 0.42);
  const hasLanyardKit = options.hasLanyardKit !== undefined ? Boolean(options.hasLanyardKit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.65);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, mirrorWidth, hasLanyardKit, openAmount, nightMode, scale: scaleVal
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
    rescue_orange:    { shell: '#E05A2B', bumper: '#2C323B', hardware: '#D4A24C', mirror: '#DDE8F2', cord: '#F2B83B', reticle: '#00E5FF', cardBg: '#FFF6E5' },
    ranger_olive:     { shell: '#4B6342', bumper: '#262B32', hardware: '#8E99A8', mirror: '#D8E4EE', cord: '#C93B4B', reticle: '#39FF88', cardBg: '#F4EFE1' },
    expedition_brass: { shell: '#8B5A32', bumper: '#3E2B1C', hardware: '#D8A84E', mirror: '#E6EEF5', cord: '#2F6FD6', reticle: '#FF9E2C', cardBg: '#FBF2DC' }
  };
  const pal = PALETTES[colorway] || PALETTES.rescue_orange;
  const reticleHex = resolveHex(accentColor, pal.reticle);

  const S = scaleVal;
  const bodyW = mirrorWidth * S;
  const bodyD = mirrorWidth * 1.18 * S;
  const footH = 0.010 * S;
  const baseH = 0.056 * S;
  const lidH = 0.044 * S;
  const wallRim = 0.036 * S;
  const recessD = baseH * 0.56;
  const bayFloorY = footH + baseH - recessD;
  const mirrorPlateH = 0.010 * S;
  const mirrorTopY = bayFloorY + mirrorPlateH;
  const mirrorW = bodyW - wallRim * 2 - 0.014 * S;
  const mirrorD = bodyD - wallRim * 2 - 0.014 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -bodyD * 0.5;
  const rSightBezel = Math.min(mirrorW, mirrorD) * 0.145;
  const rReticle = rSightBezel * 0.72;
  const rCord = 0.0085 * S;
  const whistleW = 0.058 * S;
  const whistleL = 0.145 * S;
  const whistleH = 0.036 * S;

  const L = strictLayout({
    S, bodyW, bodyD, footH, baseH, lidH, wallRim, recessD,
    bayFloorY, mirrorPlateH, mirrorTopY, mirrorW, mirrorD,
    lidHingeY, lidHingeZ, rSightBezel, rReticle, rCord,
    whistleW, whistleL, whistleH, hasLanyardKit
  });

  const matShell = makeMat('mat_mirror_shell', 'primary_surface', {
    color: pal.shell,
    roughness: 0.46,
    metalness: 0.06,
    microKind: roleProfile.primaryMicroKind === 'wood' ? 'wood' : 'panel_lines'
  });
  const matBumper = makeMat('mat_mirror_bumper', 'secondary_trim', {
    color: pal.bumper,
    roughness: 0.84,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matHardware = makeMat('mat_mirror_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microKind: 'metal'
  });
  const matMirror = makeMat('mat_mirror_surface', 'metal_hardware', {
    color: pal.mirror,
    roughness: 0.08,
    metalness: 0.58,
    hdrMetalness: 0.95,
    clearcoat: 0.85,
    clearcoatRoughness: 0.06
  });
  const matGlass = makeMat('mat_mirror_lens', 'glass_clear', {
    color: '#AEE4FA',
    roughness: 0.08,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matCord = makeMat('mat_mirror_cord', 'cloth_accent', {
    color: pal.cord,
    roughness: 0.80,
    metalness: 0.02,
    microKind: 'woven_basket'
  });
  const matReticle = makeMat('mat_mirror_reticle', 'emissive_core', {
    color: reticleHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: reticleHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: reticleHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: reticleHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rescue_orange;
    const rCol = rHex(applied.accentColor, p.reticle);
    if (matByName.mat_mirror_shell) matByName.mat_mirror_shell.color.set(p.shell);
    if (matByName.mat_mirror_bumper) matByName.mat_mirror_bumper.color.set(p.bumper);
    if (matByName.mat_mirror_hardware) matByName.mat_mirror_hardware.color.set(p.hardware);
    if (matByName.mat_mirror_surface) matByName.mat_mirror_surface.color.set(p.mirror);
    if (matByName.mat_mirror_cord) matByName.mat_mirror_cord.color.set(p.cord);
    if (matByName.mat_mirror_reticle) {
      matByName.mat_mirror_reticle.color.set(rCol);
      setDayEmissive(matByName.mat_mirror_reticle, rCol, 0.22);
      setNightEmissive(matByName.mat_mirror_reticle, rCol, 1.45);
    }
  });

  // --- Lower Rugged Clamshell Base ---
  const baseGeo = makeRecessedPanel(L.bodyW, L.baseH, L.bodyD, L.wallRim, L.recessD, 0.012 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('mirror_base_housing', baseGeo, matShell));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, L.footH + L.baseH - 0.004 * S, 0.072 * S, 0.012 * S, 2, 2.35));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`mirror_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matBumper);
      bumper.position.set(
        sx * (L.bodyW * 0.5 - 0.026 * S),
        (L.footH + L.baseH - 0.004 * S) * 0.5,
        sz * (L.bodyD * 0.5 - 0.026 * S)
      );
      animGroup.add(bumper);
    }
  }
  bumperGeo.dispose();

  const sideGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.baseH * 0.62, L.bodyD * 0.52, 0.006 * S, 2, 2.4));
  const sideBoltGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.008 * S, 8);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const grip = makeMesh(`mirror_side_grip_${tag}`, sideGripGeo, matBumper);
    grip.position.set(sx * (L.bodyW * 0.5 + 0.002 * S), L.footH + L.baseH * 0.5, 0);
    animGroup.add(grip);

    for (const [bi, bz] of [[1, -L.bodyD * 0.16], [2, L.bodyD * 0.16]]) {
      const bolt = makeMesh(`mirror_side_bolt_${tag}_${bi}`, sideBoltGeo, matHardware);
      bolt.rotation.z = Math.PI * 0.5;
      bolt.position.set(sx * (L.bodyW * 0.5 + 0.010 * S), L.footH + L.baseH * 0.5, bz);
      animGroup.add(bolt);
    }
  }
  sideGripGeo.dispose();
  sideBoltGeo.dispose();

  // --- Polished Reflective Mirror Plate & Inner Brass Bezel ---
  const mirrorPlateGeo = makeRoundedBox(L.mirrorW, L.mirrorPlateH, L.mirrorD, 0.004 * S, 2, 2.5);
  const mirrorPlate = markNamedPart(makeMesh('mirror_reflective_plate', mirrorPlateGeo, matMirror));
  mirrorPlate.position.set(0, L.bayFloorY + L.mirrorPlateH * 0.5 + 0.001 * S, 0);
  animGroup.add(mirrorPlate);
  mirrorPlateGeo.dispose();

  const innerBezelGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.mirrorW + 0.012 * S, 0.016 * S, L.mirrorD + 0.012 * S, 0.012 * S, 0.008 * S, 0.003 * S, { upAxis: '+y' })
  );
  const innerBezel = markNamedPart(makeMesh('mirror_inner_bezel', innerBezelGeo, matHardware));
  innerBezel.position.set(0, L.bayFloorY + 0.008 * S, 0);
  animGroup.add(innerBezel);
  innerBezelGeo.dispose();

  // --- StarFlash Central Sighting Aperture & Reticle ---
  const sightBezelGeo = new THREE.TorusGeometry(L.rSightBezel, 0.0065 * S, 10, 24);
  const sightBezel = markNamedPart(makeMesh('mirror_sight_bezel', sightBezelGeo, matHardware));
  sightBezel.rotation.x = Math.PI * 0.5;
  sightBezel.position.set(0, L.mirrorTopY + 0.0045 * S, 0);
  animGroup.add(sightBezel);
  sightBezelGeo.dispose();

  const reticleRingGeo = new THREE.TorusGeometry(L.rReticle, 0.0036 * S, 8, 20);
  const reticleRing = markNamedPart(makeMesh('mirror_sight_reticle', reticleRingGeo, matReticle, false));
  reticleRing.rotation.x = Math.PI * 0.5;
  reticleRing.position.set(0, L.mirrorTopY + 0.0052 * S, 0);
  animGroup.add(reticleRing);
  reticleRingGeo.dispose();

  const crossBarXGeo = makeRoundedBox(L.rSightBezel * 1.85, 0.0028 * S, 0.0032 * S, 0.001 * S, 1, 2.4);
  const crossBarX = makeMesh('mirror_crosshair_x', crossBarXGeo, matHardware, false);
  crossBarX.position.set(0, L.mirrorTopY + 0.0042 * S, 0);
  animGroup.add(crossBarX);
  crossBarXGeo.dispose();

  const crossBarZGeo = makeRoundedBox(0.0032 * S, 0.0028 * S, L.rSightBezel * 1.85, 0.001 * S, 1, 2.4);
  const crossBarZ = makeMesh('mirror_crosshair_z', crossBarZGeo, matHardware, false);
  crossBarZ.position.set(0, L.mirrorTopY + 0.0064 * S, 0);
  animGroup.add(crossBarZ);
  crossBarZGeo.dispose();

  const aimPipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0085 * S, 0)));
  const aimPip = makeMesh('mirror_sight_pip', aimPipGeo, matReticle, false);
  aimPip.scale.set(1.0, 0.55, 1.0);
  aimPip.position.set(0, L.mirrorTopY + 0.0072 * S, 0);
  animGroup.add(aimPip);
  aimPipGeo.dispose();

  const sightLensGeo = new THREE.CylinderGeometry(L.rSightBezel * 0.92, L.rSightBezel * 0.92, 0.003 * S, 20);
  const sightLens = makeMesh('mirror_sight_lens', sightLensGeo, matGlass, false);
  sightLens.position.set(0, L.mirrorTopY + 0.0095 * S, 0);
  animGroup.add(sightLens);
  sightLensGeo.dispose();

  // --- Front Latch Catch & Rear Brass Hinge Assembly ---
  const latchCatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.036 * S, 0.022 * S, 0.006 * S, 2, 2.5));
  const latchCatch = markNamedPart(makeMesh('mirror_front_latch', latchCatchGeo, matHardware));
  latchCatch.position.set(0, L.footH + L.baseH * 0.56, L.bodyD * 0.5 + 0.006 * S);
  animGroup.add(latchCatch);
  latchCatchGeo.dispose();

  const latchBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.4));
  const latchBtn = makeMesh('mirror_latch_button', latchBtnGeo, matBumper);
  latchBtn.position.set(0, L.footH + L.baseH * 0.56, L.bodyD * 0.5 + 0.016 * S);
  animGroup.add(latchBtn);
  latchBtnGeo.dispose();

  const knuckleGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.056 * S, 12);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`mirror_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matHardware);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * L.bodyW * 0.28, L.lidHingeY, L.lidHingeZ - 0.004 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.0075 * S, 0.0075 * S, L.bodyW * 0.72, 10);
  const hingePin = makeMesh('mirror_hinge_pin', hingePinGeo, matBumper);
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ - 0.004 * S);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  // --- Rear Lanyard Lug & Brass D-Ring ---
  const lugX = -L.bodyW * 0.32;
  const lugY = L.footH + L.baseH * 0.45;
  const lugZ = -L.bodyD * 0.5 - 0.010 * S;
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.022 * S, 0.028 * S, 0.006 * S, 1, 2.4));
  const lanyardLug = makeMesh('mirror_lanyard_lug', lugGeo, matHardware);
  lanyardLug.position.set(lugX, lugY, lugZ);
  animGroup.add(lanyardLug);
  lugGeo.dispose();

  const dRingGeo = new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 8, 16);
  const dRing = markNamedPart(makeMesh('mirror_lanyard_ring', dRingGeo, matHardware));
  dRing.rotation.x = Math.PI * 0.5;
  dRing.position.set(lugX, lugY, lugZ - 0.018 * S);
  animGroup.add(dRing);
  dRingGeo.dispose();

  // --- Optional Paracord Lanyard & Emergency Whistle Kit ---
  if (L.hasLanyardKit) {
    const whistleX = -(L.bodyW * 0.5 + L.whistleW * 0.5 + 0.068 * S);
    const whistleZ = -L.bodyD * 0.14;
    const cordY = L.rCord + 0.002 * S;

    const cordPts = [
      [lugX + 0.006 * S, lugY, lugZ - 0.030 * S],
      [lugX - 0.055 * S, cordY + 0.008 * S, lugZ - 0.088 * S],
      [whistleX - 0.045 * S, cordY, lugZ - 0.072 * S],
      [whistleX - 0.062 * S, cordY, whistleZ - 0.045 * S],
      [whistleX, L.whistleH * 0.5, whistleZ - L.whistleL * 0.48],
      [whistleX + 0.026 * S, cordY, whistleZ - 0.095 * S],
      [lugX - 0.014 * S, lugY - 0.004 * S, lugZ - 0.032 * S]
    ];
    const cordGeo = makeTaperedTube(cordPts, L.rCord, 28, 8, { profile: 'round' });
    const cordMesh = markNamedPart(makeMesh('mirror_lanyard_cord', cordGeo, matCord));
    animGroup.add(cordMesh);
    cordGeo.dispose();

    const toggleProfile = [
      [0, -0.018 * S],
      [0.014 * S, -0.018 * S],
      [0.017 * S, -0.010 * S],
      [0.017 * S, 0.010 * S],
      [0.014 * S, 0.018 * S],
      [0, 0.018 * S]
    ];
    const toggleGeo = makeLatheProfile(toggleProfile, 12);
    const cordToggle = makeMesh('mirror_cord_toggle', toggleGeo, matBumper);
    cordToggle.rotation.z = Math.PI * 0.5;
    cordToggle.rotation.y = 0.55;
    cordToggle.position.set(lugX - 0.062 * S, 0.018 * S, lugZ - 0.082 * S);
    animGroup.add(cordToggle);
    toggleGeo.dispose();

    const whistlePts = [
      [-L.whistleL * 0.46, -L.whistleH * 0.45],
      [L.whistleL * 0.22, -L.whistleH * 0.48],
      [L.whistleL * 0.50, -L.whistleH * 0.24],
      [L.whistleL * 0.50, L.whistleH * 0.24],
      [L.whistleL * 0.14, L.whistleH * 0.48],
      [-L.whistleL * 0.46, L.whistleH * 0.45]
    ];
    const whistleGeo = bakeConvexEdgeHighlight(
      makeBeveledExtrude(whistlePts, L.whistleW, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 })
    );
    const whistleMesh = markNamedPart(makeMesh('mirror_rescue_whistle', whistleGeo, matShell));
    whistleMesh.position.set(whistleX, L.whistleH * 0.5, whistleZ);
    whistleMesh.rotation.y = 0.18;
    animGroup.add(whistleMesh);
    whistleGeo.dispose();

    const whistleRingGeo = new THREE.TorusGeometry(0.013 * S, 0.0032 * S, 8, 14);
    const whistleRing = makeMesh('mirror_whistle_ring', whistleRingGeo, matHardware);
    whistleRing.rotation.x = Math.PI * 0.5;
    whistleRing.position.set(whistleX - 0.012 * S, L.whistleH * 0.5, whistleZ - L.whistleL * 0.48);
    animGroup.add(whistleRing);
    whistleRingGeo.dispose();
  }

  // --- Hinged Clamshell Protective Lid ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const openRad = openAmount * (112 * Math.PI / 180);
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openRad, 0, 0] });

  const lidGeo = makeRecessedPanel(L.bodyW * 0.99, L.lidH, L.bodyD * 0.99, L.wallRim * 0.92, L.lidH * 0.52, 0.012 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('mirror_lid_shell', lidGeo, matShell));
  lidMesh.position.set(0, L.lidH * 0.5, L.bodyD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Inner Survival Instruction & Morse Code Card
  const cardPlateW = L.mirrorW * 0.96;
  const cardPlateD = L.mirrorD * 0.96;
  const cardPlateGeo = makeRoundedBox(cardPlateW, 0.008 * S, cardPlateD, 0.003 * S, 1, 2.4);
  const cardPlate = makeMesh('mirror_inner_card_plate', cardPlateGeo, matBumper);
  cardPlate.position.set(0, L.lidH * 0.58, L.bodyD * 0.5);
  lidOffset.add(cardPlate);
  cardPlateGeo.dispose();

  const matMorseDecal = makeCanvasDecal('mat_mirror_morse_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.cardBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2C323B';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);

    ctx2d.fillStyle = '#E05A2B';
    ctx2d.fillRect(28, 28, w - 56, 74);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SIGNAL MIRROR', w * 0.5, 65, w - 76);

    ctx2d.fillStyle = '#2C323B';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.fillText('S O S', w * 0.5, 148, w - 76);
    ctx2d.font = 'bold 36px monospace';
    ctx2d.fillText('• • •   — — —   • • •', w * 0.5, 198, w - 76);

    ctx2d.strokeStyle = '#2C323B';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(48, 240);
    ctx2d.lineTo(w - 48, 240);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#E05A2B';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, 340, 62, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5 - 82, 340);
    ctx2d.lineTo(w * 0.5 + 82, 340);
    ctx2d.moveTo(w * 0.5, 340 - 82);
    ctx2d.lineTo(w * 0.5, 340 + 82);
    ctx2d.stroke();

    ctx2d.fillStyle = '#2C323B';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('ALIGN FLASH ON TARGET', w * 0.5, 448, w - 68);
  }, { width: 512, height: 512, roughness: 0.62, metalness: 0.04, transparent: false });
  mountSurfaceDecal('mirror_morse_card_decal', cardPlate, matMorseDecal, [cardPlateW * 0.92, cardPlateD * 0.92], {
    face: '-y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Outer Lid Reinforcement Ribs, Rivets & Rescue Emblem
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.012 * S, L.bodyD * 0.72, 0.004 * S, 2, 2.4));
  const lidRivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const spine = makeMesh(`mirror_lid_spine_${sx > 0 ? 'l' : 'r'}`, spineGeo, matBumper);
    spine.position.set(sx * L.bodyW * 0.34, L.lidH + 0.004 * S, L.bodyD * 0.5);
    lidOffset.add(spine);

    for (const sz of [-1, 1]) {
      const rivet = makeMesh(`mirror_lid_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lidRivetGeo, matHardware);
      rivet.position.set(
        sx * (L.bodyW * 0.34),
        L.lidH + 0.010 * S,
        L.bodyD * 0.5 + sz * (L.bodyD * 0.30)
      );
      lidOffset.add(rivet);
    }

    const lidPip = makeMesh(`mirror_lid_pip_${sx > 0 ? 'l' : 'r'}`, new THREE.BoxGeometry(0.022 * S, 0.005 * S, 0.008 * S), matReticle, false);
    lidPip.position.set(sx * L.bodyW * 0.24, 0.006 * S, L.bodyD - L.wallRim * 0.45);
    lidOffset.add(lidPip);
  }
  spineGeo.dispose();
  lidRivetGeo.dispose();

  const matOuterCrest = makeCanvasDecal('mat_mirror_outer_crest', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2C323B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();

    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 6;
    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI) / 4;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 + Math.cos(ang) * 28, h * 0.5 + Math.sin(ang) * 28);
      ctx2d.lineTo(w * 0.5 + Math.cos(ang) * 86, h * 0.5 + Math.sin(ang) * 86);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 22, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.20, clipCircle: true });
  const crestSize = L.bodyW * 0.42;
  mountSurfaceDecal('mirror_outer_crest_decal', lidMesh, matOuterCrest, [crestSize, crestSize], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const lidClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.032 * S, 0.018 * S, 0.005 * S, 1, 2.5));
  const lidClasp = markNamedPart(makeMesh('mirror_lid_clasp', lidClaspGeo, matHardware));
  lidClasp.position.set(0, 0.014 * S, L.bodyD + 0.005 * S);
  lidOffset.add(lidClasp);
  lidClaspGeo.dispose();

  // --- Sockets & Analytical Physics Collider ---
  addSocket('interior_socket', animGroup, [0, L.mirrorTopY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.008 * S, L.bodyD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_signal_mirror',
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