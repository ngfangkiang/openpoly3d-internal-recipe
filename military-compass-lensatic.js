// Asset: military_compass_lensatic | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Tactical folding lensatic compass with hollow sighting lid, serrated azimuth bezel, lensatic eyepiece & thumb loop.
// Rig: hinge_mechanism | Pivot: bottom-center | Align: bottom-only

export const meta = {
  id: 'military_compass_lensatic',
  name: 'Military Lensatic Compass',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'navigation_tool', 'customizable_colorway'],
  sceneTags: ['military', 'compass', 'lensatic', 'tactical', 'navigation', 'outdoor', 'camping', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of compass dial chamber for map pins, markers, or glowing waypoint VFX',
    top_stack: 'Outer top surface of the sighting cover lid for stacking small tactical gear when closed'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_drab',
      options: ['olive_drab', 'desert_tan', 'stealth_black']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyLength: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.42,
      max: 0.56,
      step: 0.02
    },
    hasLanyardAndClip: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.8,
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
      label: 'Olive Drab Field Ready',
      values: { colorway: 'olive_drab', accentColor: '', bodyLength: 0.48, hasLanyardAndClip: true, openAmount: 0.8, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Folded Pocket Clamshell',
      values: { colorway: 'stealth_black', accentColor: '', bodyLength: 0.42, hasLanyardAndClip: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Desert Survey Extended',
      values: { colorway: 'desert_tan', accentColor: '', bodyLength: 0.56, hasLanyardAndClip: true, openAmount: 1.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Tritium Sighting',
      values: { colorway: 'stealth_black', accentColor: '#39FF14', bodyLength: 0.50, hasLanyardAndClip: true, openAmount: 0.8, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Half-Open Desert Recon',
      values: { colorway: 'desert_tan', accentColor: '#FF9E2C', bodyLength: 0.52, hasLanyardAndClip: false, openAmount: 0.4, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'tactical_field_map_case',
    'military_canteen_pouch',
    'rugged_field_binoculars',
    'camping_folding_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeCogPoints, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_drab', 'desert_tan', 'stealth_black'], 'olive_drab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyLength = clamp(options.bodyLength, 0.42, 0.56, 0.48);
  const hasLanyardAndClip = options.hasLanyardAndClip !== undefined ? Boolean(options.hasLanyardAndClip) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.8);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyLength, hasLanyardAndClip, openAmount, nightMode, scale: scaleVal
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
    olive_drab:    { body: '#4B573E', trim: '#2E342A', metal: '#9AA6B2', brass: '#CFA049', cord: '#5A4A36', lume: '#6BFF3B' },
    desert_tan:    { body: '#B59B74', trim: '#5E513E', metal: '#A8B0B8', brass: '#D6A84E', cord: '#6E583E', lume: '#FFAE34' },
    stealth_black: { body: '#2C323B', trim: '#1B2027', metal: '#8894A2', brass: '#C49A4A', cord: '#383E46', lume: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_drab;
  const lumeHex = resolveHex(accentColor, pal.lume);

  const S = scaleVal;
  const baseW = 0.42 * S;
  const baseD = bodyLength * S;
  const baseH = 0.115 * S;
  const footH = 0.018 * S;
  const housingBottomY = footH;
  const housingTopY = footH + baseH;
  const dialZ = -0.015 * S;
  const rChamber = 0.155 * S;
  const rDial = 0.132 * S;
  const rBezelOuter = 0.168 * S;
  const rBezelInner = 0.134 * S;
  const bezelH = 0.026 * S;
  const bezelY = housingTopY + 0.004 * S;
  const lidThick = 0.036 * S;
  const lidHingeY = housingTopY + 0.016 * S;
  const lidHingeZ = -baseD * 0.5;
  const lensHingeY = housingTopY + 0.012 * S;
  const lensHingeZ = baseD * 0.5 - 0.018 * S;
  const thumbHingeY = housingBottomY + baseH * 0.36;
  const thumbHingeZ = baseD * 0.5 + 0.008 * S;
  const flangeW = 0.068 * S;
  const flangeH = 0.036 * S;
  const L = strictLayout({
    S, baseW, baseD, baseH, footH, housingBottomY, housingTopY,
    dialZ, rChamber, rDial, rBezelOuter, rBezelInner, bezelH, bezelY,
    lidThick, lidHingeY, lidHingeZ, lensHingeY, lensHingeZ,
    thumbHingeY, thumbHingeZ, flangeW, flangeH, hasLanyardAndClip
  });

  const matBody = makeMat('mat_compass_body', 'primary_surface', {
    color: pal.body, roughness: 0.68, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_compass_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.46, metalness: 0.34,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matMetal = makeMat('mat_compass_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_compass_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCord = makeMat('mat_compass_cord', 'cloth_accent', {
    color: pal.cord, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_compass_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matLume = makeMat('mat_compass_lume', 'emissive_core', {
    color: lumeHex, roughness: 0.18, metalness: 0.08,
    emissive: lumeHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: lumeHex, dayEmissiveIntensity: 0.22,
    nightEmissive: lumeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
    const lHex = rHex(applied.accentColor, p.lume);
    if (matByName.mat_compass_body) matByName.mat_compass_body.color.set(p.body);
    if (matByName.mat_compass_trim) matByName.mat_compass_trim.color.set(p.trim);
    if (matByName.mat_compass_metal) matByName.mat_compass_metal.color.set(p.metal);
    if (matByName.mat_compass_brass) matByName.mat_compass_brass.color.set(p.brass);
    if (matByName.mat_compass_cord) matByName.mat_compass_cord.color.set(p.cord);
    if (matByName.mat_compass_lume) {
      matByName.mat_compass_lume.color.set(lHex);
      setDayEmissive(matByName.mat_compass_lume, lHex, 0.22);
      setNightEmissive(matByName.mat_compass_lume, lHex, 1.45);
    }
  });

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, 0.044 * S, L.baseH * 0.64, 0.012 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('compass_base_housing', baseGeo, matBody));
  baseMesh.position.set(0, L.housingBottomY + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.footH + 0.008 * S, 0.064 * S, 0.008 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`compass_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.baseW * 0.5 - 0.044 * S), L.footH * 0.5 + 0.004 * S, sz * (L.baseD * 0.5 - 0.046 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flangeW, L.flangeH, L.baseD * 0.90, 0.008 * S, 2, 2.6));
  const scaleFlange = markNamedPart(makeMesh('compass_scale_flange', flangeGeo, matBody));
  scaleFlange.position.set(-L.baseW * 0.5 - L.flangeW * 0.36, L.housingBottomY + L.flangeH * 0.52, 0);
  animGroup.add(scaleFlange);
  flangeGeo.dispose();

  const matRulerDecal = makeCanvasDecal('mat_compass_ruler_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8EFE2';
    ctx2d.fillStyle = '#E8EFE2';
    ctx2d.lineWidth = 3;
    for (let i = 0; i <= 20; i++) {
      const y = 14 + (i / 20) * (h - 28);
      const tickLen = i % 5 === 0 ? w * 0.56 : w * 0.32;
      ctx2d.beginPath();
      ctx2d.moveTo(4, y);
      ctx2d.lineTo(4 + tickLen, y);
      ctx2d.stroke();
    }
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('1:50K', w - 8, 36, w - 16);
    ctx2d.fillText('MM', w - 8, h - 18, w - 16);
  }, { width: 128, height: 256, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('compass_ruler_ticks', scaleFlange, matRulerDecal, [L.flangeW * 0.72, L.baseD * 0.80], {
    face: '+y',
    offsetUV: [-0.006 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.baseH * 0.66, L.baseD * 0.76, 0.008 * S, 2, 2.5));
  const sideRib = markNamedPart(makeMesh('compass_side_rib', sideRibGeo, matTrim));
  sideRib.position.set(L.baseW * 0.5 + 0.006 * S, L.housingBottomY + L.baseH * 0.50, 0);
  animGroup.add(sideRib);
  sideRibGeo.dispose();

  const boltGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.012 * S, 0.008 * S], [0.009 * S, 0.014 * S], [0, 0.014 * S]
  ], 8);
  for (const [bi, bz] of [[1, -L.baseD * 0.28], [2, L.baseD * 0.28]]) {
    const bolt = makeMesh(`compass_side_bolt_${bi}`, boltGeo, matBrass);
    bolt.rotation.z = -Math.PI * 0.5;
    bolt.position.set(L.baseW * 0.5 + 0.018 * S, L.housingBottomY + L.baseH * 0.50, bz);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.56, L.baseH * 0.48, 0.016 * S, 0.005 * S, 1, 2.6));
  const rearPlate = makeMesh('compass_rear_serial_plate', rearPlateGeo, matTrim);
  rearPlate.position.set(0, L.housingBottomY + L.baseH * 0.46, -L.baseD * 0.5 - 0.004 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const chamberGeo = makeLatheProfile([
    [0, 0], [L.rChamber, 0], [L.rChamber, 0.048 * S], [L.rChamber * 0.94, 0.056 * S], [0, 0.056 * S]
  ], 28);
  const chamberMesh = markNamedPart(makeMesh('compass_chamber_cup', chamberGeo, matTrim));
  chamberMesh.position.set(0, L.housingBottomY + L.baseH * 0.36, L.dialZ);
  animGroup.add(chamberMesh);
  chamberGeo.dispose();

  const dialCardY = L.housingBottomY + L.baseH * 0.36 + 0.056 * S;
  const dialCardGeo = makeLatheProfile([
    [0, 0], [L.rDial, 0], [L.rDial, 0.012 * S], [L.rDial * 0.96, 0.015 * S], [0, 0.015 * S]
  ], 32);
  const dialCardMesh = markNamedPart(makeMesh('compass_dial_card', dialCardGeo, matTrim));
  dialCardMesh.position.set(0, dialCardY, L.dialZ);
  animGroup.add(dialCardMesh);
  dialCardGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_compass_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.48;
    ctx2d.fillStyle = '#15191D';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#D94336';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#E6ECEF';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.68, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let deg = 0; deg < 360; deg += 5) {
      const a = (deg - 90) * (Math.PI / 180);
      const major = deg % 30 === 0;
      const mid = deg % 15 === 0;
      const r0 = major ? r * 0.72 : (mid ? r * 0.78 : r * 0.82);
      ctx2d.strokeStyle = major ? '#FFFFFF' : '#B7C4CC';
      ctx2d.lineWidth = major ? 4 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * (r * 0.94), cy + Math.sin(a) * (r * 0.94));
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#6BFF3B';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - r * 0.62);
    ctx2d.lineTo(cx - r * 0.11, cy - r * 0.24);
    ctx2d.lineTo(cx + r * 0.11, cy - r * 0.24);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.strokeStyle = '#6BFF3B';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - r * 0.24);
    ctx2d.lineTo(cx, cy + r * 0.48);
    ctx2d.moveTo(cx - r * 0.42, cy);
    ctx2d.lineTo(cx + r * 0.42, cy);
    ctx2d.stroke();

    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillStyle = '#6BFF3B';
    ctx2d.fillText('N', cx, cy - r * 0.78, 64);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillText('S', cx, cy + r * 0.78, 64);
    ctx2d.fillText('E', cx + r * 0.78, cy, 64);
    ctx2d.fillText('W', cx - r * 0.78, cy, 64);

    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillText('MILS 6400', cx, cy + r * 0.34, 140);
  }, {
    width: 512, height: 512, roughness: 0.32, metalness: 0.12, clipCircle: true,
    dayEmissive: '#1C2E18', dayEmissiveIntensity: 0.10,
    nightEmissive: lumeHex, nightEmissiveIntensity: 0.48, nightUseAccent: true
  });
  mountSurfaceDecal('compass_dial_face', dialCardMesh, matDialDecal, [L.rDial * 1.80, L.rDial * 1.80], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const centerPinGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.013 * S, 0.010 * S], [0.007 * S, 0.016 * S], [0, 0.017 * S]
  ], 12);
  const centerPin = makeMesh('compass_needle_cap', centerPinGeo, matBrass);
  centerPin.position.set(0, dialCardY + 0.012 * S, L.dialZ);
  animGroup.add(centerPin);
  centerPinGeo.dispose();

  const crystalGeo = makeLatheProfile([
    [0, 0], [L.rBezelInner * 0.96, 0], [L.rBezelInner * 0.96, 0.007 * S],
    [L.rBezelInner * 0.65, 0.014 * S], [0, 0.017 * S]
  ], 28);
  const crystalMesh = markNamedPart(makeMesh('compass_crystal_lens', crystalGeo, matGlass, false));
  crystalMesh.position.set(0, L.bezelY + 0.008 * S, L.dialZ);
  animGroup.add(crystalMesh);
  crystalGeo.dispose();

  const bezelPivot = markNamedPart(mountPivotAtLocal('bezel_pivot', animGroup, [0, L.bezelY, L.dialZ], {
    role: 'bezel_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const bezelOffset = makeOffsetGroup(bezelPivot, 'bezel_rot_offset', { rot: [0, 0.45, 0] });

  const cogPts = makeCogPoints(28, L.rBezelOuter, L.rBezelOuter - 0.011 * S, 0.46);
  const bezelHole = [];
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    bezelHole.push([Math.cos(a) * L.rBezelInner, Math.sin(a) * L.rBezelInner]);
  }
  const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, L.bezelH, 0.004 * S, {
    axis: 'y', bevelSegments: 1, holes: [bezelHole]
  }));
  const bezelMesh = markNamedPart(makeMesh('compass_bezel_ring', bezelGeo, matTrim));
  bezelMesh.position.set(0, L.bezelH * 0.5, 0);
  bezelOffset.add(bezelMesh);
  bezelGeo.dispose();

  const lumeBarGeo = makeRoundedBox(0.016 * S, 0.009 * S, 0.044 * S, 0.003 * S, 1, 2.4);
  const bezelLume = makeMesh('compass_bezel_lume_index', lumeBarGeo, matLume, false);
  bezelLume.position.set(0, L.bezelH + 0.004 * S, -L.rBezelInner - 0.012 * S);
  bezelOffset.add(bezelLume);
  lumeBarGeo.dispose();

  const indexPipGeo = makeRoundedBox(0.012 * S, 0.008 * S, 0.016 * S, 0.003 * S, 1, 2.4);
  const bezelPip = makeMesh('compass_bezel_lume_45', indexPipGeo, matLume, false);
  bezelPip.position.set(Math.sin(Math.PI * 0.25) * (L.rBezelInner + 0.014 * S), L.bezelH + 0.004 * S, -Math.cos(Math.PI * 0.25) * (L.rBezelInner + 0.014 * S));
  bezelPip.rotation.y = -Math.PI * 0.25;
  bezelOffset.add(bezelPip);
  indexPipGeo.dispose();

  const rearPinGeo = makeLatheProfile([
    [0, -L.baseW * 0.34], [0.012 * S, -L.baseW * 0.34], [0.012 * S, L.baseW * 0.34], [0, L.baseW * 0.34]
  ], 12);
  const rearPin = makeMesh('compass_lid_hinge_pin', rearPinGeo, matMetal);
  rearPin.rotation.z = Math.PI * 0.5;
  rearPin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(rearPin);
  rearPinGeo.dispose();

  const knuckleGeo = makeLatheProfile([
    [0, -0.028 * S], [0.022 * S, -0.028 * S], [0.022 * S, 0.028 * S], [0, 0.028 * S]
  ], 14);
  for (const [ki, kx] of [[1, -L.baseW * 0.26], [2, L.baseW * 0.26]]) {
    const kn = makeMesh(`compass_hinge_knuckle_${ki}`, knuckleGeo, matBody);
    kn.rotation.z = Math.PI * 0.5;
    kn.position.set(kx, L.lidHingeY, L.lidHingeZ);
    animGroup.add(kn);
  }
  knuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.56, 0, 0] });

  const lidHalfW = L.baseW * 0.49;
  const lidLen = L.baseD * 0.99;
  const lidOuterPts = [
    [-lidHalfW, 0], [lidHalfW, 0], [lidHalfW, lidLen * 0.86],
    [lidHalfW * 0.78, lidLen], [-lidHalfW * 0.78, lidLen], [-lidHalfW, lidLen * 0.86]
  ];
  const winHalfW = L.baseW * 0.14;
  const winZ0 = lidLen * 0.24;
  const winZ1 = lidLen * 0.78;
  const winHolePts = [
    [-winHalfW, winZ0], [winHalfW, winZ0], [winHalfW, winZ1], [-winHalfW, winZ1]
  ];
  const lidFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lidOuterPts, L.lidThick, 0.007 * S, {
    axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 2, holes: [winHolePts]
  }));
  const lidMesh = markNamedPart(makeMesh('compass_lid_cover', lidFrameGeo, matBody));
  lidMesh.position.set(0, L.lidThick * 0.5, 0);
  lidOffset.add(lidMesh);
  lidFrameGeo.dispose();

  const wireMesh = markNamedPart(makeStrutBetween(
    'compass_sighting_wire',
    [0, L.lidThick * 0.48, winZ0 - 0.012 * S],
    [0, L.lidThick * 0.48, winZ1 + 0.012 * S],
    0.0042 * S, matBrass, { radialSeg: 8, parent: lidOffset }
  ));
  wireMesh.castShadow = false;

  const lidDotGeo = makeRoundedBox(0.018 * S, 0.008 * S, 0.018 * S, 0.003 * S, 1, 2.4);
  for (const [di, dz] of [[1, winZ0 - 0.036 * S], [2, winZ1 + 0.036 * S]]) {
    const dot = makeMesh(`compass_lid_lume_dot_${di}`, lidDotGeo, matLume, false);
    dot.position.set(0, 0.002 * S, dz);
    lidOffset.add(dot);
  }
  lidDotGeo.dispose();

  const lidEarGeo = makeLatheProfile([
    [0, -0.022 * S], [0.020 * S, -0.022 * S], [0.020 * S, 0.022 * S], [0, 0.022 * S]
  ], 12);
  for (const [ei, ex] of [[1, -L.baseW * 0.14], [2, L.baseW * 0.14]]) {
    const ear = makeMesh(`compass_lid_ear_${ei}`, lidEarGeo, matTrim);
    ear.rotation.z = Math.PI * 0.5;
    ear.position.set(ex, 0, 0);
    lidOffset.add(ear);
  }
  lidEarGeo.dispose();

  const lidLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.026 * S, 0.028 * S, 0.006 * S, 1, 2.6));
  const lidLatch = makeMesh('compass_lid_latch_lip', lidLatchGeo, matTrim);
  lidLatch.position.set(0, L.lidThick * 0.35, lidLen + 0.004 * S);
  lidOffset.add(lidLatch);
  lidLatchGeo.dispose();

  const matLidDecal = makeCanvasDecal('mat_compass_lid_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A3323';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#CFD8C8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EBF2E4';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LENSATIC 3H', w * 0.5, h * 0.38, w - 28);
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillText('USGI MIL-PRF', w * 0.5, h * 0.72, w - 28);
  }, { width: 256, height: 128, roughness: 0.52, metalness: 0.08 });
  mountSurfaceDecal('compass_lid_top_stencil', lidMesh, matLidDecal, [L.baseW * 0.54, L.baseD * 0.15], {
    face: '+y',
    offsetUV: [0, -lidLen * 0.38],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const lensPivot = markNamedPart(mountPivotAtLocal('lens_arm_pivot', animGroup, [0, L.lensHingeY, L.lensHingeZ], {
    role: 'eyepiece_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 115] },
    defaultOpenRatio: openAmount
  }));
  const lensOffset = makeOffsetGroup(lensPivot, 'lens_arm_offset', { rot: [openAmount * 0.92, 0, 0] });

  const armLen = 0.145 * S;
  const armOuterPts = [
    [-0.046 * S, 0], [0.046 * S, 0], [0.056 * S, -armLen * 0.65],
    [0.036 * S, -armLen], [0.012 * S, -armLen], [0, -armLen + 0.016 * S],
    [-0.012 * S, -armLen], [-0.036 * S, -armLen], [-0.056 * S, -armLen * 0.65]
  ];
  const rLensHole = 0.030 * S;
  const lensHolePts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    lensHolePts.push([Math.cos(a) * rLensHole, -armLen * 0.56 + Math.sin(a) * rLensHole]);
  }
  const lensArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armOuterPts, 0.020 * S, 0.004 * S, {
    axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1, holes: [lensHolePts]
  }));
  const lensArmMesh = markNamedPart(makeMesh('compass_lens_eyepiece', lensArmGeo, matTrim));
  lensArmMesh.position.set(0, 0.012 * S, 0);
  lensOffset.add(lensArmMesh);
  lensArmGeo.dispose();

  const magnifierGeo = makeLatheProfile([
    [0, 0], [rLensHole * 0.96, 0], [rLensHole * 0.96, 0.006 * S],
    [rLensHole * 0.6, 0.012 * S], [0, 0.014 * S]
  ], 18);
  const magnifierMesh = makeMesh('compass_magnifier_glass', magnifierGeo, matGlass, false);
  magnifierMesh.position.set(0, 0.009 * S, -armLen * 0.56);
  lensOffset.add(magnifierMesh);
  magnifierGeo.dispose();

  const lensPinGeo = makeLatheProfile([
    [0, -0.064 * S], [0.009 * S, -0.064 * S], [0.009 * S, 0.064 * S], [0, 0.064 * S]
  ], 10);
  const lensPin = makeMesh('compass_lens_hinge_pin', lensPinGeo, matBrass);
  lensPin.rotation.z = Math.PI * 0.5;
  lensPin.position.set(0, 0, 0);
  lensOffset.add(lensPin);
  lensPinGeo.dispose();

  const thumbPivot = markNamedPart(mountPivotAtLocal('thumb_ring_pivot', animGroup, [0, L.thumbHingeY, L.thumbHingeZ], {
    role: 'thumb_ring_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-145, 0] },
    defaultOpenRatio: openAmount
  }));
  const thumbFoldRot = -(1.0 - openAmount) * 1.42;
  const thumbOffset = makeOffsetGroup(thumbPivot, 'thumb_ring_offset', { rot: [thumbFoldRot, 0, 0] });

  const thumbPts = [
    [-0.044 * S, 0, -0.010 * S],
    [-0.068 * S, 0, 0.055 * S],
    [-0.054 * S, 0, 0.135 * S],
    [0, 0, 0.165 * S],
    [0.054 * S, 0, 0.135 * S],
    [0.068 * S, 0, 0.055 * S],
    [0.044 * S, 0, -0.010 * S]
  ];
  const thumbGeo = makeTaperedTube(thumbPts, 0.012 * S, 24, 10, {
    profile: 'strap', aspect: 1.5, normalHint: [0, 1, 0], capEnds: true
  });
  const thumbMesh = markNamedPart(makeMesh('compass_thumb_ring', thumbGeo, matMetal));
  thumbOffset.add(thumbMesh);
  thumbGeo.dispose();

  if (L.hasLanyardAndClip) {
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.036 * S, 0.042 * S, 0.007 * S, 1, 2.5));
    const lug = markNamedPart(makeMesh('compass_lanyard_lug', lugGeo, matBrass));
    lug.position.set(L.baseW * 0.5 + 0.010 * S, L.housingBottomY + L.baseH * 0.44, -L.baseD * 0.42);
    animGroup.add(lug);
    lugGeo.dispose();

    const dRingPts = [
      [0, 0, 0], [0.028 * S, 0, -0.012 * S], [0.034 * S, 0, -0.042 * S],
      [0.012 * S, 0, -0.052 * S], [-0.006 * S, 0, -0.024 * S]
    ];
    const dRingGeo = makeTaperedTube(dRingPts, 0.0065 * S, 16, 8, { closed: true, normalHint: [0, 1, 0] });
    const dRing = makeMesh('compass_lanyard_dring', dRingGeo, matMetal);
    dRing.position.set(L.baseW * 0.5 + 0.022 * S, L.housingBottomY + L.baseH * 0.44, -L.baseD * 0.42);
    animGroup.add(dRing);
    dRingGeo.dispose();

    const cordPts = [
      [L.baseW * 0.5 + 0.052 * S, L.housingBottomY + L.baseH * 0.42, -L.baseD * 0.46],
      [L.baseW * 0.5 + 0.110 * S, 0.032 * S, -L.baseD * 0.48],
      [L.baseW * 0.5 + 0.155 * S, 0.016 * S, -L.baseD * 0.24],
      [L.baseW * 0.5 + 0.125 * S, 0.016 * S, 0.04 * S],
      [L.baseW * 0.5 + 0.180 * S, 0.016 * S, 0.14 * S]
    ];
    const cordGeo = makeTaperedTube(cordPts, 0.011 * S, 20, 8, { profile: 'round', capEnds: true });
    const cordMesh = markNamedPart(makeMesh('compass_paracord_lanyard', cordGeo, matCord));
    animGroup.add(cordMesh);
    cordGeo.dispose();

    const clipPts = [
      [L.baseW * 0.5 + 0.018 * S, L.housingBottomY + L.baseH * 0.68, -0.08 * S],
      [L.baseW * 0.5 + 0.042 * S, L.housingBottomY + L.baseH * 0.62, -0.05 * S],
      [L.baseW * 0.5 + 0.046 * S, L.housingBottomY + L.baseH * 0.50, 0.08 * S],
      [L.baseW * 0.5 + 0.034 * S, L.housingBottomY + L.baseH * 0.46, 0.14 * S]
    ];
    const clipGeo = makeTaperedTube(clipPts, 0.0085 * S, 14, 8, {
      profile: 'strap', aspect: 2.2, normalHint: [1, 0, 0], capEnds: true
    });
    const clipMesh = markNamedPart(makeMesh('compass_belt_clip', clipGeo, matMetal));
    animGroup.add(clipMesh);
    clipGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.bezelY + L.bezelH, L.dialZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseMesh, {
    name: 'col_compass_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_compass_lid',
    type: 'box',
    parentNode: lidOffset,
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