// Asset: foldable_pocket_stove | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'foldable_pocket_stove',
  name: 'Foldable Pocket Stove',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'stove', 'survival', 'foldable', 'prop', 'cookware'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside firebox burner tray for solid fuel tablets or flame VFX',
    slot_1: 'Top of unfolded pot-support wings for resting camp kettles, mugs, or skillets',
    top_stack: 'Top center of the hinged windscreen lid when folded closed'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'titanium_trail',
      options: ['titanium_trail', 'brass_expedition', 'olive_surplus']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stoveWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.34,
      max: 0.52,
      step: 0.02
    },
    hasWindscreenAndTin: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.85,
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Titanium Trail Stove',
      values: {
        colorway: 'titanium_trail',
        accentColor: '',
        stoveWidth: 0.42,
        hasWindscreenAndTin: true,
        openAmount: 0.85,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Folded Pocket Case',
      values: {
        colorway: 'olive_surplus',
        accentColor: '',
        stoveWidth: 0.34,
        hasWindscreenAndTin: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Brass Expedition Stove',
      values: {
        colorway: 'brass_expedition',
        accentColor: '',
        stoveWidth: 0.52,
        hasWindscreenAndTin: true,
        openAmount: 1.0,
        nightMode: false,
        scale: 1.3
      }
    },
    night_or_state: {
      label: 'Nighttime Lit Camp Burner',
      values: {
        colorway: 'titanium_trail',
        accentColor: '#FF9E2C',
        stoveWidth: 0.44,
        hasWindscreenAndTin: true,
        openAmount: 0.9,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Half-Folded Ultralight Burner',
      values: {
        colorway: 'brass_expedition',
        accentColor: '#00E5FF',
        stoveWidth: 0.46,
        hasWindscreenAndTin: false,
        openAmount: 0.5,
        nightMode: false,
        scale: 0.95
      }
    }
  },
  relatedAssets: [
    'camp_enamel_kettle',
    'foldable_camp_lantern',
    'insulated_trail_thermos',
    'canvas_camp_backpack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['titanium_trail', 'brass_expedition', 'olive_surplus'], 'titanium_trail');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stoveWidth = clamp(options.stoveWidth, 0.34, 0.52, 0.42);
  const hasWindscreenAndTin = options.hasWindscreenAndTin !== undefined ? Boolean(options.hasWindscreenAndTin) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.85);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, stoveWidth, hasWindscreenAndTin, openAmount, nightMode, scale: scaleVal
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
    titanium_trail:   { body: '#6D7A8A', steel: '#C2CDD8', brass: '#D4A24C', rubber: '#2E333B', grip: '#C93B4B', tin: '#4E5D6C', flame: '#FF9E2C' },
    brass_expedition: { body: '#A6783A', steel: '#BFC9D2', brass: '#E2B454', rubber: '#332C26', grip: '#2F6FD6', tin: '#7C5428', flame: '#FF8A2B' },
    olive_surplus:    { body: '#4E6347', steel: '#AEB8C2', brass: '#C79B4B', rubber: '#2B302C', grip: '#D95B38', tin: '#3E4F39', flame: '#FFB347' }
  };
  const pal = PALETTES[colorway] || PALETTES.titanium_trail;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const baseW = stoveWidth * S;
  const baseD = baseW * 0.74;
  const baseH = 0.135 * S;
  const footH = 0.024 * S;
  const wallT = 0.024 * S;
  const cavityDepth = baseH * 0.72;
  const floorY = footH + baseH - cavityDepth;
  const rimY = footH + baseH;
  const wingH = baseW * 0.41;
  const wingD = baseD * 0.74;
  const wingThick = 0.014 * S;
  const lidH = 0.044 * S;
  const archH = 0.022 * S;
  const lidHingeY = rimY + wingThick + 0.008 * S;
  const lidHingeZ = -baseD * 0.5 + 0.006 * S;
  const rTin = 0.068 * S;
  const tinH = 0.095 * S;
  const tinX = -(baseW * 0.5 + rTin + 0.036 * S);
  const tinZ = -0.02 * S;

  const L = strictLayout({
    S, baseW, baseD, baseH, footH, wallT, cavityDepth, floorY, rimY,
    wingH, wingD, wingThick, lidH, archH, lidHingeY, lidHingeZ,
    rTin, tinH, tinX, tinZ
  });

  const matBody = makeMat('mat_stove_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matSteel = makeMat('mat_stove_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_stove_brass', 'secondary_trim', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_stove_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matGrip = makeMat('mat_stove_grip', 'cloth_accent', {
    color: pal.grip,
    roughness: 0.44,
    metalness: 0.04
  });
  const matTin = makeMat('mat_fuel_tin', 'primary_surface', {
    color: pal.tin,
    roughness: 0.34,
    metalness: 0.50,
    hdrMetalness: 0.82
  });
  const matFuel = makeMat('mat_fuel_tablet', 'stone_mineral', {
    color: '#EAE3D5',
    roughness: 0.88,
    metalness: 0.0
  });
  const matFlame = makeMat('mat_burner_flame', 'emissive_core', {
    color: flameHex,
    roughness: 0.14,
    metalness: 0.05,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.titanium_trail;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_stove_body) matByName.mat_stove_body.color.set(p.body);
    if (matByName.mat_stove_steel) matByName.mat_stove_steel.color.set(p.steel);
    if (matByName.mat_stove_brass) matByName.mat_stove_brass.color.set(p.brass);
    if (matByName.mat_stove_rubber) matByName.mat_stove_rubber.color.set(p.rubber);
    if (matByName.mat_stove_grip) matByName.mat_stove_grip.color.set(p.grip);
    if (matByName.mat_fuel_tin) matByName.mat_fuel_tin.color.set(p.tin);
    if (matByName.mat_burner_flame) {
      matByName.mat_burner_flame.color.set(fHex);
      setDayEmissive(matByName.mat_burner_flame, fHex, 0.24);
      setNightEmissive(matByName.mat_burner_flame, fHex, 1.55);
    }
  });

  // 1. Primary Firebox Base (Hollow upward-opening chassis)
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.012 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('stove_firebox_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // 2. Corner Rubber Feet, Corner Bumpers & Brass Rivets
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.footH + 0.008 * S, 0.068 * S, 0.010 * S, 2, 2.3));
  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.baseH + 0.006 * S, 0.032 * S, 0.008 * S, 2, 2.4));
  const rRivet = 0.009 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`stove_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.042 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.baseD * 0.5 - 0.042 * S));
      animGroup.add(foot);

      const guard = makeMesh(`stove_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGuardGeo, matSteel);
      guard.position.set(sx * (L.baseW * 0.5 - 0.010 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.010 * S));
      animGroup.add(guard);

      const rivet = makeMesh(`stove_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.010 * S), L.footH + L.baseH * 0.78, sz * (L.baseD * 0.5 + 0.008 * S));
      animGroup.add(rivet);
    }

    // Side recessed air-intake louver panels (+X / -X)
    const sideVentGeo = makeRecessedPanel(0.018 * S, L.baseH * 0.54, L.baseD * 0.52, 0.010 * S, 0.010 * S, 0.004 * S, {
      upAxis: sx > 0 ? '+x' : '-x'
    });
    const sideVent = makeMesh(`stove_side_vent_${sx > 0 ? 'l' : 'r'}`, sideVentGeo, matSteel);
    sideVent.position.set(sx * (L.baseW * 0.5 + 0.002 * S), L.footH + L.baseH * 0.48, 0);
    animGroup.add(sideVent);
    sideVentGeo.dispose();
  }
  footGeo.dispose();
  cornerGuardGeo.dispose();
  rivetGeo.dispose();

  // Rear air-intake vent panel & folding carry bail (-Z back_34 detail)
  const rearVentGeo = makeRecessedPanel(L.baseW * 0.54, L.baseH * 0.48, 0.018 * S, 0.010 * S, 0.010 * S, 0.004 * S, {
    upAxis: '-z'
  });
  const rearVent = makeMesh('stove_rear_vent', rearVentGeo, matSteel);
  rearVent.position.set(0, L.footH + L.baseH * 0.46, -(L.baseD * 0.5 + 0.002 * S));
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const bailPts = [
    [-L.baseW * 0.24, L.footH + L.baseH * 0.62, -L.baseD * 0.5 + 0.004 * S],
    [-L.baseW * 0.24, L.footH + L.baseH * 0.26, -L.baseD * 0.5 - 0.026 * S],
    [0, L.footH + L.baseH * 0.22, -L.baseD * 0.5 - 0.032 * S],
    [L.baseW * 0.24, L.footH + L.baseH * 0.26, -L.baseD * 0.5 - 0.026 * S],
    [L.baseW * 0.24, L.footH + L.baseH * 0.62, -L.baseD * 0.5 + 0.004 * S]
  ];
  const bailGeo = makeTaperedTube(bailPts, 0.007 * S, 18, 8);
  const bailMesh = markNamedPart(makeMesh('stove_rear_carry_bail', bailGeo, matBrass));
  animGroup.add(bailMesh);
  bailGeo.dispose();

  // 3. Front Latch Clasp, Expedition Badge Decal & Airflow Damper Lever (+Z hero affordance)
  const latchPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.056 * S, 0.018 * S, 0.006 * S, 2, 2.4));
  const latchPlate = markNamedPart(makeMesh('stove_front_latch', latchPlateGeo, matBrass));
  latchPlate.position.set(0, L.rimY - 0.034 * S, L.baseD * 0.5 + 0.006 * S);
  animGroup.add(latchPlate);
  latchPlateGeo.dispose();

  const damperPivot = markNamedPart(mountPivotAtLocal('damper_lever_pivot', animGroup, [L.baseW * 0.27, L.footH + L.baseH * 0.46, L.baseD * 0.5 + 0.006 * S], {
    role: 'airflow_damper',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-45, 45] }
  }));
  const damperOffset = makeOffsetGroup(damperPivot, 'damper_offset', { rot: [0, 0, (openAmount - 0.5) * 0.7] });
  const damperStem = makeStrutBetween('stove_damper_stem', [0, 0, -0.010 * S], [0.032 * S, 0.026 * S, 0.018 * S], 0.007 * S, matBrass, {
    parent: damperOffset
  });
  const damperKnobGeo = makeLatheProfile([
    [0, -0.016 * S], [0.015 * S, -0.014 * S], [0.018 * S, 0], [0.014 * S, 0.014 * S], [0, 0.016 * S]
  ], 12);
  const damperKnob = markNamedPart(makeMesh('stove_damper_knob', damperKnobGeo, matGrip));
  damperKnob.position.set(0.034 * S, 0.028 * S, 0.020 * S);
  damperOffset.add(damperKnob);
  damperKnobGeo.dispose();
  void damperStem;

  const matFrontBadge = makeCanvasDecal('mat_stove_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242933';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('POCKET STOVE', w * 0.5, h * 0.38, w - 32);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('EXPEDITION MK-I', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.22 });
  mountSurfaceDecal('stove_front_badge', baseMesh, matFrontBadge, [L.baseW * 0.36, L.baseH * 0.42], {
    face: '+z',
    offsetUV: [-L.baseW * 0.22, -0.010 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Interior Burner Grate, Solid Fuel Tablet & Emissive Flame Core
  const grateBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - L.wallT * 2.4, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.5));
  for (const [gi, gz] of [-0.056, -0.019, 0.019, 0.056].entries()) {
    const bar = makeMesh(`stove_grate_bar_${gi + 1}`, grateBarGeo, matSteel);
    bar.position.set(0, L.floorY + 0.007 * S, gz * S);
    animGroup.add(bar);
  }
  grateBarGeo.dispose();

  const burnerRingGeo = makeLatheProfile([
    [0, 0], [0.064 * S, 0], [0.068 * S, 0.014 * S], [0.056 * S, 0.022 * S], [0.042 * S, 0.022 * S], [0.038 * S, 0.010 * S], [0, 0.010 * S]
  ], 18);
  const burnerRing = markNamedPart(makeMesh('stove_burner_ring', burnerRingGeo, matBrass));
  burnerRing.position.set(0, L.floorY + 0.008 * S, 0);
  animGroup.add(burnerRing);
  burnerRingGeo.dispose();

  const fuelCubeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.024 * S, 0.052 * S, 0.006 * S, 2, 2.2));
  const fuelCube = markNamedPart(makeMesh('stove_fuel_tablet', fuelCubeGeo, matFuel));
  fuelCube.position.set(0, L.floorY + 0.024 * S, 0);
  animGroup.add(fuelCube);
  fuelCubeGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.floorY + 0.038 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 1.8 }
  }));

  const rFlame = 0.030 * S;
  const flameMainGeo = makeFaceted(makeLatheProfile([
    [0, 0],
    [rFlame * 0.92, 0.010 * S],
    [rFlame * 0.78, 0.028 * S],
    [rFlame * 0.38, 0.052 * S],
    [0, 0.072 * S]
  ], 10));
  const flameMain = markNamedPart(makeMesh('stove_flame_core', flameMainGeo, matFlame, false));
  corePivot.add(flameMain);
  flameMainGeo.dispose();

  const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0));
  for (const [ei, ex, ez] of [[1, -0.022, 0.014], [2, 0.024, -0.010], [3, -0.006, -0.022]]) {
    const ember = makeMesh(`stove_ember_${ei}`, emberGeo, matFlame, false);
    ember.position.set(ex * S, 0.006 * S, ez * S);
    ember.rotation.set(0.4 * ei, 0.9 * ei, 0.2 * ei);
    corePivot.add(ember);
  }
  emberGeo.dispose();

  // 5. Articulated Folding Pot-Support Wings (Left +X & Right -X)
  const wingProfile = [
    [-L.wingD * 0.5, 0],
    [L.wingD * 0.5, 0],
    [L.wingD * 0.44, L.wingH * 0.86],
    [L.wingD * 0.34, L.wingH],
    [L.wingD * 0.22, L.wingH * 0.88],
    [L.wingD * 0.08, L.wingH],
    [-L.wingD * 0.08, L.wingH],
    [-L.wingD * 0.22, L.wingH * 0.88],
    [-L.wingD * 0.34, L.wingH],
    [-L.wingD * 0.44, L.wingH * 0.86]
  ];
  const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingProfile, L.wingThick, 0.0035 * S, {
    axis: 'x',
    cornerRadius: 0.004 * S,
    bevelSegments: 2
  }));
  const rHinge = 0.010 * S;
  const wingHingeGeo = new THREE.CylinderGeometry(rHinge, rHinge, L.wingD * 0.22, 10);
  const wingFoldRad = (1 - openAmount) * (Math.PI * 0.5) - openAmount * 0.14;

  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? 1 : -1;
    const wingPivot = markNamedPart(mountPivotAtLocal(`wing_${side}_pivot`, animGroup, [sgn * (L.baseW * 0.5 - 0.014 * S), L.rimY, 0], {
      role: 'pot_support_wing',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: side === 'l' ? { z: [-15, 90] } : { z: [-90, 15] },
      defaultOpenRatio: openAmount
    }));
    const wingOffset = makeOffsetGroup(wingPivot, `wing_${side}_offset`, { rot: [0, 0, sgn * wingFoldRad] });

    const wingMesh = markNamedPart(makeMesh(`stove_pot_wing_${side}`, wingGeo, matSteel));
    wingMesh.position.set(0, 0.004 * S, 0);
    wingOffset.add(wingMesh);

    for (const [hi, hz] of [-L.wingD * 0.30, L.wingD * 0.30].entries()) {
      const knuckle = makeMesh(`stove_wing_hinge_${side}_${hi + 1}`, wingHingeGeo, matBrass);
      knuckle.rotation.x = Math.PI * 0.5;
      knuckle.position.set(0, 0, hz);
      wingOffset.add(knuckle);
    }
  }
  wingGeo.dispose();
  wingHingeGeo.dispose();

  // 6. Hinged Rear Lid / Windscreen (lid_pivot at upper-rear rim Z <= baseCenter.z)
  const rearKnuckleGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.048 * S, 10);
  for (const [ki, kx] of [-L.baseW * 0.28, L.baseW * 0.28].entries()) {
    const rearKnuckle = makeMesh(`stove_lid_hinge_barrel_${ki + 1}`, rearKnuckleGeo, matBrass);
    rearKnuckle.rotation.z = Math.PI * 0.5;
    rearKnuckle.position.set(kx, L.lidHingeY, L.lidHingeZ);
    animGroup.add(rearKnuckle);
    makeStrutBetween(`stove_hinge_post_${ki + 1}`, [kx, L.rimY - 0.014 * S, L.lidHingeZ], [kx, L.lidHingeY, L.lidHingeZ], 0.009 * S, matBrass, {
      parent: animGroup
    });
  }
  rearKnuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.62, 0, 0] });

  const lidGeo = makeVaultedChestBox(
    L.baseW + 0.012 * S,
    L.baseW * 0.96,
    L.lidH,
    L.baseD + 0.012 * S,
    L.baseD * 0.96,
    L.archH,
    { hollow: true, wallThickness: 0.020 * S }
  );
  const lidMesh = markNamedPart(makeMesh('stove_windscreen_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Lid exterior ribs & front hasp
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.012 * S, L.baseD * 0.78, 0.004 * S, 1, 2.5));
  for (const [ri, rx] of [-L.baseW * 0.30, L.baseW * 0.30].entries()) {
    const rib = makeMesh(`stove_lid_rib_${ri + 1}`, ribGeo, matBrass);
    rib.position.set(rx, L.lidH + L.archH * 0.62, L.baseD * 0.5);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.042 * S, 0.016 * S, 0.005 * S, 1, 2.5));
  const hasp = makeMesh('stove_lid_hasp', haspGeo, matBrass);
  hasp.position.set(0, 0.006 * S, L.baseD + 0.008 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // Top-down circular stamped emblem decal on lid
  const matTopSeal = makeCanvasDecal('mat_stove_top_seal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.24);
    ctx2d.lineTo(w * 0.64, h * 0.62);
    ctx2d.lineTo(w * 0.5, h * 0.54);
    ctx2d.lineTo(w * 0.36, h * 0.62);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAMP FIRE', w * 0.5, h * 0.76, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.25 });
  mountSurfaceDecal('stove_lid_emblem', lidMesh, matTopSeal, [L.baseD * 0.44, L.baseD * 0.44], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: lidOffset
  });

  // 7. Structure Knob: Windscreen Heat Baffle & Companion Spare Fuel Tin
  let fuelTinMesh = null;
  if (hasWindscreenAndTin) {
    const baffleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.78, 0.010 * S, L.baseD * 0.72, 0.003 * S, 1, 2.5));
    const baffle = markNamedPart(makeMesh('stove_heat_baffle', baffleGeo, matSteel));
    baffle.position.set(0, L.lidH * 0.62, L.baseD * 0.5);
    lidOffset.add(baffle);
    baffleGeo.dispose();

    const tinGeo = makeLatheProfile([
      [0, 0],
      [L.rTin * 0.92, 0],
      [L.rTin, 0.010 * S],
      [L.rTin, L.tinH * 0.78],
      [L.rTin * 0.94, L.tinH * 0.82],
      [L.rTin * 0.94, L.tinH * 0.92],
      [0, L.tinH * 0.92]
    ], 20);
    fuelTinMesh = markNamedPart(makeMesh('stove_fuel_tin', tinGeo, matTin));
    fuelTinMesh.position.set(L.tinX, 0, L.tinZ);
    animGroup.add(fuelTinMesh);
    tinGeo.dispose();

    const tinCapGeo = makeLatheProfile([
      [0, 0],
      [L.rTin * 1.03, 0],
      [L.rTin * 1.03, 0.022 * S],
      [L.rTin * 0.94, 0.028 * S],
      [0, 0.028 * S]
    ], 20);
    const tinCap = markNamedPart(makeMesh('stove_fuel_tin_cap', tinCapGeo, matBrass));
    tinCap.position.set(L.tinX, L.tinH * 0.78, L.tinZ);
    animGroup.add(tinCap);
    tinCapGeo.dispose();

    const matTinLabel = makeCanvasDecal('mat_fuel_tin_label', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#FFF6E5';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('FUEL', w * 0.5, h * 0.40, w * 0.62);
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText('x6 TABS', w * 0.5, h * 0.66, w * 0.62);
    }, { width: 192, height: 192, clipCircle: true, roughness: 0.42, metalness: 0.12 });
    mountSurfaceDecal('stove_fuel_tin_decal', tinCap, matTinLabel, [L.rTin * 1.60, L.rTin * 1.60], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.floorY + 0.024 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.rimY + L.wingH * 0.96, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseMesh, {
    name: 'col_stove_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_stove_lid',
    type: 'box',
    parentNode: lidOffset,
    layer: 'prop'
  });
  if (fuelTinMesh) {
    addAutoCollider(fuelTinMesh, {
      name: 'col_fuel_tin',
      type: 'capsule',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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