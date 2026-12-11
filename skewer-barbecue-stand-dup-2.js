// Asset: skewer_barbecue_stand | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Cozy artisan outdoor charcoal skewer BBQ cart with hollow vaulted lid, glowing embers, skewers & fold-down prep shelf.

export const meta = {
  id: 'skewer_barbecue_stand',
  name: 'Skewer Barbecue Stand',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'barbecue', 'grill', 'skewer', 'street_food', 'cooking', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the charcoal grill grate for placing food items or smoke/sizzle VFX',
    top_stack: 'Crown of the vaulted grill hood when closed',
    slot_1: 'Lower wooden storage shelf for charcoal bags or camp crates',
    slot_2: 'Fold-down side prep shelf for plates, marinades, or spice jars'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'charcoal_brass',
      options: ['charcoal_brass', 'crimson_street', 'copper_camp']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    grillWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.04,
      min: 0.80,
      max: 1.32,
      step: 0.04
    },
    skewerCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 0,
      max: 6,
      step: 1
    },
    hasSideShelf: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.55,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Charcoal & Brass Street Grill',
      values: { colorway: 'charcoal_brass', accentColor: '', grillWidth: 1.04, skewerCount: 5, hasSideShelf: true, openAmount: 0.55, nightMode: false }
    },
    compact_min: {
      label: 'Compact Closed Camp Grill',
      values: { colorway: 'copper_camp', accentColor: '', grillWidth: 0.80, skewerCount: 0, hasSideShelf: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Crimson Feast Cart',
      values: { colorway: 'crimson_street', accentColor: '', grillWidth: 1.32, skewerCount: 6, hasSideShelf: true, openAmount: 0.80, nightMode: false }
    },
    night_or_state: {
      label: 'Night Market Glowing Grill',
      values: { colorway: 'charcoal_brass', accentColor: '#FF6B2B', grillWidth: 1.08, skewerCount: 5, hasSideShelf: true, openAmount: 0.65, nightMode: true }
    },
    alt_silhouette: {
      label: 'Streamlined Street Stall',
      values: { colorway: 'crimson_street', accentColor: '#FF9E2C', grillWidth: 1.16, skewerCount: 4, hasSideShelf: false, openAmount: 0.45, nightMode: false }
    }
  },
  relatedAssets: [
    'camp_folding_stool',
    'wooden_picnic_table',
    'brass_camp_lantern',
    'portable_cooler_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['charcoal_brass', 'crimson_street', 'copper_camp'], 'charcoal_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const grillWidth = clamp(options.grillWidth, 0.80, 1.32, 1.04);
  const skewerCount = clampInt(options.skewerCount, 0, 6, 5);
  const hasSideShelf = options.hasSideShelf !== undefined ? Boolean(options.hasSideShelf) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.55);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, grillWidth, skewerCount, hasSideShelf, openAmount, nightMode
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
    charcoal_brass: { body: '#2F3640', trim: '#D4A24C', wood: '#9C6B3F', iron: '#3A414A', ember: '#FF7A24', signBg: '#2A2118' },
    crimson_street: { body: '#B8363E', trim: '#E0B254', wood: '#8B5A32', iron: '#343B44', ember: '#FF8A2B', signBg: '#4A181C' },
    copper_camp:    { body: '#4E5D52', trim: '#C87846', wood: '#A47244', iron: '#3D3834', ember: '#FF9E2C', signBg: '#27302A' }
  };
  const pal = PALETTES[colorway] || PALETTES.charcoal_brass;
  const emberHex = resolveHex(accentColor, pal.ember);

  const boxW = grillWidth;
  const boxD = 0.54;
  const boxH = 0.24;
  const legH = 0.66;
  const rWheel = 0.115;
  const wheelW = 0.048;
  const footH = 0.032;
  const rLeg = 0.020;
  const shelfY = 0.255;
  const shelfPlankH = 0.024;
  const lidH = 0.105;
  const archH = 0.125;
  const lidHingeY = legH + boxH;
  const lidHingeZ = -boxD * 0.5;
  const grateY = lidHingeY - 0.022;
  const innerW = boxW - 0.105;
  const innerD = boxD - 0.105;
  const sideShelfW = 0.30;
  const sideShelfD = boxD * 0.86;
  const legInsetX = boxW * 0.5 - 0.062;
  const legInsetZ = boxD * 0.5 - 0.062;

  const L = strictLayout({
    boxW, boxD, boxH, legH, rWheel, wheelW, footH, rLeg,
    shelfY, shelfPlankH, lidH, archH, lidHingeY, lidHingeZ,
    grateY, innerW, innerD, sideShelfW, sideShelfD, legInsetX, legInsetZ
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matBody = makeMat('mat_bbq_body', 'primary_surface', {
    color: pal.body, roughness: 0.38, metalness: 0.42, hdrMetalness: 0.72
  });
  const matTrim = makeMat('mat_bbq_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_bbq_steel', 'metal_hardware', {
    color: '#BCC6D2', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_bbq_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.44, metalness: 0.50, hdrMetalness: 0.82
  });
  const matWood = makeMat('mat_bbq_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
  });
  const matCharcoal = makeMat('mat_bbq_charcoal', 'stone_mineral', {
    color: '#2B2E33', roughness: 0.90, metalness: 0.02, microKind: 'stone'
  });
  const matRubber = makeMat('mat_bbq_rubber', 'secondary_trim', {
    color: '#2A2E34', roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matSack = makeMat('mat_bbq_sack', 'cloth_accent', {
    color: '#C7A67B', roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matMeat = makeMat('mat_bbq_meat', 'organic_skin', {
    color: '#9A4824', roughness: 0.46, metalness: 0.04
  });
  const matVeggieGreen = makeMat('mat_bbq_veggie_green', 'cloth_accent', {
    color: '#4B9A46', roughness: 0.52, metalness: 0.02
  });
  const matVeggieRed = makeMat('mat_bbq_veggie_red', 'cloth_accent', {
    color: '#D64234', roughness: 0.48, metalness: 0.02
  });
  const matBamboo = makeMat('mat_bbq_bamboo', 'wood_natural', {
    color: '#D9B878', roughness: 0.70, metalness: 0.02
  });
  const matGlass = makeMat('mat_bbq_glass', 'glass_clear', {
    color: '#DCEEF8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.48, depthWrite: false
  });
  const matEmber = makeMat('mat_bbq_ember', 'emissive_core', {
    color: emberHex, roughness: 0.18, metalness: 0.05,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.45,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.charcoal_brass;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_bbq_body) matByName.mat_bbq_body.color.set(p.body);
    if (matByName.mat_bbq_trim) matByName.mat_bbq_trim.color.set(p.trim);
    if (matByName.mat_bbq_wood) matByName.mat_bbq_wood.color.set(p.wood);
    if (matByName.mat_bbq_iron) matByName.mat_bbq_iron.color.set(p.iron);
    if (matByName.mat_bbq_ember) {
      matByName.mat_bbq_ember.color.set(eHex);
      setDayEmissive(matByName.mat_bbq_ember, eHex, 0.45);
      setNightEmissive(matByName.mat_bbq_ember, eHex, 1.55);
    }
  });

  // --- Primary Chassis: Legs, Feet, Cart Wheels & Cross-Braces ---
  const footGeo = makeLatheProfile([
    [0, 0], [0.028, 0], [0.030, L.footH * 0.5], [0.024, L.footH], [0, L.footH]
  ], 12);

  for (const sz of [-1, 1]) {
    const zPos = sz * L.legInsetZ;
    const zTag = sz > 0 ? 'f' : 'b';

    // Left (-X) rubber-footed legs
    const footMesh = makeMesh(`bbq_foot_r_${zTag}`, footGeo, matRubber);
    footMesh.position.set(-L.legInsetX, 0, zPos);
    animGroup.add(footMesh);

    makeStrutBetween(`bbq_leg_r_${zTag}`, [-L.legInsetX, L.footH * 0.7, zPos], [-L.legInsetX, L.legH + 0.025, zPos], [L.rLeg, L.rLeg], matIron, {
      embed: 0.012, radialSeg: 10, parent: animGroup
    });

    // Right (+X) wheeled legs
    makeStrutBetween(`bbq_leg_l_${zTag}`, [L.legInsetX, L.rWheel, zPos], [L.legInsetX, L.legH + 0.025, zPos], [L.rLeg, L.rLeg], matIron, {
      embed: 0.012, radialSeg: 10, parent: animGroup
    });
  }
  footGeo.dispose();

  // Axle & chunky stylized cart wheels on +X side
  const wheelX = L.legInsetX + 0.038;
  makeStrutBetween('bbq_wheel_axle', [wheelX + 0.02, L.rWheel, -L.legInsetZ - 0.04], [wheelX + 0.02, L.rWheel, L.legInsetZ + 0.04], [0.013, 0.013], matSteel, {
    embed: 0.01, radialSeg: 10, parent: animGroup
  });
  for (const sz of [-1, 1]) {
    makeStrutBetween(`bbq_axle_collar_${sz > 0 ? 'f' : 'b'}`, [L.legInsetX, L.rWheel, sz * L.legInsetZ], [wheelX, L.rWheel, sz * L.legInsetZ], [0.016, 0.016], matIron, {
      embed: 0.012, radialSeg: 8, parent: animGroup
    });
  }

  const tireGeo = makeLatheProfile([
    [0, -L.wheelW * 0.42], [L.rWheel * 0.72, -L.wheelW * 0.42],
    [L.rWheel * 0.94, -L.wheelW * 0.5], [L.rWheel, -L.wheelW * 0.28],
    [L.rWheel, L.wheelW * 0.28], [L.rWheel * 0.94, L.wheelW * 0.5],
    [L.rWheel * 0.72, L.wheelW * 0.42], [0, L.wheelW * 0.42]
  ], 18);
  const hubGeo = makeLatheProfile([
    [0, -L.wheelW * 0.52], [L.rWheel * 0.56, -L.wheelW * 0.52],
    [L.rWheel * 0.60, 0], [L.rWheel * 0.56, L.wheelW * 0.52], [0, L.wheelW * 0.52]
  ], 14);
  const hubCapGeo = new THREE.SphereGeometry(0.024, 10, 8);

  for (const sz of [-1, 1]) {
    const zTag = sz > 0 ? 'f' : 'b';
    const tire = markNamedPart(makeMesh(`bbq_wheel_${zTag}`, tireGeo, matRubber));
    tire.rotation.z = -Math.PI * 0.5;
    tire.position.set(wheelX, L.rWheel, sz * L.legInsetZ);
    animGroup.add(tire);

    const hub = makeMesh(`bbq_wheel_hub_${zTag}`, hubGeo, matTrim);
    hub.rotation.z = -Math.PI * 0.5;
    hub.position.set(wheelX, L.rWheel, sz * L.legInsetZ);
    animGroup.add(hub);

    const cap = makeMesh(`bbq_wheel_cap_${zTag}`, hubCapGeo, matSteel);
    cap.position.set(wheelX + L.wheelW * 0.52, L.rWheel, sz * L.legInsetZ);
    animGroup.add(cap);
  }
  tireGeo.dispose(); hubGeo.dispose(); hubCapGeo.dispose();

  // Lower Frame Rails (stepped in Y to prevent crossing Z-fighting)
  for (const sz of [-1, 1]) {
    makeStrutBetween(`bbq_rail_x_${sz > 0 ? 'f' : 'b'}`, [-L.legInsetX, L.shelfY - 0.022, sz * L.legInsetZ], [L.legInsetX, L.shelfY - 0.022, sz * L.legInsetZ], [0.014, 0.014], matIron, {
      embed: 0.012, radialSeg: 8, parent: animGroup
    });
  }
  for (const sx of [-1, 1]) {
    makeStrutBetween(`bbq_rail_z_${sx > 0 ? 'l' : 'r'}`, [sx * L.legInsetX, L.shelfY - 0.040, -L.legInsetZ], [sx * L.legInsetX, L.shelfY - 0.040, L.legInsetZ], [0.014, 0.014], matIron, {
      embed: 0.012, radialSeg: 8, parent: animGroup
    });
  }

  // Lower Slatted Wooden Shelf + Charcoal Sack & Skewer Caddy
  const plankCount = 4;
  const plankSpanD = L.legInsetZ * 1.92;
  const plankD = (plankSpanD / plankCount) - 0.014;
  const plankGeo = makeRoundedBox(L.legInsetX * 1.94, L.shelfPlankH, plankD, 0.006, 2, smooth);
  for (let i = 0; i < plankCount; i++) {
    const zOff = -plankSpanD * 0.5 + (i + 0.5) * (plankSpanD / plankCount);
    const plank = makeMesh(`bbq_shelf_plank_${i + 1}`, plankGeo, matWood);
    plank.position.set(0, L.shelfY, zOff);
    animGroup.add(plank);
  }
  plankGeo.dispose();

  const shelfTopY = L.shelfY + L.shelfPlankH * 0.5;
  const sackGeo = makeSmoothBlob(0.115, {
    wSeg: 12, hSeg: 9, amp: 0.07, freq: 2.8, scaleX: 1.15, scaleY: 1.28, scaleZ: 0.88, seed: 19
  });
  const sackMesh = markNamedPart(makeMesh('bbq_charcoal_sack', sackGeo, matSack));
  sackMesh.position.set(-L.legInsetX * 0.44, shelfTopY + 0.125, -0.02);
  sackMesh.rotation.set(0.03, 0.22, -0.04);
  animGroup.add(sackMesh);
  sackGeo.dispose();

  const sackTie = makeMesh('bbq_charcoal_sack_tie', new THREE.TorusGeometry(0.052, 0.010, 8, 12), matTrim);
  sackTie.rotation.x = Math.PI * 0.5;
  sackTie.position.set(-L.legInsetX * 0.44, shelfTopY + 0.225, -0.02);
  animGroup.add(sackTie);

  const caddyGeo = makeLatheProfile([
    [0, 0], [0.052, 0], [0.058, 0.15], [0.050, 0.155], [0.046, 0.03], [0, 0.03]
  ], 14);
  const caddyMesh = makeMesh('bbq_skewer_caddy', caddyGeo, matTrim);
  caddyMesh.position.set(L.legInsetX * 0.46, shelfTopY - 0.004, 0.03);
  animGroup.add(caddyMesh);
  caddyGeo.dispose();

  const spareStickGeo = new THREE.CylinderGeometry(0.004, 0.003, 0.24, 6);
  for (let s = 0; s < 5; s++) {
    const ang = (s / 5) * Math.PI * 2;
    const stick = makeMesh(`bbq_spare_skewer_${s + 1}`, spareStickGeo, matBamboo);
    stick.position.set(L.legInsetX * 0.46 + Math.cos(ang) * 0.02, shelfTopY + 0.145, 0.03 + Math.sin(ang) * 0.02);
    stick.rotation.set(Math.sin(ang) * 0.10, 0, -Math.cos(ang) * 0.10);
    animGroup.add(stick);
  }
  spareStickGeo.dispose();

  // --- Main Hollow Charcoal Firebox ---
  const fireboxGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, 0.046, L.boxH * 0.68, 0.016, { upAxis: '+y' });
  const fireboxMesh = markNamedPart(makeMesh('grill_firebox', fireboxGeo, matBody));
  fireboxMesh.position.set(0, L.legH + L.boxH * 0.5, 0);
  animGroup.add(fireboxMesh);
  fireboxGeo.dispose();

  // Lower Ash Catcher Pan under Firebox
  const ashPanGeo = makeRoundedBox(L.boxW * 0.64, 0.036, L.boxD * 0.58, 0.010, 2, smooth, 0.90);
  const ashPan = makeMesh('grill_ash_pan', ashPanGeo, matIron);
  ashPan.position.set(0, L.legH - 0.014, 0);
  animGroup.add(ashPan);
  ashPanGeo.dispose();

  // Corner Brass Reinforcements & Rivets
  const cornerTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, L.boxH + 0.008, 0.044, 0.009, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.009, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const trim = makeMesh(`grill_corner_${tag}`, cornerTrimGeo, matTrim);
      trim.position.set(sx * (L.boxW * 0.5 - 0.014), L.legH + L.boxH * 0.5, sz * (L.boxD * 0.5 - 0.014));
      animGroup.add(trim);

      const rivet = makeMesh(`grill_rivet_${tag}`, rivetGeo, matSteel);
      rivet.position.set(sx * (L.boxW * 0.5 - 0.012), L.legH + L.boxH * 0.78, sz * (L.boxD * 0.5 + 0.009));
      animGroup.add(rivet);
    }
  }
  cornerTrimGeo.dispose(); rivetGeo.dispose();

  // Front Air-Vent Damper & Street-Food Signboard Decal
  const ventPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.068, 0.018, 0.006, 1, 2.8));
  for (const sx of [-1, 1]) {
    const vent = makeMesh(`grill_front_vent_${sx > 0 ? 'l' : 'r'}`, ventPlateGeo, matSteel);
    vent.position.set(sx * (L.boxW * 0.30), L.legH + L.boxH * 0.44, L.boxD * 0.5 + 0.008);
    animGroup.add(vent);

    const knob = makeMesh(`grill_vent_knob_${sx > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.012, 8, 6), matTrim);
    knob.position.set(sx * (L.boxW * 0.30 + 0.032), L.legH + L.boxH * 0.44, L.boxD * 0.5 + 0.020);
    animGroup.add(knob);
  }
  ventPlateGeo.dispose();

  const matSignDecal = makeCanvasDecal('mat_bbq_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B254';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF4DC';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BBQ SKEWERS', w * 0.5, h * 0.44, w - 32);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('HOT CHARCOAL', w * 0.5, h * 0.76, w - 36);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.18 });
  mountSurfaceDecal('grill_front_sign', fireboxMesh, matSignDecal, [0.28, 0.11], {
    face: '+z',
    offsetUV: [0, -0.01],
    surfaceOffset: 0.005,
    parent: animGroup
  });

  // Back (-Z) Tool Rack Bar & Hanging BBQ Tongs / Spatula (Back-3/4 Polish)
  const rearBarZ = -L.boxD * 0.5 - 0.032;
  const rearBarY = L.legH + 0.068;
  makeStrutBetween('grill_rear_toolbar', [-L.boxW * 0.28, rearBarY, rearBarZ], [L.boxW * 0.28, rearBarY, rearBarZ], [0.009, 0.009], matSteel, {
    embed: 0.008, radialSeg: 8, parent: animGroup
  });
  for (const sx of [-1, 1]) {
    makeStrutBetween(`grill_rear_toolbar_post_${sx > 0 ? 'l' : 'r'}`, [sx * L.boxW * 0.25, rearBarY, -L.boxD * 0.5 + 0.01], [sx * L.boxW * 0.25, rearBarY, rearBarZ], [0.009, 0.009], matTrim, {
      embed: 0.01, radialSeg: 8, parent: animGroup
    });
  }
  const spatHandleGeo = makeRoundedBox(0.022, 0.14, 0.014, 0.005, 1, 2.4);
  const spatBladeGeo = makeRoundedBox(0.054, 0.075, 0.008, 0.003, 1, 2.4);
  const spatHandle = makeMesh('grill_rear_spatula_handle', spatHandleGeo, matWood);
  spatHandle.position.set(-L.boxW * 0.12, rearBarY - 0.08, rearBarZ - 0.006);
  animGroup.add(spatHandle);
  const spatBlade = makeMesh('grill_rear_spatula_blade', spatBladeGeo, matSteel);
  spatBlade.position.set(-L.boxW * 0.12, rearBarY - 0.18, rearBarZ - 0.006);
  animGroup.add(spatBlade);
  spatHandleGeo.dispose(); spatBladeGeo.dispose();

  for (const [ti, tzOff] of [[1, -0.008], [2, 0.008]]) {
    makeStrutBetween(`grill_rear_tong_arm_${ti}`, [L.boxW * 0.10, rearBarY, rearBarZ], [L.boxW * 0.10 + tzOff * 1.4, rearBarY - 0.19, rearBarZ - 0.006], [0.006, 0.005], matSteel, {
      embed: 0.006, radialSeg: 6, parent: animGroup
    });
  }

  // Right (+X) Push Handle & Goose-Neck Clip-On Grill Lamp (outside lid sweep width)
  const pushX = L.boxW * 0.5 + 0.068;
  const pushY = L.lidHingeY - 0.042;
  makeStrutBetween('grill_push_handle_grip', [pushX, pushY, -0.14], [pushX, pushY, 0.14], [0.016, 0.016], matWood, {
    embed: 0.01, radialSeg: 10, parent: animGroup
  });
  for (const sz of [-1, 1]) {
    makeStrutBetween(`grill_push_arm_${sz > 0 ? 'f' : 'b'}`, [L.boxW * 0.5 - 0.01, pushY, sz * 0.12], [pushX, pushY, sz * 0.12], [0.010, 0.010], matSteel, {
      embed: 0.012, radialSeg: 8, parent: animGroup
    });
  }

  const lampBaseX = L.boxW * 0.5 + 0.036;
  const lampBaseZ = -L.boxD * 0.5 + 0.045;
  const lampArmGeo = makeTaperedTube([
    [lampBaseX, L.lidHingeY - 0.05, lampBaseZ],
    [lampBaseX + 0.04, L.lidHingeY + 0.18, lampBaseZ - 0.02],
    [lampBaseX + 0.02, L.lidHingeY + 0.34, lampBaseZ + 0.05],
    [lampBaseX - 0.03, L.lidHingeY + 0.36, lampBaseZ + 0.11]
  ], [0.011, 0.009, 0.008, 0.008], 14, 8);
  const lampArm = markNamedPart(makeMesh('grill_work_lamp_arm', lampArmGeo, matTrim));
  animGroup.add(lampArm);
  lampArmGeo.dispose();

  const lampClampGeo = makeRoundedBox(0.048, 0.056, 0.048, 0.008, 1, 2.6);
  const lampClamp = makeMesh('grill_work_lamp_clamp', lampClampGeo, matIron);
  lampClamp.position.set(L.boxW * 0.5 + 0.018, L.lidHingeY - 0.055, lampBaseZ);
  animGroup.add(lampClamp);
  lampClampGeo.dispose();

  const shadeGeo = makeLatheProfile([
    [0, 0.05], [0.018, 0.05], [0.056, 0], [0.050, -0.005], [0.014, 0.038], [0, 0.038]
  ], 14);
  const lampShade = makeMesh('grill_work_lamp_shade', shadeGeo, matTrim);
  lampShade.position.set(lampBaseX - 0.03, L.lidHingeY + 0.32, lampBaseZ + 0.11);
  lampShade.rotation.set(0.28, 0, 0.32);
  animGroup.add(lampShade);
  shadeGeo.dispose();

  const lampBulb = makeMesh('grill_work_lamp_bulb', new THREE.SphereGeometry(0.022, 10, 8), matEmber, false);
  lampBulb.position.set(lampBaseX - 0.036, L.lidHingeY + 0.326, lampBaseZ + 0.116);
  animGroup.add(lampBulb);

  // --- Interior Charcoal Bed, Glowing Embers & Chrome Grill Grate ---
  const coalGeo = makeSmoothBlob(0.22, {
    wSeg: 14, hSeg: 8, amp: 0.10, freq: 3.6,
    scaleX: (L.innerW * 0.46) / 0.22, scaleY: 0.20, scaleZ: (L.innerD * 0.44) / 0.22, seed: 31
  });
  const coalBed = markNamedPart(makeMesh('grill_charcoal_bed', coalGeo, matCharcoal));
  coalBed.position.set(0, L.legH + L.boxH * 0.44, 0);
  animGroup.add(coalBed);
  coalGeo.dispose();

  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032, 0)));
  const emberSlots = [
    [-0.24, 0.03, 0.04], [-0.12, 0.04, -0.06], [0.0, 0.045, 0.02],
    [0.13, 0.038, -0.04], [0.25, 0.032, 0.05], [-0.06, 0.035, 0.09], [0.16, 0.035, 0.08]
  ];
  for (let i = 0; i < emberSlots.length; i++) {
    const [ex, ey, ez] = emberSlots[i];
    const em = makeMesh(`grill_ember_${i + 1}`, emberGeo, matEmber, false);
    em.position.set(ex * (L.boxW / 1.04), L.legH + L.boxH * 0.47 + ey, ez);
    em.rotation.set(0.4 * i, 0.9 * i, 0.25 * i);
    animGroup.add(em);
  }
  emberGeo.dispose();

  // Grate cross-rails (stepped 0.008m below rods to prevent coplanar Z-fighting)
  for (const sz of [-1, 1]) {
    makeStrutBetween(`grill_grate_rail_${sz > 0 ? 'f' : 'b'}`, [-L.innerW * 0.49, L.grateY - 0.008, sz * L.innerD * 0.46], [L.innerW * 0.49, L.grateY - 0.008, sz * L.innerD * 0.46], [0.007, 0.007], matSteel, {
      embed: 0.004, radialSeg: 8, parent: animGroup
    });
  }
  const rodCount = Math.max(8, Math.round(L.innerW / 0.075));
  const rodGeo = new THREE.CylinderGeometry(0.005, 0.005, L.innerD * 0.96, 6);
  for (let r = 0; r < rodCount; r++) {
    const rx = -L.innerW * 0.46 + (r / (rodCount - 1)) * (L.innerW * 0.92);
    const rod = makeMesh(`grill_grate_rod_${r + 1}`, rodGeo, matSteel);
    rod.rotation.x = Math.PI * 0.5;
    rod.position.set(rx, L.grateY, 0);
    animGroup.add(rod);
  }
  rodGeo.dispose();

  // --- Structure Knob: Sizzling Meat & Veggie Skewers ---
  if (skewerCount > 0) {
    const stickGeo = new THREE.CylinderGeometry(0.0045, 0.0025, L.boxD * 0.94, 6);
    const meatGeo = makeRoundedBox(0.040, 0.032, 0.044, 0.009, 2, 2.2);
    const vegGeo = makeRoundedBox(0.036, 0.028, 0.026, 0.007, 1, 2.3);
    const spanX = L.innerW * 0.74;

    for (let k = 0; k < skewerCount; k++) {
      const kx = skewerCount === 1 ? 0 : -spanX * 0.5 + (k / (skewerCount - 1)) * spanX;
      const ky = L.grateY + 0.018;
      const yawJitter = (rand() - 0.5) * 0.07;

      const stick = markNamedPart(makeMesh(`skewer_stick_${k + 1}`, stickGeo, matBamboo));
      stick.rotation.set(Math.PI * 0.5, 0, yawJitter);
      stick.position.set(kx, ky, 0.045);
      animGroup.add(stick);

      const pieces = [
        { z: -0.13, kind: 'meat' },
        { z: -0.075, kind: 'green' },
        { z: -0.015, kind: 'meat' },
        { z: 0.042, kind: 'red' },
        { z: 0.098, kind: 'meat' }
      ];
      for (let p = 0; p < pieces.length; p++) {
        const piece = pieces[p];
        const isMeat = piece.kind === 'meat';
        const pMat = isMeat ? matMeat : (piece.kind === 'green' ? matVeggieGreen : matVeggieRed);
        const chunk = makeMesh(`skewer_${k + 1}_chunk_${p + 1}`, isMeat ? meatGeo : vegGeo, pMat);
        chunk.position.set(kx - Math.sin(yawJitter) * piece.z, ky + 0.002, piece.z);
        chunk.rotation.set((rand() - 0.5) * 0.2, yawJitter + (rand() - 0.5) * 0.35, (rand() - 0.5) * 0.2);
        animGroup.add(chunk);
      }
    }
    stickGeo.dispose(); meatGeo.dispose(); vegGeo.dispose();
  }

  // --- Hinged Hollow Vaulted Grill Hood (`lid_pivot`) ---
  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.056, 10);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`grill_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matIron);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * L.boxW * 0.32, L.lidHingeY, L.lidHingeZ - 0.008);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.boxW, L.boxW * 0.97, L.lidH, L.boxD, L.boxD * 0.97, L.archH, {
    hollow: true, wallThickness: 0.030
  });
  const lidMesh = markNamedPart(makeMesh('grill_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.boxD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.048, 0.050, L.lidH + 0.014, L.boxD + 0.020, L.boxD + 0.022, L.archH + 0.012,
    { hollow: true, wallThickness: 0.022 }
  ));
  for (const [bIdx, bx] of [[1, -L.boxW * 0.32], [2, L.boxW * 0.32]]) {
    const band = makeMesh(`grill_lid_band_${bIdx}`, bandGeo, matTrim);
    band.position.set(bx, L.lidH * 0.5, L.boxD * 0.5);
    lidOffset.add(band);
  }
  bandGeo.dispose();

  // Lid Front Handle
  const handleW = Math.min(0.36, L.boxW * 0.36);
  makeStrutBetween('grill_lid_handle_grip', [-handleW * 0.5, 0.048, L.boxD + 0.056], [handleW * 0.5, 0.048, L.boxD + 0.056], [0.016, 0.016], matWood, {
    embed: 0.01, radialSeg: 10, parent: lidOffset
  });
  for (const sx of [-1, 1]) {
    makeStrutBetween(`grill_lid_handle_post_${sx > 0 ? 'l' : 'r'}`, [sx * handleW * 0.42, 0.048, L.boxD - 0.01], [sx * handleW * 0.42, 0.048, L.boxD + 0.056], [0.010, 0.010], matSteel, {
      embed: 0.01, radialSeg: 8, parent: lidOffset
    });
  }

  // Round Analog Thermometer Gauge on Lid Front
  const rDial = 0.044;
  const dialBezelGeo = makeLatheProfile([
    [0, 0], [rDial, 0], [rDial * 1.04, 0.014], [rDial * 0.92, 0.022], [0, 0.022]
  ], 18);
  const dialBezel = markNamedPart(makeMesh('grill_thermometer_bezel', dialBezelGeo, matTrim));
  dialBezel.rotation.x = Math.PI * 0.5;
  dialBezel.position.set(0, L.lidH + 0.026, L.boxD * 0.96);
  lidOffset.add(dialBezel);
  dialBezelGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_bbq_thermometer_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D64234';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, -0.4, 0.75);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2F3640';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('240°C', cx, cy + rad * 0.48, rad * 1.3);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.52, cy - rad * 0.34);
    ctx2d.stroke();
    ctx2d.fillStyle = '#3A414A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 8, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.14, metalness: 0.10 });
  mountSurfaceDecal('grill_thermometer_face', dialBezel, matDialDecal, [rDial * 1.68, rDial * 1.68], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0035,
    parent: lidOffset
  });

  // Asymmetric Top Smokestack Chimney with Rain Cap
  const chimX = L.boxW * 0.24;
  const chimZ = L.boxD * 0.44;
  const chimBaseY = L.lidH + L.archH * 0.84;
  const chimGeo = makeLatheProfile([
    [0, 0], [0.056, 0], [0.052, 0.025], [0.036, 0.035], [0.034, 0.175], [0.042, 0.185], [0, 0.185]
  ], 14);
  const chimMesh = markNamedPart(makeMesh('grill_chimney_stack', chimGeo, matIron));
  chimMesh.position.set(chimX, chimBaseY - 0.015, chimZ);
  lidOffset.add(chimMesh);
  chimGeo.dispose();

  const chimCapGeo = makeLatheProfile([
    [0, 0], [0.062, 0], [0.054, 0.018], [0, 0.038]
  ], 14);
  const chimCap = makeMesh('grill_chimney_cap', chimCapGeo, matTrim);
  chimCap.position.set(chimX, chimBaseY + 0.195, chimZ);
  lidOffset.add(chimCap);
  chimCapGeo.dispose();

  for (let c = 0; c < 3; c++) {
    const ang = (c / 3) * Math.PI * 2;
    makeStrutBetween(`grill_chimney_post_${c + 1}`, [chimX + Math.cos(ang) * 0.030, chimBaseY + 0.165, chimZ + Math.sin(ang) * 0.030], [chimX + Math.cos(ang) * 0.036, chimBaseY + 0.205, chimZ + Math.sin(ang) * 0.036], [0.005, 0.005], matSteel, {
      embed: 0.006, radialSeg: 6, parent: lidOffset
    });
  }

  // --- Structure Knob: Fold-Down Wooden Side Prep Shelf (`side_leaf_pivot`) ---
  let sideLeafOffset = null;
  if (hasSideShelf) {
    const sideLeafPivot = markNamedPart(mountPivotAtLocal('side_leaf_pivot', animGroup, [-L.boxW * 0.5 - 0.008, L.lidHingeY - 0.026, 0], {
      role: 'side_leaf_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [0, 88] },
      defaultOpenRatio: 0
    }));
    sideLeafOffset = makeOffsetGroup(sideLeafPivot, 'side_leaf_offset', { rot: [0, 0, 0] });

    const leafHingeGeo = new THREE.CylinderGeometry(0.011, 0.011, 0.048, 8);
    for (const sz of [-1, 1]) {
      const lh = makeMesh(`side_leaf_hinge_${sz > 0 ? 'f' : 'b'}`, leafHingeGeo, matTrim);
      lh.rotation.x = Math.PI * 0.5;
      lh.position.set(0, 0, sz * L.sideShelfD * 0.34);
      sideLeafOffset.add(lh);
    }
    leafHingeGeo.dispose();

    const leafGeo = makeRoundedBox(L.sideShelfW, 0.028, L.sideShelfD, 0.008, 2, smooth);
    const leafMesh = markNamedPart(makeMesh('side_prep_shelf', leafGeo, matWood));
    leafMesh.position.set(-L.sideShelfW * 0.5 - 0.008, 0, 0);
    sideLeafOffset.add(leafMesh);
    leafGeo.dispose();

    // Spice Shaker Jars & Marinade Bowl on Prep Shelf
    const jarGeo = makeLatheProfile([
      [0, 0], [0.028, 0], [0.030, 0.072], [0.022, 0.088], [0, 0.088]
    ], 12);
    const jarCapGeo = makeLatheProfile([
      [0, 0], [0.025, 0], [0.025, 0.022], [0, 0.024]
    ], 12);
    const spiceCoreGeo = new THREE.CylinderGeometry(0.023, 0.023, 0.056, 10);

    for (const [ji, jx, jz, spMat] of [
      [1, -L.sideShelfW * 0.34, -0.11, matVeggieRed],
      [2, -L.sideShelfW * 0.66, -0.08, matVeggieGreen]
    ]) {
      const jar = makeMesh(`spice_jar_${ji}`, jarGeo, matGlass, false);
      jar.position.set(jx, 0.012, jz);
      sideLeafOffset.add(jar);

      const core = makeMesh(`spice_core_${ji}`, spiceCoreGeo, spMat);
      core.position.set(jx, 0.042, jz);
      sideLeafOffset.add(core);

      const cap = makeMesh(`spice_cap_${ji}`, jarCapGeo, matTrim);
      cap.position.set(jx, 0.096, jz);
      sideLeafOffset.add(cap);
    }
    jarGeo.dispose(); jarCapGeo.dispose(); spiceCoreGeo.dispose();

    const bowlGeo = makeLatheProfile([
      [0, 0], [0.042, 0], [0.062, 0.042], [0.054, 0.045], [0.036, 0.014], [0, 0.014]
    ], 14);
    const sauceBowl = makeMesh('marinade_bowl', bowlGeo, matSteel);
    sauceBowl.position.set(-L.sideShelfW * 0.52, 0.012, 0.09);
    sideLeafOffset.add(sauceBowl);
    bowlGeo.dispose();

    const saucePool = makeMesh('marinade_sauce', new THREE.CylinderGeometry(0.048, 0.044, 0.012, 12), matMeat);
    saucePool.position.set(-L.sideShelfW * 0.52, 0.032, 0.09);
    sideLeafOffset.add(saucePool);
  }

  // --- Sockets & Analytical Colliders ---
  addSocket('interior_socket', animGroup, [0, L.grateY + 0.02, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH, L.boxD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, shelfTopY + 0.005, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  if (sideLeafOffset) {
    addSocket('slot_2', sideLeafOffset, [-L.sideShelfW * 0.5, 0.016, 0], [0, 0, 0], {
      accepts: ['pickup', 'prop_small']
    });
  }

  addAutoCollider(animGroup, {
    name: 'col_bbq_stand_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_bbq_stand_lid',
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