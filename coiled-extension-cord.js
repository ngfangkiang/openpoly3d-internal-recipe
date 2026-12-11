// Asset: coiled_extension_cord | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Stylized heavy-duty coiled extension cord with molded 3-outlet tap block, NEMA plug, cinch straps, and LED indicator.

export const meta = {
  id: 'coiled_extension_cord',
  name: 'Coiled Extension Cord',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'power_supply_prop', 'workshop_utility', 'customizable_colorway'],
  sceneTags: ['workshop', 'electrical', 'cable', 'cord', 'tool', 'utility', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 28, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center top of the coiled cord bundle for stacking small tools or workshop pickups',
    slot_1: 'Active power tap surface on the molded multi-outlet block for plugging in tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_orange',
      options: ['safety_orange', 'contractor_yellow', 'workshop_teal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coilRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.22,
      min: 0.17,
      max: 0.28,
      step: 0.01
    },
    coilTurns: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 4,
      max: 7,
      step: 1
    },
    hasCarryStrap: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Safety Orange 50ft Cord',
      values: { colorway: 'safety_orange', accentColor: '', coilRadius: 0.22, coilTurns: 5, hasCarryStrap: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Teal Utility Cord',
      values: { colorway: 'workshop_teal', accentColor: '', coilRadius: 0.17, coilTurns: 4, hasCarryStrap: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Contractor 100ft Coil',
      values: { colorway: 'contractor_yellow', accentColor: '', coilRadius: 0.28, coilTurns: 7, hasCarryStrap: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Live Powered Workshop Cord',
      values: { colorway: 'workshop_teal', accentColor: '#00E5FF', coilRadius: 0.23, coilTurns: 5, hasCarryStrap: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Loose Strapless Yellow Coil',
      values: { colorway: 'contractor_yellow', accentColor: '#FF9E2C', coilRadius: 0.25, coilTurns: 6, hasCarryStrap: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'heavy_duty_power_strip',
    'portable_work_light',
    'workshop_toolbox',
    'cordless_power_drill'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_orange', 'contractor_yellow', 'workshop_teal'], 'safety_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coilRadius = clamp(options.coilRadius, 0.17, 0.28, 0.22);
  const coilTurns = clampInt(options.coilTurns, 4, 7, 5);
  const hasCarryStrap = options.hasCarryStrap !== undefined ? Boolean(options.hasCarryStrap) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, coilRadius, coilTurns, hasCarryStrap, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    safety_orange:     { cable: '#E85D2A', rubber: '#2F343D', strap: '#3A414A', brass: '#D4A24C', steel: '#B8C4D0', tag: '#F2C14E', led: '#FF5A36' },
    contractor_yellow: { cable: '#E6B325', rubber: '#2A2E36', strap: '#3E3A35', brass: '#D9A74A', steel: '#B4C0CC', tag: '#E85D2A', led: '#3FB950' },
    workshop_teal:     { cable: '#2D8C82', rubber: '#2B313B', strap: '#38404A', brass: '#D4A24C', steel: '#BCC8D4', tag: '#F2C14E', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_orange;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const rCoil = coilRadius * S;
  const rCord = 0.0165 * S;
  const pitchR = rCord * 2.04;
  const nBot = Math.ceil(coilTurns / 2);
  const nTop = coilTurns - nBot;
  const yBot = rCord;
  const yTop = nTop < nBot ? rCord * 2.68 : rCord * 2.90;
  const bundleHalfW = Math.max(rCord * 1.4, (nBot - 1) * 0.5 * pitchR + rCord);
  const bundleTopY = yTop + rCord;
  const bundleCenterY = bundleTopY * 0.5;
  const bundleHalfH = bundleTopY * 0.5;
  const rOuter = rCoil + (nBot - 1) * 0.5 * pitchR;
  const rInner = Math.max(0.06 * S, rCoil - (nBot - 1) * 0.5 * pitchR);

  const plugW = 0.056 * S;
  const plugH = 0.046 * S;
  const plugL = 0.072 * S;
  const plugX = -Math.max(0.115 * S, rCoil * 0.58);
  const plugZ = rOuter + 0.095 * S;
  const plugY = plugH * 0.5;

  const outletW = 0.082 * S;
  const outletH = 0.048 * S;
  const outletD = 0.138 * S;
  const outletX = Math.max(0.125 * S, rCoil * 0.62);
  const outletZ = rOuter + 0.078 * S;

  const L = strictLayout({
    S, rCoil, rCord, pitchR, nBot, nTop, yBot, yTop,
    bundleHalfW, bundleTopY, bundleCenterY, bundleHalfH, rOuter, rInner,
    plugW, plugH, plugL, plugX, plugZ, plugY,
    outletW, outletH, outletD, outletX, outletZ,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matCable = makeMat('mat_cord_jacket', 'primary_surface', {
    color: pal.cable, roughness: 0.56, metalness: 0.04,
    microTexture: true, microKind: 'rubber', normalScale: 0.35
  });
  const matRubber = makeMat('mat_molded_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.76, metalness: 0.03,
    microTexture: true, microKind: 'rubber', normalScale: 0.45
  });
  const matGrip = makeMat('mat_grip_rubber', 'secondary_trim', {
    color: '#23272E', roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'knurled_grip', normalScale: 0.55
  });
  const matStrap = makeMat('mat_nylon_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.45
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_steel_hardware', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
  });
  const matTag = makeMat('mat_caution_tag', 'secondary_trim', {
    color: pal.tag, roughness: 0.52, metalness: 0.04
  });
  const matLed = makeMat('mat_power_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.25,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_orange;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_cord_jacket) matByName.mat_cord_jacket.color.set(p.cable);
    if (matByName.mat_molded_rubber) matByName.mat_molded_rubber.color.set(p.rubber);
    if (matByName.mat_nylon_strap) matByName.mat_nylon_strap.color.set(p.strap);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_steel_hardware) matByName.mat_steel_hardware.color.set(p.steel);
    if (matByName.mat_caution_tag) matByName.mat_caution_tag.color.set(p.tag);
    if (matByName.mat_power_led) {
      matByName.mat_power_led.color.set(lHex);
      setDayEmissive(matByName.mat_power_led, lHex, 0.25);
      setNightEmissive(matByName.mat_power_led, lHex, 1.45);
    }
  });

  // 1. Coiled Cable Stack (Bottom + Top Nested Helical Loops)
  const loopSegs = lodSeg(38, 22);
  const radSegs = lodSeg(10, 8);
  const botRadii = [];
  for (let i = 0; i < L.nBot; i++) {
    const rLoop = L.rCoil + (i - (L.nBot - 1) * 0.5) * L.pitchR;
    botRadii.push(rLoop);
    const phase = i * 1.35 + rand() * 0.4;
    const pts = [];
    for (let k = 0; k < 24; k++) {
      const a = (k / 24) * Math.PI * 2;
      const rWobble = Math.sin(a * 2 + phase) * 0.0028 * S;
      const yWobble = Math.cos(a * 3 + phase) * 0.0014 * S;
      pts.push([
        Math.cos(a) * (rLoop + rWobble),
        L.yBot + Math.max(0, yWobble),
        Math.sin(a) * (rLoop + rWobble)
      ]);
    }
    const loopGeo = makeTaperedTube(pts, L.rCord, { closed: true, tubularSeg: loopSegs, radialSeg: radSegs });
    const loopMesh = markNamedPart(makeMesh(`coil_loop_bot_${i + 1}`, loopGeo, matCable));
    animGroup.add(loopMesh);
    loopGeo.dispose();
  }

  for (let i = 0; i < L.nTop; i++) {
    const rLoop = L.nTop < L.nBot ? 0.5 * (botRadii[i] + botRadii[i + 1]) : botRadii[i];
    const phase = (i + L.nBot) * 1.45 + rand() * 0.4;
    const pts = [];
    for (let k = 0; k < 24; k++) {
      const a = (k / 24) * Math.PI * 2;
      const rWobble = Math.sin(a * 2 + phase) * 0.0032 * S;
      const yWobble = Math.sin(a * 3 + phase) * 0.0018 * S;
      pts.push([
        Math.cos(a) * (rLoop + rWobble),
        L.yTop + yWobble,
        Math.sin(a) * (rLoop + rWobble)
      ]);
    }
    const loopGeo = makeTaperedTube(pts, L.rCord, { closed: true, tubularSeg: loopSegs, radialSeg: radSegs });
    const loopMesh = markNamedPart(makeMesh(`coil_loop_top_${i + 1}`, loopGeo, matCable));
    animGroup.add(loopMesh);
    loopGeo.dispose();
  }

  // 2. Left & Right Heavy-Duty Cinch Straps + D-Ring Buckles
  const strapPts = [];
  const strapRx = L.bundleHalfW + 0.007 * S;
  const strapRy = L.bundleHalfH + 0.005 * S;
  for (let k = 0; k < 20; k++) {
    const a = (k / 20) * Math.PI * 2;
    const px = Math.cos(a) * strapRx;
    const py = Math.max(0.002 * S, L.bundleCenterY + Math.sin(a) * strapRy);
    strapPts.push([px, py, 0]);
  }
  const cinchGeo = makeTaperedTube(strapPts, 0.011 * S, {
    closed: true, profile: 'strap', aspect: 2.4, normalHint: [0, 0, 1],
    tubularSeg: lodSeg(26, 16), radialSeg: 8
  });
  const buckleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.022 * S, -0.016 * S], [0.022 * S, -0.016 * S], [0.022 * S, 0.016 * S], [-0.022 * S, 0.016 * S]],
    0.010 * S, 0.003 * S,
    { axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 1, holes: [[[-0.012 * S, -0.007 * S], [0.012 * S, -0.007 * S], [0.012 * S, 0.007 * S], [-0.012 * S, 0.007 * S]]] }
  ));
  const tabGeo = makeRoundedBox(0.032 * S, 0.009 * S, 0.028 * S, 0.003 * S, 1, 2.4);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const strapMesh = markNamedPart(makeMesh(`cinch_strap_${sideTag}`, cinchGeo, matStrap));
    strapMesh.position.set(sx * L.rCoil, 0, 0);
    animGroup.add(strapMesh);

    const buckleMesh = markNamedPart(makeMesh(`cinch_buckle_${sideTag}`, buckleGeo, matBrass));
    buckleMesh.position.set(sx * L.rCoil, L.bundleTopY + 0.009 * S, 0);
    animGroup.add(buckleMesh);

    const tabMesh = makeMesh(`cinch_velcro_tab_${sideTag}`, tabGeo, matRubber);
    tabMesh.position.set(sx * (L.rCoil + L.bundleHalfW * 0.45), L.bundleTopY + 0.008 * S, 0);
    tabMesh.rotation.z = -sx * 0.22;
    animGroup.add(tabMesh);
  }
  cinchGeo.dispose(); buckleGeo.dispose(); tabGeo.dispose();

  // 3. Rear Cord-Keeper Clip & Wall-Hang Eyelet (Back-3/4 Focal Detail)
  const rearClipPts = [];
  for (let k = 0; k < 20; k++) {
    const a = (k / 20) * Math.PI * 2;
    const pz = Math.cos(a) * strapRx;
    const py = Math.max(0.002 * S, L.bundleCenterY + Math.sin(a) * strapRy);
    rearClipPts.push([0, py, pz]);
  }
  const rearStrapGeo = makeTaperedTube(rearClipPts, 0.010 * S, {
    closed: true, profile: 'strap', aspect: 2.2, normalHint: [1, 0, 0],
    tubularSeg: lodSeg(24, 16), radialSeg: 8
  });
  const rearStrap = markNamedPart(makeMesh('rear_keeper_strap', rearStrapGeo, matStrap));
  rearStrap.position.set(0, 0, -L.rCoil);
  animGroup.add(rearStrap);
  rearStrapGeo.dispose();

  const rearClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.030 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  const rearClamp = markNamedPart(makeMesh('rear_keeper_clamp', rearClampGeo, matRubber));
  rearClamp.position.set(0, L.bundleCenterY, -(L.rCoil + L.bundleHalfW + 0.008 * S));
  animGroup.add(rearClamp);
  rearClampGeo.dispose();

  const hangLoopGeo = new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 8, 16);
  const hangLoop = markNamedPart(makeMesh('rear_hang_eyelet', hangLoopGeo, matSteel));
  hangLoop.rotation.x = Math.PI * 0.5;
  hangLoop.position.set(0, L.bundleCenterY, -(L.rCoil + L.bundleHalfW + 0.032 * S));
  animGroup.add(hangLoop);
  hangLoopGeo.dispose();

  // 4. Optional Arched Carry Handle Strap + Knurled Grip + Caution Tag (Structure Knob)
  if (hasCarryStrap) {
    const handleArchY = L.bundleTopY + 0.125 * S;
    const handleZ = -0.022 * S;
    const handlePts = [
      [-L.rCoil, L.bundleTopY + 0.004 * S, 0],
      [-L.rCoil * 0.72, L.bundleTopY + 0.095 * S, handleZ * 0.6],
      [0, handleArchY, handleZ],
      [L.rCoil * 0.72, L.bundleTopY + 0.095 * S, handleZ * 0.6],
      [L.rCoil, L.bundleTopY + 0.004 * S, 0]
    ];
    const handleStrapGeo = makeTaperedTube(handlePts, 0.011 * S, {
      profile: 'strap', aspect: 2.3, normalHint: [0, 0, 1],
      tubularSeg: lodSeg(26, 16), radialSeg: 8
    });
    const handleStrap = markNamedPart(makeMesh('carry_handle_strap', handleStrapGeo, matStrap));
    animGroup.add(handleStrap);
    handleStrapGeo.dispose();

    const gripGeo = makeRoundedBox(0.135 * S, 0.030 * S, 0.034 * S, 0.011 * S, 2, 2.2);
    const gripMesh = markNamedPart(makeMesh('carry_handle_grip', gripGeo, matGrip));
    gripMesh.position.set(0, handleArchY, handleZ);
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (const sx of [-1, 1]) {
      const riv = makeMesh(`carry_handle_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      riv.position.set(sx * (L.rCoil - 0.012 * S), L.bundleTopY + 0.016 * S, 0);
      animGroup.add(riv);
    }
    rivetGeo.dispose();

    const tagGeo = makeRoundedBox(0.058 * S, 0.006 * S, 0.034 * S, 0.002 * S, 1, 2.2);
    const tagMesh = markNamedPart(makeMesh('cord_caution_tag', tagGeo, matTag));
    tagMesh.position.set(-L.rCoil * 0.52, L.bundleTopY + 0.006 * S, -L.rCoil * 0.84);
    tagMesh.rotation.set(0.08, 0.55, -0.06);
    animGroup.add(tagMesh);
    tagGeo.dispose();

    const matTagDecal = makeCanvasDecal('mat_caution_tag_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F2C14E';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#23272E';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#23272E';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CAUTION 15A', w * 0.5, h * 0.5, w - 36);
    }, { width: 256, height: 128, roughness: 0.45, metalness: 0.04 });
    mountSurfaceDecal('cord_caution_tag_label', tagMesh, matTagDecal, [0.050 * S, 0.026 * S], {
      face: '+y', surfaceOffset: 0.003 * S, parent: animGroup
    });
  }

  // 5. Male NEMA Plug Lead & Sculpted 3-Prong Plug Assembly (Front-Right, -X, +Z)
  const plugYaw = -0.34;
  const plugSin = Math.sin(plugYaw);
  const plugCos = Math.cos(plugYaw);
  const plugBackX = L.plugX - plugSin * (L.plugL * 0.55);
  const plugBackZ = L.plugZ - plugCos * (L.plugL * 0.55);

  const maleLeadPts = [
    [-L.rOuter * 0.72, L.yBot, L.rOuter * 0.65],
    [-L.rOuter * 0.66, L.yBot, L.rOuter * 0.92],
    [plugBackX - plugSin * 0.045 * S, L.yBot, plugBackZ - plugCos * 0.045 * S],
    [plugBackX + plugSin * 0.012 * S, L.plugY, plugBackZ + plugCos * 0.012 * S]
  ];
  const maleLeadGeo = makeTaperedTube(maleLeadPts, L.rCord, { tubularSeg: lodSeg(22, 14), radialSeg: radSegs });
  const maleLeadMesh = markNamedPart(makeMesh('lead_male_cable', maleLeadGeo, matCable));
  animGroup.add(maleLeadMesh);
  maleLeadGeo.dispose();

  const malePlugGrp = makeGroup('male_plug_assembly');
  malePlugGrp.position.set(L.plugX, L.plugY, L.plugZ);
  malePlugGrp.rotation.y = plugYaw;
  animGroup.add(malePlugGrp);

  const bootProfile = [
    [0, -0.024 * S], [L.rCord * 1.15, -0.024 * S],
    [L.rCord * 1.25, -0.014 * S], [L.rCord * 1.08, -0.010 * S],
    [L.rCord * 1.38, -0.002 * S], [L.rCord * 1.18, 0.004 * S],
    [L.rCord * 1.52, 0.014 * S], [L.rCord * 1.56, 0.024 * S], [0, 0.024 * S]
  ];
  const bootGeo = makeLatheProfile(bootProfile, lodSeg(14, 10));
  const maleBoot = markNamedPart(makeMesh('plug_strain_boot', bootGeo, matRubber));
  maleBoot.rotation.x = Math.PI * 0.5;
  maleBoot.position.set(0, 0, -L.plugL * 0.5 - 0.014 * S);
  malePlugGrp.add(maleBoot);

  const plugBodyGeo = makeRoundedBox(L.plugW, L.plugH, L.plugL, 0.011 * S, 2, L.smoothness);
  const plugBody = markNamedPart(makeMesh('plug_housing', plugBodyGeo, matRubber));
  malePlugGrp.add(plugBody);
  plugBodyGeo.dispose();

  const plugCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plugW + 0.008 * S, L.plugH + 0.008 * S, 0.016 * S, 0.005 * S, 1, 2.4));
  const plugCollar = markNamedPart(makeMesh('plug_grip_collar', plugCollarGeo, matCable));
  plugCollar.position.set(0, 0, -L.plugL * 0.14);
  malePlugGrp.add(plugCollar);
  plugCollarGeo.dispose();

  const plugFaceGeo = makeRoundedBox(L.plugW * 0.84, L.plugH * 0.82, 0.010 * S, 0.004 * S, 1, 2.6);
  const plugFace = makeMesh('plug_face_plate', plugFaceGeo, matGrip);
  plugFace.position.set(0, 0, L.plugL * 0.5 - 0.001 * S);
  malePlugGrp.add(plugFace);
  plugFaceGeo.dispose();

  const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.0045 * S, 0.015 * S, 0.036 * S, 0.0015 * S, 1, 3.0));
  for (const sx of [-1, 1]) {
    const prong = markNamedPart(makeMesh(`plug_prong_${sx > 0 ? 'l' : 'r'}`, bladeGeo, matBrass));
    prong.position.set(sx * 0.013 * S, 0.006 * S, L.plugL * 0.5 + 0.012 * S);
    malePlugGrp.add(prong);
  }
  bladeGeo.dispose();

  const gndPinGeo = makeLatheProfile([
    [0, -0.012 * S], [0.0048 * S, -0.012 * S], [0.0048 * S, 0.022 * S], [0.0028 * S, 0.026 * S], [0, 0.026 * S]
  ], 10);
  const gndProng = markNamedPart(makeMesh('plug_prong_ground', gndPinGeo, matBrass));
  gndProng.rotation.x = Math.PI * 0.5;
  gndProng.position.set(0, -0.009 * S, L.plugL * 0.5 + 0.008 * S);
  malePlugGrp.add(gndProng);
  gndPinGeo.dispose();

  // 6. Female Multi-Outlet Block Lead & Tri-Tap Assembly (Front-Left, +X, +Z)
  const outYaw = 0.28;
  const outSin = Math.sin(outYaw);
  const outCos = Math.cos(outYaw);
  const outCenterZ = L.outletZ + L.outletD * 0.5;
  const outBackX = L.outletX - outSin * (L.outletD * 0.52);
  const outBackZ = outCenterZ - outCos * (L.outletD * 0.52);

  const femaleLeadPts = [
    [L.rOuter * 0.70, L.yBot, L.rOuter * 0.66],
    [L.rOuter * 0.68, L.yBot, L.rOuter * 0.90],
    [outBackX - outSin * 0.042 * S, L.yBot, outBackZ - outCos * 0.042 * S],
    [outBackX + outSin * 0.010 * S, L.outletH * 0.45, outBackZ + outCos * 0.010 * S]
  ];
  const femaleLeadGeo = makeTaperedTube(femaleLeadPts, L.rCord, { tubularSeg: lodSeg(22, 14), radialSeg: radSegs });
  const femaleLeadMesh = markNamedPart(makeMesh('lead_female_cable', femaleLeadGeo, matCable));
  animGroup.add(femaleLeadMesh);
  femaleLeadGeo.dispose();

  const outletGrp = makeGroup('outlet_block_assembly');
  outletGrp.position.set(L.outletX, L.outletH * 0.5, outCenterZ);
  outletGrp.rotation.y = outYaw;
  animGroup.add(outletGrp);

  const femaleBoot = markNamedPart(makeMesh('outlet_strain_boot', bootGeo, matRubber));
  femaleBoot.rotation.x = Math.PI * 0.5;
  femaleBoot.position.set(0, -0.002 * S, -L.outletD * 0.5 - 0.012 * S);
  outletGrp.add(femaleBoot);
  bootGeo.dispose();

  const outBodyGeo = makeRoundedBox(L.outletW, L.outletH, L.outletD, 0.012 * S, 2, L.smoothness);
  const outBody = markNamedPart(makeMesh('outlet_housing', outBodyGeo, matRubber));
  outletGrp.add(outBody);
  outBodyGeo.dispose();

  const outBumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.outletW + 0.010 * S, L.outletH * 0.46, L.outletD + 0.008 * S, 0.008 * S, 1, 2.4));
  const outBumper = markNamedPart(makeMesh('outlet_bumper_band', outBumperGeo, matCable));
  outBumper.position.set(0, -L.outletH * 0.06, 0);
  outletGrp.add(outBumper);
  outBumperGeo.dispose();

  const outDeckGeo = makeRecessedPanel(L.outletW * 0.78, 0.014 * S, L.outletD * 0.66, 0.008 * S, 0.008 * S, 0.003 * S, { upAxis: '+y' });
  const outDeck = markNamedPart(makeMesh('outlet_socket_deck', outDeckGeo, matGrip));
  outDeck.position.set(0, L.outletH * 0.5 + 0.002 * S, 0.008 * S);
  outletGrp.add(outDeck);
  outDeckGeo.dispose();

  const socketPadGeo = makeRoundedBox(L.outletW * 0.52, 0.007 * S, 0.022 * S, 0.0025 * S, 1, 2.6);
  const slotGeo = makeRoundedBox(0.0035 * S, 0.005 * S, 0.009 * S, 0.0008 * S, 1, 2.8);
  for (const [idx, oz] of [[1, -0.022 * S], [2, 0.008 * S], [3, 0.038 * S]]) {
    const pad = markNamedPart(makeMesh(`outlet_receptacle_${idx}`, socketPadGeo, matRubber));
    pad.position.set(0, L.outletH * 0.5 + 0.003 * S, oz);
    outletGrp.add(pad);

    for (const sx of [-1, 1]) {
      const slot = makeMesh(`outlet_contact_${idx}_${sx > 0 ? 'l' : 'r'}`, slotGeo, matBrass);
      slot.position.set(sx * 0.011 * S, L.outletH * 0.5 + 0.006 * S, oz);
      outletGrp.add(slot);
    }
  }
  socketPadGeo.dispose(); slotGeo.dispose();

  const ledBezelGeo = new THREE.TorusGeometry(0.0085 * S, 0.0025 * S, 8, 14);
  const ledBezel = markNamedPart(makeMesh('outlet_led_bezel', ledBezelGeo, matSteel));
  ledBezel.rotation.x = Math.PI * 0.5;
  ledBezel.position.set(0, L.outletH * 0.5 + 0.003 * S, -L.outletD * 0.36);
  outletGrp.add(ledBezel);
  ledBezelGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.0072 * S, 10, 8);
  const ledMesh = markNamedPart(makeMesh('outlet_power_led', ledGeo, matLed, false));
  ledMesh.scale.set(1.0, 0.58, 1.0);
  ledMesh.position.set(0, L.outletH * 0.5 + 0.004 * S, -L.outletD * 0.36);
  outletGrp.add(ledMesh);
  ledGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_outlet_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2229';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B325';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('12 AWG · 15A', w * 0.5, h * 0.36, w - 28);
    ctx2d.fillStyle = '#E6B325';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('125V HEAVY DUTY', w * 0.5, h * 0.70, w - 28);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.12 });
  mountSurfaceDecal('outlet_front_spec_label', outBody, matSpecDecal, [L.outletW * 0.72, L.outletH * 0.52], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: outletGrp
  });

  // 7. Standard Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.bundleTopY + 0.008 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', outletGrp, [0, L.outletH * 0.5 + 0.010 * S, 0.008 * S], [0, 0, 0], {
    accepts: ['tool', 'prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_coiled_extension_cord',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}