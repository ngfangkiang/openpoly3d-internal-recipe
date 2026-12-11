// Asset: racing_tool_cabinet | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Pit-lane rolling mechanic tool cabinet with hollow hinged top lid, telescoping gas struts, and sliding drawers.
// Rig: hinge_mechanism (lid_pivot + drawer_top_pivot + drawer_mid_pivot + look_at_pair gas struts)

export const meta = {
  id: 'racing_tool_cabinet',
  name: 'Racing Tool Cabinet',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['racing', 'garage', 'pit_lane', 'tool_cabinet', 'mechanic', 'workshop', 'motorsport', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of closed lid for placing helmets, torque wrenches, or diagnostic laptops',
    interior_socket: 'Inside top tool bay for socket trays, impact guns, or telemetry kits',
    slot_1: 'Inside upper sliding drawer for precision hand tools and calipers',
    slot_2: 'Right side mount for spray cans, magnetic parts trays, or wheel nut sockets'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'scuderia_red',
      options: ['scuderia_red', 'apex_cobalt', 'carbon_stealth']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.76,
      max: 1.14,
      step: 0.06
    },
    hasSideRack: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Scuderia Pit Roll-Cab',
      values: { colorway: 'scuderia_red', accentColor: '', cabinetWidth: 0.92, hasSideRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trackside Chest',
      values: { colorway: 'apex_cobalt', accentColor: '', cabinetWidth: 0.76, hasSideRack: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Team Pit Cabinet',
      values: { colorway: 'scuderia_red', accentColor: '#FFCA3A', cabinetWidth: 1.14, hasSideRack: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Pit-Stop Service',
      values: { colorway: 'carbon_stealth', accentColor: '#00E5FF', cabinetWidth: 0.96, hasSideRack: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Carbon Stealth Cab',
      values: { colorway: 'carbon_stealth', accentColor: '#FF9E2C', cabinetWidth: 1.06, hasSideRack: false, openAmount: 0.35, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'pneumatic_impact_wrench',
    'racing_tire_stack_rack',
    'pit_lane_fuel_rig',
    'hydraulic_racing_floor_jack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeStrutBetween, buildTelescopingPiston,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['scuderia_red', 'apex_cobalt', 'carbon_stealth'], 'scuderia_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.76, 1.14, 0.92);
  const hasSideRack = options.hasSideRack !== undefined ? Boolean(options.hasSideRack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, hasSideRack, openAmount, nightMode, scale: scaleVal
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
    scuderia_red:   { body: '#C92A35', dark: '#272B33', trim: '#C6D0DA', accent: '#F4C430', rubber: '#22252A', led: '#00E5FF', canA: '#2F6FD6', canB: '#E07A2B' },
    apex_cobalt:    { body: '#2359B8', dark: '#242933', trim: '#D0D9E2', accent: '#FF5C39', rubber: '#1F2329', led: '#00E5FF', canA: '#C93B4B', canB: '#F2B83B' },
    carbon_stealth: { body: '#363C46', dark: '#1E2229', trim: '#B8C4D0', accent: '#E03E4E', rubber: '#181B20', led: '#FF9E2C', canA: '#3B8C5A', canB: '#D4A24C' }
  };
  const pal = PALETTES[colorway] || PALETTES.scuderia_red;
  const ledHex = resolveHex(accentColor, pal.led);
  const stripeHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const cabW = cabinetWidth * S;
  const cabD = 0.54 * S;
  const casterH = 0.12 * S;
  const rCaster = 0.044 * S;
  const lowerH = 0.66 * S;
  const upperH = 0.16 * S;
  const bodyH = lowerH + upperH;
  const lidH = 0.13 * S;
  const lidArchH = 0.036 * S;
  const lidHingeY = casterH + bodyH;
  const lidHingeZ = -cabD * 0.5 + 0.016 * S;
  const bayBorder = 0.042 * S;
  const bayInnerW = cabW - bayBorder * 2;
  const bayInnerH = lowerH - bayBorder * 2;
  const drawerD = 0.40 * S;
  const drawerStroke = 0.28 * S;
  const L = strictLayout({
    S, cabW, cabD, casterH, rCaster, lowerH, upperH, bodyH,
    lidH, lidArchH, lidHingeY, lidHingeZ, bayBorder, bayInnerW, bayInnerH,
    drawerD, drawerStroke, hasSideRack
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const matBody = makeMat('mat_cab_body', 'primary_surface', {
    color: pal.body, roughness: 0.34, metalness: 0.40, hdrMetalness: 0.72,
    hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.14, weathering: 'subtle'
  });
  const matDark = makeMat('mat_cab_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.58, metalness: 0.26, hdrMetalness: 0.48,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_cab_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
  });
  const matAccent = makeMat('mat_cab_accent', 'cloth_accent', {
    color: stripeHex, roughness: 0.38, metalness: 0.14
  });
  const matRubber = makeMat('mat_cab_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matTire = makeMat('mat_cab_tire', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_y'
  });
  const matCanA = makeMat('mat_cab_can_a', 'secondary_trim', {
    color: pal.canA, roughness: 0.36, metalness: 0.24
  });
  const matCanB = makeMat('mat_cab_can_b', 'secondary_trim', {
    color: pal.canB, roughness: 0.36, metalness: 0.24
  });
  const matLed = makeMat('mat_cab_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.scuderia_red;
    const lHex = rHex(applied.accentColor, p.led);
    const sHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_cab_body) matByName.mat_cab_body.color.set(p.body);
    if (matByName.mat_cab_dark) matByName.mat_cab_dark.color.set(p.dark);
    if (matByName.mat_cab_trim) matByName.mat_cab_trim.color.set(p.trim);
    if (matByName.mat_cab_accent) matByName.mat_cab_accent.color.set(sHex);
    if (matByName.mat_cab_rubber) matByName.mat_cab_rubber.color.set(p.rubber);
    if (matByName.mat_cab_tire) matByName.mat_cab_tire.color.set(p.rubber);
    if (matByName.mat_cab_can_a) matByName.mat_cab_can_a.color.set(p.canA);
    if (matByName.mat_cab_can_b) matByName.mat_cab_can_b.color.set(p.canB);
    if (matByName.mat_cab_led) {
      matByName.mat_cab_led.color.set(lHex);
      setDayEmissive(matByName.mat_cab_led, lHex, 0.18);
      setNightEmissive(matByName.mat_cab_led, lHex, 1.45);
    }
  });

  const lowerGeo = makeRecessedPanel(L.cabW, L.lowerH, L.cabD, L.bayBorder, L.drawerD + 0.04 * S, 0.016 * S, { upAxis: '+z' });
  const lowerMesh = markNamedPart(makeMesh('cabinet_lower_body', lowerGeo, matBody));
  lowerMesh.position.set(0, L.casterH + L.lowerH * 0.5, 0);
  animGroup.add(lowerMesh);
  lowerGeo.dispose();

  const upperGeo = makeRecessedPanel(L.cabW - 0.012 * S, L.upperH, L.cabD - 0.012 * S, 0.036 * S, L.upperH * 0.78, 0.012 * S, { upAxis: '+y' });
  const upperMesh = markNamedPart(makeMesh('cabinet_upper_bay', upperGeo, matDark));
  upperMesh.position.set(0, L.casterH + L.lowerH + L.upperH * 0.5, 0);
  animGroup.add(upperMesh);
  upperGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.014 * S, 0.022 * S, L.cabD + 0.014 * S, 0.008 * S, 2, smooth));
  const collarMesh = makeMesh('cabinet_waist_trim', collarGeo, matTrim);
  collarMesh.position.set(0, L.casterH + L.lowerH, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const bumperGeo = makeRoundedBox(0.036 * S, L.lowerH - 0.02 * S, 0.036 * S, 0.012 * S, 2, smooth);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`cabinet_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.cabW * 0.5 - 0.006 * S), L.casterH + L.lowerH * 0.5, sz * (L.cabD * 0.5 - 0.006 * S));
      animGroup.add(bumper);
    }
  }
  bumperGeo.dispose();

  const casterPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.016 * S, 0.088 * S, 0.004 * S, 1, 2.8));
  const casterForkGeo = makeRoundedBox(0.012 * S, L.casterH - L.rCaster - 0.010 * S, 0.044 * S, 0.004 * S, 1, 2.6);
  const casterTireGeo = makeLatheProfile([
    [0, -0.022 * S], [L.rCaster * 0.82, -0.022 * S], [L.rCaster, -0.016 * S],
    [L.rCaster, 0.016 * S], [L.rCaster * 0.82, 0.022 * S], [0, 0.022 * S]
  ], 16);
  const casterHubGeo = makeLatheProfile([
    [0, -0.025 * S], [L.rCaster * 0.54, -0.025 * S], [L.rCaster * 0.54, 0.025 * S], [0, 0.025 * S]
  ], 12);
  const brakeTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.012 * S, 0.034 * S, 0.004 * S, 1, 2.6));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.cabW * 0.5 - 0.088 * S);
      const cz = sz * (L.cabD * 0.5 - 0.088 * S);

      const plate = makeMesh(`caster_plate_${tag}`, casterPlateGeo, matTrim);
      plate.position.set(cx, L.casterH - 0.006 * S, cz);
      animGroup.add(plate);

      for (const fx of [-1, 1]) {
        const fork = makeMesh(`caster_fork_${tag}_${fx > 0 ? 'a' : 'b'}`, casterForkGeo, matDark);
        fork.position.set(cx + fx * 0.028 * S, L.rCaster + (L.casterH - L.rCaster) * 0.5 - 0.006 * S, cz);
        animGroup.add(fork);
      }

      const tire = markNamedPart(makeMesh(`caster_wheel_${tag}`, casterTireGeo, matTire));
      tire.rotation.z = Math.PI * 0.5;
      tire.position.set(cx, L.rCaster, cz);
      animGroup.add(tire);

      const hub = makeMesh(`caster_hub_${tag}`, casterHubGeo, matAccent);
      hub.rotation.z = Math.PI * 0.5;
      hub.position.set(cx, L.rCaster, cz);
      animGroup.add(hub);

      if (sz > 0) {
        const brake = makeMesh(`caster_brake_${tag}`, brakeTabGeo, matAccent);
        brake.position.set(cx, L.rCaster * 1.48, cz + 0.034 * S);
        brake.rotation.x = 0.28;
        animGroup.add(brake);
      }
    }
  }
  casterPlateGeo.dispose(); casterForkGeo.dispose(); casterTireGeo.dispose(); casterHubGeo.dispose(); brakeTabGeo.dispose();

  const foamY = L.casterH + L.lowerH + L.upperH * 0.28;
  const foamMatGeo = makeRoundedBox(L.cabW - 0.092 * S, 0.022 * S, L.cabD - 0.092 * S, 0.006 * S, 1, 2.6);
  const foamMat = makeMesh('upper_bay_foam_liner', foamMatGeo, matRubber);
  foamMat.position.set(0, foamY, 0);
  animGroup.add(foamMat);
  foamMatGeo.dispose();

  const wrenchShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.016 * S, 0.024 * S, 0.006 * S, 1, 2.6));
  const wrenchHeadGeo = makeLatheProfile([[0, -0.011 * S], [0.026 * S, -0.011 * S], [0.026 * S, 0.011 * S], [0, 0.011 * S]], 12);
  const wrenchGripGeo = makeRoundedBox(0.10 * S, 0.024 * S, 0.032 * S, 0.008 * S, 2, smooth);
  const torqueWrench = markNamedPart(makeMesh('tool_torque_wrench', wrenchShaftGeo, matTrim));
  torqueWrench.position.set(-0.08 * S, foamY + 0.018 * S, 0.08 * S);
  torqueWrench.rotation.y = 0.06;
  const torqueHead = makeMesh('tool_torque_head', wrenchHeadGeo, matTrim);
  torqueHead.position.set(-0.23 * S, foamY + 0.019 * S, 0.071 * S);
  const torqueGrip = makeMesh('tool_torque_grip', wrenchGripGeo, matAccent);
  torqueGrip.position.set(0.06 * S, foamY + 0.021 * S, 0.088 * S);
  torqueGrip.rotation.y = 0.06;
  animGroup.add(torqueWrench, torqueHead, torqueGrip);
  wrenchShaftGeo.dispose(); wrenchHeadGeo.dispose(); wrenchGripGeo.dispose();

  const socketRailGeo = makeRoundedBox(0.28 * S, 0.012 * S, 0.022 * S, 0.004 * S, 1, 2.6);
  const socketRail = makeMesh('tool_socket_rail', socketRailGeo, matDark);
  socketRail.position.set(-0.10 * S, foamY + 0.016 * S, -0.07 * S);
  animGroup.add(socketRail);
  socketRailGeo.dispose();
  for (let si = 0; si < 5; si++) {
    const rSock = (0.012 + si * 0.0022) * S;
    const hSock = (0.032 + si * 0.004) * S;
    const sGeo = makeLatheProfile([[0, 0], [rSock, 0], [rSock, hSock], [0, hSock]], 10);
    const sock = makeMesh(`tool_socket_${si + 1}`, sGeo, matTrim);
    sock.position.set((-0.21 + si * 0.054) * S, foamY + 0.020 * S, -0.07 * S);
    animGroup.add(sock);
    sGeo.dispose();
  }

  const impactBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.062 * S, 0.068 * S, 0.016 * S, 2, smooth));
  const impactGripGeo = makeRoundedBox(0.044 * S, 0.036 * S, 0.088 * S, 0.010 * S, 2, smooth);
  const impactNoseGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.018 * S, 0.048 * S], [0, 0.048 * S]], 10);
  const impactBody = markNamedPart(makeMesh('tool_impact_gun', impactBodyGeo, matBody));
  impactBody.position.set(0.20 * S, foamY + 0.038 * S, -0.02 * S);
  impactBody.rotation.y = -0.22;
  const impactGrip = makeMesh('tool_impact_grip', impactGripGeo, matRubber);
  impactGrip.position.set(0.21 * S, foamY + 0.026 * S, 0.045 * S);
  impactGrip.rotation.y = -0.22;
  const impactNose = makeMesh('tool_impact_nose', impactNoseGeo, matTrim);
  impactNose.rotation.z = -Math.PI * 0.5;
  impactNose.position.set(0.26 * S, foamY + 0.038 * S, -0.032 * S);
  animGroup.add(impactBody, impactGrip, impactNose);
  impactBodyGeo.dispose(); impactGripGeo.dispose(); impactNoseGeo.dispose();

  const drawerW = L.bayInnerW - 0.016 * S;
  const drawerSpecs = [
    { name: 'top', h: 0.095 * S, slideFrac: 1.0, hasTools: true },
    { name: 'mid', h: 0.115 * S, slideFrac: 0.55, hasTools: true },
    { name: 'low', h: 0.135 * S, slideFrac: 0.0, hasTools: false },
    { name: 'deep', h: 0.185 * S, slideFrac: 0.0, hasTools: false }
  ];
  const totalDrawerH = drawerSpecs.reduce((acc, d) => acc + d.h, 0);
  const gapY = (L.bayInnerH - totalDrawerH) / (drawerSpecs.length + 1);
  let cursorY = L.casterH + L.lowerH - L.bayBorder - gapY;
  let drawerTopOff = animGroup;
  let deepDrawerFrontMesh = null;

  for (const spec of drawerSpecs) {
    const centerY = cursorY - spec.h * 0.5;
    cursorY -= spec.h + gapY;
    const frontZ = L.cabD * 0.5 - 0.008 * S;

    let host = animGroup;
    let localY = centerY;
    let localFrontZ = frontZ;

    if (spec.slideFrac > 0) {
      const maxSlide = L.drawerStroke * (spec.name === 'top' ? 1.0 : 0.72);
      const dPivot = markNamedPart(mountPivotAtLocal(`drawer_${spec.name}_pivot`, animGroup, [0, centerY, frontZ], {
        role: 'drawer_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, maxSlide] },
        defaultOpenRatio: openAmount
      }));
      const dOff = makeOffsetGroup(dPivot, `drawer_${spec.name}_offset`, { pos: [0, 0, openAmount * L.drawerStroke * spec.slideFrac] });
      if (spec.name === 'top') drawerTopOff = dOff;
      host = dOff;
      localY = 0;
      localFrontZ = 0;

      const dBoxGeo = makeRecessedPanel(drawerW - 0.012 * S, spec.h - 0.008 * S, L.drawerD, 0.018 * S, spec.h * 0.74, 0.005 * S, { upAxis: '+y' });
      const dBox = makeMesh(`drawer_${spec.name}_box`, dBoxGeo, matDark);
      dBox.position.set(0, localY, localFrontZ - L.drawerD * 0.5);
      host.add(dBox);
      dBoxGeo.dispose();

      if (spec.hasTools) {
        const linerGeo = makeRoundedBox(drawerW - 0.056 * S, 0.012 * S, L.drawerD - 0.044 * S, 0.003 * S, 1, 2.6);
        const liner = makeMesh(`drawer_${spec.name}_liner`, linerGeo, matRubber);
        liner.position.set(0, localY - spec.h * 0.24, localFrontZ - L.drawerD * 0.5);
        host.add(liner);
        linerGeo.dispose();

        const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.6));
        for (const [ti, tz] of [[-0.10, -0.10], [0.02, -0.18], [0.10, -0.26]]) {
          const tool = makeMesh(`drawer_${spec.name}_tool_${Math.round((ti + 0.2) * 10)}`, barGeo, matTrim);
          tool.position.set(ti * S, localY - spec.h * 0.14, localFrontZ + tz * S);
          tool.rotation.y = ti * 0.4;
          host.add(tool);
        }
        barGeo.dispose();
      }
    }

    const frontGeo = bakeConvexEdgeHighlight(makeRoundedBox(drawerW, spec.h, 0.024 * S, 0.008 * S, 2, smooth));
    const frontMesh = markNamedPart(makeMesh(`drawer_${spec.name}_front`, frontGeo, matBody));
    frontMesh.position.set(0, localY, localFrontZ + 0.010 * S);
    host.add(frontMesh);
    frontGeo.dispose();
    if (spec.name === 'deep') deepDrawerFrontMesh = frontMesh;

    const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(drawerW - 0.048 * S, 0.020 * S, 0.022 * S, 0.006 * S, 1, 2.6));
    const pullMesh = makeMesh(`drawer_${spec.name}_pull`, pullGeo, matTrim);
    pullMesh.position.set(0, localY + spec.h * 0.30, localFrontZ + 0.028 * S);
    host.add(pullMesh);
    pullGeo.dispose();

    const capGeo = makeRoundedBox(0.018 * S, 0.022 * S, 0.024 * S, 0.004 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
      const cap = makeMesh(`drawer_${spec.name}_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matRubber);
      cap.position.set(sx * (drawerW * 0.5 - 0.022 * S), localY + spec.h * 0.30, localFrontZ + 0.028 * S);
      host.add(cap);
    }
    capGeo.dispose();
  }

  const keyLockGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.016 * S], [0, 0.016 * S]], 12);
  const keyLock = makeMesh('cabinet_central_lock', keyLockGeo, matTrim);
  keyLock.rotation.x = Math.PI * 0.5;
  keyLock.position.set(L.cabW * 0.5 - 0.022 * S, L.casterH + L.lowerH - 0.022 * S, L.cabD * 0.5 + 0.004 * S);
  animGroup.add(keyLock);
  keyLockGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.cabW, L.cabW * 0.96, L.lidH * 0.72, L.cabD, L.cabD * 0.94, L.lidArchH, {
    hollow: true, wallThickness: 0.028 * S
  });
  const lidMesh = markNamedPart(makeMesh('cabinet_top_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.36, L.cabD * 0.5 - 0.016 * S);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const stripeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.010 * S, L.cabD * 0.86, 0.004 * S, 1, 2.6));
  for (const [si, sx] of [[1, -0.052 * S], [2, 0.052 * S]]) {
    const stripe = makeMesh(`lid_racing_stripe_${si}`, stripeGeo, matAccent);
    stripe.position.set(sx, L.lidH * 0.72 + L.lidArchH + 0.004 * S, L.cabD * 0.5 - 0.016 * S);
    lidOffset.add(stripe);
  }
  stripeGeo.dispose();

  const lidPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.54, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.6));
  const lidPull = makeMesh('lid_front_handle', lidPullGeo, matTrim);
  lidPull.position.set(0, L.lidH * 0.24, L.cabD - 0.006 * S);
  lidOffset.add(lidPull);
  lidPullGeo.dispose();

  const ledBarGeo = makeRoundedBox(L.cabW * 0.62, 0.014 * S, 0.018 * S, 0.005 * S, 1, 2.6);
  const ledBar = markNamedPart(makeMesh('lid_worklight_strip', ledBarGeo, matLed, false));
  ledBar.position.set(0, L.lidH * 0.64, L.cabD * 0.16);
  lidOffset.add(ledBar);
  ledBarGeo.dispose();

  const hingeGeo = makeLatheProfile([[0, -0.032 * S], [0.012 * S, -0.032 * S], [0.012 * S, 0.032 * S], [0, 0.032 * S]], 10);
  for (const sx of [-1, 1]) {
    const hinge = makeMesh(`lid_rear_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matTrim);
    hinge.rotation.z = Math.PI * 0.5;
    hinge.position.set(sx * (L.cabW * 0.34), L.lidHingeY, -L.cabD * 0.5 - 0.006 * S);
    animGroup.add(hinge);

    buildTelescopingPiston(
      `lid_gas_strut_${sx > 0 ? 'l' : 'r'}`,
      animGroup,
      [sx * (L.cabW * 0.5 - 0.052 * S), L.lidHingeY - 0.048 * S, L.lidHingeZ + L.cabD * 0.34],
      lidOffset,
      [sx * (L.cabW * 0.5 - 0.052 * S), L.lidH * 0.34, L.cabD * 0.42],
      [0.009 * S, 0.0055 * S],
      { cylinder: matDark, rod: matTrim },
      { maxExtensionMeters: 0.36 * S, embed: 0.008 * S }
    );
  }
  hingeGeo.dispose();

  const handleX = L.cabW * 0.5;
  const handleY = L.casterH + L.lowerH - 0.075 * S;
  const handleZSpan = L.cabD * 0.36;
  makeStrutBetween('push_handle_mount_f', [handleX - 0.012 * S, handleY, handleZSpan], [handleX + 0.068 * S, handleY, handleZSpan], 0.013 * S, matDark, { parent: animGroup });
  makeStrutBetween('push_handle_mount_b', [handleX - 0.012 * S, handleY, -handleZSpan], [handleX + 0.068 * S, handleY, -handleZSpan], 0.013 * S, matDark, { parent: animGroup });
  makeStrutBetween('push_handle_bar', [handleX + 0.068 * S, handleY, -handleZSpan - 0.014 * S], [handleX + 0.068 * S, handleY, handleZSpan + 0.014 * S], 0.016 * S, matTrim, { parent: animGroup });

  if (hasSideRack) {
    const rackX = -L.cabW * 0.5 - 0.062 * S;
    const rackY = L.casterH + L.lowerH * 0.72;
    const caddyGeo = makeRecessedPanel(0.118 * S, 0.095 * S, L.cabD * 0.68, 0.012 * S, 0.074 * S, 0.006 * S, { upAxis: '+y' });
    const caddy = markNamedPart(makeMesh('side_tool_caddy', caddyGeo, matDark));
    caddy.position.set(rackX, rackY, 0);
    animGroup.add(caddy);
    caddyGeo.dispose();

    const bracketGeo = makeRoundedBox(0.022 * S, 0.14 * S, 0.032 * S, 0.005 * S, 1, 2.6);
    for (const sz of [-1, 1]) {
      const brk = makeMesh(`side_caddy_bracket_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matTrim);
      brk.position.set(-L.cabW * 0.5 - 0.006 * S, rackY - 0.035 * S, sz * (L.cabD * 0.24));
      animGroup.add(brk);
    }
    bracketGeo.dispose();

    const rCan = 0.032 * S;
    const canGeo = makeLatheProfile([
      [0, 0], [rCan, 0], [rCan, 0.145 * S], [rCan * 0.76, 0.168 * S],
      [rCan * 0.42, 0.172 * S], [rCan * 0.42, 0.195 * S], [0, 0.195 * S]
    ], 12);
    const canA = makeMesh('side_aerosol_can_1', canGeo, matCanA);
    canA.position.set(rackX, rackY - 0.024 * S, -0.075 * S);
    const canB = makeMesh('side_aerosol_can_2', canGeo, matCanB);
    canB.position.set(rackX, rackY - 0.024 * S, 0.015 * S);
    animGroup.add(canA, canB);
    canGeo.dispose();

    const pwrStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.048 * S, 0.20 * S, 0.006 * S, 1, 2.6));
    const pwrStrip = makeMesh('side_power_strip', pwrStripGeo, matDark);
    pwrStrip.position.set(-L.cabW * 0.5 - 0.014 * S, L.casterH + L.lowerH * 0.34, 0);
    animGroup.add(pwrStrip);
    pwrStripGeo.dispose();

    const pwrLedGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    for (const [li, lz] of [[1, -0.05 * S], [2, 0.05 * S]]) {
      const pLed = makeMesh(`side_power_led_${li}`, pwrLedGeo, matLed, false);
      pLed.position.set(-L.cabW * 0.5 - 0.030 * S, L.casterH + L.lowerH * 0.34, lz);
      animGroup.add(pLed);
    }
    pwrLedGeo.dispose();
  }

  const rearPanelGeo = makeRecessedPanel(L.cabW * 0.74, L.lowerH * 0.72, 0.022 * S, 0.028 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' });
  const rearPanel = markNamedPart(makeMesh('cabinet_rear_service_panel', rearPanelGeo, matDark));
  rearPanel.rotation.y = Math.PI;
  rearPanel.position.set(0, L.casterH + L.lowerH * 0.5, -L.cabD * 0.5 - 0.006 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const ventSlatGeo = makeRoundedBox(L.cabW * 0.52, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.6);
  for (let vi = 0; vi < 4; vi++) {
    const slat = makeMesh(`rear_vent_slat_${vi + 1}`, ventSlatGeo, matTrim);
    slat.position.set(0, L.casterH + L.lowerH * 0.24 + vi * 0.038 * S, -L.cabD * 0.5 - 0.014 * S);
    slat.rotation.x = 0.25;
    animGroup.add(slat);
  }
  ventSlatGeo.dispose();

  const cordHookGeo = makeRoundedBox(0.024 * S, 0.068 * S, 0.044 * S, 0.006 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    const hook = makeMesh(`rear_cord_hook_${sx > 0 ? 'l' : 'r'}`, cordHookGeo, matRubber);
    hook.position.set(sx * (L.cabW * 0.24), L.casterH + L.lowerH * 0.68, -L.cabD * 0.5 - 0.022 * S);
    animGroup.add(hook);
  }
  cordHookGeo.dispose();

  const matTeamDecal = makeCanvasDecal('mat_cab_team_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2229';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F4C430';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    const sq = 16;
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 14; c++) {
        ctx2d.fillStyle = (r + c) % 2 === 0 ? '#FFFFFF' : '#1E2229';
        ctx2d.fillRect(24 + c * sq, 22 + r * sq, sq, sq);
      }
    }
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('APEX PIT-07', w * 0.5, h * 0.66, w - 56);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.18 });

  if (deepDrawerFrontMesh) {
    mountSurfaceDecal('cabinet_front_racing_badge', deepDrawerFrontMesh, matTeamDecal, [0.28 * S, 0.115 * S], {
      face: '+z',
      offsetUV: [0, -0.012 * S],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  const matRearSpecDecal = makeCanvasDecal('mat_cab_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F4C430';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PIT-CREW SPEC', w * 0.5, h * 0.36, w - 40);
    ctx2d.fillStyle = '#CBD5E1';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('MAX LOAD 450 KG', w * 0.5, h * 0.68, w - 40);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.20 });

  mountSurfaceDecal('cabinet_rear_spec_plate', rearPanel, matRearSpecDecal, [0.24 * S, 0.105 * S], {
    face: '-z',
    offsetUV: [0, 0.11 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  addSocket('top_stack', lidOffset, [0, L.lidH * 0.72 + L.lidArchH + 0.008 * S, L.cabD * 0.5 - 0.016 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('interior_socket', animGroup, [0, L.casterH + L.lowerH + L.upperH * 0.45, 0], [0, 0, 0], {
    accepts: ['pickup', 'tool', 'prop_small']
  });
  addSocket('slot_1', drawerTopOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['tool', 'pickup']
  });
  addSocket('slot_2', animGroup, [-(L.cabW * 0.5 + (hasSideRack ? 0.062 : 0.018) * S), L.casterH + L.lowerH * 0.78, 0.08 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_racing_cabinet_main',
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