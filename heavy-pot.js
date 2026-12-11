// Asset: heavy_pot | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Sculpted hollow cast-iron Dutch oven with tripod feet, forged bail handle, rear strap hinge, and optional simmering stew.

export const meta = {
  id: 'heavy_pot',
  name: 'Heavy Cast-Iron Pot',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'cooking_vessel', 'customizable_colorway'],
  sceneTags: ['camping', 'pot', 'cauldron', 'cooking', 'cast_iron', 'prop', 'outdoor'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside pot cavity for stew ingredients, ladles, or steam VFX',
    top_stack: 'Top center of closed lid for stacking utensils, coals, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'seasoned_iron',
      options: ['seasoned_iron', 'enamel_crimson', 'copper_hearth']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    potRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.44,
      step: 0.02
    },
    hasSimmeringStew: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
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
      label: 'Seasoned Camp Pot',
      values: { colorway: 'seasoned_iron', accentColor: '', potRadius: 0.34, hasSimmeringStew: true, openAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Enamel Pot',
      values: { colorway: 'enamel_crimson', accentColor: '', potRadius: 0.26, hasSimmeringStew: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Copper Hearth Kettle',
      values: { colorway: 'copper_hearth', accentColor: '', potRadius: 0.44, hasSimmeringStew: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Glowing Campfire Stew Pot',
      values: { colorway: 'seasoned_iron', accentColor: '#FF9E2C', potRadius: 0.36, hasSimmeringStew: true, openAmount: 0.55, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Crimson Dutch Oven',
      values: { colorway: 'enamel_crimson', accentColor: '#00E5FF', potRadius: 0.40, hasSimmeringStew: false, openAmount: 0.40, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'campfire_cooking_tripod',
    'wooden_serving_ladle',
    'stacked_firewood_bundle',
    'camping_brass_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['seasoned_iron', 'enamel_crimson', 'copper_hearth'], 'seasoned_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const potRadius = clamp(options.potRadius, 0.26, 0.44, 0.34);
  const hasSimmeringStew = options.hasSimmeringStew !== undefined ? Boolean(options.hasSimmeringStew) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, potRadius, hasSimmeringStew, openAmount, nightMode, scale: scaleVal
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
    seasoned_iron:  { body: '#3A4048', trim: '#2A2F36', brass: '#D4A24C', wood: '#8E5B32', broth: '#8C3F19', ember: '#FF9E2C' },
    enamel_crimson: { body: '#A82E38', trim: '#323842', brass: '#E0B254', wood: '#7D4F2A', broth: '#9B481E', ember: '#FF6B35' },
    copper_hearth:  { body: '#B5633C', trim: '#4A362C', brass: '#E6B84C', wood: '#6E4726', broth: '#823B18', ember: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.seasoned_iron;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rBelly = potRadius * S;
  const rBase = rBelly * 0.72;
  const rNeck = rBelly * 0.87;
  const rRim = rBelly * 0.94;
  const wallThick = 0.028 * S;
  const rInner = rNeck - wallThick;
  const footH = 0.068 * S;
  const potH = 0.36 * S;
  const baseY = footH;
  const rimY = baseY + potH;
  const innerBotY = baseY + 0.045 * S;
  const stewY = baseY + potH * 0.76;
  const lidDomeH = 0.105 * S;
  const knobH = 0.064 * S;
  const rLidOuter = rRim + 0.012 * S;
  const rBadge = 0.056 * S;
  const L = strictLayout({
    S, rBelly, rBase, rNeck, rRim, wallThick, rInner,
    footH, potH, baseY, rimY, innerBotY, stewY,
    lidDomeH, knobH, rLidOuter, rBadge
  });

  const matBody = makeMat('mat_pot_body', 'primary_surface', {
    color: pal.body,
    roughness: colorway === 'enamel_crimson' ? 0.38 : 0.62,
    metalness: colorway === 'enamel_crimson' ? 0.12 : 0.44,
    hdrMetalness: colorway === 'enamel_crimson' ? 0.18 : 0.76,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_pot_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.48,
    metalness: 0.50,
    hdrMetalness: 0.82,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_pot_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_pot_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.78,
    metalness: 0.02
  });
  const matBroth = makeMat('mat_stew_broth', 'organic_skin', {
    color: pal.broth,
    roughness: 0.14,
    metalness: 0.04,
    dayEmissive: pal.broth,
    dayEmissiveIntensity: 0.04,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 0.28,
    nightUseAccent: true
  });
  const matCarrot = makeMat('mat_stew_carrot', 'cloth_accent', {
    color: '#E06A28',
    roughness: 0.56,
    metalness: 0.02
  });
  const matPotato = makeMat('mat_stew_potato', 'stone_mineral', {
    color: '#DFC086',
    roughness: 0.72,
    metalness: 0.02
  });
  const matHerb = makeMat('mat_stew_herb', 'cloth_accent', {
    color: '#3D8C48',
    roughness: 0.66,
    metalness: 0.02
  });
  const matEmber = makeMat('mat_pot_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.16,
    metalness: 0.10,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.seasoned_iron;
    const eHex = rHex(applied.accentColor, p.ember);
    const isEnamel = applied.colorway === 'enamel_crimson';
    if (matByName.mat_pot_body) {
      matByName.mat_pot_body.color.set(p.body);
      setBasePbr(matByName.mat_pot_body, {
        roughness: isEnamel ? 0.38 : 0.62,
        metalness: isEnamel ? 0.12 : 0.44,
        hdrMetalness: isEnamel ? 0.18 : 0.76
      });
    }
    if (matByName.mat_pot_trim) matByName.mat_pot_trim.color.set(p.trim);
    if (matByName.mat_pot_brass) matByName.mat_pot_brass.color.set(p.brass);
    if (matByName.mat_pot_wood) matByName.mat_pot_wood.color.set(p.wood);
    if (matByName.mat_stew_broth) {
      matByName.mat_stew_broth.color.set(p.broth);
      setDayEmissive(matByName.mat_stew_broth, p.broth, 0.04);
      setNightEmissive(matByName.mat_stew_broth, eHex, 0.28);
    }
    if (matByName.mat_pot_ember) {
      matByName.mat_pot_ember.color.set(eHex);
      setDayEmissive(matByName.mat_pot_ember, eHex, 0.20);
      setNightEmissive(matByName.mat_pot_ember, eHex, 1.45);
    }
  });

  const radialSeg = lodSeg(28, 16);

  const potProfile = [
    [0, L.baseY],
    [L.rBase * 0.88, L.baseY],
    [L.rBase, L.baseY + L.potH * 0.07],
    [L.rBelly * 0.96, L.baseY + L.potH * 0.24],
    [L.rBelly, L.baseY + L.potH * 0.48],
    [L.rBelly * 0.97, L.baseY + L.potH * 0.70],
    [L.rNeck, L.baseY + L.potH * 0.86],
    [L.rRim, L.baseY + L.potH * 0.94],
    [L.rRim, L.rimY],
    [L.rRim - L.wallThick * 0.55, L.rimY + 0.008 * S],
    [L.rInner, L.rimY - 0.004 * S],
    [L.rInner * 0.98, L.baseY + L.potH * 0.80],
    [L.rBelly - L.wallThick * 1.15, L.baseY + L.potH * 0.48],
    [L.rBase * 0.82, L.innerBotY + 0.025 * S],
    [L.rBase * 0.65, L.innerBotY],
    [0, L.innerBotY]
  ];
  const potGeo = makeLatheProfile(potProfile, radialSeg, null, 34);
  const potMesh = markNamedPart(makeMesh('pot_body', potGeo, matBody));
  animGroup.add(potMesh);
  potGeo.dispose();

  const diffuserGeo = makeLatheProfile([
    [0, L.baseY - 0.022 * S],
    [L.rBase * 0.64, L.baseY - 0.022 * S],
    [L.rBase * 0.74, L.baseY - 0.006 * S],
    [L.rBase * 0.72, L.baseY + 0.012 * S],
    [0, L.baseY + 0.012 * S]
  ], lodSeg(20, 12), null, 32);
  const diffuser = markNamedPart(makeMesh('pot_heat_diffuser', diffuserGeo, matTrim));
  animGroup.add(diffuser);
  diffuserGeo.dispose();

  const emberRingGeo = makeLatheProfile([
    [0, L.baseY - 0.028 * S],
    [L.rBase * 0.44, L.baseY - 0.028 * S],
    [L.rBase * 0.48, L.baseY - 0.018 * S],
    [0, L.baseY - 0.018 * S]
  ], lodSeg(16, 10), null, 30);
  const emberRing = markNamedPart(makeMesh('pot_ember_core', emberRingGeo, matEmber, false));
  animGroup.add(emberRing);
  emberRingGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.footH + 0.036 * S, 0.088 * S, 0.014 * S, {
    segments: 2, smoothness: 2.35, taper: 0.78, taperAnchor: 'top'
  }));
  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.080 * S, 0.018 * S, 0.098 * S, 0.006 * S, 1, 2.6));
  const footAngles = [Math.PI * 0.20, Math.PI * 0.80, Math.PI * 1.50];
  for (let i = 0; i < 3; i++) {
    const ang = footAngles[i];
    const rFootPos = L.rBase * 0.78;
    const fx = Math.cos(ang) * rFootPos;
    const fz = Math.sin(ang) * rFootPos;
    const foot = makeMesh(`pot_foot_${i + 1}`, footGeo, matTrim);
    foot.position.set(fx, (L.footH + 0.036 * S) * 0.5, fz);
    foot.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(foot);

    const pad = makeMesh(`pot_foot_pad_${i + 1}`, footPadGeo, matBrass);
    pad.position.set(fx, 0.009 * S, fz);
    pad.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(pad);
  }
  footGeo.dispose();
  footPadGeo.dispose();

  const bandY = L.baseY + L.potH * 0.50;
  const bandH = 0.038 * S;
  const rBandInner = L.rBelly - 0.006 * S;
  const rBandOuter = L.rBelly + 0.011 * S;
  const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [rBandInner, bandY - bandH * 0.5],
    [rBandOuter, bandY - bandH * 0.42],
    [rBandOuter, bandY + bandH * 0.42],
    [rBandInner, bandY + bandH * 0.5],
    [rBandInner, bandY - bandH * 0.5]
  ], radialSeg, null, 28));
  const bellyBand = markNamedPart(makeMesh('pot_belly_band', bandGeo, matBrass));
  animGroup.add(bellyBand);
  bandGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  const rivetCount = 8;
  for (let i = 0; i < rivetCount; i++) {
    const ang = (i / rivetCount) * Math.PI * 2 + Math.PI / rivetCount;
    const rRiv = rBandOuter + 0.002 * S;
    const riv = makeMesh(`pot_band_rivet_${i + 1}`, rivetGeo, matTrim);
    riv.position.set(Math.sin(ang) * rRiv, bandY, Math.cos(ang) * rRiv);
    animGroup.add(riv);
  }

  const lugPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.072 * S, 0.135 * S, 0.008 * S, 1, 2.4));
  const earBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.068 * S, 0.052 * S, 0.008 * S, 1, 2.4));
  const earPinGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.044 * S, 8);
  earPinGeo.rotateZ(Math.PI * 0.5);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const lugY = L.baseY + L.potH * 0.68;
    const lugX = sx * (L.rBelly * 0.96);

    const lugPlate = makeMesh(`pot_lug_plate_${tag}`, lugPlateGeo, matTrim);
    lugPlate.position.set(lugX, lugY, 0);
    animGroup.add(lugPlate);

    const lugPts = [
      [lugX - sx * 0.008 * S, lugY - 0.010 * S, -0.048 * S],
      [lugX + sx * 0.056 * S, lugY - 0.014 * S, -0.044 * S],
      [lugX + sx * 0.070 * S, lugY - 0.008 * S, 0],
      [lugX + sx * 0.056 * S, lugY - 0.014 * S, 0.044 * S],
      [lugX - sx * 0.008 * S, lugY - 0.010 * S, 0.048 * S]
    ];
    const lugHandleGeo = makeTaperedTube(lugPts, 0.013 * S, 12, 8, {
      profile: 'strap', aspect: 1.35, normalHint: [0, 1, 0]
    });
    const lugHandle = markNamedPart(makeMesh(`pot_side_handle_${tag}`, lugHandleGeo, matTrim));
    animGroup.add(lugHandle);
    lugHandleGeo.dispose();

    const earY = L.rimY - 0.024 * S;
    const earX = sx * (L.rRim + 0.004 * S);
    const ear = makeMesh(`pot_bail_ear_${tag}`, earBracketGeo, matBrass);
    ear.position.set(earX, earY, 0.012 * S);
    animGroup.add(ear);

    const pin = makeMesh(`pot_bail_pin_${tag}`, earPinGeo, matTrim);
    pin.position.set(earX + sx * 0.006 * S, earY + 0.012 * S, 0.012 * S);
    animGroup.add(pin);
  }
  lugPlateGeo.dispose();
  earBracketGeo.dispose();
  earPinGeo.dispose();

  const bailY = L.rimY - 0.012 * S;
  const bailDropY = L.baseY + L.potH * 0.58;
  const bailFrontZ = L.rBelly + 0.064 * S;
  const bailPts = [];
  const bailSegs = 14;
  for (let i = 0; i <= bailSegs; i++) {
    const t = i / bailSegs;
    const ang = -Math.PI * 0.5 + t * Math.PI;
    const bx = Math.sin(ang) * (L.rRim + 0.024 * S);
    const bz = 0.012 * S + Math.cos(ang) * bailFrontZ;
    const by = bailY - Math.pow(Math.cos(ang), 1.35) * (bailY - bailDropY);
    bailPts.push([bx, by, bz]);
  }
  const bailGeo = makeTaperedTube(bailPts, 0.010 * S, 18, 8, { profile: 'round' });
  const bailMesh = markNamedPart(makeMesh('pot_bail_handle', bailGeo, matTrim));
  animGroup.add(bailMesh);
  bailGeo.dispose();

  const gripLen = 0.14 * S;
  const bailGripGeo = makeLatheProfile([
    [0, -gripLen * 0.5],
    [0.017 * S, -gripLen * 0.5],
    [0.023 * S, -gripLen * 0.26],
    [0.025 * S, 0],
    [0.023 * S, gripLen * 0.26],
    [0.017 * S, gripLen * 0.5],
    [0, gripLen * 0.5]
  ], 12, null, 34);
  bailGripGeo.rotateZ(Math.PI * 0.5);
  const bailGrip = markNamedPart(makeMesh('pot_bail_grip', bailGripGeo, matWood));
  bailGrip.position.set(0, bailDropY, 0.012 * S + bailFrontZ);
  animGroup.add(bailGrip);
  bailGripGeo.dispose();

  const badgePlateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.010 * S],
    [L.rBadge * 1.12, -0.010 * S],
    [L.rBadge * 1.16, 0.004 * S],
    [L.rBadge * 1.04, 0.014 * S],
    [0, 0.014 * S]
  ], 18, null, 28));
  badgePlateGeo.rotateX(Math.PI * 0.5);
  const badgePlate = markNamedPart(makeMesh('pot_front_badge', badgePlateGeo, matBrass));
  badgePlate.position.set(0, L.baseY + L.potH * 0.50, L.rBelly + 0.010 * S);
  animGroup.add(badgePlate);
  badgePlateGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_pot_badge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#2B2118';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 10, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy - 18, 22, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO.8', cx, cy + 32, w * 0.64);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.24 });
  mountSurfaceDecal('pot_badge_emblem', badgePlate, matBadgeDecal, [L.rBadge * 1.78, L.rBadge * 1.78], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.068 * S, 0.036 * S, 0.008 * S, 1, 2.4));
  const hingeBase = markNamedPart(makeMesh('pot_hinge_base', hingeBaseGeo, matBrass));
  hingeBase.position.set(0, L.rimY - 0.026 * S, -(L.rRim + 0.006 * S));
  animGroup.add(hingeBase);
  hingeBaseGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.135 * S, 10);
  hingePinGeo.rotateZ(Math.PI * 0.5);
  const hingePin = makeMesh('pot_hinge_pin', hingePinGeo, matTrim);
  hingePin.position.set(0, L.rimY + 0.004 * S, -(L.rRim + 0.010 * S));
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  if (hasSimmeringStew) {
    const rBroth = L.rInner * 0.99;
    const brothGeo = makeLatheProfile([
      [0, L.stewY - 0.018 * S],
      [rBroth, L.stewY - 0.018 * S],
      [rBroth, L.stewY],
      [rBroth * 0.60, L.stewY + 0.004 * S],
      [0, L.stewY + 0.006 * S]
    ], lodSeg(20, 12), null, 36);
    const broth = markNamedPart(makeMesh('pot_stew_broth', brothGeo, matBroth, false));
    animGroup.add(broth);
    brothGeo.dispose();

    const carrotGeo = makeRoundedBox(0.044 * S, 0.024 * S, 0.044 * S, 0.008 * S, 1, 2.6);
    const potatoGeo = makeSmoothBlob(0.032 * S, {
      wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.5, scaleX: 1.18, scaleY: 0.72, scaleZ: 0.95, seed: 11
    });
    const herbGeo = makeRoundedBox(0.050 * S, 0.008 * S, 0.024 * S, 0.003 * S, 1, 2.2);

    const carrotCoords = [[-0.36, 0.24], [0.28, -0.30], [0.06, 0.42]];
    for (let i = 0; i < carrotCoords.length; i++) {
      const [cx, cz] = carrotCoords[i];
      const c = makeMesh(`stew_carrot_${i + 1}`, carrotGeo, matCarrot, false);
      c.position.set(cx * rBroth, L.stewY + 0.004 * S, cz * rBroth);
      c.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI, (rand() - 0.5) * 0.25);
      animGroup.add(c);
    }

    const potatoCoords = [[0.34, 0.18], [-0.28, -0.28], [-0.04, -0.04]];
    for (let i = 0; i < potatoCoords.length; i++) {
      const [px, pz] = potatoCoords[i];
      const p = makeMesh(`stew_potato_${i + 1}`, potatoGeo, matPotato, false);
      p.position.set(px * rBroth, L.stewY + 0.006 * S, pz * rBroth);
      p.rotation.set((rand() - 0.5) * 0.2, rand() * Math.PI, (rand() - 0.5) * 0.2);
      animGroup.add(p);
    }

    const herbCoords = [[-0.18, 0.10], [0.16, -0.06], [-0.06, -0.36]];
    for (let i = 0; i < herbCoords.length; i++) {
      const [hx, hz] = herbCoords[i];
      const h = makeMesh(`stew_herb_${i + 1}`, herbGeo, matHerb, false);
      h.position.set(hx * rBroth, L.stewY + 0.007 * S, hz * rBroth);
      h.rotation.set(0.08 * (i - 1), 0.9 * i + 0.4, 0.06);
      animGroup.add(h);
    }
    carrotGeo.dispose();
    potatoGeo.dispose();
    herbGeo.dispose();

    const ladlePts = [
      [-rBroth * 0.28, L.stewY - 0.010 * S, -rBroth * 0.10],
      [rBroth * 0.12, L.stewY + 0.022 * S, rBroth * 0.16],
      [rBroth * 0.62, L.rimY - 0.018 * S, rBroth * 0.42]
    ];
    const ladleHandleGeo = makeTaperedTube(ladlePts, [0.011 * S, 0.013 * S, 0.015 * S], 10, 8, {
      profile: 'strap', aspect: 0.72, normalHint: [0, 1, 0]
    });
    const ladleHandle = markNamedPart(makeMesh('stew_ladle_handle', ladleHandleGeo, matWood, false));
    animGroup.add(ladleHandle);
    ladleHandleGeo.dispose();

    const ladleBowlGeo = makeLatheProfile([
      [0, -0.022 * S],
      [0.036 * S, -0.016 * S],
      [0.046 * S, 0.008 * S],
      [0.038 * S, 0.010 * S],
      [0.026 * S, -0.010 * S],
      [0, -0.012 * S]
    ], 12, null, 34);
    const ladleBowl = makeMesh('stew_ladle_bowl', ladleBowlGeo, matWood, false);
    ladleBowl.position.set(-rBroth * 0.30, L.stewY - 0.002 * S, -rBroth * 0.12);
    ladleBowl.rotation.set(0.18, 0.3, -0.22);
    animGroup.add(ladleBowl);
    ladleBowlGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.rimY + 0.004 * S, -(L.rRim + 0.010 * S)], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-98, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.32, 0, 0] });
  const lidCenterZ = L.rRim + 0.010 * S;

  const lidProfile = [
    [0, L.lidDomeH * 0.72],
    [L.rInner * 0.56, L.lidDomeH * 0.54],
    [L.rInner * 0.96, 0.008 * S],
    [L.rInner * 0.98, -0.012 * S],
    [L.rRim - 0.006 * S, -0.012 * S],
    [L.rRim - 0.006 * S, 0.002 * S],
    [L.rLidOuter, 0.002 * S],
    [L.rLidOuter, 0.024 * S],
    [L.rRim * 0.94, 0.034 * S],
    [L.rRim * 0.72, L.lidDomeH * 0.72],
    [L.rRim * 0.38, L.lidDomeH * 0.94],
    [0, L.lidDomeH]
  ];
  const lidGeo = makeLatheProfile(lidProfile, radialSeg, null, 30);
  const lidMesh = markNamedPart(makeMesh('pot_lid', lidGeo, matBody));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rRim * 0.92, 0.014 * S],
    [L.rLidOuter + 0.008 * S, 0.014 * S],
    [L.rLidOuter + 0.008 * S, 0.030 * S],
    [L.rRim * 0.92, 0.030 * S],
    [L.rRim * 0.92, 0.014 * S]
  ], radialSeg, null, 26));
  const lidRim = makeMesh('pot_lid_rim', lidRimGeo, matBrass);
  lidRim.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidRim);
  lidRimGeo.dispose();

  const lidStrapPts = [
    [0, 0.008 * S, 0.006 * S],
    [0, 0.044 * S, lidCenterZ * 0.24],
    [0, L.lidDomeH * 0.86, lidCenterZ * 0.62],
    [0, L.lidDomeH + 0.008 * S, lidCenterZ],
    [0, L.lidDomeH * 0.86, lidCenterZ * 1.38],
    [0, 0.044 * S, lidCenterZ * 1.76],
    [0, 0.022 * S, lidCenterZ * 1.98]
  ];
  const lidStrapGeo = makeTaperedTube(lidStrapPts, 0.016 * S, 16, 8, {
    profile: 'strap', aspect: 0.42, normalHint: [0, 1, 0]
  });
  const lidStrap = markNamedPart(makeMesh('pot_lid_strap', lidStrapGeo, matBrass));
  lidOffset.add(lidStrap);
  lidStrapGeo.dispose();

  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.042 * S, 0],
    [0.046 * S, 0.012 * S],
    [0.022 * S, 0.024 * S],
    [0.024 * S, 0.036 * S],
    [0.048 * S, 0.046 * S],
    [0.052 * S, 0.056 * S],
    [0.038 * S, L.knobH],
    [0, L.knobH + 0.004 * S]
  ], 16, null, 28));
  const lidKnob = markNamedPart(makeMesh('pot_lid_knob', knobGeo, matBrass));
  lidKnob.position.set(0, L.lidDomeH - 0.006 * S, lidCenterZ);
  lidOffset.add(lidKnob);
  knobGeo.dispose();

  const ventGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.028 * S, 0.016 * S],
    [0.020 * S, 0.026 * S],
    [0.024 * S, 0.032 * S],
    [0, 0.034 * S]
  ], 12, null, 26));
  const steamVent = makeMesh('pot_steam_vent', ventGeo, matTrim);
  steamVent.position.set(L.rRim * 0.42, L.lidDomeH * 0.78, lidCenterZ + L.rRim * 0.24);
  steamVent.rotation.set(0.16, 0, -0.24);
  lidOffset.add(steamVent);
  ventGeo.dispose();

  const lidLatchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.044 * S, 0.016 * S], [0.044 * S, 0.016 * S], [0.034 * S, -0.028 * S], [-0.034 * S, -0.028 * S]],
    0.026 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.007 * S, bevelSegments: 1 }
  ));
  const lidLatch = markNamedPart(makeMesh('pot_lid_latch', lidLatchGeo, matBrass));
  lidLatch.position.set(0, 0.018 * S, lidCenterZ + L.rLidOuter + 0.018 * S);
  lidOffset.add(lidLatch);
  lidLatchGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const rAng = (i + 0.5) * Math.PI * 0.5;
    const lidRiv = makeMesh(`pot_lid_rivet_${i + 1}`, rivetGeo, matTrim);
    lidRiv.position.set(
      Math.sin(rAng) * L.rRim * 0.76,
      L.lidDomeH * 0.62,
      lidCenterZ + Math.cos(rAng) * L.rRim * 0.76
    );
    lidOffset.add(lidRiv);
  }
  rivetGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.innerBotY + (L.rimY - L.innerBotY) * 0.48, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomeH + L.knobH, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_heavy_pot_body',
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