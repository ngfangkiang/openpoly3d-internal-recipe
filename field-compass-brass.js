// Asset: field_compass_brass | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Blueprint: Hinged brass expedition field compass with recessed compass rose dial, rotary bezel,
// ruby-jeweled magnetic needle, sighting mirror, and optional sighting optic & leather lanyard ring.

export const meta = {
  id: 'field_compass_brass',
  name: 'Brass Field Compass',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'navigation_instrument', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'compass', 'brass', 'navigation', 'expedition', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of recessed compass bowl for status glow or navigation VFX',
    top_stack: 'Top crown of hinged brass lid for stacking small map tokens or markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'antique_brass',
      options: ['antique_brass', 'expedition_olive', 'midnight_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.32,
      min: 0.24,
      max: 0.42,
      step: 0.02
    },
    hasSightingOptic: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasThumbRing: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Antique Brass Field Compass',
      values: { colorway: 'antique_brass', accentColor: '', caseDiameter: 0.32, hasSightingOptic: true, hasThumbRing: true, openAmount: 0.65, nightMode: false }
    },
    compact_min: {
      label: 'Closed Pocket Compass',
      values: { colorway: 'antique_brass', accentColor: '', caseDiameter: 0.24, hasSightingOptic: false, hasThumbRing: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Expedition Lensatic',
      values: { colorway: 'expedition_olive', accentColor: '', caseDiameter: 0.42, hasSightingOptic: true, hasThumbRing: true, openAmount: 0.85, nightMode: false }
    },
    night_or_state: {
      label: 'Night Lume Tactical',
      values: { colorway: 'midnight_steel', accentColor: '#00E5FF', caseDiameter: 0.34, hasSightingOptic: true, hasThumbRing: false, openAmount: 0.70, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Scout Ring Compass',
      values: { colorway: 'expedition_olive', accentColor: '#FF9E2C', caseDiameter: 0.30, hasSightingOptic: false, hasThumbRing: true, openAmount: 0.50, nightMode: false }
    }
  },
  relatedAssets: [
    'brass_oil_lantern',
    'rolled_expedition_map',
    'canvas_field_canteen',
    'folding_camp_knife'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['antique_brass', 'expedition_olive', 'midnight_steel'], 'antique_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseDiameter = clamp(options.caseDiameter, 0.24, 0.42, 0.32);
  const hasSightingOptic = options.hasSightingOptic !== undefined ? Boolean(options.hasSightingOptic) : true;
  const hasThumbRing = options.hasThumbRing !== undefined ? Boolean(options.hasThumbRing) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.65);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, caseDiameter, hasSightingOptic, hasThumbRing, openAmount, nightMode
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
      brass: '#D4A24C',
      trim: '#6E5232',
      enamel: '#F4EAD2',
      leather: '#5A3A22',
      north: '#C93B4B',
      south: '#364152',
      lume: '#7CFF6B'
    },
    expedition_olive: {
      brass: '#C49A48',
      trim: '#3D523E',
      enamel: '#EDE4CD',
      leather: '#4E3420',
      north: '#D94336',
      south: '#2D3744',
      lume: '#FF9E2C'
    },
    midnight_steel: {
      brass: '#9CA8B8',
      trim: '#343C47',
      enamel: '#262E3A',
      leather: '#3B3028',
      north: '#FF4B5C',
      south: '#B8C4D0',
      lume: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.antique_brass;
  const lumeHex = resolveHex(accentColor, pal.lume);

  const S = caseDiameter / 0.32;
  const rCase = caseDiameter * 0.5;
  const rFoot = rCase * 0.88;
  const rDial = rCase * 0.78;
  const rBezelOuter = rCase * 0.96;
  const rBezelInner = rDial * 0.96;
  const footH = 0.008 * S;
  const baseH = 0.062 * S;
  const dialFloorY = footH + 0.020 * S;
  const dialCardH = 0.006 * S;
  const dialTopY = dialFloorY + dialCardH;
  const needleY = dialTopY + 0.015 * S;
  const bezelY = baseH;
  const bezelH = 0.018 * S;
  const glassRimY = baseH + 0.004 * S;
  const lidHingeY = baseH + bezelH * 0.65;
  const lidHingeZ = -(rCase + 0.012 * S);
  const lidDomeH = 0.032 * S;
  const lidShellThick = 0.008 * S;
  const lidTopY = lidDomeH + 0.004 * S;

  const L = strictLayout({
    S,
    rCase,
    rFoot,
    rDial,
    rBezelOuter,
    rBezelInner,
    footH,
    baseH,
    dialFloorY,
    dialCardH,
    dialTopY,
    needleY,
    bezelY,
    bezelH,
    glassRimY,
    lidHingeY,
    lidHingeZ,
    lidDomeH,
    lidShellThick,
    lidTopY,
    hasSightingOptic,
    hasThumbRing
  });

  const matBrass = makeMat('mat_compass_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.92,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_compass_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.36,
    metalness: 0.50,
    hdrMetalness: 0.82,
    microKind: 'knurled_grip',
    weathering: roleProfile.weatheringPreset
  });
  const matEnamel = makeMat('mat_compass_enamel', 'primary_surface', {
    color: pal.enamel,
    roughness: 0.48,
    metalness: 0.04
  });
  const matLeather = makeMat('mat_compass_leather', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.78,
    metalness: 0.03,
    microKind: 'leather'
  });
  const matNorth = makeMat('mat_compass_north', 'secondary_trim', {
    color: pal.north,
    roughness: 0.30,
    metalness: 0.28
  });
  const matSouth = makeMat('mat_compass_south', 'metal_hardware', {
    color: pal.south,
    roughness: 0.30,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matGlass = makeMat('mat_compass_glass', 'glass_clear', {
    color: '#D8F1FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.32,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matMirror = makeMat('mat_compass_mirror', 'glass_clear', {
    color: '#D6E4EE',
    roughness: 0.09,
    metalness: 0.58,
    hdrMetalness: 0.94
  });
  const matLume = makeMat('mat_compass_lume', 'emissive_core', {
    color: lumeHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: lumeHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: lumeHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: lumeHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.antique_brass;
    const lHex = rHex(applied.accentColor, p.lume);
    if (matByName.mat_compass_brass) matByName.mat_compass_brass.color.set(p.brass);
    if (matByName.mat_compass_trim) matByName.mat_compass_trim.color.set(p.trim);
    if (matByName.mat_compass_enamel) matByName.mat_compass_enamel.color.set(p.enamel);
    if (matByName.mat_compass_leather) matByName.mat_compass_leather.color.set(p.leather);
    if (matByName.mat_compass_north) matByName.mat_compass_north.color.set(p.north);
    if (matByName.mat_compass_south) matByName.mat_compass_south.color.set(p.south);
    if (matByName.mat_compass_lume) {
      matByName.mat_compass_lume.color.set(lHex);
      setDayEmissive(matByName.mat_compass_lume, lHex, 0.22);
      setNightEmissive(matByName.mat_compass_lume, lHex, 1.45);
    }
  });

  const radialHigh = lodSeg(32, 18);
  const radialMed = lodSeg(18, 12);

  // --- Primary Case Body (Watertight Recessed Brass Bowl) ---
  const caseGeo = makeLatheProfile([
    [0, L.footH],
    [L.rFoot * 0.96, L.footH],
    [L.rCase * 0.95, L.footH + 0.008 * S],
    [L.rCase, L.footH + 0.020 * S],
    [L.rCase, L.baseH * 0.80],
    [L.rCase * 0.95, L.baseH],
    [L.rDial + 0.006 * S, L.baseH],
    [L.rDial + 0.002 * S, L.baseH - 0.008 * S],
    [L.rDial + 0.002 * S, L.dialFloorY],
    [0, L.dialFloorY]
  ], radialHigh, null, 38);
  const caseMesh = markNamedPart(makeMesh('compass_case_body', caseGeo, matBrass));
  animGroup.add(caseMesh);
  caseGeo.dispose();

  // Bottom leather non-slip base pad
  const padGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.92, 0],
    [L.rFoot, 0.004 * S],
    [L.rFoot * 0.96, L.footH + 0.003 * S],
    [0, L.footH + 0.003 * S]
  ], radialHigh, null, 35);
  const padMesh = markNamedPart(makeMesh('compass_bottom_pad', padGeo, matLeather));
  animGroup.add(padMesh);
  padGeo.dispose();

  // Recessed Dial Card + 512px Compass Rose Decal
  const dialCardGeo = new THREE.CylinderGeometry(L.rDial * 0.98, L.rDial * 0.98, L.dialCardH, radialHigh);
  const dialCardMesh = markNamedPart(makeMesh('compass_dial_card', dialCardGeo, matEnamel));
  dialCardMesh.position.set(0, L.dialFloorY + L.dialCardH * 0.5, 0);
  animGroup.add(dialCardMesh);
  dialCardGeo.dispose();

  const isDarkDial = colorway === 'midnight_steel';
  const matDialDecal = makeCanvasDecal('mat_compass_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.47;
    ctx2d.fillStyle = isDarkDial ? '#1E2530' : '#F4EAD2';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = isDarkDial ? '#8EA4BC' : '#4E3B22';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.95, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let deg = 0; deg < 360; deg += 5) {
      const a = (deg - 90) * Math.PI / 180;
      const isMajor = deg % 30 === 0;
      const isMid = deg % 15 === 0;
      const rIn = isMajor ? rad * 0.80 : (isMid ? rad * 0.85 : rad * 0.89);
      ctx2d.strokeStyle = (deg === 0) ? '#D94336' : (isDarkDial ? '#A8BCD0' : '#3E2D18');
      ctx2d.lineWidth = isMajor ? 4 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rIn, cy + Math.sin(a) * rIn);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.94, cy + Math.sin(a) * rad * 0.94);
      ctx2d.stroke();
    }

    // 8-point stylized compass star rose
    for (let i = 0; i < 8; i++) {
      const a = (i * 45 - 90) * Math.PI / 180;
      const isCard = i % 2 === 0;
      const tipR = isCard ? rad * 0.56 : rad * 0.40;
      const sideR = rad * 0.13;
      const aL = a - Math.PI / 8;
      const aR = a + Math.PI / 8;

      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + Math.cos(a) * tipR, cy + Math.sin(a) * tipR);
      ctx2d.lineTo(cx + Math.cos(aR) * sideR, cy + Math.sin(aR) * sideR);
      ctx2d.closePath();
      ctx2d.fillStyle = (i === 0) ? '#C93B4B' : (isDarkDial ? '#D4A24C' : '#3E2D18');
      ctx2d.fill();

      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + Math.cos(a) * tipR, cy + Math.sin(a) * tipR);
      ctx2d.lineTo(cx + Math.cos(aL) * sideR, cy + Math.sin(aL) * sideR);
      ctx2d.closePath();
      ctx2d.fillStyle = (i === 0) ? '#FF6B6B' : (isDarkDial ? '#6E8298' : '#C8A054');
      ctx2d.fill();
    }

    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const cardinals = [
      ['N', 0, -rad * 0.67, '#D94336', 44],
      ['E', rad * 0.67, 0, isDarkDial ? '#E6F0FA' : '#2E2212', 36],
      ['S', 0, rad * 0.67, isDarkDial ? '#E6F0FA' : '#2E2212', 36],
      ['W', -rad * 0.67, 0, isDarkDial ? '#E6F0FA' : '#2E2212', 36]
    ];
    for (const [label, ox, oy, col, fSize] of cardinals) {
      ctx2d.font = `bold ${fSize}px Georgia, serif`;
      ctx2d.fillStyle = col;
      ctx2d.fillText(label, cx + ox, cy + oy, 56);
    }
  }, { width: 512, height: 512, roughness: 0.44, metalness: 0.05, clipCircle: true });

  const dialDecalSize = L.rDial * 1.76;
  mountSurfaceDecal('compass_dial_rose', dialCardMesh, matDialDecal, [dialDecalSize, dialDecalSize], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0042 * S,
    parent: animGroup
  });

  // Central spindle anchoring needle to dial center
  const spindleGeo = makeLatheProfile([
    [0, 0],
    [0.012 * S, 0],
    [0.008 * S, 0.008 * S],
    [0.005 * S, L.needleY - L.dialTopY + 0.006 * S],
    [0, L.needleY - L.dialTopY + 0.006 * S]
  ], 12);
  const spindleMesh = makeMesh('compass_center_spindle', spindleGeo, matBrass);
  spindleMesh.position.set(0, L.dialTopY - 0.002 * S, 0);
  animGroup.add(spindleMesh);
  spindleGeo.dispose();

  // --- Rotary Magnetic Needle (Zeroed Rest Pose) ---
  const needlePivot = markNamedPart(mountPivotAtLocal('needle_pivot', animGroup, [0, L.needleY, 0], {
    role: 'compass_needle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const needleOffset = makeOffsetGroup(needlePivot, 'needle_heading_offset', { rot: [0, 0.36, 0] });

  const needleLen = L.rDial * 0.82;
  const needleW = 0.017 * S;
  const needleNorthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, needleLen],
    [needleW, 0],
    [-needleW, 0]
  ], 0.005 * S, 0.0018 * S, { axis: 'y', bevelSegments: 1 }));
  const needleNorth = markNamedPart(makeMesh('compass_needle_north', needleNorthGeo, matNorth));
  needleNorth.position.set(0, 0, 0);
  needleOffset.add(needleNorth);
  needleNorthGeo.dispose();

  const needleSouthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, -needleLen * 0.92],
    [-needleW * 0.90, 0],
    [needleW * 0.90, 0]
  ], 0.005 * S, 0.0018 * S, { axis: 'y', bevelSegments: 1 }));
  const needleSouth = markNamedPart(makeMesh('compass_needle_south', needleSouthGeo, matSouth));
  needleSouth.position.set(0, 0, 0);
  needleOffset.add(needleSouth);
  needleSouthGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, -0.003 * S],
    [0.017 * S, -0.003 * S],
    [0.018 * S, 0.003 * S],
    [0.011 * S, 0.009 * S],
    [0, 0.010 * S]
  ], 14);
  const needleCap = makeMesh('compass_needle_cap', capGeo, matBrass);
  needleOffset.add(needleCap);
  capGeo.dispose();

  const jewelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0075 * S, 0)));
  const needleJewel = makeMesh('compass_needle_jewel', jewelGeo, matLume, false);
  needleJewel.position.set(0, 0.011 * S, 0);
  needleOffset.add(needleJewel);
  jewelGeo.dispose();

  const lumeTipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.004 * S, 0.022 * S, 0.0015 * S, 1, 2.5));
  const lumeTip = makeMesh('compass_needle_lume_tip', lumeTipGeo, matLume, false);
  lumeTip.position.set(0, 0.0045 * S, -(needleLen * 0.68));
  needleOffset.add(lumeTip);
  lumeTipGeo.dispose();

  // --- Domed Crystal Glass Cover ---
  const glassGeo = makeLatheProfile([
    [L.rDial * 0.97, 0],
    [L.rDial * 0.99, 0.003 * S],
    [L.rDial * 0.72, 0.012 * S],
    [L.rDial * 0.36, 0.017 * S],
    [0, 0.019 * S]
  ], radialHigh);
  const glassMesh = markNamedPart(makeMesh('compass_glass_dome', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.glassRimY, 0);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // --- Rotating Knurled Azimuth Bezel ---
  const bezelPivot = markNamedPart(mountPivotAtLocal('bezel_pivot', animGroup, [0, L.bezelY, 0], {
    role: 'azimuth_bezel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const bezelGeo = makeLatheProfile([
    [L.rBezelInner, -0.003 * S],
    [L.rBezelOuter, -0.003 * S],
    [L.rBezelOuter + 0.004 * S, L.bezelH * 0.45],
    [L.rBezelOuter - 0.004 * S, L.bezelH],
    [L.rBezelInner + 0.005 * S, L.bezelH],
    [L.rBezelInner, L.bezelH * 0.55],
    [L.rBezelInner, -0.003 * S]
  ], radialHigh, null, 34);
  const bezelMesh = markNamedPart(makeMesh('compass_bezel_ring', bezelGeo, matTrim));
  bezelPivot.add(bezelMesh);
  bezelGeo.dispose();

  const gripLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.bezelH * 0.78, 0.012 * S, 0.003 * S, 1, 2.5));
  const gripCount = 12;
  for (let i = 0; i < gripCount; i++) {
    const ang = (i / gripCount) * Math.PI * 2;
    const lug = makeMesh(`compass_bezel_lug_${i + 1}`, gripLugGeo, matBrass);
    const rLug = L.rBezelOuter + 0.002 * S;
    lug.position.set(Math.sin(ang) * rLug, L.bezelH * 0.48, Math.cos(ang) * rLug);
    lug.rotation.y = ang;
    bezelPivot.add(lug);
  }
  gripLugGeo.dispose();

  const bezelPipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.006 * S, 0.018 * S, 0.002 * S, 1, 2.5));
  const bezelPip = makeMesh('compass_bezel_lume_pip', bezelPipGeo, matLume, false);
  bezelPip.position.set(0, L.bezelH + 0.001 * S, (L.rBezelInner + L.rBezelOuter) * 0.5);
  bezelPivot.add(bezelPip);
  bezelPipGeo.dispose();

  // --- Side Mechanical Details (Left Needle-Lock Crown & Front Thumb Clasp) ---
  const lockStemGeo = makeLatheProfile([
    [0, 0],
    [0.012 * S, 0],
    [0.012 * S, 0.018 * S],
    [0.022 * S, 0.021 * S],
    [0.024 * S, 0.032 * S],
    [0.020 * S, 0.037 * S],
    [0, 0.038 * S]
  ], radialMed, null, 35);
  const lockCrown = markNamedPart(makeMesh('compass_lock_crown', lockStemGeo, matBrass));
  lockCrown.rotation.z = Math.PI * 0.5;
  lockCrown.position.set(-(L.rCase - 0.006 * S), L.footH + L.baseH * 0.48, 0);
  animGroup.add(lockCrown);
  lockStemGeo.dispose();

  const claspHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.034 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const claspHousing = markNamedPart(makeMesh('compass_clasp_housing', claspHousingGeo, matTrim));
  claspHousing.position.set(0, L.footH + L.baseH * 0.52, L.rCase + 0.003 * S);
  animGroup.add(claspHousing);
  claspHousingGeo.dispose();

  const claspBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.018 * S, 0.016 * S, 0.005 * S, 1, 2.4));
  const claspBtn = makeMesh('compass_clasp_button', claspBtnGeo, matBrass);
  claspBtn.position.set(0, L.footH + L.baseH * 0.54, L.rCase + 0.014 * S);
  animGroup.add(claspBtn);
  claspBtnGeo.dispose();

  // --- Rear 3-Knuckle Barrel Hinge Base (Bridges Case to Lid) ---
  const hingeBaseLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.034 * S, 0.028 * S, 0.004 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const hLug = makeMesh(`compass_hinge_base_${sx > 0 ? 'l' : 'r'}`, hingeBaseLugGeo, matBrass);
    hLug.position.set(sx * 0.028 * S, L.lidHingeY - 0.010 * S, L.lidHingeZ + 0.008 * S);
    animGroup.add(hLug);
  }
  hingeBaseLugGeo.dispose();

  const hingePinGeo = makeLatheProfile([
    [0, -0.044 * S],
    [0.010 * S, -0.044 * S],
    [0.010 * S, 0.044 * S],
    [0, 0.044 * S]
  ], 14);
  const hingePin = markNamedPart(makeMesh('compass_hinge_pin', hingePinGeo, matTrim));
  hingePin.rotation.z = -Math.PI * 0.5;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  // --- Hinged Brass Lid (Zeroed Rest Pose + Preview Open Offset) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const lidCenterZ = -L.lidHingeZ;
  const rLidOuter = L.rCase * 1.01;
  const rLidInner = L.rBezelOuter + 0.004 * S;

  // Hollow domed lid shell (clears glass dome cleanly when closed)
  const lidShellGeo = makeLatheProfile([
    [0, L.lidDomeH - L.lidShellThick],
    [rLidInner * 0.72, L.lidDomeH - L.lidShellThick - 0.002 * S],
    [rLidInner, 0.006 * S],
    [rLidInner, -0.004 * S],
    [rLidOuter, -0.004 * S],
    [rLidOuter, 0.008 * S],
    [rLidOuter * 0.92, L.lidDomeH * 0.78],
    [rLidOuter * 0.68, L.lidDomeH],
    [0, L.lidDomeH]
  ], radialHigh, null, 36);
  const lidShell = markNamedPart(makeMesh('compass_lid_shell', lidShellGeo, matBrass));
  lidShell.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidShell);
  lidShellGeo.dispose();

  // Lid center hinge tang connecting lid shell to hinge barrel
  const lidTangGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.018 * S, 0.032 * S, 0.004 * S, 1, 2.5));
  const lidTang = makeMesh('compass_lid_hinge_tang', lidTangGeo, matBrass);
  lidTang.position.set(0, 0.001 * S, 0.010 * S);
  lidOffset.add(lidTang);
  lidTangGeo.dispose();

  // Lid front latch lip
  const lidClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.5));
  const lidClasp = makeMesh('compass_lid_clasp_lip', lidClaspGeo, matTrim);
  lidClasp.position.set(0, 0.002 * S, lidCenterZ + rLidOuter + 0.002 * S);
  lidOffset.add(lidClasp);
  lidClaspGeo.dispose();

  // Interior Sighting Mirror & Brass Lubber Hairline (visible when lid is open!)
  const rMirror = L.rDial * 0.76;
  const mirrorY = L.lidDomeH - L.lidShellThick - 0.002 * S;
  const mirrorFrameGeo = makeLatheProfile([
    [rMirror * 0.92, -0.004 * S],
    [rMirror * 1.06, -0.004 * S],
    [rMirror * 1.06, 0.004 * S],
    [rMirror * 0.92, 0.004 * S],
    [rMirror * 0.92, -0.004 * S]
  ], radialHigh, null, 35);
  const mirrorFrame = makeMesh('compass_lid_mirror_frame', mirrorFrameGeo, matTrim);
  mirrorFrame.position.set(0, mirrorY, lidCenterZ);
  lidOffset.add(mirrorFrame);
  mirrorFrameGeo.dispose();

  const mirrorGlassGeo = new THREE.CylinderGeometry(rMirror * 0.94, rMirror * 0.94, 0.004 * S, radialHigh);
  const mirrorGlass = markNamedPart(makeMesh('compass_lid_mirror_glass', mirrorGlassGeo, matMirror, false));
  mirrorGlass.position.set(0, mirrorY - 0.001 * S, lidCenterZ);
  lidOffset.add(mirrorGlass);
  mirrorGlassGeo.dispose();

  const hairlineGeo = makeRoundedBox(0.0045 * S, 0.004 * S, rMirror * 1.82, 0.001 * S, 1, 2.2);
  const hairline = makeMesh('compass_lid_lubber_line', hairlineGeo, matNorth, false);
  hairline.position.set(0, mirrorY - 0.0045 * S, lidCenterZ);
  lidOffset.add(hairline);
  hairlineGeo.dispose();

  // Outer Lid Top Engraved Expedition Emblem Decal (visible in closed & top-down views)
  const matLidDecal = makeCanvasDecal('mat_compass_lid_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.45;
    ctx2d.fillStyle = '#4B371C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#E6BC62';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.90, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.72, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#F2C96B';
    for (let i = 0; i < 4; i++) {
      const a = (i * 90 - 90) * Math.PI / 180;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.52, cy + Math.sin(a) * rad * 0.52);
      ctx2d.lineTo(cx + Math.cos(a + 0.35) * rad * 0.14, cy + Math.sin(a + 0.35) * rad * 0.14);
      ctx2d.lineTo(cx + Math.cos(a - 0.35) * rad * 0.14, cy + Math.sin(a - 0.35) * rad * 0.14);
      ctx2d.closePath();
      ctx2d.fill();
    }

    ctx2d.font = 'bold 24px Georgia, serif';
    ctx2d.fillStyle = '#FFF2CF';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FIELD MK-IV', cx, cy + rad * 0.58, rad * 1.15);
  }, { width: 256, height: 256, roughness: 0.34, metalness: 0.35, clipCircle: true });

  const lidDecalSize = rLidOuter * 1.15;
  mountSurfaceDecal('compass_lid_emblem', lidShell, matLidDecal, [lidDecalSize, lidDecalSize], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // --- Structure Knob 1: Sighting Optic Vane & Protective Brass Bumper Guards ---
  if (hasSightingOptic) {
    // 4 heavy bolted case bumper lugs at 45-degree diagonals
    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.baseH * 0.68, 0.024 * S, 0.006 * S, 1, 2.6));
    const boltGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
      const ang = (i * 90 + 45) * Math.PI / 180;
      const rB = L.rCase + 0.004 * S;
      const bumper = makeMesh(`compass_bumper_${i + 1}`, bumperGeo, matTrim);
      bumper.position.set(Math.sin(ang) * rB, L.footH + L.baseH * 0.48, Math.cos(ang) * rB);
      bumper.rotation.y = ang;
      animGroup.add(bumper);

      const bolt = makeMesh(`compass_bumper_bolt_${i + 1}`, boltGeo, matBrass);
      const rBolt = L.rCase + 0.015 * S;
      bolt.position.set(Math.sin(ang) * rBolt, L.footH + L.baseH * 0.48, Math.cos(ang) * rBolt);
      animGroup.add(bolt);
    }
    bumperGeo.dispose();
    boltGeo.dispose();

    // Raised lensatic V-notch sight hood mounted on outer front edge of lid
    const sightBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.020 * S, 0.024 * S, 0.004 * S, 1, 2.5));
    const sightBase = markNamedPart(makeMesh('compass_sight_hood_base', sightBaseGeo, matTrim));
    sightBase.position.set(0, L.lidDomeH * 0.72, lidCenterZ + rLidOuter * 0.84);
    lidOffset.add(sightBase);
    sightBaseGeo.dispose();

    const sightPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.011 * S, 0.026 * S, 0.014 * S, 0.003 * S, 1, 2.4));
    for (const sx of [-1, 1]) {
      const post = makeMesh(`compass_sight_post_${sx > 0 ? 'l' : 'r'}`, sightPostGeo, matBrass);
      post.position.set(sx * 0.017 * S, L.lidDomeH * 0.72 + 0.018 * S, lidCenterZ + rLidOuter * 0.86);
      lidOffset.add(post);
    }
    sightPostGeo.dispose();

    const sightPipGeo = new THREE.SphereGeometry(0.005 * S, 8, 6);
    const sightPip = makeMesh('compass_sight_lume_dot', sightPipGeo, matLume, false);
    sightPip.position.set(0, L.lidDomeH * 0.72 + 0.012 * S, lidCenterZ + rLidOuter * 0.88);
    lidOffset.add(sightPip);
    sightPipGeo.dispose();
  }

  // --- Structure Knob 2: Side Brass Lanyard Bail / Thumb Ring & Leather Cord ---
  if (hasThumbRing) {
    const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.028 * S, 0.036 * S, 0.006 * S, 1, 2.6));
    const clevis = markNamedPart(makeMesh('compass_ring_clevis', clevisGeo, matTrim));
    clevis.position.set(L.rCase + 0.004 * S, L.footH + L.baseH * 0.48, 0);
    animGroup.add(clevis);
    clevisGeo.dispose();

    const rThumb = 0.044 * S;
    const bailPts = [];
    const bailSegs = 16;
    for (let i = 0; i < bailSegs; i++) {
      const a = (i / bailSegs) * Math.PI * 2;
      bailPts.push([
        L.rCase + 0.014 * S + (1 + Math.cos(a)) * rThumb * 0.78,
        L.footH + L.baseH * 0.48,
        Math.sin(a) * rThumb * 0.86
      ]);
    }
    const bailGeo = makeTaperedTube(bailPts, 0.0075 * S, lodSeg(22, 14), 8, { closed: true, profile: 'round' });
    const bailMesh = markNamedPart(makeMesh('compass_thumb_ring', bailGeo, matBrass));
    animGroup.add(bailMesh);
    bailGeo.dispose();

    // Short knotted leather lanyard loop hanging from the outer end of the brass ring
    const cordStart = L.rCase + 0.014 * S + rThumb * 1.56;
    const cordPts = [
      [cordStart - 0.004 * S, L.footH + L.baseH * 0.48, 0.008 * S],
      [cordStart + 0.032 * S, L.footH + L.baseH * 0.34, 0.024 * S],
      [cordStart + 0.056 * S, L.footH + 0.012 * S, 0.012 * S],
      [cordStart + 0.052 * S, L.footH + 0.012 * S, -0.018 * S],
      [cordStart + 0.026 * S, L.footH + L.baseH * 0.34, -0.022 * S],
      [cordStart - 0.004 * S, L.footH + L.baseH * 0.48, -0.008 * S]
    ];
    const cordGeo = makeTaperedTube(cordPts, 0.0055 * S, lodSeg(18, 12), 7, { closed: true, profile: 'strap', aspect: 0.75 });
    const cordMesh = makeMesh('compass_leather_lanyard', cordGeo, matLeather);
    animGroup.add(cordMesh);
    cordGeo.dispose();
  }

  // --- Standard Sockets & Analytical Collider ---
  addSocket('interior_socket', animGroup, [0, L.dialTopY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidTopY, lidCenterZ], [0, 0, 0], {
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