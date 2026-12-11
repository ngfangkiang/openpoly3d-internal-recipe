// Asset: compost_pail | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Countertop & garden enameled compost pail with hollow body, hinged domed lid,
// charcoal filter vent, draped bail carry handle, freshness LED, and organic scraps.

export const meta = {
  id: 'compost_pail',
  name: 'Compost Pail',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['compost', 'garden', 'kitchen', 'eco', 'crafting', 'organic', 'pail'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow pail cavity for organic scraps, liners, or compost drops',
    top_stack: 'Top crown of lid for stacking small garden tools or seed packets'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sage_enamel',
      options: ['sage_enamel', 'cream_farmhouse', 'copper_atelier']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pailHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.48,
      step: 0.02
    },
    hasCompostContents: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasFilterVent: {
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
      label: 'Sage Enamel Caddy',
      values: { colorway: 'sage_enamel', accentColor: '', pailHeight: 0.36, hasCompostContents: true, hasFilterVent: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Countertop Pail',
      values: { colorway: 'cream_farmhouse', accentColor: '', pailHeight: 0.28, hasCompostContents: false, hasFilterVent: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Copper Compost Bin',
      values: { colorway: 'copper_atelier', accentColor: '', pailHeight: 0.48, hasCompostContents: true, hasFilterVent: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Smart Bio-Filter Pail (Night)',
      values: { colorway: 'sage_enamel', accentColor: '#00E5FF', pailHeight: 0.38, hasCompostContents: true, hasFilterVent: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Empty Farmhouse Filtered Pail',
      values: { colorway: 'cream_farmhouse', accentColor: '#FF9E2C', pailHeight: 0.42, hasCompostContents: false, hasFilterVent: true, openAmount: 0.4, nightMode: false }
    }
  },
  relatedAssets: [
    'garden_hand_trowel',
    'fertilizer_sack',
    'wooden_compost_bin',
    'ceramic_watering_can'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sage_enamel', 'cream_farmhouse', 'copper_atelier'], 'sage_enamel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pailHeight = clamp(options.pailHeight, 0.28, 0.48, 0.36);
  const hasCompostContents = options.hasCompostContents !== undefined ? Boolean(options.hasCompostContents) : true;
  const hasFilterVent = options.hasFilterVent !== undefined ? Boolean(options.hasFilterVent) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, pailHeight, hasCompostContents, hasFilterVent, openAmount, nightMode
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
    sage_enamel:     { body: '#6E8F78', hardware: '#C4CDD6', wood: '#A8784A', rubber: '#333940', led: '#4CE08A', badgeBg: '#F4EFE1', badgeInk: '#2F4A38' },
    cream_farmhouse: { body: '#EDE5D2', hardware: '#D4A24C', wood: '#8B5A32', rubber: '#3E3A36', led: '#FF9E2C', badgeBg: '#3B5C44', badgeInk: '#FFF6E5' },
    copper_atelier:  { body: '#B86B4B', hardware: '#D9A760', wood: '#6E4726', rubber: '#2C2F35', led: '#00E5FF', badgeBg: '#2B2F36', badgeInk: '#E6B87A' }
  };
  const pal = PALETTES[colorway] || PALETTES.sage_enamel;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = 1.0;
  const footH = 0.014 * S;
  const bodyH = pailHeight * S;
  const rBot = 0.128 * S;
  const rTop = 0.158 * S;
  const wallT = 0.012 * S;
  const rInnerBot = rBot - wallT;
  const rInnerTop = rTop - wallT;
  const lidDomeH = 0.068 * S;
  const lidHingeY = footH + bodyH;
  const lidHingeZ = -(rTop + 0.012 * S);
  const lugY = footH + bodyH * 0.78;
  const rHandle = rTop + 0.048 * S;
  const rGrip = 0.013 * S;
  const rVent = 0.056 * S;

  const L = strictLayout({
    S, footH, bodyH, rBot, rTop, wallT, rInnerBot, rInnerTop,
    lidDomeH, lidHingeY, lidHingeZ, lugY, rHandle, rGrip, rVent,
    hasCompostContents, hasFilterVent
  });

  const matBody = makeMat('mat_pail_enamel', 'primary_surface', {
    color: pal.body,
    roughness: 0.38,
    metalness: 0.14,
    hdrMetalness: 0.24,
    clearcoat: 0.32,
    clearcoatRoughness: 0.22,
    weathering: roleProfile.weatheringPreset
  });
  const matHardware = makeMat('mat_pail_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_pail_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matRubber = makeMat('mat_pail_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matCharcoal = makeMat('mat_pail_charcoal', 'stone_mineral', {
    color: '#2B2E33',
    roughness: 0.91,
    metalness: 0.0,
    microTexture: true,
    microKind: 'stone'
  });
  const matSoil = makeMat('mat_compost_soil', 'stone_mineral', {
    color: '#4A3628',
    roughness: 0.90,
    metalness: 0.0,
    microTexture: true,
    microKind: 'stone'
  });
  const matApple = makeMat('mat_scrap_apple', 'organic_skin', {
    color: '#C93B4B',
    roughness: 0.40,
    metalness: 0.02
  });
  const matCarrot = makeMat('mat_scrap_carrot', 'organic_skin', {
    color: '#E87A24',
    roughness: 0.56,
    metalness: 0.02
  });
  const matLeaf = makeMat('mat_scrap_leaf', 'cloth_accent', {
    color: '#4B9B48',
    roughness: 0.68,
    metalness: 0.02
  });
  const matBanana = makeMat('mat_scrap_banana', 'organic_skin', {
    color: '#F2C94C',
    roughness: 0.52,
    metalness: 0.02
  });
  const matCream = makeMat('mat_scrap_cream', 'secondary_trim', {
    color: '#FFF6E5',
    roughness: 0.62,
    metalness: 0.02
  });
  const matLed = makeMat('mat_filter_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.35 : 0.20,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sage_enamel;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_pail_enamel) matByName.mat_pail_enamel.color.set(p.body);
    if (matByName.mat_pail_hardware) matByName.mat_pail_hardware.color.set(p.hardware);
    if (matByName.mat_pail_wood) matByName.mat_pail_wood.color.set(p.wood);
    if (matByName.mat_pail_rubber) matByName.mat_pail_rubber.color.set(p.rubber);
    if (matByName.mat_filter_led) {
      matByName.mat_filter_led.color.set(lHex);
      setDayEmissive(matByName.mat_filter_led, lHex, 0.20);
      setNightEmissive(matByName.mat_filter_led, lHex, 1.35);
    }
  });

  // 1. Hollow double-walled tapered pail body (watertight LatheProfile)
  const wallFloorY = 0.024 * S;
  const pailProfile = [
    [0, 0],
    [L.rBot * 0.84, 0],
    [L.rBot * 0.92, 0.008 * S],
    [L.rBot, 0.022 * S],
    [L.rBot + (L.rTop - L.rBot) * 0.35, L.bodyH * 0.35],
    [L.rBot + (L.rTop - L.rBot) * 0.72, L.bodyH * 0.72],
    [L.rTop * 0.995, L.bodyH - 0.022 * S],
    [L.rTop + 0.014 * S, L.bodyH - 0.010 * S],
    [L.rTop + 0.015 * S, L.bodyH - 0.001 * S],
    [L.rTop + 0.004 * S, L.bodyH + 0.004 * S],
    [L.rInnerTop, L.bodyH - 0.004 * S],
    [L.rInnerTop * 0.985, L.bodyH - 0.022 * S],
    [L.rInnerBot, wallFloorY],
    [0, wallFloorY]
  ];
  const pailBodyGeo = makeLatheProfile(pailProfile, 28, null, 38);
  const pailBody = markNamedPart(makeMesh('pail_body', pailBodyGeo, matBody));
  pailBody.position.set(0, L.footH, 0);
  pailBody.userData.aoOccluder = false;
  animGroup.add(pailBody);
  pailBodyGeo.dispose();

  // 2. Rubber base bumper ring + 4 non-slip feet
  const bumperGeo = new THREE.TorusGeometry(L.rBot + 0.004 * S, 0.011 * S, 10, 28);
  const bumperMesh = markNamedPart(makeMesh('pail_base_bumper', bumperGeo, matRubber));
  bumperMesh.rotation.x = Math.PI / 2;
  bumperMesh.position.set(0, L.footH + 0.008 * S, 0);
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  const footGeo = makeRoundedBox(0.036 * S, L.footH + 0.006 * S, 0.036 * S, 0.008 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
    const rFoot = L.rBot * 0.76;
    const foot = makeMesh(`pail_foot_${i + 1}`, footGeo, matRubber);
    foot.position.set(Math.cos(ang) * rFoot, L.footH * 0.5, Math.sin(ang) * rFoot);
    foot.rotation.y = -ang;
    animGroup.add(foot);
  }
  footGeo.dispose();

  // 3. Embossed structural trim beads on body
  const evalOuterR = (yFrac) => L.rBot + (L.rTop - L.rBot) * yFrac;
  for (const [ribName, yFrac] of [['pail_rib_lower', 0.22], ['pail_rib_upper', 0.86]]) {
    const rRib = evalOuterR(yFrac) + 0.003 * S;
    const ribGeo = new THREE.TorusGeometry(rRib, 0.0065 * S, 8, 28);
    const rib = makeMesh(ribName, ribGeo, matHardware);
    rib.rotation.x = Math.PI / 2;
    rib.position.set(0, L.footH + L.bodyH * yFrac, 0);
    animGroup.add(rib);
    ribGeo.dispose();
  }

  // 4. Side mounting lugs & domed rivets for bail handle
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.044 * S, 0.036 * S, 0.007 * S, 1, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  const rAtLug = evalOuterR(0.78);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const lug = markNamedPart(makeMesh(`pail_lug_${tag}`, lugGeo, matHardware));
    lug.position.set(sx * (rAtLug + 0.004 * S), L.lugY, 0);
    animGroup.add(lug);

    for (const [rIdx, dz] of [[1, -0.011 * S], [2, 0.011 * S]]) {
      const rv = makeMesh(`pail_lug_rivet_${tag}_${rIdx}`, rivetGeo, matHardware);
      rv.position.set(sx * (rAtLug + 0.014 * S), L.lugY - 0.010 * S, dz);
      animGroup.add(rv);
    }
  }
  lugGeo.dispose();

  // 5. Front clasp catch + bio-filter freshness LED indicator (focal affordance)
  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.036 * S, 0.022 * S, 0.006 * S, 1, 2.4));
  const frontCatch = markNamedPart(makeMesh('pail_front_catch', catchGeo, matHardware));
  frontCatch.position.set(0, L.lidHingeY - 0.024 * S, L.rTop + 0.010 * S);
  animGroup.add(frontCatch);
  catchGeo.dispose();

  const bezelGeo = new THREE.CylinderGeometry(0.013 * S, 0.015 * S, 0.012 * S, 12);
  const ledBezel = makeMesh('pail_led_bezel', bezelGeo, matRubber);
  ledBezel.rotation.x = Math.PI / 2;
  ledBezel.position.set(0, L.lidHingeY - 0.024 * S, L.rTop + 0.020 * S);
  animGroup.add(ledBezel);
  bezelGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.009 * S, 10, 8);
  const ledJewel = markNamedPart(makeMesh('pail_led_jewel', ledGeo, matLed, false));
  ledJewel.position.set(0, L.lidHingeY - 0.024 * S, L.rTop + 0.025 * S);
  animGroup.add(ledJewel);
  ledGeo.dispose();

  // 6. Rear hinge base plate & knuckle barrel (Back-3/4 detail)
  const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.042 * S, 0.020 * S, 0.006 * S, 1, 2.4));
  const hingeBase = markNamedPart(makeMesh('pail_hinge_base', hingeBaseGeo, matHardware));
  hingeBase.position.set(0, L.lidHingeY - 0.024 * S, -(L.rTop + 0.006 * S));
  animGroup.add(hingeBase);
  hingeBaseGeo.dispose();

  const hingeBarrelGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.072 * S, 12);
  const hingeBarrel = markNamedPart(makeMesh('pail_hinge_barrel', hingeBarrelGeo, matHardware));
  hingeBarrel.rotation.z = Math.PI / 2;
  hingeBarrel.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingeBarrel);
  hingeBarrelGeo.dispose();

  for (const sx of [-1, 1]) {
    const hr = makeMesh(`pail_hinge_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matHardware);
    hr.position.set(sx * 0.022 * S, L.lidHingeY - 0.028 * S, -(L.rTop + 0.016 * S));
    animGroup.add(hr);
  }
  rivetGeo.dispose();

  // 7. Front botanical "COMPOST" enamel badge decal
  const matBadgeDecal = makeCanvasDecal('mat_compost_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.badgeInk;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);

    // Stylized sprout icon
    ctx2d.fillStyle = '#4B9B48';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.44, h * 0.36, 22, 11, -0.45, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.56, h * 0.36, 22, 11, 0.45, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3B7A38';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.52);
    ctx2d.lineTo(w * 0.5, h * 0.36);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.badgeInk;
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('COMPOST', w * 0.5, h * 0.74, w * 0.78);
  }, { width: 256, height: 144, roughness: 0.34, metalness: 0.12 });

  mountSurfaceDecal('pail_front_badge', pailBody, matBadgeDecal, [0.145 * S, 0.082 * S], {
    face: '+z',
    offsetUV: [0, L.bodyH * 0.16],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 8. Articulated Bail Carry Handle (draped forward-low so lid opens 100% clear)
  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.lugY, 0], {
    role: 'carry_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-125, 130] }
  }));
  const handleOffset = makeOffsetGroup(handlePivot, 'handle_drape_offset', { rot: [2.22, 0, 0] });

  const bailPts = [];
  const bailSegs = 18;
  for (let i = 0; i <= bailSegs; i++) {
    const t = i / bailSegs;
    const ang = Math.PI * (1 - t);
    const x = Math.cos(ang) * (rAtLug + 0.016 * S) * (1 - 0.04 * Math.sin(ang));
    const y = Math.sin(ang) * L.rHandle;
    bailPts.push([x, y, 0]);
  }
  const bailWireGeo = makeTaperedTube(bailPts, 0.0055 * S, 24, 8, { profile: 'round' });
  const bailWire = markNamedPart(makeMesh('pail_bail_wire', bailWireGeo, matHardware));
  handleOffset.add(bailWire);
  bailWireGeo.dispose();

  const gripProfile = [
    [0, -0.056 * S],
    [L.rGrip * 0.72, -0.056 * S],
    [L.rGrip * 0.96, -0.042 * S],
    [L.rGrip, 0],
    [L.rGrip * 0.96, 0.042 * S],
    [L.rGrip * 0.72, 0.056 * S],
    [0, 0.056 * S]
  ];
  const gripGeo = makeLatheProfile(gripProfile, 14, null, 35);
  const bailGrip = markNamedPart(makeMesh('pail_bail_grip', gripGeo, matWood));
  bailGrip.rotation.z = Math.PI / 2;
  bailGrip.position.set(0, L.rHandle, 0);
  handleOffset.add(bailGrip);
  gripGeo.dispose();

  const ferruleGeo = new THREE.CylinderGeometry(L.rGrip * 0.78, L.rGrip * 0.78, 0.010 * S, 10);
  for (const sx of [-1, 1]) {
    const fer = makeMesh(`pail_bail_ferrule_${sx > 0 ? 'l' : 'r'}`, ferruleGeo, matHardware);
    fer.rotation.z = Math.PI / 2;
    fer.position.set(sx * 0.058 * S, L.rHandle, 0);
    handleOffset.add(fer);
  }
  ferruleGeo.dispose();

  // 9. Interior Organic Compost Scraps (conditional on hasCompostContents)
  if (L.hasCompostContents) {
    const soilY = L.footH + L.bodyH * 0.62;
    const soilGeo = makeSmoothBlob(L.rInnerTop * 0.88, {
      wSeg: 14, hSeg: 10, amp: 0.08, freq: 3.4, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.0, seed: 19
    });
    const soilMesh = markNamedPart(makeMesh('compost_soil_mound', soilGeo, matSoil));
    soilMesh.position.set(0, soilY, 0);
    animGroup.add(soilMesh);
    soilGeo.dispose();

    // Stylized half-eaten apple
    const appleGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0.004 * S], [0.030 * S, 0.018 * S],
      [0.028 * S, 0.036 * S], [0.016 * S, 0.046 * S], [0, 0.042 * S]
    ], 14, null, 35);
    const appleMesh = markNamedPart(makeMesh('compost_apple', appleGeo, matApple));
    appleMesh.position.set(-0.045 * S, soilY + 0.014 * S, 0.028 * S);
    appleMesh.rotation.set(0.35, 0.4, -0.45);
    animGroup.add(appleMesh);
    appleGeo.dispose();

    const stemGeo = new THREE.CylinderGeometry(0.0025 * S, 0.0032 * S, 0.018 * S, 6);
    const appleStem = makeMesh('compost_apple_stem', stemGeo, matWood);
    appleStem.position.set(-0.028 * S, soilY + 0.052 * S, 0.038 * S);
    appleStem.rotation.set(0.35, 0.4, -0.45);
    animGroup.add(appleStem);
    stemGeo.dispose();

    // Carrot stub with green leafy tuft
    const carrotGeo = makeLatheProfile([
      [0, 0], [0.006 * S, 0.008 * S], [0.014 * S, 0.038 * S],
      [0.018 * S, 0.068 * S], [0.014 * S, 0.074 * S], [0, 0.074 * S]
    ], 12, null, 35);
    const carrotMesh = markNamedPart(makeMesh('compost_carrot', carrotGeo, matCarrot));
    carrotMesh.position.set(0.044 * S, soilY + 0.024 * S, -0.022 * S);
    carrotMesh.rotation.set(0.78, -0.55, 0.92);
    animGroup.add(carrotMesh);
    carrotGeo.dispose();

    const leafGeo = makeSmoothBlob(0.018 * S, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.0, scaleX: 1.5, scaleY: 0.45, scaleZ: 0.85, seed: 31
    });
    for (const [li, lx, lz, ry] of [[1, 0.026, -0.048, 0.4], [2, 0.048, -0.054, -0.6]]) {
      const lf = makeMesh(`compost_carrot_leaf_${li}`, leafGeo, matLeaf);
      lf.position.set(lx * S, soilY + 0.048 * S, lz * S);
      lf.rotation.set(0.25, ry, 0.2);
      animGroup.add(lf);
    }
    leafGeo.dispose();

    // Curved banana peel strip
    const peelGeo = makeTaperedTube([
      [-0.025 * S, soilY + 0.034 * S, -0.042 * S],
      [0.006 * S, soilY + 0.054 * S, -0.012 * S],
      [0.036 * S, soilY + 0.040 * S, 0.036 * S],
      [0.056 * S, soilY + 0.022 * S, 0.054 * S]
    ], [0.008 * S, 0.014 * S, 0.012 * S, 0.006 * S], 14, 8, { profile: 'ribbon', aspect: 0.42 });
    const peelMesh = markNamedPart(makeMesh('compost_banana_peel', peelGeo, matBanana));
    animGroup.add(peelMesh);
    peelGeo.dispose();

    // Cracked eggshell pieces
    const eggGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.SphereGeometry(0.022 * S, 8, 6, 0, Math.PI * 2, 0, Math.PI * 0.58)));
    for (const [ei, ex, ez, rx, rz] of [[1, -0.036, -0.028, 2.5, 0.4], [2, 0.006, 0.054, 0.45, -0.6]]) {
      const egg = makeMesh(`compost_eggshell_${ei}`, eggGeo, matCream);
      egg.position.set(ex * S, soilY + 0.026 * S, ez * S);
      egg.rotation.set(rx, ei * 1.1, rz);
      animGroup.add(egg);
    }
    eggGeo.dispose();
  }

  // 10. Articulated Hollow Domed Lid (lid_pivot at upper-rear rim Z <= 0, opens -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });
  const lidCenterZ = -L.lidHingeZ;

  // Hollow double-walled domed lid shell (watertight LatheProfile)
  const lidOuterR = L.rTop + 0.016 * S;
  const lidInnerR = L.rTop - 0.004 * S;
  const lidProfile = [
    [0, L.lidDomeH - 0.012 * S],
    [lidInnerR * 0.52, L.lidDomeH - 0.016 * S],
    [lidInnerR * 0.88, 0.022 * S],
    [lidInnerR, 0.002 * S],
    [lidOuterR, 0.002 * S],
    [lidOuterR, 0.016 * S],
    [lidOuterR * 0.94, 0.034 * S],
    [lidOuterR * 0.72, L.lidDomeH * 0.84],
    [lidOuterR * 0.36, L.lidDomeH * 0.98],
    [0, L.lidDomeH]
  ];
  const lidGeo = makeLatheProfile(lidProfile, 28, null, 38);
  const lidMesh = markNamedPart(makeMesh('pail_lid_dome', lidGeo, matBody));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Rubber odor-seal gasket ring under lid rim
  const gasketGeo = new THREE.TorusGeometry(L.rTop + 0.004 * S, 0.007 * S, 8, 28);
  const gasketMesh = makeMesh('pail_lid_gasket', gasketGeo, matRubber);
  gasketMesh.rotation.x = Math.PI / 2;
  gasketMesh.position.set(0, 0.002 * S, lidCenterZ);
  lidOffset.add(gasketMesh);
  gasketGeo.dispose();

  // Lid rear hinge leaf strap bridging to hinge barrel
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.016 * S, 0.036 * S, 0.005 * S, 1, 2.4));
  const hingeStrap = makeMesh('pail_lid_hinge_strap', strapGeo, matHardware);
  hingeStrap.position.set(0, 0.008 * S, 0.016 * S);
  lidOffset.add(hingeStrap);
  strapGeo.dispose();

  // Front thumb-lift latch tab on lid rim
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.014 * S, 0.028 * S, 0.005 * S, 1, 2.4));
  const lidLatch = markNamedPart(makeMesh('pail_lid_latch', latchGeo, matHardware));
  lidLatch.position.set(0, 0.008 * S, lidCenterZ + lidOuterR + 0.008 * S);
  lidOffset.add(lidLatch);
  latchGeo.dispose();

  // Top crown handle + optional charcoal filter vent assembly
  if (L.hasFilterVent) {
    const ventCollarGeo = makeLatheProfile([
      [0, 0],
      [L.rVent + 0.008 * S, 0],
      [L.rVent + 0.008 * S, 0.012 * S],
      [L.rVent, 0.018 * S],
      [0, 0.018 * S]
    ], 24, null, 35);
    const ventCollar = markNamedPart(makeMesh('pail_vent_collar', ventCollarGeo, matHardware));
    ventCollar.position.set(0, L.lidDomeH - 0.006 * S, lidCenterZ);
    lidOffset.add(ventCollar);
    ventCollarGeo.dispose();

    const matVentDecal = makeCanvasDecal('mat_vent_perf_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B2E33';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#15171A';
      const cx = w * 0.5;
      const cy = h * 0.5;
      for (const [ringR, count] of [[w * 0.14, 6], [w * 0.28, 12], [w * 0.40, 18]]) {
        for (let i = 0; i < count; i++) {
          const a = (i / count) * Math.PI * 2;
          ctx2d.beginPath();
          ctx2d.arc(cx + Math.cos(a) * ringR, cy + Math.sin(a) * ringR, w * 0.032, 0, Math.PI * 2);
          ctx2d.fill();
        }
      }
      ctx2d.strokeStyle = pal.hardware;
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
      ctx2d.stroke();
    }, { width: 128, height: 128, clipCircle: true, roughness: 0.72, metalness: 0.25 });

    mountSurfaceDecal('pail_vent_disc_decal', ventCollar, matVentDecal, [L.rVent * 1.78, L.rVent * 1.78], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: lidOffset
    });

    // Radial louver fins around vent collar
    const finGeo = makeRoundedBox(0.008 * S, 0.010 * S, 0.022 * S, 0.003 * S, 1, 2.2);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const fin = makeMesh(`pail_vent_fin_${i + 1}`, finGeo, matHardware);
      fin.position.set(Math.sin(a) * (L.rVent * 0.68), L.lidDomeH + 0.012 * S, lidCenterZ + Math.cos(a) * (L.rVent * 0.68));
      fin.rotation.y = a;
      lidOffset.add(fin);
    }
    finGeo.dispose();

    // Underside activated carbon filter disc (visible when lid opens!)
    const carbonGeo = new THREE.CylinderGeometry(L.rVent * 1.12, L.rVent * 1.12, 0.012 * S, 20);
    const carbonDisc = markNamedPart(makeMesh('pail_inner_charcoal_filter', carbonGeo, matCharcoal));
    carbonDisc.position.set(0, L.lidDomeH - 0.018 * S, lidCenterZ);
    lidOffset.add(carbonDisc);
    carbonGeo.dispose();

    // Arch handle spanning cleanly over the vent collar
    const archGeo = makeTaperedTube([
      [-L.rVent * 1.05, L.lidDomeH - 0.002 * S, lidCenterZ],
      [-L.rVent * 0.85, L.lidDomeH + 0.044 * S, lidCenterZ],
      [0, L.lidDomeH + 0.056 * S, lidCenterZ],
      [L.rVent * 0.85, L.lidDomeH + 0.044 * S, lidCenterZ],
      [L.rVent * 1.05, L.lidDomeH - 0.002 * S, lidCenterZ]
    ], 0.009 * S, 18, 10, { profile: 'round' });
    const lidArch = markNamedPart(makeMesh('pail_lid_handle_arch', archGeo, matHardware));
    lidOffset.add(lidArch);
    archGeo.dispose();
  } else {
    // Classic turned wooden knob on smooth lid dome
    const knobGeo = makeLatheProfile([
      [0, 0],
      [0.014 * S, 0],
      [0.012 * S, 0.014 * S],
      [0.028 * S, 0.024 * S],
      [0.030 * S, 0.034 * S],
      [0.020 * S, 0.042 * S],
      [0, 0.044 * S]
    ], 16, null, 35);
    const lidKnob = markNamedPart(makeMesh('pail_lid_knob', knobGeo, matWood));
    lidKnob.position.set(0, L.lidDomeH - 0.004 * S, lidCenterZ);
    lidOffset.add(lidKnob);
    knobGeo.dispose();
  }

  // 11. Sockets & Collider
  addSocket('interior_socket', animGroup, [0, L.footH + L.bodyH * 0.56, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomeH + (L.hasFilterVent ? 0.062 * S : 0.042 * S), lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_compost_pail_body',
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