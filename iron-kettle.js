// Asset: iron_kettle | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Cast Iron Camp Kettle with hinged domed lid, swinging oak-grip bail handle, and optional campfire ember trivet.

export const meta = {
  id: 'iron_kettle',
  name: 'Cast Iron Camp Kettle',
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
  affordances: ['placeable_floor', 'openable_container', 'camp_cookware', 'customizable_colorway'],
  sceneTags: ['camping', 'kettle', 'iron', 'cookware', 'hearth', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside kettle cavity for hot brew, herbs, or simmering steam VFX',
    top_stack: 'Top crown of lid finial for stacking small camp charms or steam wisps',
    slot_1: 'Spout tip emitter anchor for pouring liquid or whistling steam VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'copper_hearth', 'enamel_pine']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bellyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.32,
      min: 0.26,
      max: 0.40,
      step: 0.02
    },
    hasTrivetStand: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Forged Iron Hearth Kettle',
      values: { colorway: 'forged_iron', accentColor: '', bellyWidth: 0.32, hasTrivetStand: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pine Enamel Kettle',
      values: { colorway: 'enamel_pine', accentColor: '', bellyWidth: 0.26, hasTrivetStand: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Copper Camp Kettle',
      values: { colorway: 'copper_hearth', accentColor: '', bellyWidth: 0.40, hasTrivetStand: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Campfire Ember Kettle',
      values: { colorway: 'forged_iron', accentColor: '#FF9E2C', bellyWidth: 0.34, hasTrivetStand: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Tabletop Copper Kettle',
      values: { colorway: 'copper_hearth', accentColor: '#00E5FF', bellyWidth: 0.36, hasTrivetStand: false, openAmount: 0.8, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'campfire_tripod_stand',
    'enamel_camp_mug',
    'cast_iron_skillet',
    'camping_brass_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'copper_hearth', 'enamel_pine'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bellyWidth = clamp(options.bellyWidth, 0.26, 0.40, 0.32);
  const hasTrivetStand = options.hasTrivetStand !== undefined ? Boolean(options.hasTrivetStand) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bellyWidth, hasTrivetStand, openAmount, nightMode, scale: scaleVal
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
    forged_iron:   { body: '#3A414A', bodyRough: 0.56, bodyMetal: 0.48, trim: '#D4A24C', trivet: '#2D323A', wood: '#8B5A32', ember: '#FF9E2C' },
    copper_hearth: { body: '#B8643B', bodyRough: 0.32, bodyMetal: 0.56, trim: '#E2B45A', trivet: '#353A42', wood: '#6E4224', ember: '#FF7B29' },
    enamel_pine:   { body: '#2F6F4E', bodyRough: 0.36, bodyMetal: 0.14, trim: '#D4A24C', trivet: '#323842', wood: '#9C6B3F', ember: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rBelly = bellyWidth * 0.5 * S;
  const rFoot = rBelly * 0.74;
  const rShoulder = rBelly * 0.76;
  const rMouth = rBelly * 0.56;
  const bodyH = 0.215 * S;
  const standH = hasTrivetStand ? 0.088 * S : 0.018 * S;
  const kettleBaseY = standH;
  const lidHingeY = kettleBaseY + bodyH;
  const lidHingeZ = -(rMouth + 0.012 * S);
  const lidDomeH = 0.044 * S;
  const knobH = 0.042 * S;
  const rLug = rShoulder + 0.010 * S;
  const handlePivotY = kettleBaseY + bodyH * 0.85;
  const handleRise = Math.max(0.185 * S, rMouth * 2.15 + 0.045 * S);
  const spoutReach = rBelly * 0.74;
  const spoutTipY = kettleBaseY + bodyH * 0.96;
  const spoutTipZ = rBelly + spoutReach;
  const rSpoutBase = 0.032 * S;
  const rSpoutTip = 0.016 * S;
  const rTrivet = rFoot * 1.12;

  const L = strictLayout({
    S, rBelly, rFoot, rShoulder, rMouth, bodyH, standH, kettleBaseY,
    lidHingeY, lidHingeZ, lidDomeH, knobH, rLug, handlePivotY, handleRise,
    spoutReach, spoutTipY, spoutTipZ, rSpoutBase, rSpoutTip, rTrivet, hasTrivetStand
  });

  const matBody = makeMat('mat_kettle_body', 'primary_surface', {
    color: pal.body,
    roughness: pal.bodyRough,
    metalness: pal.bodyMetal,
    hdrMetalness: colorway === 'enamel_pine' ? 0.22 : 0.84,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_kettle_brass', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matTrivet = makeMat('mat_kettle_trivet', 'secondary_trim', {
    color: pal.trivet,
    roughness: 0.68,
    metalness: 0.44,
    hdrMetalness: 0.74,
    microTexture: true,
    microKind: 'metal'
  });
  const matWood = makeMat('mat_kettle_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matCharcoal = makeMat('mat_kettle_charcoal', 'stone_mineral', {
    color: '#2B2D33',
    roughness: 0.90,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matWater = makeMat('mat_kettle_water', 'glass_clear', {
    color: '#3D2719',
    roughness: 0.12,
    metalness: 0.18
  });
  const matEmber = makeMat('mat_kettle_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.44,
    metalness: 0.04,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.40 : 0.20,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_kettle_body) {
      matByName.mat_kettle_body.color.set(p.body);
      setBasePbr(matByName.mat_kettle_body, {
        roughness: p.bodyRough,
        metalness: p.bodyMetal,
        hdrMetalness: applied.colorway === 'enamel_pine' ? 0.22 : 0.84
      });
    }
    if (matByName.mat_kettle_brass) matByName.mat_kettle_brass.color.set(p.trim);
    if (matByName.mat_kettle_trivet) matByName.mat_kettle_trivet.color.set(p.trivet);
    if (matByName.mat_kettle_wood) matByName.mat_kettle_wood.color.set(p.wood);
    if (matByName.mat_kettle_ember) {
      matByName.mat_kettle_ember.color.set(eHex);
      setDayEmissive(matByName.mat_kettle_ember, eHex, 0.20);
      setNightEmissive(matByName.mat_kettle_ember, eHex, 1.40);
    }
  });

  // 1. Primary Kettle Vessel (Watertight Lathe with Recessed Hollow Cavity)
  const bodyProfile = [
    [0, 0],
    [L.rFoot * 0.94, 0],
    [L.rFoot, 0.010 * S],
    [L.rBelly * 0.94, L.bodyH * 0.22],
    [L.rBelly, L.bodyH * 0.44],
    [L.rBelly * 0.95, L.bodyH * 0.64],
    [L.rShoulder, L.bodyH * 0.82],
    [L.rMouth + 0.015 * S, L.bodyH * 0.92],
    [L.rMouth + 0.018 * S, L.bodyH * 0.97],
    [L.rMouth + 0.010 * S, L.bodyH],
    [L.rMouth - 0.010 * S, L.bodyH],
    [L.rMouth - 0.014 * S, L.bodyH * 0.88],
    [L.rMouth - 0.016 * S, L.bodyH * 0.52],
    [0, L.bodyH * 0.52]
  ];
  const bodyGeo = makeLatheProfile(bodyProfile, 28, null, 38);
  const bodyMesh = markNamedPart(makeMesh('kettle_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.kettleBaseY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const waterGeo = makeLatheProfile([
    [0, 0],
    [L.rMouth - 0.017 * S, 0],
    [L.rMouth - 0.017 * S, 0.010 * S],
    [0, 0.010 * S]
  ], 20, null, 30);
  const waterMesh = makeMesh('kettle_water_surface', waterGeo, matWater, false);
  waterMesh.position.set(0, L.kettleBaseY + L.bodyH * 0.64, 0);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  // 2. Equatorial Forged Belly Band & Chunky 1.5x Rivets
  const bandY = L.kettleBaseY + L.bodyH * 0.34;
  const bandRadius = L.rBelly * 0.992;
  const bandGeo = new THREE.TorusGeometry(bandRadius, 0.011 * S, 8, 28);
  const bandMesh = markNamedPart(makeMesh('kettle_belly_band', bandGeo, matTrivet));
  bandMesh.rotation.x = Math.PI * 0.5;
  bandMesh.position.set(0, bandY, 0);
  animGroup.add(bandMesh);
  bandGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  const rivetCount = 8;
  for (let i = 0; i < rivetCount; i++) {
    const ang = (i / rivetCount) * Math.PI * 2 + Math.PI / 8;
    const riv = makeMesh(`kettle_band_rivet_${i + 1}`, rivetGeo, matTrim);
    riv.position.set(Math.sin(ang) * (bandRadius + 0.008 * S), bandY, Math.cos(ang) * (bandRadius + 0.008 * S));
    animGroup.add(riv);
  }
  rivetGeo.dispose();

  // 3. S-Curve Cast Iron Spout (+Z Front) + Collar + Whistle Cap
  const spoutPts = [
    [0, L.kettleBaseY + L.bodyH * 0.36, L.rBelly * 0.72],
    [0, L.kettleBaseY + L.bodyH * 0.44, L.rBelly + L.spoutReach * 0.42],
    [0, L.kettleBaseY + L.bodyH * 0.72, L.rBelly + L.spoutReach * 0.76],
    [0, L.spoutTipY, L.spoutTipZ]
  ];
  const spoutGeo = makeTaperedTube(
    spoutPts,
    [L.rSpoutBase, L.rSpoutBase * 0.82, L.rSpoutTip * 1.18, L.rSpoutTip],
    18, 14, { capEnds: true }
  );
  const spoutMesh = markNamedPart(makeMesh('kettle_spout', spoutGeo, matBody));
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const collarGeo = new THREE.TorusGeometry(L.rSpoutBase * 1.05, 0.009 * S, 8, 16);
  const collarMesh = makeMesh('kettle_spout_collar', collarGeo, matTrim);
  collarMesh.position.set(0, L.kettleBaseY + L.bodyH * 0.39, L.rBelly * 0.96);
  collarMesh.rotation.x = -0.35;
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const spoutLipGeo = new THREE.TorusGeometry(L.rSpoutTip * 1.06, 0.0055 * S, 8, 16);
  const spoutLip = makeMesh('kettle_spout_lip', spoutLipGeo, matTrim);
  spoutLip.position.set(0, L.spoutTipY, L.spoutTipZ);
  spoutLip.rotation.x = 0.62;
  animGroup.add(spoutLip);
  spoutLipGeo.dispose();

  const boreGeo = makeLatheProfile([
    [0, 0],
    [L.rSpoutTip * 0.74, 0],
    [L.rSpoutTip * 0.74, 0.006 * S],
    [0, 0.006 * S]
  ], 12, null, 30);
  const boreMesh = makeMesh('kettle_spout_bore', boreGeo, matCharcoal, false);
  boreMesh.position.set(0, L.spoutTipY - 0.002 * S, L.spoutTipZ - 0.002 * S);
  boreMesh.rotation.x = 0.62 + Math.PI * 0.5;
  animGroup.add(boreMesh);
  boreGeo.dispose();

  // 4. Forged Side Handle Lugs & Rear Pour-Assist Loop (4-View Detail)
  const lugPts = [
    [-0.022 * S, -0.022 * S],
    [0.022 * S, -0.022 * S],
    [0.018 * S, 0.026 * S],
    [0, 0.036 * S],
    [-0.018 * S, 0.026 * S]
  ];
  const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lugPts, 0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const lugRivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const lug = markNamedPart(makeMesh(`kettle_lug_${tag}`, lugGeo, matTrivet));
    lug.position.set(sx * L.rLug, L.handlePivotY - 0.006 * S, 0);
    animGroup.add(lug);

    const lugRiv = makeMesh(`kettle_lug_rivet_${tag}`, lugRivetGeo, matTrim);
    lugRiv.position.set(sx * (L.rLug + 0.012 * S), L.handlePivotY, 0);
    animGroup.add(lugRiv);
  }
  lugGeo.dispose();
  lugRivetGeo.dispose();

  const rearLoopPts = [
    [0, L.kettleBaseY + L.bodyH * 0.72, -(L.rShoulder * 0.88)],
    [0, L.kettleBaseY + L.bodyH * 0.68, -(L.rBelly + 0.048 * S)],
    [0, L.kettleBaseY + L.bodyH * 0.44, -(L.rBelly + 0.052 * S)],
    [0, L.kettleBaseY + L.bodyH * 0.34, -(L.rBelly * 0.88)]
  ];
  const rearLoopGeo = makeTaperedTube(rearLoopPts, 0.011 * S, 14, 10, { capEnds: true });
  const rearLoop = markNamedPart(makeMesh('kettle_rear_grip', rearLoopGeo, matTrivet));
  animGroup.add(rearLoop);
  rearLoopGeo.dispose();

  const rearBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, 0.022 * S, 0.005 * S, 1, 2.6));
  const rearTopMount = makeMesh('kettle_rear_mount_top', rearBracketGeo, matTrim);
  rearTopMount.position.set(0, L.kettleBaseY + L.bodyH * 0.72, -(L.rShoulder + 0.004 * S));
  animGroup.add(rearTopMount);
  const rearBotMount = makeMesh('kettle_rear_mount_bot', rearBracketGeo, matTrim);
  rearBotMount.position.set(0, L.kettleBaseY + L.bodyH * 0.34, -(L.rBelly + 0.002 * S));
  animGroup.add(rearBotMount);
  rearBracketGeo.dispose();

  const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.024 * S, 0.026 * S, 0.005 * S, 1, 2.8));
  const hingeBase = makeMesh('kettle_hinge_base', hingeBaseGeo, matTrim);
  hingeBase.position.set(0, L.lidHingeY - 0.008 * S, L.lidHingeZ + 0.004 * S);
  animGroup.add(hingeBase);
  hingeBaseGeo.dispose();

  // 5. Circular Stamped Foundry Medallion Decal on Side Belly (+X)
  const matBadgeDecal = makeCanvasDecal('mat_kettle_foundry_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.46;
    ctx2d.fillStyle = '#3B2814';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E2B45A';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter - 8, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#B88430';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter - 22, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 42);
    ctx2d.quadraticCurveTo(cx + 28, cy - 6, cx, cy + 16);
    ctx2d.quadraticCurveTo(cx - 28, cy - 6, cx, cy - 42);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('IRON 1894', cx, cy + 44, w * 0.62);
  }, { width: 256, height: 256, roughness: 0.32, metalness: 0.35, clipCircle: true });
  mountSurfaceDecal('kettle_side_badge', bodyMesh, matBadgeDecal, [0.068 * S, 0.068 * S], {
    face: '+x',
    shape: 'circle',
    offsetUV: [0, 0.018 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 6. Structure Knob: Campfire Trivet Stand + Ember Coals vs Stub Feet
  if (L.hasTrivetStand) {
    const trivetRingGeo = new THREE.TorusGeometry(L.rTrivet, 0.012 * S, 8, 24);
    const trivetRing = markNamedPart(makeMesh('trivet_ring', trivetRingGeo, matTrivet));
    trivetRing.rotation.x = Math.PI * 0.5;
    trivetRing.position.set(0, L.standH - 0.004 * S, 0);
    animGroup.add(trivetRing);
    trivetRingGeo.dispose();

    const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.016 * S, 0.044 * S, 0.005 * S, 1, 2.5));
    for (let i = 0; i < 3; i++) {
      const ang = (i / 3) * Math.PI * 2 + Math.PI / 6;
      const sx = Math.sin(ang);
      const sz = Math.cos(ang);
      const legPts = [
        [sx * L.rTrivet, L.standH - 0.004 * S, sz * L.rTrivet],
        [sx * (L.rTrivet + 0.022 * S), L.standH * 0.52, sz * (L.rTrivet + 0.022 * S)],
        [sx * (L.rTrivet + 0.032 * S), 0.010 * S, sz * (L.rTrivet + 0.032 * S)]
      ];
      const legGeo = makeTaperedTube(legPts, [0.011 * S, 0.010 * S, 0.012 * S], 10, 8, { capEnds: true });
      const leg = markNamedPart(makeMesh(`trivet_leg_${i + 1}`, legGeo, matTrivet));
      animGroup.add(leg);
      legGeo.dispose();

      const pad = makeMesh(`trivet_foot_${i + 1}`, footPadGeo, matTrivet);
      pad.position.set(sx * (L.rTrivet + 0.032 * S), 0.008 * S, sz * (L.rTrivet + 0.032 * S));
      pad.rotation.y = ang;
      animGroup.add(pad);
    }
    footPadGeo.dispose();

    const panGeo = makeLatheProfile([
      [0, 0],
      [L.rTrivet * 0.86, 0],
      [L.rTrivet * 0.94, 0.018 * S],
      [L.rTrivet * 0.84, 0.022 * S],
      [L.rTrivet * 0.78, 0.008 * S],
      [0, 0.008 * S]
    ], 20, null, 35);
    const ashPan = markNamedPart(makeMesh('trivet_ash_pan', panGeo, matCharcoal));
    ashPan.position.set(0, 0.002 * S, 0);
    animGroup.add(ashPan);
    panGeo.dispose();

    const coalSpecs = [
      [-0.028, 0.020, 0.018, 0.026, true],
      [0.030, 0.018, -0.020, 0.024, true],
      [0.004, 0.026, 0.002, 0.028, true],
      [-0.038, 0.016, -0.026, 0.022, false],
      [0.040, 0.015, 0.024, 0.021, false]
    ];
    for (let i = 0; i < coalSpecs.length; i++) {
      const [cx, cy, cz, rCoal, isGlowing] = coalSpecs[i];
      const coalGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rCoal * S, {
        wSeg: 7, hSeg: 5, amp: 0.16, freq: 2.6, scaleX: 1.25, scaleY: 0.68, scaleZ: 1.05, seed: 11 + i * 7
      })));
      const coal = makeMesh(`trivet_ember_${i + 1}`, coalGeo, isGlowing ? matEmber : matCharcoal, false);
      coal.position.set(cx * S, cy * S, cz * S);
      coal.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI, (rand() - 0.5) * 0.14);
      animGroup.add(coal);
      coalGeo.dispose();
    }
  } else {
    const stubGeo = makeLatheProfile([
      [0, 0],
      [0.018 * S, 0],
      [0.022 * S, L.standH + 0.012 * S],
      [0, L.standH + 0.012 * S]
    ], 12, null, 35);
    for (let i = 0; i < 3; i++) {
      const ang = (i / 3) * Math.PI * 2 + Math.PI / 6;
      const stub = makeMesh(`kettle_stub_foot_${i + 1}`, stubGeo, matTrivet);
      stub.position.set(Math.sin(ang) * L.rFoot * 0.78, 0, Math.cos(ang) * L.rFoot * 0.78);
      animGroup.add(stub);
    }
    stubGeo.dispose();
  }

  // 7. Articulated Hinged Domed Lid (lid_pivot at Upper-Rear Rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-92, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });
  const lidCenterZ = -L.lidHingeZ;

  const lidProfile = [
    [0, -0.008 * S],
    [L.rMouth - 0.016 * S, -0.008 * S],
    [L.rMouth - 0.016 * S, 0],
    [L.rMouth + 0.014 * S, 0],
    [L.rMouth + 0.014 * S, 0.010 * S],
    [L.rMouth * 0.92, 0.018 * S],
    [L.rMouth * 0.68, L.lidDomeH * 0.78],
    [L.rMouth * 0.34, L.lidDomeH],
    [0, L.lidDomeH]
  ];
  const lidGeo = makeLatheProfile(lidProfile, 24, null, 35);
  const lidMesh = markNamedPart(makeMesh('kettle_lid', lidGeo, matBody));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidRimGeo = new THREE.TorusGeometry(L.rMouth + 0.012 * S, 0.0065 * S, 8, 24);
  const lidRim = makeMesh('kettle_lid_rim', lidRimGeo, matTrim);
  lidRim.rotation.x = Math.PI * 0.5;
  lidRim.position.set(0, 0.008 * S, lidCenterZ);
  lidOffset.add(lidRim);
  lidRimGeo.dispose();

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.018 * S, 0.028 * S, 0.004 * S, 1, 2.8));
  const knuckle = makeMesh('kettle_lid_hinge_knuckle', knuckleGeo, matTrim);
  knuckle.position.set(0, 0.006 * S, 0.006 * S);
  lidOffset.add(knuckle);
  knuckleGeo.dispose();

  const knobBaseGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.016 * S, 0.014 * S],
    [0, 0.014 * S]
  ], 14, null, 35);
  const knobBase = makeMesh('kettle_lid_knob_base', knobBaseGeo, matTrim);
  knobBase.position.set(0, L.lidDomeH - 0.004 * S, lidCenterZ);
  lidOffset.add(knobBase);
  knobBaseGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0],
    [0.013 * S, 0],
    [0.025 * S, L.knobH * 0.55],
    [0.020 * S, L.knobH * 0.92],
    [0, L.knobH]
  ], 16, null, 35);
  const knobMesh = markNamedPart(makeMesh('kettle_lid_knob', knobGeo, matWood));
  knobMesh.position.set(0, L.lidDomeH + 0.006 * S, lidCenterZ);
  lidOffset.add(knobMesh);
  knobGeo.dispose();

  const ventGeo = new THREE.TorusGeometry(0.008 * S, 0.003 * S, 6, 12);
  const ventMesh = makeMesh('kettle_lid_vent', ventGeo, matTrim);
  ventMesh.rotation.x = Math.PI * 0.5 - 0.25;
  ventMesh.position.set(0, L.lidDomeH * 0.72, lidCenterZ + L.rMouth * 0.48);
  lidOffset.add(ventMesh);
  ventGeo.dispose();

  // 8. Articulated Swinging Bail Handle with Turned Oak Grip (handle_pivot)
  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.handlePivotY, 0], {
    role: 'bail_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 65] }
  }));
  const handleOffset = makeOffsetGroup(handlePivot, 'handle_tilt_offset', { rot: [0, 0, 0] });

  const bailPts = [
    [-L.rLug, 0, 0],
    [-L.rLug * 1.06, L.handleRise * 0.45, 0],
    [-L.rLug * 0.72, L.handleRise * 0.92, 0],
    [0, L.handleRise, 0],
    [L.rLug * 0.72, L.handleRise * 0.92, 0],
    [L.rLug * 1.06, L.handleRise * 0.45, 0],
    [L.rLug, 0, 0]
  ];
  const bailGeo = makeTaperedTube(bailPts, 0.0085 * S, 24, 10, { capEnds: true });
  const bailMesh = markNamedPart(makeMesh('kettle_bail_arch', bailGeo, matTrivet));
  handleOffset.add(bailMesh);
  bailGeo.dispose();

  const gripLen = L.rLug * 0.96;
  const gripGeo = makeLatheProfile([
    [0, -gripLen * 0.5],
    [0.015 * S, -gripLen * 0.5],
    [0.022 * S, -gripLen * 0.22],
    [0.024 * S, 0],
    [0.022 * S, gripLen * 0.22],
    [0.015 * S, gripLen * 0.5],
    [0, gripLen * 0.5]
  ], 16, null, 35);
  const woodGrip = markNamedPart(makeMesh('kettle_wood_grip', gripGeo, matWood));
  woodGrip.rotation.z = Math.PI * 0.5;
  woodGrip.position.set(0, L.handleRise, 0);
  handleOffset.add(woodGrip);
  gripGeo.dispose();

  const ferruleGeo = new THREE.TorusGeometry(0.015 * S, 0.0045 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const fer = makeMesh(`kettle_grip_ferrule_${sx > 0 ? 'l' : 'r'}`, ferruleGeo, matTrim);
    fer.rotation.y = Math.PI * 0.5;
    fer.position.set(sx * gripLen * 0.5, L.handleRise, 0);
    handleOffset.add(fer);
  }
  ferruleGeo.dispose();

  // 9. Standard Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.kettleBaseY + L.bodyH * 0.66, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomeH + L.knobH + 0.006 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.spoutTipY + 0.008 * S, L.spoutTipZ + 0.008 * S], [-0.45, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_kettle_body',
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