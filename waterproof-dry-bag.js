// Asset: waterproof_dry_bag | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'waterproof_dry_bag',
  name: 'Waterproof Dry Bag',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'waterproof_storage', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'dry_bag', 'waterproof', 'kayak', 'gear', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow waterproof throat for stashing camp gear or dry pickups',
    top_stack: 'Top of closed roll-top carry buckle for clipping lightweight tags or props',
    slot_1: 'Front daisy-chain Hypalon gear loop for attaching carabiners or camp tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rescue_orange',
      options: ['rescue_orange', 'alpine_teal', 'summit_yellow', 'tactical_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bagHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.66,
      min: 0.48,
      max: 0.86,
      step: 0.02
    },
    strapConfig: {
      type: 'select',
      group: 'structure',
      default: 'single_sling',
      options: ['single_sling', 'dual_backpack', 'grab_only']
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Expedition 20L Dry Bag',
      values: { colorway: 'rescue_orange', accentColor: '', bagHeight: 0.66, strapConfig: 'single_sling', openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 5L Day Sack',
      values: { colorway: 'summit_yellow', accentColor: '', bagHeight: 0.48, strapConfig: 'grab_only', openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Expedition 40L Pack',
      values: { colorway: 'alpine_teal', accentColor: '', bagHeight: 0.86, strapConfig: 'dual_backpack', openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Rescue Beacon Bag',
      values: { colorway: 'rescue_orange', accentColor: '#00E5FF', bagHeight: 0.70, strapConfig: 'dual_backpack', openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tactical River Haul Sack',
      values: { colorway: 'tactical_olive', accentColor: '#FF9E2C', bagHeight: 0.60, strapConfig: 'grab_only', openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'camping_lantern_rechargeable',
    'collapsible_kayak_paddle',
    'insulated_water_flask',
    'rolled_sleeping_pad'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rescue_orange', 'alpine_teal', 'summit_yellow', 'tactical_olive'], 'rescue_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bagHeight = clamp(options.bagHeight, 0.48, 0.86, 0.66);
  const strapConfig = pick(options.strapConfig, ['single_sling', 'dual_backpack', 'grab_only'], 'single_sling');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bagHeight, strapConfig, openAmount, nightMode, scale: scaleVal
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
    rescue_orange:  { body: '#E85D2A', rubber: '#262B33', webbing: '#333A44', buckle: '#1F242B', hardware: '#B8C4D0', towel: '#FFF1D6', beacon: '#00E5FF', badgeBg: '#1C222B', badgeInk: '#FFF6E5' },
    alpine_teal:    { body: '#1E8C8E', rubber: '#232B32', webbing: '#2E3740', buckle: '#1B2228', hardware: '#C4CFD9', towel: '#FF9E64', beacon: '#FF9E2C', badgeBg: '#16282E', badgeInk: '#E8FAF8' },
    summit_yellow:  { body: '#EAB32E', rubber: '#282C33', webbing: '#363C45', buckle: '#20252C', hardware: '#B8C4D0', towel: '#2F6FD6', beacon: '#FF3B6B', badgeBg: '#23262C', badgeInk: '#FFF6E5' },
    tactical_olive: { body: '#4D6445', rubber: '#242725', webbing: '#363B34', buckle: '#1E211E', hardware: '#9AA4AE', towel: '#E2C285', beacon: '#FF9E2C', badgeBg: '#1E241C', badgeInk: '#EEF2E6' }
  };
  const pal = PALETTES[colorway] || PALETTES.rescue_orange;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const totalBodyH = bagHeight * S;
  const rBase = 0.168 * S;
  const rBelly = 0.184 * S;
  const rThroat = 0.156 * S;
  const baseH = 0.095 * S;
  const throatY = totalBodyH;
  const cavityDepth = Math.min(0.15 * S, totalBodyH * 0.28);
  const rollW = rThroat * 2.38;
  const rollH = 0.068 * S;
  const rollD = 0.072 * S;
  const archH = 0.088 * S;
  const hingeY = throatY - 0.004 * S;
  const hingeZ = -rThroat * 0.72;
  const smoothK = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, totalBodyH, rBase, rBelly, rThroat, baseH, throatY, cavityDepth,
    rollW, rollH, rollD, archH, hingeY, hingeZ, smoothK
  });

  const matTpu = makeMat('mat_drybag_tpu', 'primary_surface', {
    color: pal.body,
    roughness: 0.42,
    metalness: 0.04,
    clearcoat: 0.18,
    clearcoatRoughness: 0.36,
    microTexture: true,
    microKind: 'leather',
    normalScale: 0.22,
    weathering: 'subtle'
  });
  const matRubber = makeMat('mat_drybag_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.35
  });
  const matWebbing = makeMat('mat_drybag_webbing', 'cloth_accent', {
    color: pal.webbing,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.40
  });
  const matBuckle = makeMat('mat_drybag_buckle', 'secondary_trim', {
    color: pal.buckle,
    roughness: 0.34,
    metalness: 0.08
  });
  const matHardware = makeMat('mat_drybag_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matTowel = makeMat('mat_drybag_interior_gear', 'cloth_accent', {
    color: pal.towel,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.35
  });
  const matGlass = makeMat('mat_drybag_beacon_lens', 'glass_clear', {
    color: '#DDF6FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });
  const matBeacon = makeMat('mat_drybag_beacon_led', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matReflective = makeMat('mat_drybag_reflective', 'secondary_trim', {
    color: '#DCE5EE',
    roughness: 0.28,
    metalness: 0.24,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 0.55 : 0.0,
    dayEmissive: '#000000',
    dayEmissiveIntensity: 0.0,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rescue_orange;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_drybag_tpu) matByName.mat_drybag_tpu.color.set(p.body);
    if (matByName.mat_drybag_rubber) matByName.mat_drybag_rubber.color.set(p.rubber);
    if (matByName.mat_drybag_webbing) matByName.mat_drybag_webbing.color.set(p.webbing);
    if (matByName.mat_drybag_buckle) matByName.mat_drybag_buckle.color.set(p.buckle);
    if (matByName.mat_drybag_hardware) matByName.mat_drybag_hardware.color.set(p.hardware);
    if (matByName.mat_drybag_interior_gear) matByName.mat_drybag_interior_gear.color.set(p.towel);
    if (matByName.mat_drybag_beacon_led) {
      matByName.mat_drybag_beacon_led.color.set(bHex);
      setDayEmissive(matByName.mat_drybag_beacon_led, bHex, 0.22);
      setNightEmissive(matByName.mat_drybag_beacon_led, bHex, 1.45);
    }
    if (matByName.mat_drybag_reflective) {
      setDayEmissive(matByName.mat_drybag_reflective, '#000000', 0.0);
      setNightEmissive(matByName.mat_drybag_reflective, bHex, 0.55);
    }
  });

  // 1. Molded Waterproof Rubber Base Cup + Bumper Ribs
  const baseProfile = [
    [0, 0],
    [L.rBase * 0.90, 0],
    [L.rBase * 0.98, 0.010 * S],
    [L.rBase * 1.02, 0.028 * S],
    [L.rBase * 1.03, L.baseH * 0.78],
    [L.rBase * 1.05, L.baseH * 0.90],
    [L.rBase * 1.01, L.baseH],
    [0, L.baseH]
  ];
  const baseGeo = makeLatheProfile(baseProfile, 24, null, 38);
  const baseMesh = markNamedPart(makeMesh('drybag_base_cup', baseGeo, matRubber));
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const ribGeo = makeRoundedBox(0.022 * S, L.baseH * 0.62, 0.018 * S, 0.005 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const rib = makeMesh(`drybag_base_rib_${i + 1}`, ribGeo, matRubber);
    rib.position.set(Math.sin(ang) * (L.rBase * 1.01), L.baseH * 0.46, Math.cos(ang) * (L.rBase * 1.01));
    rib.rotation.y = ang;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // 2. Main Watertight TPU Cylinder with Recessed Hollow Throat Cavity
  const yBot = L.baseH * 0.62;
  const spanH = L.throatY - yBot;
  const wallT = 0.014 * S;
  const bodyProfile = [
    [0, yBot],
    [L.rBase * 0.96, yBot],
    [L.rBase * 0.99, L.baseH + spanH * 0.06],
    [L.rBelly * 0.99, L.baseH + spanH * 0.30],
    [L.rBelly, L.baseH + spanH * 0.52],
    [L.rBelly * 0.96, L.baseH + spanH * 0.74],
    [L.rThroat * 1.03, L.throatY - 0.045 * S],
    [L.rThroat, L.throatY - 0.008 * S],
    [L.rThroat - wallT * 0.45, L.throatY],
    [L.rThroat - wallT, L.throatY - 0.008 * S],
    [L.rThroat - wallT * 1.15, L.throatY - L.cavityDepth],
    [0, L.throatY - L.cavityDepth]
  ];
  const bodyGeo = makeLatheProfile(bodyProfile, 26, null, 42);
  const bodyMesh = markNamedPart(makeMesh('drybag_tpu_body', bodyGeo, matTpu));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Helper to evaluate approximate outer radius along bag height
  const evalBodyR = (y) => {
    const u = clamp((y - L.baseH) / Math.max(0.05, L.throatY - L.baseH), 0, 1, 0.5);
    const bulge = Math.sin(u * Math.PI) * (L.rBelly - L.rBase * 0.98);
    return L.rBase * (1 - u) + L.rThroat * u + bulge * 0.85;
  };

  // 3. Welded Side Seam Beads & Reflective Safety Band
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const seamPts = [];
    for (let i = 0; i <= 6; i++) {
      const yy = L.baseH + (L.throatY - L.baseH - 0.025 * S) * (i / 6);
      seamPts.push([sx * (evalBodyR(yy) - 0.002 * S), yy, 0]);
    }
    const seamGeo = makeTaperedTube(seamPts, 0.0075 * S, 14, 6, { profile: 'd_trim', normalHint: [sx, 0, 0] });
    const seam = makeMesh(`drybag_seam_${side}`, seamGeo, matRubber);
    animGroup.add(seam);
    seamGeo.dispose();
  }

  const reflY = L.baseH + (L.throatY - L.baseH) * 0.72;
  const rRefl = evalBodyR(reflY) + 0.002 * S;
  const reflGeo = new THREE.CylinderGeometry(rRefl, rRefl * 1.008, 0.022 * S, 26, 1, true);
  const reflMesh = makeMesh('drybag_reflective_band', reflGeo, matReflective, false);
  reflMesh.position.set(0, reflY, 0);
  animGroup.add(reflMesh);
  reflGeo.dispose();

  // 4. Front Welded Spec Patch & Circular IPX7 Rating Seal (Decals)
  const badgeY = L.baseH + (L.throatY - L.baseH) * 0.50;
  const rBadge = evalBodyR(badgeY);
  const badgeGeo = makeRoundedBox(0.148 * S, 0.086 * S, 0.022 * S, 0.008 * S, 2, L.smoothK);
  const badgePlate = markNamedPart(makeMesh('drybag_front_badge_plate', badgeGeo, matRubber));
  badgePlate.position.set(0, badgeY, rBadge - 0.005 * S);
  animGroup.add(badgePlate);
  badgeGeo.dispose();

  const literLabel = bagHeight >= 0.78 ? '40L' : (bagHeight <= 0.54 ? '5L' : '20L');
  const matSpecDecal = makeCanvasDecal('mat_drybag_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.body;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.badgeInk;
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(`DRY ${literLabel}`, w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = pal.body;
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('IPX7 WATERPROOF', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.12 });
  mountSurfaceDecal('drybag_spec_decal', badgePlate, matSpecDecal, [0.128 * S, 0.068 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const sealY = L.baseH + (L.throatY - L.baseH) * 0.22;
  const rSealHost = evalBodyR(sealY);
  const sealBossGeo = makeRoundedBox(0.068 * S, 0.068 * S, 0.018 * S, 0.030 * S, 2, 2.2);
  const sealBoss = makeMesh('drybag_ipx_seal_boss', sealBossGeo, matRubber);
  sealBoss.position.set(0, sealY, rSealHost - 0.004 * S);
  animGroup.add(sealBoss);
  sealBossGeo.dispose();

  const matSealDecal = makeCanvasDecal('mat_drybag_seal_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE5EE';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.20);
    ctx2d.quadraticCurveTo(w * 0.70, h * 0.52, w * 0.5, h * 0.66);
    ctx2d.quadraticCurveTo(w * 0.30, h * 0.52, w * 0.5, h * 0.20);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('100%', w * 0.5, h * 0.78, w * 0.64);
  }, { width: 256, height: 256, roughness: 0.32, metalness: 0.14, clipCircle: true });
  mountSurfaceDecal('drybag_ipx_seal_decal', sealBoss, matSealDecal, [0.056 * S, 0.056 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Rotary Air Purge Valve (Right-Front Side, -X/+Z)
  const valveY = L.baseH + (L.throatY - L.baseH) * 0.28;
  const valveAz = -Math.PI * 0.34;
  const rValveHost = evalBodyR(valveY);
  const valveGroup = new THREE.Group();
  valveGroup.name = 'drybag_air_valve_group';
  valveGroup.position.set(Math.sin(valveAz) * (rValveHost - 0.008 * S), valveY, Math.cos(valveAz) * (rValveHost - 0.008 * S));
  valveGroup.rotation.y = valveAz;
  animGroup.add(valveGroup);

  const valveBaseGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.032 * S, 0.012 * S], [0.025 * S, 0.018 * S], [0, 0.018 * S]
  ], 16, null, 35);
  valveBaseGeo.rotateX(Math.PI * 0.5);
  const valveBase = markNamedPart(makeMesh('drybag_air_valve_base', valveBaseGeo, matRubber));
  valveGroup.add(valveBase);
  valveBaseGeo.dispose();

  const valveCapGeo = makeLatheProfile([
    [0, 0.014 * S], [0.021 * S, 0.014 * S], [0.023 * S, 0.022 * S], [0.020 * S, 0.030 * S], [0, 0.030 * S]
  ], 12, null, 35);
  valveCapGeo.rotateX(Math.PI * 0.5);
  const valveCap = makeMesh('drybag_air_valve_cap', valveCapGeo, matHardware);
  valveGroup.add(valveCap);
  valveCapGeo.dispose();

  // 6. Front-Left Daisy Chain Webbing + Anodized Carabiner + Waterproof Safety Beacon
  const daisyAz = Math.PI * 0.32;
  const daisyBotY = L.baseH + (L.throatY - L.baseH) * 0.20;
  const daisyTopY = L.baseH + (L.throatY - L.baseH) * 0.64;
  const daisyMidY = (daisyBotY + daisyTopY) * 0.5;
  const rDaisyHost = evalBodyR(daisyMidY);
  const daisyGroup = new THREE.Group();
  daisyGroup.name = 'drybag_daisy_chain_group';
  daisyGroup.position.set(Math.sin(daisyAz) * (rDaisyHost - 0.005 * S), daisyMidY, Math.cos(daisyAz) * (rDaisyHost - 0.005 * S));
  daisyGroup.rotation.y = daisyAz;
  animGroup.add(daisyGroup);

  const daisyH = daisyTopY - daisyBotY;
  const daisyStripGeo = makeRoundedBox(0.032 * S, daisyH, 0.012 * S, 0.004 * S, 1, 2.4);
  const daisyStrip = markNamedPart(makeMesh('drybag_daisy_strip', daisyStripGeo, matWebbing));
  daisyGroup.add(daisyStrip);
  daisyStripGeo.dispose();

  const loopGeo = makeRoundedBox(0.026 * S, 0.032 * S, 0.016 * S, 0.005 * S, 1, 2.2);
  for (let i = 0; i < 3; i++) {
    const ly = -daisyH * 0.32 + i * (daisyH * 0.32);
    const loop = makeMesh(`drybag_daisy_loop_${i + 1}`, loopGeo, matRubber);
    loop.position.set(0, ly, 0.006 * S);
    daisyGroup.add(loop);
  }
  loopGeo.dispose();

  const carabinerGeo = new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 8, 16);
  carabinerGeo.scale(0.76, 1.25, 1.0);
  const carabiner = markNamedPart(makeMesh('drybag_carabiner', carabinerGeo, matHardware));
  carabiner.position.set(0, daisyH * 0.24, 0.022 * S);
  carabiner.rotation.set(0.18, 0.35, -0.10);
  daisyGroup.add(carabiner);
  carabinerGeo.dispose();

  const beaconBodyGeo = makeRoundedBox(0.036 * S, 0.056 * S, 0.024 * S, 0.009 * S, 2, 2.2);
  const beaconBody = markNamedPart(makeMesh('drybag_safety_beacon', beaconBodyGeo, matBuckle));
  beaconBody.position.set(0.004 * S, daisyH * 0.05, 0.028 * S);
  beaconBody.rotation.set(0.12, 0.18, -0.06);
  daisyGroup.add(beaconBody);
  beaconBodyGeo.dispose();

  const beaconLedGeo = new THREE.SphereGeometry(0.012 * S, 12, 10);
  beaconLedGeo.scale(1.0, 1.15, 0.65);
  const beaconLed = makeMesh('drybag_beacon_led', beaconLedGeo, matBeacon, false);
  beaconLed.position.set(0, 0.004 * S, 0.009 * S);
  beaconBody.add(beaconLed);
  beaconLedGeo.dispose();

  const beaconLensGeo = new THREE.SphereGeometry(0.0155 * S, 12, 10);
  beaconLensGeo.scale(1.0, 1.15, 0.72);
  const beaconLens = makeMesh('drybag_beacon_lens', beaconLensGeo, matGlass, false);
  beaconLens.position.set(0, 0.004 * S, 0.010 * S);
  beaconBody.add(beaconLens);
  beaconLensGeo.dispose();

  addSocket('slot_1', daisyGroup, [0, -daisyH * 0.32, 0.018 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tool']
  });

  // 7. Four Welded Hypalon D-Ring Anchor Patches & Metal D-Rings (Left/Right, Upper/Lower)
  const dUpperY = L.baseH + (L.throatY - L.baseH) * 0.78;
  const dLowerY = L.baseH + (L.throatY - L.baseH) * 0.14;
  const patchGeo = makeBeveledExtrude(
    [[-0.024 * S, 0.020 * S], [0.024 * S, 0.020 * S], [0.018 * S, -0.024 * S], [-0.018 * S, -0.024 * S]],
    0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  );
  const dRingGeo = new THREE.TorusGeometry(0.018 * S, 0.0048 * S, 8, 14);
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    for (const [tier, yy] of [['top', dUpperY], ['bot', dLowerY]]) {
      const rHost = evalBodyR(yy);
      const patch = makeMesh(`drybag_dring_patch_${side}_${tier}`, patchGeo, matRubber);
      patch.position.set(sx * (rHost - 0.005 * S), yy, 0);
      patch.rotation.y = sx * Math.PI * 0.5;
      animGroup.add(patch);

      const dRing = makeMesh(`drybag_dring_${side}_${tier}`, dRingGeo, matHardware);
      dRing.position.set(sx * (rHost + 0.010 * S), yy - 0.006 * S, 0);
      dRing.rotation.y = Math.PI * 0.5;
      animGroup.add(dRing);
    }
  }
  patchGeo.dispose();
  dRingGeo.dispose();

  // 8. Rear Haul Handle (Lower-Back Base Grab Loop for Back-3/4 Polish)
  const haulY = L.baseH + (L.throatY - L.baseH) * 0.16;
  const rHaul = evalBodyR(haulY);
  const haulPts = [
    [-0.065 * S, haulY, -(rHaul - 0.008 * S)],
    [-0.045 * S, haulY, -(rHaul + 0.028 * S)],
    [0, haulY, -(rHaul + 0.036 * S)],
    [0.045 * S, haulY, -(rHaul + 0.028 * S)],
    [0.065 * S, haulY, -(rHaul - 0.008 * S)]
  ];
  const haulGeo = makeTaperedTube(haulPts, 0.012 * S, 16, 8, { profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0] });
  const haulHandle = markNamedPart(makeMesh('drybag_rear_haul_handle', haulGeo, matWebbing));
  animGroup.add(haulHandle);
  haulGeo.dispose();

  // 9. Structure Knob: Shoulder Strap Configurations ('single_sling' | 'dual_backpack' | 'grab_only')
  if (strapConfig === 'single_sling') {
    const rTop = evalBodyR(dUpperY);
    const rMid = evalBodyR((dUpperY + dLowerY) * 0.5);
    const rBot = evalBodyR(dLowerY);
    const slingPts = [
      [-(rTop + 0.012 * S), dUpperY - 0.010 * S, -0.010 * S],
      [-(rTop + 0.055 * S), dUpperY - 0.050 * S, -0.095 * S],
      [-0.055 * S, (dUpperY + dLowerY) * 0.56, -(rMid + 0.095 * S)],
      [0.065 * S, (dUpperY + dLowerY) * 0.40, -(rMid + 0.088 * S)],
      [rBot + 0.052 * S, dLowerY + 0.055 * S, -0.085 * S],
      [rBot + 0.012 * S, dLowerY - 0.008 * S, -0.010 * S]
    ];
    const slingGeo = makeTaperedTube(slingPts, 0.016 * S, 24, 8, { profile: 'strap', aspect: 0.34, normalHint: [0, 0, -1] });
    const slingMesh = markNamedPart(makeMesh('drybag_shoulder_sling', slingGeo, matWebbing));
    animGroup.add(slingMesh);
    slingGeo.dispose();

    const padGeo = makeRoundedBox(0.056 * S, 0.165 * S, 0.024 * S, 0.009 * S, 2, 2.3);
    const padMesh = markNamedPart(makeMesh('drybag_sling_pad', padGeo, matRubber));
    padMesh.position.set(0.005 * S, (dUpperY + dLowerY) * 0.48, -(rMid + 0.092 * S));
    padMesh.rotation.set(0.06, 0.0, -0.58);
    animGroup.add(padMesh);
    padGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.036 * S, 0.016 * S, 0.005 * S, 1, 2.6));
    const claspTop = makeMesh('drybag_sling_clasp_r', claspGeo, matHardware);
    claspTop.position.set(-(rTop + 0.016 * S), dUpperY - 0.024 * S, -0.014 * S);
    animGroup.add(claspTop);
    const claspBot = makeMesh('drybag_sling_clasp_l', claspGeo, matHardware);
    claspBot.position.set(rBot + 0.016 * S, dLowerY + 0.012 * S, -0.014 * S);
    animGroup.add(claspBot);
    claspGeo.dispose();
  } else if (strapConfig === 'dual_backpack') {
    const bpTopY = L.throatY - 0.105 * S;
    const bpMidY = L.baseH + (L.throatY - L.baseH) * 0.46;
    const bpBotY = dLowerY + 0.015 * S;
    const rBpTop = evalBodyR(bpTopY);
    const rBpMid = evalBodyR(bpMidY);
    const rBpBot = evalBodyR(bpBotY);

    const lumbarGeo = makeRoundedBox(0.185 * S, (bpTopY - bpBotY) * 0.72, 0.026 * S, 0.012 * S, 2, 2.3);
    const lumbarMesh = markNamedPart(makeMesh('drybag_back_lumbar_pad', lumbarGeo, matRubber));
    lumbarMesh.position.set(0, bpMidY, -(rBpMid - 0.004 * S));
    animGroup.add(lumbarMesh);
    lumbarGeo.dispose();

    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const spPts = [
        [sx * 0.055 * S, bpTopY, -(rBpTop - 0.006 * S)],
        [sx * 0.085 * S, bpTopY - 0.045 * S, -(rBpTop + 0.068 * S)],
        [sx * 0.095 * S, bpMidY, -(rBpMid + 0.084 * S)],
        [sx * 0.105 * S, bpBotY + 0.050 * S, -(rBpBot + 0.056 * S)],
        [sx * 0.088 * S, bpBotY, -(rBpBot - 0.006 * S)]
      ];
      const spGeo = makeTaperedTube(spPts, 0.024 * S, 20, 8, { profile: 'strap', aspect: 0.36, normalHint: [0, 0, -1] });
      const spMesh = markNamedPart(makeMesh(`drybag_backpack_strap_${side}`, spGeo, matWebbing));
      animGroup.add(spMesh);
      spGeo.dispose();
    }

    const sternumPts = [
      [-0.092 * S, bpMidY + 0.045 * S, -(rBpMid + 0.080 * S)],
      [0, bpMidY + 0.045 * S, -(rBpMid + 0.092 * S)],
      [0.092 * S, bpMidY + 0.045 * S, -(rBpMid + 0.080 * S)]
    ];
    const sternumGeo = makeTaperedTube(sternumPts, 0.011 * S, 10, 6, { profile: 'strap', aspect: 0.42, normalHint: [0, 0, -1] });
    const sternum = makeMesh('drybag_sternum_strap', sternumGeo, matWebbing);
    animGroup.add(sternum);
    sternumGeo.dispose();

    const stBuckleGeo = makeRoundedBox(0.036 * S, 0.024 * S, 0.016 * S, 0.005 * S, 1, 2.5);
    const stBuckle = makeMesh('drybag_sternum_buckle', stBuckleGeo, matBuckle);
    stBuckle.position.set(0, bpMidY + 0.045 * S, -(rBpMid + 0.094 * S));
    animGroup.add(stBuckle);
    stBuckleGeo.dispose();
  } else {
    const rearGripY = L.baseH + (L.throatY - L.baseH) * 0.50;
    const rRearGrip = evalBodyR(rearGripY);
    const rearGripPts = [
      [0, rearGripY + 0.075 * S, -(rRearGrip - 0.008 * S)],
      [0, rearGripY + 0.042 * S, -(rRearGrip + 0.032 * S)],
      [0, rearGripY - 0.042 * S, -(rRearGrip + 0.032 * S)],
      [0, rearGripY - 0.075 * S, -(rRearGrip - 0.008 * S)]
    ];
    const rearGripGeo = makeTaperedTube(rearGripPts, 0.013 * S, 14, 8, { profile: 'strap', aspect: 0.46, normalHint: [1, 0, 0] });
    const rearGrip = markNamedPart(makeMesh('drybag_rear_vertical_handle', rearGripGeo, matWebbing));
    animGroup.add(rearGrip);
    rearGripGeo.dispose();
  }

  // 10. Interior Packed Dry Gear (Visible inside Hollow Throat when openAmount > 0)
  const towelGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.056 * S, 0.014 * S], [0.054 * S, 0.115 * S], [0.048 * S, 0.128 * S], [0, 0.128 * S]
  ], 16, null, 35);
  const towel = markNamedPart(makeMesh('drybag_interior_towel', towelGeo, matTowel));
  towel.position.set(-0.032 * S, L.throatY - L.cavityDepth + 0.006 * S, 0.015 * S);
  towel.rotation.set(0.08, 0.25, -0.14);
  animGroup.add(towel);
  towelGeo.dispose();

  const pouchGeo = makeRoundedBox(0.088 * S, 0.095 * S, 0.056 * S, 0.018 * S, 2, 2.2);
  const pouch = makeMesh('drybag_interior_pouch', pouchGeo, matRubber);
  pouch.position.set(0.042 * S, L.throatY - L.cavityDepth + 0.052 * S, -0.018 * S);
  pouch.rotation.set(-0.08, -0.30, 0.12);
  animGroup.add(pouch);
  pouchGeo.dispose();

  // 11. Articulated Roll-Top Closure & Side-Release Carry Buckle (lid_pivot)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.32, 0, 0] });
  const rollCenterZ = -L.hingeZ;

  // Lower throat collar seal
  const collarGeo = makeRoundedBox(L.rThroat * 2.02, 0.042 * S, L.rThroat * 1.56, 0.020 * S, 2, 2.3, 0.88);
  const collarMesh = makeMesh('drybag_roll_collar', collarGeo, matTpu);
  collarMesh.position.set(0, 0.014 * S, rollCenterZ);
  lidOffset.add(collarMesh);
  collarGeo.dispose();

  // Main 3-fold horizontal roll-top bar
  const rollBarGeo = makeRoundedBox(L.rollW, L.rollH, L.rollD, 0.026 * S, 2, 2.25);
  const rollBar = markNamedPart(makeMesh('drybag_roll_top_bar', rollBarGeo, matTpu));
  rollBar.position.set(0, 0.046 * S, rollCenterZ);
  lidOffset.add(rollBar);
  rollBarGeo.dispose();

  // Stiffener Hypalon webbing band wrapped horizontally along the roll bar
  const stiffenerGeo = makeRoundedBox(L.rollW * 0.96, L.rollH * 0.44, L.rollD + 0.009 * S, 0.008 * S, 2, 2.4);
  const stiffener = makeMesh('drybag_roll_stiffener_band', stiffenerGeo, matWebbing);
  stiffener.position.set(0, 0.056 * S, rollCenterZ);
  lidOffset.add(stiffener);
  stiffenerGeo.dispose();

  // Twin side-arch webbing straps curving up to the center Side-Release Buckle
  const buckleY = 0.046 * S + L.rollH * 0.5 + L.archH;
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const endTabGeo = makeRoundedBox(0.026 * S, L.rollH * 0.72, L.rollD * 0.68, 0.007 * S, 1, 2.5);
    const endTab = makeMesh(`drybag_roll_tab_${side}`, endTabGeo, matRubber);
    endTab.position.set(sx * (L.rollW * 0.5 - 0.006 * S), 0.052 * S, rollCenterZ);
    lidOffset.add(endTab);
    endTabGeo.dispose();

    const archPts = [
      [sx * (L.rollW * 0.5 - 0.004 * S), 0.056 * S, rollCenterZ],
      [sx * (L.rollW * 0.44), 0.056 * S + L.archH * 0.66, rollCenterZ],
      [sx * (L.rollW * 0.24), buckleY + 0.004 * S, rollCenterZ],
      [sx * 0.024 * S, buckleY, rollCenterZ]
    ];
    const archGeo = makeTaperedTube(archPts, 0.015 * S, 16, 8, { profile: 'strap', aspect: 0.36, normalHint: [0, 0, 1] });
    const archStrap = makeMesh(`drybag_top_strap_${side}`, archGeo, matWebbing);
    lidOffset.add(archStrap);
    archGeo.dispose();
  }

  // Chunky Center Side-Release Buckle (Female Housing + Male Prongs + Release Tabs)
  const buckleHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.036 * S, 0.026 * S, 0.007 * S, 2, 2.5));
  const buckleHousing = markNamedPart(makeMesh('drybag_top_buckle', buckleHousingGeo, matBuckle));
  buckleHousing.position.set(0, buckleY, rollCenterZ);
  lidOffset.add(buckleHousing);
  buckleHousingGeo.dispose();

  const tabBtnGeo = makeRoundedBox(0.018 * S, 0.012 * S, 0.032 * S, 0.004 * S, 1, 2.4);
  for (const [side, sz] of [['f', 1], ['b', -1]]) {
    const btn = makeMesh(`drybag_buckle_release_${side}`, tabBtnGeo, matTpu);
    btn.position.set(0.006 * S, buckleY, rollCenterZ + sz * 0.004 * S);
    lidOffset.add(btn);
  }
  tabBtnGeo.dispose();

  const bucklePinGeo = makeRoundedBox(0.088 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  const bucklePin = makeMesh('drybag_buckle_crossbar', bucklePinGeo, matHardware);
  bucklePin.position.set(0, buckleY, rollCenterZ);
  lidOffset.add(bucklePin);
  bucklePinGeo.dispose();

  // 12. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.throatY - L.cavityDepth * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, buckleY + 0.020 * S, rollCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_drybag_body',
    type: 'capsule',
    axis: 'y',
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