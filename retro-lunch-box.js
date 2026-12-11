// Asset: retro_lunch_box | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'retro_lunch_box',
  name: 'Retro Lunch Box',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway', 'portable_prop'],
  sceneTags: ['lunch_box', 'bento', 'camping', 'picnic', 'food', 'container', 'retro', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside main compartment for bento trays, snacks, or small pickups',
    slot_1: 'Right interior bay for a mini thermos or beverage container',
    top_stack: 'Top center of closed lid handle clearance for stacking small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_red',
      options: ['classic_red', 'mint_bento', 'sunny_camp']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.28,
      max: 0.44,
      step: 0.02
    },
    hasLunchContents: {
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
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Red Lunch Box',
      values: { colorway: 'classic_red', accentColor: '', boxWidth: 0.34, hasLunchContents: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Snack Box',
      values: { colorway: 'mint_bento', accentColor: '', boxWidth: 0.28, hasLunchContents: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Family Picnic Bento',
      values: { colorway: 'sunny_camp', accentColor: '', boxWidth: 0.44, hasLunchContents: true, openAmount: 0.6, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Campfire Warm Bento',
      values: { colorway: 'classic_red', accentColor: '#FF9E2C', boxWidth: 0.36, hasLunchContents: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Empty Utility Tin',
      values: { colorway: 'sunny_camp', accentColor: '#00E5FF', boxWidth: 0.42, hasLunchContents: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'camp_thermos_flask',
    'picnic_blanket_roll',
    'wooden_utensil_set',
    'camping_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_red', 'mint_bento', 'sunny_camp'], 'classic_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.28, 0.44, 0.34);
  const hasLunchContents = options.hasLunchContents !== undefined ? Boolean(options.hasLunchContents) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasLunchContents, openAmount, nightMode, scale: scaleVal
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
    classic_red: { body: '#C93B4B', trim: '#FFF6E5', metal: '#B8C4D0', grip: '#6E4726', drink: '#2F6FD6', indicator: '#FF9E2C' },
    mint_bento:  { body: '#3B8C5A', trim: '#EEF5FB', metal: '#C4CFD9', grip: '#9C6B3F', drink: '#E28A5B', indicator: '#00E5FF' },
    sunny_camp:  { body: '#E69F2E', trim: '#FFF6E5', metal: '#525964', grip: '#5A3A22', drink: '#3B8C5A', indicator: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_red;
  const indicatorHex = resolveHex(accentColor, pal.indicator);

  const S = scaleVal;
  const baseW = boxWidth * S;
  const baseH = 0.128 * S;
  const baseD = 0.236 * S;
  const wallT = 0.018 * S;
  const footH = 0.016 * S;
  const lidH = 0.052 * S;
  const archH = 0.030 * S;
  const lidWallT = 0.014 * S;
  const handleH = 0.054 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const cavityDepth = baseH * 0.76;
  const innerFloorY = footH + baseH - cavityDepth;
  const L = strictLayout({
    S, baseW, baseH, baseD, wallT, footH, lidH, archH, lidWallT, handleH,
    lidHingeY, lidHingeZ, cavityDepth, innerFloorY
  });

  const matBody = makeMat('mat_box_body', 'primary_surface', {
    color: pal.body, roughness: 0.38, metalness: 0.14, hdrMetalness: 0.35, aoMode: 'warm'
  });
  const matTrim = makeMat('mat_box_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_box_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGrip = makeMat('mat_box_grip', 'cloth_accent', {
    color: pal.grip, roughness: 0.74, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matBread = makeMat('mat_food_bread', 'wood_natural', {
    color: '#D9A76A', roughness: 0.86, metalness: 0.0
  });
  const matCheese = makeMat('mat_food_cheese', 'organic_skin', {
    color: '#F4C44E', roughness: 0.48, metalness: 0.02
  });
  const matLeaf = makeMat('mat_food_leaf', 'cloth_accent', {
    color: '#56A846', roughness: 0.72, metalness: 0.0
  });
  const matApple = makeMat('mat_food_apple', 'organic_skin', {
    color: '#D93B3B', roughness: 0.28, metalness: 0.04
  });
  const matDrink = makeMat('mat_food_drink', 'primary_surface', {
    color: pal.drink, roughness: 0.42, metalness: 0.08
  });
  const matIndicator = makeMat('mat_box_indicator', 'emissive_core', {
    color: indicatorHex, roughness: 0.12, metalness: 0.15,
    emissive: indicatorHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: indicatorHex, dayEmissiveIntensity: 0.18,
    nightEmissive: indicatorHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_red;
    const indHex = rHex(applied.accentColor, p.indicator);
    if (matByName.mat_box_body) matByName.mat_box_body.color.set(p.body);
    if (matByName.mat_box_trim) matByName.mat_box_trim.color.set(p.trim);
    if (matByName.mat_box_metal) matByName.mat_box_metal.color.set(p.metal);
    if (matByName.mat_box_grip) matByName.mat_box_grip.color.set(p.grip);
    if (matByName.mat_food_drink) matByName.mat_food_drink.color.set(p.drink);
    if (matByName.mat_box_indicator) {
      matByName.mat_box_indicator.color.set(indHex);
      setDayEmissive(matByName.mat_box_indicator, indHex, 0.18);
      setNightEmissive(matByName.mat_box_indicator, indHex, 1.35);
    }
  });

  // Lower hollow container body
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.012 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('lunch_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // 4 rubber corner feet
  const footGeo = makeRoundedBox(0.044 * S, L.footH + 0.008 * S, 0.044 * S, 0.008 * S, 2, roleProfile.smoothness);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`lunch_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(
        sx * (L.baseW * 0.5 - 0.032 * S),
        (L.footH + 0.008 * S) * 0.5,
        sz * (L.baseD * 0.5 - 0.032 * S)
      );
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Perimeter silicone gasket rim (stepped proud to prevent coplanar overlap)
  const rimFBGeo = makeRoundedBox(L.baseW + 0.012 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.6);
  const rimLRGeo = makeRoundedBox(0.014 * S, 0.014 * S, L.baseD - 0.006 * S, 0.004 * S, 1, 2.6);
  for (const sz of [-1, 1]) {
    const rim = makeMesh(`lunch_gasket_${sz > 0 ? 'f' : 'b'}`, rimFBGeo, matTrim);
    rim.position.set(0, L.lidHingeY - 0.004 * S, sz * (L.baseD * 0.5 + 0.002 * S));
    animGroup.add(rim);
  }
  for (const sx of [-1, 1]) {
    const rim = makeMesh(`lunch_gasket_${sx > 0 ? 'l' : 'r'}`, rimLRGeo, matTrim);
    rim.position.set(sx * (L.baseW * 0.5 + 0.002 * S), L.lidHingeY - 0.004 * S, 0);
    animGroup.add(rim);
  }
  rimFBGeo.dispose();
  rimLRGeo.dispose();

  // Side decorative embossed ribs
  const sideRibGeo = makeRoundedBox(0.014 * S, 0.014 * S, L.baseD * 0.68, 0.005 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    for (const [ri, yFrac] of [0.36, 0.64].entries()) {
      const rib = makeMesh(`lunch_side_rib_${sx > 0 ? 'l' : 'r'}_${ri + 1}`, sideRibGeo, matTrim);
      rib.position.set(sx * (L.baseW * 0.5 + 0.002 * S), L.footH + L.baseH * yFrac, 0);
      animGroup.add(rib);
    }
  }
  sideRibGeo.dispose();

  // Rear hinge knuckles & back trim bar (back_34 detail)
  const hingePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.016 * S, 0.004 * S, 1, 3.0));
  const hingePinGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.048 * S, 8);
  hingePinGeo.rotateZ(Math.PI / 2);
  for (const sx of [-1, 1]) {
    const hx = sx * L.baseW * 0.28;
    const hPlate = makeMesh(`lunch_hinge_plate_${sx > 0 ? 'l' : 'r'}`, hingePlateGeo, matMetal);
    hPlate.position.set(hx, L.lidHingeY - 0.018 * S, L.lidHingeZ - 0.004 * S);
    animGroup.add(hPlate);

    const hPin = makeMesh(`lunch_hinge_pin_${sx > 0 ? 'l' : 'r'}`, hingePinGeo, matMetal);
    hPin.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.006 * S);
    animGroup.add(hPin);
  }
  hingePlateGeo.dispose();
  hingePinGeo.dispose();

  const backBarGeo = makeRoundedBox(L.baseW * 0.42, 0.018 * S, 0.014 * S, 0.005 * S, 1, 2.6);
  const backBar = makeMesh('lunch_back_rib', backBarGeo, matTrim);
  backBar.position.set(0, L.footH + L.baseH * 0.42, -L.baseD * 0.5 - 0.002 * S);
  animGroup.add(backBar);
  backBarGeo.dispose();

  // Front latch catch plate, rivets & thermal status indicator gem
  const catchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.034 * S, 0.022 * S], [0.034 * S, 0.022 * S], [0.028 * S, -0.026 * S], [0, -0.034 * S], [-0.028 * S, -0.026 * S]],
    0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const catchPlate = markNamedPart(makeMesh('lunch_catch_plate', catchGeo, matMetal));
  catchPlate.position.set(0, L.lidHingeY - 0.022 * S, L.baseD * 0.5 + 0.006 * S);
  animGroup.add(catchPlate);
  catchGeo.dispose();

  const rRivet = 0.0055 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    const rv = makeMesh(`lunch_front_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matMetal);
    rv.position.set(sx * 0.021 * S, L.lidHingeY - 0.012 * S, L.baseD * 0.5 + 0.014 * S);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  const statusGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
  const statusGem = markNamedPart(makeMesh('lunch_status_gem', statusGemGeo, matIndicator, false));
  statusGem.position.set(0, L.lidHingeY - 0.030 * S, L.baseD * 0.5 + 0.016 * S);
  animGroup.add(statusGem);
  statusGemGeo.dispose();

  // Retro front badge decal
  const matBadgeDecal = makeCanvasDecal('mat_lunch_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#5A3A22';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E69F2E';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.20, h * 0.50, 18, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#3B8C5A';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.09, h * 0.72);
    ctx2d.lineTo(w * 0.20, h * 0.44);
    ctx2d.lineTo(w * 0.31, h * 0.72);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#5A3A22';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BENTO', w * 0.36, h * 0.52, w * 0.56);
  }, { width: 256, height: 112, roughness: 0.42, metalness: 0.05 });
  mountSurfaceDecal('lunch_front_badge', baseMesh, matBadgeDecal, [0.125 * S, 0.050 * S], {
    face: '+z',
    offsetUV: [0, -0.024 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Interior bento divider & lunch contents
  if (hasLunchContents) {
    const innerD = L.baseD - L.wallT * 2 - 0.012 * S;
    const divX = L.baseW * 0.05;
    const divGeo = makeRoundedBox(0.012 * S, L.cavityDepth * 0.82, innerD, 0.004 * S, 1, 2.5);
    const divider = markNamedPart(makeMesh('lunch_bento_divider', divGeo, matTrim));
    divider.position.set(divX, L.innerFloorY + L.cavityDepth * 0.41 - 0.004 * S, 0);
    animGroup.add(divider);
    divGeo.dispose();

    // Layered triangle sandwich in left bay (-X)
    const sandX = -L.baseW * 0.20;
    const triPts = [[-0.054 * S, -0.044 * S], [0.054 * S, -0.044 * S], [-0.048 * S, 0.048 * S]];
    const breadGeo = makeBeveledExtrude(triPts, 0.018 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1 });
    const cheeseGeo = makeBeveledExtrude(triPts, 0.009 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 });
    const leafGeo = makeRoundedBox(0.088 * S, 0.010 * S, 0.074 * S, 0.004 * S, 1, 2.2);

    const breadBot = markNamedPart(makeMesh('lunch_sandwich_bot', breadGeo, matBread));
    breadBot.position.set(sandX, L.innerFloorY + 0.009 * S, 0.006 * S);
    breadBot.rotation.y = 0.08 + (rand() - 0.5) * 0.06;
    animGroup.add(breadBot);

    const lettuce = makeMesh('lunch_sandwich_lettuce', leafGeo, matLeaf);
    lettuce.position.set(sandX - 0.004 * S, L.innerFloorY + 0.022 * S, 0.004 * S);
    lettuce.rotation.y = 0.24;
    animGroup.add(lettuce);

    const cheese = makeMesh('lunch_sandwich_cheese', cheeseGeo, matCheese);
    cheese.position.set(sandX + 0.002 * S, L.innerFloorY + 0.031 * S, 0.008 * S);
    cheese.rotation.y = 0.14;
    animGroup.add(cheese);

    const breadTop = makeMesh('lunch_sandwich_top', breadGeo, matBread);
    breadTop.position.set(sandX, L.innerFloorY + 0.044 * S, 0.006 * S);
    breadTop.rotation.y = 0.05;
    animGroup.add(breadTop);

    breadGeo.dispose();
    cheeseGeo.dispose();
    leafGeo.dispose();

    // Crisp apple in front-right bay (+X, +Z)
    const appleX = L.baseW * 0.24;
    const appleZ = L.baseD * 0.17;
    const rApple = 0.032 * S;
    const appleGeo = makeLatheProfile([
      [0, 0],
      [rApple * 0.65, 0.004 * S],
      [rApple * 1.0, rApple * 0.65],
      [rApple * 1.02, rApple * 1.30],
      [rApple * 0.62, rApple * 1.82],
      [0, rApple * 1.68]
    ], 14);
    const apple = markNamedPart(makeMesh('lunch_apple', appleGeo, matApple));
    apple.position.set(appleX, L.innerFloorY - 0.003 * S, appleZ);
    apple.rotation.z = (rand() - 0.5) * 0.08;
    animGroup.add(apple);
    appleGeo.dispose();

    const stemGeo = new THREE.CylinderGeometry(0.0025 * S, 0.0035 * S, 0.016 * S, 6);
    const stem = makeMesh('lunch_apple_stem', stemGeo, matGrip);
    stem.position.set(appleX, L.innerFloorY + rApple * 1.78, appleZ);
    stem.rotation.z = 0.18;
    animGroup.add(stem);
    stemGeo.dispose();

    const appleLeafGeo = makeRoundedBox(0.018 * S, 0.004 * S, 0.010 * S, 0.002 * S, 1, 2.2);
    const appleLeaf = makeMesh('lunch_apple_leaf', appleLeafGeo, matLeaf);
    appleLeaf.position.set(appleX + 0.009 * S, L.innerFloorY + rApple * 1.88, appleZ);
    appleLeaf.rotation.set(0.15, 0.3, 0.35);
    animGroup.add(appleLeaf);
    appleLeafGeo.dispose();

    // Mini beverage flask in rear-right bay (+X, -Z)
    const flaskX = L.baseW * 0.24;
    const flaskZ = -L.baseD * 0.16;
    const rFlask = 0.028 * S;
    const flaskGeo = makeLatheProfile([
      [0, 0],
      [rFlask, 0.003 * S],
      [rFlask, 0.072 * S],
      [rFlask * 0.72, 0.086 * S],
      [rFlask * 0.68, 0.094 * S],
      [0, 0.094 * S]
    ], 14);
    const flask = markNamedPart(makeMesh('lunch_mini_flask', flaskGeo, matDrink));
    flask.position.set(flaskX, L.innerFloorY - 0.003 * S, flaskZ);
    animGroup.add(flask);
    flaskGeo.dispose();

    const flaskCapGeo = makeLatheProfile([
      [0, 0],
      [rFlask * 0.74, 0.002 * S],
      [rFlask * 0.74, 0.018 * S],
      [rFlask * 0.62, 0.022 * S],
      [0, 0.022 * S]
    ], 12);
    const flaskCap = makeMesh('lunch_flask_cap', flaskCapGeo, matMetal);
    flaskCap.position.set(flaskX, L.innerFloorY + 0.084 * S, flaskZ);
    animGroup.add(flaskCap);
    flaskCapGeo.dispose();
  }

  // Zeroed rear hinge pivot + preview open offset
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  // Hollow domed lid shell
  const lidGeo = makeVaultedChestBox(
    L.baseW + 0.006 * S, L.baseW * 0.96, L.lidH,
    L.baseD + 0.006 * S, L.baseD * 0.94, L.archH,
    { hollow: true, wallThickness: L.lidWallT }
  );
  const lidMesh = markNamedPart(makeMesh('lunch_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Twin hollow decorative lid bands
  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.026 * S, 0.028 * S, L.lidH + 0.008 * S,
    L.baseD + 0.018 * S, L.baseD * 0.96 + 0.016 * S, L.archH + 0.008 * S,
    { hollow: true, wallThickness: 0.012 * S }
  ));
  for (const [bi, bx] of [-L.baseW * 0.28, L.baseW * 0.28].entries()) {
    const band = makeMesh(`lunch_lid_band_${bi + 1}`, bandGeo, matTrim);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  bandGeo.dispose();

  // Top carry handle brackets, steel bail & leather grip
  const mountX = L.baseW * 0.20;
  const crownY = L.lidH + L.archH;
  const mountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.022 * S, 0.030 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const hMount = makeMesh(`lunch_handle_mount_${sx > 0 ? 'l' : 'r'}`, mountGeo, matMetal);
    hMount.position.set(sx * mountX, crownY - 0.004 * S, L.baseD * 0.5);
    lidOffset.add(hMount);
  }
  mountGeo.dispose();

  const bailPts = [
    [-mountX, crownY - 0.004 * S, L.baseD * 0.5],
    [-mountX, crownY + L.handleH * 0.82, L.baseD * 0.5],
    [-mountX * 0.65, crownY + L.handleH, L.baseD * 0.5],
    [mountX * 0.65, crownY + L.handleH, L.baseD * 0.5],
    [mountX, crownY + L.handleH * 0.82, L.baseD * 0.5],
    [mountX, crownY - 0.004 * S, L.baseD * 0.5]
  ];
  const rBail = 0.0065 * S;
  const bailGeo = makeTaperedTube(bailPts, rBail, 18, 8, { capEnds: true });
  const bailMesh = markNamedPart(makeMesh('lunch_handle_bail', bailGeo, matMetal));
  lidOffset.add(bailMesh);
  bailGeo.dispose();

  const gripGeo = makeRoundedBox(mountX * 1.25, 0.024 * S, 0.026 * S, 0.010 * S, 2, 2.4);
  const gripMesh = markNamedPart(makeMesh('lunch_handle_grip', gripGeo, matGrip));
  gripMesh.position.set(0, crownY + L.handleH, L.baseD * 0.5);
  lidOffset.add(gripMesh);
  gripGeo.dispose();

  // Front lid clasp tongue
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.046 * S, 0.014 * S, 0.005 * S, 1, 2.8));
  const claspMesh = markNamedPart(makeMesh('lunch_lid_clasp', claspGeo, matMetal));
  claspMesh.position.set(0, 0.006 * S, L.baseD + 0.012 * S);
  lidOffset.add(claspMesh);
  claspGeo.dispose();

  // Strongly-bound sockets & physics collider
  addSocket('interior_socket', animGroup, [0, L.innerFloorY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.baseW * 0.24, L.innerFloorY + 0.02 * S, -L.baseD * 0.16], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, crownY + L.handleH + 0.014 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_lunch_box',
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