// Asset: metal_gym_locker | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Blueprint: Multi-bay industrial steel gym locker with true hollow recessed bays, hinged louvered doors, number plates, smart lock LEDs, rear vent spine, and optional interior gym gear.

export const meta = {
  id: 'metal_gym_locker',
  name: 'Metal Gym Locker',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.75,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'storage_cabinet', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'locker', 'metal', 'cabinet', 'industrial', 'storage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Primary locker bay floor/lower shelf anchor for gym bags or gear pickups',
    top_stack: 'Top crown center for stacking trophies, sports balls, or storage bins',
    shelf_slot_1: 'Upper interior shelf slot inside locker bay 1'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'varsity_cobalt',
      options: ['varsity_cobalt', 'iron_slate', 'crimson_athletic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bayCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasInteriorGear: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Varsity Double Locker',
      values: { colorway: 'varsity_cobalt', accentColor: '', bayCount: 2, hasInteriorGear: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Single Empty Locker',
      values: { colorway: 'iron_slate', accentColor: '', bayCount: 1, hasInteriorGear: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Triple Athletic Bank',
      values: { colorway: 'crimson_athletic', accentColor: '', bayCount: 3, hasInteriorGear: true, openAmount: 0.65, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'After-Hours Smart Locker',
      values: { colorway: 'iron_slate', accentColor: '#00E5FF', bayCount: 2, hasInteriorGear: true, openAmount: 0.55, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Empty Team Triple Bank',
      values: { colorway: 'varsity_cobalt', accentColor: '#FF9E2C', bayCount: 3, hasInteriorGear: false, openAmount: 0.35, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'locker_room_bench',
    'adjustable_weight_bench',
    'dumbbell_storage_rack',
    'gym_duffel_bag'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['varsity_cobalt', 'iron_slate', 'crimson_athletic'], 'varsity_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bayCount = clampInt(options.bayCount, 1, 3, 2);
  const hasInteriorGear = options.hasInteriorGear !== undefined ? Boolean(options.hasInteriorGear) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, bayCount, hasInteriorGear, openAmount, nightMode, scale: scaleVal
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
    varsity_cobalt:   { body: '#2F62A8', frame: '#253244', steel: '#B8C4D0', brass: '#D4A24C', rubber: '#2B3038', fabric: '#C93B4B', towel: '#EEF5FB', led: '#00E5FF' },
    iron_slate:       { body: '#4D5663', frame: '#2E343D', steel: '#C2CDD8', brass: '#D9A74A', rubber: '#23272E', fabric: '#2F6FD6', towel: '#E2C285', led: '#00E5FF' },
    crimson_athletic: { body: '#A8323E', frame: '#34272B', steel: '#BDC8D4', brass: '#E0B24C', rubber: '#262930', fabric: '#323B48', towel: '#FFF6E5', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.varsity_cobalt;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.50);
  const bayW = 0.42 * S;
  const bayGap = 0.008 * S;
  const totalW = bayCount * bayW + 0.036 * S;
  const bodyD = 0.48 * S;
  const footH = 0.028 * S;
  const plinthH = 0.095 * S;
  const cabH = 1.66 * S;
  const crownH = 0.044 * S;
  const hoodH = 0.075 * S;
  const wallT = 0.024 * S;
  const cabBotY = footH + plinthH;
  const cabCenterY = cabBotY + cabH * 0.5;
  const cabTopY = cabBotY + cabH;
  const doorW = bayW - 0.028 * S;
  const doorH = cabH - 0.032 * S;
  const doorThick = 0.024 * S;
  const innerW = bayW - bayGap - wallT * 2;
  const innerD = bodyD - 0.056 * S;

  const L = strictLayout({
    S, smooth, bayCount, bayW, bayGap, totalW, bodyD,
    footH, plinthH, cabH, crownH, hoodH, wallT,
    cabBotY, cabCenterY, cabTopY,
    doorW, doorH, doorThick, innerW, innerD
  });

  const matBody = makeMat('mat_locker_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.64,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_locker_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.56, metalness: 0.28, hdrMetalness: 0.52,
    microKind: 'metal', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_locker_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_locker_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_locker_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microKind: 'rubber'
  });
  const matFabric = makeMat('mat_locker_fabric', 'cloth_accent', {
    color: pal.fabric, roughness: 0.84, metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matTowel = makeMat('mat_locker_towel', 'cloth_accent', {
    color: pal.towel, roughness: 0.86, metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matLed = makeMat('mat_locker_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.varsity_cobalt;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_locker_body) matByName.mat_locker_body.color.set(p.body);
    if (matByName.mat_locker_frame) matByName.mat_locker_frame.color.set(p.frame);
    if (matByName.mat_locker_steel) matByName.mat_locker_steel.color.set(p.steel);
    if (matByName.mat_locker_brass) matByName.mat_locker_brass.color.set(p.brass);
    if (matByName.mat_locker_rubber) matByName.mat_locker_rubber.color.set(p.rubber);
    if (matByName.mat_locker_fabric) matByName.mat_locker_fabric.color.set(p.fabric);
    if (matByName.mat_locker_towel) matByName.mat_locker_towel.color.set(p.towel);
    if (matByName.mat_locker_led) {
      matByName.mat_locker_led.color.set(gHex);
      setDayEmissive(matByName.mat_locker_led, gHex, 0.22);
      setNightEmissive(matByName.mat_locker_led, gHex, 1.45);
    }
  });

  // Base plinth and rubber leveling feet
  const plinthMesh = markNamedPart(makeMesh(
    'locker_plinth',
    bakeConvexEdgeHighlight(makeRoundedBox(L.totalW - 0.024 * S, L.plinthH + 0.012 * S, L.bodyD - 0.044 * S, 0.010 * S, 2, L.smooth)),
    matFrame
  ));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, -0.008 * S);
  animGroup.add(plinthMesh);

  const footGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.032 * S, 0.008 * S],
    [0.024 * S, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
  ], 10);
  const footCols = L.bayCount === 3 ? [-1, 0, 1] : [-1, 1];
  for (const fx of footCols) {
    for (const fz of [-1, 1]) {
      const fTag = `${fx < 0 ? 'r' : fx > 0 ? 'l' : 'c'}_${fz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`locker_foot_${fTag}`, footGeo, matRubber);
      foot.position.set(fx * (L.totalW * 0.5 - 0.068 * S), 0, fz * (L.bodyD * 0.5 - 0.072 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Outer side framing strips for cohesive multi-bay silhouette
  const sideFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.cabH + 0.008 * S, L.bodyD + 0.006 * S, 0.006 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    const sideFrame = makeMesh(`locker_side_frame_${sx > 0 ? 'l' : 'r'}`, sideFrameGeo, matFrame);
    sideFrame.position.set(sx * (L.totalW * 0.5 - 0.009 * S), L.cabCenterY, 0);
    animGroup.add(sideFrame);
  }
  sideFrameGeo.dispose();

  // Top crown cap + industrial sloped dust hood + corner brackets (Top-Down polish)
  const crownMesh = markNamedPart(makeMesh(
    'locker_top_crown',
    bakeConvexEdgeHighlight(makeRoundedBox(L.totalW + 0.014 * S, L.crownH, L.bodyD + 0.016 * S, 0.010 * S, 2, L.smooth)),
    matFrame
  ));
  crownMesh.position.set(0, L.cabTopY + L.crownH * 0.5 - 0.004 * S, 0);
  animGroup.add(crownMesh);

  const hoodPts = [
    [-L.bodyD * 0.48, 0],
    [L.bodyD * 0.48, 0],
    [L.bodyD * 0.44, L.hoodH * 0.36],
    [-L.bodyD * 0.44, L.hoodH]
  ];
  const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, L.totalW - 0.016 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const hoodMesh = markNamedPart(makeMesh('locker_sloped_hood', hoodGeo, matBody));
  hoodMesh.position.set(0, L.cabTopY + L.crownH - 0.008 * S, 0);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  const topBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.022 * S, 0.056 * S, 0.005 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const tb = makeMesh(`locker_wall_bracket_${sx > 0 ? 'l' : 'r'}`, topBracketGeo, matSteel);
    tb.position.set(sx * (L.totalW * 0.5 - 0.065 * S), L.cabTopY + L.crownH + L.hoodH - 0.012 * S, -L.bodyD * 0.5 + 0.012 * S);
    animGroup.add(tb);
  }
  topBracketGeo.dispose();

  // Rear service spine, vertical ribs & rear louver panel (Back-3/4 polish)
  const rearPanel = markNamedPart(makeMesh(
    'locker_rear_service_panel',
    makeRecessedPanel(L.totalW - 0.08 * S, L.cabH * 0.72, 0.022 * S, 0.028 * S, 0.010 * S, 0.005 * S),
    matFrame
  ));
  rearPanel.rotation.y = Math.PI;
  rearPanel.position.set(0, L.cabCenterY, -L.bodyD * 0.5 - 0.008 * S);
  animGroup.add(rearPanel);

  const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.cabH - 0.06 * S, 0.024 * S, 0.006 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`locker_rear_rib_${sx > 0 ? 'l' : 'r'}`, rearRibGeo, matSteel);
    rib.position.set(sx * (L.totalW * 0.5 - 0.045 * S), L.cabCenterY, -L.bodyD * 0.5 - 0.008 * S);
    animGroup.add(rib);
  }
  rearRibGeo.dispose();

  const rearConduit = makeMesh(
    'locker_rear_conduit',
    makeRoundedBox(L.totalW - 0.14 * S, 0.036 * S, 0.026 * S, 0.006 * S, 1, 2.6),
    matSteel
  );
  rearConduit.position.set(0, L.cabBotY + 0.14 * S, -L.bodyD * 0.5 - 0.012 * S);
  animGroup.add(rearConduit);

  // Shared geometries for bays, doors, hardware & louvers
  const bayShellGeo = makeRecessedPanel(L.bayW - L.bayGap, L.cabH, L.bodyD, L.wallT, L.bodyD - 0.034 * S, 0.008 * S, { upAxis: '+z' });
  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.008 * S, 0.018 * S, L.innerD - 0.012 * S, 0.004 * S, 1, 2.6));
  const doorSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.008 * S, 2, L.smooth));
  const louverGeo = makeRoundedBox(L.doorW * 0.62, 0.011 * S, 0.014 * S, 0.003 * S, 1, 2.6);
  const pocketGeo = makeRecessedPanel(0.068 * S, 0.135 * S, 0.020 * S, 0.012 * S, 0.012 * S, 0.004 * S);
  const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.088 * S, 0.026 * S, 0.005 * S, 1, 2.6));
  const hingeGeo = makeLatheProfile([[0, 0], [0.010 * S, 0], [0.010 * S, 0.062 * S], [0, 0.062 * S]], 8);
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.056 * S, 0.010 * S, 0.003 * S, 1, 2.6));
  const ledGeo = makeRoundedBox(0.032 * S, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const padlockBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.020 * S, 0.006 * S, 1, 2.6));
  const shackleGeo = new THREE.TorusGeometry(0.014 * S, 0.0045 * S, 8, 12, Math.PI);

  const openMultipliers = [1.0, 0.62, 0.28];
  const doorPivotNames = ['door_l_pivot', 'door_r_pivot', 'door_c_pivot'];

  for (let i = 0; i < L.bayCount; i++) {
    const bx = (i - (L.bayCount - 1) * 0.5) * L.bayW;
    const bayNum = i + 1;

    // True hollow locker bay cavity
    const bayMesh = markNamedPart(makeMesh(`locker_bay_${bayNum}`, bayShellGeo, matBody));
    bayMesh.position.set(bx, L.cabCenterY, 0);
    animGroup.add(bayMesh);

    // Interior upper and lower shelves + hanger rod
    const upperShelfY = L.cabBotY + L.cabH * 0.74;
    const lowerShelfY = L.cabBotY + L.cabH * 0.16;
    const upperShelf = makeMesh(`locker_shelf_top_${bayNum}`, shelfGeo, matFrame);
    upperShelf.position.set(bx, upperShelfY, -0.006 * S);
    const lowerShelf = makeMesh(`locker_shelf_bot_${bayNum}`, shelfGeo, matFrame);
    lowerShelf.position.set(bx, lowerShelfY, -0.006 * S);
    animGroup.add(upperShelf, lowerShelf);

    makeStrutBetween(
      `locker_coat_rod_${bayNum}`,
      [bx - L.innerW * 0.5 + 0.004 * S, upperShelfY - 0.068 * S, -0.02 * S],
      [bx + L.innerW * 0.5 - 0.004 * S, upperShelfY - 0.068 * S, -0.02 * S],
      0.008 * S,
      matSteel,
      { parent: animGroup, embed: 0.012 * S }
    );

    // Interior gym gear when enabled
    if (hasInteriorGear) {
      const rTowel = 0.044 * S;
      const towelGeo = makeLatheProfile([
        [0, 0], [rTowel, 0], [rTowel * 1.03, 0.11 * S], [rTowel, 0.22 * S], [0, 0.22 * S]
      ], 10);
      const towel = makeMesh(`locker_towel_${bayNum}`, towelGeo, matTowel);
      towel.rotation.z = Math.PI * 0.5;
      towel.position.set(bx + 0.08 * S, upperShelfY + 0.009 * S + rTowel, -0.02 * S);
      animGroup.add(towel);
      towelGeo.dispose();

      if (i === 0) {
        const bagH = 0.22 * S;
        const duffel = markNamedPart(makeMesh(
          'locker_gym_duffel',
          makeRoundedBox(L.innerW * 0.76, bagH, L.innerD * 0.68, 0.042 * S, 2, 2.2),
          matFabric
        ));
        duffel.position.set(bx, lowerShelfY + 0.009 * S + bagH * 0.5, -0.01 * S);
        const strapGeo = makeRoundedBox(0.028 * S, bagH + 0.012 * S, L.innerD * 0.70, 0.005 * S, 1, 2.6);
        for (const sx of [-1, 1]) {
          const strap = makeMesh(`locker_duffel_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matRubber);
          strap.position.set(bx + sx * 0.065 * S, lowerShelfY + 0.009 * S + bagH * 0.5, -0.01 * S);
          animGroup.add(strap);
        }
        strapGeo.dispose();
        animGroup.add(duffel);

        const rBottle = 0.036 * S;
        const bottleGeo = makeLatheProfile([
          [0, 0], [rBottle, 0], [rBottle, 0.16 * S],
          [rBottle * 0.68, 0.19 * S], [rBottle * 0.62, 0.225 * S], [0, 0.225 * S]
        ], 12);
        const bottle = makeMesh('locker_water_bottle', bottleGeo, matSteel);
        bottle.position.set(bx - 0.105 * S, upperShelfY + 0.009 * S, 0.03 * S);
        animGroup.add(bottle);
        bottleGeo.dispose();
      } else if (i === 1) {
        const rBell = 0.056 * S;
        const dumbbellGeo = makeLatheProfile([
          [0, 0], [rBell, 0], [rBell, 0.052 * S],
          [0.018 * S, 0.056 * S], [0.018 * S, 0.184 * S],
          [rBell, 0.188 * S], [rBell, 0.24 * S], [0, 0.24 * S]
        ], 8);
        const dumbbell = markNamedPart(makeMesh('locker_dumbbell', dumbbellGeo, matRubber));
        dumbbell.rotation.z = Math.PI * 0.5;
        dumbbell.rotation.y = 0.22;
        dumbbell.position.set(bx + 0.11 * S, lowerShelfY + 0.009 * S + rBell, 0.01 * S);
        animGroup.add(dumbbell);
        dumbbellGeo.dispose();
      } else {
        const rRoller = 0.062 * S;
        const rollerGeo = makeLatheProfile([
          [0, 0], [rRoller, 0], [rRoller, 0.42 * S], [0, 0.42 * S]
        ], 12);
        const roller = makeMesh('locker_foam_roller', rollerGeo, matFabric);
        roller.position.set(bx - 0.04 * S, lowerShelfY + 0.009 * S, -0.04 * S);
        animGroup.add(roller);
        rollerGeo.dispose();
      }
    }

    // Hinged locker door (viewer-left -X hinge, swings outward +Z via negative Y rotation)
    const hingeX = bx - L.doorW * 0.5;
    const hingeZ = L.bodyD * 0.5 + 0.005 * S;
    const doorOpenRad = openAmount * openMultipliers[i] * 1.68;

    const doorPivot = markNamedPart(mountPivotAtLocal(doorPivotNames[i], animGroup, [hingeX, L.cabCenterY, hingeZ], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-115, 0] },
      defaultOpenRatio: openAmount * openMultipliers[i]
    }));
    const doorOff = makeOffsetGroup(doorPivot, `door_${bayNum}_open_offset`, { rot: [0, -doorOpenRad, 0] });

    const doorMesh = markNamedPart(makeMesh(`locker_door_${bayNum}`, doorSlabGeo, matBody));
    doorMesh.position.set(L.doorW * 0.5, 0, L.doorThick * 0.5);
    doorOff.add(doorMesh);

    // Upper and lower ventilation louvers
    for (let li = 0; li < 4; li++) {
      const topLouv = makeMesh(`locker_louver_top_${bayNum}_${li + 1}`, louverGeo, matFrame);
      topLouv.position.set(L.doorW * 0.5, L.doorH * 0.34 - li * 0.028 * S, L.doorThick + 0.005 * S);
      topLouv.rotation.x = 0.28;
      doorOff.add(topLouv);

      const botLouv = makeMesh(`locker_louver_bot_${bayNum}_${li + 1}`, louverGeo, matFrame);
      botLouv.position.set(L.doorW * 0.5, -L.doorH * 0.34 - li * 0.028 * S, L.doorThick + 0.005 * S);
      botLouv.rotation.x = 0.28;
      doorOff.add(botLouv);
    }

    // Twin hinge barrels along hinge axis
    for (const hy of [-L.doorH * 0.32, L.doorH * 0.32]) {
      const hinge = makeMesh(`locker_hinge_${bayNum}_${hy > 0 ? 't' : 'b'}`, hingeGeo, matSteel);
      hinge.position.set(0, hy - 0.031 * S, 0.004 * S);
      doorOff.add(hinge);
    }

    // Recessed handle pocket, pull bar, padlock & status LED
    const handleX = L.doorW - 0.058 * S;
    const pocket = makeMesh(`locker_handle_pocket_${bayNum}`, pocketGeo, matFrame);
    pocket.position.set(handleX, 0.04 * S, L.doorThick + 0.007 * S);
    doorOff.add(pocket);

    const pull = makeMesh(`locker_handle_pull_${bayNum}`, pullGeo, matSteel);
    pull.position.set(handleX, 0.04 * S, L.doorThick + 0.024 * S);
    doorOff.add(pull);

    const padBody = makeMesh(`locker_padlock_body_${bayNum}`, padlockBodyGeo, matBrass);
    padBody.position.set(handleX, -0.048 * S, L.doorThick + 0.022 * S);
    const shackle = makeMesh(`locker_padlock_shackle_${bayNum}`, shackleGeo, matSteel);
    shackle.position.set(handleX, -0.026 * S, L.doorThick + 0.022 * S);
    doorOff.add(padBody, shackle);

    const ledStrip = makeMesh(`locker_status_led_${bayNum}`, ledGeo, matLed, false);
    ledStrip.position.set(handleX, 0.132 * S, L.doorThick + 0.006 * S);
    doorOff.add(ledStrip);

    // Number plate plaque + 256x128 varsity decal
    const plaque = makeMesh(`locker_plaque_${bayNum}`, plaqueGeo, matSteel);
    mountOnBounds(plaque, doorMesh, '+z', 0.002 * S, [0, L.doorH * 0.425, 0], doorOff);

    const numLabel = `0${bayNum}`;
    const matNumDecal = makeCanvasDecal(`mat_locker_num_${bayNum}`, (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1E242E';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#F2F6FA';
      ctx2d.font = 'bold 72px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(numLabel, w * 0.5, h * 0.54, w - 36);
    }, { width: 256, height: 128, roughness: 0.30, metalness: 0.18 });

    mountSurfaceDecal(`locker_num_decal_${bayNum}`, plaque, matNumDecal, [0.092 * S, 0.044 * S], {
      face: '+z',
      surfaceOffset: 0.004 * S,
      parent: doorOff
    });

    // Corner rivets on door front
    for (const ry of [-L.doorH * 0.45, L.doorH * 0.45]) {
      const rv = makeMesh(`locker_door_rivet_${bayNum}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matSteel);
      rv.position.set(L.doorW - 0.026 * S, ry, L.doorThick + 0.003 * S);
      doorOff.add(rv);
    }

    addSocket(`shelf_slot_${bayNum}`, animGroup, [bx, upperShelfY + 0.012 * S, 0], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  }

  bayShellGeo.dispose();
  shelfGeo.dispose();
  doorSlabGeo.dispose();
  louverGeo.dispose();
  pocketGeo.dispose();
  pullGeo.dispose();
  hingeGeo.dispose();
  plaqueGeo.dispose();
  ledGeo.dispose();
  padlockBodyGeo.dispose();
  shackleGeo.dispose();
  rivetGeo.dispose();

  const bay0X = -((L.bayCount - 1) * 0.5) * L.bayW;
  addSocket('interior_socket', animGroup, [bay0X, L.cabBotY + L.cabH * 0.18, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.cabTopY + L.crownH + L.hoodH * 0.68, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_locker_body',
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