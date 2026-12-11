// Asset: spinning_yoyo_disc | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Stylized vinyl-pro butterfly yoyo disc with zeroed Z-axis rotor_pivot, braided string tail, and optional display cradle.

export const meta = {
  id: 'spinning_yoyo_disc',
  name: 'Spinning Yoyo Disc',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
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
  affordances: ['placeable_floor', 'rotary_toy', 'interactive_prop', 'customizable_colorway'],
  sceneTags: ['toy', 'yoyo', 'disc', 'spinning', 'arcade', 'casual', 'minigame'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_origin: 'Center of spinning yoyo axle for motion trails or gyro energy rings',
    top_stack: 'Top crown clearance point above the yoyo disc'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcade_crimson',
      options: ['arcade_crimson', 'cyber_cobalt', 'solar_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    discProfile: {
      type: 'select',
      group: 'proportion',
      default: 'butterfly',
      options: ['classic', 'butterfly', 'wide_pro']
    },
    hasWeightRings: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDisplayStand: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Arcade Butterfly Pro',
      values: { colorway: 'arcade_crimson', accentColor: '', discProfile: 'butterfly', hasWeightRings: true, hasDisplayStand: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Classic Pocket Yoyo',
      values: { colorway: 'solar_amber', accentColor: '', discProfile: 'classic', hasWeightRings: false, hasDisplayStand: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Competition Wide Gyro',
      values: { colorway: 'cyber_cobalt', accentColor: '', discProfile: 'wide_pro', hasWeightRings: true, hasDisplayStand: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Neon Pulse Spinner',
      values: { colorway: 'cyber_cobalt', accentColor: '#00E5FF', discProfile: 'butterfly', hasWeightRings: true, hasDisplayStand: false, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Solar Wide Collector',
      values: { colorway: 'solar_amber', accentColor: '#FF3B6B', discProfile: 'wide_pro', hasWeightRings: false, hasDisplayStand: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'arcade_spinning_top',
    'retro_handheld_console',
    'wooden_kendama_toy',
    'neon_bowling_pin'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcade_crimson', 'cyber_cobalt', 'solar_amber'], 'arcade_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const discProfile = pick(options.discProfile, ['classic', 'butterfly', 'wide_pro'], 'butterfly');
  const hasWeightRings = options.hasWeightRings !== undefined ? Boolean(options.hasWeightRings) : true;
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, discProfile, hasWeightRings, hasDisplayStand, nightMode, scale: scaleVal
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
    arcade_crimson: { primary: '#D93B4E', trim: '#2E3440', metal: '#C4CFD9', string: '#FFF4D6', accent: '#FF9E2C', stand: '#3A414E' },
    cyber_cobalt:   { primary: '#2F6FD6', trim: '#252B36', metal: '#B8C6D4', string: '#A6F6FF', accent: '#00E5FF', stand: '#2D3442' },
    solar_amber:    { primary: '#E89B2D', trim: '#3D3028', metal: '#D4A24C', string: '#FFF6E5', accent: '#FF3B6B', stand: '#46382E' }
  };
  const pal = PALETTES[colorway] || PALETTES.arcade_crimson;
  const glowHex = resolveHex(accentColor, pal.accent);

  const PROFILE_SPECS = {
    classic:   { halfDepth: 0.088, gapHalf: 0.015, rimFlare: 0.010, cupDepth: 0.022 },
    butterfly: { halfDepth: 0.114, gapHalf: 0.019, rimFlare: 0.028, cupDepth: 0.032 },
    wide_pro:  { halfDepth: 0.136, gapHalf: 0.022, rimFlare: 0.040, cupDepth: 0.038 }
  };
  const prof = PROFILE_SPECS[discProfile] || PROFILE_SPECS.butterfly;

  const S = scaleVal;
  const rDisc = 0.185 * S;
  const halfDepth = prof.halfDepth * S;
  const gapHalf = prof.gapHalf * S;
  const rimFlare = prof.rimFlare * S;
  const cupDepth = prof.cupDepth * S;
  const rAxle = 0.034 * S;
  const rCup = rDisc * 0.71;
  const rHubCap = rDisc * 0.44;
  const rRimTube = 0.016 * S;
  const rGem = 0.022 * S;
  const rString = 0.0065 * S;
  const rLoop = 0.044 * S;
  const standBaseH = 0.036 * S;
  const standLift = hasDisplayStand ? 0.044 * S : 0.0;
  const centerY = rDisc + standLift;

  const L = strictLayout({
    S, rDisc, halfDepth, gapHalf, rimFlare, cupDepth,
    rAxle, rCup, rHubCap, rRimTube, rGem, rString, rLoop,
    standBaseH, standLift, centerY,
    hasWeightRings, hasDisplayStand
  });

  const matPrimary = makeMat('mat_yoyo_primary', 'primary_surface', {
    color: pal.primary,
    roughness: 0.36,
    metalness: 0.08,
    clearcoat: 0.42,
    clearcoatRoughness: 0.22,
    aoAxis: 'radial_y',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_yoyo_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.78,
    metalness: 0.04,
    microKind: 'rubber',
    aoAxis: 'radial_y'
  });
  const matMetal = makeMat('mat_yoyo_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90,
    aoAxis: 'radial_y'
  });
  const matString = makeMat('mat_yoyo_string', 'cloth_accent', {
    color: pal.string,
    roughness: 0.88,
    metalness: 0.0,
    microKind: 'cloth'
  });
  const matStand = makeMat('mat_yoyo_stand', 'secondary_trim', {
    color: pal.stand,
    roughness: 0.62,
    metalness: 0.14,
    microKind: 'panel_lines'
  });
  const matCore = makeMat('mat_yoyo_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.16,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcade_crimson;
    const gHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_yoyo_primary) matByName.mat_yoyo_primary.color.set(p.primary);
    if (matByName.mat_yoyo_trim) matByName.mat_yoyo_trim.color.set(p.trim);
    if (matByName.mat_yoyo_metal) matByName.mat_yoyo_metal.color.set(p.metal);
    if (matByName.mat_yoyo_string) matByName.mat_yoyo_string.color.set(p.string);
    if (matByName.mat_yoyo_stand) matByName.mat_yoyo_stand.color.set(p.stand);
    if (matByName.mat_yoyo_core) {
      matByName.mat_yoyo_core.color.set(gHex);
      setDayEmissive(matByName.mat_yoyo_core, gHex, 0.20);
      setNightEmissive(matByName.mat_yoyo_core, gHex, 1.45);
    }
  });

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.centerY, 0], {
    role: 'rotor_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 180, spinAxis: 'z' }
  }));

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', rotorPivot, [0, 0, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));

  const radialSeg = lodSeg(30, 18);
  const yCupFloor = L.halfDepth - L.cupDepth;
  const halfProfilePts = [
    [0, L.gapHalf],
    [L.rAxle * 1.15, L.gapHalf],
    [L.rAxle * 1.95, L.gapHalf + L.rimFlare * 0.45],
    [L.rDisc * 0.62, L.gapHalf + L.rimFlare * 1.15],
    [L.rDisc * 0.90, L.halfDepth * 0.68],
    [L.rDisc, L.halfDepth * 0.84],
    [L.rDisc * 0.99, L.halfDepth * 0.95],
    [L.rDisc * 0.89, L.halfDepth],
    [L.rCup * 1.06, L.halfDepth],
    [L.rCup * 0.98, yCupFloor + 0.008 * S],
    [L.rCup * 0.88, yCupFloor],
    [0, yCupFloor]
  ];
  const shellHalfGeo = makeLatheProfile(halfProfilePts, radialSeg, null, 38);

  const shellFront = markNamedPart(makeMesh('yoyo_shell_f', shellHalfGeo, matPrimary));
  shellFront.rotation.x = Math.PI / 2;
  rotorPivot.add(shellFront);

  const shellBack = markNamedPart(makeMesh('yoyo_shell_b', shellHalfGeo, matPrimary));
  shellBack.rotation.x = -Math.PI / 2;
  rotorPivot.add(shellBack);
  shellHalfGeo.dispose();

  const axlePts = [
    [0, -(L.gapHalf + 0.016 * S)],
    [L.rAxle * 1.05, -(L.gapHalf + 0.016 * S)],
    [L.rAxle * 1.05, -L.gapHalf * 0.62],
    [L.rAxle * 0.78, -L.gapHalf * 0.25],
    [L.rAxle * 0.78, L.gapHalf * 0.25],
    [L.rAxle * 1.05, L.gapHalf * 0.62],
    [L.rAxle * 1.05, L.gapHalf + 0.016 * S],
    [0, L.gapHalf + 0.016 * S]
  ];
  const axleGeo = makeLatheProfile(axlePts, lodSeg(20, 12), null, 35);
  const axleMesh = markNamedPart(makeMesh('yoyo_axle_bearing', axleGeo, matMetal));
  axleMesh.rotation.x = Math.PI / 2;
  rotorPivot.add(axleMesh);
  axleGeo.dispose();

  const collarGeo = new THREE.TorusGeometry(L.rAxle * 1.24, 0.007 * S, 8, lodSeg(20, 12));
  const responsePadGeo = new THREE.TorusGeometry(L.rAxle * 1.56, 0.0055 * S, 8, lodSeg(20, 12));
  const hubCapPts = [
    [0, 0],
    [L.rHubCap, 0],
    [L.rHubCap, 0.012 * S],
    [L.rHubCap * 0.90, 0.017 * S],
    [0, 0.017 * S]
  ];
  const hubCapGeo = makeLatheProfile(hubCapPts, lodSeg(24, 14), null, 32);
  const nutGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.026 * S, 0.030 * S, 0.014 * S, 6)));
  const ledRingGeo = new THREE.TorusGeometry(L.rCup * 0.76, 0.0075 * S, 8, lodSeg(26, 16));
  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));

  const matDecalFront = makeCanvasDecal('mat_yoyo_decal_front', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#242A36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.accent;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.primary;
    for (let i = 0; i < 6; i++) {
      const a0 = (i / 6) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.arc(cx, cy, r * 0.74, a0, a0 + 0.48);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TURBO', cx, cy - r * 0.42, w * 0.56);
    ctx2d.fillText('PRO-X', cx, cy + r * 0.42, w * 0.56);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.18 });

  const matDecalBack = makeCanvasDecal('mat_yoyo_decal_back', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#1E232D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = pal.accent;
    ctx2d.lineWidth = 5;
    ctx2d.setLineDash([14, 10]);
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.62, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.setLineDash([]);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GYRO 01', cx, cy - r * 0.36, w * 0.54);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.22 });

  const decalDiam = L.rHubCap * 2 * 0.88;

  for (const [sideTag, sz] of [['f', 1], ['b', -1]]) {
    const collar = makeMesh(`yoyo_axle_collar_${sideTag}`, collarGeo, matMetal);
    collar.position.set(0, 0, sz * (L.gapHalf + 0.002 * S));
    rotorPivot.add(collar);

    const pad = makeMesh(`yoyo_response_pad_${sideTag}`, responsePadGeo, matTrim);
    pad.position.set(0, 0, sz * (L.gapHalf + 0.004 * S));
    rotorPivot.add(pad);

    const hubCap = markNamedPart(makeMesh(`yoyo_hubcap_${sideTag}`, hubCapGeo, matTrim));
    hubCap.rotation.x = sz > 0 ? Math.PI / 2 : -Math.PI / 2;
    hubCap.position.set(0, 0, sz * (yCupFloor - 0.004 * S));
    rotorPivot.add(hubCap);

    mountSurfaceDecal(
      `yoyo_decal_${sideTag}`,
      hubCap,
      sideTag === 'f' ? matDecalFront : matDecalBack,
      [decalDiam, decalDiam],
      {
        face: sz > 0 ? '+z' : '-z',
        shape: 'circle',
        surfaceOffset: 0.004 * S,
        parent: rotorPivot
      }
    );

    const nut = makeMesh(`yoyo_nut_${sideTag}`, nutGeo, matMetal);
    nut.rotation.x = Math.PI / 2;
    nut.position.set(0, 0, sz * (yCupFloor + 0.015 * S));
    rotorPivot.add(nut);

    const ledRing = makeMesh(`yoyo_led_ring_${sideTag}`, ledRingGeo, matCore, false);
    ledRing.position.set(0, 0, sz * (yCupFloor + 0.006 * S));
    corePivot.add(ledRing);

    const gem = makeMesh(`yoyo_core_gem_${sideTag}`, gemGeo, matCore, false);
    gem.position.set(0, 0, sz * (yCupFloor + 0.025 * S));
    gem.scale.set(1.0, 1.0, 0.55);
    corePivot.add(gem);
  }
  collarGeo.dispose();
  responsePadGeo.dispose();
  hubCapGeo.dispose();
  nutGeo.dispose();
  ledRingGeo.dispose();
  gemGeo.dispose();

  if (L.hasWeightRings) {
    const weightRimGeo = new THREE.TorusGeometry(L.rDisc * 0.94, L.rRimTube, 10, lodSeg(30, 18));
    const spokeLen = L.rCup * 0.94 - L.rHubCap * 0.86;
    const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.015 * S, spokeLen, 0.014 * S, 0.004 * S, 1, 2.6));
    const spokeMidR = (L.rHubCap * 0.86 + L.rCup * 0.94) * 0.5;

    for (const [sideTag, sz] of [['f', 1], ['b', -1]]) {
      const weightRim = markNamedPart(makeMesh(`yoyo_weight_rim_${sideTag}`, weightRimGeo, matMetal));
      weightRim.position.set(0, 0, sz * (L.halfDepth - 0.006 * S));
      rotorPivot.add(weightRim);

      for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + 0.26;
        const spoke = makeMesh(`yoyo_spoke_${sideTag}_${i + 1}`, spokeGeo, matMetal);
        spoke.position.set(Math.cos(ang) * spokeMidR, Math.sin(ang) * spokeMidR, sz * (yCupFloor + 0.006 * S));
        spoke.rotation.z = ang - Math.PI / 2;
        rotorPivot.add(spoke);
      }
    }
    weightRimGeo.dispose();
    spokeGeo.dispose();
  }

  const spoolGeo = new THREE.TorusGeometry(L.rAxle * 1.48, L.gapHalf * 0.72, 10, lodSeg(22, 14));
  const spoolMesh = markNamedPart(makeMesh('yoyo_string_spool', spoolGeo, matString));
  rotorPivot.add(spoolMesh);
  spoolGeo.dispose();

  const tailPts = [
    [L.rAxle * 1.25, L.centerY - 0.010 * S, 0.0],
    [L.rDisc * 0.62, L.centerY - L.rDisc * 0.35, 0.008 * S],
    [L.rDisc * 1.04, L.centerY * 0.36, 0.028 * S],
    [L.rDisc * 1.28, L.rString * 1.3, 0.072 * S],
    [L.rDisc * 1.05, L.rString * 1.2, 0.145 * S],
    [L.rDisc * 0.68, L.rString * 1.2, 0.175 * S]
  ];
  const tailGeo = makeTaperedTube(tailPts, L.rString, lodSeg(22, 14), 8, { profile: 'round' });
  const tailMesh = markNamedPart(makeMesh('yoyo_string_tail', tailGeo, matString));
  animGroup.add(tailMesh);
  tailGeo.dispose();

  const knotEnd = tailPts[tailPts.length - 1];
  const knotGeo = new THREE.SphereGeometry(L.rString * 1.85, 8, 6);
  const knotMesh = makeMesh('yoyo_string_knot', knotGeo, matString);
  knotMesh.position.set(knotEnd[0], knotEnd[1] + 0.002 * S, knotEnd[2]);
  animGroup.add(knotMesh);
  knotGeo.dispose();

  const loopGeo = new THREE.TorusGeometry(L.rLoop, L.rString * 0.92, 8, lodSeg(18, 12));
  const loopMesh = markNamedPart(makeMesh('yoyo_finger_loop', loopGeo, matString));
  loopMesh.rotation.x = Math.PI / 2;
  loopMesh.position.set(knotEnd[0] - L.rLoop * 0.92, L.rString * 1.15, knotEnd[2] + L.rLoop * 0.18);
  animGroup.add(loopMesh);
  loopGeo.dispose();

  let standGroup = null;
  if (L.hasDisplayStand) {
    standGroup = markNamedPart(makeGroup('yoyo_display_stand'));
    animGroup.add(standGroup);

    const standW = L.rDisc * 1.24;
    const standD = L.halfDepth * 2.12;
    const basePlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(standW, L.standBaseH, standD, 0.012 * S, 2, 2.5, 0.92));
    const basePlinth = markNamedPart(makeMesh('yoyo_stand_base', basePlinthGeo, matStand));
    basePlinth.position.set(0, L.standBaseH * 0.5, 0);
    standGroup.add(basePlinth);
    basePlinthGeo.dispose();

    const cradleWallH = 0.088 * S;
    const cradleWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(standW * 0.78, cradleWallH, 0.028 * S, 0.008 * S, 1, 2.6, 0.86));
    for (const [tag, sz] of [['f', 1], ['b', -1]]) {
      const wall = makeMesh(`yoyo_stand_cradle_${tag}`, cradleWallGeo, matStand);
      wall.position.set(0, L.standBaseH + cradleWallH * 0.42, sz * (L.halfDepth * 0.76));
      standGroup.add(wall);
    }
    cradleWallGeo.dispose();

    const bumperGeo = makeRoundedBox(0.032 * S, 0.024 * S, L.halfDepth * 1.72, 0.008 * S, 1, 2.4);
    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const bumper = makeMesh(`yoyo_stand_bumper_${sideTag}`, bumperGeo, matTrim);
      bumper.position.set(sx * (L.rDisc * 0.34), L.standBaseH + 0.036 * S, 0);
      bumper.rotation.z = -sx * 0.36;
      standGroup.add(bumper);
    }
    bumperGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_yoyo_stand_plaque', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1E232D';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.metal;
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(4, 4, w - 8, h - 8);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('YOYO DISC', w * 0.5, h * 0.5, w - 20);
    }, { width: 160, height: 48, roughness: 0.30, metalness: 0.32 });
    mountSurfaceDecal('yoyo_stand_plaque', basePlinth, matPlaque, [standW * 0.46, L.standBaseH * 0.58], {
      face: '+z',
      surfaceOffset: 0.004 * S,
      parent: standGroup
    });
  }

  addSocket('vfx_origin', rotorPivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_trail', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.centerY + L.rDisc, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(rotorPivot, {
    name: 'col_yoyo_disc',
    type: 'sphere',
    parentNode: rotorPivot,
    layer: 'prop'
  });
  if (standGroup) {
    addAutoCollider(standGroup, {
      name: 'col_yoyo_stand',
      type: 'box',
      parentNode: standGroup,
      layer: 'prop'
    });
  }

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