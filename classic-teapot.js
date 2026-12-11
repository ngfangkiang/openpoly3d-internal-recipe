// Asset: classic_teapot | Pack: holiday | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'classic_teapot',
  name: 'Classic Artisan Teapot',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table',
    clearanceRadius: 0.24,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_table', 'openable_container', 'customizable_colorway', 'pourable_vessel'],
  sceneTags: ['teapot', 'tea', 'ceramic', 'kitchen', 'cozy', 'holiday', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside teapot mouth for tea infuser, leaves, or rising steam VFX',
    top_stack: 'Top of teapot lid finial for small decorative tokens or steam VFX',
    spout_tip: 'Tip of the teapot spout for pouring liquid or steam trail VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'celadon_porcelain',
      options: ['celadon_porcelain', 'royal_cobalt', 'cast_iron_tetsubin']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bellyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.18,
      max: 0.32,
      step: 0.02
    },
    hasWarmerBase: {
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
      min: 0.75,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Celadon Porcelain Teapot',
      values: { colorway: 'celadon_porcelain', accentColor: '', bellyWidth: 0.24, hasWarmerBase: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Tetsubin Kettle',
      values: { colorway: 'cast_iron_tetsubin', accentColor: '', bellyWidth: 0.18, hasWarmerBase: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Royal Cobalt Pot',
      values: { colorway: 'royal_cobalt', accentColor: '', bellyWidth: 0.32, hasWarmerBase: true, openAmount: 0.6, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Candlelit Evening Tea',
      values: { colorway: 'celadon_porcelain', accentColor: '#FF9E2C', bellyWidth: 0.26, hasWarmerBase: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Cobalt Standalone',
      values: { colorway: 'royal_cobalt', accentColor: '#00E5FF', bellyWidth: 0.28, hasWarmerBase: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'porcelain_teacup_saucer',
    'wooden_tea_tray',
    'ceramic_sugar_bowl',
    'brass_tea_caddy'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['celadon_porcelain', 'royal_cobalt', 'cast_iron_tetsubin'], 'celadon_porcelain');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bellyWidth = clamp(options.bellyWidth, 0.18, 0.32, 0.24);
  const hasWarmerBase = options.hasWarmerBase !== undefined ? Boolean(options.hasWarmerBase) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bellyWidth, hasWarmerBase, openAmount, nightMode, scale: scaleVal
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
    celadon_porcelain:  { body: '#89B8A5', accent: '#FFF6E5', trim: '#D4A24C', wood: '#7E502B', tea: '#C96D1F', flame: '#FF9E2C' },
    royal_cobalt:       { body: '#2B59A2', accent: '#F2E7D3', trim: '#E0B24C', wood: '#5A3A22', tea: '#B8541A', flame: '#FFAE38' },
    cast_iron_tetsubin: { body: '#3C424B', accent: '#5A626E', trim: '#B88940', wood: '#6E4726', tea: '#9E4B18', flame: '#FF7B29' }
  };
  const pal = PALETTES[colorway] || PALETTES.celadon_porcelain;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const rBelly = bellyWidth * 0.5 * S;
  const bodyH = (0.145 + bellyWidth * 0.14) * S;
  const rFoot = rBelly * 0.62;
  const rMouth = rBelly * 0.44;
  const wallThick = 0.011 * S;
  const warmerH = hasWarmerBase ? 0.072 * S : 0;
  const rWarmer = rFoot * 1.16;
  const potBaseY = warmerH;
  const lidHingeY = potBaseY + bodyH + 0.004 * S;
  const lidHingeZ = -(rMouth + 0.008 * S);
  const lidCenterZ = -lidHingeZ;
  const lidH = 0.036 * S;
  const finialH = 0.028 * S;
  const spoutTipY = potBaseY + bodyH * 0.94;
  const spoutTipZ = rBelly + 0.095 * S;
  const decalSize = Math.min(rBelly * 0.72, bodyH * 0.46);

  const L = strictLayout({
    S, rBelly, bodyH, rFoot, rMouth, wallThick,
    warmerH, rWarmer, potBaseY, lidHingeY, lidHingeZ, lidCenterZ,
    lidH, finialH, spoutTipY, spoutTipZ, decalSize
  });

  const isCastIron = colorway === 'cast_iron_tetsubin';
  const matBody = makeMat('mat_teapot_body', 'primary_surface', {
    color: pal.body,
    roughness: isCastIron ? 0.64 : 0.40,
    metalness: isCastIron ? 0.24 : 0.04,
    clearcoat: isCastIron ? 0.0 : 0.35,
    clearcoatRoughness: 0.18,
    hdrClearcoat: isCastIron ? 0.0 : 0.72,
    aoMode: 'warm',
    weathering: roleProfile.weatheringPreset
  });
  const matAccent = makeMat('mat_teapot_accent', 'secondary_trim', {
    color: pal.accent,
    roughness: 0.46,
    metalness: 0.04,
    aoMode: 'warm'
  });
  const matTrim = makeMat('mat_teapot_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_teapot_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matTea = makeMat('mat_teapot_tea', 'glass_clear', {
    color: pal.tea,
    roughness: 0.12,
    metalness: 0.10,
    emissive: pal.tea,
    emissiveIntensity: nightMode ? 0.42 : 0.06,
    dayEmissive: pal.tea,
    dayEmissiveIntensity: 0.06,
    nightEmissive: pal.tea,
    nightEmissiveIntensity: 0.42
  });
  const matFlame = makeMat('mat_teapot_flame', 'emissive_core', {
    color: flameHex,
    roughness: 0.14,
    metalness: 0.05,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matWax = makeMat('mat_teapot_wax', 'cloth_accent', {
    color: '#FFF6E5',
    roughness: 0.82,
    metalness: 0.0
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.celadon_porcelain;
    const fHex = rHex(applied.accentColor, p.flame);
    const iron = applied.colorway === 'cast_iron_tetsubin';
    if (matByName.mat_teapot_body) {
      matByName.mat_teapot_body.color.set(p.body);
      setBasePbr(matByName.mat_teapot_body, { roughness: iron ? 0.64 : 0.40, metalness: iron ? 0.24 : 0.04 });
    }
    if (matByName.mat_teapot_accent) matByName.mat_teapot_accent.color.set(p.accent);
    if (matByName.mat_teapot_trim) matByName.mat_teapot_trim.color.set(p.trim);
    if (matByName.mat_teapot_wood) matByName.mat_teapot_wood.color.set(p.wood);
    if (matByName.mat_teapot_tea) {
      matByName.mat_teapot_tea.color.set(p.tea);
      setDayEmissive(matByName.mat_teapot_tea, p.tea, 0.06);
      setNightEmissive(matByName.mat_teapot_tea, p.tea, 0.42);
    }
    if (matByName.mat_teapot_flame) {
      matByName.mat_teapot_flame.color.set(fHex);
      setDayEmissive(matByName.mat_teapot_flame, fHex, 0.22);
      setNightEmissive(matByName.mat_teapot_flame, fHex, 1.45);
    }
  });

  const latheSeg = lodSeg(26, 14);
  const tubeSeg = lodSeg(18, 10);
  const radSeg = lodSeg(12, 8);

  // 1. Primary Double-Walled Hollow Teapot Body (watertight lathe)
  const bodyPts = [
    [0, 0],
    [L.rFoot * 0.94, 0],
    [L.rFoot, 0.012 * S],
    [L.rBelly * 0.86, L.bodyH * 0.20],
    [L.rBelly, L.bodyH * 0.46],
    [L.rBelly * 0.94, L.bodyH * 0.68],
    [L.rBelly * 0.70, L.bodyH * 0.86],
    [L.rMouth + 0.008 * S, L.bodyH * 0.94],
    [L.rMouth + 0.012 * S, L.bodyH],
    [L.rMouth - L.wallThick, L.bodyH],
    [L.rMouth - L.wallThick, L.bodyH * 0.84],
    [L.rBelly * 0.72, L.bodyH * 0.56],
    [L.rFoot * 0.72, L.bodyH * 0.16],
    [0, L.bodyH * 0.14]
  ];
  const bodyGeo = makeLatheProfile(bodyPts, latheSeg);
  const bodyMesh = markNamedPart(makeMesh('teapot_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.potBaseY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Secondary Trim Rings (foot ring, shoulder bead, brass neck collar)
  const footRingGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 1.03, 0], [L.rFoot * 1.05, 0.008 * S],
    [L.rFoot * 1.02, 0.015 * S], [L.rFoot * 0.92, 0.015 * S], [0, 0.004 * S]
  ], latheSeg);
  const footRing = markNamedPart(makeMesh('teapot_foot_ring', footRingGeo, matAccent));
  footRing.position.set(0, L.potBaseY, 0);
  animGroup.add(footRing);
  footRingGeo.dispose();

  const shoulderBandGeo = new THREE.TorusGeometry(L.rBelly * 0.75, 0.0065 * S, 8, latheSeg);
  const shoulderBand = makeMesh('teapot_shoulder_band', shoulderBandGeo, matAccent);
  shoulderBand.rotation.x = Math.PI / 2;
  shoulderBand.position.set(0, L.potBaseY + L.bodyH * 0.82, 0);
  animGroup.add(shoulderBand);
  shoulderBandGeo.dispose();

  const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rMouth + 0.006 * S, 0],
    [L.rMouth + 0.017 * S, 0.002 * S],
    [L.rMouth + 0.018 * S, 0.014 * S],
    [L.rMouth + 0.006 * S, 0.016 * S],
    [L.rMouth - 0.002 * S, 0.012 * S],
    [L.rMouth - 0.002 * S, 0.002 * S]
  ], latheSeg));
  const neckCollar = markNamedPart(makeMesh('teapot_neck_collar', neckCollarGeo, matTrim));
  neckCollar.position.set(0, L.potBaseY + L.bodyH - 0.011 * S, 0);
  animGroup.add(neckCollar);
  neckCollarGeo.dispose();

  // Interior Tea Liquid & Brass Infuser Rim
  const teaGeo = makeLatheProfile([
    [0, 0], [L.rMouth * 0.98, 0], [L.rMouth * 0.98, 0.008 * S], [0, 0.010 * S]
  ], lodSeg(18, 12));
  const teaMesh = markNamedPart(makeMesh('teapot_tea_liquid', teaGeo, matTea, false));
  teaMesh.position.set(0, L.potBaseY + L.bodyH * 0.66, 0);
  animGroup.add(teaMesh);
  teaGeo.dispose();

  const infuserRimGeo = new THREE.TorusGeometry(L.rMouth - L.wallThick * 0.9, 0.004 * S, 6, lodSeg(18, 12));
  const infuserRim = makeMesh('teapot_infuser_rim', infuserRimGeo, matTrim, false);
  infuserRim.rotation.x = Math.PI / 2;
  infuserRim.position.set(0, L.potBaseY + L.bodyH * 0.88, 0);
  animGroup.add(infuserRim);
  infuserRimGeo.dispose();

  // 2. Graceful S-Curved Spout (+Z forward) + Escutcheon Collar + Dripless Brass Lip
  const spoutPts = [
    [0, L.potBaseY + L.bodyH * 0.36, L.rBelly * 0.72],
    [0, L.potBaseY + L.bodyH * 0.42, L.rBelly * 1.12],
    [0, L.potBaseY + L.bodyH * 0.68, L.rBelly + 0.048 * S],
    [0, L.potBaseY + L.bodyH * 0.88, L.rBelly + 0.072 * S],
    [0, L.spoutTipY, L.spoutTipZ]
  ];
  const spoutRadii = [0.028 * S, 0.022 * S, 0.016 * S, 0.013 * S, 0.011 * S];
  const spoutGeo = makeTaperedTube(spoutPts, spoutRadii, tubeSeg, radSeg, { capEnds: true });
  const spoutMesh = markNamedPart(makeMesh('teapot_spout', spoutGeo, matBody));
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const spoutCollarGeo = new THREE.TorusGeometry(0.027 * S, 0.006 * S, 8, lodSeg(14, 10));
  const spoutCollar = makeMesh('teapot_spout_collar', spoutCollarGeo, matTrim);
  spoutCollar.position.set(0, L.potBaseY + L.bodyH * 0.40, L.rBelly * 0.95);
  spoutCollar.rotation.x = -0.32;
  animGroup.add(spoutCollar);
  spoutCollarGeo.dispose();

  const spoutLipGeo = new THREE.TorusGeometry(0.0115 * S, 0.0032 * S, 6, lodSeg(12, 8));
  const spoutLip = makeMesh('teapot_spout_lip', spoutLipGeo, matTrim);
  spoutLip.position.set(0, L.spoutTipY, L.spoutTipZ);
  spoutLip.rotation.x = 0.58;
  animGroup.add(spoutLip);
  spoutLipGeo.dispose();

  // 3. Sculpted Rear C-Handle (-Z) + Wood Grip Sleeve + Brass Escutcheons + Thumb Spur
  const handlePts = [
    [0, L.potBaseY + L.bodyH * 0.78, -L.rBelly * 0.74],
    [0, L.potBaseY + L.bodyH * 0.82, -(L.rBelly + 0.056 * S)],
    [0, L.potBaseY + L.bodyH * 0.56, -(L.rBelly + 0.078 * S)],
    [0, L.potBaseY + L.bodyH * 0.28, -(L.rBelly + 0.052 * S)],
    [0, L.potBaseY + L.bodyH * 0.24, -L.rBelly * 0.76]
  ];
  const handleGeo = makeTaperedTube(handlePts, [0.013 * S, 0.0115 * S, 0.011 * S, 0.0115 * S, 0.013 * S], tubeSeg, radSeg, {
    profile: 'round', capEnds: true
  });
  const handleMesh = markNamedPart(makeMesh('teapot_handle', handleGeo, matBody));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const gripPts = [
    [0, L.potBaseY + L.bodyH * 0.74, -(L.rBelly + 0.064 * S)],
    [0, L.potBaseY + L.bodyH * 0.56, -(L.rBelly + 0.078 * S)],
    [0, L.potBaseY + L.bodyH * 0.36, -(L.rBelly + 0.062 * S)]
  ];
  const gripGeo = makeTaperedTube(gripPts, [0.0145 * S, 0.0165 * S, 0.0145 * S], lodSeg(12, 8), radSeg, { capEnds: true });
  const gripMesh = markNamedPart(makeMesh('teapot_handle_grip', gripGeo, matWood));
  animGroup.add(gripMesh);
  gripGeo.dispose();

  const mountCollarGeo = new THREE.TorusGeometry(0.015 * S, 0.0045 * S, 6, lodSeg(12, 8));
  const mountTop = makeMesh('teapot_handle_mount_top', mountCollarGeo, matTrim);
  mountTop.position.set(0, L.potBaseY + L.bodyH * 0.78, -L.rBelly * 0.85);
  animGroup.add(mountTop);

  const mountBot = makeMesh('teapot_handle_mount_bot', mountCollarGeo, matTrim);
  mountBot.position.set(0, L.potBaseY + L.bodyH * 0.25, -L.rBelly * 0.86);
  animGroup.add(mountBot);
  mountCollarGeo.dispose();

  const thumbSpurGeo = makeTaperedTube([
    [0, L.potBaseY + L.bodyH * 0.81, -(L.rBelly + 0.036 * S)],
    [0, L.potBaseY + L.bodyH * 0.90, -(L.rBelly + 0.044 * S)]
  ], [0.010 * S, 0.005 * S], 6, 8, { capEnds: true });
  const thumbSpur = makeMesh('teapot_handle_thumb_rest', thumbSpurGeo, matTrim);
  animGroup.add(thumbSpur);
  thumbSpurGeo.dispose();

  // 4. Brass Rear Hinge Knuckle (stationary base side)
  const hingeBaseGeo = makeLatheProfile([
    [0, -0.014 * S], [0.0085 * S, -0.014 * S], [0.0095 * S, 0], [0.0085 * S, 0.014 * S], [0, 0.014 * S]
  ], 10);
  const hingeBase = markNamedPart(makeMesh('teapot_hinge_base', hingeBaseGeo, matTrim));
  hingeBase.rotation.z = Math.PI / 2;
  hingeBase.position.set(0, L.lidHingeY - 0.003 * S, L.lidHingeZ);
  animGroup.add(hingeBase);
  hingeBaseGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.004 * S, 0.004 * S, 0.034 * S, 8);
  const hingePin = makeMesh('teapot_hinge_pin', hingePinGeo, matTrim);
  hingePin.rotation.z = Math.PI / 2;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  // 5. Circular Porcelain Botanical Medallion Decals on Left & Right Belly Flanks
  const matMedallion = makeCanvasDecal('mat_teapot_medallion', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.46;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter - 8, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#3B7A57';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter - 24, 0, Math.PI * 2);
    ctx2d.stroke();

    // Stylized twin tea leaves + blossom dot
    ctx2d.fillStyle = '#3B7A57';
    for (const dir of [-1, 1]) {
      ctx2d.save();
      ctx2d.translate(cx, cy + 16);
      ctx2d.rotate(dir * 0.58);
      ctx2d.beginPath();
      ctx2d.ellipse(0, -34, 18, 36, 0, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.restore();
    }
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy - 26, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.14 });

  mountSurfaceDecal('teapot_medallion_l', bodyMesh, matMedallion, [L.decalSize, L.decalSize], {
    face: '+x',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    offsetUV: [0, -0.004 * S],
    parent: animGroup
  });
  mountSurfaceDecal('teapot_medallion_r', bodyMesh, matMedallion, [L.decalSize, L.decalSize], {
    face: '-x',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    offsetUV: [0, -0.004 * S],
    parent: animGroup
  });

  // 6. Hinged Lid Assembly (Zeroed Rest Pose + Preview Open Offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidDomeGeo = makeLatheProfile([
    [0, -0.006 * S],
    [L.rMouth * 0.82, -0.006 * S],
    [L.rMouth * 0.84, 0.002 * S],
    [L.rMouth + 0.008 * S, 0.002 * S],
    [L.rMouth + 0.006 * S, 0.012 * S],
    [L.rMouth * 0.72, L.lidH * 0.76],
    [L.rMouth * 0.34, L.lidH * 0.98],
    [0, L.lidH]
  ], latheSeg);
  const lidDome = markNamedPart(makeMesh('teapot_lid_dome', lidDomeGeo, matBody));
  lidDome.position.set(0, 0, L.lidCenterZ);
  lidOffset.add(lidDome);
  lidDomeGeo.dispose();

  const lidRimGeo = new THREE.TorusGeometry(L.rMouth + 0.007 * S, 0.0045 * S, 8, latheSeg);
  const lidRim = makeMesh('teapot_lid_rim', lidRimGeo, matTrim);
  lidRim.rotation.x = Math.PI / 2;
  lidRim.position.set(0, 0.005 * S, L.lidCenterZ);
  lidOffset.add(lidRim);
  lidRimGeo.dispose();

  const lidLeafGeo = makeTaperedTube([
    [0, 0.001 * S, 0],
    [0, 0.008 * S, 0.020 * S]
  ], [0.007 * S, 0.0055 * S], 6, 8, { profile: 'strap', capEnds: true });
  const lidLeaf = makeMesh('teapot_lid_hinge_leaf', lidLeafGeo, matTrim);
  lidOffset.add(lidLeaf);
  lidLeafGeo.dispose();

  const finialBaseGeo = new THREE.TorusGeometry(0.012 * S, 0.004 * S, 6, lodSeg(14, 8));
  const finialBase = makeMesh('teapot_lid_finial_base', finialBaseGeo, matTrim);
  finialBase.rotation.x = Math.PI / 2;
  finialBase.position.set(0, L.lidH - 0.001 * S, L.lidCenterZ);
  lidOffset.add(finialBase);
  finialBaseGeo.dispose();

  const finialKnobGeo = makeLatheProfile([
    [0, 0],
    [0.009 * S, 0.002 * S],
    [0.007 * S, 0.008 * S],
    [0.015 * S, 0.016 * S],
    [0.012 * S, 0.024 * S],
    [0, L.finialH]
  ], lodSeg(16, 10));
  const finialKnob = markNamedPart(makeMesh('teapot_lid_finial_knob', finialKnobGeo, matWood));
  finialKnob.position.set(0, L.lidH - 0.002 * S, L.lidCenterZ);
  lidOffset.add(finialKnob);
  finialKnobGeo.dispose();

  const ventRingGeo = new THREE.TorusGeometry(0.0045 * S, 0.0018 * S, 6, 10);
  const ventRing = makeMesh('teapot_lid_vent_ring', ventRingGeo, matTrim, false);
  ventRing.rotation.x = Math.PI / 2 + 0.35;
  ventRing.position.set(0, L.lidH * 0.72, L.lidCenterZ + L.rMouth * 0.42);
  lidOffset.add(ventRing);
  ventRingGeo.dispose();

  // 7. Optional Sculpted Tea-Light Warmer Stand (structure knob: hasWarmerBase)
  if (hasWarmerBase) {
    const footY = 0.010 * S;
    const plinthGeo = makeLatheProfile([
      [0, 0],
      [L.rWarmer * 0.96, 0],
      [L.rWarmer, 0.007 * S],
      [L.rWarmer * 0.94, 0.016 * S],
      [L.rWarmer * 0.62, 0.016 * S],
      [L.rWarmer * 0.56, 0.011 * S],
      [0, 0.011 * S]
    ], latheSeg);
    const plinthMesh = markNamedPart(makeMesh('warmer_base_plinth', plinthGeo, matAccent));
    plinthMesh.position.set(0, footY, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const cradleRingGeo = new THREE.TorusGeometry(L.rFoot * 1.02, 0.0075 * S, 8, latheSeg);
    const cradleRing = markNamedPart(makeMesh('warmer_top_ring', cradleRingGeo, matTrim));
    cradleRing.rotation.x = Math.PI / 2;
    cradleRing.position.set(0, L.warmerH - 0.004 * S, 0);
    animGroup.add(cradleRing);
    cradleRingGeo.dispose();

    const footBallGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
      const ang = (i + 0.5) * Math.PI * 0.5;
      const cx = Math.cos(ang);
      const cz = Math.sin(ang);

      const foot = makeMesh(`warmer_foot_${i + 1}`, footBallGeo, matWood);
      foot.scale.set(1.15, 0.75, 1.15);
      foot.position.set(cx * L.rWarmer * 0.80, footY * 0.65, cz * L.rWarmer * 0.80);
      animGroup.add(foot);

      makeStrutBetween(
        `warmer_pillar_${i + 1}`,
        [cx * L.rWarmer * 0.84, footY + 0.012 * S, cz * L.rWarmer * 0.84],
        [cx * L.rFoot * 1.01, L.warmerH - 0.004 * S, cz * L.rFoot * 1.01],
        [0.0065 * S, 0.0055 * S],
        matTrim,
        { embed: 0.006 * S, radialSeg: 8, parent: animGroup }
      );
    }
    footBallGeo.dispose();

    const candleCupGeo = makeLatheProfile([
      [0, 0], [0.023 * S, 0], [0.024 * S, 0.015 * S],
      [0.021 * S, 0.015 * S], [0.020 * S, 0.004 * S], [0, 0.004 * S]
    ], lodSeg(16, 10));
    const candleCup = markNamedPart(makeMesh('warmer_candle_cup', candleCupGeo, matTrim));
    candleCup.position.set(0, footY + 0.010 * S, 0);
    animGroup.add(candleCup);
    candleCupGeo.dispose();

    const waxGeo = makeLatheProfile([
      [0, 0], [0.020 * S, 0], [0.020 * S, 0.010 * S], [0, 0.010 * S]
    ], lodSeg(14, 8));
    const waxMesh = makeMesh('warmer_candle_wax', waxGeo, matWax, false);
    waxMesh.position.set(0, footY + 0.014 * S, 0);
    animGroup.add(waxMesh);
    waxGeo.dispose();

    const flameGeo = makeLatheProfile([
      [0, 0], [0.0055 * S, 0.004 * S], [0.0065 * S, 0.010 * S],
      [0.0032 * S, 0.018 * S], [0, 0.024 * S]
    ], 10);
    const flameMesh = markNamedPart(makeMesh('warmer_candle_flame', flameGeo, matFlame, false));
    flameMesh.position.set(0, footY + 0.023 * S, 0);
    animGroup.add(flameMesh);
    flameGeo.dispose();
  }

  // 8. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.potBaseY + L.bodyH * 0.72, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.finialH, L.lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('spout_tip', animGroup, [0, L.spoutTipY, L.spoutTipZ], [0, 0, 0], {
    accepts: ['vfx_trail', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_teapot_body',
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