// Asset: pointed_spinning_top | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Artisan turned hardwood & lacquered pointed spinning top with rotary_mechanism rig,
// bolted brass inertia flywheel, coiled whip-cord wrap, and night-reactive crystal inlays.

export const meta = {
  id: 'pointed_spinning_top',
  name: 'Pointed Spinning Top',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rotary_toy', 'interactive_spin', 'customizable_colorway'],
  sceneTags: ['toy', 'spinning_top', 'gasing', 'casual', 'minigame', 'retro', 'wood', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_origin: 'Steel tip floor contact point for spin sparks or dust ring VFX',
    top_stack: 'Finial apex for attaching status icons or celebration ribbons',
    port_a: 'Equatorial rim anchor for pull-cord launcher or motion trail VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_artisan',
      options: ['crimson_artisan', 'azure_festival', 'jade_heritage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.28,
      min: 0.22,
      max: 0.36,
      step: 0.02
    },
    hasBrassFlywheel: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAngle: {
      type: 'number',
      group: 'state',
      default: 6,
      min: 0,
      max: 18,
      step: 2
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
      label: 'Crimson Artisan Top',
      values: { colorway: 'crimson_artisan', accentColor: '', bodyRadius: 0.28, hasBrassFlywheel: true, tiltAngle: 6, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pocket Top',
      values: { colorway: 'azure_festival', accentColor: '', bodyRadius: 0.22, hasBrassFlywheel: false, tiltAngle: 0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Heritage Gasing',
      values: { colorway: 'jade_heritage', accentColor: '', bodyRadius: 0.36, hasBrassFlywheel: true, tiltAngle: 12, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Festival Spinner',
      values: { colorway: 'azure_festival', accentColor: '#00E5FF', bodyRadius: 0.30, hasBrassFlywheel: true, tiltAngle: 8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Classic Wood Top',
      values: { colorway: 'crimson_artisan', accentColor: '#FF9E2C', bodyRadius: 0.34, hasBrassFlywheel: false, tiltAngle: 16, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_launch_paddle',
    'braided_spin_cord_spool',
    'mini_spinning_arena_bowl',
    'painted_cup_and_ball_toy'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
    makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_artisan', 'azure_festival', 'jade_heritage'], 'crimson_artisan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyRadius = clamp(options.bodyRadius, 0.22, 0.36, 0.28);
  const hasBrassFlywheel = options.hasBrassFlywheel !== undefined ? Boolean(options.hasBrassFlywheel) : true;
  const tiltAngle = clamp(options.tiltAngle, 0, 18, 6);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyRadius, hasBrassFlywheel, tiltAngle, nightMode, scale: scaleVal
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
    crimson_artisan: {
      lacquer: '#C93B4B',
      trim: '#FFF6E5',
      wood: '#9C6B3F',
      darkWood: '#6E4726',
      brass: '#D4A24C',
      steel: '#B8C4D0',
      cord: '#D8B98A',
      gem: '#FF9E2C'
    },
    azure_festival: {
      lacquer: '#2F6FD6',
      trim: '#FFF6E5',
      wood: '#A97848',
      darkWood: '#5D3C22',
      brass: '#E0B254',
      steel: '#C4D0DC',
      cord: '#DFC59A',
      gem: '#00E5FF'
    },
    jade_heritage: {
      lacquer: '#3B8C5A',
      trim: '#F5E6C8',
      wood: '#8F5E34',
      darkWood: '#55351D',
      brass: '#D4A24C',
      steel: '#B0BCC8',
      cord: '#CDB082',
      gem: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_artisan;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const rBody = bodyRadius * S;
  const rTip = 0.008 * S;
  const tipH = 0.135 * S;
  const coneH = 0.315 * S;
  const equatorY = tipH + coneH;
  const crownH = 0.145 * S;
  const crownTopY = equatorY + crownH;
  const spindleH = 0.185 * S;
  const totalH = crownTopY + spindleH;
  const rNeck = 0.044 * S;
  const rSpindle = 0.036 * S;
  const rFinial = 0.056 * S;
  const rFlywheel = rBody + 0.018 * S;
  const rMedallion = rBody * 0.66;
  const tiltRad = (tiltAngle * Math.PI) / 180;

  const L = strictLayout({
    S, rBody, rTip, tipH, coneH, equatorY, crownH, crownTopY,
    spindleH, totalH, rNeck, rSpindle, rFinial, rFlywheel, rMedallion, tiltRad
  });

  const matLacquer = makeMat('mat_top_lacquer', 'primary_surface', {
    color: pal.lacquer,
    roughness: 0.36,
    metalness: 0.06,
    clearcoat: 0.45,
    clearcoatRoughness: 0.22,
    aoAxis: 'y',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_top_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.44,
    metalness: 0.05,
    aoAxis: 'y'
  });
  const matWood = makeMat('mat_top_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood',
    aoAxis: 'y',
    weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_top_dark_wood', 'wood_natural', {
    color: pal.darkWood,
    roughness: 0.76,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood',
    aoAxis: 'y'
  });
  const matBrass = makeMat('mat_top_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    aoAxis: 'radial_y'
  });
  const matSteel = makeMat('mat_top_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92,
    aoAxis: 'radial_y'
  });
  const matCord = makeMat('mat_top_cord', 'cloth_accent', {
    color: pal.cord,
    roughness: 0.88,
    metalness: 0.01,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matGem = makeMat('mat_top_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.18,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_artisan;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_top_lacquer) matByName.mat_top_lacquer.color.set(p.lacquer);
    if (matByName.mat_top_trim) matByName.mat_top_trim.color.set(p.trim);
    if (matByName.mat_top_wood) matByName.mat_top_wood.color.set(p.wood);
    if (matByName.mat_top_dark_wood) matByName.mat_top_dark_wood.color.set(p.darkWood);
    if (matByName.mat_top_brass) matByName.mat_top_brass.color.set(p.brass);
    if (matByName.mat_top_steel) matByName.mat_top_steel.color.set(p.steel);
    if (matByName.mat_top_cord) matByName.mat_top_cord.color.set(p.cord);
    if (matByName.mat_top_gem) {
      matByName.mat_top_gem.color.set(gHex);
      setDayEmissive(matByName.mat_top_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_top_gem, gHex, 1.35);
    }
  });

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, 0, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 180, spinAxis: 'y' }
  }));

  const topOffset = makeOffsetGroup(rotorPivot, 'top_tilt_offset', {
    rot: [0, 0, -L.tiltRad],
    pos: [0, 0, 0]
  });

  const segMain = lodSeg(28, 16);
  const segSmall = lodSeg(18, 12);

  // 1. Forged steel pointed tip
  const tipGeo = makeLatheProfile([
    [0, 0],
    [L.rTip * 0.65, L.rTip * 0.45],
    [L.rTip, L.rTip * 1.15],
    [0.020 * S, L.tipH * 0.45],
    [0.032 * S, L.tipH * 0.86],
    [0.036 * S, L.tipH + 0.022 * S],
    [0, L.tipH + 0.022 * S]
  ], segSmall, null, 38);
  const tipMesh = markNamedPart(makeMesh('top_steel_tip', tipGeo, matSteel));
  topOffset.add(tipMesh);
  tipGeo.dispose();

  // 2. Machined brass tip ferrule collar
  const ferruleGeo = makeLatheProfile([
    [0.028 * S, L.tipH - 0.016 * S],
    [0.044 * S, L.tipH - 0.008 * S],
    [0.056 * S, L.tipH + 0.014 * S],
    [0.058 * S, L.tipH + 0.032 * S],
    [0.042 * S, L.tipH + 0.036 * S],
    [0.028 * S, L.tipH - 0.016 * S]
  ], segSmall, null, 36);
  const ferruleMesh = markNamedPart(makeMesh('top_tip_ferrule', ferruleGeo, matBrass));
  topOffset.add(ferruleMesh);
  ferruleGeo.dispose();

  // 3. Lower turned hardwood cone
  const lowerConeGeo = makeLatheProfile([
    [0, L.tipH + 0.004 * S],
    [0.046 * S, L.tipH + 0.008 * S],
    [L.rBody * 0.34, L.tipH + L.coneH * 0.24],
    [L.rBody * 0.58, L.tipH + L.coneH * 0.48],
    [L.rBody * 0.80, L.tipH + L.coneH * 0.72],
    [L.rBody * 0.96, L.equatorY - 0.028 * S],
    [L.rBody, L.equatorY],
    [L.rBody * 0.96, L.equatorY + 0.012 * S],
    [0, L.equatorY + 0.012 * S]
  ], segMain, null, 42);
  const lowerConeMesh = markNamedPart(makeMesh('top_lower_cone', lowerConeGeo, matWood));
  topOffset.add(lowerConeMesh);
  lowerConeGeo.dispose();

  // 4. Braided whip-cord wrap around lower cone
  const cordY0 = L.tipH + L.coneH * 0.22;
  const cordY1 = L.tipH + L.coneH * 0.56;
  const evalConeRadius = (y) => {
    const t = Math.max(0, Math.min(1, (y - L.tipH) / L.coneH));
    return (0.046 * S) + (L.rBody * 0.92 - 0.046 * S) * Math.pow(t, 0.92);
  };
  const cordGeo = wrapRibbonOnSurface(evalConeRadius, cordY0, cordY1, {
    turns: 4.25,
    samples: lodSeg(96, 48),
    thickness: 0.010 * S,
    width: 0.016 * S,
    embed: 0.003 * S,
    startDeg: 18,
    profile: 'round'
  });
  const cordMesh = markNamedPart(makeMesh('top_cord_wrap', cordGeo, matCord));
  topOffset.add(cordMesh);
  cordGeo.dispose();

  const knotRadius = evalConeRadius(cordY1) + 0.004 * S;
  const knotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.020 * S, 0.022 * S, 0.007 * S, 1, 2.5));
  const knotMesh = makeMesh('top_cord_knot', knotGeo, matCord);
  knotMesh.position.set(Math.sin(0.32) * knotRadius, cordY1, Math.cos(0.32) * knotRadius);
  knotMesh.rotation.y = 0.32;
  topOffset.add(knotMesh);
  knotGeo.dispose();

  // 5. Equatorial cream contrast band
  const bandGeo = makeLatheProfile([
    [L.rBody - 0.012 * S, L.equatorY - 0.022 * S],
    [L.rBody + 0.007 * S, L.equatorY - 0.018 * S],
    [L.rBody + 0.009 * S, L.equatorY + 0.016 * S],
    [L.rBody - 0.008 * S, L.equatorY + 0.026 * S],
    [L.rBody - 0.012 * S, L.equatorY - 0.022 * S]
  ], segMain, null, 38);
  const bandMesh = markNamedPart(makeMesh('top_equator_band', bandGeo, matTrim));
  topOffset.add(bandMesh);
  bandGeo.dispose();

  // 6. Painted lacquer upper crown dome
  const crownGeo = makeLatheProfile([
    [0, L.equatorY - 0.008 * S],
    [L.rBody * 0.99, L.equatorY],
    [L.rBody * 0.96, L.equatorY + L.crownH * 0.28],
    [L.rBody * 0.84, L.equatorY + L.crownH * 0.62],
    [L.rMedallion + 0.016 * S, L.equatorY + L.crownH * 0.88],
    [L.rMedallion * 0.94, L.crownTopY],
    [0, L.crownTopY]
  ], segMain, null, 44);
  const crownMesh = markNamedPart(makeMesh('top_upper_crown', crownGeo, matLacquer));
  topOffset.add(crownMesh);
  crownGeo.dispose();

  // 7. Flat chamfered medallion plate for crisp top-down mandala decal
  const medallionH = 0.012 * S;
  const medallionGeo = makeLatheProfile([
    [0, 0],
    [L.rMedallion, 0],
    [L.rMedallion, medallionH * 0.65],
    [L.rMedallion - 0.006 * S, medallionH],
    [0, medallionH]
  ], segMain, null, 34);
  const medallionMesh = markNamedPart(makeMesh('top_medallion_plate', medallionGeo, matTrim));
  medallionMesh.position.set(0, L.crownTopY - 0.005 * S, 0);
  topOffset.add(medallionMesh);
  medallionGeo.dispose();

  const matMandalaDecal = makeCanvasDecal('mat_top_mandala_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.48;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.86, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.72, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI) / 4;
      ctx2d.save();
      ctx2d.translate(cx, cy);
      ctx2d.rotate(ang);
      ctx2d.fillStyle = i % 2 === 0 ? '#C93B4B' : '#2F6FD6';
      ctx2d.beginPath();
      ctx2d.moveTo(rOuter * 0.24, 0);
      ctx2d.quadraticCurveTo(rOuter * 0.50, -rOuter * 0.16, rOuter * 0.68, 0);
      ctx2d.quadraticCurveTo(rOuter * 0.50, rOuter * 0.12, rOuter * 0.24, 0);
      ctx2d.fill();
      ctx2d.restore();
    }

    ctx2d.fillStyle = '#6E4726';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.20, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.34, metalness: 0.12, clipCircle: true });

  const decalDiam = (L.rMedallion - 0.008 * S) * 2 * 0.90;
  mountSurfaceDecal('top_crown_decal', medallionMesh, matMandalaDecal, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: topOffset
  });

  // 8. Upper brass spindle collar
  const collarGeo = makeLatheProfile([
    [L.rSpindle * 0.75, L.crownTopY - 0.006 * S],
    [L.rNeck * 1.48, L.crownTopY - 0.002 * S],
    [L.rNeck * 1.42, L.crownTopY + 0.020 * S],
    [L.rNeck * 1.05, L.crownTopY + 0.032 * S],
    [L.rSpindle * 0.75, L.crownTopY + 0.030 * S],
    [L.rSpindle * 0.75, L.crownTopY - 0.006 * S]
  ], segSmall, null, 34);
  const collarMesh = markNamedPart(makeMesh('top_spindle_collar', collarGeo, matBrass));
  topOffset.add(collarMesh);
  collarGeo.dispose();

  // 9. Turned dark-wood finger-twirl spindle
  const spindleGeo = makeLatheProfile([
    [0, L.crownTopY - 0.012 * S],
    [L.rNeck, L.crownTopY],
    [L.rSpindle * 0.88, L.crownTopY + L.spindleH * 0.26],
    [L.rSpindle * 1.08, L.crownTopY + L.spindleH * 0.36],
    [L.rSpindle * 0.90, L.crownTopY + L.spindleH * 0.46],
    [L.rSpindle * 1.10, L.crownTopY + L.spindleH * 0.56],
    [L.rSpindle * 0.86, L.crownTopY + L.spindleH * 0.68],
    [L.rFinial, L.crownTopY + L.spindleH * 0.84],
    [L.rFinial * 0.72, L.totalH - 0.012 * S],
    [0, L.totalH - 0.006 * S]
  ], segSmall, null, 38);
  const spindleMesh = markNamedPart(makeMesh('top_spindle', spindleGeo, matDarkWood));
  topOffset.add(spindleMesh);
  spindleGeo.dispose();

  // 10. Finial brass bezel cup + core_pivot + faceted energy crystal
  const cupGeo = makeLatheProfile([
    [0, L.totalH - 0.020 * S],
    [L.rFinial * 0.58, L.totalH - 0.016 * S],
    [L.rFinial * 0.62, L.totalH + 0.004 * S],
    [L.rFinial * 0.42, L.totalH + 0.004 * S],
    [0, L.totalH - 0.008 * S]
  ], segSmall, null, 34);
  const cupMesh = markNamedPart(makeMesh('top_finial_cup', cupGeo, matBrass));
  topOffset.add(cupMesh);
  cupGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', topOffset, [0, L.totalH + 0.016 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const finialGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const finialGem = markNamedPart(makeMesh('top_finial_gem', finialGemGeo, matGem, false));
  finialGem.scale.set(1.0, 1.25, 1.0);
  corePivot.add(finialGem);
  finialGemGeo.dispose();

  // 11. Four crown shoulder glow inlays + four decorative brass studs
  const inlayGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const studGeo = new THREE.SphereGeometry(0.013 * S, 10, 8);
  const rShoulder = L.rBody * 0.85;
  const shoulderY = L.equatorY + L.crownH * 0.58;

  for (let i = 0; i < 4; i++) {
    const angInlay = (i * Math.PI) / 2;
    const inlay = makeMesh(`top_glow_inlay_${i + 1}`, inlayGeo, matGem, false);
    inlay.position.set(Math.sin(angInlay) * rShoulder, shoulderY, Math.cos(angInlay) * rShoulder);
    inlay.rotation.set(0.42, angInlay, 0);
    inlay.scale.set(1.15, 0.75, 0.65);
    topOffset.add(inlay);

    const angStud = angInlay + Math.PI / 4;
    const stud = makeMesh(`top_crown_stud_${i + 1}`, studGeo, matBrass);
    stud.position.set(Math.sin(angStud) * (rShoulder * 1.01), shoulderY - 0.004 * S, Math.cos(angStud) * (rShoulder * 1.01));
    topOffset.add(stud);
  }
  inlayGeo.dispose();
  studGeo.dispose();

  // 12. Front-facing artisan brass maker's seal badge (macro orientation cue)
  const sealGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.028 * S, 0.014 * S, 0.005 * S, 1, 2.8));
  const sealMesh = markNamedPart(makeMesh('top_artisan_seal', sealGeo, matBrass));
  sealMesh.position.set(0, L.equatorY + L.crownH * 0.24, L.rBody * 0.965);
  sealMesh.rotation.x = -0.34;
  topOffset.add(sealMesh);
  sealGeo.dispose();

  const sealPinGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
  const sealPin = makeMesh('top_artisan_seal_pin', sealPinGeo, matSteel);
  sealPin.position.set(0, L.equatorY + L.crownH * 0.24 + 0.002 * S, L.rBody * 0.965 + 0.008 * S);
  topOffset.add(sealPin);
  sealPinGeo.dispose();

  // 13. Conditional bolted brass inertia flywheel ring + rivets + balance clips
  if (hasBrassFlywheel) {
    const flywheelGeo = makeLatheProfile([
      [L.rBody - 0.004 * S, L.equatorY - 0.026 * S],
      [L.rFlywheel, L.equatorY - 0.018 * S],
      [L.rFlywheel + 0.006 * S, L.equatorY],
      [L.rFlywheel, L.equatorY + 0.018 * S],
      [L.rBody - 0.004 * S, L.equatorY + 0.026 * S],
      [L.rBody - 0.004 * S, L.equatorY - 0.026 * S]
    ], segMain, null, 34);
    const flywheelMesh = markNamedPart(makeMesh('top_flywheel_ring', flywheelGeo, matBrass));
    topOffset.add(flywheelMesh);
    flywheelGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI) / 4 + Math.PI / 8;
      const rivet = makeMesh(`top_flywheel_rivet_${i + 1}`, rivetGeo, matSteel);
      rivet.position.set(
        Math.sin(ang) * (L.rFlywheel + 0.004 * S),
        L.equatorY,
        Math.cos(ang) * (L.rFlywheel + 0.004 * S)
      );
      topOffset.add(rivet);
    }
    rivetGeo.dispose();

    const clipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.018 * S, -0.024 * S],
      [0.018 * S, -0.024 * S],
      [0.014 * S, 0.036 * S],
      [-0.014 * S, 0.036 * S]
    ], 0.020 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }));
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2 + Math.PI / 4;
      const clip = makeMesh(`top_balance_clip_${i + 1}`, clipGeo, matBrass);
      clip.position.set(
        Math.sin(ang) * (L.rBody + 0.004 * S),
        L.equatorY + 0.014 * S,
        Math.cos(ang) * (L.rBody + 0.004 * S)
      );
      clip.rotation.y = ang;
      clip.rotation.x = -0.22;
      topOffset.add(clip);
    }
    clipGeo.dispose();
  }

  addSocket('vfx_origin', animGroup, [0, 0.006 * S, 0], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_trail']
  });
  addSocket('top_stack', topOffset, [0, L.totalH + 0.045 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('port_a', topOffset, [0, L.equatorY, L.rFlywheel + 0.012 * S], [0, 0, 0], {
    accepts: ['pipe_port', 'vfx_trail']
  });

  addAutoCollider(animGroup, {
    name: 'col_spinning_top_body',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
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