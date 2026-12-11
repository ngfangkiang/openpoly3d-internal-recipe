// Asset: jobsite_gang_box | Pack: construction | OpenPoly3D V1.0 Recipe
// Industrial steel jobsite tool chest with hollow cavity, telescoping gas struts, padlock housings, & swappable skid/caster base.
// Rig: hinge_mechanism (lid_pivot + coupled gas-spring look_at_pair pistons).

export const meta = {
  id: 'jobsite_gang_box',
  name: 'Jobsite Gang Box',
  pack: 'construction',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'tool_storage', 'customizable_colorway'],
  sceneTags: ['construction', 'jobsite', 'gang_box', 'toolbox', 'industrial', 'storage', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of hollow chest cavity for storing equipment or pickups',
    slot_1: 'Left interior storage bay for handheld tools or consumables',
    slot_2: 'Right interior storage bay for power tools or safety gear',
    top_stack: 'Center of closed lid worktop for stacking blueprints, coffee mugs, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'knaack_tan',
      options: ['knaack_tan', 'safety_yellow', 'crimson_heavy', 'slate_industrial']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.22,
      min: 0.90,
      max: 1.50,
      step: 0.05
    },
    mobilityBase: {
      type: 'select',
      group: 'structure',
      default: 'forklift_skids',
      options: ['forklift_skids', 'heavy_casters']
    },
    hasToolLoadout: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Tan 48" Chest',
      values: { colorway: 'knaack_tan', accentColor: '', boxWidth: 1.22, mobilityBase: 'forklift_skids', hasToolLoadout: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty Vault',
      values: { colorway: 'slate_industrial', accentColor: '', boxWidth: 0.90, mobilityBase: 'forklift_skids', hasToolLoadout: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Rolling Master 60" Chest',
      values: { colorway: 'safety_yellow', accentColor: '', boxWidth: 1.50, mobilityBase: 'heavy_casters', hasToolLoadout: true, openAmount: 0.65, nightMode: false }
    },
    night_or_state: {
      label: 'Night-Shift Lit Chest',
      values: { colorway: 'crimson_heavy', accentColor: '#FF9E2C', boxWidth: 1.25, mobilityBase: 'heavy_casters', hasToolLoadout: true, openAmount: 0.55, nightMode: true }
    },
    alt_silhouette: {
      label: 'Mobile Empty Utility Box',
      values: { colorway: 'safety_yellow', accentColor: '#00E5FF', boxWidth: 1.10, mobilityBase: 'heavy_casters', hasToolLoadout: false, openAmount: 0.35, nightMode: false }
    }
  },
  relatedAssets: [
    'portable_jobsite_generator',
    'folding_sawhorse_pair',
    'construction_traffic_barrier',
    'industrial_cable_reel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, buildTelescopingPiston,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['knaack_tan', 'safety_yellow', 'crimson_heavy', 'slate_industrial'], 'knaack_tan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.90, 1.50, 1.22);
  const mobilityBase = pick(options.mobilityBase, ['forklift_skids', 'heavy_casters'], 'forklift_skids');
  const hasToolLoadout = options.hasToolLoadout !== undefined ? Boolean(options.hasToolLoadout) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, boxWidth, mobilityBase, hasToolLoadout, openAmount, nightMode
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
    knaack_tan:       { body: '#C89B5B', trim: '#2E333B', steel: '#B8C4D0', brass: '#D4A24C', rubber: '#262A30', accent: '#FF9E2C', toolPrimary: '#E8A825', cord: '#F06A24' },
    safety_yellow:    { body: '#E6AE24', trim: '#292E36', steel: '#BCC8D4', brass: '#D9A74A', rubber: '#22262C', accent: '#00E5FF', toolPrimary: '#D93B3B', cord: '#2F6FD6' },
    crimson_heavy:    { body: '#B8323B', trim: '#2B3038', steel: '#B4C0CC', brass: '#D4A24C', rubber: '#23272D', accent: '#FF9E2C', toolPrimary: '#E6AE24', cord: '#F29F38' },
    slate_industrial: { body: '#4E5866', trim: '#252A32', steel: '#C0CCD8', brass: '#D4A24C', rubber: '#1F2329', accent: '#00E5FF', toolPrimary: '#E8A825', cord: '#F06A24' }
  };
  const pal = PALETTES[colorway] || PALETTES.knaack_tan;
  const ledHex = resolveHex(accentColor, pal.accent);

  const smooth = roleProfile.smoothness || 2.55;
  const bodyW = boxWidth;
  const bodyD = 0.62;
  const bodyH = 0.56;
  const wallT = 0.036;
  const cavityDepth = bodyH * 0.84;
  const skidH = mobilityBase === 'heavy_casters' ? 0.145 : 0.095;
  const lidH = 0.095;
  const lidW = bodyW + 0.024;
  const lidD = bodyD + 0.024;
  const lidHingeY = skidH + bodyH;
  const lidHingeZ = -bodyD * 0.5;
  const cavityFloorY = skidH + (bodyH - cavityDepth);
  const innerHalfW = bodyW * 0.5 - wallT - 0.012;
  const innerHalfD = bodyD * 0.5 - wallT - 0.012;
  const rCaster = 0.056;

  const L = strictLayout({
    bodyW, bodyD, bodyH, wallT, cavityDepth, skidH,
    lidH, lidW, lidD, lidHingeY, lidHingeZ,
    cavityFloorY, innerHalfW, innerHalfD, rCaster
  });

  const matBody = makeMat('mat_gangbox_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.28, hdrMetalness: 0.46,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_gangbox_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.42, hdrMetalness: 0.66,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_gangbox_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_gangbox_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_gangbox_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matWood = makeMat('mat_tool_wood', 'wood_natural', {
    color: '#9C6B3F', roughness: 0.74, metalness: 0.02
  });
  const matToolBody = makeMat('mat_tool_primary', 'cloth_accent', {
    color: pal.toolPrimary, roughness: 0.42, metalness: 0.10
  });
  const matCord = makeMat('mat_tool_cord', 'cloth_accent', {
    color: pal.cord, roughness: 0.54, metalness: 0.04
  });
  const matPaper = makeMat('mat_blueprint_paper', 'stone_mineral', {
    color: '#E6F0F8', roughness: 0.86, metalness: 0.0
  });
  const matLed = makeMat('mat_gangbox_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matWorkLight = makeMat('mat_underlid_light', 'emissive_core', {
    color: '#FFF6E5', roughness: 0.14, metalness: 0.08,
    emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.55 : 0.16,
    dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.16,
    nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.55
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.knaack_tan;
    const lHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_gangbox_body) matByName.mat_gangbox_body.color.set(p.body);
    if (matByName.mat_gangbox_trim) matByName.mat_gangbox_trim.color.set(p.trim);
    if (matByName.mat_gangbox_steel) matByName.mat_gangbox_steel.color.set(p.steel);
    if (matByName.mat_gangbox_brass) matByName.mat_gangbox_brass.color.set(p.brass);
    if (matByName.mat_gangbox_rubber) matByName.mat_gangbox_rubber.color.set(p.rubber);
    if (matByName.mat_tool_primary) matByName.mat_tool_primary.color.set(p.toolPrimary);
    if (matByName.mat_tool_cord) matByName.mat_tool_cord.color.set(p.cord);
    if (matByName.mat_gangbox_led) {
      matByName.mat_gangbox_led.color.set(lHex);
      setDayEmissive(matByName.mat_gangbox_led, lHex, 0.24);
      setNightEmissive(matByName.mat_gangbox_led, lHex, 1.45);
    }
    if (matByName.mat_underlid_light) {
      setDayEmissive(matByName.mat_underlid_light, '#FFF6E5', 0.16);
      setNightEmissive(matByName.mat_underlid_light, '#FFF6E5', 1.55);
    }
  });

  // 1. Mobility Base: Forklift Skids vs Heavy Swivel Casters
  if (mobilityBase === 'forklift_skids') {
    const skidX = L.bodyW * 0.5 - 0.12;
    const skidGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.11, L.skidH - 0.012, L.bodyD - 0.02, 0.018, 0.026, 0.006, { face: '+x' }));
    const skidPadGeo = makeRoundedBox(0.118, 0.014, L.bodyD - 0.03, 0.004, 1, smooth);
    const crossTieGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.24, 0.024, 0.065, 0.005, 1, smooth));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const skid = markNamedPart(makeMesh(`forklift_skid_${tag}`, skidGeo, matTrim));
      skid.position.set(sx * skidX, 0.012 + (L.skidH - 0.012) * 0.5, 0);
      if (sx < 0) skid.rotation.y = Math.PI;
      animGroup.add(skid);

      const pad = makeMesh(`skid_pad_${tag}`, skidPadGeo, matRubber);
      pad.position.set(sx * skidX, 0.007, 0);
      animGroup.add(pad);
    }
    for (const sz of [-1, 1]) {
      const tie = makeMesh(`skid_crosstie_${sz > 0 ? 'f' : 'b'}`, crossTieGeo, matTrim);
      tie.position.set(0, L.skidH - 0.014, sz * (L.bodyD * 0.5 - 0.09));
      animGroup.add(tie);
    }
    skidGeo.dispose(); skidPadGeo.dispose(); crossTieGeo.dispose();
  } else {
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.04, 0.026, L.bodyD - 0.04, 0.006, 1, smooth));
    const rail = markNamedPart(makeMesh('caster_frame_rail', railGeo, matTrim));
    rail.position.set(0, L.skidH - 0.013, 0);
    animGroup.add(rail);
    railGeo.dispose();

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10, 0.012, 0.10, 0.003, 1, smooth));
    const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, 0.068, 0.048, 0.006, 1, smooth));
    const wheelGeo = makeLatheProfile([
      [0, -0.022], [L.rCaster * 0.88, -0.022], [L.rCaster, -0.016],
      [L.rCaster, 0.016], [L.rCaster * 0.88, 0.022], [0, 0.022]
    ], 16);
    const hubGeo = makeLatheProfile([
      [0, -0.025], [L.rCaster * 0.44, -0.025], [L.rCaster * 0.44, 0.025], [0, 0.025]
    ], 12);
    const brakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042, 0.012, 0.056, 0.003, 1, smooth));

    const cxOff = L.bodyW * 0.5 - 0.10;
    const czOff = L.bodyD * 0.5 - 0.095;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const plate = makeMesh(`caster_plate_${tag}`, plateGeo, matSteel);
        plate.position.set(sx * cxOff, L.skidH - 0.028, sz * czOff);
        animGroup.add(plate);

        const yoke = makeMesh(`caster_yoke_${tag}`, yokeGeo, matSteel);
        yoke.position.set(sx * cxOff, L.rCaster + 0.036, sz * czOff);
        animGroup.add(yoke);

        const wheel = makeMesh(`caster_wheel_${tag}`, wheelGeo, matRubber);
        wheel.rotation.z = Math.PI * 0.5;
        wheel.position.set(sx * cxOff, L.rCaster, sz * czOff);
        animGroup.add(wheel);

        const hub = makeMesh(`caster_hub_${tag}`, hubGeo, matSteel);
        hub.rotation.z = Math.PI * 0.5;
        hub.position.set(sx * cxOff, L.rCaster, sz * czOff);
        animGroup.add(hub);

        if (sz > 0) {
          const brake = makeMesh(`caster_brake_${tag}`, brakeGeo, matToolBody);
          brake.position.set(sx * cxOff, L.rCaster + 0.038, sz * czOff + 0.048);
          brake.rotation.x = 0.25;
          animGroup.add(brake);
        }
      }
    }
    plateGeo.dispose(); yokeGeo.dispose(); wheelGeo.dispose(); hubGeo.dispose(); brakeGeo.dispose();
  }

  // 2. Primary Hollow Steel Chest Body
  const bodyGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallT, L.cavityDepth, 0.014, { upAxis: '+y' })
  );
  const bodyMesh = markNamedPart(makeMesh('gangbox_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.skidH + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Rolled top gutter rim & structural reinforcement ribs
  const rimFrontBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.016, 0.024, 0.022, 0.005, 1, smooth));
  for (const sz of [-1, 1]) {
    const rim = makeMesh(`body_top_rim_${sz > 0 ? 'f' : 'b'}`, rimFrontBackGeo, matTrim);
    rim.position.set(0, L.lidHingeY - 0.014, sz * (L.bodyD * 0.5 + 0.004));
    animGroup.add(rim);
  }
  rimFrontBackGeo.dispose();

  const ribHorizGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.14, 0.022, 0.016, 0.005, 1, smooth));
  for (const sz of [-1, 1]) {
    for (const [rIdx, yFrac] of [[1, 0.24], [2, 0.56]]) {
      const rib = makeMesh(`body_rib_${sz > 0 ? 'f' : 'b'}_${rIdx}`, ribHorizGeo, matBody);
      rib.position.set(0, L.skidH + L.bodyH * yFrac, sz * (L.bodyD * 0.5 + 0.005));
      animGroup.add(rib);
    }
  }
  ribHorizGeo.dispose();

  // Corner armor guards + 1.5x dome rivets
  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, L.bodyH - 0.02, 0.036, 0.008, 1, smooth));
  const rRivet = 0.0085;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const guard = makeMesh(`corner_guard_${tag}`, cornerGuardGeo, matTrim);
      guard.position.set(sx * (L.bodyW * 0.5 - 0.008), L.skidH + L.bodyH * 0.5, sz * (L.bodyD * 0.5 - 0.008));
      animGroup.add(guard);

      for (const [rvIdx, ry] of [[1, 0.15], [2, 0.85]]) {
        const rivet = makeMesh(`corner_rivet_${tag}_${rvIdx}`, rivetGeo, matSteel);
        rivet.position.set(sx * (L.bodyW * 0.5 - 0.006), L.skidH + L.bodyH * ry, sz * (L.bodyD * 0.5 + 0.011));
        animGroup.add(rivet);
      }
    }
  }
  cornerGuardGeo.dispose(); rivetGeo.dispose();

  // 3. Front Recessed Padlock Housings ("Watchman" Anti-Pry Shrouds) + Padlocks + Telemetry LED
  const lockBoxW = 0.135;
  const lockBoxH = 0.155;
  const lockBoxD = 0.048;
  const lockBoxX = L.bodyW * 0.28;
  const lockBoxY = L.skidH + L.bodyH * 0.74;
  const lockBoxGeo = bakeConvexEdgeHighlight(makeRecessedPanel(lockBoxW, lockBoxH, lockBoxD, 0.018, 0.034, 0.006, { face: '+z' }));
  const padlockBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, 0.058, 0.024, 0.006, 1, smooth));
  const shackleGeo = makeTaperedTube([
    [-0.015, 0.022, 0], [-0.015, 0.048, 0], [0, 0.058, 0], [0.015, 0.048, 0], [0.015, 0.022, 0]
  ], 0.0055, 10, 8);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const housing = markNamedPart(makeMesh(`padlock_housing_${tag}`, lockBoxGeo, matTrim));
    housing.position.set(sx * lockBoxX, lockBoxY, L.bodyD * 0.5 + lockBoxD * 0.5 - 0.008);
    animGroup.add(housing);

    const padlock = makeMesh(`padlock_body_${tag}`, padlockBodyGeo, matBrass);
    padlock.position.set(sx * lockBoxX, lockBoxY - 0.016, L.bodyD * 0.5 + 0.016);
    animGroup.add(padlock);

    const shackle = makeMesh(`padlock_shackle_${tag}`, shackleGeo, matSteel);
    shackle.position.set(sx * lockBoxX, lockBoxY - 0.012, L.bodyD * 0.5 + 0.016);
    animGroup.add(shackle);
  }
  lockBoxGeo.dispose(); padlockBodyGeo.dispose(); shackleGeo.dispose();

  // Central smart-lock status bezel & glowing affordance LED
  const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105, 0.046, 0.018, 0.005, 1, smooth));
  const bezel = markNamedPart(makeMesh('status_bezel', bezelGeo, matTrim));
  bezel.position.set(0, L.skidH + L.bodyH * 0.77, L.bodyD * 0.5 + 0.008);
  animGroup.add(bezel);
  bezelGeo.dispose();

  const ledGeo = makeRoundedBox(0.058, 0.014, 0.012, 0.004, 1, 2.2);
  const ledMesh = markNamedPart(makeMesh('status_led', ledGeo, matLed, false));
  ledMesh.position.set(0, L.skidH + L.bodyH * 0.77, L.bodyD * 0.5 + 0.016);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  // 4. Side Recessed Carry Handles & Asymmetric Power Pass-Through Grommet (-X)
  const sidePocketGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.032, 0.115, 0.21, 0.016, 0.020, 0.005, { face: '+x' }));
  const bailGeo = makeTaperedTube([
    [0, 0.025, -0.072], [0.028, 0.018, -0.072], [0.032, -0.026, -0.062],
    [0.032, -0.026, 0.062], [0.028, 0.018, 0.072], [0, 0.025, 0.072]
  ], 0.0085, 14, 8);
  const gripSleeveGeo = makeRoundedBox(0.024, 0.024, 0.11, 0.008, 1, smooth);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const pocket = markNamedPart(makeMesh(`side_handle_pocket_${tag}`, sidePocketGeo, matTrim));
    pocket.position.set(sx * (L.bodyW * 0.5 + 0.006), L.skidH + L.bodyH * 0.62, 0);
    if (sx < 0) pocket.rotation.y = Math.PI;
    animGroup.add(pocket);

    const bail = makeMesh(`side_handle_bail_${tag}`, bailGeo, matSteel);
    bail.position.set(sx * (L.bodyW * 0.5 + 0.006), L.skidH + L.bodyH * 0.62, 0);
    if (sx < 0) bail.rotation.y = Math.PI;
    animGroup.add(bail);

    const sleeve = makeMesh(`side_handle_grip_${tag}`, gripSleeveGeo, matRubber);
    sleeve.position.set(sx * (L.bodyW * 0.5 + 0.038), L.skidH + L.bodyH * 0.62 - 0.026, 0);
    animGroup.add(sleeve);
  }
  sidePocketGeo.dispose(); bailGeo.dispose(); gripSleeveGeo.dispose();

  // Asymmetric cable pass-through grommet on right (-X) wall
  const grommetCollarGeo = makeLatheProfile([
    [0, 0], [0.042, 0], [0.042, 0.016], [0.032, 0.022], [0, 0.022]
  ], 14);
  const grommetCollar = markNamedPart(makeMesh('power_passthrough_grommet', grommetCollarGeo, matRubber));
  grommetCollar.rotation.z = Math.PI * 0.5;
  grommetCollar.position.set(-L.bodyW * 0.5, L.skidH + L.bodyH * 0.34, L.bodyD * 0.24);
  animGroup.add(grommetCollar);
  grommetCollarGeo.dispose();

  const grommetFlapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014, 0.064, 0.064, 0.005, 1, smooth));
  const grommetFlap = makeMesh('power_passthrough_flap', grommetFlapGeo, matBrass);
  grommetFlap.position.set(-L.bodyW * 0.5 - 0.022, L.skidH + L.bodyH * 0.34, L.bodyD * 0.24);
  animGroup.add(grommetFlap);
  grommetFlapGeo.dispose();

  // 5. Rear Piano Hinge Barrel & Cord-Wrap Cleats (back_34 polish)
  const knuckleCount = 7;
  const knuckleW = (L.bodyW - 0.14) / knuckleCount;
  const rPin = 0.014;
  const knuckleGeo = makeLatheProfile([
    [0, -knuckleW * 0.44], [rPin, -knuckleW * 0.44], [rPin, knuckleW * 0.44], [0, knuckleW * 0.44]
  ], 10);
  for (let i = 0; i < knuckleCount; i++) {
    const kx = -(L.bodyW - 0.14) * 0.5 + (i + 0.5) * knuckleW;
    const kn = makeMesh(`rear_hinge_knuckle_${i + 1}`, knuckleGeo, i % 2 === 0 ? matSteel : matTrim);
    kn.rotation.z = Math.PI * 0.5;
    kn.position.set(kx, L.lidHingeY, L.lidHingeZ - 0.008);
    animGroup.add(kn);
  }
  knuckleGeo.dispose();

  const cleatGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.016, 0], [0.016, 0], [0.016, 0.048], [0.032, 0.062], [0.018, 0.072],
    [-0.018, 0.072], [-0.032, 0.062], [-0.016, 0.048]
  ], 0.018, 0.004, { axis: 'z', cornerRadius: 0.004, bevelSegments: 1 }));
  for (const sx of [-1, 1]) {
    const cleat = makeMesh(`rear_cord_cleat_${sx > 0 ? 'l' : 'r'}`, cleatGeo, matTrim);
    cleat.position.set(sx * (L.bodyW * 0.26), L.skidH + L.bodyH * 0.36, -L.bodyD * 0.5 - 0.018);
    animGroup.add(cleat);
  }
  cleatGeo.dispose();

  // 6. Canvas Decals (Front Brand Plate, Caution Stencil & Rear Spec Plate)
  const matBrandDecal = makeCanvasDecal('mat_gangbox_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6AE24';
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 14, h);
      ctx2d.lineTo(x + 14 + 22, h - 20);
      ctx2d.lineTo(x + 22, h - 20);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#C8D2DC';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SITE-VAULT PRO', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = '#E6AE24';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('16-GAUGE HEAVY DUTY STEEL', w * 0.5, h * 0.66, w - 36);
  }, { width: 512, height: 160, roughness: 0.34, metalness: 0.22 });

  mountSurfaceDecal('gangbox_front_plate', bodyMesh, matBrandDecal, [Math.min(0.46, L.bodyW * 0.42), 0.145], {
    face: '+z',
    offsetUV: [0, -0.055],
    surfaceOffset: 0.0055,
    parent: animGroup
  });

  const matRearSpecDecal = makeCanvasDecal('mat_gangbox_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6AE24';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6AE24';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MAX LOAD 450 KG', w * 0.5, h * 0.36, w - 28);
    ctx2d.fillStyle = '#D0D8E0';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('LIFT BY SKIDS ONLY · SV-48', w * 0.5, h * 0.68, w - 28);
  }, { width: 384, height: 128, roughness: 0.38, metalness: 0.20 });

  mountSurfaceDecal('gangbox_rear_spec', bodyMesh, matRearSpecDecal, [0.34, 0.11], {
    face: '-z',
    offsetUV: [0, 0.06],
    surfaceOffset: 0.0055,
    parent: animGroup
  });

  // 7. Interior Floor Liner & Optional Stocked Tool Loadout
  const linerGeo = makeRoundedBox(L.innerHalfW * 1.96, 0.010, L.innerHalfD * 1.96, 0.003, 1, smooth);
  const liner = makeMesh('interior_rubber_liner', linerGeo, matRubber);
  liner.position.set(0, L.cavityFloorY + 0.006, 0);
  animGroup.add(liner);
  linerGeo.dispose();

  if (hasToolLoadout) {
    // Removable upper steel tool tray on left-rear lip
    const trayW = L.innerHalfW * 0.92;
    const trayD = L.innerHalfD * 1.72;
    const trayH = 0.078;
    const trayY = L.lidHingeY - 0.11;
    const trayX = -L.innerHalfW * 0.50;
    const trayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(trayW, trayH, trayD, 0.016, trayH * 0.78, 0.005, { upAxis: '+y' }));
    const tray = markNamedPart(makeMesh('interior_tool_tray', trayGeo, matTrim));
    tray.position.set(trayX, trayY, 0);
    animGroup.add(tray);
    trayGeo.dispose();

    // Cordless power drill inside tray
    const drillGroup = new THREE.Group();
    drillGroup.name = 'tool_cordless_drill';
    const dBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.056, 0.15, 0.014, 1, smooth));
    const dBody = makeMesh('drill_motor_body', dBodyGeo, matToolBody);
    dBody.position.set(0, 0.095, 0);
    drillGroup.add(dBody);
    const dGripGeo = makeRoundedBox(0.036, 0.088, 0.044, 0.010, 1, smooth);
    const dGrip = makeMesh('drill_grip', dGripGeo, matRubber);
    dGrip.position.set(0, 0.045, -0.022);
    dGrip.rotation.x = 0.18;
    drillGroup.add(dGrip);
    const dBattGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062, 0.036, 0.082, 0.008, 1, smooth));
    const dBatt = makeMesh('drill_battery', dBattGeo, matTrim);
    dBatt.position.set(0, 0.018, -0.024);
    drillGroup.add(dBatt);
    const dChuckGeo = makeLatheProfile([[0, 0], [0.018, 0], [0.016, 0.042], [0.011, 0.048], [0, 0.048]], 10);
    const dChuck = makeMesh('drill_chuck', dChuckGeo, matSteel);
    dChuck.rotation.x = Math.PI * 0.5;
    dChuck.position.set(0, 0.095, 0.072);
    drillGroup.add(dChuck);
    drillGroup.position.set(trayX - 0.02, trayY - trayH * 0.24, -0.06);
    drillGroup.rotation.set(0, 0.35, Math.PI * 0.5);
    animGroup.add(drillGroup);
    dBodyGeo.dispose(); dGripGeo.dispose(); dBattGeo.dispose(); dChuckGeo.dispose();

    // Wooden-handle rubber mallet in tray
    const malletHandleGeo = makeRoundedBox(0.024, 0.024, 0.26, 0.006, 1, smooth);
    const malletHandle = makeMesh('mallet_handle', malletHandleGeo, matWood);
    malletHandle.position.set(trayX + 0.055, trayY - trayH * 0.14, 0.06);
    malletHandle.rotation.y = -0.18;
    animGroup.add(malletHandle);
    const malletHeadGeo = makeLatheProfile([[0, -0.046], [0.030, -0.046], [0.032, 0], [0.030, 0.046], [0, 0.046]], 12);
    const malletHead = makeMesh('mallet_head', malletHeadGeo, matRubber);
    malletHead.rotation.z = Math.PI * 0.5;
    malletHead.position.set(trayX + 0.034, trayY - trayH * 0.12, 0.175);
    animGroup.add(malletHead);
    malletHandleGeo.dispose(); malletHeadGeo.dispose();

    // Stylized safety hard hat on right cavity floor
    const rHat = 0.115;
    const hatShellGeo = makeLatheProfile([
      [0, 0.125], [rHat * 0.58, 0.118], [rHat * 0.92, 0.078],
      [rHat, 0.015], [rHat * 1.16, 0.0], [rHat * 0.94, 0.0], [rHat * 0.90, 0.016]
    ], 16);
    const hatMesh = markNamedPart(makeMesh('interior_hard_hat', hatShellGeo, matToolBody));
    hatMesh.position.set(L.innerHalfW * 0.44, L.cavityFloorY + 0.012, 0.06);
    hatMesh.rotation.y = -0.45 + (rand() - 0.5) * 0.08;
    animGroup.add(hatMesh);
    hatShellGeo.dispose();

    // Coiled high-vis extension cord on lower floor
    const cordGeo = new THREE.TorusGeometry(0.11, 0.024, 10, 20);
    const cordMesh = markNamedPart(makeMesh('interior_cord_coil', cordGeo, matCord));
    cordMesh.rotation.x = Math.PI * 0.5;
    cordMesh.position.set(L.innerHalfW * 0.36, L.cavityFloorY + 0.036, -0.10);
    animGroup.add(cordMesh);
    cordGeo.dispose();

    // Rolled blueprint tubes tucked along front-center floor
    const rRoll = 0.026;
    const rollGeo = makeLatheProfile([[0, -0.19], [rRoll, -0.19], [rRoll, 0.19], [0, 0.19]], 12);
    for (const [ri, rz, ry] of [[1, 0.13, 0.038], [2, 0.185, 0.038]]) {
      const roll = makeMesh(`blueprint_roll_${ri}`, rollGeo, matPaper);
      roll.rotation.z = Math.PI * 0.5;
      roll.rotation.y = (rand() - 0.5) * 0.06;
      roll.position.set(-L.innerHalfW * 0.18, L.cavityFloorY + ry, rz);
      animGroup.add(roll);
    }
    rollGeo.dispose();
  }

  // 8. Articulated Hinged Lid (Zeroed Rest Pose + Telescoping Gas Struts)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-92, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  // Downward-opening hollow steel lid shell
  const lidGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.lidW, L.lidH, L.lidD, 0.032, L.lidH * 0.72, 0.014, { upAxis: '-y' })
  );
  const lidMesh = markNamedPart(makeMesh('gangbox_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.lidD * 0.5 - 0.012);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Top-down workbench polish: stamped stiffening ribs + anti-slip rubber top mat
  const lidRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW - 0.16, 0.016, 0.036, 0.005, 1, smooth));
  for (const [ri, zFrac] of [[1, 0.18], [2, 0.82]]) {
    const lRib = makeMesh(`lid_top_rib_${ri}`, lidRibGeo, matBody);
    lRib.position.set(0, L.lidH + 0.006, L.lidD * zFrac - 0.012);
    lidOffset.add(lRib);
  }
  lidRibGeo.dispose();

  const topMatGeo = makeRoundedBox(L.lidW - 0.24, 0.010, L.lidD * 0.44, 0.004, 1, smooth);
  const topMat = markNamedPart(makeMesh('lid_workbench_mat', topMatGeo, matRubber));
  topMat.position.set(0, L.lidH + 0.005, L.lidD * 0.5 - 0.012);
  lidOffset.add(topMat);
  topMatGeo.dispose();

  // Front lid pull-handle bar & corner bumpers
  const lidHandleGeo = makeTaperedTube([
    [-0.14, 0.042, L.lidD - 0.012], [-0.14, 0.042, L.lidD + 0.022],
    [0.14, 0.042, L.lidD + 0.022], [0.14, 0.042, L.lidD - 0.012]
  ], 0.0095, 14, 8);
  const lidHandle = markNamedPart(makeMesh('lid_front_handle', lidHandleGeo, matSteel));
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  const lidCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, L.lidH + 0.010, 0.056, 0.009, 1, smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [0, 1]) {
      const lc = makeMesh(`lid_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lidCornerGeo, matTrim);
      lc.position.set(sx * (L.lidW * 0.5 - 0.018), L.lidH * 0.5 + 0.002, sz === 1 ? L.lidD - 0.030 : 0.010);
      lidOffset.add(lc);
    }
  }
  lidCornerGeo.dispose();

  // Under-lid steel cross-brace & magnetic LED worklight bar
  const underBraceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW - 0.14, 0.016, 0.044, 0.004, 1, smooth));
  const underBrace = makeMesh('lid_under_brace', underBraceGeo, matTrim);
  underBrace.position.set(0, L.lidH - 0.032, L.lidD * 0.5 - 0.012);
  lidOffset.add(underBrace);
  underBraceGeo.dispose();

  const lightHousingGeo = makeRoundedBox(0.32, 0.018, 0.032, 0.005, 1, smooth);
  const lightHousing = markNamedPart(makeMesh('underlid_light_housing', lightHousingGeo, matTrim));
  lightHousing.position.set(0, L.lidH - 0.034, L.lidD * 0.68 - 0.012);
  lidOffset.add(lightHousing);
  lightHousingGeo.dispose();

  const lightLensGeo = makeRoundedBox(0.28, 0.010, 0.020, 0.003, 1, 2.2);
  const lightLens = markNamedPart(makeMesh('underlid_light_lens', lightLensGeo, matWorkLight, false));
  lightLens.position.set(0, L.lidH - 0.044, L.lidD * 0.68 - 0.012);
  lidOffset.add(lightLens);
  lightLensGeo.dispose();

  // Dual coupled telescoping gas-spring lid struts
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const strutX = sx * (L.bodyW * 0.5 - L.wallT - 0.016);
    buildTelescopingPiston(
      `lid_gas_strut_${tag}`,
      animGroup,
      [strutX, L.skidH + L.bodyH * 0.58, -L.bodyD * 0.14],
      lidOffset,
      [strutX, L.lidH * 0.40, L.lidD * 0.36],
      [0.010, 0.0055],
      { cylinder: matTrim, rod: matSteel },
      { embed: 0.012, maxStrokeRatio: 1.95 }
    );
  }

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.06, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tool', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.innerHalfW * 0.45, L.cavityFloorY + 0.06, 0], [0, 0, 0], {
    accepts: ['tool', 'pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.innerHalfW * 0.45, L.cavityFloorY + 0.06, 0], [0, 0, 0], {
    accepts: ['tool', 'pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.012, L.lidD * 0.5 - 0.012], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });

  addAutoCollider(bodyMesh, {
    name: 'col_gangbox_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_gangbox_lid',
    type: 'box',
    parentNode: lidOffset,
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