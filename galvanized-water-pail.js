// Asset: galvanized_water_pail | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'galvanized_water_pail',
  name: 'Galvanized Water Pail',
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
  affordances: ['placeable_floor', 'interactive_handle', 'water_container', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'bucket', 'pail', 'galvanized', 'water', 'farm', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside pail cavity for water refills, ice, or small camp pickups',
    top_stack: 'Top rim plane for stacking lids, cloths, or small camp tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_zinc',
      options: ['classic_zinc', 'weathered_farm', 'enamel_cobalt']
    },
    pailHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.44,
      step: 0.02
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    ribCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 1,
      max: 4,
      step: 1
    },
    hasWater: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    handleTilt: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Zinc Water Pail',
      values: { colorway: 'classic_zinc', pailHeight: 0.34, scale: 1.0, ribCount: 3, hasWater: true, handleTilt: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty Farm Pail',
      values: { colorway: 'weathered_farm', pailHeight: 0.26, scale: 0.8, ribCount: 1, hasWater: false, handleTilt: 0.8, nightMode: false }
    },
    grand_max: {
      label: 'Tall Well Pail Full',
      values: { colorway: 'classic_zinc', pailHeight: 0.44, scale: 1.25, ribCount: 4, hasWater: true, handleTilt: 0.2, nightMode: false }
    },
    night_or_state: {
      label: 'Campfire Enamel Night Pail',
      values: { colorway: 'enamel_cobalt', pailHeight: 0.36, scale: 1.0, ribCount: 3, hasWater: true, handleTilt: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Weathered Dry Bucket',
      values: { colorway: 'weathered_farm', pailHeight: 0.30, scale: 1.1, ribCount: 2, hasWater: false, handleTilt: 0.9, nightMode: false }
    }
  },
  relatedAssets: [
    'camp_hand_water_pump',
    'wooden_washing_tub',
    'enamel_camp_mug',
    'brass_camp_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, strictLayout, lodSeg, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_zinc', 'weathered_farm', 'enamel_cobalt'], 'classic_zinc');
  const pailHeight = clamp(options.pailHeight, 0.26, 0.44, 0.34);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);
  const ribCount = clampInt(options.ribCount, 1, 4, 3);
  const hasWater = options.hasWater !== undefined ? Boolean(options.hasWater) : true;
  const handleTilt = clamp(options.handleTilt, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, pailHeight, scale: scaleVal, ribCount, hasWater, handleTilt, nightMode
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
    classic_zinc:   { zinc: '#AEB9C4', trim: '#6B7785', brass: '#D4A24C', wood: '#9C6B3F', water: '#4FA8D8', glow: '#FF9E2C', badgeBg: '#3D4754', badgeInk: '#E6EEF5' },
    weathered_farm: { zinc: '#969DA3', trim: '#595F66', brass: '#B8893E', wood: '#7D5432', water: '#5E99A8', glow: '#FFB84D', badgeBg: '#473D35', badgeInk: '#EDE4D3' },
    enamel_cobalt:  { zinc: '#356099', trim: '#233652', brass: '#E0B052', wood: '#A37042', water: '#58BBE8', glow: '#00E5FF', badgeBg: '#1D2C44', badgeInk: '#FFF6E5' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_zinc;

  const S = scaleVal;
  const pailH = pailHeight * S;
  const rBot = 0.125 * S;
  const rTop = 0.172 * S;
  const rRim = rTop + 0.011 * S;
  const lugEyeY = pailH + 0.016 * S;
  const rLugEyeX = rTop + 0.022 * S;
  const rBail = rRim + 0.028 * S;
  const waterY = pailH * 0.76;
  const L = strictLayout({
    S, pailH, rBot, rTop, rRim, lugEyeY, rLugEyeX, rBail, waterY, ribCount, hasWater
  });

  const evalWallR = (y) => {
    const t = Math.max(0, Math.min(1, y / L.pailH));
    return L.rBot + (L.rTop - L.rBot) * t;
  };

  const matZinc = makeMat('mat_pail_zinc', 'primary_surface', {
    color: pal.zinc,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_pail_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_pail_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_pail_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matWater = makeMat('mat_pail_water', 'glass_clear', {
    color: pal.water,
    roughness: 0.10,
    metalness: 0.18
  });
  const matGlow = makeMat('mat_pail_glow', 'emissive_core', {
    color: pal.glow,
    roughness: 0.14,
    metalness: 0.12,
    emissive: pal.glow,
    emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: pal.glow,
    dayEmissiveIntensity: 0.14,
    nightEmissive: pal.glow,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_zinc;
    if (matByName.mat_pail_zinc) matByName.mat_pail_zinc.color.set(p.zinc);
    if (matByName.mat_pail_trim) matByName.mat_pail_trim.color.set(p.trim);
    if (matByName.mat_pail_brass) matByName.mat_pail_brass.color.set(p.brass);
    if (matByName.mat_pail_wood) matByName.mat_pail_wood.color.set(p.wood);
    if (matByName.mat_pail_water) matByName.mat_pail_water.color.set(p.water);
    if (matByName.mat_pail_glow) {
      matByName.mat_pail_glow.color.set(p.glow);
      setDayEmissive(matByName.mat_pail_glow, p.glow, 0.14);
      setNightEmissive(matByName.mat_pail_glow, p.glow, 1.45);
    }
  });

  const radialSeg = lodSeg(28, 16);

  const bodyPts = [
    [0, 0.014 * S],
    [L.rBot * 0.88, 0.014 * S],
    [L.rBot * 0.93, 0],
    [L.rBot, 0],
    [L.rBot + 0.006 * S, 0.018 * S],
    [L.rBot + 0.004 * S, 0.032 * S],
    [L.rTop - 0.002 * S, L.pailH - 0.022 * S],
    [L.rTop + 0.012 * S, L.pailH - 0.010 * S],
    [L.rTop + 0.010 * S, L.pailH],
    [L.rTop - 0.006 * S, L.pailH],
    [L.rTop - 0.014 * S, L.pailH - 0.016 * S],
    [L.rBot - 0.014 * S, 0.030 * S],
    [L.rBot - 0.024 * S, 0.024 * S],
    [0, 0.024 * S]
  ];
  const bodyGeo = makeLatheProfile(bodyPts, radialSeg, null, 38);
  const bodyMesh = markNamedPart(makeMesh('pail_body', bodyGeo, matZinc));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const chimeGeo = new THREE.TorusGeometry(L.rBot + 0.004 * S, 0.0075 * S, lodSeg(8, 6), radialSeg);
  const chimeMesh = markNamedPart(makeMesh('pail_chime_band', chimeGeo, matTrim));
  chimeMesh.rotation.x = Math.PI * 0.5;
  chimeMesh.position.y = 0.014 * S;
  animGroup.add(chimeMesh);
  chimeGeo.dispose();

  const rimGeo = new THREE.TorusGeometry(L.rTop + 0.006 * S, 0.0095 * S, lodSeg(10, 6), radialSeg);
  const rimMesh = markNamedPart(makeMesh('pail_rim_wire', rimGeo, matTrim));
  rimMesh.rotation.x = Math.PI * 0.5;
  rimMesh.position.y = L.pailH - 0.006 * S;
  animGroup.add(rimMesh);
  rimGeo.dispose();

  for (let i = 0; i < L.ribCount; i++) {
    const frac = L.ribCount === 1 ? 0.54 : 0.24 + (i / (L.ribCount - 1)) * 0.52;
    const ribY = L.pailH * frac;
    const rRib = evalWallR(ribY) + 0.002 * S;
    const ribGeo = new THREE.TorusGeometry(rRib, 0.0055 * S, lodSeg(8, 6), radialSeg);
    const ribMesh = makeMesh(`pail_rib_${i + 1}`, ribGeo, matTrim);
    ribMesh.rotation.x = Math.PI * 0.5;
    ribMesh.position.y = ribY;
    animGroup.add(ribMesh);
    ribGeo.dispose();
  }

  const seamAng = Math.PI + 0.22;
  const seamPts = [
    [Math.sin(seamAng) * (L.rBot + 0.004 * S), 0.026 * S, Math.cos(seamAng) * (L.rBot + 0.004 * S)],
    [Math.sin(seamAng) * (L.rTop - 0.001 * S), L.pailH - 0.018 * S, Math.cos(seamAng) * (L.rTop - 0.001 * S)]
  ];
  const seamGeo = makeTaperedTube(seamPts, 0.007 * S, 6, 6, { profile: 'strap', aspect: 0.45 });
  const seamMesh = markNamedPart(makeMesh('pail_lock_seam', seamGeo, matTrim));
  animGroup.add(seamMesh);
  seamGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (const [idx, frac] of [[1, 0.20], [2, 0.50], [3, 0.80]]) {
    const ry = L.pailH * frac;
    const rr = evalWallR(ry) + 0.0065 * S;
    const sr = makeMesh(`pail_seam_rivet_${idx}`, rivetGeo, matBrass);
    sr.position.set(Math.sin(seamAng) * rr, ry, Math.cos(seamAng) * rr);
    animGroup.add(sr);
  }

  const lugShape = [
    [-0.028 * S, -0.044 * S],
    [0.028 * S, -0.044 * S],
    [0.022 * S, 0.018 * S],
    [0.014 * S, 0.036 * S],
    [0, 0.042 * S],
    [-0.014 * S, 0.036 * S],
    [-0.022 * S, 0.018 * S]
  ];
  const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lugShape, 0.014 * S, 0.003 * S, {
    axis: 'x',
    cornerRadius: 0.005 * S,
    bevelSegments: 2
  }));
  const eyeGeo = new THREE.TorusGeometry(0.011 * S, 0.0042 * S, 8, 12);

  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? 1 : -1;
    const lugCenterY = L.pailH - 0.018 * S;
    const wallAtLug = evalWallR(lugCenterY);
    const lug = markNamedPart(makeMesh(`ear_lug_${side}`, lugGeo, matTrim));
    lug.position.set(sgn * (wallAtLug + 0.004 * S), lugCenterY, 0);
    lug.rotation.z = -sgn * 0.14;
    animGroup.add(lug);

    const eye = makeMesh(`lug_eye_${side}`, eyeGeo, matBrass);
    eye.rotation.y = Math.PI * 0.5;
    eye.position.set(sgn * L.rLugEyeX, L.lugEyeY, 0);
    animGroup.add(eye);

    for (const [rIdx, rz] of [[1, -0.014 * S], [2, 0.014 * S]]) {
      const rv = makeMesh(`lug_rivet_${side}_${rIdx}`, rivetGeo, matBrass);
      rv.position.set(sgn * (wallAtLug + 0.012 * S), lugCenterY - 0.024 * S, rz);
      animGroup.add(rv);
    }
  }
  lugGeo.dispose();
  eyeGeo.dispose();
  rivetGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.lugEyeY, 0], {
    role: 'bail_handle_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-92, 92] },
    defaultOpenRatio: handleTilt
  }));
  const bailOffset = makeOffsetGroup(leverPivot, 'bail_tilt_offset', { rot: [handleTilt * 1.48, 0, 0] });

  const bailPts = [];
  const arcSteps = 18;
  for (let i = 0; i <= arcSteps; i++) {
    const u = i / arcSteps;
    const ang = Math.PI * (1 - u);
    const px = Math.cos(ang) * L.rLugEyeX;
    const py = Math.sin(ang) * L.rBail;
    bailPts.push([px, py, 0]);
  }
  const bailGeo = makeTaperedTube(bailPts, 0.0052 * S, lodSeg(24, 14), lodSeg(8, 6), { profile: 'round' });
  const bailMesh = markNamedPart(makeMesh('bail_wire_arch', bailGeo, matTrim));
  bailOffset.add(bailMesh);
  bailGeo.dispose();

  const hookGeo = new THREE.TorusGeometry(0.012 * S, 0.0046 * S, 8, 12);
  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? 1 : -1;
    const hook = makeMesh(`bail_hook_${side}`, hookGeo, matTrim);
    hook.position.set(sgn * L.rLugEyeX, 0, 0);
    bailOffset.add(hook);
  }
  hookGeo.dispose();

  const gripHalfL = 0.056 * S;
  const rGrip = 0.0165 * S;
  const gripPts = [
    [0, -gripHalfL],
    [rGrip * 0.68, -gripHalfL],
    [rGrip * 0.88, -gripHalfL * 0.62],
    [rGrip, 0],
    [rGrip * 0.88, gripHalfL * 0.62],
    [rGrip * 0.68, gripHalfL],
    [0, gripHalfL]
  ];
  const gripGeo = makeLatheProfile(gripPts, lodSeg(16, 10), null, 35);
  const gripMesh = markNamedPart(makeMesh('bail_wood_grip', gripGeo, matWood));
  gripMesh.rotation.z = Math.PI * 0.5;
  gripMesh.position.set(0, L.rBail, 0);
  bailOffset.add(gripMesh);
  gripGeo.dispose();

  const ferruleGeo = new THREE.CylinderGeometry(rGrip * 0.72, rGrip * 0.72, 0.010 * S, lodSeg(12, 8));
  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? 1 : -1;
    const fer = makeMesh(`bail_ferrule_${side}`, ferruleGeo, matBrass);
    fer.rotation.z = Math.PI * 0.5;
    fer.position.set(sgn * (gripHalfL + 0.004 * S), L.rBail, 0);
    bailOffset.add(fer);
  }
  ferruleGeo.dispose();

  const tagAng = 0.58;
  const tagWallR = evalWallR(L.pailH - 0.052 * S);
  const tagBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.026 * S, 0.016 * S, 0.004 * S, 1, 2.5));
  const tagBracket = makeMesh('camp_tag_bracket', tagBracketGeo, matBrass);
  tagBracket.position.set(Math.sin(tagAng) * (L.rTop + 0.011 * S), L.pailH - 0.018 * S, Math.cos(tagAng) * (L.rTop + 0.011 * S));
  tagBracket.rotation.y = tagAng;
  animGroup.add(tagBracket);
  tagBracketGeo.dispose();

  const tagPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.024 * S, 0.028 * S], [0.024 * S, 0.028 * S], [0.020 * S, -0.022 * S], [0, -0.032 * S], [-0.020 * S, -0.022 * S]],
    0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 }
  ));
  const tagPlate = markNamedPart(makeMesh('camp_tag_plate', tagPlateGeo, matBrass));
  tagPlate.position.set(Math.sin(tagAng) * (tagWallR + 0.013 * S), L.pailH - 0.056 * S, Math.cos(tagAng) * (tagWallR + 0.013 * S));
  tagPlate.rotation.y = tagAng;
  tagPlate.rotation.x = -0.10;
  animGroup.add(tagPlate);
  tagPlateGeo.dispose();

  const jewelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
  const jewelMesh = markNamedPart(makeMesh('camp_tag_jewel', jewelGeo, matGlow, false));
  jewelMesh.position.set(Math.sin(tagAng) * (tagWallR + 0.020 * S), L.pailH - 0.056 * S, Math.cos(tagAng) * (tagWallR + 0.020 * S));
  jewelMesh.rotation.y = tagAng;
  animGroup.add(jewelMesh);
  jewelGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_pail_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.badgeInk;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('10L ZINC', w * 0.5, h * 0.40, w - 36);
    ctx2d.fillStyle = pal.brass;
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('GALVANIZED', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.24 });

  mountSurfaceDecal('pail_front_badge', bodyMesh, matBadgeDecal, [0.125 * S, 0.062 * S], {
    face: '+z',
    offsetUV: [0, 0.006 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  if (L.hasWater) {
    const rWater = evalWallR(L.waterY) - 0.011 * S;
    const waterPts = [
      [0, -0.012 * S],
      [rWater, -0.012 * S],
      [rWater, 0.001 * S],
      [rWater * 0.72, -0.0015 * S],
      [rWater * 0.42, 0.002 * S],
      [rWater * 0.16, -0.001 * S],
      [0, 0.0015 * S]
    ];
    const waterGeo = makeLatheProfile(waterPts, radialSeg, null, 45);
    const waterMesh = markNamedPart(makeMesh('pail_water_surface', waterGeo, matWater, false));
    waterMesh.position.y = L.waterY;
    animGroup.add(waterMesh);
    waterGeo.dispose();

    const meniscusGeo = new THREE.TorusGeometry(rWater - 0.003 * S, 0.0032 * S, 6, radialSeg);
    const meniscusMesh = makeMesh('pail_water_meniscus', meniscusGeo, matWater, false);
    meniscusMesh.rotation.x = Math.PI * 0.5;
    meniscusMesh.position.y = L.waterY + 0.0015 * S;
    animGroup.add(meniscusMesh);
    meniscusGeo.dispose();

    const dipperGroup = new THREE.Group();
    dipperGroup.name = 'floating_dipper_group';
    const rDipBot = 0.026 * S;
    const rDipTop = 0.036 * S;
    const dipH = 0.038 * S;
    const dipGeo = makeLatheProfile([
      [0, 0],
      [rDipBot, 0],
      [rDipTop, dipH - 0.005 * S],
      [rDipTop + 0.003 * S, dipH],
      [rDipTop - 0.005 * S, dipH],
      [rDipBot - 0.005 * S, 0.007 * S],
      [0, 0.007 * S]
    ], lodSeg(16, 10), null, 35);
    const dipBowl = markNamedPart(makeMesh('dipper_bowl', dipGeo, matWood));
    dipperGroup.add(dipBowl);
    dipGeo.dispose();

    const dipBandGeo = new THREE.TorusGeometry(rDipTop - 0.001 * S, 0.003 * S, 6, lodSeg(14, 10));
    const dipBand = makeMesh('dipper_band', dipBandGeo, matBrass);
    dipBand.rotation.x = Math.PI * 0.5;
    dipBand.position.y = dipH * 0.72;
    dipperGroup.add(dipBand);
    dipBandGeo.dispose();

    const dipHandleGeo = makeTaperedTube(
      [[rDipTop - 0.004 * S, dipH * 0.72, 0], [rDipTop + 0.048 * S, dipH * 0.92, 0], [rDipTop + 0.095 * S, dipH * 1.24, 0]],
      [0.007 * S, 0.006 * S, 0.008 * S], 8, 8, { profile: 'round' }
    );
    const dipHandle = markNamedPart(makeMesh('dipper_handle', dipHandleGeo, matWood));
    dipperGroup.add(dipHandle);
    dipHandleGeo.dispose();

    dipperGroup.position.set(-0.022 * S, L.waterY - 0.015 * S, 0.012 * S);
    dipperGroup.rotation.set(0.06 + (rand() - 0.5) * 0.04, 0.52, -0.08);
    animGroup.add(dipperGroup);
  }

  addSocket('interior_socket', animGroup, [0, L.pailH * 0.58, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.pailH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_pail_body',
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