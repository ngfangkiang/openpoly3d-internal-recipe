// Asset: tinderbox_kit | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Hinged camp survival tinderbox with flint, forged C-striker, charcloth tin, birch twigs, and side ferro-rod.

export const meta = {
  id: 'tinderbox_kit',
  name: 'Tinderbox Kit',
  pack: 'camping_outdoor',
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
  sceneTags: ['camping', 'outdoor', 'survival', 'fire', 'tinderbox', 'flint', 'kit', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside tinderbox cavity for extra flint, matches, or glowing ember pickups',
    top_stack: 'Top center of closed lid for stacking a camp compass, mug, or small prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brass_explorer',
      options: ['brass_explorer', 'pine_woodcraft', 'iron_forge']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.34,
      max: 0.54,
      step: 0.02
    },
    hasFullKit: {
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
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Explorer Brass Kit',
      values: { colorway: 'brass_explorer', accentColor: '', boxWidth: 0.42, hasFullKit: true, openAmount: 0.55, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket Iron Striker',
      values: { colorway: 'iron_forge', accentColor: '', boxWidth: 0.34, hasFullKit: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Expedition Woodcraft Kit',
      values: { colorway: 'pine_woodcraft', accentColor: '', boxWidth: 0.54, hasFullKit: true, openAmount: 0.80, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Ember Glow Camp Kit',
      values: { colorway: 'iron_forge', accentColor: '#FF9E2C', boxWidth: 0.44, hasFullKit: true, openAmount: 0.65, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Minimalist Box',
      values: { colorway: 'pine_woodcraft', accentColor: '#00E5FF', boxWidth: 0.50, hasFullKit: false, openAmount: 0.35, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'camp_oil_lantern',
    'campfire_cooking_pot',
    'wood_chopping_hatchet',
    'birch_kindling_bundle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brass_explorer', 'pine_woodcraft', 'iron_forge'], 'brass_explorer');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.34, 0.54, 0.42);
  const hasFullKit = options.hasFullKit !== undefined ? Boolean(options.hasFullKit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.55);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasFullKit, openAmount, nightMode, scale: scaleVal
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
    brass_explorer: { body: '#8C5B34', trim: '#D4A24C', steel: '#3A414A', leather: '#5A3A22', tinder: '#D8B372', flint: '#4D5560', ember: '#FF9E2C', matchTip: '#C93B4B' },
    pine_woodcraft: { body: '#A6784B', trim: '#C99642', steel: '#454D57', leather: '#6E4528', tinder: '#E2C285', flint: '#5B626C', ember: '#FF7B29', matchTip: '#D94336' },
    iron_forge:     { body: '#524942', trim: '#9AA4B0', steel: '#2E333B', leather: '#472E1E', tinder: '#C9A568', flint: '#3E444D', ember: '#FF9E2C', matchTip: '#C93B4B' }
  };
  const pal = PALETTES[colorway] || PALETTES.brass_explorer;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const baseW = boxWidth * S;
  const baseH = 0.128 * S;
  const baseD = 0.28 * S;
  const wallT = 0.022 * S;
  const footH = 0.016 * S;
  const lidH = 0.044 * S;
  const archH = 0.026 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const cavityFloorY = footH + baseH * 0.24;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const L = strictLayout({
    S, baseW, baseH, baseD, wallT, footH, lidH, archH,
    lidHingeY, lidHingeZ, cavityFloorY, innerW, innerD, hasFullKit
  });

  const matBody = makeMat('mat_tinder_body', 'wood_natural', {
    color: pal.body, roughness: 0.74, metalness: 0.03,
    microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_tinder_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matSteel = makeMat('mat_tinder_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matLeather = makeMat('mat_tinder_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.72, metalness: 0.02,
    microKind: 'leather'
  });
  const matTinder = makeMat('mat_tinder_fibers', 'cloth_accent', {
    color: pal.tinder, roughness: 0.90, metalness: 0.0,
    microKind: 'woven_basket'
  });
  const matFlint = makeMat('mat_tinder_flint', 'stone_mineral', {
    color: pal.flint, roughness: 0.86, metalness: 0.02,
    microKind: 'stone'
  });
  const matBirch = makeMat('mat_tinder_birch', 'wood_natural', {
    color: '#D9C7A8', roughness: 0.78, metalness: 0.0,
    microKind: 'bark'
  });
  const matMatchTip = makeMat('mat_tinder_match_tip', 'primary_surface', {
    color: pal.matchTip, roughness: 0.36, metalness: 0.04
  });
  const matEmber = makeMat('mat_tinder_ember', 'emissive_core', {
    color: emberHex, roughness: 0.16, metalness: 0.12,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.22,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brass_explorer;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_tinder_body) matByName.mat_tinder_body.color.set(p.body);
    if (matByName.mat_tinder_trim) matByName.mat_tinder_trim.color.set(p.trim);
    if (matByName.mat_tinder_steel) matByName.mat_tinder_steel.color.set(p.steel);
    if (matByName.mat_tinder_leather) matByName.mat_tinder_leather.color.set(p.leather);
    if (matByName.mat_tinder_fibers) matByName.mat_tinder_fibers.color.set(p.tinder);
    if (matByName.mat_tinder_flint) matByName.mat_tinder_flint.color.set(p.flint);
    if (matByName.mat_tinder_match_tip) matByName.mat_tinder_match_tip.color.set(p.matchTip);
    if (matByName.mat_tinder_ember) {
      matByName.mat_tinder_ember.color.set(eHex);
      setDayEmissive(matByName.mat_tinder_ember, eHex, 0.22);
      setNightEmissive(matByName.mat_tinder_ember, eHex, 1.45);
    }
  });

  // Primary hollow box body
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.baseH * 0.76, 0.008 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('tinderbox_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Bottom feet, corner brass bumpers, and rivets
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.footH + 0.004 * S, 0.052 * S, 0.006 * S, 2, 2.4));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.baseH + 0.006 * S, 0.032 * S, 0.006 * S, 2, 2.4));
  const rRivet = 0.0065 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`tinderbox_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matSteel);
      foot.position.set(sx * (L.baseW * 0.5 - 0.032 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.032 * S));
      animGroup.add(foot);

      const corner = makeMesh(`tinderbox_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matTrim);
      corner.position.set(sx * (L.baseW * 0.5 - 0.010 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.010 * S));
      animGroup.add(corner);

      const rivet = makeMesh(`tinderbox_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matTrim);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.010 * S), L.footH + L.baseH * 0.80, sz * (L.baseD * 0.5 + 0.006 * S));
      animGroup.add(rivet);
    }

    // Rear barrel hinges on -Z wall
    const rHinge = 0.010 * S;
    const hingeGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.044 * S, 10);
    hingeGeo.rotateZ(Math.PI * 0.5);
    const hinge = makeMesh(`tinderbox_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matTrim);
    hinge.position.set(sx * L.baseW * 0.28, L.lidHingeY, L.lidHingeZ - 0.004 * S);
    animGroup.add(hinge);
    hingeGeo.dispose();

    const hingePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, 0.034 * S, 0.010 * S, 0.003 * S, 1, 2.5));
    const hingePlate = makeMesh(`tinderbox_hinge_plate_${sx > 0 ? 'l' : 'r'}`, hingePlateGeo, matTrim);
    hingePlate.position.set(sx * L.baseW * 0.28, L.lidHingeY - 0.020 * S, L.lidHingeZ - 0.004 * S);
    animGroup.add(hingePlate);
    hingePlateGeo.dispose();
  }
  footGeo.dispose();
  cornerGeo.dispose();

  // Left side carry D-ring (-X)
  const ringMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.030 * S, 0.042 * S, 0.003 * S, 1, 2.5));
  const leftMount = makeMesh('tinderbox_side_mount_r', ringMountGeo, matTrim);
  leftMount.position.set(-L.baseW * 0.5 - 0.004 * S, L.footH + L.baseH * 0.54, 0);
  animGroup.add(leftMount);
  ringMountGeo.dispose();

  const dRingGeo = new THREE.TorusGeometry(0.024 * S, 0.0055 * S, 8, 14);
  dRingGeo.rotateY(Math.PI * 0.5);
  const dRing = makeMesh('tinderbox_carry_ring', dRingGeo, matSteel);
  dRing.position.set(-L.baseW * 0.5 - 0.012 * S, L.footH + L.baseH * 0.44, 0);
  animGroup.add(dRing);
  dRingGeo.dispose();

  // Right side holstered ferrocerium rod (+X, clear of lid sweep)
  const rFerro = 0.010 * S;
  const ferroLen = L.baseD * 0.72;
  const ferroRodGeo = makeLatheProfile(
    [[0, -ferroLen * 0.5], [rFerro, -ferroLen * 0.5], [rFerro, ferroLen * 0.5], [0, ferroLen * 0.5]],
    10
  );
  ferroRodGeo.rotateX(Math.PI * 0.5);
  const ferroRod = markNamedPart(makeMesh('tinderbox_ferro_rod', ferroRodGeo, matSteel));
  ferroRod.position.set(L.baseW * 0.5 + rFerro + 0.007 * S, L.footH + L.baseH * 0.52, -0.014 * S);
  animGroup.add(ferroRod);
  ferroRodGeo.dispose();

  const ferroGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.028 * S, 0.046 * S, 0.007 * S, 2, 2.4));
  const ferroGrip = makeMesh('tinderbox_ferro_handle', ferroGripGeo, matLeather);
  ferroGrip.position.set(L.baseW * 0.5 + rFerro + 0.007 * S, L.footH + L.baseH * 0.52, ferroLen * 0.5 + 0.006 * S);
  animGroup.add(ferroGrip);
  ferroGripGeo.dispose();

  const loopGeo = new THREE.TorusGeometry(rFerro + 0.005 * S, 0.0045 * S, 8, 12);
  for (const [li, lz] of [[1, -0.055 * S], [2, 0.032 * S]]) {
    const loop = makeMesh(`tinderbox_ferro_loop_${li}`, loopGeo, matLeather);
    loop.position.set(L.baseW * 0.5 + rFerro + 0.005 * S, L.footH + L.baseH * 0.52, lz);
    animGroup.add(loop);
  }
  loopGeo.dispose();

  // Front brass latch plate + toggle clasp + ember spark jewel
  const latchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.036 * S, 0.026 * S], [0.036 * S, 0.026 * S], [0.028 * S, -0.032 * S], [0, -0.044 * S], [-0.028 * S, -0.032 * S]],
    0.014 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const latchPlate = markNamedPart(makeMesh('tinderbox_latch_plate', latchGeo, matTrim));
  latchPlate.position.set(0, L.lidHingeY - 0.024 * S, L.baseD * 0.5 + 0.004 * S);
  animGroup.add(latchPlate);
  latchGeo.dispose();

  const sparkBeadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
  const sparkBead = markNamedPart(makeMesh('tinderbox_spark_bead', sparkBeadGeo, matEmber, false));
  sparkBead.position.set(0, L.lidHingeY - 0.026 * S, L.baseD * 0.5 + 0.016 * S);
  animGroup.add(sparkBead);
  sparkBeadGeo.dispose();

  // Front brass nameplate decal (below latch, unobstructed)
  const matFrontDecal = makeCanvasDecal('mat_tinder_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2816';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2D28B';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FLINT & STEEL', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('tinderbox_front_plate', baseMesh, matFrontDecal, [0.14 * S, 0.040 * S], {
    face: '+z',
    offsetUV: [0, -0.036 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Interior felt lining & compartment divider
  const liningGeo = makeRoundedBox(L.innerW - 0.008 * S, 0.008 * S, L.innerD - 0.008 * S, 0.003 * S, 1, 2.2);
  const lining = makeMesh('tinderbox_lining', liningGeo, matLeather);
  lining.position.set(0, L.cavityFloorY + 0.004 * S, 0);
  animGroup.add(lining);
  liningGeo.dispose();

  const divH = L.baseH * 0.58;
  const dividerGeo = makeRoundedBox(0.012 * S, divH, L.innerD - 0.006 * S, 0.003 * S, 1, 2.2);
  const divider = markNamedPart(makeMesh('tinderbox_divider', dividerGeo, matBody));
  divider.position.set(L.innerW * 0.06, L.cavityFloorY + divH * 0.5 + 0.004 * S, 0);
  animGroup.add(divider);
  dividerGeo.dispose();

  // Right bay (always present): Forged C-shaped carbon steel striker + knapped flint stone
  const rightBayX = L.innerW * 0.28;
  const floorTopY = L.cavityFloorY + 0.008 * S;

  const strikerPts = [
    [-0.036 * S, 0, -0.022 * S],
    [-0.044 * S, 0, 0.004 * S],
    [-0.034 * S, 0, 0.032 * S],
    [0.0, 0, 0.042 * S],
    [0.034 * S, 0, 0.032 * S],
    [0.044 * S, 0, 0.004 * S],
    [0.034 * S, 0, -0.024 * S]
  ];
  const strikerGeo = bakeConvexEdgeHighlight(makeTaperedTube(strikerPts, 0.0085 * S, 20, 8, {
    profile: 'rect', aspect: 0.55, capEnds: true
  }));
  const strikerMesh = markNamedPart(makeMesh('tinderbox_steel_striker', strikerGeo, matSteel));
  strikerMesh.position.set(rightBayX, floorTopY + 0.009 * S, 0.036 * S);
  strikerMesh.rotation.y = 0.18;
  animGroup.add(strikerMesh);
  strikerGeo.dispose();

  const flintGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.032 * S, {
    wSeg: 8, hSeg: 6, amp: 0.18, freq: 2.6, scaleX: 1.22, scaleY: 0.62, scaleZ: 0.96, seed: 19
  })));
  const flintMesh = markNamedPart(makeMesh('tinderbox_flint_stone', flintGeo, matFlint));
  flintMesh.position.set(rightBayX - 0.004 * S, floorTopY + 0.018 * S, -0.048 * S);
  flintMesh.rotation.set(0.08, 0.55, -0.06);
  animGroup.add(flintMesh);
  flintGeo.dispose();

  // Full survival kit contents (left bay & front bay when hasFullKit is true)
  if (L.hasFullKit) {
    const leftBayX = -L.innerW * 0.24;

    // Round brass charcloth tin (back-left)
    const rTin = Math.min(0.042 * S, L.innerW * 0.16);
    const tinH = 0.038 * S;
    const tinGeo = makeLatheProfile([
      [0, 0], [rTin * 0.96, 0], [rTin, 0.005 * S], [rTin, tinH - 0.006 * S],
      [rTin * 1.04, tinH - 0.004 * S], [rTin * 1.04, tinH], [0, tinH]
    ], 16);
    const charTin = markNamedPart(makeMesh('tinderbox_char_tin', tinGeo, matTrim));
    charTin.position.set(leftBayX - 0.006 * S, floorTopY, -0.048 * S);
    animGroup.add(charTin);
    tinGeo.dispose();

    const matTinDecal = makeCanvasDecal('mat_tinder_tin_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B2118';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#FF9E2C';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CHAR', w * 0.5, h * 0.5, w * 0.72);
    }, { width: 128, height: 128, clipCircle: true, roughness: 0.32, metalness: 0.28 });
    mountSurfaceDecal('tinderbox_char_label', charTin, matTinDecal, [rTin * 1.65, rTin * 1.65], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });

    // Jute tinder nest + smoldering ember nugget (center-left)
    const nestGeo = makeSmoothBlob(0.036 * S, {
      wSeg: 10, hSeg: 7, amp: 0.14, freq: 3.4, scaleX: 1.18, scaleY: 0.58, scaleZ: 1.05, seed: 31
    });
    const tinderNest = markNamedPart(makeMesh('tinderbox_tinder_nest', nestGeo, matTinder));
    tinderNest.position.set(leftBayX + 0.018 * S, floorTopY + 0.018 * S, 0.022 * S);
    animGroup.add(tinderNest);
    nestGeo.dispose();

    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.014 * S, 0)));
    const emberCore = markNamedPart(makeMesh('tinderbox_ember_core', emberGeo, matEmber, false));
    emberCore.position.set(leftBayX + 0.018 * S, floorTopY + 0.032 * S, 0.022 * S);
    emberCore.rotation.set(0.4, 0.9, 0.2);
    animGroup.add(emberCore);
    emberGeo.dispose();

    // Analytically stacked birch kindling twigs (3 bottom + 2 top) wrapped in twine
    const rTwig = 0.0085 * S;
    const twigLen = Math.min(0.115 * S, L.innerW * 0.42);
    const twigGeo = makeLatheProfile(
      [[0, -twigLen * 0.5], [rTwig, -twigLen * 0.5], [rTwig * 0.92, 0], [rTwig, twigLen * 0.5], [0, twigLen * 0.5]],
      8
    );
    twigGeo.rotateZ(Math.PI * 0.5);
    const twigBaseZ = 0.072 * S;
    const twigCoords = [
      [1, -rTwig * 2.1, floorTopY + rTwig],
      [2, 0, floorTopY + rTwig],
      [3, rTwig * 2.1, floorTopY + rTwig],
      [4, -rTwig * 1.05, floorTopY + rTwig + rTwig * Math.sqrt(3)],
      [5, rTwig * 1.05, floorTopY + rTwig + rTwig * Math.sqrt(3)]
    ];
    for (const [ti, dz, ty] of twigCoords) {
      const twig = makeMesh(`tinderbox_twig_${ti}`, twigGeo, matBirch);
      twig.position.set(leftBayX, ty, twigBaseZ + dz);
      twig.rotation.y = (rand() - 0.5) * 0.06;
      animGroup.add(twig);
    }
    twigGeo.dispose();

    // Perimeter jute wrap around the twig bundle
    const wrapPts = [
      [leftBayX, floorTopY + rTwig * 0.2, twigBaseZ - rTwig * 3.1],
      [leftBayX, floorTopY + rTwig * 2.9, twigBaseZ - rTwig * 1.6],
      [leftBayX, floorTopY + rTwig * 3.3, twigBaseZ],
      [leftBayX, floorTopY + rTwig * 2.9, twigBaseZ + rTwig * 1.6],
      [leftBayX, floorTopY + rTwig * 0.2, twigBaseZ + rTwig * 3.1],
      [leftBayX, floorTopY + rTwig * 0.1, twigBaseZ]
    ];
    const wrapGeo = makeTaperedTube(wrapPts, 0.0038 * S, 16, 6, { closed: true, profile: 'strap' });
    const wrapMesh = makeMesh('tinderbox_twig_wrap', wrapGeo, matLeather);
    animGroup.add(wrapMesh);
    wrapGeo.dispose();

    // 3 wax-tipped storm matches tucked beside divider
    const matchStemGeo = makeRoundedBox(0.006 * S, 0.006 * S, 0.068 * S, 0.0015 * S, 1, 2.2);
    const matchHeadGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (let mi = 0; mi < 3; mi++) {
      const mx = L.innerW * 0.06 + 0.022 * S + mi * 0.013 * S;
      const mz = -0.072 * S;
      const stem = makeMesh(`tinderbox_match_${mi + 1}`, matchStemGeo, matBirch);
      stem.position.set(mx, floorTopY + 0.005 * S, mz);
      animGroup.add(stem);

      const head = makeMesh(`tinderbox_match_tip_${mi + 1}`, matchHeadGeo, matMatchTip);
      head.position.set(mx, floorTopY + 0.005 * S, mz + 0.036 * S);
      animGroup.add(head);
    }
    matchStemGeo.dispose();
    matchHeadGeo.dispose();
  }

  // Zeroed hinge lid pivot & offset group
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.62, 0, 0] });

  // Hollow domed lid shell (zero interior clipping)
  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 0.98, L.lidH, L.baseD, L.baseD * 0.98, L.archH, {
    hollow: true, wallThickness: 0.016 * S
  });
  const lidMesh = markNamedPart(makeMesh('tinderbox_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Twin hollow brass lid straps + top rivets
  const strapGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.034 * S, 0.036 * S, L.lidH + 0.008 * S, L.baseD + 0.014 * S, L.baseD + 0.016 * S, L.archH + 0.007 * S,
    { hollow: true, wallThickness: 0.012 * S }
  ));
  for (const [si, sx] of [[1, -L.baseW * 0.30], [2, L.baseW * 0.30]]) {
    const strap = makeMesh(`tinderbox_lid_strap_${si}`, strapGeo, matTrim);
    strap.position.set(sx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(strap);

    for (const [ri, rz] of [[1, L.baseD * 0.24], [2, L.baseD * 0.76]]) {
      const topRivet = makeMesh(`tinderbox_lid_rivet_${si}_${ri}`, rivetGeo, matTrim);
      topRivet.position.set(sx, L.lidH + L.archH * 0.82, rz);
      lidOffset.add(topRivet);
    }
  }
  strapGeo.dispose();
  rivetGeo.dispose();

  // Lid front hasp tongue & inside-lid striker strip
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.044 * S, 0.012 * S, 0.004 * S, 1, 2.6));
  const hasp = makeMesh('tinderbox_lid_hasp', haspGeo, matTrim);
  hasp.position.set(0, -0.004 * S, L.baseD + 0.008 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  const innerStrikerGeo = makeRoundedBox(L.innerW * 0.42, 0.008 * S, 0.032 * S, 0.002 * S, 1, 2.2);
  const innerStriker = makeMesh('tinderbox_inner_striker', innerStrikerGeo, matFlint);
  innerStriker.position.set(0, L.lidH + L.archH * 0.35, L.baseD * 0.5);
  lidOffset.add(innerStriker);
  innerStrikerGeo.dispose();

  // Top-of-lid campfire crest decal
  const matLidDecal = makeCanvasDecal('mat_tinder_lid_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3A2616';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    // Flame icon
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.16);
    ctx2d.quadraticCurveTo(w * 0.68, h * 0.42, w * 0.58, h * 0.62);
    ctx2d.quadraticCurveTo(w * 0.5, h * 0.68, w * 0.42, h * 0.62);
    ctx2d.quadraticCurveTo(w * 0.32, h * 0.42, w * 0.5, h * 0.16);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF0C2';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TINDERBOX', w * 0.5, h * 0.80, w - 36);
  }, { width: 256, height: 256, roughness: 0.38, metalness: 0.18 });
  mountSurfaceDecal('tinderbox_lid_emblem', lidMesh, matLidDecal, [0.125 * S, 0.125 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: lidOffset
  });

  // Strongly-bound sockets & physics collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.035 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_tinderbox_body',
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