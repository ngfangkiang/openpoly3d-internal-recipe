// Asset: bakery_flour_bin | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Rolling artisan bakery flour bin with hollow cavity, vaulted hinged lid, flour mound, scoop, and swivel casters.
// Supports 3 bakery finishes, proportion/structure knobs, zeroed lid_pivot hinge, and day/night indicator glow.

export const meta = {
  id: 'bakery_flour_bin',
  name: 'Bakery Flour Bin',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_storage', 'customizable_colorway'],
  sceneTags: ['bakery', 'kitchen', 'flour', 'bin', 'crafting', 'artisan', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow flour bin cavity for flour sacks, scoops, or ingredient pickups',
    top_stack: 'Top center of closed hinged lid for stacking bowls, scales, or bread baskets',
    slot_1: 'Left side utility hook point for hanging utensils or measuring cups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_oak',
      options: ['artisan_oak', 'cream_enamel', 'steel_commercial']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    binWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 1.04,
      step: 0.06
    },
    hasScoopAndExtras: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      label: 'Artisan Oak Flour Bin',
      values: { colorway: 'artisan_oak', accentColor: '', binWidth: 0.78, hasScoopAndExtras: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Bin',
      values: { colorway: 'cream_enamel', accentColor: '', binWidth: 0.62, hasScoopAndExtras: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Commercial Hopper',
      values: { colorway: 'steel_commercial', accentColor: '', binWidth: 1.04, hasScoopAndExtras: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Bake Prep',
      values: { colorway: 'artisan_oak', accentColor: '#FF9E2C', binWidth: 0.84, hasScoopAndExtras: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Sealed Enamel Bin',
      values: { colorway: 'cream_enamel', accentColor: '#2F6FD6', binWidth: 0.96, hasScoopAndExtras: false, openAmount: 0.0, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'artisan_dough_table',
    'wooden_rolling_pin_rack',
    'burlap_grain_sack',
    'bakery_cooling_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSubdividedSheet, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_oak', 'cream_enamel', 'steel_commercial'], 'artisan_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binWidth = clamp(options.binWidth, 0.62, 1.04, 0.78);
  const hasScoopAndExtras = options.hasScoopAndExtras !== undefined ? Boolean(options.hasScoopAndExtras) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, binWidth, hasScoopAndExtras, openAmount, nightMode, scale: scaleVal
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
    artisan_oak: {
      body: '#A37142', bodyRough: 0.74, bodyMetal: 0.02,
      trim: '#634124', hardware: '#D4A24C', iron: '#3A414A',
      flour: '#F5EDD8', cloth: '#E6D6BC', badge: '#C93B4B', glow: '#FF9E2C'
    },
    cream_enamel: {
      body: '#E8DFCE', bodyRough: 0.44, bodyMetal: 0.06,
      trim: '#A67546', hardware: '#B8C4D0', iron: '#3A414A',
      flour: '#F7F3EA', cloth: '#D8E3EC', badge: '#2F6FD6', glow: '#FF9E2C'
    },
    steel_commercial: {
      body: '#A8B4C0', bodyRough: 0.30, bodyMetal: 0.54,
      trim: '#464E59', hardware: '#C8D4E0', iron: '#2F3540',
      flour: '#F6F1E6', cloth: '#D6E6DA', badge: '#3B8C5A', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_oak;
  const glowHex = resolveHex(accentColor, pal.glow);
  const badgeHex = resolveHex(accentColor, pal.badge);

  const S = scaleVal;
  const baseW = binWidth * S;
  const baseD = 0.56 * S;
  const baseH = 0.58 * S;
  const rWheel = 0.044 * S;
  const wheelThick = 0.028 * S;
  const casterTotalH = rWheel * 2 + 0.026 * S;
  const plinthH = 0.048 * S;
  const bodyBottomY = casterTotalH + plinthH;
  const bodyCenterY = bodyBottomY + baseH * 0.5;
  const wallThick = 0.046 * S;
  const recessDepth = baseH * 0.76;
  const cavityFloorY = bodyBottomY + baseH - recessDepth;
  const lidH = 0.088 * S;
  const archH = 0.072 * S;
  const lidHingeY = bodyBottomY + baseH;
  const lidHingeZ = -baseD * 0.5;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, baseW, baseD, baseH, rWheel, wheelThick, casterTotalH, plinthH,
    bodyBottomY, bodyCenterY, wallThick, recessDepth, cavityFloorY,
    lidH, archH, lidHingeY, lidHingeZ, smooth
  });

  const matBody = makeMat('mat_bin_body', 'wood_natural', {
    color: pal.body, roughness: pal.bodyRough, metalness: pal.bodyMetal,
    hdrMetalness: colorway === 'steel_commercial' ? 0.86 : 0.04,
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_bin_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.72, metalness: 0.04, weathering: 'subtle'
  });
  const matHardware = makeMat('mat_bin_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_bin_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_bin_rubber', 'secondary_trim', {
    color: '#2B3038', roughness: 0.86, metalness: 0.02,
    microKind: 'rubber', aoAxis: 'radial_y'
  });
  const matFlour = makeMat('mat_bin_flour', 'stone_mineral', {
    color: pal.flour, roughness: 0.92, metalness: 0.0, weathering: 'none'
  });
  const matCloth = makeMat('mat_bin_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_bin_glass', 'glass_clear', {
    color: '#DCEFF7', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.44, depthWrite: false
  });
  const matIndicator = makeMat('mat_bin_indicator', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bin_body) {
      matByName.mat_bin_body.color.set(p.body);
      setBasePbr(matByName.mat_bin_body, {
        roughness: p.bodyRough,
        metalness: p.bodyMetal,
        hdrMetalness: applied.colorway === 'steel_commercial' ? 0.86 : 0.04
      });
    }
    if (matByName.mat_bin_trim) matByName.mat_bin_trim.color.set(p.trim);
    if (matByName.mat_bin_hardware) matByName.mat_bin_hardware.color.set(p.hardware);
    if (matByName.mat_bin_iron) matByName.mat_bin_iron.color.set(p.iron);
    if (matByName.mat_bin_flour) matByName.mat_bin_flour.color.set(p.flour);
    if (matByName.mat_bin_cloth) matByName.mat_bin_cloth.color.set(p.cloth);
    if (matByName.mat_bin_indicator) {
      matByName.mat_bin_indicator.color.set(gHex);
      setDayEmissive(matByName.mat_bin_indicator, gHex, 0.16);
      setNightEmissive(matByName.mat_bin_indicator, gHex, 1.35);
    }
  });

  // 1. Plinth frame and 4 rolling swivel casters (resting cleanly on y = 0)
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.baseW + 0.036 * S, L.plinthH, L.baseD + 0.036 * S, 0.012 * S, 2, L.smooth
  ));
  const plinthMesh = markNamedPart(makeMesh('bin_base_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.casterTotalH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.016 * S, 0.088 * S, 0.004 * S, 1, 2.8));
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wheelThick + 0.024 * S, L.rWheel * 1.35, 0.044 * S, 0.006 * S, 1, 2.6));
  const wheelGeo = makeLatheProfile([
    [0, -L.wheelThick * 0.5],
    [L.rWheel * 0.82, -L.wheelThick * 0.5],
    [L.rWheel, -L.wheelThick * 0.32],
    [L.rWheel, L.wheelThick * 0.32],
    [L.rWheel * 0.82, L.wheelThick * 0.5],
    [0, L.wheelThick * 0.5]
  ], 16);
  const hubGeo = new THREE.CylinderGeometry(L.rWheel * 0.42, L.rWheel * 0.42, L.wheelThick + 0.012 * S, 10);

  const casterOffX = L.baseW * 0.5 - 0.082 * S;
  const casterOffZ = L.baseD * 0.5 - 0.082 * S;
  for (const [cxTag, sx] of [['l', 1], ['r', -1]]) {
    for (const [czTag, sz] of [['f', 1], ['b', -1]]) {
      const cx = sx * casterOffX;
      const cz = sz * casterOffZ;
      const plate = makeMesh(`caster_plate_${cxTag}_${czTag}`, plateGeo, matIron);
      plate.position.set(cx, L.casterTotalH - 0.004 * S, cz);
      animGroup.add(plate);

      const yoke = makeMesh(`caster_yoke_${cxTag}_${czTag}`, yokeGeo, matIron);
      yoke.position.set(cx, L.rWheel + 0.024 * S, cz - 0.008 * S);
      animGroup.add(yoke);

      const wheel = makeMesh(`caster_wheel_${cxTag}_${czTag}`, wheelGeo, matRubber);
      wheel.rotation.z = Math.PI * 0.5;
      wheel.position.set(cx, L.rWheel, cz - 0.012 * S);
      animGroup.add(wheel);

      const hub = makeMesh(`caster_hub_${cxTag}_${czTag}`, hubGeo, matHardware);
      hub.rotation.z = Math.PI * 0.5;
      hub.position.set(cx, L.rWheel, cz - 0.012 * S);
      animGroup.add(hub);
    }
  }
  plateGeo.dispose(); yokeGeo.dispose(); wheelGeo.dispose(); hubGeo.dispose();

  // 2. Main hollow bin cavity (native upward-opening recessed panel, zero AO inversion)
  const bodyGeo = makeRecessedPanel(
    L.baseW, L.baseH, L.baseD, L.wallThick, L.recessDepth, 0.016 * S, { upAxis: '+y' }
  );
  const bodyMesh = markNamedPart(makeMesh('flour_bin_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Secondary trim rails, corner guards, and chunky rivets
  const rimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.baseW + 0.024 * S, 0.036 * S, L.baseD + 0.024 * S, 0.009 * S, 1, L.smooth
  ));
  const lowerBand = makeMesh('bin_lower_trim_band', rimBandGeo, matTrim);
  lowerBand.position.set(0, L.bodyBottomY + 0.055 * S, 0);
  animGroup.add(lowerBand);
  rimBandGeo.dispose();

  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.048 * S, L.baseH - 0.012 * S, 0.048 * S, 0.010 * S, 1, 2.8
  ));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const [cxTag, sx] of [['l', 1], ['r', -1]]) {
    for (const [czTag, sz] of [['f', 1], ['b', -1]]) {
      const guard = makeMesh(`bin_corner_${cxTag}_${czTag}`, cornerGuardGeo, matHardware);
      guard.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.bodyCenterY, sz * (L.baseD * 0.5 - 0.012 * S));
      animGroup.add(guard);

      for (const [rIdx, ry] of [[1, L.bodyBottomY + L.baseH * 0.22], [2, L.bodyBottomY + L.baseH * 0.78]]) {
        const rivet = makeMesh(`bin_rivet_${cxTag}_${czTag}_${rIdx}`, rivetGeo, matIron);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.012 * S), ry, sz * (L.baseD * 0.5 + 0.012 * S));
        animGroup.add(rivet);
      }
    }
  }
  cornerGuardGeo.dispose(); rivetGeo.dispose();

  // Front clasp plate, glowing indicator jewel, and crisp 512x256 bakery label decal
  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.068 * S, 0.048 * S], [0.068 * S, 0.048 * S], [0.054 * S, -0.052 * S], [0, -0.074 * S], [-0.054 * S, -0.052 * S]],
    0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const claspMesh = markNamedPart(makeMesh('bin_front_clasp', claspGeo, matHardware));
  claspMesh.position.set(0, L.lidHingeY - 0.055 * S, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(claspMesh);
  claspGeo.dispose();

  const indicatorGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
  const indicatorMesh = markNamedPart(makeMesh('bin_freshness_lamp', indicatorGeo, matIndicator, false));
  indicatorMesh.position.set(0, L.lidHingeY - 0.052 * S, L.baseD * 0.5 + 0.022 * S);
  animGroup.add(indicatorMesh);
  indicatorGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_bin_front_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FAF2E1';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = badgeHex;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#634124';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);

    // Wheat emblem on left
    ctx2d.fillStyle = '#D4A24C';
    for (let i = 0; i < 4; i++) {
      ctx2d.beginPath();
      ctx2d.ellipse(66, 76 + i * 24, 14, 7, -0.45, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.ellipse(86, 76 + i * 24, 14, 7, 0.45, 0, Math.PI * 2);
      ctx2d.fill();
    }

    ctx2d.fillStyle = badgeHex;
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ARTISAN FLOUR', w * 0.57, 108, w - 160);

    ctx2d.fillStyle = '#3E2B14';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('TYPE 55 · STONE MILLED', w * 0.57, 156, w - 160);

    ctx2d.fillStyle = '#7A5432';
    ctx2d.font = '22px sans-serif';
    ctx2d.fillText('NET WT 50 KG · BAKERY GRADE', w * 0.57, 198, w - 160);
  }, { width: 512, height: 256, roughness: 0.42, metalness: 0.06 });

  mountSurfaceDecal('bin_front_label_decal', bodyMesh, matFrontDecal, [Math.min(L.baseW * 0.62, 0.44 * S), 0.21 * S], {
    face: '+z',
    offsetUV: [0, -0.055 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Back-3/4 details: Rear push handle bar, rear hinge knuckles, and rear spec plate
  const pushHalfW = L.baseW * 0.34;
  const pushY = L.lidHingeY - 0.13 * S;
  const pushZ = -L.baseD * 0.5 - 0.072 * S;
  const pushBarGeo = makeTaperedTube([
    [-pushHalfW, pushY, -L.baseD * 0.5 + 0.015 * S],
    [-pushHalfW, pushY, pushZ],
    [0, pushY, pushZ - 0.008 * S],
    [pushHalfW, pushY, pushZ],
    [pushHalfW, pushY, -L.baseD * 0.5 + 0.015 * S]
  ], 0.015 * S, 18, 10);
  const pushBarMesh = markNamedPart(makeMesh('bin_rear_push_handle', pushBarGeo, matHardware));
  animGroup.add(pushBarMesh);
  pushBarGeo.dispose();

  const flangeGeo = new THREE.CylinderGeometry(0.026 * S, 0.028 * S, 0.018 * S, 10);
  for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
    const flange = makeMesh(`bin_push_flange_${sTag}`, flangeGeo, matIron);
    flange.rotation.x = Math.PI * 0.5;
    flange.position.set(sx * pushHalfW, pushY, -L.baseD * 0.5 - 0.006 * S);
    animGroup.add(flange);
  }
  flangeGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.085 * S, 10);
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.11 * S, 0.018 * S, 0.004 * S, 1, 2.6));
  for (const [hIdx, hx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const knuckle = makeMesh(`bin_hinge_knuckle_${hIdx}`, hingeKnuckleGeo, matIron);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.008 * S);
    animGroup.add(knuckle);

    const strap = makeMesh(`bin_rear_hinge_strap_${hIdx}`, hingeStrapGeo, matIron);
    strap.position.set(hx, L.lidHingeY - 0.058 * S, L.lidHingeZ - 0.008 * S);
    animGroup.add(strap);
  }
  hingeKnuckleGeo.dispose(); hingeStrapGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.11 * S, 0.014 * S, 0.005 * S, 1, 2.8));
  const rearPlate = makeMesh('bin_rear_spec_plate', rearPlateGeo, matHardware);
  rearPlate.position.set(0, L.bodyCenterY - 0.04 * S, -L.baseD * 0.5 - 0.006 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  // Left side utility grab handle
  const sideHandleGeo = makeTaperedTube([
    [L.baseW * 0.5 - 0.012 * S, L.bodyCenterY + 0.08 * S, -0.09 * S],
    [L.baseW * 0.5 + 0.048 * S, L.bodyCenterY + 0.08 * S, -0.09 * S],
    [L.baseW * 0.5 + 0.048 * S, L.bodyCenterY + 0.08 * S, 0.09 * S],
    [L.baseW * 0.5 - 0.012 * S, L.bodyCenterY + 0.08 * S, 0.09 * S]
  ], 0.013 * S, 14, 10);
  const sideHandle = markNamedPart(makeMesh('bin_side_handle_l', sideHandleGeo, matHardware));
  animGroup.add(sideHandle);
  sideHandleGeo.dispose();

  // 3. Conditional structure: Flour mound, sculpted bakery scoop, and right-side linen cloth rail
  if (hasScoopAndExtras) {
    const innerW = L.baseW - L.wallThick * 2 - 0.018 * S;
    const innerD = L.baseD - L.wallThick * 2 - 0.018 * S;
    const flourGeo = makeSmoothBlob(Math.min(innerW, innerD) * 0.44, {
      wSeg: 14, hSeg: 10, amp: 0.075, freq: 2.8,
      scaleX: (innerW / Math.min(innerW, innerD)) * 1.05,
      scaleY: 0.52,
      scaleZ: 0.96,
      seed: 19
    });
    const flourMesh = markNamedPart(makeMesh('bin_flour_mound', flourGeo, matFlour));
    flourMesh.position.set(0, L.cavityFloorY + L.recessDepth * 0.56, 0);
    animGroup.add(flourMesh);
    flourGeo.dispose();

    // Sculpted metal scoop with turned wood handle nestled into flour mound
    const scoopGroup = markNamedPart(new THREE.Group());
    scoopGroup.name = 'bakery_flour_scoop';
    const scoopY = L.cavityFloorY + L.recessDepth * 0.78;
    scoopGroup.position.set(0.04 * S, scoopY, 0.02 * S);
    scoopGroup.rotation.set(-0.24 + (rand() - 0.5) * 0.06, 0.48, 0.14);
    animGroup.add(scoopGroup);

    const handleGeo = makeLatheProfile([
      [0, -0.11 * S],
      [0.016 * S, -0.105 * S],
      [0.020 * S, -0.065 * S],
      [0.015 * S, -0.015 * S],
      [0.013 * S, 0.0],
      [0, 0.0]
    ], 12);
    const scoopHandle = makeMesh('scoop_wood_handle', handleGeo, matTrim);
    scoopHandle.rotation.x = Math.PI * 0.5;
    scoopHandle.position.set(0, 0, -0.02 * S);
    scoopGroup.add(scoopHandle);
    handleGeo.dispose();

    const ferruleGeo = new THREE.CylinderGeometry(0.017 * S, 0.016 * S, 0.026 * S, 10);
    const ferrule = makeMesh('scoop_brass_ferrule', ferruleGeo, matHardware);
    ferrule.rotation.x = Math.PI * 0.5;
    ferrule.position.set(0, 0, 0.01 * S);
    scoopGroup.add(ferrule);
    ferruleGeo.dispose();

    const bowlGeo = makeVaultedChestBox(
      0.088 * S, 0.096 * S, 0.052 * S, 0.145 * S, 0.155 * S, 0.022 * S,
      { hollow: true, wallThickness: 0.008 * S }
    );
    const scoopBowl = makeMesh('scoop_metal_bowl', bowlGeo, matHardware);
    scoopBowl.rotation.x = Math.PI;
    scoopBowl.position.set(0, 0.004 * S, 0.095 * S);
    scoopGroup.add(scoopBowl);
    bowlGeo.dispose();

    // Right-side towel bar + draped baker's linen cloth
    const railX = -L.baseW * 0.5 - 0.052 * S;
    const railY = L.bodyCenterY + 0.11 * S;
    const railHalfZ = 0.14 * S;
    makeStrutBetween('bin_towel_rail_r', [railX, railY, -railHalfZ], [railX, railY, railHalfZ], 0.011 * S, matHardware, { embed: 0.004 * S, parent: animGroup });
    makeStrutBetween('bin_towel_post_rf', [-L.baseW * 0.5 + 0.012 * S, railY, railHalfZ - 0.014 * S], [railX, railY, railHalfZ - 0.014 * S], 0.010 * S, matIron, { embed: 0.006 * S, parent: animGroup });
    makeStrutBetween('bin_towel_post_rb', [-L.baseW * 0.5 + 0.012 * S, railY, -railHalfZ + 0.014 * S], [railX, railY, -railHalfZ + 0.014 * S], 0.010 * S, matIron, { embed: 0.006 * S, parent: animGroup });

    const clothGeo = makeSubdividedSheet(0.18 * S, 0.24 * S, 0.009 * S, {
      segX: 8, segY: 8, topWidthRatio: 0.94, bottomWidthRatio: 1.06,
      curveZ: 0.016 * S, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
    });
    const clothMesh = markNamedPart(makeMesh('bin_baker_towel', clothGeo, matCloth));
    clothMesh.rotation.y = -Math.PI * 0.5;
    clothMesh.position.set(railX - 0.008 * S, railY + 0.006 * S, 0);
    animGroup.add(clothMesh);
    clothGeo.dispose();
  }

  // 4. Hinged vaulted bakery lid (Zeroed Rest Pose on lid_pivot; preview open angle in lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidGeo = makeVaultedChestBox(
    L.baseW + 0.016 * S, L.baseW * 0.94, L.lidH,
    L.baseD + 0.016 * S, L.baseD * 0.94, L.archH,
    { hollow: true, wallThickness: 0.032 * S }
  );
  const lidMesh = markNamedPart(makeMesh('flour_bin_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.054 * S, 0.056 * S, L.lidH + 0.014 * S,
    L.baseD + 0.030 * S, L.baseD * 0.96 + 0.022 * S, L.archH + 0.012 * S,
    { hollow: true, wallThickness: 0.022 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const band = makeMesh(`bin_lid_strap_${bIdx}`, lidBandGeo, matHardware);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  // Top-down inspection window frame + clear glass pane
  const winW = Math.min(L.baseW * 0.34, 0.28 * S);
  const winD = L.baseD * 0.38;
  const winFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    winW, 0.024 * S, winD, 0.026 * S, 0.014 * S, 0.005 * S, { upAxis: '+y' }
  ));
  const winFrame = markNamedPart(makeMesh('bin_lid_window_frame', winFrameGeo, matTrim));
  winFrame.position.set(0, L.lidH + L.archH - 0.004 * S, L.baseD * 0.5);
  lidOffset.add(winFrame);
  winFrameGeo.dispose();

  const glassGeo = makeRoundedBox(winW - 0.044 * S, 0.008 * S, winD - 0.044 * S, 0.002 * S, 1, 2.4);
  const glassMesh = makeMesh('bin_lid_window_glass', glassGeo, matGlass, false);
  glassMesh.position.set(0, L.lidH + L.archH - 0.002 * S, L.baseD * 0.5);
  lidOffset.add(glassMesh);
  glassGeo.dispose();

  // Front lid lift handle and latch hasp
  const lidHandleGeo = makeTaperedTube([
    [-0.10 * S, L.lidH * 0.55, L.baseD - 0.008 * S],
    [-0.10 * S, L.lidH * 0.55, L.baseD + 0.048 * S],
    [0.10 * S, L.lidH * 0.55, L.baseD + 0.048 * S],
    [0.10 * S, L.lidH * 0.55, L.baseD - 0.008 * S]
  ], 0.012 * S, 14, 10);
  const lidHandle = markNamedPart(makeMesh('bin_lid_lift_handle', lidHandleGeo, matHardware));
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.072 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  const haspMesh = makeMesh('bin_lid_hasp', haspGeo, matHardware);
  haspMesh.position.set(0, -0.008 * S, L.baseD + 0.016 * S);
  lidOffset.add(haspMesh);
  haspGeo.dispose();

  // 5. Strongly-bound sockets and analytical collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + L.recessDepth * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.010 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.baseW * 0.5 + 0.048 * S, L.bodyCenterY + 0.08 * S, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_bakery_flour_bin',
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