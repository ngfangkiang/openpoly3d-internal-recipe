// Asset: giant_push_pin | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Oversized stylized vinyl-chibi push pin planted in a framed corkboard plinth with optional pinned map note.

export const meta = {
  id: 'giant_push_pin',
  name: 'Giant Push Pin',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_marker', 'obstacle_prop', 'customizable_colorway'],
  sceneTags: ['minigame', 'oversized', 'office', 'pushpin', 'marker', 'corkboard', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown medallion surface for stacking small props, pickups, or status VFX',
    front_entry: 'Front rim anchor on the corkboard plinth facing +Z'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_classic',
      options: ['crimson_classic', 'cobalt_office', 'amber_hazard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pinHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.35,
      max: 2.40,
      step: 0.05
    },
    hasPinnedNote: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    ribCount: {
      type: 'number',
      group: 'structure',
      default: 8,
      min: 0,
      max: 12,
      step: 4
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Crimson Pin',
      values: { colorway: 'crimson_classic', accentColor: '', pinHeight: 1.85, hasPinnedNote: true, ribCount: 8, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Smooth Cobalt',
      values: { colorway: 'cobalt_office', accentColor: '', pinHeight: 1.35, hasPinnedNote: false, ribCount: 0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Hazard Beacon Pin',
      values: { colorway: 'amber_hazard', accentColor: '', pinHeight: 2.40, hasPinnedNote: true, ribCount: 12, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Nighttime Waypoint Pin',
      values: { colorway: 'cobalt_office', accentColor: '#00E5FF', pinHeight: 1.95, hasPinnedNote: true, ribCount: 8, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Stubby 4-Rib Marker',
      values: { colorway: 'amber_hazard', accentColor: '#FF9E2C', pinHeight: 1.60, hasPinnedNote: false, ribCount: 4, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'giant_binder_clip',
    'oversized_sticky_note_pad',
    'giant_wooden_pencil',
    'corkboard_jump_pad'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeSubdividedSheet, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_classic', 'cobalt_office', 'amber_hazard'], 'crimson_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pinHeight = clamp(options.pinHeight, 1.35, 2.40, 1.85);
  const hasPinnedNote = options.hasPinnedNote !== undefined ? Boolean(options.hasPinnedNote) : true;
  const rawRibs = clampInt(options.ribCount, 0, 12, 8);
  const ribCount = Math.round(rawRibs / 4) * 4;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, pinHeight, hasPinnedNote, ribCount, nightMode, scale: scaleVal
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
    crimson_classic: {
      vinyl: '#D6384B',
      vinylTrim: '#FFF4E2',
      steel: '#BCC7D4',
      brass: '#D8A64A',
      cork: '#C59560',
      wood: '#7E502B',
      note: '#FFF1A8',
      glow: '#FF9E2C'
    },
    cobalt_office: {
      vinyl: '#2F6FD6',
      vinylTrim: '#EAF3FF',
      steel: '#C4D0DC',
      brass: '#C9A858',
      cork: '#BE8E5B',
      wood: '#5E422B',
      note: '#E6F7FF',
      glow: '#00E5FF'
    },
    amber_hazard: {
      vinyl: '#E89B28',
      vinylTrim: '#2E333B',
      steel: '#B2BECB',
      brass: '#D4A24C',
      cork: '#B98752',
      wood: '#543A26',
      note: '#FFE6C4',
      glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_classic;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = pinHeight * S;
  const baseH = 0.13 * S;
  const rCork = 0.56 * S;
  const rRimIn = rCork - 0.022 * S;
  const rRimOut = rCork + 0.055 * S;
  const needleLen = totalH * 0.42;
  const headH = totalH - baseH - needleLen;
  const rNeedle = 0.044 * S;
  const rSkirt = 0.34 * S;
  const rWaist = 0.165 * S;
  const rCrown = 0.31 * S;
  const rCap = rCrown * 0.72;
  const tiltRad = 0.13;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, totalH, baseH, rCork, rRimIn, rRimOut,
    needleLen, headH, rNeedle, rSkirt, rWaist, rCrown, rCap,
    tiltRad, hasPinnedNote, ribCount, smooth
  });

  const matVinyl = makeMat('mat_pin_vinyl', 'primary_surface', {
    color: pal.vinyl,
    roughness: 0.36,
    metalness: 0.04,
    clearcoat: 0.35,
    clearcoatRoughness: 0.24,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_pin_trim', 'secondary_trim', {
    color: pal.vinylTrim,
    roughness: 0.44,
    metalness: 0.04
  });
  const matSteel = makeMat('mat_pin_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_pin_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.28,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matCork = makeMat('mat_cork_base', 'wood_natural', {
    color: pal.cork,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cork',
    normalScale: 0.85
  });
  const matWood = makeMat('mat_cork_rim', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matNote = makeMat('mat_note_paper', 'cloth_accent', {
    color: pal.note,
    roughness: 0.82,
    metalness: 0.0,
    side: THREE.DoubleSide
  });
  const matGlass = makeMat('mat_pin_lens', 'glass_clear', {
    color: '#DDF4FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_pin_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_classic;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pin_vinyl) matByName.mat_pin_vinyl.color.set(p.vinyl);
    if (matByName.mat_pin_trim) matByName.mat_pin_trim.color.set(p.vinylTrim);
    if (matByName.mat_pin_steel) matByName.mat_pin_steel.color.set(p.steel);
    if (matByName.mat_pin_brass) matByName.mat_pin_brass.color.set(p.brass);
    if (matByName.mat_cork_base) matByName.mat_cork_base.color.set(p.cork);
    if (matByName.mat_cork_rim) matByName.mat_cork_rim.color.set(p.wood);
    if (matByName.mat_note_paper) matByName.mat_note_paper.color.set(p.note);
    if (matByName.mat_pin_glow) {
      matByName.mat_pin_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pin_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_pin_glow, gHex, 1.35);
    }
  });

  const latheSeg = lodSeg(28, 16);

  // --- 1. Corkboard Plinth & Framed Rim ---
  const corkGeo = makeLatheProfile([
    [0, 0],
    [L.rCork, 0],
    [L.rCork, L.baseH * 0.88],
    [L.rCork - 0.014 * S, L.baseH],
    [0, L.baseH]
  ], latheSeg, null, 45);
  const corkPlinth = markNamedPart(makeMesh('cork_plinth', corkGeo, matCork));
  animGroup.add(corkPlinth);
  corkGeo.dispose();

  const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rRimIn, 0],
    [L.rRimOut - 0.016 * S, 0],
    [L.rRimOut, 0.020 * S],
    [L.rRimOut, L.baseH * 0.90],
    [L.rRimOut - 0.016 * S, L.baseH * 1.12],
    [L.rRimIn + 0.010 * S, L.baseH * 1.12],
    [L.rRimIn, L.baseH * 0.98],
    [L.rRimIn, 0]
  ], latheSeg, null, 38));
  const corkRim = markNamedPart(makeMesh('cork_wood_rim', rimGeo, matWood));
  animGroup.add(corkRim);
  rimGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
  const studRadius = (L.rRimIn + L.rRimOut) * 0.5;
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const stud = makeMesh(`cork_rim_stud_${i + 1}`, studGeo, matBrass);
    stud.position.set(Math.cos(ang) * studRadius, L.baseH * 1.12, Math.sin(ang) * studRadius);
    stud.scale.set(1, 0.65, 1);
    animGroup.add(stud);
  }
  studGeo.dispose();

  const grommetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.baseH - 0.018 * S],
    [L.rNeedle * 2.4, L.baseH - 0.018 * S],
    [L.rNeedle * 2.55, L.baseH + 0.012 * S],
    [L.rNeedle * 1.75, L.baseH + 0.026 * S],
    [0, L.baseH + 0.026 * S]
  ], lodSeg(18, 12), null, 40));
  const grommetMesh = markNamedPart(makeMesh('cork_entry_grommet', grommetGeo, matBrass));
  animGroup.add(grommetMesh);
  grommetGeo.dispose();

  // --- 2. Optional Pinned Map / Memo Note ---
  if (L.hasPinnedNote) {
    const noteW = 0.48 * S;
    const noteD = 0.42 * S;
    const noteGeo = makeSubdividedSheet(noteW, noteD, 0.009 * S, {
      segX: 8,
      segY: 8,
      curveZ: 0.032 * S,
      slopeZ: 0.012 * S,
      wrapCurvX: -0.22,
      centered: true
    });
    const noteMesh = markNamedPart(makeMesh('pinned_note_sheet', noteGeo, matNote));
    noteMesh.rotation.set(-Math.PI * 0.5, 0.22, 0);
    noteMesh.position.set(0.11 * S, L.baseH + 0.014 * S, 0.12 * S);
    animGroup.add(noteMesh);
    noteGeo.dispose();

    const matNoteDecal = makeCanvasDecal('mat_pinned_note_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#C99A3B';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.strokeStyle = 'rgba(72, 54, 34, 0.28)';
      ctx2d.lineWidth = 3;
      for (let row = 1; row <= 4; row++) {
        const y = 64 + row * 38;
        ctx2d.beginPath();
        ctx2d.moveTo(26, y);
        ctx2d.lineTo(w - 26, y);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#B82E3E';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('TARGET ZONE', w * 0.5, 52, w - 44);
      ctx2d.strokeStyle = '#2F6FD6';
      ctx2d.lineWidth = 5;
      ctx2d.setLineDash([10, 8]);
      ctx2d.beginPath();
      ctx2d.moveTo(46, 198);
      ctx2d.quadraticCurveTo(128, 124, 206, 170);
      ctx2d.stroke();
      ctx2d.setLineDash([]);
      ctx2d.fillStyle = '#D6384B';
      ctx2d.beginPath();
      ctx2d.arc(206, 170, 14, 0, Math.PI * 2);
      ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.78, metalness: 0.0 });

    mountSurfaceDecal('pinned_note_decal', noteMesh, matNoteDecal, [noteW * 0.78, noteD * 0.76], {
      face: '+y',
      offsetUV: [0.02 * S, -0.02 * S],
      surfaceOffset: 0.005 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });

    const miniPinGeo = makeLatheProfile([
      [0, 0],
      [0.010 * S, 0],
      [0.010 * S, 0.026 * S],
      [0.036 * S, 0.028 * S],
      [0.036 * S, 0.044 * S],
      [0.024 * S, 0.052 * S],
      [0, 0.052 * S]
    ], lodSeg(14, 10), null, 40);
    const miniTack = makeMesh('pinned_note_corner_tack', miniPinGeo, matBrass);
    miniTack.position.set(0.28 * S, L.baseH - 0.004 * S, 0.26 * S);
    miniTack.rotation.set(0.08, 0, -0.06);
    animGroup.add(miniTack);
    miniPinGeo.dispose();
  }

  // --- 3. Giant Push Pin Pivot & Jaunty Offset ---
  const pinPivot = markNamedPart(mountPivotAtLocal('pin_pivot', animGroup, [0, L.baseH, 0], {
    role: 'spring_post',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-12, 12], z: [-12, 12] }
  }));
  const pinTiltOffset = makeOffsetGroup(pinPivot, 'pin_tilt_offset', {
    rot: [L.tiltRad, 0, -L.tiltRad * 0.45]
  });

  // Steel needle shaft embedded into cork and vinyl head
  const needleGeo = makeLatheProfile([
    [0, -0.055 * S],
    [L.rNeedle * 0.22, -0.055 * S],
    [L.rNeedle, 0.045 * S],
    [L.rNeedle, L.needleLen + 0.05 * S],
    [0, L.needleLen + 0.05 * S]
  ], lodSeg(20, 12), null, 45);
  const needleMesh = markNamedPart(makeMesh('pin_steel_needle', needleGeo, matSteel));
  pinTiltOffset.add(needleMesh);
  needleGeo.dispose();

  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.needleLen - 0.055 * S],
    [L.rNeedle * 1.48, L.needleLen - 0.055 * S],
    [L.rNeedle * 1.72, L.needleLen - 0.022 * S],
    [L.rNeedle * 2.15, L.needleLen + 0.015 * S],
    [0, L.needleLen + 0.015 * S]
  ], lodSeg(20, 12), null, 38));
  const ferruleMesh = markNamedPart(makeMesh('pin_steel_ferrule', ferruleGeo, matSteel));
  pinTiltOffset.add(ferruleMesh);
  ferruleGeo.dispose();

  // Iconic spool-shaped vinyl push pin head
  const y0 = L.needleLen;
  const h = L.headH;
  const bodyGeo = makeLatheProfile([
    [0, y0],
    [L.rSkirt * 0.48, y0],
    [L.rSkirt * 0.92, y0 + h * 0.04],
    [L.rSkirt, y0 + h * 0.13],
    [L.rSkirt * 0.96, y0 + h * 0.21],
    [L.rWaist * 1.14, y0 + h * 0.34],
    [L.rWaist, y0 + h * 0.52],
    [L.rWaist * 1.12, y0 + h * 0.70],
    [L.rCrown * 0.94, y0 + h * 0.82],
    [L.rCrown, y0 + h * 0.90],
    [L.rCrown * 0.95, y0 + h * 0.98],
    [L.rCrown * 0.82, y0 + h],
    [0, y0 + h]
  ], latheSeg, null, 50);
  const pinBodyMesh = markNamedPart(makeMesh('pin_vinyl_body', bodyGeo, matVinyl));
  pinTiltOffset.add(pinBodyMesh);
  bodyGeo.dispose();

  // Secondary contrast rings on lower skirt & upper crown rim
  const skirtRingGeo = new THREE.TorusGeometry(L.rSkirt * 0.96, 0.020 * S, 10, latheSeg);
  const skirtRing = makeMesh('pin_skirt_band', skirtRingGeo, matTrim);
  skirtRing.rotation.x = Math.PI * 0.5;
  skirtRing.position.set(0, y0 + h * 0.15, 0);
  pinTiltOffset.add(skirtRing);
  skirtRingGeo.dispose();

  const crownRimGeo = new THREE.TorusGeometry(L.rCrown * 0.95, 0.018 * S, 10, latheSeg);
  const crownRim = makeMesh('pin_crown_rim', crownRimGeo, matTrim);
  crownRim.rotation.x = Math.PI * 0.5;
  crownRim.position.set(0, y0 + h * 0.91, 0);
  pinTiltOffset.add(crownRim);
  crownRimGeo.dispose();

  // Structural grip ribs around concave waist (driven by ribCount knob)
  if (L.ribCount > 0) {
    const ribH = h * 0.44;
    const ribGeo = makeRoundedBox(0.032 * S, ribH, 0.048 * S, 0.010 * S, 2, L.smooth);
    for (let i = 0; i < L.ribCount; i++) {
      const ang = (i / L.ribCount) * Math.PI * 2;
      const rPlace = L.rWaist + 0.008 * S;
      const rib = makeMesh(`pin_grip_rib_${i + 1}`, ribGeo, matTrim);
      rib.position.set(Math.sin(ang) * rPlace, y0 + h * 0.52, Math.cos(ang) * rPlace);
      rib.rotation.y = ang;
      pinTiltOffset.add(rib);
    }
    ribGeo.dispose();
  }

  // Chunky brass rivets on upper skirt shoulder
  const collarStudGeo = new THREE.SphereGeometry(0.017 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const cs = makeMesh(`pin_skirt_stud_${i + 1}`, collarStudGeo, matBrass);
    cs.position.set(Math.cos(ang) * L.rSkirt * 0.72, y0 + h * 0.24, Math.sin(ang) * L.rSkirt * 0.72);
    pinTiltOffset.add(cs);
  }
  collarStudGeo.dispose();

  // --- 4. Top-Down Hero Medallion, Glow Ring & Glossy Lens ---
  const capGeo = makeLatheProfile([
    [0, y0 + h - 0.008 * S],
    [L.rCap, y0 + h - 0.008 * S],
    [L.rCap, y0 + h + 0.012 * S],
    [L.rCap - 0.010 * S, y0 + h + 0.018 * S],
    [0, y0 + h + 0.018 * S]
  ], latheSeg, null, 40);
  const crownCapMesh = markNamedPart(makeMesh('pin_crown_cap', capGeo, matTrim));
  pinTiltOffset.add(crownCapMesh);
  capGeo.dispose();

  const bezelGeo = new THREE.TorusGeometry(L.rCap + 0.016 * S, 0.016 * S, 10, latheSeg);
  const bezelMesh = makeMesh('pin_crown_bezel', bezelGeo, matBrass);
  bezelMesh.rotation.x = Math.PI * 0.5;
  bezelMesh.position.set(0, y0 + h + 0.012 * S, 0);
  pinTiltOffset.add(bezelMesh);
  bezelGeo.dispose();

  const glowRingGeo = new THREE.TorusGeometry(L.rCap - 0.004 * S, 0.011 * S, 10, latheSeg);
  const glowRing = markNamedPart(makeMesh('pin_crown_glow_ring', glowRingGeo, matGlow, false));
  glowRing.rotation.x = Math.PI * 0.5;
  glowRing.position.set(0, y0 + h + 0.020 * S, 0);
  pinTiltOffset.add(glowRing);
  glowRingGeo.dispose();

  const matEmblemDecal = makeCanvasDecal('mat_pin_top_emblem', (ctx2d, w, h2) => {
    const cx = w * 0.5;
    const cy = h2 * 0.5;
    ctx2d.fillStyle = '#262C36';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#D8A64A';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.39, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#FFF4E2';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.25, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? w * 0.17 : w * 0.075;
      const a = (i / 10) * Math.PI * 2 - Math.PI * 0.5;
      const px = cx + Math.cos(a) * r;
      const py = cy + Math.sin(a) * r;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.18 });

  mountSurfaceDecal('pin_top_emblem_decal', crownCapMesh, matEmblemDecal, [L.rCap * 1.72, L.rCap * 1.72], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: pinTiltOffset
  });

  const lensGeo = makeLatheProfile([
    [0, y0 + h + 0.025 * S],
    [L.rCap * 0.90, y0 + h + 0.025 * S],
    [L.rCap * 0.62, y0 + h + 0.044 * S],
    [0, y0 + h + 0.052 * S]
  ], lodSeg(22, 14), null, 60);
  const lensMesh = makeMesh('pin_crown_lens', lensGeo, matGlass, false);
  pinTiltOffset.add(lensMesh);
  lensGeo.dispose();

  // --- 5. Asymmetric Focal Accent: Side Brass Eyelet & Hanging Tag ---
  const eyeletGeo = new THREE.TorusGeometry(0.036 * S, 0.011 * S, 8, 16);
  const eyelet = markNamedPart(makeMesh('pin_side_eyelet', eyeletGeo, matBrass));
  eyelet.position.set(L.rCrown + 0.014 * S, y0 + h * 0.88, 0);
  pinTiltOffset.add(eyelet);
  eyeletGeo.dispose();

  const tagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.044 * S, 0.055 * S],
    [0.044 * S, 0.055 * S],
    [0.052 * S, -0.085 * S],
    [0, -0.118 * S],
    [-0.052 * S, -0.085 * S]
  ], 0.016 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const sideTag = markNamedPart(makeMesh('pin_side_tag', tagGeo, matBrass));
  sideTag.position.set(L.rCrown + 0.044 * S, y0 + h * 0.88 - 0.082 * S, 0);
  sideTag.rotation.set(0.06, -0.22, 0.14);
  pinTiltOffset.add(sideTag);
  tagGeo.dispose();

  const tagGlowGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  const tagGlow = makeMesh('pin_tag_beacon', tagGlowGeo, matGlow, false);
  tagGlow.position.set(L.rCrown + 0.044 * S, y0 + h * 0.88 - 0.088 * S, 0.012 * S);
  pinTiltOffset.add(tagGlow);
  tagGlowGeo.dispose();

  // --- 6. Sockets & Analytical Colliders ---
  addSocket('top_stack', pinTiltOffset, [0, y0 + h + 0.052 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, L.baseH, L.rRimOut + 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([corkPlinth, corkRim], {
    name: 'col_cork_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([needleMesh, pinBodyMesh], {
    name: 'col_pin_shaft_head',
    type: 'capsule',
    parentNode: pinTiltOffset,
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