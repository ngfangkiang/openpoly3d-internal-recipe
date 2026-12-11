// Asset: double_blade_kayak_paddle | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Sculpted two-piece touring kayak paddle with dihedral blades, ferrule twist joint, drip rings, and removable safety leash.
export const meta = {
  id: 'double_blade_kayak_paddle',
  name: 'Double Blade Kayak Paddle',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'two_handed_tool', 'customizable_colorway', 'night_reflective'],
  sceneTags: ['kayak', 'paddle', 'camping', 'outdoor', 'water_sports', 'boating', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
  socketDescriptions: {
    grip: 'Primary lower hand grip along the shaft',
    grip_offhand: 'Secondary upper hand grip along the feathered shaft',
    tip_fx: 'Upper blade tip anchor for water splash or trail VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'expedition_amber',
      options: ['expedition_amber', 'alpine_teal', 'cedar_heritage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    paddleLength: {
      type: 'number',
      group: 'proportion',
      default: 2.05,
      min: 1.75,
      max: 2.35,
      step: 0.10
    },
    hasSafetyGear: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    featherAngle: {
      type: 'select',
      group: 'state',
      default: '45deg',
      options: ['0deg', '45deg', '60deg']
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
      min: 0.85,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Touring Expedition Paddle',
      values: { colorway: 'expedition_amber', accentColor: '', paddleLength: 2.05, hasSafetyGear: true, featherAngle: '45deg', nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Youth Creek Paddle',
      values: { colorway: 'alpine_teal', accentColor: '', paddleLength: 1.75, hasSafetyGear: false, featherAngle: '0deg', nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Sea Kayak Touring Pro',
      values: { colorway: 'alpine_teal', accentColor: '', paddleLength: 2.35, hasSafetyGear: true, featherAngle: '60deg', nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Rescue Paddle',
      values: { colorway: 'expedition_amber', accentColor: '#00E5FF', paddleLength: 2.15, hasSafetyGear: true, featherAngle: '45deg', nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Heritage Cedar Paddle',
      values: { colorway: 'cedar_heritage', accentColor: '#FFB347', paddleLength: 1.95, hasSafetyGear: false, featherAngle: '0deg', nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'inflatable_touring_kayak',
    'camp_life_vest',
    'waterproof_dry_bag',
    'wooden_dock_cleat'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude, makeRoundedBox,
    makeTaperedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['expedition_amber', 'alpine_teal', 'cedar_heritage'], 'expedition_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const paddleLength = clamp(options.paddleLength, 1.75, 2.35, 2.05);
  const hasSafetyGear = options.hasSafetyGear !== undefined ? Boolean(options.hasSafetyGear) : true;
  const featherAngle = pick(options.featherAngle, ['0deg', '45deg', '60deg'], '45deg');
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, paddleLength, hasSafetyGear, featherAngle, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    expedition_amber: { blade: '#E87A24', shaft: '#333A44', metal: '#B8C4D0', rubber: '#262C34', cord: '#E0483E', glow: '#FF9E2C', badgeBg: '#232830' },
    alpine_teal:      { blade: '#1F9D9A', shaft: '#2D343E', metal: '#D4A24C', rubber: '#242932', cord: '#F2C94C', glow: '#00E5FF', badgeBg: '#1B3A42' },
    cedar_heritage:   { blade: '#A86E3B', shaft: '#6E4726', metal: '#D4A24C', rubber: '#3E2A1C', cord: '#3B8C5A', glow: '#FFB347', badgeBg: '#462C18' }
  };
  const pal = PALETTES[colorway] || PALETTES.expedition_amber;
  const glowHex = resolveHex(accentColor, pal.glow);
  const featherRad = featherAngle === '60deg' ? Math.PI / 3 : (featherAngle === '45deg' ? Math.PI / 4 : 0);

  const S = scaleVal;
  const totalLen = paddleLength * S;
  const bladeLen = 0.46 * S;
  const bladeThick = 0.022 * S;
  const midY = totalLen * 0.5;
  const shaftSpanHalf = midY - bladeLen;
  const rShaft = 0.020 * S;
  const rGrip = 0.025 * S;
  const rFerrule = 0.028 * S;
  const rDrip = 0.056 * S;
  const rCollar = 0.027 * S;
  const rRivet = 0.0055 * S;
  const gripLen = Math.min(0.24 * S, shaftSpanHalf * 0.42);
  const gripOffsetFromMid = shaftSpanHalf * 0.42;
  const dripOffsetFromMid = shaftSpanHalf * 0.80;

  const L = strictLayout({
    S, totalLen, bladeLen, bladeThick, midY, shaftSpanHalf,
    rShaft, rGrip, rFerrule, rDrip, rCollar, rRivet,
    gripLen, gripOffsetFromMid, dripOffsetFromMid,
    gripLowerY: midY - gripOffsetFromMid,
    gripUpperY: midY + gripOffsetFromMid,
    dripLowerY: midY - dripOffsetFromMid,
    dripUpperY: midY + dripOffsetFromMid,
    hasSafetyGear
  });

  const isWood = colorway === 'cedar_heritage';
  const matBlade = makeMat('mat_paddle_blade', isWood ? 'wood_natural' : 'primary_surface', {
    color: pal.blade, roughness: isWood ? 0.58 : 0.36, metalness: 0.05,
    clearcoat: 0.35, clearcoatRoughness: 0.24, weathering: roleProfile.weatheringPreset
  });
  const matShaft = makeMat('mat_paddle_shaft', isWood ? 'wood_natural' : 'secondary_trim', {
    color: pal.shaft, roughness: isWood ? 0.68 : 0.52, metalness: isWood ? 0.02 : 0.14,
    microKind: isWood ? 'wood' : 'carbon_weave'
  });
  const matMetal = makeMat('mat_paddle_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_paddle_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matCord = makeMat('mat_paddle_cord', 'cloth_accent', {
    color: pal.cord, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_paddle_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.expedition_amber;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_paddle_blade) matByName.mat_paddle_blade.color.set(p.blade);
    if (matByName.mat_paddle_shaft) matByName.mat_paddle_shaft.color.set(p.shaft);
    if (matByName.mat_paddle_metal) matByName.mat_paddle_metal.color.set(p.metal);
    if (matByName.mat_paddle_rubber) matByName.mat_paddle_rubber.color.set(p.rubber);
    if (matByName.mat_paddle_cord) matByName.mat_paddle_cord.color.set(p.cord);
    if (matByName.mat_paddle_glow) {
      matByName.mat_paddle_glow.color.set(gHex);
      setDayEmissive(matByName.mat_paddle_glow, gHex, 0.12);
      setNightEmissive(matByName.mat_paddle_glow, gHex, 1.45);
    }
  });

  const matBadgeDecal = makeCanvasDecal('mat_paddle_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.beginPath();
    ctx2d.roundRect(14, 14, w - 28, h - 28, 36);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 8;
    for (let i = 0; i < 3; i++) {
      const yy = h * (0.34 + i * 0.13);
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.22, yy);
      ctx2d.quadraticCurveTo(w * 0.36, yy - 18, w * 0.50, yy);
      ctx2d.quadraticCurveTo(w * 0.64, yy + 18, w * 0.78, yy);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('RIVER PRO', w * 0.5, h * 0.80, w * 0.72);
  }, { width: 256, height: 256, roughness: 0.34, metalness: 0.18 });

  const matBackSpecDecal = makeCanvasDecal('mat_paddle_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.beginPath();
    ctx2d.roundRect(12, 12, w - 24, h - 24, 18);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('205 CM · CARBON', w * 0.5, h * 0.44, w * 0.82);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('FEATHER LOCK', w * 0.5, h * 0.76, w * 0.82);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.14 });

  const buildBladeAssembly = (sideTag, includeDecals) => {
    const grp = makeGroup(`paddle_blade_${sideTag}`);
    const bLen = L.bladeLen;
    const bladePts = [
      [-0.032 * S, 0],
      [-0.078 * S, bLen * 0.15],
      [-0.114 * S, bLen * 0.44],
      [-0.108 * S, bLen * 0.78],
      [-0.062 * S, bLen * 0.96],
      [0.006 * S, bLen],
      [0.072 * S, bLen * 0.92],
      [0.098 * S, bLen * 0.68],
      [0.094 * S, bLen * 0.36],
      [0.064 * S, bLen * 0.12],
      [0.032 * S, 0]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThick, 0.006 * S, {
      axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2
    }), 0.14);
    const bladeMesh = markNamedPart(makeMesh(`paddle_blade_body_${sideTag}`, bladeGeo, matBlade));
    grp.add(bladeMesh);
    bladeGeo.dispose();

    for (const sz of [-1, 1]) {
      const spineGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        [0, 0.006 * S, sz * (L.bladeThick * 0.38)],
        [0, bLen * 0.28, sz * (L.bladeThick * 0.44)],
        [0, bLen * 0.54, sz * (L.bladeThick * 0.32)]
      ], [0.017 * S, 0.013 * S, 0.005 * S], 10, 8, {
        profile: 'd_trim', normalHint: [0, 0, sz], aspect: 0.62
      }), 0.10);
      grp.add(makeMesh(`paddle_blade_spine_${sideTag}_${sz > 0 ? 'f' : 'b'}`, spineGeo, matShaft));
      spineGeo.dispose();
    }

    const throatGeo = makeLatheProfile([
      [0, -0.048 * S], [L.rShaft * 1.18, -0.048 * S], [L.rCollar * 1.06, -0.022 * S],
      [L.rCollar * 1.16, 0.018 * S], [L.rShaft * 1.12, 0.045 * S], [0, 0.045 * S]
    ], 14);
    grp.add(makeMesh(`paddle_throat_collar_${sideTag}`, throatGeo, matRubber));
    throatGeo.dispose();

    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.056 * S, L.bladeThick * 1.38, 0.008 * S, 2, 2.4));
    const gusset = makeMesh(`paddle_throat_gusset_${sideTag}`, gussetGeo, matMetal);
    gusset.position.set(0, 0.028 * S, 0);
    grp.add(gusset);
    gussetGeo.dispose();

    const stripGeo = makeRoundedBox(0.118 * S, 0.018 * S, L.bladeThick + 0.007 * S, 0.004 * S, 1, 2.4);
    const tipStrip = makeMesh(`paddle_tip_strip_${sideTag}`, stripGeo, matGlow, false);
    tipStrip.position.set(-0.004 * S, bLen * 0.87, 0);
    grp.add(tipStrip);
    stripGeo.dispose();

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.022 * S, L.bladeThick + 0.008 * S, 0.006 * S, 2, 2.4));
    const bumper = makeMesh(`paddle_tip_bumper_${sideTag}`, bumperGeo, matRubber);
    bumper.position.set(0.004 * S, bLen - 0.008 * S, 0);
    grp.add(bumper);
    bumperGeo.dispose();

    if (includeDecals) {
      mountSurfaceDecal(`paddle_badge_front_${sideTag}`, bladeMesh, matBadgeDecal, [0.105 * S, 0.105 * S], {
        face: '+z', offsetUV: [-0.004 * S, 0.095 * S], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: grp
      });
      mountSurfaceDecal(`paddle_spec_back_${sideTag}`, bladeMesh, matBackSpecDecal, [0.118 * S, 0.058 * S], {
        face: '-z', offsetUV: [0.004 * S, 0.095 * S], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: grp
      });
    }
    return grp;
  };

  const buildGripAndDrip = (parentNode, sideTag, gripCenterY, dripCenterY, dripFacesUp) => {
    const gHalf = L.gripLen * 0.5;
    const gripGeo = makeLatheProfile([
      [0, -gHalf], [L.rShaft * 1.06, -gHalf], [L.rGrip * 0.96, -gHalf + 0.024 * S],
      [L.rGrip * 1.08, 0], [L.rGrip * 0.96, gHalf - 0.024 * S], [L.rShaft * 1.06, gHalf], [0, gHalf]
    ], 14);
    const gripMesh = markNamedPart(makeMesh(`paddle_grip_sleeve_${sideTag}`, gripGeo, matRubber));
    gripMesh.position.set(0, gripCenterY, 0);
    parentNode.add(gripMesh);
    gripGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(L.rGrip * 1.02, -gHalf + 0.026 * S, gHalf - 0.026 * S, {
      turns: 4.5, samples: 44, thickness: 0.0038 * S, width: 0.015 * S, embed: 0.0012 * S, profile: 'strap'
    });
    const wrapMesh = makeMesh(`paddle_grip_wrap_${sideTag}`, wrapGeo, matCord);
    wrapMesh.position.set(0, gripCenterY, 0);
    parentNode.add(wrapMesh);
    wrapGeo.dispose();

    const ringGeo = makeLatheProfile([
      [0, -0.010 * S], [L.rGrip * 1.08, -0.010 * S], [L.rGrip * 1.14, 0], [L.rGrip * 1.08, 0.010 * S], [0, 0.010 * S]
    ], 14);
    for (const sy of [-1, 1]) {
      const cap = makeMesh(`paddle_grip_ring_${sideTag}_${sy > 0 ? 'u' : 'l'}`, ringGeo, matMetal);
      cap.position.set(0, gripCenterY + sy * (gHalf + 0.004 * S), 0);
      parentNode.add(cap);
    }
    ringGeo.dispose();

    const dir = dripFacesUp ? 1 : -1;
    const dripGeo = makeLatheProfile([
      [0, -0.018 * S * dir], [L.rCollar, -0.018 * S * dir], [L.rCollar * 1.18, -0.004 * S * dir],
      [L.rDrip, 0.018 * S * dir], [L.rDrip * 0.94, 0.024 * S * dir], [L.rCollar * 0.92, 0.006 * S * dir],
      [L.rShaft * 1.08, 0.016 * S * dir], [0, 0.016 * S * dir]
    ], 16);
    const dripMesh = markNamedPart(makeMesh(`paddle_drip_ring_${sideTag}`, dripGeo, matRubber));
    dripMesh.position.set(0, dripCenterY, 0);
    parentNode.add(dripMesh);
    dripGeo.dispose();
  };

  const lowerShaftGeo = makeLatheProfile([
    [0, L.bladeLen - 0.02 * S], [L.rShaft, L.bladeLen - 0.02 * S],
    [L.rShaft, L.midY + 0.015 * S], [0, L.midY + 0.015 * S]
  ], 14);
  const lowerShaft = markNamedPart(makeMesh('paddle_shaft_lower', lowerShaftGeo, matShaft));
  animGroup.add(lowerShaft);
  lowerShaftGeo.dispose();

  const lowerBlade = buildBladeAssembly('lower', false);
  lowerBlade.position.set(0, L.bladeLen, 0);
  lowerBlade.rotation.z = Math.PI;
  animGroup.add(lowerBlade);

  buildGripAndDrip(animGroup, 'lower', L.gripLowerY, L.dripLowerY, false);

  const ferruleGeo = makeLatheProfile([
    [0, -0.072 * S], [L.rCollar, -0.072 * S], [L.rFerrule * 1.04, -0.056 * S],
    [L.rFerrule * 1.12, -0.014 * S], [L.rFerrule * 1.16, 0], [L.rFerrule * 1.12, 0.014 * S],
    [L.rFerrule * 1.04, 0.056 * S], [L.rCollar, 0.072 * S], [0, 0.072 * S]
  ], 16);
  const ferruleBody = markNamedPart(makeMesh('paddle_ferrule_coupling', ferruleGeo, matMetal));
  ferruleBody.position.set(0, L.midY, 0);
  animGroup.add(ferruleBody);
  ferruleGeo.dispose();

  const glowBandGeo = makeLatheProfile([
    [0, -0.008 * S], [L.rFerrule * 1.18, -0.008 * S], [L.rFerrule * 1.20, 0],
    [L.rFerrule * 1.18, 0.008 * S], [0, 0.008 * S]
  ], 16);
  const glowBand = makeMesh('paddle_ferrule_glow_ring', glowBandGeo, matGlow, false);
  glowBand.position.set(0, L.midY, 0);
  animGroup.add(glowBand);
  glowBandGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sz of [-1, 1]) {
    const btnBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.028 * S, 0.016 * S, 0.005 * S, 1, 2.4));
    const btnBezel = makeMesh(`paddle_lock_bezel_${sz > 0 ? 'f' : 'b'}`, btnBezelGeo, matRubber);
    btnBezel.position.set(0, L.midY + 0.032 * S, sz * (L.rFerrule * 0.96));
    animGroup.add(btnBezel);
    btnBezelGeo.dispose();

    const btnPin = makeMesh(`paddle_lock_button_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
    btnPin.scale.set(1.25, 1.25, 1.1);
    btnPin.position.set(0, L.midY + 0.032 * S, sz * (L.rFerrule * 1.18));
    animGroup.add(btnPin);

    for (const sx of [-1, 1]) {
      const riv = makeMesh(`paddle_ferrule_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matShaft);
      riv.position.set(sx * (L.rFerrule * 0.74), L.midY - 0.038 * S, sz * (L.rFerrule * 0.74));
      animGroup.add(riv);
    }
  }
  rivetGeo.dispose();

  const ferrulePivot = markNamedPart(mountPivotAtLocal('ferrule_pivot', animGroup, [0, L.midY, 0], {
    role: 'ferrule_twist',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-90, 90] }
  }));
  const upperOffset = makeOffsetGroup(ferrulePivot, 'upper_paddle_offset', { rot: [0, featherRad, 0] });

  const upperShaftLen = L.totalLen - L.midY - L.bladeLen + 0.02 * S;
  const upperShaftGeo = makeLatheProfile([
    [0, -0.015 * S], [L.rShaft, -0.015 * S],
    [L.rShaft, upperShaftLen], [0, upperShaftLen]
  ], 14);
  const upperShaft = markNamedPart(makeMesh('paddle_shaft_upper', upperShaftGeo, matShaft));
  upperOffset.add(upperShaft);
  upperShaftGeo.dispose();

  const upperBlade = buildBladeAssembly('upper', true);
  upperBlade.position.set(0, L.totalLen - L.bladeLen - L.midY, 0);
  upperOffset.add(upperBlade);

  buildGripAndDrip(upperOffset, 'upper', L.gripUpperY - L.midY, L.dripUpperY - L.midY, true);

  if (L.hasSafetyGear) {
    const leashY = L.midY - 0.105 * S;
    const collarGeo = makeLatheProfile([
      [0, -0.016 * S], [L.rCollar * 1.05, -0.016 * S], [L.rCollar * 1.12, 0], [L.rCollar * 1.05, 0.016 * S], [0, 0.016 * S]
    ], 14);
    const leashCollar = markNamedPart(makeMesh('paddle_leash_collar', collarGeo, matCord));
    leashCollar.position.set(0, leashY, 0);
    animGroup.add(leashCollar);
    collarGeo.dispose();

    const dRingGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12);
    const dRing = makeMesh('paddle_leash_dring', dRingGeo, matMetal);
    dRing.position.set(L.rCollar + 0.012 * S, leashY, 0);
    animGroup.add(dRing);
    dRingGeo.dispose();

    const coilPts = [];
    const coilTurns = 5;
    const coilSteps = 32;
    for (let i = 0; i <= coilSteps; i++) {
      const t = i / coilSteps;
      const ang = t * coilTurns * Math.PI * 2;
      const cx = L.rCollar + 0.028 * S + Math.cos(ang) * (0.011 * S);
      const cy = leashY - 0.012 * S - t * (0.145 * S);
      const cz = Math.sin(ang) * (0.011 * S);
      coilPts.push([cx, cy, cz]);
    }
    const coilGeo = makeTaperedTube(coilPts, 0.0045 * S, 32, 6, { profile: 'round' });
    const leashCoil = markNamedPart(makeMesh('paddle_leash_coil', coilGeo, matCord));
    animGroup.add(leashCoil);
    coilGeo.dispose();

    const carabinerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.012 * S, 0.022 * S], [0.012 * S, 0.022 * S], [0.016 * S, 0],
      [0.011 * S, -0.022 * S], [-0.011 * S, -0.022 * S], [-0.016 * S, 0]
    ], 0.009 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
    const carabiner = makeMesh('paddle_safety_carabiner', carabinerGeo, matMetal);
    carabiner.position.set(L.rCollar + 0.028 * S, leashY - 0.168 * S, 0);
    animGroup.add(carabiner);
    carabinerGeo.dispose();

    const whistleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.056 * S, 0.018 * S, 0.006 * S, 2, 2.4));
    const whistle = markNamedPart(makeMesh('paddle_rescue_whistle', whistleGeo, matCord));
    whistle.position.set(L.rCollar + 0.028 * S, leashY - 0.208 * S, 0.004 * S);
    whistle.rotation.z = 0.12;
    animGroup.add(whistle);
    whistleGeo.dispose();
  }

  addSocket('grip', animGroup, [0, L.gripLowerY, 0], [0, 0, 0], { provides: 'tool' });
  addSocket('grip_offhand', upperOffset, [0, L.gripUpperY - L.midY, 0], [0, 0, 0], { provides: 'tool' });
  addSocket('tip_fx', upperOffset, [0, L.totalLen - L.midY, 0], [0, 0, 0], { accepts: ['vfx_trail', 'vfx_impact'] });
  addAutoCollider(animGroup, {
    name: 'col_kayak_paddle_main',
    type: 'capsule',
    axis: 'y',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}