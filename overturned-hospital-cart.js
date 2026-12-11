// Asset: overturned_hospital_cart | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Tipped hospital crash cart resting on its side bumpers with sliding drawer, hinged sharps lid, casters, and spilled supplies.
export const meta = {
  id: 'overturned_hospital_cart',
  name: 'Overturned Hospital Cart',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'environmental_cover', 'customizable_colorway'],
  sceneTags: ['hospital', 'medical', 'cart', 'overturned', 'debris', 'emergency', 'clinic', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the sliding middle medical drawer for lootable medkits or supplies',
    top_stack: 'Upward-facing side surface of the overturned cart for stacking debris or small props',
    slot_1: 'Floor spill zone near the overturned top tray for extra pickup items'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'emergency_red',
      options: ['emergency_red', 'clinical_teal', 'abandoned_steel']
    },
    cartLength: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.72,
      max: 1.12,
      step: 0.04
    },
    hasSpilledSupplies: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideEquipment: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.45,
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
      label: 'Emergency Crash Cart',
      values: {
        colorway: 'emergency_red',
        cartLength: 0.88,
        hasSpilledSupplies: true,
        hasSideEquipment: true,
        openAmount: 0.45,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Stripped Clinic Trolley',
      values: {
        colorway: 'clinical_teal',
        cartLength: 0.72,
        hasSpilledSupplies: false,
        hasSideEquipment: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Overturned Trauma Rig',
      values: {
        colorway: 'emergency_red',
        cartLength: 1.12,
        hasSpilledSupplies: true,
        hasSideEquipment: true,
        openAmount: 0.85,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Quarantine Outbreak Cart',
      values: {
        colorway: 'abandoned_steel',
        cartLength: 0.92,
        hasSpilledSupplies: true,
        hasSideEquipment: true,
        openAmount: 0.65,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Spilled Surgical Cart',
      values: {
        colorway: 'clinical_teal',
        cartLength: 0.96,
        hasSpilledSupplies: true,
        hasSideEquipment: false,
        openAmount: 0.3,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'medical_first_aid_kit',
    'hospital_iv_stand',
    'emergency_oxygen_cylinder',
    'biohazard_waste_bin'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['emergency_red', 'clinical_teal', 'abandoned_steel'], 'emergency_red');
  const cartLength = clamp(options.cartLength, 0.72, 1.12, 0.88);
  const hasSpilledSupplies = options.hasSpilledSupplies !== undefined ? Boolean(options.hasSpilledSupplies) : true;
  const hasSideEquipment = options.hasSideEquipment !== undefined ? Boolean(options.hasSideEquipment) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, cartLength, hasSpilledSupplies, hasSideEquipment, openAmount, nightMode, scale: scaleVal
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
    emergency_red: {
      body: '#E8EEF2',
      drawer: '#C93B4B',
      drawerAlt: '#D9535F',
      steel: '#BCC7D2',
      iron: '#3E4652',
      rubber: '#2B3038',
      sharps: '#D9383A',
      tank: '#2F8A5B',
      vial: '#2F6FD6',
      led: '#00E5FF'
    },
    clinical_teal: {
      body: '#E4EFF1',
      drawer: '#2B8C8A',
      drawerAlt: '#3BA3A0',
      steel: '#C4CFD8',
      iron: '#3A434D',
      rubber: '#303640',
      sharps: '#E07A2E',
      tank: '#3A7CA5',
      vial: '#3FB950',
      led: '#3FB950'
    },
    abandoned_steel: {
      body: '#C6CDD4',
      drawer: '#B8722A',
      drawerAlt: '#9C5E22',
      steel: '#9EA8B3',
      iron: '#353C45',
      rubber: '#252930',
      sharps: '#C84432',
      tank: '#4C6B53',
      vial: '#D4A24C',
      led: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.emergency_red;

  const S = scaleVal;
  const cartLenX = cartLength * S;
  const cartH = 0.56 * S;
  const cartD = 0.48 * S;
  const bumperPadH = 0.028 * S;
  const cartCenterY = bumperPadH + cartH * 0.5;
  const bayBorder = 0.036 * S;
  const bayDepth = cartD * 0.62;
  const innerBayX = cartLenX - bayBorder * 2;
  const innerBayY = cartH - bayBorder * 2;
  const drawerGap = 0.014 * S;
  const drawerSlotX = (innerBayX - drawerGap * 4) / 3;
  const lowDrawerX = -innerBayX * 0.5 + drawerGap + drawerSlotX * 0.5;
  const midDrawerX = 0;
  const topDrawerX = innerBayX * 0.5 - drawerGap - drawerSlotX * 0.5;
  const drawerDepthZ = bayDepth * 0.86;
  const drawerRestZ = cartD * 0.5 - drawerDepthZ * 0.5 + 0.012 * S;
  const topDeckX = cartLenX * 0.5 + 0.022 * S;
  const basePlateX = -cartLenX * 0.5 - 0.018 * S;
  const rWheel = 0.048 * S;
  const rRail = 0.011 * S;
  const rTank = 0.056 * S;
  const rPole = 0.010 * S;
  const rBottle = 0.024 * S;
  const rGauze = 0.032 * S;
  const sharpsW = 0.21 * S;
  const sharpsH = 0.15 * S;
  const sharpsD = 0.17 * S;
  const sharpsX = -cartLenX * 0.16;
  const sharpsBaseY = bumperPadH + cartH;
  const sharpsZ = 0.04 * S;

  const L = strictLayout({
    S, cartLenX, cartH, cartD, bumperPadH, cartCenterY,
    bayBorder, bayDepth, innerBayX, innerBayY, drawerGap, drawerSlotX,
    lowDrawerX, midDrawerX, topDrawerX, drawerDepthZ, drawerRestZ,
    topDeckX, basePlateX, rWheel, rRail, rTank, rPole, rBottle, rGauze,
    sharpsW, sharpsH, sharpsD, sharpsX, sharpsBaseY, sharpsZ
  });

  const smoothVal = roleProfile.smoothness || 2.4;

  const matBody = makeMat('mat_cart_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.10, microKind: 'panel_lines'
  });
  const matDrawer = makeMat('mat_cart_drawer', 'secondary_trim', {
    color: pal.drawer, roughness: 0.36, metalness: 0.08
  });
  const matDrawerAlt = makeMat('mat_cart_drawer_alt', 'secondary_trim', {
    color: pal.drawerAlt, roughness: 0.38, metalness: 0.08
  });
  const matSteel = makeMat('mat_cart_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_cart_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_cart_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matSharps = makeMat('mat_cart_sharps', 'cloth_accent', {
    color: pal.sharps, roughness: 0.56, metalness: 0.02
  });
  const matTank = makeMat('mat_cart_tank', 'metal_hardware', {
    color: pal.tank, roughness: 0.32, metalness: 0.48, hdrMetalness: 0.80
  });
  const matBrass = makeMat('mat_cart_brass', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPlastic = makeMat('mat_cart_plastic', 'primary_surface', {
    color: '#F4F6F8', roughness: 0.76, metalness: 0.02
  });
  const matGauze = makeMat('mat_cart_gauze', 'cloth_accent', {
    color: '#EDE7DC', roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matVial = makeMat('mat_cart_vial', 'glass_clear', {
    color: pal.vial, roughness: 0.12, metalness: 0.14, transparent: true, opacity: 0.72, depthWrite: false
  });
  const matLed = makeMat('mat_cart_led', 'emissive_core', {
    color: pal.led,
    roughness: 0.14,
    metalness: 0.10,
    emissive: pal.led,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: pal.led,
    dayEmissiveIntensity: 0.22,
    nightEmissive: pal.led,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.emergency_red;
    if (matByName.mat_cart_body) matByName.mat_cart_body.color.set(p.body);
    if (matByName.mat_cart_drawer) matByName.mat_cart_drawer.color.set(p.drawer);
    if (matByName.mat_cart_drawer_alt) matByName.mat_cart_drawer_alt.color.set(p.drawerAlt);
    if (matByName.mat_cart_steel) matByName.mat_cart_steel.color.set(p.steel);
    if (matByName.mat_cart_iron) matByName.mat_cart_iron.color.set(p.iron);
    if (matByName.mat_cart_rubber) matByName.mat_cart_rubber.color.set(p.rubber);
    if (matByName.mat_cart_sharps) matByName.mat_cart_sharps.color.set(p.sharps);
    if (matByName.mat_cart_tank) matByName.mat_cart_tank.color.set(p.tank);
    if (matByName.mat_cart_vial) matByName.mat_cart_vial.color.set(p.vial);
    if (matByName.mat_cart_led) {
      matByName.mat_cart_led.color.set(p.led);
      setDayEmissive(matByName.mat_cart_led, p.led, 0.22);
      setNightEmissive(matByName.mat_cart_led, p.led, 1.45);
    }
  });

  // 1. Main Overturned Cart Chassis (Hollow +Z Drawer Bay)
  const chassisGeo = makeRecessedPanel(L.cartLenX, L.cartH, L.cartD, L.bayBorder, L.bayDepth, 0.015 * S, { upAxis: '+z' });
  const chassisMesh = markNamedPart(makeMesh('cart_chassis', chassisGeo, matBody));
  chassisMesh.position.set(0, L.cartCenterY, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  // Floor-resting rubber corner bumpers (-Y) and mirrored top-side bumpers (+Y)
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.bumperPadH + 0.008 * S, L.cartD + 0.028 * S, 0.012 * S, 2, smoothVal));
  for (const [bxIdx, bx] of [-L.cartLenX * 0.5 + 0.048 * S, L.cartLenX * 0.5 - 0.048 * S].entries()) {
    const botBumper = makeMesh(`cart_bumper_bot_${bxIdx + 1}`, bumperGeo, matRubber);
    botBumper.position.set(bx, (L.bumperPadH + 0.008 * S) * 0.5, 0);
    animGroup.add(botBumper);

    const topBumper = makeMesh(`cart_bumper_top_${bxIdx + 1}`, bumperGeo, matRubber);
    topBumper.position.set(bx, L.bumperPadH + L.cartH + L.bumperPadH * 0.5 - 0.004 * S, 0);
    animGroup.add(topBumper);
  }
  bumperGeo.dispose();

  // Horizontal drawer divider rails inside +Z bay
  const divRailGeo = makeRoundedBox(0.012 * S, L.innerBayY - 0.008 * S, 0.026 * S, 0.003 * S, 1, 2.6);
  for (const [dIdx, dx] of [L.lowDrawerX + L.drawerSlotX * 0.5 + L.drawerGap * 0.5, L.topDrawerX - L.drawerSlotX * 0.5 - L.drawerGap * 0.5].entries()) {
    const rail = makeMesh(`cart_drawer_divider_${dIdx + 1}`, divRailGeo, matIron);
    rail.position.set(dx, L.cartCenterY, L.cartD * 0.5 - 0.036 * S);
    animGroup.add(rail);
  }
  divRailGeo.dispose();

  // 2. Three Medical Drawers (Lower, Sliding Middle, Upper)
  const makeDrawerFrontAssembly = (prefix, parentNode, posXYZ, slotW, matFace, isOpenHollow) => {
    const fThick = 0.024 * S;
    const faceH = L.innerBayY - 0.018 * S;
    const faceGeo = bakeConvexEdgeHighlight(makeRoundedBox(slotW - 0.006 * S, faceH, fThick, 0.008 * S, 2, smoothVal));
    const faceMesh = markNamedPart(makeMesh(`${prefix}_face`, faceGeo, matFace));
    faceMesh.position.set(posXYZ[0], posXYZ[1], posXYZ[2] + L.drawerDepthZ * 0.5);
    parentNode.add(faceMesh);
    faceGeo.dispose();

    const pullLen = faceH * 0.56;
    const pullBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, pullLen, 0.016 * S, 0.005 * S, 1, 2.5));
    const pullBar = makeMesh(`${prefix}_handle`, pullBarGeo, matSteel);
    pullBar.position.set(posXYZ[0] + slotW * 0.22, posXYZ[1], posXYZ[2] + L.drawerDepthZ * 0.5 + fThick * 0.5 + 0.020 * S);
    parentNode.add(pullBar);
    pullBarGeo.dispose();

    const postGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.026 * S, 8);
    postGeo.rotateX(Math.PI / 2);
    for (const [pIdx, py] of [-pullLen * 0.36, pullLen * 0.36].entries()) {
      const post = makeMesh(`${prefix}_handle_post_${pIdx + 1}`, postGeo, matSteel);
      post.position.set(posXYZ[0] + slotW * 0.22, posXYZ[1] + py, posXYZ[2] + L.drawerDepthZ * 0.5 + fThick * 0.5 + 0.008 * S);
      parentNode.add(post);
    }
    postGeo.dispose();

    if (isOpenHollow) {
      const trayGeo = makeRecessedPanel(slotW - 0.018 * S, faceH - 0.018 * S, L.drawerDepthZ - 0.016 * S, 0.016 * S, (slotW - 0.018 * S) * 0.72, 0.006 * S, { upAxis: '+x' });
      const trayMesh = markNamedPart(makeMesh(`${prefix}_tray`, trayGeo, matPlastic));
      trayMesh.position.set(posXYZ[0], posXYZ[1], posXYZ[2]);
      parentNode.add(trayMesh);
      trayGeo.dispose();
    } else {
      const boxGeo = makeRoundedBox(slotW - 0.020 * S, faceH - 0.020 * S, L.drawerDepthZ * 0.72, 0.006 * S, 1, 2.5);
      const boxMesh = makeMesh(`${prefix}_body`, boxGeo, matPlastic);
      boxMesh.position.set(posXYZ[0], posXYZ[1], posXYZ[2] + L.drawerDepthZ * 0.08);
      parentNode.add(boxMesh);
      boxGeo.dispose();
    }
    return faceMesh;
  };

  // Lower drawer (slightly ajar)
  makeDrawerFrontAssembly('drawer_low', animGroup, [L.lowDrawerX, L.cartCenterY, L.drawerRestZ + 0.018 * S], L.drawerSlotX, matDrawerAlt, false);

  // Upper drawer (slightly popped out)
  const upperFace = makeDrawerFrontAssembly('drawer_top', animGroup, [L.topDrawerX, L.cartCenterY, L.drawerRestZ + 0.042 * S], L.drawerSlotX, matDrawer, false);

  // Middle drawer (articulated prismatic_slide pivot)
  const drawerMidPivot = markNamedPart(mountPivotAtLocal('drawer_mid_pivot', animGroup, [L.midDrawerX, L.cartCenterY, L.drawerRestZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.28 * S] },
    defaultOpenRatio: openAmount
  }));
  const drawerMidOffset = makeOffsetGroup(drawerMidPivot, 'drawer_mid_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, openAmount * 0.24 * S]
  });
  makeDrawerFrontAssembly('drawer_mid', drawerMidOffset, [0, 0, 0], L.drawerSlotX, matDrawer, true);

  // Medical supplies tucked inside the hollow sliding middle drawer
  const innerGauzeGeo = makeRoundedBox(0.044 * S, 0.11 * S, 0.085 * S, 0.008 * S, 1, 2.4);
  const innerGauze = makeMesh('drawer_mid_gauze_pack', innerGauzeGeo, matGauze);
  innerGauze.position.set(-0.012 * S, -0.065 * S, 0.02 * S);
  drawerMidOffset.add(innerGauze);
  innerGauzeGeo.dispose();

  const innerBoxGeo = makeRoundedBox(0.042 * S, 0.095 * S, 0.075 * S, 0.006 * S, 1, 2.4);
  const innerBox = makeMesh('drawer_mid_med_pack', innerBoxGeo, matSharps);
  innerBox.position.set(-0.014 * S, 0.075 * S, -0.02 * S);
  drawerMidOffset.add(innerBox);
  innerBoxGeo.dispose();

  // Emergency Cross Decal on upper drawer front
  const matCrossDecal = makeCanvasDecal('mat_cart_cross_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(w * 0.40, h * 0.18, w * 0.20, h * 0.64);
    ctx2d.fillRect(w * 0.18, h * 0.40, w * 0.64, h * 0.20);
  }, { width: 128, height: 128, roughness: 0.36, metalness: 0.05 });
  mountSurfaceDecal('cart_front_cross_decal', upperFace, matCrossDecal, [0.095 * S, 0.095 * S], {
    face: '+z',
    offsetUV: [-0.036 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Original Cart Top Deck (+X Face): Molded Countertop, Guardrail, Push Handle & Status LED
  const topDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.cartH + 0.036 * S, L.cartD + 0.036 * S, 0.014 * S, 2, smoothVal));
  const topDeck = markNamedPart(makeMesh('cart_top_deck', topDeckGeo, matBody));
  topDeck.position.set(L.topDeckX, L.cartCenterY, 0);
  animGroup.add(topDeck);
  topDeckGeo.dispose();

  // Stainless steel perimeter guardrail on +X top deck
  const railX = L.topDeckX + 0.068 * S;
  const rHalfY = L.cartH * 0.44;
  const rHalfZ = L.cartD * 0.44;
  const railPts = [
    [railX, L.cartCenterY - rHalfY, -rHalfZ],
    [railX, L.cartCenterY + rHalfY, -rHalfZ],
    [railX, L.cartCenterY + rHalfY, rHalfZ],
    [railX, L.cartCenterY - rHalfY, rHalfZ]
  ];
  const railGeo = makeTaperedTube(railPts, L.rRail, 24, 8, { closed: true, profile: 'round' });
  const railMesh = markNamedPart(makeMesh('cart_top_guardrail', railGeo, matSteel));
  animGroup.add(railMesh);
  railGeo.dispose();

  for (const [rpIdx, rp] of railPts.entries()) {
    const post = makeStrutBetween(
      `cart_rail_post_${rpIdx + 1}`,
      [L.topDeckX + 0.010 * S, rp[1], rp[2]],
      [railX, rp[1], rp[2]],
      L.rRail * 0.85,
      matSteel,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
    post.name = `cart_rail_post_${rpIdx + 1}`;
  }

  // Ergonomic push handle extending from +X / +Y top edge
  const handlePts = [
    [L.topDeckX + 0.008 * S, L.cartCenterY + L.cartH * 0.48, -L.cartD * 0.34],
    [L.topDeckX + 0.072 * S, L.cartCenterY + L.cartH * 0.56, -L.cartD * 0.32],
    [L.topDeckX + 0.072 * S, L.cartCenterY + L.cartH * 0.56, L.cartD * 0.32],
    [L.topDeckX + 0.008 * S, L.cartCenterY + L.cartH * 0.48, L.cartD * 0.34]
  ];
  const pushHandleGeo = makeTaperedTube(handlePts, 0.013 * S, 20, 8, { profile: 'round' });
  const pushHandle = markNamedPart(makeMesh('cart_push_handle', pushHandleGeo, matSteel));
  animGroup.add(pushHandle);
  pushHandleGeo.dispose();

  const gripSleeveGeo = new THREE.CylinderGeometry(0.017 * S, 0.017 * S, L.cartD * 0.46, 10);
  gripSleeveGeo.rotateX(Math.PI / 2);
  const gripSleeve = makeMesh('cart_push_grip', gripSleeveGeo, matRubber);
  gripSleeve.position.set(L.topDeckX + 0.072 * S, L.cartCenterY + L.cartH * 0.56, 0);
  animGroup.add(gripSleeve);
  gripSleeveGeo.dispose();

  // Emergency status LED housing + glowing bar on +X / +Z corner (<= 10% emissive accent)
  const ledHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.095 * S, 0.028 * S, 0.006 * S, 1, 2.5));
  const ledHousing = makeMesh('cart_led_housing', ledHousingGeo, matIron);
  ledHousing.position.set(L.topDeckX + 0.028 * S, L.cartCenterY + L.cartH * 0.24, L.cartD * 0.46);
  animGroup.add(ledHousing);
  ledHousingGeo.dispose();

  const ledStripGeo = makeRoundedBox(0.014 * S, 0.072 * S, 0.016 * S, 0.004 * S, 1, 2.2);
  const ledStrip = markNamedPart(makeMesh('cart_status_led', ledStripGeo, matLed, false));
  ledStrip.position.set(L.topDeckX + 0.036 * S, L.cartCenterY + L.cartH * 0.24, L.cartD * 0.472);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  // 4. Original Cart Base Skirt & 4 Swivel Caster Wheels (-X Face)
  const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.cartH + 0.024 * S, L.cartD + 0.024 * S, 0.012 * S, 2, smoothVal));
  const basePlate = markNamedPart(makeMesh('cart_base_skirt', basePlateGeo, matIron));
  basePlate.position.set(L.basePlateX, L.cartCenterY, 0);
  animGroup.add(basePlate);
  basePlateGeo.dispose();

  // Watertight lathed rubber caster wheel + hubcap
  const wheelProfile = [
    [0, -0.016 * S],
    [L.rWheel * 0.86, -0.016 * S],
    [L.rWheel, -0.011 * S],
    [L.rWheel, 0.011 * S],
    [L.rWheel * 0.86, 0.016 * S],
    [0, 0.016 * S]
  ];
  const casterTireGeo = makeLatheProfile(wheelProfile, 16);
  casterTireGeo.rotateX(Math.PI / 2);

  const casterHubGeo = makeLatheProfile([
    [0, -0.019 * S],
    [L.rWheel * 0.50, -0.019 * S],
    [L.rWheel * 0.50, 0.019 * S],
    [0, 0.019 * S]
  ], 12);
  casterHubGeo.rotateX(Math.PI / 2);

  const mountPlateGeo = makeRoundedBox(0.014 * S, 0.062 * S, 0.062 * S, 0.004 * S, 1, 2.4);
  const casterCoords = [
    { tag: 'top_f', cy: L.cartCenterY + L.cartH * 0.36, cz: L.cartD * 0.34, swivel: 0.35, spinPivot: true },
    { tag: 'top_b', cy: L.cartCenterY + L.cartH * 0.36, cz: -L.cartD * 0.34, swivel: -0.45, spinPivot: false },
    { tag: 'bot_f', cy: L.cartCenterY - L.cartH * 0.36, cz: L.cartD * 0.34, swivel: 0.18, spinPivot: false },
    { tag: 'bot_b', cy: L.cartCenterY - L.cartH * 0.36, cz: -L.cartD * 0.34, swivel: -0.22, spinPivot: false }
  ];

  for (const c of casterCoords) {
    const plate = makeMesh(`caster_plate_${c.tag}`, mountPlateGeo, matSteel);
    plate.position.set(L.basePlateX - 0.022 * S, c.cy, c.cz);
    animGroup.add(plate);

    const wheelX = L.basePlateX - 0.072 * S;
    const fork = makeStrutBetween(
      `caster_fork_${c.tag}`,
      [L.basePlateX - 0.016 * S, c.cy, c.cz],
      [wheelX, c.cy, c.cz],
      [0.014 * S, 0.011 * S],
      matSteel,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
    fork.name = `caster_fork_${c.tag}`;

    if (c.spinPivot) {
      const wheelPivot = markNamedPart(mountPivotAtLocal('wheel_caster_pivot', animGroup, [wheelX, c.cy, c.cz], {
        role: 'caster_spin',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] }
      }));
      const tire = makeMesh('caster_tire_hero', casterTireGeo, matRubber);
      const hub = makeMesh('caster_hub_hero', casterHubGeo, matSteel);
      wheelPivot.add(tire, hub);
    } else {
      const tire = makeMesh(`caster_tire_${c.tag}`, casterTireGeo, matRubber);
      tire.position.set(wheelX, c.cy, c.cz);
      tire.rotation.x = c.swivel;
      animGroup.add(tire);

      const hub = makeMesh(`caster_hub_${c.tag}`, casterHubGeo, matSteel);
      hub.position.set(wheelX, c.cy, c.cz);
      hub.rotation.x = c.swivel;
      animGroup.add(hub);
    }
  }
  casterTireGeo.dispose();
  casterHubGeo.dispose();
  mountPlateGeo.dispose();

  // 5. Rear Service Backplate & Hospital Asset Decal (-Z Face for back_34 Polish)
  const rearPanelGeo = makeRecessedPanel(L.cartLenX * 0.78, L.cartH * 0.72, 0.024 * S, 0.028 * S, 0.012 * S, 0.006 * S, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('cart_rear_panel', rearPanelGeo, matBody));
  rearPanel.position.set(0, L.cartCenterY, -L.cartD * 0.5 - 0.008 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const louverGeo = makeRoundedBox(0.014 * S, L.cartH * 0.42, 0.010 * S, 0.003 * S, 1, 2.2);
  for (let i = 0; i < 4; i++) {
    const lx = -L.cartLenX * 0.24 + i * 0.042 * S;
    const louver = makeMesh(`cart_rear_vent_${i + 1}`, louverGeo, matIron);
    louver.position.set(lx, L.cartCenterY, -L.cartD * 0.5 - 0.015 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const matAssetTag = makeCanvasDecal('mat_cart_asset_tag', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3E4652';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(14, 14, w - 28, 34);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('WARD-04 CRASH', w * 0.5, 38, w - 36);
    ctx2d.fillStyle = '#2B3038';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('ID: MED-884', w * 0.5, 82, w - 36);
    for (let bx = 24; bx < w - 24; bx += 10) {
      ctx2d.fillRect(bx, 94, (bx % 20 === 0) ? 5 : 2, 22);
    }
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.05 });
  mountSurfaceDecal('cart_rear_asset_decal', rearPanel, matAssetTag, [0.22 * S, 0.11 * S], {
    face: '-z',
    offsetUV: [0.14 * S, 0.02 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 6. Optional Side & Rear Medical Equipment (Sharps Bin w/ Hinged Lid + O2 Tank + IV Pole)
  if (hasSideEquipment) {
    // Hollow sharps disposal bin mounted on +Y side face
    const sharpsGeo = makeRecessedPanel(L.sharpsW, L.sharpsH, L.sharpsD, 0.018 * S, L.sharpsH * 0.72, 0.008 * S, { upAxis: '+y' });
    const sharpsMesh = markNamedPart(makeMesh('cart_sharps_bin', sharpsGeo, matSharps));
    sharpsMesh.position.set(L.sharpsX, L.sharpsBaseY + L.sharpsH * 0.5 - 0.008 * S, L.sharpsZ);
    animGroup.add(sharpsMesh);
    sharpsGeo.dispose();

    // Mounting bracket securing sharps bin to cart side
    const binBracketGeo = makeRoundedBox(L.sharpsW + 0.028 * S, 0.024 * S, L.sharpsD + 0.024 * S, 0.006 * S, 1, 2.4);
    const binBracket = makeMesh('cart_sharps_bracket', binBracketGeo, matSteel);
    binBracket.position.set(L.sharpsX, L.sharpsBaseY + 0.012 * S, L.sharpsZ);
    animGroup.add(binBracket);
    binBracketGeo.dispose();

    // Hinged sharps lid (lid_pivot at upper-rear rim Z <= baseCenter.z, opens around -X)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.sharpsX, L.sharpsBaseY + L.sharpsH - 0.008 * S, L.sharpsZ - L.sharpsD * 0.5], {
      role: 'lid_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-95, 0] },
      defaultOpenRatio: openAmount
    }));
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 0.92, 0, 0] });

    const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sharpsW + 0.014 * S, 0.024 * S, L.sharpsD + 0.014 * S, 0.007 * S, 2, smoothVal));
    const lidMesh = markNamedPart(makeMesh('cart_sharps_lid', lidGeo, matPlastic));
    lidMesh.position.set(0, 0.012 * S, L.sharpsD * 0.5);
    lidOffset.add(lidMesh);
    lidGeo.dispose();

    const lidLipGeo = makeRoundedBox(0.068 * S, 0.012 * S, 0.022 * S, 0.004 * S, 1, 2.2);
    const lidLip = makeMesh('cart_sharps_lid_tab', lidLipGeo, matSharps);
    lidLip.position.set(0, 0.012 * S, L.sharpsD + 0.012 * S);
    lidOffset.add(lidLip);
    lidLipGeo.dispose();

    // Sharps warning decal on +Z face of sharps bin
    const matSharpsDecal = makeCanvasDecal('mat_sharps_warning_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFD166';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#2B3038';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#2B3038';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('SHARPS', w * 0.5, h * 0.48, w - 24);
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText('BIO-WASTE', w * 0.5, h * 0.78, w - 24);
    }, { width: 160, height: 96, roughness: 0.45, metalness: 0.04 });
    mountSurfaceDecal('cart_sharps_decal', sharpsMesh, matSharpsDecal, [0.13 * S, 0.075 * S], {
      face: '+z',
      offsetUV: [0, 0.008 * S],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Side chart pocket on +Y face (spaced cleanly away from sharps bin along +X)
    const chartPocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.036 * S, 0.24 * S, 0.008 * S, 1, 2.4));
    const chartPocket = makeMesh('cart_chart_pocket', chartPocketGeo, matBody);
    chartPocket.position.set(L.cartLenX * 0.22, L.sharpsBaseY + 0.014 * S, -0.02 * S);
    animGroup.add(chartPocket);
    chartPocketGeo.dispose();

    // Oxygen Cylinder mounted on -Z rear side
    const tankLen = 0.44 * S;
    const tankProfile = [
      [0, -tankLen * 0.5],
      [L.rTank * 0.92, -tankLen * 0.5],
      [L.rTank, -tankLen * 0.44],
      [L.rTank, tankLen * 0.30],
      [L.rTank * 0.72, tankLen * 0.42],
      [L.rTank * 0.30, tankLen * 0.48],
      [L.rTank * 0.30, tankLen * 0.52],
      [0, tankLen * 0.52]
    ];
    const tankGeo = makeLatheProfile(tankProfile, 16);
    tankGeo.rotateZ(-Math.PI / 2);
    const tankZ = -L.cartD * 0.5 - L.rTank - 0.026 * S;
    const tankY = L.cartCenterY + 0.06 * S;
    const tankMesh = markNamedPart(makeMesh('cart_oxygen_tank', tankGeo, matTank));
    tankMesh.position.set(-0.04 * S, tankY, tankZ);
    animGroup.add(tankMesh);
    tankGeo.dispose();

    // Brass valve & circular pressure gauge dial on oxygen cylinder
    const valveGeo = makeRoundedBox(0.054 * S, 0.034 * S, 0.034 * S, 0.006 * S, 1, 2.4);
    const valveMesh = makeMesh('cart_o2_valve', valveGeo, matBrass);
    valveMesh.position.set(-0.04 * S + tankLen * 0.54, tankY, tankZ);
    animGroup.add(valveMesh);
    valveGeo.dispose();

    const gaugeGeo = new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.016 * S, 14);
    gaugeGeo.rotateX(Math.PI / 2);
    const gaugeMesh = makeMesh('cart_o2_gauge', gaugeGeo, matBrass);
    gaugeMesh.position.set(-0.04 * S + tankLen * 0.54, tankY + 0.034 * S, tankZ);
    animGroup.add(gaugeMesh);
    gaugeGeo.dispose();

    const matGaugeDial = makeCanvasDecal('mat_o2_gauge_dial', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF9EC';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#2B3038';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 7;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.5);
      ctx2d.lineTo(w * 0.76, h * 0.28);
      ctx2d.stroke();
    }, { width: 128, height: 128, clipCircle: true, roughness: 0.25, metalness: 0.05 });
    mountSurfaceDecal('cart_o2_gauge_face', gaugeMesh, matGaugeDial, [0.044 * S, 0.044 * S], {
      face: '-z',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    // Twin steel straps clamping oxygen tank to -Z rear face
    for (const [stIdx, sx] of [-0.16 * S, 0.08 * S].entries()) {
      const strap = makeStrutBetween(
        `cart_o2_strap_${stIdx + 1}`,
        [sx, tankY, -L.cartD * 0.5 + 0.010 * S],
        [sx, tankY, tankZ],
        0.014 * S,
        matIron,
        { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
      );
      strap.name = `cart_o2_strap_${stIdx + 1}`;
    }

    // Bent stainless steel IV pole extending from +X / -Z rear corner
    const ivPts = [
      [L.topDeckX - 0.06 * S, L.cartCenterY + L.cartH * 0.34, -L.cartD * 0.5 - 0.012 * S],
      [L.topDeckX + 0.22 * S, L.cartCenterY + L.cartH * 0.36, -L.cartD * 0.5 - 0.022 * S],
      [L.topDeckX + 0.42 * S, L.cartCenterY + L.cartH * 0.28, -L.cartD * 0.5 - 0.045 * S]
    ];
    const ivPoleGeo = makeTaperedTube(ivPts, L.rPole, 14, 8, { profile: 'round' });
    const ivPole = markNamedPart(makeMesh('cart_iv_pole', ivPoleGeo, matSteel));
    animGroup.add(ivPole);
    ivPoleGeo.dispose();

    const ivHookGeo = makeTaperedTube([
      [L.topDeckX + 0.41 * S, L.cartCenterY + L.cartH * 0.28, -L.cartD * 0.5 - 0.115 * S],
      [L.topDeckX + 0.42 * S, L.cartCenterY + L.cartH * 0.28, -L.cartD * 0.5 - 0.045 * S],
      [L.topDeckX + 0.41 * S, L.cartCenterY + L.cartH * 0.28, -L.cartD * 0.5 + 0.025 * S]
    ], L.rPole * 0.65, 10, 6, { profile: 'round' });
    const ivHook = makeMesh('cart_iv_hook', ivHookGeo, matSteel);
    animGroup.add(ivHook);
    ivHookGeo.dispose();
  }

  // 7. Optional Spilled Medical Supplies on Floor (y = 0, clear of max drawer slide!)
  if (hasSpilledSupplies) {
    // Stainless steel instrument tray resting flat on floor near +X top end
    const trayW = 0.24 * S;
    const trayH = 0.032 * S;
    const trayD = 0.16 * S;
    const spillTrayGeo = makeRecessedPanel(trayW, trayH, trayD, 0.014 * S, trayH * 0.68, 0.006 * S, { upAxis: '+y' });
    const spillTray = markNamedPart(makeMesh('spill_instrument_tray', spillTrayGeo, matSteel));
    spillTray.position.set(L.topDeckX + 0.24 * S, trayH * 0.5, 0.12 * S);
    spillTray.rotation.y = 0.32;
    animGroup.add(spillTray);
    spillTrayGeo.dispose();

    // First-aid supply box resting flat on floor well in front of cart (+Z)
    const medBoxW = 0.21 * S;
    const medBoxH = 0.088 * S;
    const medBoxD = 0.15 * S;
    const medBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(medBoxW, medBoxH, medBoxD, 0.010 * S, 2, smoothVal));
    const medBox = markNamedPart(makeMesh('spill_med_box', medBoxGeo, matPlastic));
    medBox.position.set(-0.22 * S, medBoxH * 0.5, L.cartD * 0.5 + 0.36 * S);
    medBox.rotation.y = -0.38;
    animGroup.add(medBox);
    medBoxGeo.dispose();

    mountSurfaceDecal('spill_med_box_cross', medBox, matCrossDecal, [0.095 * S, 0.095 * S], {
      face: '+y',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    // Three scattered medicine vials lying cleanly on y = rBottle
    const bottleLen = 0.082 * S;
    const bottleProfile = [
      [0, -bottleLen * 0.5],
      [L.rBottle * 0.92, -bottleLen * 0.5],
      [L.rBottle, -bottleLen * 0.42],
      [L.rBottle, bottleLen * 0.22],
      [L.rBottle * 0.68, bottleLen * 0.34],
      [L.rBottle * 0.68, bottleLen * 0.5],
      [0, bottleLen * 0.5]
    ];
    const bottleGeo = makeLatheProfile(bottleProfile, 12);
    bottleGeo.rotateZ(Math.PI / 2);

    const capGeo = new THREE.CylinderGeometry(L.rBottle * 0.72, L.rBottle * 0.72, 0.018 * S, 10);
    capGeo.rotateZ(Math.PI / 2);

    const vialSpecs = [
      { x: L.topDeckX + 0.22 * S, z: -0.08 * S, yaw: 0.65 },
      { x: L.topDeckX + 0.34 * S, z: -0.02 * S, yaw: -0.85 },
      { x: 0.12 * S, z: L.cartD * 0.5 + 0.38 * S, yaw: 1.15 }
    ];
    for (const [vIdx, vs] of vialSpecs.entries()) {
      const bottle = makeMesh(`spill_vial_${vIdx + 1}`, bottleGeo, matVial);
      bottle.position.set(vs.x, L.rBottle, vs.z);
      bottle.rotation.y = vs.yaw;
      animGroup.add(bottle);

      const cap = makeMesh(`spill_vial_cap_${vIdx + 1}`, capGeo, matPlastic);
      cap.position.set(
        vs.x - Math.cos(vs.yaw) * (bottleLen * 0.44),
        L.rBottle,
        vs.z + Math.sin(vs.yaw) * (bottleLen * 0.44)
      );
      cap.rotation.y = vs.yaw;
      animGroup.add(cap);
    }
    bottleGeo.dispose();
    capGeo.dispose();

    // Rolled gauze bandage resting flat on y = 0
    const gauzeH = 0.064 * S;
    const gauzeProfile = [
      [0, 0],
      [L.rGauze, 0],
      [L.rGauze, gauzeH],
      [0, gauzeH]
    ];
    const gauzeGeo = makeLatheProfile(gauzeProfile, 14);
    const gauzeMesh = markNamedPart(makeMesh('spill_gauze_roll', gauzeGeo, matGauze));
    gauzeMesh.position.set(-0.02 * S, 0, L.cartD * 0.5 + 0.44 * S);
    animGroup.add(gauzeMesh);
    gauzeGeo.dispose();

    // Spilled IV fluid pouch cushion resting at y = 0 near +X tray
    const pouchGeo = makeSmoothBlob(0.068 * S, {
      wSeg: 12, hSeg: 8, amp: 0.06, freq: 2.2, scaleX: 1.25, scaleY: 0.34, scaleZ: 0.88, seed: 19
    });
    const pouchMesh = markNamedPart(makeMesh('spill_iv_pouch', pouchGeo, matVial));
    pouchMesh.position.set(L.topDeckX + 0.18 * S, 0.024 * S, 0.32 * S);
    pouchMesh.rotation.y = -0.42;
    animGroup.add(pouchMesh);
    pouchGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', drawerMidOffset, [0.02 * S, 0, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [L.cartLenX * 0.18, L.bumperPadH + L.cartH + 0.008 * S, 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.topDeckX + 0.38 * S, 0.004 * S, 0.24 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([chassisMesh, topDeck, basePlate], {
    name: 'col_cart_chassis',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });

  if (hasSpilledSupplies) {
    addAutoCollider(animGroup, {
      name: 'col_cart_full_envelope',
      type: 'box',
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