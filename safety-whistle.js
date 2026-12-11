// Asset: safety_whistle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'safety_whistle',
  name: 'Emergency Safety Whistle',
  pack: 'loot_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.30,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'emergency_signal', 'survival_gear'],
  sceneTags: ['whistle', 'safety', 'emergency', 'rescue', 'survival', 'loot', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rescue_orange',
      options: ['rescue_orange', 'marine_yellow', 'tactical_titanium']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyLength: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.44,
      step: 0.04
    },
    hasLanyard: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideChambers: {
      type: 'boolean',
      group: 'structure',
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Rescue Safety Whistle',
      values: { colorway: 'rescue_orange', accentColor: '', bodyLength: 0.36, hasLanyard: true, hasSideChambers: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket Micro Whistle',
      values: { colorway: 'tactical_titanium', accentColor: '', bodyLength: 0.28, hasLanyard: false, hasSideChambers: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Expedition Turbo Whistle',
      values: { colorway: 'marine_yellow', accentColor: '', bodyLength: 0.44, hasLanyard: true, hasSideChambers: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Beacon Whistle',
      values: { colorway: 'rescue_orange', accentColor: '#00E5FF', bodyLength: 0.36, hasLanyard: true, hasSideChambers: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Titanium Turbo',
      values: { colorway: 'tactical_titanium', accentColor: '#FF9E2C', bodyLength: 0.40, hasLanyard: false, hasSideChambers: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'survival_compass_pickup',
    'emergency_signal_flare',
    'tactical_first_aid_pouch',
    'outdoor_hand_flashlight'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeRecessedPanel, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rescue_orange', 'marine_yellow', 'tactical_titanium'], 'rescue_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyLength = clamp(options.bodyLength, 0.28, 0.44, 0.36);
  const hasLanyard = options.hasLanyard !== undefined ? Boolean(options.hasLanyard) : true;
  const hasSideChambers = options.hasSideChambers !== undefined ? Boolean(options.hasSideChambers) : false;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyLength, hasLanyard, hasSideChambers, nightMode, scale: S
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    rescue_orange: {
      body: '#F26419',
      grip: '#2B303A',
      metal: '#B8C4D0',
      cord: '#232830',
      glow: '#A8FF3E',
      badgeBg: '#1F242D',
      badgeFg: '#FFF6E5'
    },
    marine_yellow: {
      body: '#F4C430',
      grip: '#26323D',
      metal: '#D4A24C',
      cord: '#1E3A5F',
      glow: '#00E5FF',
      badgeBg: '#172536',
      badgeFg: '#FFF6E5'
    },
    tactical_titanium: {
      body: '#6E7885',
      grip: '#252930',
      metal: '#C8D3DF',
      cord: '#3B424D',
      glow: '#FF9E2C',
      badgeBg: '#1C2026',
      badgeFg: '#E2E8F0'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.rescue_orange;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rDrum = 0.094 * S;
  const drumHalfW = 0.072 * S;
  const skidH = 0.022 * S;
  const drumY = rDrum + 0.010 * S;
  const drumZ = -0.045 * S;
  const mouthLen = Math.max(0.14 * S, bodyLength * S - rDrum * 1.45);
  const mouthW = drumHalfW * 1.44;
  const mouthTipZ = drumZ + rDrum + mouthLen;
  const rDisc = rDrum * 0.62;
  const rRing = 0.028 * S;
  const lugTipZ = drumZ - rDrum - 0.032 * S;

  const L = strictLayout({
    S,
    rDrum,
    drumHalfW,
    skidH,
    drumY,
    drumZ,
    mouthLen,
    mouthW,
    mouthTipZ,
    rDisc,
    rRing,
    lugTipZ,
    hasLanyard,
    hasSideChambers
  });

  const matBody = makeMat('mat_whistle_body', 'primary_surface', {
    color: pal.body,
    roughness: colorway === 'tactical_titanium' ? 0.34 : 0.38,
    metalness: colorway === 'tactical_titanium' ? 0.46 : 0.08,
    hdrClearcoat: colorway === 'tactical_titanium' ? 0.25 : 0.60,
    hdrClearcoatRoughness: 0.22
  });
  const matGrip = makeMat('mat_whistle_grip', 'secondary_trim', {
    color: pal.grip,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_whistle_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matCord = makeMat('mat_whistle_cord', 'cloth_accent', {
    color: pal.cord,
    roughness: 0.82,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matPea = makeMat('mat_whistle_pea', 'wood_natural', {
    color: '#A97848',
    roughness: 0.84,
    metalness: 0.0,
    microKind: 'cork'
  });
  const matGlow = makeMat('mat_whistle_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.06,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rescue_orange;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_whistle_body) {
      matByName.mat_whistle_body.color.set(p.body);
      setBasePbr(matByName.mat_whistle_body, {
        roughness: applied.colorway === 'tactical_titanium' ? 0.34 : 0.38,
        metalness: applied.colorway === 'tactical_titanium' ? 0.46 : 0.08
      });
    }
    if (matByName.mat_whistle_grip) matByName.mat_whistle_grip.color.set(p.grip);
    if (matByName.mat_whistle_metal) matByName.mat_whistle_metal.color.set(p.metal);
    if (matByName.mat_whistle_cord) matByName.mat_whistle_cord.color.set(p.cord);
    if (matByName.mat_whistle_glow) {
      matByName.mat_whistle_glow.color.set(g);
      setDayEmissive(matByName.mat_whistle_glow, g, 0.24);
      setNightEmissive(matByName.mat_whistle_glow, g, 1.45);
    }
  });

  // 1. Primary acoustic drum chamber (axis along X)
  const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -L.drumHalfW],
    [L.rDrum * 0.72, -L.drumHalfW],
    [L.rDrum * 0.92, -L.drumHalfW * 0.86],
    [L.rDrum, -L.drumHalfW * 0.56],
    [L.rDrum, L.drumHalfW * 0.56],
    [L.rDrum * 0.92, L.drumHalfW * 0.86],
    [L.rDrum * 0.72, L.drumHalfW],
    [0, L.drumHalfW]
  ], 24));
  const drumMesh = markNamedPart(makeMesh('whistle_drum_body', drumGeo, matBody));
  drumMesh.rotation.z = -Math.PI * 0.5;
  drumMesh.position.set(0, L.drumY, L.drumZ);
  animGroup.add(drumMesh);
  drumGeo.dispose();

  // Bottom rubber anti-roll skid pad seated cleanly at y = 0
  const skidGeo = makeRoundedBox(L.drumHalfW * 1.42, L.skidH, L.rDrum * 1.12, 0.006 * S, 2, 2.4);
  const skidMesh = markNamedPart(makeMesh('whistle_belly_skid', skidGeo, matGrip));
  skidMesh.position.set(0, L.skidH * 0.5, L.drumZ + 0.004 * S);
  animGroup.add(skidMesh);
  skidGeo.dispose();

  // 2. Sculpted tapered mouthpiece & upper air duct (sweeping forward to +Z)
  const mouthPts = [
    [L.drumZ - 0.01 * S, L.drumY + L.rDrum * 0.88],
    [L.drumZ + L.rDrum * 0.75, L.drumY + L.rDrum * 0.86],
    [L.mouthTipZ - 0.022 * S, L.drumY + L.rDrum * 0.72],
    [L.mouthTipZ, L.drumY + L.rDrum * 0.78],
    [L.mouthTipZ + 0.012 * S, L.drumY + L.rDrum * 0.54],
    [L.mouthTipZ, L.drumY + L.rDrum * 0.30],
    [L.mouthTipZ - 0.024 * S, L.drumY + L.rDrum * 0.35],
    [L.drumZ + L.rDrum * 0.86, L.drumY + L.rDrum * 0.14],
    [L.drumZ - 0.01 * S, L.drumY + L.rDrum * 0.10]
  ];
  const mouthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(mouthPts, L.mouthW, 0.009 * S, {
    axis: 'x',
    cornerRadius: 0.010 * S,
    bevelSegments: 2
  }));
  const mouthMesh = markNamedPart(makeMesh('whistle_mouthpiece_duct', mouthGeo, matBody));
  animGroup.add(mouthMesh);
  mouthGeo.dispose();

  // Matte rubber bite-guard collar around the front mouthpiece tip
  const biteGuardGeo = makeRoundedBox(L.mouthW + 0.014 * S, L.rDrum * 0.56, 0.044 * S, 0.010 * S, 2, 2.5);
  const biteGuardMesh = markNamedPart(makeMesh('whistle_bite_guard', biteGuardGeo, matGrip));
  biteGuardMesh.position.set(0, L.drumY + L.rDrum * 0.54, L.mouthTipZ - 0.018 * S);
  animGroup.add(biteGuardMesh);
  biteGuardGeo.dispose();

  // Tactile grip ribs along the mouthpiece body
  const ribGeo = makeRoundedBox(L.mouthW + 0.012 * S, 0.016 * S, 0.014 * S, 0.004 * S, 2, 2.4);
  for (let i = 0; i < 3; i++) {
    const zPos = L.mouthTipZ - (0.062 + i * 0.024) * S;
    const rib = makeMesh(`whistle_grip_rib_${i + 1}`, ribGeo, matGrip);
    rib.position.set(0, L.drumY + L.rDrum * 0.50, zPos);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // 3. Recessed fipple sound window + labium splitter blade + internal cork pea
  const fippleZ = L.drumZ + L.rDrum * 0.58;
  const fippleY = L.drumY + L.rDrum * 0.80;
  const fippleGeo = makeRecessedPanel(L.mouthW * 0.72, 0.036 * S, 0.068 * S, 0.011 * S, 0.025 * S, 0.004 * S, { upAxis: '+y' });
  const fippleMesh = markNamedPart(makeMesh('whistle_fipple_window', fippleGeo, matGrip));
  fippleMesh.position.set(0, fippleY, fippleZ);
  animGroup.add(fippleMesh);
  fippleGeo.dispose();

  const labiumGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mouthW * 0.62, 0.010 * S, 0.016 * S, 0.003 * S, 2, 2.6));
  const labiumMesh = makeMesh('whistle_labium_blade', labiumGeo, matMetal);
  labiumMesh.position.set(0, fippleY + 0.015 * S, fippleZ + 0.024 * S);
  labiumMesh.rotation.x = 0.24;
  animGroup.add(labiumMesh);
  labiumGeo.dispose();

  const peaGeo = makeSmoothBlob(0.019 * S, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.5, seed: 11 });
  const peaMesh = markNamedPart(makeMesh('whistle_acoustic_pea', peaGeo, matPea));
  peaMesh.position.set(0.004 * S, fippleY + 0.006 * S, fippleZ - 0.006 * S);
  animGroup.add(peaMesh);
  peaGeo.dispose();

  // 4. Side medallion bezels, discs & circular 256px rescue decals
  const matEmblemDecal = makeCanvasDecal('mat_whistle_emblem_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.body;
    ctx2d.fillRect(cx - 16, cy - 52, 32, 104);
    ctx2d.fillRect(cx - 52, cy - 16, 104, 32);

    ctx2d.fillStyle = pal.badgeFg;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('120dB', cx, cy + 72, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.15 });

  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rDisc * 0.88, 0],
    [L.rDisc * 1.14, 0],
    [L.rDisc * 1.14, 0.012 * S],
    [L.rDisc * 0.92, 0.016 * S],
    [L.rDisc * 0.88, 0.012 * S]
  ], 20));
  const discGeo = makeLatheProfile([
    [0, 0],
    [L.rDisc * 0.90, 0],
    [L.rDisc * 0.90, 0.011 * S],
    [0, 0.011 * S]
  ], 20);
  const stripGeo = makeRoundedBox(0.014 * S, 0.018 * S, 0.064 * S, 0.004 * S, 2, 2.4);
  const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';

    const bezel = makeMesh(`whistle_side_bezel_${sideTag}`, bezelGeo, matMetal);
    bezel.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    bezel.position.set(sx * (L.drumHalfW - 0.003 * S), L.drumY, L.drumZ);
    animGroup.add(bezel);

    const disc = makeMesh(`whistle_side_disc_${sideTag}`, discGeo, matGrip);
    disc.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    disc.position.set(sx * (L.drumHalfW - 0.002 * S), L.drumY, L.drumZ);
    animGroup.add(disc);

    mountSurfaceDecal(`whistle_emblem_${sideTag}`, disc, matEmblemDecal, [L.rDisc * 1.68, L.rDisc * 1.68], {
      face: sx > 0 ? '+x' : '-x',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const glowStrip = makeMesh(`whistle_luminous_strip_${sideTag}`, stripGeo, matGlow, false);
    glowStrip.position.set(sx * (L.mouthW * 0.5 + 0.003 * S), L.drumY + L.rDrum * 0.72, L.drumZ + L.rDrum * 0.88);
    animGroup.add(glowStrip);

    for (const sz of [-1, 1]) {
      const rivet = makeMesh(`whistle_rivet_${sideTag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
      rivet.position.set(sx * (L.drumHalfW + 0.008 * S), L.drumY + sz * (L.rDisc * 1.02), L.drumZ + 0.008 * S);
      animGroup.add(rivet);
    }
  }
  bezelGeo.dispose();
  discGeo.dispose();
  stripGeo.dispose();
  rivetGeo.dispose();

  // Top photoluminescent beacon bar behind the fipple window
  const beaconGeo = makeRoundedBox(L.mouthW * 0.56, 0.012 * S, 0.022 * S, 0.004 * S, 2, 2.4);
  const beaconMesh = makeMesh('whistle_top_beacon', beaconGeo, matGlow, false);
  beaconMesh.position.set(0, L.drumY + L.rDrum + 0.002 * S, L.drumZ - 0.012 * S);
  animGroup.add(beaconMesh);
  beaconGeo.dispose();

  // 5. Rear lanyard lug, eyelet grommet & metal split ring
  const lugPts = [
    [L.drumZ - L.rDrum * 0.72, L.drumY + 0.026 * S],
    [L.lugTipZ, L.drumY + 0.022 * S],
    [L.lugTipZ - 0.010 * S, L.drumY],
    [L.lugTipZ, L.drumY - 0.022 * S],
    [L.drumZ - L.rDrum * 0.72, L.drumY - 0.026 * S]
  ];
  const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lugPts, 0.036 * S, 0.005 * S, {
    axis: 'x',
    cornerRadius: 0.006 * S,
    bevelSegments: 2
  }));
  const lugMesh = markNamedPart(makeMesh('whistle_rear_lug', lugGeo, matBody));
  animGroup.add(lugMesh);
  lugGeo.dispose();

  const grommetGeo = new THREE.TorusGeometry(0.013 * S, 0.005 * S, 8, 14);
  const grommetMesh = makeMesh('whistle_lug_grommet', grommetGeo, matMetal);
  grommetMesh.rotation.y = Math.PI * 0.5;
  grommetMesh.position.set(0, L.drumY, L.lugTipZ + 0.006 * S);
  animGroup.add(grommetMesh);
  grommetGeo.dispose();

  const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0055 * S, 8, 18);
  const ringMesh = markNamedPart(makeMesh('whistle_split_ring', ringGeo, matMetal));
  ringMesh.rotation.x = Math.PI * 0.5;
  ringMesh.position.set(0, L.drumY, L.lugTipZ - L.rRing * 0.72);
  animGroup.add(ringMesh);
  ringGeo.dispose();

  // 6. Optional twin turbo resonance chambers flanking the mouthpiece
  if (L.hasSideChambers) {
    const turboLen = L.mouthLen * 0.64;
    const rTurbo = 0.024 * S;
    const turboGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -turboLen * 0.5],
      [rTurbo * 0.78, -turboLen * 0.5],
      [rTurbo, -turboLen * 0.36],
      [rTurbo, turboLen * 0.36],
      [rTurbo * 0.84, turboLen * 0.5],
      [0, turboLen * 0.5]
    ], 14));
    const capGeo = makeRoundedBox(0.026 * S, 0.028 * S, 0.016 * S, 0.005 * S, 2, 2.5);
    const strutGeo = makeRoundedBox(0.024 * S, 0.018 * S, 0.026 * S, 0.004 * S, 2, 2.4);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const tx = sx * (L.mouthW * 0.5 + rTurbo + 0.008 * S);
      const ty = L.drumY + L.rDrum * 0.50;
      const tz = L.drumZ + L.rDrum + turboLen * 0.38;

      const turbo = markNamedPart(makeMesh(`whistle_turbo_chamber_${sideTag}`, turboGeo, matBody));
      turbo.rotation.x = Math.PI * 0.5;
      turbo.position.set(tx, ty, tz);
      animGroup.add(turbo);

      const cap = makeMesh(`whistle_turbo_cap_${sideTag}`, capGeo, matMetal);
      cap.position.set(tx, ty, tz + turboLen * 0.50);
      animGroup.add(cap);

      const strut = makeMesh(`whistle_turbo_bracket_${sideTag}`, strutGeo, matGrip);
      strut.position.set(sx * (L.mouthW * 0.5 + 0.006 * S), ty, tz);
      animGroup.add(strut);
    }
    turboGeo.dispose();
    capGeo.dispose();
    strutGeo.dispose();
  }

  // 7. Optional braided paracord lanyard loop, swivel clasp & cord lock
  if (L.hasLanyard) {
    const claspZ = L.lugTipZ - L.rRing * 1.55;
    const claspBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.020 * S, 0.036 * S, 0.006 * S, 2, 2.5));
    const claspBody = markNamedPart(makeMesh('whistle_swivel_clasp', claspBodyGeo, matMetal));
    claspBody.position.set(0, L.drumY - 0.006 * S, claspZ);
    animGroup.add(claspBody);
    claspBodyGeo.dispose();

    const cordPts = [
      [0, L.drumY - 0.008 * S, claspZ - 0.014 * S],
      [0.036 * S, L.drumY * 0.58, claspZ - 0.068 * S],
      [0.088 * S, 0.018 * S, claspZ - 0.118 * S],
      [0.056 * S, 0.014 * S, claspZ - 0.186 * S],
      [0, 0.014 * S, claspZ - 0.206 * S],
      [-0.060 * S, 0.014 * S, claspZ - 0.180 * S],
      [-0.086 * S, 0.018 * S, claspZ - 0.112 * S],
      [-0.036 * S, L.drumY * 0.58, claspZ - 0.064 * S],
      [0, L.drumY - 0.008 * S, claspZ - 0.014 * S]
    ];
    const cordGeo = makeTaperedTube(cordPts, 0.010 * S, 28, 8, { profile: 'round' });
    const cordMesh = markNamedPart(makeMesh('whistle_lanyard_cord', cordGeo, matCord));
    animGroup.add(cordMesh);
    cordGeo.dispose();

    const lockGeo = makeRoundedBox(0.038 * S, 0.028 * S, 0.030 * S, 0.007 * S, 2, 2.4);
    const lockMesh = markNamedPart(makeMesh('whistle_cord_lock', lockGeo, matGrip));
    lockMesh.position.set(0, L.drumY * 0.64, claspZ - 0.056 * S);
    animGroup.add(lockMesh);
    lockGeo.dispose();

    const btnGeo = makeRoundedBox(0.018 * S, 0.014 * S, 0.014 * S, 0.004 * S, 2, 2.4);
    const btnMesh = makeMesh('whistle_cord_lock_btn', btnGeo, matBody);
    btnMesh.position.set(0, L.drumY * 0.64 + 0.014 * S, claspZ - 0.056 * S);
    animGroup.add(btnMesh);
    btnGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.drumY, L.drumZ + 0.05 * S], [0, 0, 0], {
    provides: 'pickup'
  });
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