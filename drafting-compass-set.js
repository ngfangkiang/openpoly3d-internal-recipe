// Asset: drafting_compass_set | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Hinged velvet-lined precision drafting instrument case with articulated bow compass, dividers, protractor, ruling pen & spare lead vial.
// Rig: hinge_mechanism (lid_pivot + autonomous compass_leg_l/r_pivot, zeroed rest pose)

export const meta = {
  id: 'drafting_compass_set',
  name: 'Drafting Compass Set',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['drafting', 'compass', 'architecture', 'geometry', 'tools', 'brass', 'case', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside velvet tray cavity for swapping extra drafting tools or pickups',
    top_stack: 'Top center of closed lid for stacking blueprints, notebooks, or small props',
    slot_1: 'Side rest slot beside case for active drafting compass or scale'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'architect_mahogany',
      options: ['architect_mahogany', 'bauhaus_steel', 'royal_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 0.98,
      step: 0.04
    },
    hasProtractorAndTools: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.72,
      min: 0.0,
      max: 1.0,
      step: 0.08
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
      label: 'Architect Mahogany Set',
      values: { colorway: 'architect_mahogany', accentColor: '', caseWidth: 0.78, hasProtractorAndTools: true, openAmount: 0.72, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Field Travel Case',
      values: { colorway: 'bauhaus_steel', accentColor: '', caseWidth: 0.62, hasProtractorAndTools: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Master Royal Brass Kit',
      values: { colorway: 'royal_brass', accentColor: '', caseWidth: 0.98, hasProtractorAndTools: true, openAmount: 0.88, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Illuminated Studio Kit',
      values: { colorway: 'bauhaus_steel', accentColor: '#00E5FF', caseWidth: 0.82, hasProtractorAndTools: true, openAmount: 0.68, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Essential Compass Box',
      values: { colorway: 'royal_brass', accentColor: '#FF9E2C', caseWidth: 0.74, hasProtractorAndTools: false, openAmount: 0.52, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'architect_drafting_table',
    'brass_vernier_caliper',
    'rolled_blueprint_tube',
    'vintage_desk_banker_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['architect_mahogany', 'bauhaus_steel', 'royal_brass'], 'architect_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseWidth = clamp(options.caseWidth, 0.62, 0.98, 0.78);
  const hasProtractorAndTools = options.hasProtractorAndTools !== undefined ? Boolean(options.hasProtractorAndTools) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.72);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, caseWidth, hasProtractorAndTools, openAmount, nightMode, scale: scaleVal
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
    architect_mahogany: {
      wood: '#723F24', velvet: '#1F4F3E', brass: '#D4A24C', steel: '#C4CED8',
      dark: '#383E47', gem: '#FF9E2C', plaqueBg: '#F4E9D5', plaqueInk: '#4A2C16'
    },
    bauhaus_steel: {
      wood: '#46505C', velvet: '#243652', brass: '#B8C4D0', steel: '#D2DBE4',
      dark: '#2B313A', gem: '#00E5FF', plaqueBg: '#E6EEF5', plaqueInk: '#1F2A38'
    },
    royal_brass: {
      wood: '#5E3422', velvet: '#6B1F2E', brass: '#E2B24A', steel: '#CFD5DC',
      dark: '#3B2F28', gem: '#FF3B6B', plaqueBg: '#FFF3D8', plaqueInk: '#5A3214'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.architect_mahogany;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const caseW = caseWidth * S;
  const caseD = 0.48 * S;
  const footH = 0.022 * S;
  const baseH = 0.112 * S;
  const wallT = 0.032 * S;
  const cavityDepth = baseH * 0.72;
  const baseCenterY = footH + baseH * 0.5;
  const baseTopY = footH + baseH;
  const cavityFloorY = baseTopY - cavityDepth;
  const velvetTopY = cavityFloorY + 0.016 * S;
  const lidH = 0.056 * S;
  const lidHingeY = baseTopY;
  const lidHingeZ = -caseD * 0.5;
  const innerW = caseW - wallT * 2 - 0.012 * S;
  const innerD = caseD - wallT * 2 - 0.012 * S;
  const toolScale = Math.min(innerW / 0.70, innerD / 0.40);
  const L = strictLayout({
    S, caseW, caseD, footH, baseH, wallT, cavityDepth, baseCenterY, baseTopY,
    cavityFloorY, velvetTopY, lidH, lidHingeY, lidHingeZ, innerW, innerD, toolScale
  });

  const matCase = makeMat('mat_case_body', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.04,
    weathering: roleProfile.weatheringPreset
  });
  const matVelvet = makeMat('mat_velvet_tray', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.01,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_steel_tool', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matKnurled = makeMat('mat_knurled_grip', 'secondary_trim', {
    color: pal.dark, roughness: 0.44, metalness: 0.44,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_vial_glass', 'glass_clear', {
    color: '#A8DCF4', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false
  });
  const matPlaque = makeMat('mat_plaque_backing', 'primary_surface', {
    color: pal.plaqueBg, roughness: 0.58, metalness: 0.02
  });
  const matGem = makeMat('mat_optical_gem', 'emissive_core', {
    color: gemHex, roughness: 0.14, metalness: 0.12,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.architect_mahogany;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_case_body) matByName.mat_case_body.color.set(p.wood);
    if (matByName.mat_velvet_tray) matByName.mat_velvet_tray.color.set(p.velvet);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_steel_tool) matByName.mat_steel_tool.color.set(p.steel);
    if (matByName.mat_knurled_grip) matByName.mat_knurled_grip.color.set(p.dark);
    if (matByName.mat_plaque_backing) matByName.mat_plaque_backing.color.set(p.plaqueBg);
    if (matByName.mat_optical_gem) {
      matByName.mat_optical_gem.color.set(gHex);
      setDayEmissive(matByName.mat_optical_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_optical_gem, gHex, 1.35);
    }
  });

  // ---- Primary Case Base (True Hollow Cavity) ----
  const baseGeo = makeRecessedPanel(L.caseW, L.baseH, L.caseD, L.wallT, L.cavityDepth, 0.010 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('case_base', baseGeo, matCase));
  baseMesh.position.set(0, L.baseCenterY, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.footH + 0.008 * S, 0.068 * S, 0.008 * S, 1, 2.4));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.baseH + 0.004 * S, 0.044 * S, 0.008 * S, 1, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`case_foot_${tag}`, footGeo, matKnurled);
      foot.position.set(sx * (L.caseW * 0.5 - 0.052 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.caseD * 0.5 - 0.052 * S));
      animGroup.add(foot);

      const corner = makeMesh(`case_corner_${tag}`, cornerGeo, matBrass);
      corner.position.set(sx * (L.caseW * 0.5 - 0.014 * S), L.baseCenterY, sz * (L.caseD * 0.5 - 0.014 * S));
      animGroup.add(corner);

      const rivetF = makeMesh(`case_rivet_z_${tag}`, rivetGeo, matBrass);
      rivetF.position.set(sx * (L.caseW * 0.5 - 0.014 * S), L.baseCenterY + L.baseH * 0.22, sz * (L.caseD * 0.5 + 0.009 * S));
      animGroup.add(rivetF);

      const rivetX = makeMesh(`case_rivet_x_${tag}`, rivetGeo, matBrass);
      rivetX.position.set(sx * (L.caseW * 0.5 + 0.009 * S), L.baseCenterY - L.baseH * 0.22, sz * (L.caseD * 0.5 - 0.014 * S));
      animGroup.add(rivetX);
    }
  }
  footGeo.dispose(); cornerGeo.dispose(); rivetGeo.dispose();

  // Rear Brass Barrel Hinges (Back-3/4 mechanical detail)
  const hingeBarrelGeo = makeLatheProfile([
    [0, -0.036 * S], [0.011 * S, -0.036 * S], [0.013 * S, -0.022 * S],
    [0.011 * S, -0.016 * S], [0.013 * S, 0], [0.011 * S, 0.016 * S],
    [0.013 * S, 0.022 * S], [0.011 * S, 0.036 * S], [0, 0.036 * S]
  ], 10);
  for (const [hi, hx] of [[1, -L.caseW * 0.28], [2, L.caseW * 0.28]]) {
    const hinge = makeMesh(`case_rear_hinge_${hi}`, hingeBarrelGeo, matBrass);
    hinge.rotation.z = Math.PI * 0.5;
    hinge.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.007 * S);
    animGroup.add(hinge);
  }
  hingeBarrelGeo.dispose();

  // Front Snap Clasp & Optical Focal Affordance
  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.048 * S, 0.028 * S], [0.048 * S, 0.028 * S], [0.040 * S, -0.032 * S], [0, -0.046 * S], [-0.040 * S, -0.032 * S]],
    0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const claspMesh = markNamedPart(makeMesh('case_front_clasp', claspGeo, matBrass));
  claspMesh.position.set(0, L.baseTopY - 0.028 * S, L.caseD * 0.5 + 0.006 * S);
  animGroup.add(claspMesh);
  claspGeo.dispose();

  const claspGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
  const claspGem = makeMesh('case_clasp_gem', claspGemGeo, matGem, false);
  claspGem.position.set(0, L.baseTopY - 0.026 * S, L.caseD * 0.5 + 0.018 * S);
  animGroup.add(claspGem);
  claspGemGeo.dispose();

  // Velvet Tray Floor & Molded Bay Dividers
  const trayFloorGeo = makeRoundedBox(L.innerW, 0.018 * S, L.innerD, 0.005 * S, 1, 2.3);
  const trayFloor = markNamedPart(makeMesh('velvet_tray_floor', trayFloorGeo, matVelvet));
  trayFloor.position.set(0, L.cavityFloorY + 0.007 * S, 0);
  animGroup.add(trayFloor);
  trayFloorGeo.dispose();

  const dividerRibGeo = makeRoundedBox(0.018 * S, 0.026 * S, L.innerD * 0.88, 0.005 * S, 1, 2.3);
  if (hasProtractorAndTools) {
    const mainDiv = makeMesh('velvet_bay_divider', dividerRibGeo, matVelvet);
    mainDiv.position.set(L.innerW * 0.095, L.velvetTopY + 0.009 * S, 0);
    animGroup.add(mainDiv);
  }
  dividerRibGeo.dispose();

  const cradleGeo = makeRoundedBox(0.022 * S, 0.018 * S, 0.068 * S, 0.005 * S, 1, 2.3);
  const compassCenterX = hasProtractorAndTools ? -L.innerW * 0.18 : 0;
  const compassCenterZ = hasProtractorAndTools ? L.innerD * 0.14 : L.innerD * 0.12;
  for (const [ci, cxOff] of [[1, -0.11 * L.toolScale], [2, 0.10 * L.toolScale]]) {
    const cradle = makeMesh(`compass_velvet_cradle_${ci}`, cradleGeo, matVelvet);
    cradle.position.set(compassCenterX + cxOff, L.velvetTopY + 0.006 * S, compassCenterZ);
    animGroup.add(cradle);
  }
  cradleGeo.dispose();

  // ---- Hero Precision Bow Drafting Compass ----
  const compY = L.velvetTopY + 0.021 * S;
  const ts = L.toolScale;
  const headX = compassCenterX - 0.16 * ts;

  const knobGeo = makeLatheProfile([
    [0, 0], [0.009 * ts, 0], [0.011 * ts, 0.012 * ts],
    [0.009 * ts, 0.036 * ts], [0.011 * ts, 0.056 * ts],
    [0.008 * ts, 0.066 * ts], [0, 0.068 * ts]
  ], 12);
  const compKnob = markNamedPart(makeMesh('compass_knurled_handle', knobGeo, matKnurled));
  compKnob.rotation.z = Math.PI * 0.5;
  compKnob.position.set(headX - 0.016 * ts, compY, compassCenterZ);
  animGroup.add(compKnob);
  knobGeo.dispose();

  const yokeGeo = makeLatheProfile([
    [0, -0.014 * ts], [0.022 * ts, -0.014 * ts], [0.025 * ts, -0.008 * ts],
    [0.025 * ts, 0.008 * ts], [0.022 * ts, 0.014 * ts], [0, 0.014 * ts]
  ], 14);
  const compYoke = markNamedPart(makeMesh('compass_gear_head', yokeGeo, matBrass));
  compYoke.position.set(headX, compY, compassCenterZ);
  animGroup.add(compYoke);
  yokeGeo.dispose();

  const reticleGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.009 * ts, 0)));
  const reticleGem = makeMesh('compass_head_pip', reticleGemGeo, matGem, false);
  reticleGem.position.set(headX, compY + 0.015 * ts, compassCenterZ);
  animGroup.add(reticleGem);
  reticleGemGeo.dispose();

  // Articulated Compass Legs (Zeroed Rest Pose + Offset Sink)
  const upperLegLen = 0.165 * ts;
  const lowerLegLen = 0.125 * ts;
  const spreadRad = 0.21;

  const legUpperGeo = bakeConvexEdgeHighlight(makeRoundedBox(upperLegLen, 0.016 * ts, 0.019 * ts, 0.004 * ts, 1, 2.4));
  const kneeGeo = makeLatheProfile([
    [0, -0.012 * ts], [0.013 * ts, -0.012 * ts], [0.014 * ts, 0], [0.013 * ts, 0.012 * ts], [0, 0.012 * ts]
  ], 10);
  const screwGeo = makeLatheProfile([
    [0, 0], [0.006 * ts, 0], [0.006 * ts, 0.010 * ts], [0.011 * ts, 0.012 * ts],
    [0.011 * ts, 0.020 * ts], [0, 0.021 * ts]
  ], 10);
  const needleTipGeo = makeLatheProfile([
    [0, 0], [0.008 * ts, 0], [0.007 * ts, lowerLegLen * 0.62],
    [0.004 * ts, lowerLegLen * 0.70], [0.0012 * ts, lowerLegLen], [0, lowerLegLen]
  ], 10);
  const chuckGeo = makeLatheProfile([
    [0, 0], [0.010 * ts, 0], [0.011 * ts, lowerLegLen * 0.52],
    [0.008 * ts, lowerLegLen * 0.72], [0.005 * ts, lowerLegLen * 0.76], [0, lowerLegLen * 0.76]
  ], 10);
  const leadGeo = makeLatheProfile([
    [0, 0], [0.0038 * ts, 0], [0.0035 * ts, lowerLegLen * 0.28], [0, lowerLegLen * 0.42]
  ], 8);

  for (const [side, sgn] of [['l', 1], ['r', -1]]) {
    const legPivot = markNamedPart(mountPivotAtLocal(`compass_leg_${side}_pivot`, animGroup, [headX + 0.008 * ts, compY, compassCenterZ + sgn * 0.011 * ts], {
      role: 'hinge_arm',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-24, 24] }
    }));
    const legOffset = makeOffsetGroup(legPivot, `compass_leg_${side}_offset`, { rot: [0, -sgn * spreadRad, 0] });

    const upperLeg = makeMesh(`compass_upper_leg_${side}`, legUpperGeo, matSteel);
    upperLeg.position.set(upperLegLen * 0.5, 0, 0);
    legOffset.add(upperLeg);

    const knee = makeMesh(`compass_knee_${side}`, kneeGeo, matBrass);
    knee.position.set(upperLegLen, 0, 0);
    legOffset.add(knee);

    const clampScrew = makeMesh(`compass_knee_screw_${side}`, screwGeo, matBrass);
    clampScrew.rotation.x = sgn * Math.PI * 0.5;
    clampScrew.position.set(upperLegLen, 0, sgn * 0.008 * ts);
    legOffset.add(clampScrew);

    if (side === 'l') {
      const needle = makeMesh('compass_needle_leg', needleTipGeo, matSteel);
      needle.rotation.z = -Math.PI * 0.5;
      needle.position.set(upperLegLen, 0, 0);
      legOffset.add(needle);
    } else {
      const chuck = makeMesh('compass_lead_chuck', chuckGeo, matBrass);
      chuck.rotation.z = -Math.PI * 0.5;
      chuck.position.set(upperLegLen, 0, 0);
      legOffset.add(chuck);

      const lead = makeMesh('compass_graphite_tip', leadGeo, matKnurled);
      lead.rotation.z = -Math.PI * 0.5;
      lead.position.set(upperLegLen + lowerLegLen * 0.66, 0, 0);
      legOffset.add(lead);
    }
  }
  legUpperGeo.dispose(); kneeGeo.dispose(); screwGeo.dispose();
  needleTipGeo.dispose(); chuckGeo.dispose(); leadGeo.dispose();

  // Center Threaded Adjustment Spindle & Knurled Thumb Wheel
  const spindleX = headX + 0.125 * ts;
  const spindleHalfZ = 0.044 * ts;
  makeStrutBetween(
    'compass_adjust_spindle',
    [spindleX, compY, compassCenterZ - spindleHalfZ],
    [spindleX, compY, compassCenterZ + spindleHalfZ],
    0.0048 * ts, matSteel, { embed: 0.008 * ts, radialSeg: 8, parent: animGroup }
  );
  const wheelGeo = makeLatheProfile([
    [0, -0.008 * ts], [0.020 * ts, -0.008 * ts], [0.022 * ts, -0.004 * ts],
    [0.022 * ts, 0.004 * ts], [0.020 * ts, 0.008 * ts], [0, 0.008 * ts]
  ], 14);
  const thumbWheel = markNamedPart(makeMesh('compass_center_wheel', wheelGeo, matBrass));
  thumbWheel.rotation.x = Math.PI * 0.5;
  thumbWheel.position.set(spindleX, compY, compassCenterZ);
  animGroup.add(thumbWheel);
  wheelGeo.dispose();

  // ---- Secondary Tool: Spring-Bow Dividers ----
  const divX = hasProtractorAndTools ? -L.innerW * 0.18 : 0;
  const divZ = hasProtractorAndTools ? -L.innerD * 0.22 : -L.innerD * 0.20;
  const divHeadX = divX - 0.12 * ts;
  const divY = L.velvetTopY + 0.014 * S;

  const bowRingGeo = new THREE.TorusGeometry(0.018 * ts, 0.0048 * ts, 8, 16);
  const bowRing = markNamedPart(makeMesh('dividers_spring_bow', bowRingGeo, matSteel));
  bowRing.rotation.x = Math.PI * 0.5;
  bowRing.position.set(divHeadX, divY, divZ);
  animGroup.add(bowRing);
  bowRingGeo.dispose();

  const divStemGeo = makeLatheProfile([
    [0, 0], [0.006 * ts, 0], [0.0075 * ts, 0.036 * ts], [0.005 * ts, 0.044 * ts], [0, 0.046 * ts]
  ], 10);
  const divStem = makeMesh('dividers_handle_stem', divStemGeo, matBrass);
  divStem.rotation.z = Math.PI * 0.5;
  divStem.position.set(divHeadX - 0.015 * ts, divY, divZ);
  animGroup.add(divStem);
  divStemGeo.dispose();

  for (const [side, sgn] of [['l', 1], ['r', -1]]) {
    makeStrutBetween(
      `dividers_leg_${side}`,
      [divHeadX + 0.012 * ts, divY, divZ + sgn * 0.012 * ts],
      [divHeadX + 0.23 * ts, divY, divZ + sgn * 0.032 * ts],
      [0.0062 * ts, 0.0022 * ts], matSteel, { embed: 0.006 * ts, radialSeg: 8, parent: animGroup }
    );
  }
  makeStrutBetween(
    'dividers_adjust_screw',
    [divHeadX + 0.09 * ts, divY, divZ - 0.026 * ts],
    [divHeadX + 0.09 * ts, divY, divZ + 0.026 * ts],
    0.0038 * ts, matBrass, { embed: 0.004 * ts, radialSeg: 8, parent: animGroup }
  );

  // ---- Structure Knob Branch: Protractor, Ruling Pen, Spare Lead Vial & Scale ----
  if (hasProtractorAndTools) {
    const protX = L.innerW * 0.29;
    const protZ = L.innerD * 0.04;
    const rProt = Math.min(L.innerW * 0.16, L.innerD * 0.30);
    const rProtInner = rProt * 0.52;
    const outerPts = [];
    const holePts = [];
    const arcSteps = 14;
    for (let i = 0; i <= arcSteps; i++) {
      const a = (i / arcSteps) * Math.PI;
      outerPts.push([Math.cos(a) * rProt, Math.sin(a) * rProt]);
    }
    for (let i = arcSteps; i >= 0; i--) {
      const a = (i / arcSteps) * Math.PI;
      holePts.push([Math.cos(a) * rProtInner, Math.sin(a) * rProtInner + rProt * 0.12]);
    }
    const protGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      outerPts, 0.010 * S, 0.0025 * S,
      { axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1, holes: [holePts] }
    ));
    const protMesh = markNamedPart(makeMesh('brass_protractor', protGeo, matBrass));
    protMesh.position.set(protX, L.velvetTopY + 0.006 * S, protZ + rProt * 0.36);
    animGroup.add(protMesh);
    protGeo.dispose();

    const matProtDecal = makeCanvasDecal('mat_protractor_scale', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      const cx = w * 0.5;
      const cy = h * 0.88;
      const rad = w * 0.44;
      ctx2d.strokeStyle = '#3A2812';
      ctx2d.lineWidth = 5;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad, Math.PI, 0);
      ctx2d.stroke();
      ctx2d.fillStyle = '#3A2812';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      for (let deg = 0; deg <= 180; deg += 15) {
        const a = Math.PI + (deg / 180) * Math.PI;
        const len = deg % 45 === 0 ? 28 : 16;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad);
        ctx2d.lineTo(cx + Math.cos(a) * (rad - len), cy + Math.sin(a) * (rad - len));
        ctx2d.stroke();
        if (deg % 45 === 0) {
          ctx2d.fillText(`${deg}`, cx + Math.cos(a) * (rad - 48), cy + Math.sin(a) * (rad - 48) + 8, 56);
        }
      }
    }, { width: 512, height: 256, roughness: 0.32, metalness: 0.35 });
    mountSurfaceDecal('protractor_degree_decal', protMesh, matProtDecal, [rProt * 1.88, rProt * 0.94], {
      face: '+y',
      offsetUV: [0, 0],
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    // Precision Ruling Pen (Front-right bay)
    const penX = L.innerW * 0.28;
    const penZ = L.innerD * 0.34;
    const penLen = Math.min(L.innerW * 0.30, 0.24 * ts);
    const penHandleGeo = makeLatheProfile([
      [0, -penLen * 0.5], [0.004 * ts, -penLen * 0.45], [0.0075 * ts, -penLen * 0.08],
      [0.008 * ts, penLen * 0.16], [0.005 * ts, penLen * 0.24], [0, penLen * 0.24]
    ], 10);
    const penHandle = markNamedPart(makeMesh('ruling_pen_handle', penHandleGeo, matKnurled));
    penHandle.rotation.z = -Math.PI * 0.5;
    penHandle.position.set(penX, L.velvetTopY + 0.010 * S, penZ);
    animGroup.add(penHandle);
    penHandleGeo.dispose();

    const penNibGeo = makeLatheProfile([
      [0, 0], [0.006 * ts, 0], [0.005 * ts, penLen * 0.16], [0.0018 * ts, penLen * 0.34], [0, penLen * 0.36]
    ], 8);
    const penNib = makeMesh('ruling_pen_nib', penNibGeo, matSteel);
    penNib.rotation.z = -Math.PI * 0.5;
    penNib.position.set(penX + penLen * 0.20, L.velvetTopY + 0.010 * S, penZ);
    animGroup.add(penNib);
    penNibGeo.dispose();

    // Borosilicate Spare Lead Vial (Rear-right bay)
    const vialX = L.innerW * 0.29;
    const vialZ = -L.innerD * 0.27;
    const vialLen = Math.min(L.innerW * 0.24, 0.18 * ts);
    const rVial = 0.015 * ts;
    const vialGeo = makeLatheProfile([
      [0, -vialLen * 0.5], [rVial * 0.85, -vialLen * 0.5], [rVial, -vialLen * 0.44],
      [rVial, vialLen * 0.34], [rVial * 0.85, vialLen * 0.38], [0, vialLen * 0.38]
    ], 12);
    const vialMesh = markNamedPart(makeMesh('spare_lead_vial', vialGeo, matGlass, false));
    vialMesh.rotation.z = -Math.PI * 0.5;
    vialMesh.position.set(vialX, L.velvetTopY + rVial + 0.002 * S, vialZ);
    animGroup.add(vialMesh);
    vialGeo.dispose();

    const vialCapGeo = makeLatheProfile([
      [0, 0], [rVial * 1.12, 0], [rVial * 1.12, vialLen * 0.22], [rVial * 0.96, vialLen * 0.26], [0, vialLen * 0.26]
    ], 12);
    const vialCap = makeMesh('spare_lead_vial_cap', vialCapGeo, matBrass);
    vialCap.rotation.z = -Math.PI * 0.5;
    vialCap.position.set(vialX + vialLen * 0.28, L.velvetTopY + rVial + 0.002 * S, vialZ);
    animGroup.add(vialCap);
    vialCapGeo.dispose();

    for (const [li, lzOff] of [[1, -0.004 * ts], [2, 0], [3, 0.004 * ts]]) {
      makeStrutBetween(
        `spare_graphite_lead_${li}`,
        [vialX - vialLen * 0.38, L.velvetTopY + rVial + 0.001 * S, vialZ + lzOff],
        [vialX + vialLen * 0.22, L.velvetTopY + rVial + 0.001 * S, vialZ + lzOff],
        0.0022 * ts, matKnurled, { embed: 0.001 * ts, radialSeg: 6, shadow: false, parent: animGroup }
      );
    }

    // Mini Triangular Architect Scale (Rear-left bay)
    const scaleLen = Math.min(L.innerW * 0.44, 0.32 * ts);
    const scaleTriGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.012 * ts, 0], [0.012 * ts, 0], [0, 0.016 * ts]],
      scaleLen, 0.002 * ts, { axis: 'x', cornerRadius: 0.002 * ts, bevelSegments: 1 }
    ));
    const scaleRuler = markNamedPart(makeMesh('architect_scale_ruler', scaleTriGeo, matSteel));
    scaleRuler.position.set(-L.innerW * 0.18, L.velvetTopY + 0.001 * S, -L.innerD * 0.36);
    animGroup.add(scaleRuler);
    scaleTriGeo.dispose();
  }

  // ---- Hinged Hollow Case Lid (Zeroed Rest Pose) ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-108, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.68, 0, 0] });

  const lidGeo = makeRecessedPanel(L.caseW, L.lidH, L.caseD, L.wallT, L.lidH * 0.62, 0.010 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('case_lid', lidGeo, matCase));
  lidMesh.position.set(0, L.lidH * 0.5, L.caseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, L.lidH + 0.004 * S, 0.046 * S, 0.008 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cap = makeMesh(`lid_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lidCornerGeo, matBrass);
      cap.position.set(sx * (L.caseW * 0.5 - 0.014 * S), L.lidH * 0.5, L.caseD * 0.5 + sz * (L.caseD * 0.5 - 0.014 * S));
      lidOffset.add(cap);
    }
  }
  lidCornerGeo.dispose();

  // Top Lid Brass Inlay Rim & Monogram Medallion (Top-Down & Closed Polish)
  const lidFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caseW * 0.84, 0.012 * S, L.caseD * 0.78, 0.004 * S, 1, 2.4));
  const lidFrame = makeMesh('lid_top_inlay_frame', lidFrameGeo, matBrass);
  lidFrame.position.set(0, L.lidH + 0.002 * S, L.caseD * 0.5);
  lidOffset.add(lidFrame);
  lidFrameGeo.dispose();

  const lidLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.046 * S, 0.016 * S, 0.005 * S, 1, 2.6));
  const lidLatch = makeMesh('lid_front_latch', lidLatchGeo, matBrass);
  lidLatch.position.set(0, 0.008 * S, L.caseD + 0.007 * S);
  lidOffset.add(lidLatch);
  lidLatchGeo.dispose();

  const matMedallionDecal = makeCanvasDecal('mat_lid_medallion', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2814';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6BA5C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#F8DF9C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.20);
    ctx2d.lineTo(w * 0.30, h * 0.76);
    ctx2d.moveTo(w * 0.5, h * 0.20);
    ctx2d.lineTo(w * 0.70, h * 0.76);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.54, w * 0.22, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx2d.stroke();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.42 });
  mountSurfaceDecal('lid_top_medallion', lidFrame, matMedallionDecal, [0.11 * S, 0.11 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Interior Lid Satin Maker's Plaque (Visible when Open)
  const plaqueW = L.innerW * 0.72;
  const plaqueD = L.innerD * 0.56;
  const plaqueGeo = makeRoundedBox(plaqueW, 0.010 * S, plaqueD, 0.003 * S, 1, 2.2);
  const plaqueMesh = markNamedPart(makeMesh('lid_inner_plaque', plaqueGeo, matPlaque));
  plaqueMesh.position.set(0, L.lidH * 0.62, L.caseD * 0.5);
  lidOffset.add(plaqueMesh);
  plaqueGeo.dispose();

  const matInnerPlaqueDecal = makeCanvasDecal('mat_inner_makers_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.plaqueBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8893A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.strokeStyle = '#7A5424';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(28, 28, w - 56, h - 56);
    ctx2d.fillStyle = pal.plaqueInk;
    ctx2d.textAlign = 'center';
    ctx2d.font = 'bold 34px serif';
    ctx2d.fillText('PRECISION DRAFTING', w * 0.5, h * 0.44, w - 80);
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('INSTRUMENT WORKS · NO. 14', w * 0.5, h * 0.66, w - 80);
  }, { width: 512, height: 256, roughness: 0.52, metalness: 0.06 });
  mountSurfaceDecal('lid_inner_plaque_decal', plaqueMesh, matInnerPlaqueDecal, [plaqueW * 0.92, plaqueD * 0.88], {
    face: '-y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // ---- Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [0, L.velvetTopY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.008 * S, L.caseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.caseW * 0.5 + 0.08 * S, 0, 0], [0, 0, 0], {
    accepts: ['tool', 'prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_drafting_case',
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