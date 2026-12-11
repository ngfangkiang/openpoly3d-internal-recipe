// Asset: wooden_exterior_shutter | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Blueprint: Hinged exterior timber shutters with recessed muntin window bay, forged iron strap hinges, optional flower box & brass cottage lantern.
export const meta = {
  id: 'wooden_exterior_shutter',
  name: 'Wooden Exterior Shutter',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'openable_shutter', 'night_lantern', 'customizable_colorway'],
  sceneTags: ['shutter', 'window', 'wooden', 'cottage', 'cabin', 'exterior', 'outdoor'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    window_sill: 'Top center of window sill ledge for placing pots, lanterns, or small props',
    interior_socket: 'Inside recessed window bay for curtains, warm glow VFX, or decorative props',
    top_stack: 'Top center of upper timber header lintel for garlands or hanging signs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cedar_cottage',
      options: ['cedar_cottage', 'harbor_blue', 'alpine_pine']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shutterWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.16,
      min: 0.86,
      max: 1.52,
      step: 0.06
    },
    shutterStyle: {
      type: 'select',
      group: 'structure',
      default: 'louvered',
      options: ['louvered', 'board_batten']
    },
    hasWindowBox: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.75,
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
      label: 'Cedar Cottage Louvered',
      values: { colorway: 'cedar_cottage', accentColor: '', shutterWidth: 1.16, shutterStyle: 'louvered', hasWindowBox: true, openAmount: 0.75, nightMode: false }
    },
    compact_min: {
      label: 'Closed Alpine Batten',
      values: { colorway: 'alpine_pine', accentColor: '', shutterWidth: 0.86, shutterStyle: 'board_batten', hasWindowBox: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Wide Harbor Louvered',
      values: { colorway: 'harbor_blue', accentColor: '', shutterWidth: 1.52, shutterStyle: 'louvered', hasWindowBox: true, openAmount: 0.90, nightMode: false }
    },
    night_or_state: {
      label: 'Evening Lantern Shutter',
      values: { colorway: 'cedar_cottage', accentColor: '#FF9E2C', shutterWidth: 1.22, shutterStyle: 'louvered', hasWindowBox: true, openAmount: 0.55, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Alpine Board & Batten',
      values: { colorway: 'alpine_pine', accentColor: '#D4A24C', shutterWidth: 1.28, shutterStyle: 'board_batten', hasWindowBox: false, openAmount: 0.45, nightMode: false }
    }
  },
  relatedAssets: [
    'wooden_cabin_door',
    'wall_mounted_cottage_lantern',
    'cedar_window_planter_box',
    'rustic_timber_porch_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeGroundFoliageClump, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cedar_cottage', 'harbor_blue', 'alpine_pine'], 'cedar_cottage');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shutterWidth = clamp(options.shutterWidth, 0.86, 1.52, 1.16);
  const shutterStyle = pick(options.shutterStyle, ['louvered', 'board_batten'], 'louvered');
  const hasWindowBox = options.hasWindowBox !== undefined ? Boolean(options.hasWindowBox) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.75);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, shutterWidth, shutterStyle, hasWindowBox, openAmount, nightMode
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
    cedar_cottage: {
      shutter: '#9C6B3F',
      casing: '#6E4726',
      backing: '#3D2B1E',
      iron: '#3A414A',
      brass: '#D4A24C',
      blossom: '#E86A58',
      glow: '#FF9E2C'
    },
    harbor_blue: {
      shutter: '#426E8C',
      casing: '#E8E0D2',
      backing: '#2D3A46',
      iron: '#363D47',
      brass: '#D8A94E',
      blossom: '#F4A261',
      glow: '#FFB347'
    },
    alpine_pine: {
      shutter: '#3B6E4C',
      casing: '#7A5230',
      backing: '#2B352C',
      iron: '#333942',
      brass: '#CFA049',
      blossom: '#F2C94C',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cedar_cottage;
  const glowHex = resolveHex(accentColor, pal.glow);

  const smooth = roleProfile.smoothness || 2.35;
  const frameW = shutterWidth;
  const frameH = 1.28;
  const frameD = 0.14;
  const casingBorder = 0.095;
  const recessDepth = 0.088;
  const boxH = hasWindowBox ? 0.24 : 0.0;
  const sillH = 0.068;
  const sillY = boxH + 0.06 + sillH * 0.5;
  const frameBotY = sillY + sillH * 0.5 - 0.008;
  const frameCenterY = frameBotY + frameH * 0.5;
  const frameTopY = frameBotY + frameH;
  const headerH = 0.086;
  const headerW = frameW + 0.13;
  const headerD = frameD + 0.048;
  const sillW = frameW + 0.14;
  const sillD = frameD + 0.068;
  const innerW = frameW - casingBorder * 2;
  const innerH = frameH - casingBorder * 2;
  const recessBackZ = frameD - recessDepth;
  const leafGap = 0.008;
  const leafW = (frameW - casingBorder * 1.12 - leafGap) * 0.5;
  const leafH = frameH - casingBorder * 1.10;
  const leafThick = 0.036;
  const stileW = 0.062;
  const railH = 0.066;
  const hingeX = leafW + leafGap * 0.5;
  const hingeZ = frameD + 0.020;
  const openRad = openAmount * (150 * Math.PI / 180);
  const rRivet = 0.0085;
  const rKnuckle = 0.011;

  const L = strictLayout({
    smooth, frameW, frameH, frameD, casingBorder, recessDepth,
    boxH, sillH, sillY, frameBotY, frameCenterY, frameTopY,
    headerH, headerW, headerD, sillW, sillD,
    innerW, innerH, recessBackZ, leafGap, leafW, leafH, leafThick,
    stileW, railH, hingeX, hingeZ, openRad, rRivet, rKnuckle
  });

  const matShutter = makeMat('mat_shutter_wood', 'wood_natural', {
    color: pal.shutter, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
  });
  const matCasing = makeMat('mat_casing_wood', 'primary_surface', {
    color: pal.casing, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matBacking = makeMat('mat_window_backing', 'secondary_trim', {
    color: pal.backing, roughness: 0.86, metalness: 0.02
  });
  const matIron = makeMat('mat_iron_hw', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_brass_hw', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_window_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.16,
    transparent: true, opacity: 0.38, depthWrite: false
  });
  const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matSoil = makeMat('mat_planter_soil', 'stone_mineral', {
    color: '#4B3626', roughness: 0.90, metalness: 0.01
  });
  const matFoliage = makeMat('mat_planter_foliage', 'cloth_accent', {
    color: '#4A8E42', roughness: 0.82, metalness: 0.01
  });
  const matBlossom = makeMat('mat_planter_blossom', 'secondary_trim', {
    color: pal.blossom, roughness: 0.44, metalness: 0.04
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cedar_cottage;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_shutter_wood) matByName.mat_shutter_wood.color.set(p.shutter);
    if (matByName.mat_casing_wood) matByName.mat_casing_wood.color.set(p.casing);
    if (matByName.mat_window_backing) matByName.mat_window_backing.color.set(p.backing);
    if (matByName.mat_iron_hw) matByName.mat_iron_hw.color.set(p.iron);
    if (matByName.mat_brass_hw) matByName.mat_brass_hw.color.set(p.brass);
    if (matByName.mat_planter_blossom) matByName.mat_planter_blossom.color.set(p.blossom);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.55);
    }
  });

  // 1. Primary Recessed Window Casing & Back Joinery
  const casingGeo = makeRecessedPanel(L.frameW, L.frameH, L.frameD, L.casingBorder, L.recessDepth, 0.012, { upAxis: '+z' });
  const casingMesh = markNamedPart(makeMesh('shutter_casing_frame', casingGeo, matCasing));
  casingMesh.position.set(0, L.frameCenterY, L.frameD * 0.5);
  animGroup.add(casingMesh);
  casingGeo.dispose();

  const backPaneGeo = makeRoundedBox(L.innerW - 0.014, L.innerH - 0.014, 0.014, 0.004, 1, L.smooth);
  const backPane = makeMesh('window_back_panel', backPaneGeo, matBacking);
  backPane.position.set(0, L.frameCenterY, L.recessBackZ + 0.012);
  animGroup.add(backPane);
  backPaneGeo.dispose();

  const glassGeo = makeRoundedBox(L.innerW - 0.018, L.innerH - 0.018, 0.008, 0.002, 1, 2.5);
  const glassMesh = markNamedPart(makeMesh('window_glass_pane', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.frameCenterY, L.recessBackZ + 0.028);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const muntinVGeo = makeRoundedBox(0.028, L.innerH + 0.012, 0.020, 0.005, 1, L.smooth);
  const muntinV = makeMesh('window_muntin_v', muntinVGeo, matCasing);
  muntinV.position.set(0, L.frameCenterY, L.recessBackZ + 0.044);
  animGroup.add(muntinV);
  muntinVGeo.dispose();

  const muntinHGeo = makeRoundedBox(L.innerW + 0.012, 0.026, 0.016, 0.005, 1, L.smooth);
  for (const [mIdx, myOff] of [[1, L.innerH * 0.16], [2, -L.innerH * 0.16]]) {
    const mh = makeMesh(`window_muntin_h_${mIdx}`, muntinHGeo, matCasing);
    mh.position.set(0, L.frameCenterY + myOff, L.recessBackZ + 0.036);
    animGroup.add(mh);
  }
  muntinHGeo.dispose();

  // Rear mounting cleats for back_34 polish
  const cleatGeo = makeRoundedBox(L.frameW * 0.86, 0.055, 0.022, 0.006, 1, L.smooth);
  for (const [cIdx, cy] of [[1, L.frameTopY - 0.12], [2, L.frameBotY + 0.12]]) {
    const cleat = makeMesh(`rear_mount_cleat_${cIdx}`, cleatGeo, matBacking);
    cleat.position.set(0, cy, 0.011);
    animGroup.add(cleat);
  }
  cleatGeo.dispose();

  // 2. Top Header Pediment, Sill Ledge & Carved Corbels
  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headerW, L.headerH, L.headerD, 0.014, 2, L.smooth));
  const headerMesh = markNamedPart(makeMesh('shutter_header_cap', headerGeo, matCasing));
  headerMesh.position.set(0, L.frameTopY + L.headerH * 0.5 - 0.008, L.headerD * 0.5);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const dripCapGeo = makeRoundedBox(L.headerW + 0.04, 0.026, L.headerD + 0.024, 0.008, 1, L.smooth);
  const dripCap = makeMesh('shutter_header_drip', dripCapGeo, matShutter);
  dripCap.position.set(0, L.frameTopY + L.headerH + 0.004, (L.headerD + 0.024) * 0.5);
  animGroup.add(dripCap);
  dripCapGeo.dispose();

  const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sillW, L.sillH, L.sillD, 0.014, 2, L.smooth));
  const sillMesh = markNamedPart(makeMesh('shutter_sill_ledge', sillGeo, matCasing));
  sillMesh.position.set(0, L.sillY, L.sillD * 0.5);
  animGroup.add(sillMesh);
  sillGeo.dispose();

  const corbelPts = [[0, 0], [0.075, 0], [0.068, -0.028], [0.042, -0.065], [0.020, -0.095], [0, -0.095]];
  const corbelGeo = makeBeveledExtrude(corbelPts, 0.048, 0.006, { axis: 'x', cornerRadius: 0.006, bevelSegments: 1 });
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const topCorbel = makeMesh(`header_corbel_${tag}`, corbelGeo, matCasing);
    topCorbel.position.set(sx * (L.frameW * 0.5 + 0.018), L.frameTopY - 0.004, L.frameD * 0.52);
    animGroup.add(topCorbel);

    const botCorbel = makeMesh(`sill_corbel_${tag}`, corbelGeo, matCasing);
    botCorbel.position.set(sx * (L.frameW * 0.42), L.sillY - L.sillH * 0.5 + 0.006, L.frameD * 0.58);
    animGroup.add(botCorbel);
  }
  corbelGeo.dispose();

  // Cottage number plaque decal on top header lintel
  const matPlaqueDecal = makeCanvasDecal('mat_header_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO. 14', w * 0.5, h * 0.53, w - 44);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('header_number_plaque', headerMesh, matPlaqueDecal, [0.22, 0.066], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Forged S-scroll shutter dogs mounted on lower outer casing corners
  const dogPts = [[0, -0.055, 0], [0.022, -0.032, 0.008], [0, 0, 0.012], [-0.022, 0.032, 0.008], [0, 0.055, 0]];
  const dogGeo = bakeConvexEdgeHighlight(makeTaperedTube(dogPts, [0.008, 0.010, 0.012, 0.010, 0.008], 14, 8, { profile: 'strap', aspect: 0.55 }));
  const dogPinGeo = new THREE.CylinderGeometry(0.007, 0.007, 0.032, 8);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const dx = sx * (L.frameW * 0.5 + 0.042);
    const dy = L.sillY + L.sillH * 0.5 + 0.045;
    const dog = makeMesh(`shutter_dog_${tag}`, dogGeo, matIron);
    dog.position.set(dx, dy, L.frameD + 0.014);
    dog.rotation.z = sx * 0.28;
    animGroup.add(dog);

    const pin = makeMesh(`shutter_dog_pin_${tag}`, dogPinGeo, matBrass);
    pin.rotation.x = Math.PI / 2;
    pin.position.set(dx, dy, L.frameD + 0.008);
    animGroup.add(pin);
  }
  dogGeo.dispose(); dogPinGeo.dispose();

  // 3. Twin Hinged Shutter Leaves (Zeroed Rest Pose + Offset Preview Group)
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const knuckleGeo = new THREE.CylinderGeometry(L.rKnuckle, L.rKnuckle, 0.064, 10);
  const pintleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.062, 0.024, 0.006, 1, 2.8));
  const latchPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.115, 0.014, 0.005, 1, 2.8));
  const ringPullGeo = new THREE.TorusGeometry(0.026, 0.0065, 8, 14);

  const leafOffsets = [];
  for (const side of ['l', 'r']) {
    const isLeft = side === 'l';
    const sgn = isLeft ? 1 : -1;
    const inward = -sgn;
    const pivotName = `door_${side}_pivot`;
    const limitsY = isLeft ? [0, 155] : [-155, 0];
    const leafPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sgn * L.hingeX, L.frameCenterY, L.hingeZ], {
      role: 'shutter_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: limitsY },
      defaultOpenRatio: openAmount
    }));

    // Wall-side pintle hinge bracket bridging casing to hinge barrel
    for (const [hIdx, hyOff] of [[1, L.leafH * 0.34], [2, -L.leafH * 0.34]]) {
      const pintle = makeMesh(`hinge_pintle_${side}_${hIdx}`, pintleGeo, matIron);
      pintle.position.set(sgn * (L.hingeX + 0.014), L.frameCenterY + hyOff, L.hingeZ - 0.014);
      animGroup.add(pintle);
    }

    const leafOffset = makeOffsetGroup(leafPivot, `door_${side}_open_offset`, { rot: [0, sgn * L.openRad, 0] });
    leafOffsets.push(leafOffset);

    const midX = inward * L.leafW * 0.5;
    const zMid = L.leafThick * 0.5;

    // Outer & inner vertical stiles
    const stileGeo = makeRoundedBox(L.stileW, L.leafH, L.leafThick, 0.008, 1, L.smooth);
    const outerStile = markNamedPart(makeMesh(`shutter_stile_outer_${side}`, stileGeo, matShutter));
    outerStile.position.set(inward * (L.stileW * 0.5), 0, zMid);
    leafOffset.add(outerStile);

    const innerStile = makeMesh(`shutter_stile_inner_${side}`, stileGeo, matShutter);
    innerStile.position.set(inward * (L.leafW - L.stileW * 0.5), 0, zMid);
    leafOffset.add(innerStile);
    stileGeo.dispose();

    // Top, middle, and bottom rails (inset slightly in Z to prevent coplanar Z-fighting with stiles)
    const railSpan = L.leafW - L.stileW * 1.88;
    const railGeo = makeRoundedBox(railSpan, L.railH, L.leafThick - 0.006, 0.007, 1, L.smooth);
    for (const [rName, ry] of [['top', L.leafH * 0.5 - L.railH * 0.5], ['mid', 0], ['bot', -L.leafH * 0.5 + L.railH * 0.5]]) {
      const rail = makeMesh(`shutter_rail_${rName}_${side}`, railGeo, matShutter);
      rail.position.set(midX, ry, zMid);
      leafOffset.add(rail);
    }
    railGeo.dispose();

    if (shutterStyle === 'louvered') {
      // Angled wooden louver slats in upper and lower bays + tilt rod
      const slatW = L.leafW - L.stileW * 1.72;
      const slatGeo = makeRoundedBox(slatW, 0.056, 0.014, 0.004, 1, 2.4);
      const bayHalfH = (L.leafH * 0.5 - L.railH * 1.5);
      for (const [bayName, bayCenterY] of [['upper', L.leafH * 0.25], ['lower', -L.leafH * 0.25]]) {
        const slatCount = 4;
        for (let i = 0; i < slatCount; i++) {
          const t = (i + 0.5) / slatCount - 0.5;
          const sy = bayCenterY + t * bayHalfH * 1.78;
          const slat = makeMesh(`shutter_louver_${bayName}_${side}_${i + 1}`, slatGeo, matShutter);
          slat.position.set(midX, sy, zMid);
          slat.rotation.x = 0.50 + (rand() - 0.5) * 0.04;
          leafOffset.add(slat);
        }
      }
      slatGeo.dispose();

      const rodGeo = makeRoundedBox(0.016, L.leafH - L.railH * 2.1, 0.014, 0.004, 1, 2.6);
      const tiltRod = makeMesh(`shutter_tilt_rod_${side}`, rodGeo, matCasing);
      tiltRod.position.set(midX, 0, L.leafThick + 0.004);
      leafOffset.add(tiltRod);
      rodGeo.dispose();
    } else {
      // Board-and-batten vertical planks + cross battens + diagonal Z-brace
      const bayW = L.leafW - L.stileW * 1.80;
      const plankCount = 3;
      const plankW = bayW / plankCount - 0.004;
      const plankGeo = makeRoundedBox(plankW, L.leafH - L.railH * 1.8, 0.020, 0.005, 1, L.smooth);
      for (let i = 0; i < plankCount; i++) {
        const px = inward * (L.stileW * 0.92 + (i + 0.5) * (bayW / plankCount));
        const plank = makeMesh(`shutter_plank_${side}_${i + 1}`, plankGeo, matShutter);
        plank.position.set(px, 0, zMid - 0.002 + (rand() - 0.5) * 0.003);
        plank.rotation.y = (rand() - 0.5) * 0.03;
        leafOffset.add(plank);
      }
      plankGeo.dispose();

      const battenGeo = makeRoundedBox(L.leafW - 0.024, 0.068, 0.018, 0.006, 1, L.smooth);
      for (const [bTag, by] of [['top', L.leafH * 0.30], ['bot', -L.leafH * 0.30]]) {
        const batten = makeMesh(`shutter_batten_${bTag}_${side}`, battenGeo, matCasing);
        batten.position.set(midX, by, L.leafThick + 0.007);
        leafOffset.add(batten);
      }
      battenGeo.dispose();

      const pA = [inward * (L.stileW * 0.7), -L.leafH * 0.27, L.leafThick + 0.007];
      const pB = [inward * (L.leafW - L.stileW * 0.7), L.leafH * 0.27, L.leafThick + 0.007];
      makeStrutBetween(`shutter_zbrace_${side}`, pA, pB, [0.020, 0.020], matCasing, {
        embed: 0.015, radialSeg: 8, parent: leafOffset
      });
    }

    // Forged iron strap hinges with knuckle barrel + brass rivets
    const strapLen = Math.min(L.leafW * 0.62, 0.32);
    const strapPts = [
      [0, 0.024], [strapLen * 0.80, 0.019], [strapLen, 0.0], [strapLen * 0.80, -0.019], [0, -0.024]
    ].map(([ux, uy]) => [inward * ux, uy]);
    const strapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(strapPts, 0.012, 0.0035, { axis: 'z', cornerRadius: 0.004, bevelSegments: 1 }));
    for (const [hIdx, hyOff] of [[1, L.leafH * 0.34], [2, -L.leafH * 0.34]]) {
      const knuckle = makeMesh(`hinge_knuckle_${side}_${hIdx}`, knuckleGeo, matIron);
      knuckle.position.set(0, hyOff, 0);
      leafOffset.add(knuckle);

      const strap = makeMesh(`hinge_strap_${side}_${hIdx}`, strapGeo, matIron);
      strap.position.set(0, hyOff, L.leafThick + 0.006);
      leafOffset.add(strap);

      for (const [rvIdx, rvFrac] of [[1, 0.22], [2, 0.56], [3, 0.84]]) {
        const rv = makeMesh(`hinge_rivet_${side}_${hIdx}_${rvIdx}`, rivetGeo, matBrass);
        rv.position.set(inward * strapLen * rvFrac, hyOff, L.leafThick + 0.014);
        leafOffset.add(rv);
      }
    }
    strapGeo.dispose();

    // Inner stile iron latch escutcheon + ring pull
    const latchX = inward * (L.leafW - L.stileW * 0.52);
    const latchPlate = makeMesh(`shutter_latch_plate_${side}`, latchPlateGeo, matIron);
    latchPlate.position.set(latchX, 0, L.leafThick + 0.006);
    leafOffset.add(latchPlate);

    const ringPull = makeMesh(`shutter_ring_pull_${side}`, ringPullGeo, matBrass);
    ringPull.position.set(latchX, -0.018, L.leafThick + 0.018);
    ringPull.rotation.x = 0.22;
    leafOffset.add(ringPull);
  }
  rivetGeo.dispose(); knuckleGeo.dispose(); pintleGeo.dispose(); latchPlateGeo.dispose(); ringPullGeo.dispose();

  // 4. Optional Sill Window Planter Box (Mounted safely below sill, clear of shutter arc)
  if (hasWindowBox) {
    const planterW = L.frameW * 0.88;
    const planterH = 0.21;
    const planterD = 0.22;
    const planterY = planterH * 0.5 + 0.025;
    const planterZ = planterD * 0.5 + 0.018;

    const planterGeo = makeRecessedPanel(planterW, planterH, planterD, 0.026, planterH * 0.72, 0.010, { upAxis: '+y' });
    const planterMesh = markNamedPart(makeMesh('window_planter_box', planterGeo, matShutter));
    planterMesh.position.set(0, planterY, planterZ);
    animGroup.add(planterMesh);
    planterGeo.dispose();

    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028, planterH + 0.012, planterD + 0.016, 0.006, 1, 2.8));
    for (const sx of [-1, 1]) {
      const band = makeMesh(`planter_strap_${sx > 0 ? 'l' : 'r'}`, bandGeo, matIron);
      band.position.set(sx * (planterW * 0.34), planterY, planterZ);
      animGroup.add(band);
    }
    bandGeo.dispose();

    const soilGeo = makeSmoothBlob(0.10, {
      wSeg: 10, hSeg: 6, amp: 0.07, freq: 3.0,
      scaleX: (planterW - 0.07) / 0.20, scaleY: 0.36, scaleZ: (planterD - 0.07) / 0.20, seed: 11
    });
    const soil = makeMesh('planter_soil_bed', soilGeo, matSoil);
    soil.position.set(0, planterY + planterH * 0.24, planterZ);
    animGroup.add(soil);
    soilGeo.dispose();

    const budGeo = makeSmoothBlob(0.026, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 3.2, seed: 5 });
    const clumpCount = 3;
    for (let i = 0; i < clumpCount; i++) {
      const frac = (i / (clumpCount - 1)) - 0.5;
      const cx = frac * (planterW - 0.24);
      const cz = planterZ + (rand() - 0.5) * 0.04;
      const clump = makeGroundFoliageClump(`planter_foliage_${i + 1}`, matFoliage, {
        blades: 6, width: 0.042, height: 0.14 + rand() * 0.04, tiltDeg: 28
      });
      clump.position.set(cx, planterY + planterH * 0.32, cz);
      clump.rotation.y = rand() * Math.PI * 2;
      animGroup.add(clump);

      const bud = makeMesh(`planter_blossom_${i + 1}`, budGeo, matBlossom);
      bud.position.set(cx + (rand() - 0.5) * 0.05, planterY + planterH * 0.62 + rand() * 0.03, cz + 0.02);
      animGroup.add(bud);
    }
    budGeo.dispose();
  }

  // 5. Hero Asymmetric Focal Accent: Forged Brass Cottage Sconce Lantern (Clear above left shutter arc)
  const lanternX = L.frameW * 0.5 + 0.085;
  const lanternBaseY = L.frameTopY + 0.075;
  const lanternZ = L.frameD + 0.105;

  const armPts = [
    [L.frameW * 0.44, L.frameTopY + 0.025, L.frameD * 0.55],
    [lanternX - 0.02, lanternBaseY + 0.07, L.frameD + 0.04],
    [lanternX, lanternBaseY + 0.105, lanternZ]
  ];
  const armGeo = makeTaperedTube(armPts, [0.011, 0.009, 0.008], 12, 8);
  const lanternArm = markNamedPart(makeMesh('cottage_lantern_arm', armGeo, matIron));
  animGroup.add(lanternArm);
  armGeo.dispose();

  const capProfile = [[0, 0.055], [0.014, 0.046], [0.056, 0.012], [0.064, 0.0], [0, 0.0]];
  const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile(capProfile, 6));
  const lanternCap = makeMesh('cottage_lantern_cap', lanternCapGeo, matBrass);
  lanternCap.position.set(lanternX, lanternBaseY + 0.048, lanternZ);
  animGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const baseProfile = [[0, 0.0], [0.042, 0.0], [0.048, 0.018], [0, 0.018]];
  const lanternBaseGeo = makeLatheProfile(baseProfile, 6);
  const lanternBase = makeMesh('cottage_lantern_base', lanternBaseGeo, matBrass);
  lanternBase.position.set(lanternX, lanternBaseY - 0.068, lanternZ);
  animGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  const globeGeo = new THREE.CylinderGeometry(0.042, 0.036, 0.105, 6);
  const lanternGlobe = makeMesh('cottage_lantern_glass', globeGeo, matGlass, false);
  lanternGlobe.position.set(lanternX, lanternBaseY - 0.002, lanternZ);
  animGroup.add(lanternGlobe);
  globeGeo.dispose();

  const flameGeo = makeSmoothBlob(0.022, { wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.6, scaleX: 0.78, scaleY: 1.35, scaleZ: 0.78, seed: 3 });
  const lanternCore = markNamedPart(makeMesh('cottage_lantern_core', flameGeo, matLanternGlow, false));
  lanternCore.position.set(lanternX, lanternBaseY - 0.012, lanternZ);
  animGroup.add(lanternCore);
  flameGeo.dispose();

  // 6. Standard Sockets & Analytical Colliders
  addSocket('window_sill', animGroup, [0, L.sillY + L.sillH * 0.5, L.sillD * 0.65], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.frameCenterY, L.recessBackZ + 0.045], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.frameTopY + L.headerH + 0.018, L.headerD * 0.55], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(casingMesh, {
    name: 'col_shutter_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider(leafOffsets[0], {
    name: 'col_shutter_leaf_l',
    type: 'box',
    parentNode: leafOffsets[0],
    layer: 'prop'
  });
  addAutoCollider(leafOffsets[1], {
    name: 'col_shutter_leaf_r',
    type: 'box',
    parentNode: leafOffsets[1],
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}