// Asset: urban_tool_cart | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Urban Rolling Workshop Tool Cart with Articulated Top Lid, Sliding Drawer & Side Caddy

export const meta = {
  id: 'urban_tool_cart',
  name: 'Urban Tool Cart',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['urban', 'workshop', 'garage', 'tool', 'cart', 'industrial', 'mechanic', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside upper recessed work tray under the hinged lid for tools or parts',
    top_stack: 'Top center of the closed steel lid for stacking toolboxes, blueprints, or lamps',
    slot_1: 'Inside the sliding top drawer for small hand tools, sockets, or pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_garage',
      options: ['crimson_garage', 'safety_yellow', 'urban_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cartWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.72,
      max: 1.06,
      step: 0.02
    },
    drawerCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasSideCaddy: {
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
      label: 'Crimson Garage Cart',
      values: { colorway: 'crimson_garage', accentColor: '', cartWidth: 0.86, drawerCount: 4, hasSideCaddy: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Slate Service Cart',
      values: { colorway: 'urban_slate', accentColor: '', cartWidth: 0.72, drawerCount: 3, hasSideCaddy: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Heavy 5-Drawer Pit Cart',
      values: { colorway: 'safety_yellow', accentColor: '', cartWidth: 1.06, drawerCount: 5, hasSideCaddy: true, openAmount: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Night Shift Work-Light Cart',
      values: { colorway: 'urban_slate', accentColor: '#00E5FF', cartWidth: 0.88, drawerCount: 4, hasSideCaddy: true, openAmount: 0.7, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Clean Fleet Chest',
      values: { colorway: 'safety_yellow', accentColor: '#FF9E2C', cartWidth: 0.96, drawerCount: 5, hasSideCaddy: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'cordless_impact_drill',
    'workshop_pegboard_rack',
    'portable_air_compressor',
    'industrial_oil_drum'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_garage', 'safety_yellow', 'urban_slate'], 'crimson_garage');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cartWidth = clamp(options.cartWidth, 0.72, 1.06, 0.86);
  const drawerCount = clampInt(options.drawerCount, 3, 5, 4);
  const hasSideCaddy = options.hasSideCaddy !== undefined ? Boolean(options.hasSideCaddy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, cartWidth, drawerCount, hasSideCaddy, openAmount, nightMode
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
    crimson_garage: { body: '#C83232', trim: '#2A2F38', steel: '#B8C4D0', iron: '#353C46', rubber: '#22262C', brass: '#D4A24C', accent: '#FF8A2B', led: '#00E5FF' },
    safety_yellow:  { body: '#E0A422', trim: '#252930', steel: '#C2CCD6', iron: '#313740', rubber: '#20242A', brass: '#D8A84E', accent: '#E0433E', led: '#FF9E2C' },
    urban_slate:    { body: '#3B4A5E', trim: '#232830', steel: '#BDC8D4', iron: '#2F3640', rubber: '#1F2329', brass: '#CFA04C', accent: '#3FB950', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_garage;
  const accentHex = resolveHex(accentColor, pal.accent);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = 1.0;
  const cabW = cartWidth * S;
  const cabD = 0.50 * S;
  const rWheel = 0.050 * S;
  const casterH = 0.132 * S;
  const cabH = 0.72 * S;
  const trayH = 0.052 * S;
  const lidH = 0.072 * S;
  const lidHingeY = casterH + cabH + trayH - 0.006 * S;
  const lidHingeZ = -cabD * 0.5;
  const drawerBayW = cabW - 0.088 * S;
  const drawerBayH = cabH - 0.125 * S;
  const drawerBayBotY = casterH + 0.042 * S;
  const drawerGap = 0.011 * S;
  const drawerSlide = openAmount * 0.24 * S;
  const casterOffX = cabW * 0.5 - 0.092 * S;
  const casterOffZ = cabD * 0.5 - 0.085 * S;

  const L = strictLayout({
    S, cabW, cabD, rWheel, casterH, cabH, trayH, lidH,
    lidHingeY, lidHingeZ, drawerBayW, drawerBayH, drawerBayBotY,
    drawerGap, drawerSlide, casterOffX, casterOffZ,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matBody = makeMat('mat_cart_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.40, hdrMetalness: 0.64,
    clearcoat: 0.24, clearcoatRoughness: 0.30, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_cart_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'rubber', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_cart_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matIron = makeMat('mat_cart_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82, microKind: 'metal'
  });
  const matRubber = makeMat('mat_cart_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_y'
  });
  const matBrass = makeMat('mat_cart_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matAccent = makeMat('mat_cart_accent', 'cloth_accent', {
    color: accentHex, roughness: 0.46, metalness: 0.05
  });
  const matLed = makeMat('mat_cart_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_garage;
    const aHex = rHex(applied.accentColor, p.accent);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_cart_body) matByName.mat_cart_body.color.set(p.body);
    if (matByName.mat_cart_trim) matByName.mat_cart_trim.color.set(p.trim);
    if (matByName.mat_cart_steel) matByName.mat_cart_steel.color.set(p.steel);
    if (matByName.mat_cart_iron) matByName.mat_cart_iron.color.set(p.iron);
    if (matByName.mat_cart_rubber) matByName.mat_cart_rubber.color.set(p.rubber);
    if (matByName.mat_cart_brass) matByName.mat_cart_brass.color.set(p.brass);
    if (matByName.mat_cart_accent) matByName.mat_cart_accent.color.set(aHex);
    if (matByName.mat_cart_led) {
      matByName.mat_cart_led.color.set(lHex);
      setDayEmissive(matByName.mat_cart_led, lHex, 0.16);
      setNightEmissive(matByName.mat_cart_led, lHex, 1.45);
    }
  });

  // 1. Primary Cabinet Shell (Front-recessed bay for drawers) & Upper Recessed Work Tray
  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, 0.044 * S, L.cabD * 0.16, 0.014 * S, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('cart_cabinet_body', cabGeo, matBody));
  cabMesh.position.set(0, L.casterH + L.cabH * 0.5, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.016 * S, 0.036 * S, L.cabD + 0.016 * S, 0.008 * S, 2, L.smoothness));
  const plinthMesh = markNamedPart(makeMesh('cart_base_plinth', plinthGeo, matIron));
  plinthMesh.position.set(0, L.casterH + 0.010 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const trayGeo = makeRecessedPanel(L.cabW - 0.012 * S, L.trayH, L.cabD - 0.012 * S, 0.030 * S, L.trayH * 0.72, 0.008 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('cart_top_tray', trayGeo, matTrim));
  trayMesh.position.set(0, L.casterH + L.cabH + L.trayH * 0.5 - 0.006 * S, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  // 4 Vertical Corner Bumpers + Chunky Brass Rivets
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.cabH - 0.016 * S, 0.034 * S, 0.008 * S, 2, L.smoothness));
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`cart_corner_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matTrim);
      bumper.position.set(sx * (L.cabW * 0.5 - 0.006 * S), L.casterH + L.cabH * 0.5, sz * (L.cabD * 0.5 - 0.006 * S));
      animGroup.add(bumper);

      for (const [rIdx, ry] of [L.casterH + 0.08 * S, L.casterH + L.cabH - 0.06 * S].entries()) {
        const rivet = makeMesh(`cart_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${rIdx}`, rivetGeo, matBrass);
        rivet.position.set(sx * (L.cabW * 0.5 + 0.006 * S), ry, sz * (L.cabD * 0.5 - 0.006 * S));
        animGroup.add(rivet);
      }
    }
  }
  bumperGeo.dispose();
  rivetGeo.dispose();

  // Front Header Lock Escutcheon, Key Cylinder & Status LED Bar
  const lockBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.036 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  const lockBezel = markNamedPart(makeMesh('cart_lock_bezel', lockBezelGeo, matSteel));
  lockBezel.position.set(0, L.casterH + L.cabH - 0.034 * S, L.cabD * 0.5 + 0.004 * S);
  animGroup.add(lockBezel);
  lockBezelGeo.dispose();

  const lockCylGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.016 * S], [0.009 * S, 0.018 * S], [0, 0.018 * S]], 12);
  const lockCyl = makeMesh('cart_lock_cylinder', lockCylGeo, matBrass);
  lockCyl.rotation.x = Math.PI / 2;
  lockCyl.position.set(0, L.casterH + L.cabH - 0.034 * S, L.cabD * 0.5 + 0.006 * S);
  animGroup.add(lockCyl);
  lockCylGeo.dispose();

  const ledFrontGeo = makeRoundedBox(0.088 * S, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const ledFront = markNamedPart(makeMesh('cart_status_led', ledFrontGeo, matLed, false));
  ledFront.position.set(L.cabW * 0.30, L.casterH + L.cabH - 0.034 * S, L.cabD * 0.5 + 0.005 * S);
  animGroup.add(ledFront);
  ledFrontGeo.dispose();

  // Front Brand Badge & Rear Industrial Spec Stencil Decals
  const matFrontDecal = makeCanvasDecal('mat_cart_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('METRO-PRO', w * 0.5, h * 0.42, w - 34);
    ctx2d.fillStyle = '#E0A422';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('HD-SERIES 04', w * 0.5, h * 0.74, w - 34);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.22 });
  mountSurfaceDecal('cart_front_nameplate', cabMesh, matFrontDecal, [0.16 * S, 0.046 * S], {
    face: '+z',
    offsetUV: [-L.cabW * 0.28, L.cabH * 0.5 - 0.034 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const matRearDecal = makeCanvasDecal('mat_cart_rear_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E0A422';
    for (let sx = -h; sx < w; sx += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 0);
      ctx2d.lineTo(sx + 18, 0);
      ctx2d.lineTo(sx + 18 + 24, 24);
      ctx2d.lineTo(sx + 24, 24);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#D8E0E8';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MAX LOAD 250 KG', w * 0.5, h * 0.58, w - 28);
    ctx2d.fillStyle = '#9AA6B4';
    ctx2d.font = 'bold 13px sans-serif';
    ctx2d.fillText('LOCK CASTERS BEFORE USE', w * 0.5, h * 0.82, w - 28);
  }, { width: 256, height: 128, roughness: 0.55, metalness: 0.12 });
  mountSurfaceDecal('cart_rear_stencil', cabMesh, matRearDecal, [0.28 * S, 0.14 * S], {
    face: '-z',
    offsetUV: [0, 0.12 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Back-3/4 Polish: Rear Stiffening Ribs & Power Cord Wrap Hooks + Coiled Cord
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.cabH * 0.78, 0.018 * S, 0.005 * S, 1, 2.8));
  for (const [rIdx, rx] of [-L.cabW * 0.30, L.cabW * 0.30].entries()) {
    const rib = makeMesh(`cart_rear_rib_${rIdx + 1}`, ribGeo, matIron);
    rib.position.set(rx, L.casterH + L.cabH * 0.5, -L.cabD * 0.5 - 0.005 * S);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const cordHookGeo = makeRoundedBox(0.022 * S, 0.056 * S, 0.042 * S, 0.006 * S, 1, 2.5);
  for (const [hIdx, hx] of [-0.11 * S, 0.11 * S].entries()) {
    const hook = makeMesh(`cart_cord_hook_${hIdx + 1}`, cordHookGeo, matIron);
    hook.position.set(hx, L.casterH + L.cabH * 0.28, -L.cabD * 0.5 - 0.018 * S);
    animGroup.add(hook);
  }
  cordHookGeo.dispose();

  const cordPts = [];
  for (let i = 0; i < 16; i++) {
    const ang = (i / 16) * Math.PI * 2;
    cordPts.push([Math.cos(ang) * 0.125 * S, L.casterH + L.cabH * 0.28 + Math.sin(ang) * 0.068 * S, -L.cabD * 0.5 - 0.028 * S]);
  }
  const cordGeo = makeTaperedTube(cordPts, 0.011 * S, 24, 8, { closed: true });
  const cordMesh = markNamedPart(makeMesh('cart_rear_cord_coil', cordGeo, matAccent));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // 2. Four Heavy-Duty Caster Wheel Assemblies (grounded cleanly at y = 0)
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.014 * S, 0.088 * S, 0.004 * S, 1, 2.6));
  const forkSideGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.022 * S, 0.042 * S], [0.022 * S, 0.042 * S], [0.026 * S, -0.048 * S], [-0.016 * S, -0.048 * S]],
    0.009 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const tireGeo = makeLatheProfile([
    [0, -0.022 * S], [L.rWheel * 0.62, -0.022 * S], [L.rWheel * 0.94, -0.020 * S],
    [L.rWheel, -0.012 * S], [L.rWheel, 0.012 * S], [L.rWheel * 0.94, 0.020 * S],
    [L.rWheel * 0.62, 0.022 * S], [0, 0.022 * S]
  ], 18);
  const hubGeo = makeLatheProfile([
    [0, -0.025 * S], [L.rWheel * 0.54, -0.025 * S], [L.rWheel * 0.58, -0.020 * S],
    [L.rWheel * 0.58, 0.020 * S], [L.rWheel * 0.54, 0.025 * S], [0, 0.025 * S]
  ], 14);
  const brakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.010 * S, 0.042 * S, 0.003 * S, 1, 2.4));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * L.casterOffX;
      const cz = sz * L.casterOffZ;

      const plate = makeMesh(`caster_plate_${tag}`, plateGeo, matSteel);
      plate.position.set(cx, L.casterH - 0.004 * S, cz);
      animGroup.add(plate);

      for (const fx of [-0.028 * S, 0.028 * S]) {
        const fork = makeMesh(`caster_fork_${tag}_${fx > 0 ? 'a' : 'b'}`, forkSideGeo, matSteel);
        fork.position.set(cx + fx, L.rWheel + 0.038 * S, cz);
        animGroup.add(fork);
      }

      const tire = makeMesh(`caster_tire_${tag}`, tireGeo, matRubber);
      tire.rotation.z = Math.PI / 2;
      tire.position.set(cx, L.rWheel, cz);
      animGroup.add(tire);

      const hub = makeMesh(`caster_hub_${tag}`, hubGeo, matSteel);
      hub.rotation.z = Math.PI / 2;
      hub.position.set(cx, L.rWheel, cz);
      animGroup.add(hub);

      if (sz > 0) {
        const brake = makeMesh(`caster_brake_${tag}`, brakeGeo, matAccent);
        brake.position.set(cx, L.rWheel * 1.92, cz + 0.034 * S);
        brake.rotation.x = 0.22;
        animGroup.add(brake);
      }
    }
  }
  plateGeo.dispose();
  forkSideGeo.dispose();
  tireGeo.dispose();
  hubGeo.dispose();
  brakeGeo.dispose();

  // 3. Modular Drawer Bank (Top Drawer Articulated via Prismatic Slide)
  const totalGaps = (drawerCount - 1) * L.drawerGap;
  const unitH = (L.drawerBayH - totalGaps) / drawerCount;
  const drawerTopY = L.drawerBayBotY + (drawerCount - 1) * (unitH + L.drawerGap) + unitH * 0.5;
  const drawerFaceZ = L.cabD * 0.5 - 0.010 * S;

  const drawerTopPivot = markNamedPart(mountPivotAtLocal('drawer_top_pivot', animGroup, [0, drawerTopY, drawerFaceZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.28 * S] },
    defaultOpenRatio: openAmount
  }));
  const drawerTopOffset = makeOffsetGroup(drawerTopPivot, 'drawer_top_offset', { pos: [0, 0, L.drawerSlide] });

  const topDrawerBoxD = L.cabD * 0.72;
  const topDrawerTrayGeo = makeRecessedPanel(L.drawerBayW - 0.016 * S, unitH - 0.012 * S, topDrawerBoxD, 0.018 * S, (unitH - 0.012 * S) * 0.72, 0.005 * S, { upAxis: '+y' });
  const topDrawerTray = markNamedPart(makeMesh('drawer_top_tray', topDrawerTrayGeo, matTrim));
  topDrawerTray.position.set(0, -0.003 * S, -topDrawerBoxD * 0.5);
  drawerTopOffset.add(topDrawerTray);
  topDrawerTrayGeo.dispose();

  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerBayW, unitH, 0.026 * S, 0.007 * S, 2, L.smoothness));
  const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerBayW * 0.84, 0.020 * S, 0.022 * S, 0.005 * S, 1, 2.8));
  const labelGeo = makeRoundedBox(0.072 * S, 0.016 * S, 0.008 * S, 0.002 * S, 1, 2.2);

  // Top sliding drawer face + pull + socket tools inside
  const topFace = markNamedPart(makeMesh('drawer_face_1', drawerFaceGeo, matBody));
  topFace.position.set(0, 0, 0);
  drawerTopOffset.add(topFace);

  const topPull = makeMesh('drawer_pull_1', pullGeo, matSteel);
  topPull.position.set(0, unitH * 0.26, 0.016 * S);
  drawerTopOffset.add(topPull);

  const topLabel = makeMesh('drawer_label_1', labelGeo, matBrass);
  topLabel.position.set(0, -unitH * 0.14, 0.014 * S);
  drawerTopOffset.add(topLabel);

  // Socket rail inside top sliding drawer
  const sockGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.032 * S], [0.011 * S, 0.035 * S], [0, 0.035 * S]], 10);
  for (let si = 0; si < 4; si++) {
    const sock = makeMesh(`drawer_socket_bit_${si + 1}`, sockGeo, matSteel);
    sock.position.set((-0.12 + si * 0.08) * S, -unitH * 0.18, -0.11 * S);
    drawerTopOffset.add(sock);
  }
  sockGeo.dispose();

  // Lower drawers (2..drawerCount)
  for (let di = 1; di < drawerCount; di++) {
    const dy = drawerTopY - di * (unitH + L.drawerGap);
    const dFace = markNamedPart(makeMesh(`drawer_face_${di + 1}`, drawerFaceGeo, matBody));
    dFace.position.set(0, dy, drawerFaceZ);
    animGroup.add(dFace);

    const dPull = makeMesh(`drawer_pull_${di + 1}`, pullGeo, matSteel);
    dPull.position.set(0, dy + unitH * 0.26, drawerFaceZ + 0.016 * S);
    animGroup.add(dPull);

    const dLabel = makeMesh(`drawer_label_${di + 1}`, labelGeo, matBrass);
    dLabel.position.set(0, dy - unitH * 0.14, drawerFaceZ + 0.014 * S);
    animGroup.add(dLabel);
  }
  drawerFaceGeo.dispose();
  pullGeo.dispose();
  labelGeo.dispose();

  // 4. Hinged Top Steel Lid (Zeroed Rest Pose + Hollow Vaulted Interior + Under-Lid LED Bar)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.cabW, L.cabW * 0.96, L.lidH * 0.65, L.cabD, L.cabD * 0.96, L.lidH * 0.35, {
    hollow: true, wallThickness: 0.022 * S
  });
  const lidMesh = markNamedPart(makeMesh('cart_top_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.325, L.cabD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Top-Down Polish: Non-Slip Mat & Tread Ribs on Lid Top + Front Chrome Clasp + Rear Hinge Knuckles
  const lidMatGeo = makeRoundedBox(L.cabW * 0.84, 0.010 * S, L.cabD * 0.72, 0.004 * S, 1, 2.4);
  const lidMatMesh = makeMesh('cart_lid_top_mat', lidMatGeo, matTrim);
  lidMatMesh.position.set(0, L.lidH + 0.002 * S, L.cabD * 0.5);
  lidOffset.add(lidMatMesh);
  lidMatGeo.dispose();

  const treadGeo = makeRoundedBox(L.cabW * 0.76, 0.008 * S, 0.018 * S, 0.003 * S, 1, 2.2);
  for (const [tIdx, tz] of [-0.11 * S, 0, 0.11 * S].entries()) {
    const tread = makeMesh(`cart_lid_tread_${tIdx + 1}`, treadGeo, matIron);
    tread.position.set(0, L.lidH + 0.008 * S, L.cabD * 0.5 + tz);
    lidOffset.add(tread);
  }
  treadGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.044 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  const clasp = makeMesh('cart_lid_clasp', claspGeo, matSteel);
  clasp.position.set(0, 0.006 * S, L.cabD + 0.008 * S);
  lidOffset.add(clasp);
  claspGeo.dispose();

  const hingeKnuckleGeo = makeRoundedBox(0.064 * S, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.5);
  for (const [kIdx, kx] of [-L.cabW * 0.32, L.cabW * 0.32].entries()) {
    const knuckle = makeMesh(`cart_hinge_knuckle_${kIdx + 1}`, hingeKnuckleGeo, matSteel);
    knuckle.position.set(kx, 0.004 * S, -0.006 * S);
    lidOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const underLedGeo = makeRoundedBox(L.cabW * 0.52, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.4);
  const underLed = markNamedPart(makeMesh('cart_lid_worklight_led', underLedGeo, matLed, false));
  underLed.position.set(0, L.lidH * 0.62, L.cabD * 0.36);
  lidOffset.add(underLed);
  underLedGeo.dispose();

  // Top Tray Interior Tools (Visible when lid opens)
  const trayFloorY = L.casterH + L.cabH + 0.008 * S;
  const wrenchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.12 * S, -0.012 * S], [0.10 * S, -0.012 * S], [0.13 * S, -0.028 * S], [0.15 * S, -0.016 * S],
      [0.13 * S, -0.006 * S], [0.13 * S, 0.006 * S], [0.15 * S, 0.016 * S], [0.13 * S, 0.028 * S],
      [0.10 * S, 0.012 * S], [-0.12 * S, 0.012 * S], [-0.15 * S, 0.024 * S], [-0.15 * S, -0.024 * S]
    ],
    0.014 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  const wrenchMesh = markNamedPart(makeMesh('cart_tray_wrench', wrenchGeo, matSteel));
  wrenchMesh.position.set(-0.14 * S, trayFloorY + 0.007 * S, 0.06 * S);
  wrenchMesh.rotation.y = 0.24;
  animGroup.add(wrenchMesh);
  wrenchGeo.dispose();

  const screwHandleGeo = makeLatheProfile([
    [0, 0], [0.013 * S, 0], [0.016 * S, 0.025 * S], [0.014 * S, 0.075 * S],
    [0.010 * S, 0.095 * S], [0, 0.095 * S]
  ], 10);
  const screwShaftGeo = makeLatheProfile([[0, 0], [0.004 * S, 0], [0.004 * S, 0.11 * S], [0, 0.115 * S]], 8);
  for (const [sIdx, sz] of [-0.06 * S, -0.11 * S].entries()) {
    const sh = makeMesh(`cart_tray_screwdriver_grip_${sIdx + 1}`, screwHandleGeo, sIdx === 0 ? matAccent : matBrass);
    sh.rotation.z = -Math.PI / 2;
    sh.position.set(0.04 * S, trayFloorY + 0.016 * S, sz);
    animGroup.add(sh);

    const ss = makeMesh(`cart_tray_screwdriver_shaft_${sIdx + 1}`, screwShaftGeo, matSteel);
    ss.rotation.z = -Math.PI / 2;
    ss.position.set(0.132 * S, trayFloorY + 0.016 * S, sz);
    animGroup.add(ss);
  }
  screwHandleGeo.dispose();
  screwShaftGeo.dispose();

  // 5. Right-Side (-X) Tubular Push Handle
  const handleY = L.casterH + L.cabH - 0.048 * S;
  const handleOutX = -L.cabW * 0.5 - 0.088 * S;
  const handlePts = [
    [-L.cabW * 0.5 + 0.016 * S, handleY, -0.17 * S],
    [handleOutX, handleY + 0.018 * S, -0.17 * S],
    [handleOutX, handleY + 0.018 * S, 0.17 * S],
    [-L.cabW * 0.5 + 0.016 * S, handleY, 0.17 * S]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.015 * S, 24, 10);
  const handleMesh = markNamedPart(makeMesh('cart_push_handle', handleGeo, matSteel));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const gripGeo = makeLatheProfile([[0, -0.11 * S], [0.020 * S, -0.11 * S], [0.022 * S, -0.095 * S], [0.022 * S, 0.095 * S], [0.020 * S, 0.11 * S], [0, 0.11 * S]], 12);
  const gripMesh = makeMesh('cart_push_handle_grip', gripGeo, matRubber);
  gripMesh.rotation.x = Math.PI / 2;
  gripMesh.position.set(handleOutX, handleY + 0.018 * S, 0);
  animGroup.add(gripMesh);
  gripGeo.dispose();

  // 6. Optional Asymmetric Left-Side (+X) Tool Caddy & Aerosol Spray Cans
  if (hasSideCaddy) {
    const caddyW = 0.115 * S;
    const caddyH = 0.125 * S;
    const caddyD = 0.34 * S;
    const caddyX = L.cabW * 0.5 + caddyW * 0.5 - 0.008 * S;
    const caddyY = L.casterH + L.cabH * 0.66;

    const caddyGeo = makeRecessedPanel(caddyW, caddyH, caddyD, 0.016 * S, caddyH * 0.74, 0.006 * S, { upAxis: '+y' });
    const caddyMesh = markNamedPart(makeMesh('cart_side_caddy', caddyGeo, matIron));
    caddyMesh.position.set(caddyX, caddyY, 0);
    animGroup.add(caddyMesh);
    caddyGeo.dispose();

    const rCan = 0.030 * S;
    const canBodyGeo = makeLatheProfile([
      [0, 0], [rCan, 0], [rCan, 0.135 * S], [rCan * 0.86, 0.155 * S],
      [rCan * 0.45, 0.165 * S], [0, 0.165 * S]
    ], 14);
    const canCapGeo = makeLatheProfile([
      [0, 0], [rCan * 0.88, 0], [rCan * 0.88, 0.036 * S], [rCan * 0.78, 0.042 * S], [0, 0.042 * S]
    ], 12);

    const canFloorY = caddyY - caddyH * 0.24;
    for (const [cIdx, cz] of [-0.085 * S, 0.015 * S].entries()) {
      const canBody = makeMesh(`caddy_spray_can_${cIdx + 1}`, canBodyGeo, cIdx === 0 ? matSteel : matBrass);
      canBody.position.set(caddyX + 0.004 * S, canFloorY, cz);
      animGroup.add(canBody);

      const canCap = makeMesh(`caddy_spray_cap_${cIdx + 1}`, canCapGeo, cIdx === 0 ? matAccent : matBody);
      canCap.position.set(caddyX + 0.004 * S, canFloorY + 0.152 * S, cz);
      animGroup.add(canCap);
    }
    canBodyGeo.dispose();
    canCapGeo.dispose();

    const malletShaftGeo = makeLatheProfile([[0, 0], [0.010 * S, 0], [0.011 * S, 0.19 * S], [0, 0.19 * S]], 10);
    const malletHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.046 * S, 0.088 * S, 0.009 * S, 2, 2.4));
    const malletShaft = makeMesh('caddy_mallet_shaft', malletShaftGeo, matBrass);
    malletShaft.position.set(caddyX + 0.004 * S, canFloorY, 0.105 * S);
    animGroup.add(malletShaft);
    const malletHead = markNamedPart(makeMesh('caddy_mallet_head', malletHeadGeo, matRubber));
    malletHead.position.set(caddyX + 0.004 * S, canFloorY + 0.195 * S, 0.105 * S);
    animGroup.add(malletHead);
    malletShaftGeo.dispose();
    malletHeadGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.casterH + L.cabH + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'tool', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.012 * S, L.cabD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('slot_1', drawerTopOffset, [0, -unitH * 0.12, -0.09 * S], [0, 0, 0], {
    accepts: ['tool', 'pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_cart_body',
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