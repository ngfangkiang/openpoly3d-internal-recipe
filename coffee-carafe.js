// Asset: coffee_carafe | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food vessel) | Rig: handheld_showcase + lid_pivot
// Primary: borosilicate lathe carafe + opaque glossy coffee/crema + walnut/copper trim + optional warming base

export const meta = {
  id: 'coffee_carafe',
  name: 'Artisan Glass Coffee Carafe',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'beverage_vessel', 'openable_lid', 'customizable_colorway'],
  sceneTags: ['coffee', 'carafe', 'cafe', 'beverage', 'food', 'pickup', 'glass', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center mass of the coffee carafe for hand pickup or cafe tray placement',
    spout_fx: 'Pouring spout tip for rising steam wisps or coffee stream VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_walnut',
      options: ['artisan_walnut', 'matte_espresso', 'brushed_copper']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    fillRatio: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.35,
      max: 0.88,
      step: 0.05
    },
    hasWarmingBase: {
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Walnut Carafe',
      values: { colorway: 'artisan_walnut', accentColor: '', fillRatio: 0.72, hasWarmingBase: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cafe Server',
      values: { colorway: 'matte_espresso', accentColor: '', fillRatio: 0.40, hasWarmingBase: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Copper Warmer Set',
      values: { colorway: 'brushed_copper', accentColor: '', fillRatio: 0.88, hasWarmingBase: true, openAmount: 0.4, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Brew Warmer',
      values: { colorway: 'matte_espresso', accentColor: '#FF9E2C', fillRatio: 0.75, hasWarmingBase: true, openAmount: 0.2, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open-Lid Copper Carafe',
      values: { colorway: 'brushed_copper', accentColor: '#00E5FF', fillRatio: 0.60, hasWarmingBase: false, openAmount: 0.7, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'ceramic_coffee_mug',
    'espresso_portafilter',
    'roasted_coffee_bean_bag',
    'artisan_croissant_plate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_walnut', 'matte_espresso', 'brushed_copper'], 'artisan_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const fillRatio = clamp(options.fillRatio, 0.35, 0.88, 0.72);
  const hasWarmingBase = options.hasWarmingBase !== undefined ? Boolean(options.hasWarmingBase) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, fillRatio, hasWarmingBase, openAmount, nightMode, scale: scaleVal
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    artisan_walnut: {
      trim: '#363B42',
      metal: '#D4A24C',
      grip: '#8B5A32',
      coffee: '#261209',
      crema: '#AD6F38',
      led: '#FF9E2C',
      warmer: '#2F343B'
    },
    matte_espresso: {
      trim: '#262A30',
      metal: '#B8C4D0',
      grip: '#4B3222',
      coffee: '#1F0E07',
      crema: '#9E6332',
      led: '#00E5FF',
      warmer: '#23272D'
    },
    brushed_copper: {
      trim: '#3B2D28',
      metal: '#C8784A',
      grip: '#6E4726',
      coffee: '#2B150B',
      crema: '#B8783E',
      led: '#FF9E2C',
      warmer: '#342B28'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_walnut;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const footH = hasWarmingBase ? 0.008 * S : 0;
  const warmerH = hasWarmingBase ? 0.042 * S : 0;
  const carafeBaseY = footH + warmerH;
  const rBase = 0.102 * S;
  const rBelly = 0.132 * S;
  const rNeck = 0.072 * S;
  const rLip = 0.082 * S;
  const rWarmer = rBase + 0.036 * S;
  const bodyH = 0.265 * S;
  const neckH = 0.072 * S;
  const lidHingeY = carafeBaseY + bodyH + neckH + 0.005 * S;
  const lidHingeZ = -(rLip + 0.006 * S);

  const L = strictLayout({
    S, footH, warmerH, carafeBaseY,
    rBase, rBelly, rNeck, rLip, rWarmer,
    bodyH, neckH, lidHingeY, lidHingeZ,
    hasWarmingBase
  });

  const matGlass = makeMat('mat_carafe_glass', 'glass_clear', {
    color: '#DCF2FA', roughness: 0.09, metalness: 0.12,
    transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
  });
  const matCoffee = makeMat('mat_carafe_coffee', 'primary_surface', {
    color: pal.coffee, roughness: 0.12, metalness: 0.06,
    clearcoat: 0.72, clearcoatRoughness: 0.10
  });
  const matCrema = makeMat('mat_carafe_crema', 'organic_skin', {
    color: pal.crema, roughness: 0.44, metalness: 0.02
  });
  const matTrim = makeMat('mat_carafe_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.38, metalness: 0.24, hdrMetalness: 0.48
  });
  const matMetal = makeMat('mat_carafe_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGrip = makeMat('mat_carafe_grip', 'wood_natural', {
    color: pal.grip, roughness: 0.74, metalness: 0.02, microKind: 'wood'
  });
  const matWarmer = makeMat('mat_carafe_warmer', 'secondary_trim', {
    color: pal.warmer, roughness: 0.46, metalness: 0.18, hdrMetalness: 0.38
  });
  const matRubber = makeMat('mat_carafe_rubber', 'stone_mineral', {
    color: '#252930', roughness: 0.88, metalness: 0.0, microKind: 'rubber'
  });
  const matLed = makeMat('mat_carafe_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_walnut;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_carafe_trim) matByName.mat_carafe_trim.color.set(p.trim);
    if (matByName.mat_carafe_metal) matByName.mat_carafe_metal.color.set(p.metal);
    if (matByName.mat_carafe_grip) matByName.mat_carafe_grip.color.set(p.grip);
    if (matByName.mat_carafe_coffee) matByName.mat_carafe_coffee.color.set(p.coffee);
    if (matByName.mat_carafe_crema) matByName.mat_carafe_crema.color.set(p.crema);
    if (matByName.mat_carafe_warmer) matByName.mat_carafe_warmer.color.set(p.warmer);
    if (matByName.mat_carafe_led) {
      matByName.mat_carafe_led.color.set(gHex);
      setDayEmissive(matByName.mat_carafe_led, gHex, 0.24);
      setNightEmissive(matByName.mat_carafe_led, gHex, 1.45);
    }
  });

  const bodyStations = [
    [0.0, L.rBase * 0.94],
    [0.014 * S, L.rBase],
    [0.052 * S, L.rBelly * 0.96],
    [0.098 * S, L.rBelly],
    [0.165 * S, L.rBelly * 0.87],
    [0.222 * S, L.rNeck * 1.12],
    [L.bodyH, L.rNeck]
  ];
  const evalOuterR = (yLocal) => {
    if (yLocal <= bodyStations[0][0]) return bodyStations[0][1];
    for (let i = 0; i < bodyStations.length - 1; i++) {
      const [y0, r0] = bodyStations[i];
      const [y1, r1] = bodyStations[i + 1];
      if (yLocal <= y1) {
        const t = (yLocal - y0) / Math.max(1e-5, y1 - y0);
        return r0 + (r1 - r0) * t;
      }
    }
    return L.rNeck;
  };

  // Outer borosilicate glass vessel
  const glassPts = [
    [0, L.carafeBaseY],
    ...bodyStations.map(([y, r]) => [r, L.carafeBaseY + y]),
    [L.rNeck * 1.02, L.carafeBaseY + L.bodyH + L.neckH * 0.72],
    [L.rLip, L.carafeBaseY + L.bodyH + L.neckH],
    [L.rNeck * 0.88, L.carafeBaseY + L.bodyH + L.neckH],
    [L.rNeck * 0.88, L.carafeBaseY + L.bodyH]
  ];
  const glassGeo = makeLatheProfile(glassPts, 24);
  const glassMesh = markNamedPart(makeMesh('carafe_outer_glass', glassGeo, matGlass, false));
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // Opaque glossy inner coffee liquid (strictly inside glass, bottom >= glassBottom + 0.014 * S)
  const liqBotLocal = 0.014 * S;
  const liqTopLocal = liqBotLocal + (L.bodyH - 0.044 * S) * fillRatio;
  const liqPts = [[0, L.carafeBaseY + liqBotLocal]];
  const liqSteps = 7;
  for (let i = 0; i <= liqSteps; i++) {
    const yl = liqBotLocal + (liqTopLocal - liqBotLocal) * (i / liqSteps);
    const rl = Math.max(0.02 * S, evalOuterR(yl) - 0.010 * S);
    liqPts.push([rl, L.carafeBaseY + yl]);
  }
  liqPts.push([0, L.carafeBaseY + liqTopLocal]);
  const liqGeo = makeLatheProfile(liqPts, 20);
  animGroup.add(markNamedPart(makeMesh('carafe_coffee_liquid', liqGeo, matCoffee, false)));
  liqGeo.dispose();

  // Golden crema meniscus ring hugging inner coffee rim
  const rCrema = Math.max(0.024 * S, evalOuterR(liqTopLocal) - 0.020 * S);
  const cremaGeo = new THREE.TorusGeometry(rCrema, 0.0085 * S, 8, 22);
  cremaGeo.rotateX(Math.PI * 0.5);
  const cremaMesh = makeMesh('carafe_coffee_crema', cremaGeo, matCrema, false);
  cremaMesh.scale.set(1, 0.48, 1);
  cremaMesh.position.set(0, L.carafeBaseY + liqTopLocal + 0.001 * S, 0);
  animGroup.add(cremaMesh);
  cremaGeo.dispose();

  // Measurement graduation decal on side glass belly
  const matScaleDecal = makeCanvasDecal('mat_carafe_scale_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(255, 246, 229, 0.92)';
    ctx2d.fillStyle = 'rgba(255, 246, 229, 0.95)';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.34, h * 0.14);
    ctx2d.lineTo(w * 0.34, h * 0.86);
    ctx2d.stroke();
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    const marks = [
      [0.20, '8'],
      [0.42, '6'],
      [0.64, '4'],
      [0.84, '2']
    ];
    for (const [fy, label] of marks) {
      const py = h * fy;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.24, py);
      ctx2d.lineTo(w * 0.44, py);
      ctx2d.stroke();
      ctx2d.fillText(label, w * 0.50, py, w * 0.42);
    }
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('CUPS', w * 0.48, h * 0.11, w * 0.46);
  }, { width: 256, height: 256, roughness: 0.28, metalness: 0.05, transparent: true, alphaTest: 0.12 });
  mountSurfaceDecal('carafe_scale_decal', glassMesh, matScaleDecal, [0.072 * S, 0.125 * S], {
    face: '+x',
    offsetUV: [0, -0.024 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Protective stainless/copper bottom trim ring
  const baseRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBase * 0.90, L.carafeBaseY],
    [L.rBase + 0.005 * S, L.carafeBaseY],
    [L.rBase + 0.008 * S, L.carafeBaseY + 0.018 * S],
    [L.rBase - 0.002 * S, L.carafeBaseY + 0.022 * S],
    [L.rBase * 0.90, L.carafeBaseY + 0.010 * S]
  ], 22));
  animGroup.add(markNamedPart(makeMesh('carafe_base_rim', baseRimGeo, matMetal)));
  baseRimGeo.dispose();

  // Sculpted neck collar & warm wood grip sleeve
  const collarBotY = L.carafeBaseY + L.bodyH - 0.008 * S;
  const collarTopY = L.carafeBaseY + L.bodyH + L.neckH * 0.84;
  const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rNeck * 0.98, collarBotY],
    [L.rNeck + 0.011 * S, collarBotY + 0.006 * S],
    [L.rNeck + 0.012 * S, collarTopY - 0.005 * S],
    [L.rLip + 0.004 * S, collarTopY + 0.008 * S],
    [L.rNeck * 0.96, collarTopY + 0.008 * S]
  ], 22));
  animGroup.add(markNamedPart(makeMesh('carafe_neck_collar', neckCollarGeo, matTrim)));
  neckCollarGeo.dispose();

  const sleeveGeo = makeLatheProfile([
    [L.rNeck + 0.010 * S, collarBotY + 0.010 * S],
    [L.rNeck + 0.019 * S, collarBotY + 0.016 * S],
    [L.rNeck + 0.019 * S, collarTopY - 0.016 * S],
    [L.rNeck + 0.010 * S, collarTopY - 0.010 * S]
  ], 22);
  animGroup.add(markNamedPart(makeMesh('carafe_collar_sleeve', sleeveGeo, matGrip)));
  sleeveGeo.dispose();

  // 4 chunky hardware studs around the wood grip collar
  const studGeo = new THREE.SphereGeometry(0.0068 * S, 8, 6);
  const collarMidY = (collarBotY + collarTopY) * 0.5;
  for (let i = 0; i < 4; i++) {
    const ang = (i * 0.5 + 0.25) * Math.PI;
    const stud = makeMesh(`carafe_collar_rivet_${i + 1}`, studGeo, matMetal);
    stud.position.set(
      Math.cos(ang) * (L.rNeck + 0.019 * S),
      collarMidY,
      Math.sin(ang) * (L.rNeck + 0.019 * S)
    );
    animGroup.add(stud);
  }
  studGeo.dispose();

  // Forward pouring spout (+Z)
  const spoutPts = [
    [-0.026 * S, 0.0],
    [0.026 * S, 0.0],
    [0.012 * S, 0.036 * S],
    [0.0, 0.044 * S],
    [-0.012 * S, 0.036 * S]
  ];
  const spoutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spoutPts, 0.026 * S, 0.005 * S, {
    axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 2
  }));
  const spoutMesh = markNamedPart(makeMesh('carafe_pour_spout', spoutGeo, matTrim));
  spoutMesh.position.set(0, L.carafeBaseY + L.bodyH + L.neckH - 0.006 * S, L.rLip - 0.008 * S);
  spoutMesh.rotation.x = -0.18;
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  // Ergonomic arched handle (-Z) with wide X strap profile + brackets + thumb rest
  const rBellyHandle = evalOuterR(0.088 * S);
  const handlePts = [
    [0, collarMidY + 0.008 * S, -(L.rNeck + 0.006 * S)],
    [0, collarMidY + 0.010 * S, -(L.rNeck + 0.072 * S)],
    [0, L.carafeBaseY + L.bodyH * 0.72, -(L.rBelly + 0.068 * S)],
    [0, L.carafeBaseY + L.bodyH * 0.44, -(L.rBelly + 0.056 * S)],
    [0, L.carafeBaseY + 0.088 * S, -(rBellyHandle + 0.004 * S)]
  ];
  const handleRadii = [0.013 * S, 0.015 * S, 0.014 * S, 0.013 * S, 0.011 * S];
  const handleGeo = makeTaperedTube(handlePts, handleRadii, 16, 10, {
    profile: 'strap', widthHint: [1, 0, 0]
  });
  animGroup.add(markNamedPart(makeMesh('carafe_handle_arch', handleGeo, matGrip)));
  handleGeo.dispose();

  const mountTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.034 * S, 0.030 * S, 0.006 * S, 2, 2.5));
  const mountTop = makeMesh('carafe_handle_mount_top', mountTopGeo, matMetal);
  mountTop.position.set(0, collarMidY + 0.008 * S, -(L.rNeck + 0.018 * S));
  animGroup.add(mountTop);
  mountTopGeo.dispose();

  const mountBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.028 * S, 0.024 * S, 0.006 * S, 2, 2.5));
  const mountBot = makeMesh('carafe_handle_mount_bot', mountBotGeo, matMetal);
  mountBot.position.set(0, L.carafeBaseY + 0.088 * S, -(rBellyHandle + 0.008 * S));
  animGroup.add(mountBot);
  mountBotGeo.dispose();

  const thumbRestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.014 * S, 0.032 * S, 0.005 * S, 2, 2.4));
  const thumbRest = makeMesh('carafe_thumb_rest', thumbRestGeo, matMetal);
  thumbRest.position.set(0, collarMidY + 0.025 * S, -(L.rNeck + 0.052 * S));
  thumbRest.rotation.x = 0.24;
  animGroup.add(thumbRest);
  thumbRestGeo.dispose();

  // Articulated flip-top lid (Zeroed Rest Pose lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const hingeBarrelGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.036 * S, 10);
  hingeBarrelGeo.rotateZ(Math.PI * 0.5);
  lidOffset.add(makeMesh('carafe_lid_hinge_knuckle', hingeBarrelGeo, matMetal));
  hingeBarrelGeo.dispose();

  const lidCenterZ = -L.lidHingeZ;
  const lidDomeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.010 * S],
    [L.rNeck * 0.84, -0.010 * S],
    [L.rNeck * 0.86, 0.002 * S],
    [L.rLip * 1.05, 0.002 * S],
    [L.rLip * 1.05, 0.014 * S],
    [L.rLip * 0.86, 0.026 * S],
    [L.rLip * 0.42, 0.032 * S],
    [0, 0.033 * S]
  ], 22));
  const lidDome = markNamedPart(makeMesh('carafe_lid_dome', lidDomeGeo, matTrim));
  lidDome.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidDome);
  lidDomeGeo.dispose();

  const lidTrimGeo = new THREE.TorusGeometry(L.rLip * 0.94, 0.0045 * S, 8, 22);
  lidTrimGeo.rotateX(Math.PI * 0.5);
  const lidTrim = makeMesh('carafe_lid_trim_ring', lidTrimGeo, matMetal);
  lidTrim.position.set(0, 0.018 * S, lidCenterZ);
  lidOffset.add(lidTrim);
  lidTrimGeo.dispose();

  const lidFinialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.031 * S],
    [0.013 * S, 0.031 * S],
    [0.022 * S, 0.044 * S],
    [0.020 * S, 0.056 * S],
    [0, 0.060 * S]
  ], 16));
  const lidFinial = markNamedPart(makeMesh('carafe_lid_finial', lidFinialGeo, matGrip));
  lidFinial.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidFinial);
  lidFinialGeo.dispose();

  const spoutFlapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.009 * S, 0.026 * S, 0.003 * S, 1, 2.4));
  const spoutFlap = makeMesh('carafe_lid_spout_flap', spoutFlapGeo, matTrim);
  spoutFlap.position.set(0, 0.007 * S, lidCenterZ + L.rLip * 1.04);
  lidOffset.add(spoutFlap);
  spoutFlapGeo.dispose();

  // Optional electric warming coaster base (structure knob)
  if (L.hasWarmingBase) {
    const warmerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.footH],
      [L.rWarmer * 0.94, L.footH],
      [L.rWarmer, L.footH + L.warmerH * 0.24],
      [L.rWarmer, L.footH + L.warmerH * 0.84],
      [L.rWarmer * 0.94, L.footH + L.warmerH + 0.004 * S],
      [L.rBase + 0.012 * S, L.footH + L.warmerH + 0.004 * S],
      [L.rBase + 0.010 * S, L.carafeBaseY - 0.002 * S],
      [0, L.carafeBaseY - 0.002 * S]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('warmer_base_housing', warmerGeo, matWarmer)));
    warmerGeo.dispose();

    const plateGeo = makeLatheProfile([
      [0, L.carafeBaseY - 0.004 * S],
      [L.rBase + 0.008 * S, L.carafeBaseY - 0.004 * S],
      [L.rBase + 0.008 * S, L.carafeBaseY + 0.001 * S],
      [0, L.carafeBaseY + 0.001 * S]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('warmer_heat_plate', plateGeo, matMetal)));
    plateGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.032 * S, 0.032 * S, 0.007 * S, 2, 2.6));
    const bezelMesh = markNamedPart(makeMesh('warmer_control_bezel', bezelGeo, matTrim));
    bezelMesh.position.set(0, L.footH + L.warmerH * 0.52, L.rWarmer - 0.004 * S);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.014 * S, 0.010 * S, 0.003 * S, 1, 2.5));
    const btnMesh = makeMesh('warmer_power_btn', btnGeo, matMetal);
    btnMesh.position.set(0.022 * S, L.footH + L.warmerH * 0.52, L.rWarmer + 0.012 * S);
    animGroup.add(btnMesh);
    btnGeo.dispose();

    const ledGeo = new THREE.SphereGeometry(0.0062 * S, 10, 8);
    const ledMesh = markNamedPart(makeMesh('warmer_status_led', ledGeo, matLed, false));
    ledMesh.position.set(-0.022 * S, L.footH + L.warmerH * 0.52, L.rWarmer + 0.013 * S);
    animGroup.add(ledMesh);
    ledGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_warmer_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1C2026';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(4, 4, w - 8, h - 8);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('72°C', w * 0.5, h * 0.52, w - 20);
    }, { width: 128, height: 64, roughness: 0.24, metalness: 0.12 });
    mountSurfaceDecal('warmer_temp_plaque', bezelMesh, matPlaqueDecal, [0.032 * S, 0.016 * S], {
      face: '+z',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const rFoot = 0.016 * S;
    const footGeo = makeLatheProfile([
      [0, 0], [rFoot * 0.92, 0], [rFoot, L.footH + 0.003 * S], [0, L.footH + 0.003 * S]
    ], 10);
    for (let i = 0; i < 4; i++) {
      const ang = (i * 0.5 + 0.25) * Math.PI;
      const foot = makeMesh(`warmer_rubber_foot_${i + 1}`, footGeo, matRubber);
      foot.position.set(
        Math.cos(ang) * (L.rWarmer * 0.74),
        0,
        Math.sin(ang) * (L.rWarmer * 0.74)
      );
      animGroup.add(foot);
    }
    footGeo.dispose();

    const grommetGeo = makeLatheProfile([
      [0, 0], [0.011 * S, 0], [0.009 * S, 0.022 * S], [0.006 * S, 0.030 * S], [0, 0.030 * S]
    ], 10);
    grommetGeo.rotateX(-Math.PI * 0.5);
    const grommet = makeMesh('warmer_cord_grommet', grommetGeo, matRubber);
    grommet.position.set(0, L.footH + L.warmerH * 0.36, -(L.rWarmer - 0.004 * S));
    animGroup.add(grommet);
    grommetGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.carafeBaseY + L.bodyH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('spout_fx', animGroup, [0, L.carafeBaseY + L.bodyH + L.neckH + 0.004 * S, L.rLip + 0.034 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });

  addAutoCollider(animGroup, {
    name: 'col_carafe_main',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'pickup'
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