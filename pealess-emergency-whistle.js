// Asset: pealess_emergency_whistle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Dual-chamber pealess rescue whistle with TPE bite-grip, fipple labium windows, stainless PFD clip, and skinned paracord lanyard.

export const meta = {
  id: 'pealess_emergency_whistle',
  name: 'Pealess Emergency Whistle',
  pack: 'loot_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'survival_tool', 'customizable_colorway'],
  sceneTags: ['whistle', 'emergency', 'rescue', 'survival', 'outdoor', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center of mass anchor for handheld equipping or inventory pickup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_orange',
      options: ['safety_orange', 'rescue_lime', 'tactical_titanium']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyLength: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.36,
      max: 0.54,
      step: 0.02
    },
    hasBeltClip: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasLanyard: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Safety Orange Rescue',
      values: { colorway: 'safety_orange', accentColor: '', bodyLength: 0.44, hasBeltClip: true, hasLanyard: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Titanium Whistle',
      values: { colorway: 'tactical_titanium', accentColor: '', bodyLength: 0.36, hasBeltClip: false, hasLanyard: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Expedition Lime Kit',
      values: { colorway: 'rescue_lime', accentColor: '', bodyLength: 0.54, hasBeltClip: true, hasLanyard: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Beacon Locator',
      values: { colorway: 'safety_orange', accentColor: '#00E5FF', bodyLength: 0.46, hasBeltClip: true, hasLanyard: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Ultralight Lanyard Only',
      values: { colorway: 'rescue_lime', accentColor: '#FF9E2C', bodyLength: 0.42, hasBeltClip: false, hasLanyard: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'pocket_signal_mirror',
    'waterproof_match_case',
    'brass_field_compass',
    'emergency_glow_stick'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile, makeMat, makeMesh,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeSkinnedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_orange', 'rescue_lime', 'tactical_titanium'], 'safety_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyLength = clamp(options.bodyLength, 0.36, 0.54, 0.44);
  const hasBeltClip = options.hasBeltClip !== undefined ? Boolean(options.hasBeltClip) : true;
  const hasLanyard = options.hasLanyard !== undefined ? Boolean(options.hasLanyard) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyLength, hasBeltClip, hasLanyard, nightMode, scale: scaleVal
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity: 'rare'
  });

  const PALETTES = {
    safety_orange:     { body: '#F05A1A', rubber: '#282D36', chamber: '#1A1E26', steel: '#C4D0DC', cord: '#E8A825', glow: '#39FF88' },
    rescue_lime:       { body: '#8CD628', rubber: '#232A30', chamber: '#181D22', steel: '#C8D3DF', cord: '#F05A1A', glow: '#00E5FF' },
    tactical_titanium: { body: '#637080', rubber: '#1F232B', chamber: '#14171D', steel: '#D0D8E2', cord: '#C93B4B', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_orange;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyLen = bodyLength * S;
  const halfL = bodyLen * 0.5;
  const bodyW = 0.148 * S;
  const bodyH = 0.102 * S;
  const bevel = 0.012 * S;
  const mouthZ = halfL;
  const tailZ = -halfL;
  const chamberZ = 0.012 * S;
  const rRing = 0.030 * S;
  const rCord = 0.0095 * S;
  const rRivet = 0.0065 * S;
  const rPip = 0.0055 * S;

  const L = strictLayout({
    S, bodyLen, halfL, bodyW, bodyH, bevel, mouthZ, tailZ, chamberZ,
    rRing, rCord, rRivet, rPip, hasBeltClip, hasLanyard
  });

  const matBody = makeMat('mat_whistle_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.04, hdrClearcoat: 0.45, surfaceFinish: 'satin'
  });
  const matRubber = makeMat('mat_whistle_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
  });
  const matChamber = makeMat('mat_whistle_chamber', 'secondary_trim', {
    color: pal.chamber, roughness: 0.78, metalness: 0.04
  });
  const matSteel = makeMat('mat_whistle_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matCord = makeMat('mat_whistle_cord', 'cloth_accent', {
    color: pal.cord, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_whistle_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_orange;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_whistle_body) matByName.mat_whistle_body.color.set(p.body);
    if (matByName.mat_whistle_rubber) matByName.mat_whistle_rubber.color.set(p.rubber);
    if (matByName.mat_whistle_chamber) matByName.mat_whistle_chamber.color.set(p.chamber);
    if (matByName.mat_whistle_steel) matByName.mat_whistle_steel.color.set(p.steel);
    if (matByName.mat_whistle_cord) matByName.mat_whistle_cord.color.set(p.cord);
    if (matByName.mat_whistle_glow) {
      matByName.mat_whistle_glow.color.set(gHex);
      setDayEmissive(matByName.mat_whistle_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_whistle_glow, gHex, 1.40);
    }
  });

  // Primary: Pealess dual-chamber wedge silhouette extruded along X (u -> +Z, v -> +Y)
  const bodyProfile = [
    [L.tailZ + 0.022 * S, L.bevel],
    [L.mouthZ - 0.016 * S, L.bevel],
    [L.mouthZ, 0.024 * S],
    [L.mouthZ, 0.056 * S],
    [L.mouthZ - 0.088 * S, 0.068 * S],
    [0.072 * S, L.bodyH - L.bevel],
    [L.tailZ + 0.048 * S, L.bodyH - L.bevel],
    [L.tailZ + 0.012 * S, L.bodyH * 0.66],
    [L.tailZ, L.bodyH * 0.44],
    [L.tailZ + 0.008 * S, L.bodyH * 0.22]
  ];
  const bodyGeo = makeBeveledExtrude(bodyProfile, L.bodyW - L.bevel * 2, L.bevel, {
    axis: 'x', cornerRadius: 0.010 * S, cornerSegments: 3, bevelSegments: 2, smoothBevel: true
  });
  const bodyMesh = markNamedPart(makeMesh('whistle_main_body', bodyGeo, matBody));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Bottom rubber wear-skids for crisp floor contact
  const skidGeo = makeRoundedBox(0.022 * S, 0.008 * S, L.bodyLen * 0.56, 0.003 * S, 2, 2.3);
  for (const sx of [-1, 1]) {
    const skid = makeMesh(`whistle_belly_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matRubber);
    skid.position.set(sx * L.bodyW * 0.28, 0.004 * S, -0.010 * S);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  // Secondary: Cushioned TPE mouthpiece bite-grip collar + tactile bite ribs + recessed blow intake
  const biteLen = 0.076 * S;
  const biteZ = L.mouthZ - biteLen * 0.5 - 0.008 * S;
  const biteGeo = makeRoundedBox(L.bodyW + 0.012 * S, 0.052 * S, biteLen, 0.011 * S, 2, 2.4);
  const biteMesh = markNamedPart(makeMesh('whistle_mouthpiece_grip', biteGeo, matRubber));
  biteMesh.position.set(0, 0.039 * S, biteZ);
  animGroup.add(biteMesh);
  biteGeo.dispose();

  const biteRibGeo = makeRoundedBox(L.bodyW * 0.84, 0.008 * S, 0.009 * S, 0.003 * S, 1, 2.3);
  for (let i = 0; i < 3; i++) {
    const rz = biteZ - 0.020 * S + i * 0.020 * S;
    const ribTop = makeMesh(`whistle_bite_rib_top_${i + 1}`, biteRibGeo, matRubber);
    ribTop.position.set(0, 0.064 * S, rz);
    animGroup.add(ribTop);
  }
  biteRibGeo.dispose();

  const intakeGeo = makeRecessedPanel(L.bodyW * 0.72, 0.032 * S, 0.022 * S, 0.007 * S, 0.016 * S, 0.003 * S, { upAxis: '+z' });
  const intakeMesh = markNamedPart(makeMesh('whistle_air_intake', intakeGeo, matChamber));
  intakeMesh.position.set(0, 0.040 * S, L.mouthZ - 0.005 * S);
  animGroup.add(intakeMesh);
  intakeGeo.dispose();

  const intakeSplitGeo = makeRoundedBox(0.010 * S, 0.022 * S, 0.018 * S, 0.002 * S, 1, 2.3);
  const intakeSplit = makeMesh('whistle_intake_splitter', intakeSplitGeo, matBody);
  intakeSplit.position.set(0, 0.040 * S, L.mouthZ - 0.006 * S);
  animGroup.add(intakeSplit);
  intakeSplitGeo.dispose();

  // Secondary: Twin pealess acoustic fipple chambers + angled labium blades + central spine beacon
  const chW = L.bodyW * 0.37;
  const chD = Math.min(0.112 * S, L.bodyLen * 0.27);
  const chGeo = makeRecessedPanel(chW, 0.024 * S, chD, 0.009 * S, 0.019 * S, 0.004 * S, { upAxis: '+y' });
  const labiumGeo = bakeConvexEdgeHighlight(makeRoundedBox(chW * 0.64, 0.007 * S, 0.036 * S, 0.002 * S, 1, 2.3));
  const baffleGeo = makeRoundedBox(chW * 0.60, 0.012 * S, 0.012 * S, 0.002 * S, 1, 2.2);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cx = sx * L.bodyW * 0.22;

    const chamber = markNamedPart(makeMesh(`whistle_fipple_chamber_${tag}`, chGeo, matChamber));
    chamber.position.set(cx, L.bodyH - 0.008 * S, L.chamberZ);
    animGroup.add(chamber);

    const labium = makeMesh(`whistle_labium_blade_${tag}`, labiumGeo, matBody);
    labium.position.set(cx, L.bodyH - 0.006 * S, L.chamberZ + chD * 0.16);
    labium.rotation.x = 0.36;
    animGroup.add(labium);

    const baffle = makeMesh(`whistle_chamber_baffle_${tag}`, baffleGeo, matSteel);
    baffle.position.set(cx, L.bodyH - 0.009 * S, L.chamberZ - chD * 0.22);
    animGroup.add(baffle);
  }
  chGeo.dispose();
  labiumGeo.dispose();
  baffleGeo.dispose();

  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.014 * S, chD + 0.016 * S, 0.004 * S, 2, 2.5));
  const spineMesh = markNamedPart(makeMesh('whistle_center_spine', spineGeo, matSteel));
  spineMesh.position.set(0, L.bodyH + 0.002 * S, L.chamberZ);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const glowBarGeo = makeRoundedBox(0.011 * S, 0.008 * S, chD * 0.84, 0.003 * S, 2, 2.4);
  const glowBar = markNamedPart(makeMesh('whistle_locator_strip', glowBarGeo, matGlow, false));
  glowBar.position.set(0, L.bodyH + 0.008 * S, L.chamberZ);
  animGroup.add(glowBar);
  glowBarGeo.dispose();

  // Top rear rescue spec badge + 120dB / SOS Morse canvas decal
  const badgeZ = L.tailZ + 0.095 * S;
  const badgeW = L.bodyW * 0.72;
  const badgeD = 0.068 * S;
  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(badgeW, 0.010 * S, badgeD, 0.003 * S, 2, 2.5));
  const badgePlate = markNamedPart(makeMesh('whistle_spec_plate', badgeGeo, matRubber));
  badgePlate.position.set(0, L.bodyH - 0.001 * S, badgeZ);
  animGroup.add(badgePlate);
  badgeGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_whistle_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#161B22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F05A1A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('120 dB', w * 0.5, h * 0.36, w - 36);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('SOS ... --- ...', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.12 });
  mountSurfaceDecal('whistle_spec_decal', badgePlate, matSpecDecal, [badgeW * 0.88, badgeD * 0.82], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Side ergonomic finger-grip pads, tactile ribs, acoustic side vents & night locator pips
  const sidePadD = L.bodyLen * 0.38;
  const sidePadGeo = makeRoundedBox(0.016 * S, 0.052 * S, sidePadD, 0.006 * S, 2, 2.4);
  const sideRibGeo = makeRoundedBox(0.010 * S, 0.036 * S, 0.008 * S, 0.003 * S, 1, 2.3);
  const sidePortGeo = makeRoundedBox(0.012 * S, 0.020 * S, 0.026 * S, 0.004 * S, 1, 2.3);
  const pipBezelGeo = new THREE.CylinderGeometry(L.rPip * 1.45, L.rPip * 1.45, 0.008 * S, 8);
  const pipGeo = new THREE.SphereGeometry(L.rPip, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const sideX = sx * (L.bodyW * 0.5 - 0.001 * S);

    const pad = makeMesh(`whistle_side_grip_${tag}`, sidePadGeo, matRubber);
    pad.position.set(sideX, L.bodyH * 0.48, -0.012 * S);
    animGroup.add(pad);

    for (let i = 0; i < 3; i++) {
      const rib = makeMesh(`whistle_side_rib_${tag}_${i + 1}`, sideRibGeo, matRubber);
      rib.position.set(sideX + sx * 0.005 * S, L.bodyH * 0.48, -0.044 * S + i * 0.032 * S);
      animGroup.add(rib);
    }

    const port = makeMesh(`whistle_side_port_${tag}`, sidePortGeo, matChamber);
    port.position.set(sideX + sx * 0.001 * S, L.bodyH * 0.64, L.chamberZ + 0.028 * S);
    animGroup.add(port);

    const bezel = makeMesh(`whistle_pip_bezel_${tag}`, pipBezelGeo, matSteel);
    bezel.rotation.z = Math.PI * 0.5;
    bezel.position.set(sideX + sx * 0.003 * S, L.bodyH * 0.56, L.tailZ + 0.068 * S);
    animGroup.add(bezel);

    const pip = makeMesh(`whistle_locator_pip_${tag}`, pipGeo, matGlow, false);
    pip.position.set(sideX + sx * 0.006 * S, L.bodyH * 0.56, L.tailZ + 0.068 * S);
    animGroup.add(pip);
  }
  sidePadGeo.dispose();
  sideRibGeo.dispose();
  sidePortGeo.dispose();
  pipBezelGeo.dispose();
  pipGeo.dispose();

  // Rear reinforced lanyard eyelet lug, stainless split ring & swivel collar
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.038 * S, 0.042 * S, 0.008 * S, 2, 2.4));
  const lugMesh = markNamedPart(makeMesh('whistle_lanyard_lug', lugGeo, matBody));
  lugMesh.position.set(0, L.bodyH * 0.44, L.tailZ - 0.012 * S);
  animGroup.add(lugMesh);
  lugGeo.dispose();

  const eyeletFlangeGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.044 * S, 10);
  const eyeletFlange = makeMesh('whistle_eyelet_bushing', eyeletFlangeGeo, matSteel);
  eyeletFlange.rotation.z = Math.PI * 0.5;
  eyeletFlange.position.set(0, L.bodyH * 0.44, L.tailZ - 0.020 * S);
  animGroup.add(eyeletFlange);
  eyeletFlangeGeo.dispose();

  const splitRingGeo = new THREE.TorusGeometry(L.rRing, 0.0055 * S, 8, 18);
  const splitRing = markNamedPart(makeMesh('whistle_split_ring', splitRingGeo, matSteel));
  splitRing.rotation.x = Math.PI * 0.5;
  splitRing.position.set(0, L.bodyH * 0.44, L.tailZ - 0.046 * S);
  animGroup.add(splitRing);
  splitRingGeo.dispose();

  const shackleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.014 * S, 0.012 * S], [0.010 * S, 0.024 * S], [0, 0.026 * S]
  ], 10));
  const shackle = makeMesh('whistle_swivel_shackle', shackleGeo, matSteel);
  shackle.rotation.x = -Math.PI * 0.5;
  shackle.position.set(0, L.bodyH * 0.44, L.tailZ - 0.068 * S);
  animGroup.add(shackle);
  shackleGeo.dispose();

  // Optional Structure 1: Asymmetric Stainless PFD / Pocket Belt Clip on -X flank
  if (L.hasBeltClip) {
    const clipX = -(L.bodyW * 0.5);
    const clipMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.042 * S, 0.068 * S, 0.005 * S, 2, 2.5));
    const clipMount = markNamedPart(makeMesh('whistle_clip_mount', clipMountGeo, matSteel));
    clipMount.position.set(clipX - 0.005 * S, L.bodyH * 0.52, -0.065 * S);
    animGroup.add(clipMount);
    clipMountGeo.dispose();

    const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet, 0.012 * S, 6);
    for (const [ri, rz] of [[1, -0.084 * S], [2, -0.046 * S]]) {
      const riv = makeMesh(`whistle_clip_rivet_${ri}`, rivetGeo, matSteel);
      riv.rotation.z = Math.PI * 0.5;
      riv.position.set(clipX - 0.014 * S, L.bodyH * 0.52, rz);
      animGroup.add(riv);
    }
    rivetGeo.dispose();

    const clipPts = [
      [clipX - 0.006 * S, L.bodyH * 0.52, -0.088 * S],
      [clipX - 0.028 * S, L.bodyH * 0.52, -0.072 * S],
      [clipX - 0.032 * S, L.bodyH * 0.50, -0.010 * S],
      [clipX - 0.024 * S, L.bodyH * 0.48, 0.055 * S],
      [clipX - 0.034 * S, L.bodyH * 0.50, 0.095 * S]
    ];
    const clipArmGeo = bakeConvexEdgeHighlight(makeTaperedTube(clipPts, 0.0065 * S, 14, 8, {
      profile: 'strap', aspect: 2.6, widthHint: [0, 1, 0]
    }));
    const clipArm = markNamedPart(makeMesh('whistle_belt_clip', clipArmGeo, matSteel));
    animGroup.add(clipArm);
    clipArmGeo.dispose();
  }

  // Optional Structure 2: Skinned Braided Paracord Lanyard + Barrel Cord-Lock Toggle
  if (L.hasLanyard) {
    const cordStartZ = L.tailZ - 0.078 * S;
    const cordPts = [
      [0, L.bodyH * 0.44, cordStartZ],
      [0.014 * S, 0.030 * S, cordStartZ - 0.055 * S],
      [0.068 * S, 0.018 * S, cordStartZ - 0.118 * S],
      [0.135 * S, 0.018 * S, cordStartZ - 0.105 * S],
      [0.158 * S, 0.018 * S, cordStartZ - 0.035 * S],
      [0.118 * S, 0.018 * S, cordStartZ + 0.030 * S]
    ];
    makeSkinnedTube('whistle_paracord_lanyard', cordPts, L.rCord, matCord, {
      boneCount: 3,
      bonePrefix: 'tassel',
      parent: animGroup,
      pinRoot: true,
      tubularSeg: 18,
      radialSeg: 8
    });

    const toggleGeo = makeLatheProfile([
      [0, 0], [0.016 * S, 0], [0.020 * S, 0.008 * S], [0.020 * S, 0.032 * S],
      [0.016 * S, 0.040 * S], [0, 0.040 * S]
    ], 12);
    const toggle = markNamedPart(makeMesh('whistle_cord_lock', toggleGeo, matRubber));
    toggle.rotation.set(0.28, -0.35, Math.PI * 0.5);
    toggle.position.set(0.024 * S, 0.030 * S, cordStartZ - 0.062 * S);
    animGroup.add(toggle);
    toggleGeo.dispose();

    const plungerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.011 * S, 0], [0.011 * S, 0.014 * S], [0, 0.016 * S]
    ], 10));
    const plunger = makeMesh('whistle_cord_lock_button', plungerGeo, matSteel);
    plunger.position.set(0.024 * S, 0.046 * S, cordStartZ - 0.062 * S);
    animGroup.add(plunger);
    plungerGeo.dispose();

    const claspGeo = makeRoundedBox(0.030 * S, 0.022 * S, 0.044 * S, 0.006 * S, 2, 2.4);
    const clasp = markNamedPart(makeMesh('whistle_breakaway_clasp', claspGeo, matBody));
    clasp.position.set(0.118 * S, 0.020 * S, cordStartZ + 0.030 * S);
    clasp.rotation.y = 0.55;
    animGroup.add(clasp);
    claspGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
  addAutoCollider(animGroup, {
    name: 'col_whistle_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}