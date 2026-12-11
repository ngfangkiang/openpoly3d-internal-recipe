// Asset: giant_rubber_duck_toy | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Hero-scale squeaky rubber duck interactive prop with hinged squeaker hatch, quacking bill & removable pool float ring

export const meta = {
  id: 'giant_rubber_duck_toy',
  name: 'Giant Squeaky Rubber Duck Toy',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'bouncy_obstacle', 'customizable_colorway'],
  sceneTags: ['toy', 'rubber_duck', 'giant', 'minigame', 'casual', 'pool', 'prop', 'vinyl'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the recessed back squeaker compartment for power-ups or bounce cores',
    top_stack: 'Top of the back squeaker hatch lid for stacking small props or pickups',
    head_top: 'Crown mount on the duck head for hats or party accessories',
    seat_point: 'Upper-back riding or perch slot on the giant rubber toy'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_canary',
      options: ['classic_canary', 'bubblegum_pop', 'mint_sailor']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyChubbiness: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.25,
      step: 0.05
    },
    hasFloatRing: {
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
      label: 'Classic Giant Canary Duck',
      values: { colorway: 'classic_canary', accentColor: '', bodyChubbiness: 1.0, hasFloatRing: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Bath Duck',
      values: { colorway: 'mint_sailor', accentColor: '', bodyChubbiness: 0.85, hasFloatRing: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Mega Pool Party Duck',
      values: { colorway: 'classic_canary', accentColor: '', bodyChubbiness: 1.25, hasFloatRing: true, openAmount: 0.6, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Neon Glow Squeaker Duck',
      values: { colorway: 'bubblegum_pop', accentColor: '#00E5FF', bodyChubbiness: 1.05, hasFloatRing: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Plump Ringless Pop Duck',
      values: { colorway: 'bubblegum_pop', accentColor: '#FF9E2C', bodyChubbiness: 1.15, hasFloatRing: false, openAmount: 0.3, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'inflatable_beach_ball',
    'giant_foam_bumper_post',
    'bouncy_spring_pad',
    'striped_pool_lifebuoy'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeVinylHead, evalVinylHeadPoint, buildStylizedEye,
    createCreatureTorsoSpec, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_canary', 'bubblegum_pop', 'mint_sailor'], 'classic_canary');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyChubbiness = clamp(options.bodyChubbiness, 0.85, 1.25, 1.0);
  const hasFloatRing = options.hasFloatRing !== undefined ? Boolean(options.hasFloatRing) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyChubbiness, hasFloatRing, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    classic_canary: {
      rubber: '#FFD12B', beak: '#FF6B2B', ring: '#2F80ED', stripe: '#FFF6E5',
      pad: '#3A4352', hardware: '#D4A24C', blush: '#FF8A80', glow: '#00E5FF', iris: '#1E293B'
    },
    bubblegum_pop: {
      rubber: '#FF7EB6', beak: '#FFD12B', ring: '#6C5CE7', stripe: '#FFF6E5',
      pad: '#453A54', hardware: '#E6B84C', blush: '#FF5C8A', glow: '#00E5FF', iris: '#2D1B4E'
    },
    mint_sailor: {
      rubber: '#52D1A0', beak: '#FF8A3D', ring: '#E63946', stripe: '#FFF6E5',
      pad: '#2E3B4E', hardware: '#B8C4D0', blush: '#FF8A80', glow: '#FF9E2C', iris: '#1B3644'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_canary;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const C = bodyChubbiness;
  const padH = 0.09 * S;
  const rBase = 0.78 * S * Math.sqrt(C);
  const bodyLen = 1.68 * S;
  const bodyRx = 0.66 * S * C;
  const bodyRy = 0.56 * S * (0.94 + 0.06 * C);
  const bodyCenterY = padH + bodyRy * 0.78;
  const rRingMajor = (bodyRx + 0.24 * S);
  const rRingTube = 0.21 * S;
  const ringY = padH + rRingTube * 0.94;
  const hatchW = 0.44 * S * Math.min(C, 1.12);
  const hatchD = 0.42 * S;
  const hatchH = 0.18 * S;
  const hatchZ = -0.20 * S;
  const hatchBaseY = bodyCenterY + bodyRy * 0.76;
  const lidH = 0.075 * S;
  const lidArchH = 0.068 * S;
  const lidHingeY = hatchBaseY + hatchH * 0.5;
  const lidHingeZ = hatchZ - hatchD * 0.5;
  const headH = 0.86 * S;
  const headPivotY = bodyCenterY + bodyRy * 0.72;
  const headPivotZ = 0.48 * S;
  const beakY = headH * 0.36;
  const beakZ = headH * 0.38;
  const wingAttachX = bodyRx * 0.88;
  const wingAttachY = bodyCenterY + bodyRy * 0.08;
  const wingAttachZ = 0.04 * S;
  const rEye = 0.088 * S;

  const L = strictLayout({
    S, C, padH, rBase, bodyLen, bodyRx, bodyRy, bodyCenterY,
    rRingMajor, rRingTube, ringY,
    hatchW, hatchD, hatchH, hatchZ, hatchBaseY,
    lidH, lidArchH, lidHingeY, lidHingeZ,
    headH, headPivotY, headPivotZ, beakY, beakZ,
    wingAttachX, wingAttachY, wingAttachZ, rEye
  });

  const matRubber = makeMat('mat_duck_rubber', 'primary_surface', {
    color: pal.rubber, roughness: 0.38, metalness: 0.04,
    clearcoat: 0.35, clearcoatRoughness: 0.24, hdrClearcoat: 0.55,
    microTexture: true, microKind: 'rubber', normalScale: 0.18,
    aoMode: 'warm', weathering: roleProfile.weatheringPreset
  });
  const matBeak = makeMat('mat_duck_beak', 'secondary_trim', {
    color: pal.beak, roughness: 0.32, metalness: 0.04,
    clearcoat: 0.38, clearcoatRoughness: 0.22,
    microTexture: true, microKind: 'rubber', normalScale: 0.14,
    aoMode: 'warm'
  });
  const matRing = makeMat('mat_float_ring', 'cloth_accent', {
    color: pal.ring, roughness: 0.44, metalness: 0.03,
    clearcoat: 0.25, clearcoatRoughness: 0.32,
    microTexture: true, microKind: 'rubber', normalScale: 0.16
  });
  const matStripe = makeMat('mat_trim_cream', 'secondary_trim', {
    color: pal.stripe, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.22
  });
  const matPad = makeMat('mat_base_pad', 'stone_mineral', {
    color: pal.pad, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.35
  });
  const matHardware = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBlush = makeMat('mat_cheek_blush', 'organic_skin', {
    color: pal.blush, roughness: 0.46, metalness: 0.02
  });
  const matGlow = makeMat('mat_squeaker_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_canary;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_duck_rubber) matByName.mat_duck_rubber.color.set(p.rubber);
    if (matByName.mat_duck_beak) matByName.mat_duck_beak.color.set(p.beak);
    if (matByName.mat_float_ring) matByName.mat_float_ring.color.set(p.ring);
    if (matByName.mat_trim_cream) matByName.mat_trim_cream.color.set(p.stripe);
    if (matByName.mat_base_pad) matByName.mat_base_pad.color.set(p.pad);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.hardware);
    if (matByName.mat_cheek_blush) matByName.mat_cheek_blush.color.set(p.blush);
    if (matByName.mat_squeaker_glow) {
      matByName.mat_squeaker_glow.color.set(gHex);
      setDayEmissive(matByName.mat_squeaker_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_squeaker_glow, gHex, 1.40);
    }
  });

  const padGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.96, 0],
    [L.rBase, L.padH * 0.25],
    [L.rBase * 0.98, L.padH * 0.85],
    [L.rBase * 0.86, L.padH],
    [0, L.padH]
  ], 24, [1.0, 1.0, 1.18]);
  const padMesh = markNamedPart(makeMesh('toy_base_pad', padGeo, matPad));
  animGroup.add(padMesh);
  padGeo.dispose();

  const torsoSpec = createCreatureTorsoSpec(L.bodyLen, L.bodyRx, L.bodyRy, 0.96, 0.88, 0.08 * S, {
    bellyFlat: 0.44
  });
  const bodyGeo = torsoSpec.makeTorsoGeo({ tubularSeg: 20, radialSeg: 18, smoothCapNormals: true });
  const bodyMesh = markNamedPart(makeMesh('duck_body', bodyGeo, matRubber));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const tailGeo = makeLoftSurface(
    [
      [0, L.bodyCenterY + L.bodyRy * 0.12, -L.bodyLen * 0.40],
      [0, L.bodyCenterY + L.bodyRy * 0.42, -L.bodyLen * 0.56],
      [0, L.bodyCenterY + L.bodyRy * 0.72, -L.bodyLen * 0.68]
    ],
    [
      { t: 0.0, profile: 'circle', scaleX: 0.28 * S * C, scaleY: 0.22 * S },
      { t: 0.55, profile: 'circle', scaleX: 0.18 * S * C, scaleY: 0.14 * S },
      { t: 1.0, profile: 'circle', scaleX: 0.055 * S, scaleY: 0.045 * S }
    ],
    { tubularSeg: 10, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
  );
  const tailMesh = markNamedPart(makeMesh('duck_tail_tuft', tailGeo, matRubber));
  animGroup.add(tailMesh);
  tailGeo.dispose();

  const badgePlinthGeo = makeLatheProfile([
    [0, 0],
    [0.145 * S, 0],
    [0.155 * S, 0.018 * S],
    [0.135 * S, 0.036 * S],
    [0, 0.036 * S]
  ], 18);
  const chestBadge = markNamedPart(makeMesh('duck_chest_badge', badgePlinthGeo, matStripe));
  chestBadge.rotation.x = Math.PI * 0.5 - 0.18;
  chestBadge.position.set(0, L.bodyCenterY + 0.06 * S, L.bodyLen * 0.47);
  animGroup.add(chestBadge);
  badgePlinthGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_duck_badge_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FF6B2B';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2F80ED';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('QUACK', w * 0.5, h * 0.42, w * 0.66);
    ctx2d.fillStyle = '#FF6B2B';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText('NO.01', w * 0.5, h * 0.67, w * 0.56);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.05 });

  mountSurfaceDecal('duck_chest_stamp', chestBadge, matBadgeDecal, [0.23 * S, 0.23 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const whistleNozzleGeo = makeLatheProfile([
    [0, 0],
    [0.095 * S, 0],
    [0.095 * S, 0.032 * S],
    [0.062 * S, 0.048 * S],
    [0.062 * S, 0.075 * S],
    [0, 0.075 * S]
  ], 14);
  const whistleNozzle = markNamedPart(makeMesh('rear_squeaker_nozzle', whistleNozzleGeo, matHardware));
  whistleNozzle.rotation.x = -Math.PI * 0.5;
  whistleNozzle.position.set(0, L.bodyCenterY - 0.14 * S, -L.bodyLen * 0.44);
  animGroup.add(whistleNozzle);
  whistleNozzleGeo.dispose();

  const keyShaftP0 = [L.bodyRx * 0.62, L.bodyCenterY + 0.08 * S, -L.bodyLen * 0.30];
  const keyShaftP1 = [L.bodyRx * 0.92, L.bodyCenterY + 0.18 * S, -L.bodyLen * 0.44];
  const windupShaft = makeStrutBetween('rear_windup_shaft', keyShaftP0, keyShaftP1, [0.036 * S, 0.032 * S], matHardware, {
    embedA: 0.04 * S, embedB: 0.02 * S, radialSeg: 10, parent: animGroup
  });
  markNamedPart(windupShaft);

  const keyLoopGeo = new THREE.TorusGeometry(0.11 * S, 0.026 * S, 8, 16);
  for (const [kIdx, dy] of [[1, 0.095 * S], [2, -0.095 * S]]) {
    const loop = makeMesh(`rear_windup_bow_${kIdx}`, keyLoopGeo, matHardware);
    loop.position.set(keyShaftP1[0] + 0.04 * S, keyShaftP1[1] + dy, keyShaftP1[2] - 0.03 * S);
    loop.rotation.set(0.12, -0.52, 0.15);
    animGroup.add(loop);
  }
  keyLoopGeo.dispose();

  if (hasFloatRing) {
    const ringGeo = new THREE.TorusGeometry(L.rRingMajor, L.rRingTube, 14, 28);
    ringGeo.scale(1.0, 1.14, 0.92);
    const ringMesh = markNamedPart(makeMesh('float_ring_tube', ringGeo, matRing));
    ringMesh.rotation.x = Math.PI * 0.5;
    ringMesh.position.set(0, L.ringY, -0.02 * S);
    animGroup.add(ringMesh);
    ringGeo.dispose();

    const bandGeo = new THREE.TorusGeometry(L.rRingTube + 0.008 * S, 0.034 * S, 8, 16);
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
      const bx = Math.cos(ang) * L.rRingMajor;
      const bz = Math.sin(ang) * L.rRingMajor * 1.14 - 0.02 * S;
      const band = makeMesh(`float_ring_band_${i + 1}`, bandGeo, matStripe);
      band.position.set(bx, L.ringY, bz);
      band.rotation.y = -ang;
      animGroup.add(band);
    }
    bandGeo.dispose();

    for (const sx of [-1, 1]) {
      const handleGeo = makeTaperedTube([
        [sx * (L.rRingMajor + L.rRingTube * 0.62), L.ringY + 0.04 * S, -0.20 * S],
        [sx * (L.rRingMajor + L.rRingTube * 1.12), L.ringY + 0.07 * S, -0.08 * S],
        [sx * (L.rRingMajor + L.rRingTube * 1.12), L.ringY + 0.07 * S, 0.10 * S],
        [sx * (L.rRingMajor + L.rRingTube * 0.62), L.ringY + 0.04 * S, 0.22 * S]
      ], 0.032 * S, 12, 8);
      const handleMesh = makeMesh(`float_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matStripe);
      animGroup.add(handleMesh);
      handleGeo.dispose();
    }

    const valveGeo = makeLatheProfile([
      [0, 0],
      [0.052 * S, 0],
      [0.052 * S, 0.028 * S],
      [0.032 * S, 0.034 * S],
      [0.032 * S, 0.078 * S],
      [0.044 * S, 0.095 * S],
      [0, 0.095 * S]
    ], 12);
    const valveMesh = makeMesh('float_valve_plug', valveGeo, matHardware);
    valveMesh.position.set(-L.rRingMajor * 0.72, L.ringY + L.rRingTube * 0.76, -L.rRingMajor * 0.72);
    valveMesh.rotation.set(-0.28, 0, 0.28);
    animGroup.add(valveMesh);
    valveGeo.dispose();

    const valveRing = makeMesh('float_valve_glow', new THREE.TorusGeometry(0.048 * S, 0.011 * S, 8, 14), matGlow, false);
    valveRing.rotation.x = Math.PI * 0.5;
    valveRing.position.set(-L.rRingMajor * 0.72, L.ringY + L.rRingTube * 0.80, -L.rRingMajor * 0.72);
    animGroup.add(valveRing);
  }

  const bayGeo = makeRecessedPanel(L.hatchW, L.hatchH, L.hatchD, 0.044 * S, L.hatchH * 0.68, 0.014 * S, { upAxis: '+y' });
  const bayMesh = markNamedPart(makeMesh('squeaker_bay', bayGeo, matStripe));
  bayMesh.position.set(0, L.hatchBaseY, L.hatchZ);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.hatchBaseY + 0.02 * S, L.hatchZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.015 * S, bobHz: 1.2 }
  }));

  const reedBaseGeo = makeLatheProfile([
    [0, 0], [0.095 * S, 0], [0.095 * S, 0.045 * S], [0.065 * S, 0.065 * S], [0, 0.065 * S]
  ], 14);
  const reedBase = makeMesh('squeaker_reed_base', reedBaseGeo, matHardware);
  reedBase.position.set(0, -0.02 * S, 0);
  corePivot.add(reedBase);
  reedBaseGeo.dispose();

  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.065 * S, 0)));
  const coreGem = makeMesh('squeaker_core_gem', coreGemGeo, matGlow, false);
  coreGem.position.set(0, 0.055 * S, 0);
  corePivot.add(coreGem);
  coreGemGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.hatchW, L.hatchW * 0.96, L.lidH, L.hatchD, L.hatchD * 0.96, L.lidArchH, {
    hollow: true, wallThickness: 0.028 * S
  });
  const lidMesh = markNamedPart(makeMesh('squeaker_hatch_lid', lidGeo, matBeak));
  lidMesh.position.set(0, L.lidH * 0.5, L.hatchD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.036 * S, 0.042 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`hatch_hinge_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matHardware);
    knuckle.position.set(sx * L.hatchW * 0.30, 0.012 * S, 0.006 * S);
    lidOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const tabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.055 * S, 0.032 * S], [0.055 * S, 0.032 * S], [0.044 * S, -0.042 * S], [-0.044 * S, -0.042 * S]],
    0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const pullTab = makeMesh('hatch_pull_tab', tabGeo, matHardware);
  pullTab.position.set(0, 0.016 * S, L.hatchD + 0.010 * S);
  lidOffset.add(pullTab);
  tabGeo.dispose();

  const wingShapePts = [
    [0, 0.16 * S],
    [0.14 * S, 0.14 * S],
    [0.24 * S, 0.02 * S],
    [0.18 * S, -0.14 * S],
    [-0.12 * S, -0.18 * S],
    [-0.24 * S, -0.06 * S],
    [-0.18 * S, 0.12 * S]
  ];
  const wingBaseGeo = makeBeveledExtrude(wingShapePts, 0.11 * S, 0.032 * S, {
    axis: 'x', cornerRadius: 0.042 * S, bevelSegments: 2
  });
  const wingPadGeo = makeRoundedBox(0.055 * S, 0.16 * S, 0.24 * S, 0.022 * S, 2, 2.4);

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const wingPivot = markNamedPart(mountPivotAtLocal(`wing_${side}_pivot`, animGroup, [
      sx * L.wingAttachX, L.wingAttachY, L.wingAttachZ
    ], {
      role: 'wing_flap',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z', 'y'],
      limitsDeg: sx > 0 ? { z: [-10, 42], y: [-15, 18] } : { z: [-42, 10], y: [-18, 15] }
    }));
    const wingOffset = makeOffsetGroup(wingPivot, `wing_${side}_offset`, { rot: [0, sx * -0.14, sx * 0.12] });

    const wingMain = makeMesh(`duck_wing_${side}`, wingBaseGeo, matRubber);
    wingMain.position.set(sx * 0.06 * S, -0.02 * S, -0.04 * S);
    wingOffset.add(wingMain);

    const wingPad = makeMesh(`duck_wing_pad_${side}`, wingPadGeo, matBeak);
    wingPad.position.set(sx * 0.115 * S, -0.02 * S, -0.05 * S);
    wingOffset.add(wingPad);
  }
  wingBaseGeo.dispose();
  wingPadGeo.dispose();

  const neckGeo = makeLatheProfile([
    [0, 0],
    [0.34 * S, 0],
    [0.30 * S, 0.12 * S],
    [0.24 * S, 0.28 * S],
    [0.26 * S, 0.36 * S],
    [0, 0.36 * S]
  ], 18);
  const neckMesh = markNamedPart(makeMesh('duck_neck', neckGeo, matRubber));
  neckMesh.position.set(0, L.headPivotY - 0.22 * S, L.headPivotZ - 0.02 * S);
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const collarMesh = markNamedPart(makeMesh('duck_neck_collar', new THREE.TorusGeometry(0.28 * S, 0.052 * S, 10, 20), matStripe));
  collarMesh.rotation.x = Math.PI * 0.5 + 0.12;
  collarMesh.position.set(0, L.headPivotY - 0.04 * S, L.headPivotZ);
  animGroup.add(collarMesh);

  const bowKnot = makeMesh('collar_bowtie_knot', makeRoundedBox(0.08 * S, 0.065 * S, 0.055 * S, 0.018 * S, 1, 2.5), matRing);
  bowKnot.position.set(0.11 * S, L.headPivotY - 0.02 * S, L.headPivotZ + 0.27 * S);
  bowKnot.rotation.y = 0.38;
  animGroup.add(bowKnot);

  const bowWingGeo = makeBeveledExtrude(
    [[0, 0.025 * S], [0.11 * S, 0.075 * S], [0.11 * S, -0.075 * S], [0, -0.025 * S]],
    0.036 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }
  );
  for (const sx of [-1, 1]) {
    const bw = makeMesh(`collar_bowtie_${sx > 0 ? 'l' : 'r'}`, bowWingGeo, matRing);
    bw.position.set(0.11 * S + sx * 0.028 * S, L.headPivotY - 0.02 * S, L.headPivotZ + 0.275 * S);
    bw.rotation.set(0, 0.38, sx > 0 ? 0.12 : Math.PI - 0.12);
    animGroup.add(bw);
  }
  bowWingGeo.dispose();

  const headPivot = markNamedPart(mountPivotAtLocal('head_pivot', animGroup, [0, L.headPivotY, L.headPivotZ], {
    role: 'head_bob',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-18, 18], y: [-35, 35], z: [-15, 15] }
  }));

  const headCenterY = L.headH * 0.46;
  const headGeo = makeVinylHead(L.headH, 20);
  const headMesh = markNamedPart(makeMesh('duck_head', headGeo, matRubber));
  headMesh.position.set(0, headCenterY, 0);
  headPivot.add(headMesh);
  headGeo.dispose();

  for (const [ti, az, el, len, rad] of [[1, 180, 74, 0.16, 0.048], [2, 145, 78, 0.13, 0.038], [3, -150, 76, 0.12, 0.036]]) {
    const pStart = evalVinylHeadPoint(L.headH, az, el, -0.025 * S);
    const pMid = [pStart[0] * 1.15, pStart[1] + len * 0.65 * S, pStart[2] - 0.04 * S];
    const pTip = [pStart[0] * 1.28, pStart[1] + len * S, pStart[2] - 0.11 * S];
    const tuftGeo = makeTaperedTube([pStart, pMid, pTip], [rad * S, rad * 0.85 * S, 0.012 * S], 8, 8);
    const tuft = makeMesh(`duck_crown_tuft_${ti}`, tuftGeo, matRubber);
    tuft.position.set(0, headCenterY, 0);
    headPivot.add(tuft);
    tuftGeo.dispose();
  }

  const crownGroup = makeOffsetGroup(headPivot, 'mini_crown_offset', {
    pos: [-0.14 * S, headCenterY + L.headH * 0.44, 0.04 * S],
    rot: [0.10, 0.22, -0.28]
  });
  const crownGeo = makeLatheProfile([
    [0, 0],
    [0.14 * S, 0],
    [0.17 * S, 0.11 * S],
    [0.145 * S, 0.135 * S],
    [0.115 * S, 0.085 * S],
    [0, 0.085 * S]
  ], 10);
  const crownMesh = markNamedPart(makeMesh('duck_mini_crown', crownGeo, matHardware));
  crownGroup.add(crownMesh);
  crownGeo.dispose();

  const crownGem = makeMesh('duck_crown_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0))), matGlow, false);
  crownGem.position.set(0, 0.078 * S, 0.155 * S);
  crownGroup.add(crownGem);

  const blushGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.03, freq: 2.0, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.45, seed: 3 });
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const eyeRes = buildStylizedEye(`duck_eye_${side}`, {
      radius: L.rEye,
      irisColor: pal.iris,
      scleraColor: '#FFFFFF',
      pupilShape: 'round',
      highlightStyle: 'anime_dual',
      showLash: false,
      showEyelid: false
    });
    const eyePt = evalVinylHeadPoint(L.headH, sx * 30, 12, 0.004 * S);
    eyeRes.group.position.set(eyePt[0], headCenterY + eyePt[1], eyePt[2]);
    eyeRes.group.rotation.y = sx * 0.44;
    headPivot.add(eyeRes.group);

    const blushPt = evalVinylHeadPoint(L.headH, sx * 42, -8, 0.002 * S);
    const blush = makeMesh(`duck_blush_${side}`, blushGeo, matBlush);
    blush.position.set(blushPt[0], headCenterY + blushPt[1], blushPt[2]);
    blush.rotation.y = sx * 0.62;
    headPivot.add(blush);
  }
  blushGeo.dispose();

  const upperBeakGeo = makeLoftSurface(
    [
      [0, L.beakY + 0.015 * S, L.beakZ - 0.05 * S],
      [0, L.beakY + 0.006 * S, L.beakZ + 0.14 * S],
      [0, L.beakY + 0.018 * S, L.beakZ + 0.30 * S]
    ],
    [
      { t: 0.0, profile: 'circle', scaleX: 0.21 * S, scaleY: 0.095 * S },
      { t: 0.55, profile: 'circle', scaleX: 0.23 * S, scaleY: 0.068 * S },
      { t: 1.0, profile: 'circle', scaleX: 0.13 * S, scaleY: 0.036 * S }
    ],
    { tubularSeg: 10, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
  );
  const upperBeak = markNamedPart(makeMesh('duck_beak_upper', upperBeakGeo, matBeak));
  headPivot.add(upperBeak);
  upperBeakGeo.dispose();

  const beakLowerPivot = markNamedPart(mountPivotAtLocal('beak_lower_pivot', headPivot, [0, L.beakY - 0.035 * S, L.beakZ - 0.02 * S], {
    role: 'jaw_quack',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 32] },
    defaultOpenRatio: openAmount
  }));
  const beakLowerOffset = makeOffsetGroup(beakLowerPivot, 'beak_lower_offset', { rot: [openAmount * 0.36, 0, 0] });

  const lowerBeakGeo = makeLoftSurface(
    [
      [0, 0, -0.02 * S],
      [0, -0.012 * S, 0.13 * S],
      [0, -0.004 * S, 0.26 * S]
    ],
    [
      { t: 0.0, profile: 'circle', scaleX: 0.17 * S, scaleY: 0.062 * S },
      { t: 0.55, profile: 'circle', scaleX: 0.18 * S, scaleY: 0.048 * S },
      { t: 1.0, profile: 'circle', scaleX: 0.10 * S, scaleY: 0.026 * S }
    ],
    { tubularSeg: 8, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
  );
  const lowerBeak = markNamedPart(makeMesh('duck_beak_lower', lowerBeakGeo, matBeak));
  beakLowerOffset.add(lowerBeak);
  lowerBeakGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.hatchBaseY + 0.04 * S, L.hatchZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH, L.hatchD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('head_top', headPivot, [0, headCenterY + L.headH * 0.50, 0], [0, 0, 0], {
    accepts: ['hat', 'prop_small']
  });
  addSocket('seat_point', animGroup, [0, L.hatchBaseY + L.hatchH * 0.55, L.hatchZ], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });

  addAutoCollider(animGroup, { name: 'col_toy_body', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(headPivot, { name: 'col_toy_head', type: 'sphere', parentNode: headPivot, layer: 'prop' });
  addAutoCollider(lidPivot, { name: 'col_toy_lid', type: 'box', parentNode: lidPivot, layer: 'mechanism' });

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