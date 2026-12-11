// Asset: brass_pocket_compass | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Stylized antique brass pocket compass with hollow dial basin, hinged domed sighting lid, rotating magnetic needle, and optional coiled fob chain.

export const meta = {
  id: 'brass_pocket_compass',
  name: 'Brass Pocket Compass',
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
  affordances: ['placeable_floor', 'openable_container', 'directional_guide', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'compass', 'brass', 'navigation', 'explorer', 'antique', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of compass dial well for status glow or miniature relic',
    top_stack: 'Top crown of hinged brass lid for stacking small props or tokens'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'antique_brass',
      options: ['antique_brass', 'admiralty_bronze', 'alpine_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.34,
      max: 0.56,
      step: 0.02
    },
    hasFobChain: {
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
      label: 'Explorer Brass Compass',
      values: { colorway: 'antique_brass', accentColor: '', caseDiameter: 0.44, hasFobChain: true, openAmount: 0.65, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Pocket Carry',
      values: { colorway: 'alpine_steel', accentColor: '', caseDiameter: 0.34, hasFobChain: false, openAmount: 0.0, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Admiral Survey Compass',
      values: { colorway: 'admiralty_bronze', accentColor: '#FF9E2C', caseDiameter: 0.56, hasFobChain: true, openAmount: 0.90, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Radium Night Navigator',
      values: { colorway: 'antique_brass', accentColor: '#00E5FF', caseDiameter: 0.46, hasFobChain: true, openAmount: 0.75, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Field Stripped Compass',
      values: { colorway: 'admiralty_bronze', accentColor: '#FF3B6B', caseDiameter: 0.50, hasFobChain: false, openAmount: 0.50, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'rolled_explorer_map',
    'brass_camping_lantern',
    'leather_field_canteen',
    'folding_pocket_spyglass'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeCogPoints, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['antique_brass', 'admiralty_bronze', 'alpine_steel'], 'antique_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseDiameter = clamp(options.caseDiameter, 0.34, 0.56, 0.44);
  const hasFobChain = options.hasFobChain !== undefined ? Boolean(options.hasFobChain) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.65);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, caseDiameter, hasFobChain, openAmount, nightMode, scale: scaleVal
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
    antique_brass: {
      brass: '#D4A24C', bronze: '#8C6239', iron: '#3A414A', leather: '#6E4226',
      dial: '#F7EED8', needle: '#C93B4B', lume: '#00E5FF', mirror: '#C9D6E2'
    },
    admiralty_bronze: {
      brass: '#B88446', bronze: '#5C412A', iron: '#2E353F', leather: '#4F2E1D',
      dial: '#EFE3C6', needle: '#D94336', lume: '#FF9E2C', mirror: '#C2CED9'
    },
    alpine_steel: {
      brass: '#B8C4D0', bronze: '#687686', iron: '#2F3640', leather: '#3D342E',
      dial: '#EEF5FB', needle: '#E04055', lume: '#3FB950', mirror: '#D6E2EE'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.antique_brass;
  const lumeHex = resolveHex(accentColor, pal.lume);

  const S = scaleVal;
  const rCase = caseDiameter * 0.5 * S;
  const caseH = 0.094 * S;
  const wallT = 0.026 * S;
  const rInner = rCase - wallT;
  const dialY = 0.044 * S;
  const dialThick = 0.009 * S;
  const rDial = rInner - 0.004 * S;
  const glassY = 0.080 * S;
  const lidDomH = 0.052 * S;
  const lidHingeY = caseH;
  const lidHingeZ = -rCase - 0.012 * S;
  const lidCenterZ = -lidHingeZ;
  const rMedallion = rCase * 0.44;
  const rMirror = rInner * 0.74;
  const rCrown = 0.036 * S;
  const rBow = 0.058 * S;

  const L = strictLayout({
    S, rCase, caseH, wallT, rInner, dialY, dialThick, rDial, glassY,
    lidDomH, lidHingeY, lidHingeZ, lidCenterZ, rMedallion, rMirror, rCrown, rBow
  });

  const smoothSeg = lodSeg(32, 18);
  const medSeg = lodSeg(20, 12);
  const smallSeg = lodSeg(12, 8);
  const weather = roleProfile.weatheringPreset || 'subtle';

  const matBrass = makeMat('mat_compass_brass', 'primary_surface', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: weather
  });
  const matBronze = makeMat('mat_compass_bronze', 'secondary_trim', {
    color: pal.bronze, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: weather
  });
  const matIron = makeMat('mat_compass_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84
  });
  const matLeather = makeMat('mat_compass_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.78, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matDialBase = makeMat('mat_compass_dial_base', 'wood_natural', {
    color: pal.dial, roughness: 0.68, metalness: 0.02
  });
  const matNeedle = makeMat('mat_compass_needle', 'cloth_accent', {
    color: pal.needle, roughness: 0.22, metalness: 0.28
  });
  const matMirror = makeMat('mat_compass_mirror', 'metal_hardware', {
    color: pal.mirror, roughness: 0.08, metalness: 0.58, hdrMetalness: 0.95
  });
  const matGlass = makeMat('mat_compass_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.24, depthWrite: false, side: THREE.FrontSide
  });
  const matLume = makeMat('mat_compass_lume', 'emissive_core', {
    color: lumeHex, roughness: 0.14, metalness: 0.12,
    emissive: lumeHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: lumeHex, dayEmissiveIntensity: 0.16,
    nightEmissive: lumeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_compass_rose_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.49;
    const grad = ctx2d.createRadialGradient(cx, cy, rad * 0.1, cx, cy, rad);
    grad.addColorStop(0, '#FFF9EB');
    grad.addColorStop(0.76, '#F2E5C4');
    grad.addColorStop(1, '#D6BE8E');
    ctx2d.fillStyle = grad;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#3B2C1A';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.94, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.80, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let deg = 0; deg < 360; deg += 5) {
      const a = (deg - 90) * Math.PI / 180;
      const major = deg % 30 === 0;
      const mid = deg % 15 === 0;
      const rOut = rad * 0.93;
      const rIn = major ? rad * 0.81 : (mid ? rad * 0.85 : rad * 0.88);
      ctx2d.strokeStyle = major ? '#261C12' : '#5E4A30';
      ctx2d.lineWidth = major ? 4 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rIn, cy + Math.sin(a) * rIn);
      ctx2d.lineTo(cx + Math.cos(a) * rOut, cy + Math.sin(a) * rOut);
      ctx2d.stroke();
    }

    for (let i = 0; i < 8; i++) {
      const a = (i * 45 - 90) * Math.PI / 180;
      const isCard = i % 2 === 0;
      const tipR = isCard ? rad * 0.62 : rad * 0.44;
      const sideR = isCard ? rad * 0.14 : rad * 0.10;
      const aL = a - Math.PI * 0.125;
      const aR = a + Math.PI * 0.125;

      ctx2d.fillStyle = isCard ? '#261C12' : '#7A5B34';
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + Math.cos(a) * tipR, cy + Math.sin(a) * tipR);
      ctx2d.lineTo(cx + Math.cos(aR) * sideR, cy + Math.sin(aR) * sideR);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.fillStyle = isCard ? '#D4A24C' : '#C69D55';
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + Math.cos(a) * tipR, cy + Math.sin(a) * tipR);
      ctx2d.lineTo(cx + Math.cos(aL) * sideR, cy + Math.sin(aL) * sideR);
      ctx2d.closePath();
      ctx2d.fill();
    }

    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 48px Georgia, serif';
    const cardinals = [
      { t: 'N', x: cx, y: cy + rad * 0.70, c: '#B82936' },
      { t: 'S', x: cx, y: cy - rad * 0.70, c: '#261C12' },
      { t: 'W', x: cx + rad * 0.70, y: cy, c: '#261C12' },
      { t: 'E', x: cx - rad * 0.70, y: cy, c: '#261C12' }
    ];
    for (const cd of cardinals) {
      ctx2d.fillStyle = cd.c;
      ctx2d.fillText(cd.t, cd.x, cd.y, 64);
    }

    ctx2d.font = 'bold 20px Georgia, serif';
    ctx2d.fillStyle = '#5E4A30';
    ctx2d.fillText('NE', cx - rad * 0.44, cy + rad * 0.44, 42);
    ctx2d.fillText('NW', cx + rad * 0.44, cy + rad * 0.44, 42);
    ctx2d.fillText('SE', cx - rad * 0.44, cy - rad * 0.44, 42);
    ctx2d.fillText('SW', cx + rad * 0.44, cy - rad * 0.44, 42);
  }, {
    width: 512, height: 512, clipCircle: true, roughness: 0.46, metalness: 0.06,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: lumeHex, nightEmissiveIntensity: 0.45,
    nightUseAccent: true
  });

  const matLidDecal = makeCanvasDecal('mat_compass_lid_emblem', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.48;
    ctx2d.fillStyle = '#6E4C24';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#E6BD6A';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#E6BD6A';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.72, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI * 0.5;
      ctx2d.fillStyle = '#F2CE7E';
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.66, cy + Math.sin(a) * rad * 0.66);
      ctx2d.lineTo(cx + Math.cos(a + 0.5) * rad * 0.16, cy + Math.sin(a + 0.5) * rad * 0.16);
      ctx2d.lineTo(cx, cy);
      ctx2d.lineTo(cx + Math.cos(a - 0.5) * rad * 0.16, cy + Math.sin(a - 0.5) * rad * 0.16);
      ctx2d.closePath();
      ctx2d.fill();
    }

    ctx2d.fillStyle = '#FFF3D1';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.45 });

  const matSightDecal = makeCanvasDecal('mat_compass_sight_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.48;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B3440';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.90, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - rad * 0.86);
    ctx2d.lineTo(cx, cy + rad * 0.86);
    ctx2d.moveTo(cx - rad * 0.35, cy);
    ctx2d.lineTo(cx + rad * 0.35, cy);
    ctx2d.stroke();

    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.18, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.16, metalness: 0.35 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.antique_brass;
    const lHex = rHex(applied.accentColor, p.lume);
    if (matByName.mat_compass_brass) matByName.mat_compass_brass.color.set(p.brass);
    if (matByName.mat_compass_bronze) matByName.mat_compass_bronze.color.set(p.bronze);
    if (matByName.mat_compass_iron) matByName.mat_compass_iron.color.set(p.iron);
    if (matByName.mat_compass_leather) matByName.mat_compass_leather.color.set(p.leather);
    if (matByName.mat_compass_dial_base) matByName.mat_compass_dial_base.color.set(p.dial);
    if (matByName.mat_compass_needle) matByName.mat_compass_needle.color.set(p.needle);
    if (matByName.mat_compass_mirror) matByName.mat_compass_mirror.color.set(p.mirror);
    if (matByName.mat_compass_lume) {
      matByName.mat_compass_lume.color.set(lHex);
      setDayEmissive(matByName.mat_compass_lume, lHex, 0.16);
      setNightEmissive(matByName.mat_compass_lume, lHex, 1.45);
    }
    if (matByName.mat_compass_rose_decal) {
      setDayEmissive(matByName.mat_compass_rose_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_compass_rose_decal, lHex, 0.45);
    }
  });

  // ---- Primary: Hollow Watertight Brass Case Basin ----
  const caseGeo = makeLatheProfile([
    [0, 0],
    [L.rCase * 0.86, 0],
    [L.rCase * 0.94, 0.010 * S],
    [L.rCase * 1.00, 0.028 * S],
    [L.rCase * 1.018, 0.050 * S],
    [L.rCase * 0.992, 0.078 * S],
    [L.rCase * 0.960, L.caseH],
    [L.rInner, L.caseH],
    [L.rInner, L.dialY + 0.008 * S],
    [L.rInner * 0.95, L.dialY],
    [0, L.dialY]
  ], smoothSeg);
  const caseMesh = markNamedPart(makeMesh('compass_case_base', caseGeo, matBrass));
  animGroup.add(caseMesh);
  caseGeo.dispose();

  const eqBandGeo = makeLatheProfile([
    [L.rCase * 0.985, 0.036 * S],
    [L.rCase * 1.036, 0.042 * S],
    [L.rCase * 1.036, 0.058 * S],
    [L.rCase * 0.985, 0.064 * S],
    [L.rCase * 0.985, 0.036 * S]
  ], smoothSeg);
  const eqBand = markNamedPart(makeMesh('compass_equator_band', eqBandGeo, matBronze));
  animGroup.add(eqBand);
  eqBandGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.036 * S, 0.026 * S, 0.006 * S, 1, 2.5));
  for (const [idx, deg] of [35, 145, 215, 325].entries()) {
    const a = deg * Math.PI / 180;
    const lug = makeMesh(`compass_rim_lug_${idx + 1}`, lugGeo, matBronze);
    lug.position.set(Math.cos(a) * (L.rCase - 0.004 * S), 0.050 * S, Math.sin(a) * (L.rCase - 0.004 * S));
    lug.rotation.y = -a + Math.PI * 0.5;
    animGroup.add(lug);
  }
  lugGeo.dispose();

  // ---- Secondary: Interior Compass Dial, Chapter Ring & Luminous Cardinal Pips ----
  const dialPlateGeo = makeLatheProfile([
    [0, L.dialY - 0.004 * S],
    [L.rDial, L.dialY - 0.004 * S],
    [L.rDial, L.dialY + L.dialThick],
    [0, L.dialY + L.dialThick]
  ], smoothSeg);
  const dialPlate = markNamedPart(makeMesh('compass_dial_plate', dialPlateGeo, matDialBase));
  animGroup.add(dialPlate);
  dialPlateGeo.dispose();

  mountSurfaceDecal('compass_rose_decal', dialPlate, matDialDecal, [L.rDial * 1.78, L.rDial * 1.78], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const chapterGeo = makeLatheProfile([
    [L.rInner - 0.024 * S, L.dialY + 0.004 * S],
    [L.rInner + 0.004 * S, L.dialY + 0.004 * S],
    [L.rInner + 0.004 * S, L.dialY + 0.022 * S],
    [L.rInner - 0.012 * S, L.dialY + 0.022 * S],
    [L.rInner - 0.024 * S, L.dialY + 0.012 * S],
    [L.rInner - 0.024 * S, L.dialY + 0.004 * S]
  ], smoothSeg);
  const chapterRing = markNamedPart(makeMesh('compass_chapter_ring', chapterGeo, matBronze));
  animGroup.add(chapterRing);
  chapterGeo.dispose();

  const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
  const rPip = L.rInner - 0.011 * S;
  for (const [tag, px, pz] of [['n', 0, rPip], ['s', 0, -rPip], ['e', -rPip, 0], ['w', rPip, 0]]) {
    const pip = makeMesh(`compass_lume_pip_${tag}`, pipGeo, matLume, false);
    pip.position.set(px, L.dialY + 0.023 * S, pz);
    pip.scale.set(1.0, 0.55, 1.0);
    animGroup.add(pip);
  }
  pipGeo.dispose();

  // ---- Articulated Magnetic Compass Needle (Autonomous Rotary Joint) ----
  const pinGeo = makeLatheProfile([
    [0, L.dialY - 0.004 * S],
    [0.018 * S, L.dialY - 0.004 * S],
    [0.016 * S, L.dialY + 0.016 * S],
    [0.011 * S, L.dialY + 0.028 * S],
    [0.014 * S, L.dialY + 0.032 * S],
    [0, L.dialY + 0.036 * S]
  ], smallSeg);
  const centerPin = markNamedPart(makeMesh('compass_center_pin', pinGeo, matBrass));
  animGroup.add(centerPin);
  pinGeo.dispose();

  const needlePivot = markNamedPart(mountPivotAtLocal('needle_pivot', animGroup, [0, L.dialY + 0.022 * S, 0], {
    role: 'compass_needle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));
  const needleOffset = makeOffsetGroup(needlePivot, 'needle_yaw_offset', { rot: [0, 0.24, 0] });

  const needleLen = L.rDial * 0.78;
  const needleHalfW = 0.020 * S;
  const northGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, needleLen], [needleHalfW, 0], [-needleHalfW, 0]],
    0.007 * S, 0.0025 * S, { axis: 'y', bevelSegments: 1 }
  ));
  const needleNorth = markNamedPart(makeMesh('compass_needle_north', northGeo, matNeedle));
  needleOffset.add(needleNorth);
  northGeo.dispose();

  const southGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, -needleLen], [-needleHalfW, 0], [needleHalfW, 0]],
    0.007 * S, 0.0025 * S, { axis: 'y', bevelSegments: 1 }
  ));
  const needleSouth = markNamedPart(makeMesh('compass_needle_south', southGeo, matIron));
  needleOffset.add(needleSouth);
  southGeo.dispose();

  const needleLumeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0)));
  const needleLume = makeMesh('compass_needle_lume', needleLumeGeo, matLume, false);
  needleLume.position.set(0, 0.005 * S, needleLen * 0.72);
  needleLume.scale.set(0.7, 0.45, 1.35);
  needleOffset.add(needleLume);
  needleLumeGeo.dispose();

  // ---- Beveled Glass Crystal & Retainer Bezel ----
  const glassGeo = makeLatheProfile([
    [0, L.glassY + 0.006 * S],
    [L.rInner * 0.55, L.glassY + 0.004 * S],
    [L.rInner - 0.003 * S, L.glassY],
    [L.rInner - 0.003 * S, L.glassY - 0.005 * S],
    [L.rInner * 0.55, L.glassY - 0.001 * S],
    [0, L.glassY + 0.001 * S]
  ], smoothSeg);
  const glassLens = markNamedPart(makeMesh('compass_glass_lens', glassGeo, matGlass, false));
  animGroup.add(glassLens);
  glassGeo.dispose();

  const bezelGeo = makeLatheProfile([
    [L.rInner - 0.010 * S, L.caseH - 0.014 * S],
    [L.rCase * 0.972, L.caseH - 0.014 * S],
    [L.rCase * 0.972, L.caseH + 0.006 * S],
    [L.rInner - 0.006 * S, L.caseH + 0.006 * S],
    [L.rInner - 0.010 * S, L.caseH - 0.004 * S],
    [L.rInner - 0.010 * S, L.caseH - 0.014 * S]
  ], smoothSeg);
  const bezelMesh = markNamedPart(makeMesh('compass_glass_bezel', bezelGeo, matBrass));
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  // ---- Front Push-Button Latch (+Z) & Side Knurled Bezel Crown (+X) ----
  const claspHouseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.036 * S, 0.010 * S, 1, 2.5));
  const claspHouse = markNamedPart(makeMesh('compass_clasp_housing', claspHouseGeo, matBronze));
  claspHouse.position.set(0, L.caseH * 0.56, L.rCase + 0.002 * S);
  animGroup.add(claspHouse);
  claspHouseGeo.dispose();

  const btnGeo = makeLatheProfile([
    [0, 0],
    [0.019 * S, 0],
    [0.021 * S, 0.016 * S],
    [0.018 * S, 0.024 * S],
    [0, 0.028 * S]
  ], medSeg);
  const pushBtn = markNamedPart(makeMesh('compass_clasp_button', btnGeo, matBrass));
  pushBtn.rotation.x = Math.PI * 0.5;
  pushBtn.position.set(0, L.caseH * 0.56, L.rCase + 0.014 * S);
  animGroup.add(pushBtn);
  btnGeo.dispose();

  const claspJewel = makeMesh('compass_clasp_jewel', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0))), matLume, false);
  claspJewel.position.set(0, L.caseH * 0.56, L.rCase + 0.043 * S);
  claspJewel.scale.set(1.0, 1.0, 0.65);
  animGroup.add(claspJewel);

  const crownStemGeo = makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.018 * S, 0.026 * S],
    [L.rCrown * 0.85, 0.030 * S],
    [L.rCrown * 0.85, 0.048 * S],
    [0.020 * S, 0.054 * S],
    [0, 0.056 * S]
  ], medSeg);
  const crownStem = markNamedPart(makeMesh('compass_side_crown', crownStemGeo, matBrass));
  crownStem.rotation.z = -Math.PI * 0.5;
  crownStem.position.set(L.rCase - 0.010 * S, L.caseH * 0.52, 0);
  animGroup.add(crownStem);
  crownStemGeo.dispose();

  const crownCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(12, L.rCrown, L.rCrown * 0.82, 0.52),
    0.020 * S, 0.004 * S, { axis: 'x', bevelSegments: 1 }
  ));
  const crownCog = makeMesh('compass_crown_knurl', crownCogGeo, matBronze);
  crownCog.position.set(L.rCase + 0.029 * S, L.caseH * 0.52, 0);
  animGroup.add(crownCog);
  crownCogGeo.dispose();

  // ---- Rear 3-Knuckle Barrel Hinge & Back Strap Plate (-Z) ----
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.054 * S, 0.026 * S, 0.008 * S, 1, 2.5));
  const hingeStrap = markNamedPart(makeMesh('compass_hinge_strap', hingeStrapGeo, matBronze));
  hingeStrap.position.set(0, L.caseH * 0.62, -L.rCase - 0.002 * S);
  animGroup.add(hingeStrap);
  hingeStrapGeo.dispose();

  const knuckleGeo = makeLatheProfile([
    [0, -0.016 * S],
    [0.016 * S, -0.016 * S],
    [0.018 * S, -0.012 * S],
    [0.018 * S, 0.012 * S],
    [0.016 * S, 0.016 * S],
    [0, 0.016 * S]
  ], medSeg);
  for (const [kIdx, kx] of [-0.040 * S, 0, 0.040 * S].entries()) {
    const kn = makeMesh(`compass_hinge_knuckle_${kIdx + 1}`, knuckleGeo, kIdx === 1 ? matBrass : matBronze);
    kn.rotation.z = Math.PI * 0.5;
    kn.position.set(kx, L.lidHingeY, L.lidHingeZ);
    animGroup.add(kn);
  }
  knuckleGeo.dispose();

  const pinCapGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`compass_hinge_cap_${sx > 0 ? 'l' : 'r'}`, pinCapGeo, matIron);
    cap.position.set(sx * 0.060 * S, L.lidHingeY, L.lidHingeZ);
    animGroup.add(cap);
  }
  pinCapGeo.dispose();

  // ---- Hinged Hollow Domed Brass Lid (Zeroed Pivot + Offset Sink) ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.82, 0, 0] });

  const lidShellGeo = makeLatheProfile([
    [0, L.lidDomH - 0.016 * S],
    [L.rInner * 0.62, L.lidDomH - 0.020 * S],
    [L.rInner * 0.94, 0.014 * S],
    [L.rInner * 0.97, 0.004 * S],
    [L.rCase * 0.99, 0],
    [L.rCase * 1.00, 0.014 * S],
    [L.rCase * 0.94, 0.030 * S],
    [L.rCase * 0.72, L.lidDomH * 0.86],
    [L.rCase * 0.44, L.lidDomH * 0.98],
    [0, L.lidDomH]
  ], smoothSeg);
  const lidShell = markNamedPart(makeMesh('compass_lid_shell', lidShellGeo, matBrass));
  lidShell.position.set(0, 0, L.lidCenterZ);
  lidOffset.add(lidShell);
  lidShellGeo.dispose();

  const lidRingGeo = makeLatheProfile([
    [L.rCase * 0.70, L.lidDomH * 0.82],
    [L.rCase * 0.80, L.lidDomH * 0.74],
    [L.rCase * 0.80, L.lidDomH * 0.84],
    [L.rCase * 0.70, L.lidDomH * 0.92],
    [L.rCase * 0.70, L.lidDomH * 0.82]
  ], smoothSeg);
  const lidRing = makeMesh('compass_lid_trim_ring', lidRingGeo, matBronze);
  lidRing.position.set(0, 0, L.lidCenterZ);
  lidOffset.add(lidRing);
  lidRingGeo.dispose();

  const medGeo = makeLatheProfile([
    [0, L.lidDomH - 0.006 * S],
    [L.rMedallion, L.lidDomH - 0.006 * S],
    [L.rMedallion, L.lidDomH + 0.008 * S],
    [0, L.lidDomH + 0.008 * S]
  ], medSeg);
  const lidMedallion = markNamedPart(makeMesh('compass_lid_medallion', medGeo, matBronze));
  lidMedallion.position.set(0, 0, L.lidCenterZ);
  lidOffset.add(lidMedallion);
  medGeo.dispose();

  mountSurfaceDecal('compass_lid_emblem', lidMedallion, matLidDecal, [L.rMedallion * 1.76, L.rMedallion * 1.76], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const mirrorFrameGeo = makeLatheProfile([
    [L.rMirror - 0.008 * S, L.lidDomH - 0.032 * S],
    [L.rMirror + 0.016 * S, L.lidDomH - 0.032 * S],
    [L.rMirror + 0.016 * S, L.lidDomH - 0.012 * S],
    [L.rMirror - 0.008 * S, L.lidDomH - 0.012 * S],
    [L.rMirror - 0.008 * S, L.lidDomH - 0.032 * S]
  ], medSeg);
  const mirrorFrame = markNamedPart(makeMesh('compass_mirror_frame', mirrorFrameGeo, matBronze));
  mirrorFrame.position.set(0, 0, L.lidCenterZ);
  lidOffset.add(mirrorFrame);
  mirrorFrameGeo.dispose();

  const mirrorGeo = makeLatheProfile([
    [0, L.lidDomH - 0.026 * S],
    [L.rMirror, L.lidDomH - 0.026 * S],
    [L.rMirror, L.lidDomH - 0.014 * S],
    [0, L.lidDomH - 0.014 * S]
  ], medSeg);
  const mirrorDisc = markNamedPart(makeMesh('compass_mirror_disc', mirrorGeo, matMirror));
  mirrorDisc.position.set(0, 0, L.lidCenterZ);
  lidOffset.add(mirrorDisc);
  mirrorGeo.dispose();

  mountSurfaceDecal('compass_mirror_sight', mirrorDisc, matSightDecal, [L.rMirror * 1.76, L.rMirror * 1.76], {
    face: '-y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const lidCatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.5));
  const lidCatch = makeMesh('compass_lid_catch', lidCatchGeo, matBronze);
  lidCatch.position.set(0, 0.008 * S, L.lidCenterZ + L.rCase + 0.004 * S);
  lidOffset.add(lidCatch);
  lidCatchGeo.dispose();

  const lidEarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.022 * S, 0.030 * S, 0.005 * S, 1, 2.5));
  const lidEar = makeMesh('compass_lid_hinge_ear', lidEarGeo, matBrass);
  lidEar.position.set(0, 0.006 * S, 0.014 * S);
  lidOffset.add(lidEar);
  lidEarGeo.dispose();

  // ---- Optional Structure Toggle: Side Swivel Bow, Coiled Fob Chain & Leather Explorer Tag ----
  if (hasFobChain) {
    const lugNeckGeo = makeLatheProfile([
      [0, 0],
      [0.020 * S, 0],
      [0.018 * S, 0.026 * S],
      [0.014 * S, 0.036 * S],
      [0, 0.040 * S]
    ], smallSeg);
    const lugNeck = markNamedPart(makeMesh('compass_fob_lug', lugNeckGeo, matBronze));
    lugNeck.rotation.z = Math.PI * 0.5;
    lugNeck.position.set(-L.rCase + 0.010 * S, L.caseH * 0.50, 0);
    animGroup.add(lugNeck);
    lugNeckGeo.dispose();

    const bowRingGeo = new THREE.TorusGeometry(L.rBow, 0.010 * S, 8, 18);
    const bowRing = markNamedPart(makeMesh('compass_fob_bow', bowRingGeo, matBrass));
    bowRing.rotation.x = Math.PI * 0.5;
    bowRing.position.set(-L.rCase - L.rBow * 0.85, L.caseH * 0.44, 0);
    bowRing.rotation.y = 0.28;
    animGroup.add(bowRing);
    bowRingGeo.dispose();

    const chainPts = [
      [-L.rCase - L.rBow * 1.55, L.caseH * 0.36, 0.02 * S],
      [-L.rCase - 0.13 * S, 0.014 * S, 0.08 * S],
      [-L.rCase - 0.10 * S, 0.012 * S, 0.19 * S],
      [-L.rCase * 0.62, 0.012 * S, L.rCase + 0.09 * S],
      [-L.rCase * 0.12, 0.012 * S, L.rCase + 0.12 * S]
    ];
    const chainGeo = makeTaperedTube(chainPts, 0.010 * S, lodSeg(24, 14), 8, { profile: 'round' });
    const chainMesh = markNamedPart(makeMesh('compass_fob_chain', chainGeo, matBrass));
    animGroup.add(chainMesh);
    chainGeo.dispose();

    const tagH = 0.018 * S;
    const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, tagH, 0.056 * S, 0.008 * S, 1, 2.4));
    const fobTag = markNamedPart(makeMesh('compass_fob_tag', tagGeo, matLeather));
    fobTag.position.set(L.rCase * 0.06, tagH * 0.5, L.rCase + 0.12 * S);
    fobTag.rotation.y = -0.18;
    animGroup.add(fobTag);
    tagGeo.dispose();

    const grommetGeo = new THREE.TorusGeometry(0.012 * S, 0.0045 * S, 6, 12);
    const grommet = makeMesh('compass_fob_grommet', grommetGeo, matBrass);
    grommet.rotation.x = Math.PI * 0.5;
    grommet.position.set(L.rCase * 0.06 - 0.026 * S, tagH + 0.001 * S, L.rCase + 0.115 * S);
    animGroup.add(grommet);
    grommetGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.dialY + 0.036 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomH + 0.008 * S, L.lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_compass_body',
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