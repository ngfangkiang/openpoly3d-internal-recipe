// Asset: drying_rack_folding | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'drying_rack_folding',
  name: 'Folding Drying Rack',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'foldable_wings', 'laundry_drying', 'customizable_colorway'],
  sceneTags: ['interior', 'laundry', 'drying_rack', 'folding', 'furniture', 'household', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center drying deck surface for folded towels, delicates, or small laundry items',
    slot_1: 'Left articulated folding wing drying area for draped garments',
    slot_2: 'Right articulated folding wing drying area for draped garments',
    interior_socket: 'Lower slatted shelf or under-frame bay for a laundry basket or sneakers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'scandi_birch',
      options: ['scandi_birch', 'powder_steel', 'sage_laundry']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    deckWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.85,
      max: 1.30,
      step: 0.05
    },
    hasLaundryLoad: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasShoeShelf: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    wingFold: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Scandi Birch Open',
      values: { colorway: 'scandi_birch', accentColor: '', deckWidth: 1.05, hasLaundryLoad: true, hasShoeShelf: true, wingFold: 0.0, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Rack',
      values: { colorway: 'powder_steel', accentColor: '', deckWidth: 0.85, hasLaundryLoad: false, hasShoeShelf: false, wingFold: 0.0, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Family Load',
      values: { colorway: 'sage_laundry', accentColor: '', deckWidth: 1.30, hasLaundryLoad: true, hasShoeShelf: true, wingFold: 0.0, scale: 1.15 }
    },
    night_or_state: {
      label: 'Folded Storage State',
      values: { colorway: 'powder_steel', accentColor: '#2F6FD6', deckWidth: 1.05, hasLaundryLoad: false, hasShoeShelf: true, wingFold: 1.0, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Mid-Fold Laundry Airer',
      values: { colorway: 'sage_laundry', accentColor: '#FF8A80', deckWidth: 1.15, hasLaundryLoad: true, hasShoeShelf: false, wingFold: 0.4, scale: 1.0 }
    }
  },
  relatedAssets: [
    'woven_laundry_hamper',
    'folding_ironing_board',
    'front_load_washing_machine',
    'utility_linen_cabinet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeSubdividedSheet, makeStrutBetween,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['scandi_birch', 'powder_steel', 'sage_laundry'], 'scandi_birch');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const deckWidth = clamp(options.deckWidth, 0.85, 1.30, 1.05);
  const hasLaundryLoad = options.hasLaundryLoad !== undefined ? Boolean(options.hasLaundryLoad) : true;
  const hasShoeShelf = options.hasShoeShelf !== undefined ? Boolean(options.hasShoeShelf) : true;
  const wingFold = clamp(options.wingFold, 0.0, 1.0, 0.0);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, deckWidth, hasLaundryLoad, hasShoeShelf, wingFold, scale: S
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
    scandi_birch: {
      frame: '#CFA97E',
      rod: '#C8D2DC',
      hardware: '#D4A24C',
      rubber: '#3C424B',
      towelMain: '#F4EFE6',
      towelAccent: '#5B8FB9',
      basket: '#B98C5A'
    },
    powder_steel: {
      frame: '#EAEFF4',
      rod: '#B8C4D0',
      hardware: '#525964',
      rubber: '#2E333B',
      towelMain: '#DCE7F2',
      towelAccent: '#C93B4B',
      basket: '#7A828E'
    },
    sage_laundry: {
      frame: '#7D9B84',
      rod: '#D5DEE6',
      hardware: '#D4A24C',
      rubber: '#37423B',
      towelMain: '#FFF6E5',
      towelAccent: '#E07A5F',
      basket: '#A9845B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.scandi_birch;
  const accentHex = resolveHex(accentColor, pal.towelAccent);

  const deckW = deckWidth * S;
  const deckD = 0.56 * S;
  const deckY = 0.88 * S;
  const wingLen = 0.44 * S;
  const footPadH = 0.024 * S;
  const rFrame = 0.0135 * S;
  const rRod = 0.0062 * S;
  const rPivot = 0.019 * S;
  const railH = 0.030 * S;
  const railD = 0.026 * S;
  const legZ = deckD * 0.5 - 0.024 * S;
  const legSpreadX = deckW * 0.43;
  const legTopX = deckW * 0.39;
  const scissorY = footPadH + (deckY - footPadH) * 0.51;
  const shelfY = scissorY - 0.075 * S;
  const shelfW = deckW * 0.54;
  const shelfD = deckD * 0.72;
  const smoothVal = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, deckW, deckD, deckY, wingLen, footPadH,
    rFrame, rRod, rPivot, railH, railD,
    legZ, legSpreadX, legTopX, scissorY,
    shelfY, shelfW, shelfD, smoothVal,
    hasLaundryLoad, hasShoeShelf
  });

  const matFrame = makeMat('mat_rack_frame', 'wood_natural', {
    color: pal.frame, roughness: 0.70, metalness: 0.03
  });
  const matRod = makeMat('mat_rack_rod', 'metal_hardware', {
    color: pal.rod, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matHardware = makeMat('mat_rack_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matTowelMain = makeMat('mat_towel_main', 'cloth_accent', {
    color: pal.towelMain, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matTowelAccent = makeMat('mat_towel_accent', 'cloth_accent', {
    color: accentHex, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBasket = makeMat('mat_basket_weave', 'secondary_trim', {
    color: pal.basket, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket'
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex }) => {
    const p = PALETTES[applied.colorway] || PALETTES.scandi_birch;
    const acc = rHex(applied.accentColor, p.towelAccent);
    if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
    if (matByName.mat_rack_rod) matByName.mat_rack_rod.color.set(p.rod);
    if (matByName.mat_rack_hardware) matByName.mat_rack_hardware.color.set(p.hardware);
    if (matByName.mat_rack_rubber) matByName.mat_rack_rubber.color.set(p.rubber);
    if (matByName.mat_towel_main) matByName.mat_towel_main.color.set(p.towelMain);
    if (matByName.mat_towel_accent) matByName.mat_towel_accent.color.set(acc);
    if (matByName.mat_basket_weave) matByName.mat_basket_weave.color.set(p.basket);
  });

  const footGeo = makeRoundedBox(0.054 * S, L.footPadH, 0.056 * S, 0.010 * S, 2, L.smoothVal);
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.042 * S, 0.042 * S, 0.010 * S, 1, 2.5));
  const hubGeo = new THREE.CylinderGeometry(L.rPivot, L.rPivot, 0.046 * S, 12);
  hubGeo.rotateX(Math.PI * 0.5);

  const legNodes = [];
  for (const sz of [-1, 1]) {
    const zTag = sz > 0 ? 'f' : 'b';
    const zBase = sz * L.legZ;
    const zA = zBase + sz * 0.0085 * S;
    const zB = zBase - sz * 0.0085 * S;

    const legA = markNamedPart(makeStrutBetween(
      `rack_leg_${zTag}_a`,
      [-L.legSpreadX, L.footPadH * 0.55, zA],
      [L.legTopX, L.deckY - 0.012 * S, zA],
      L.rFrame, matFrame, { parent: animGroup, embed: 0.014 * S, radialSeg: 10 }
    ));
    const legB = markNamedPart(makeStrutBetween(
      `rack_leg_${zTag}_b`,
      [L.legSpreadX, L.footPadH * 0.55, zB],
      [-L.legTopX, L.deckY - 0.012 * S, zB],
      L.rFrame, matFrame, { parent: animGroup, embed: 0.014 * S, radialSeg: 10 }
    ));
    legNodes.push(legA, legB);

    const scissorHub = markNamedPart(makeMesh(`rack_scissor_hub_${zTag}`, hubGeo, matHardware));
    scissorHub.position.set(0, L.scissorY, zBase);
    animGroup.add(scissorHub);

    for (const sx of [-1, 1]) {
      const xTag = sx > 0 ? 'l' : 'r';
      const foot = makeMesh(`rack_foot_${xTag}_${zTag}`, footGeo, matRubber);
      foot.position.set(sx * L.legSpreadX, L.footPadH * 0.5, zBase);
      animGroup.add(foot);
      legNodes.push(foot);

      const topMount = makeMesh(`rack_leg_mount_${xTag}_${zTag}`, knuckleGeo, matRubber);
      topMount.position.set(sx * L.legTopX, L.deckY - 0.016 * S, zBase);
      animGroup.add(topMount);
    }
  }
  footGeo.dispose();
  knuckleGeo.dispose();
  hubGeo.dispose();

  for (const sx of [-1, 1]) {
    const xTag = sx > 0 ? 'l' : 'r';
    const stab = makeStrutBetween(
      `rack_floor_stabilizer_${xTag}`,
      [sx * L.legSpreadX, L.footPadH * 0.65, -L.legZ],
      [sx * L.legSpreadX, L.footPadH * 0.65, L.legZ],
      L.rFrame * 0.82, matRod, { parent: animGroup, embed: 0.014 * S, radialSeg: 8 }
    );
    legNodes.push(stab);
  }

  const centerBrace = markNamedPart(makeStrutBetween(
    'rack_scissor_crossbrace',
    [0, L.scissorY, -L.legZ],
    [0, L.scissorY, L.legZ],
    L.rFrame * 0.78, matRod, { parent: animGroup, embed: 0.015 * S, radialSeg: 8 }
  ));
  legNodes.push(centerBrace);

  const longRailGeo = makeRoundedBox(L.deckW, L.railH, L.railD, 0.009 * S, 2, L.smoothVal);
  const frontRail = markNamedPart(makeMesh('rack_deck_rail_f', longRailGeo, matFrame));
  frontRail.position.set(0, L.deckY, L.deckD * 0.5 - L.railD * 0.5);
  const backRail = markNamedPart(makeMesh('rack_deck_rail_b', longRailGeo, matFrame));
  backRail.position.set(0, L.deckY, -L.deckD * 0.5 + L.railD * 0.5);
  animGroup.add(frontRail, backRail);
  legNodes.push(frontRail, backRail);
  longRailGeo.dispose();

  const endRailGeo = makeRoundedBox(L.railD * 0.92, L.railH * 0.86, L.deckD - L.railD * 1.4, 0.008 * S, 2, L.smoothVal);
  const hingeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.036 * S, 0.034 * S, 0.009 * S, 1, 2.5));
  const pinGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.042 * S, 8);
  pinGeo.rotateX(Math.PI * 0.5);

  for (const sx of [-1, 1]) {
    const xTag = sx > 0 ? 'l' : 'r';
    const endRail = makeMesh(`rack_deck_end_${xTag}`, endRailGeo, matFrame);
    endRail.position.set(sx * (L.deckW * 0.5 - L.railD * 0.55), L.deckY, 0);
    animGroup.add(endRail);

    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const cap = makeMesh(`rack_hinge_housing_${xTag}_${zTag}`, hingeCapGeo, matRubber);
      cap.position.set(sx * (L.deckW * 0.5 - 0.004 * S), L.deckY, sz * (L.deckD * 0.5 - L.railD * 0.5));
      const pin = makeMesh(`rack_hinge_pin_${xTag}_${zTag}`, pinGeo, matHardware);
      pin.position.set(sx * (L.deckW * 0.5 + 0.002 * S), L.deckY, sz * (L.deckD * 0.5 - L.railD * 0.5));
      animGroup.add(cap, pin);
    }
  }
  endRailGeo.dispose();
  hingeCapGeo.dispose();
  pinGeo.dispose();

  const centerRodCount = 7;
  const rodZSpan = L.deckD - L.railD * 2.8;
  const centerRodZs = [];
  for (let i = 0; i < centerRodCount; i++) {
    const u = i / (centerRodCount - 1);
    const rz = -rodZSpan * 0.5 + u * rodZSpan;
    centerRodZs.push(rz);
    makeStrutBetween(
      `rack_center_rod_${i + 1}`,
      [-L.deckW * 0.5 + L.railD * 0.55, L.deckY, rz],
      [L.deckW * 0.5 - L.railD * 0.55, L.deckY, rz],
      L.rRod, matRod, { parent: animGroup, embed: 0.012 * S, radialSeg: 8 }
    );
  }

  const matCareDecal = makeCanvasDecal('mat_rack_care_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AIR DRY', w * 0.5, h * 0.5, w - 24);
  }, { width: 160, height: 48, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('rack_front_badge', frontRail, matCareDecal, [0.11 * S, 0.022 * S], {
    face: '+z',
    surfaceOffset: 0.0038 * S,
    parent: animGroup
  });

  const openUpRad = 0.19;
  const foldedDownRad = -1.48;
  const wingAngleL = openUpRad + wingFold * (foldedDownRad - openUpRad);
  const wingAngleR = -wingAngleL;

  const wingArmGeo = makeRoundedBox(L.wingLen, L.railH * 0.82, L.railD * 0.84, 0.008 * S, 2, L.smoothVal);
  const wingTipGeo = makeRoundedBox(L.railD * 0.86, L.railH * 0.88, L.deckD - L.railD * 0.4, 0.009 * S, 2, L.smoothVal);
  const sockBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.014 * S, L.deckD * 0.56, 0.004 * S, 1, 2.5));

  const buildWing = (side) => {
    const sgn = side === 'l' ? 1 : -1;
    const pivotName = `wing_${side}_pivot`;
    const limitsZ = side === 'l' ? [-92, 22] : [-22, 92];
    const wingPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sgn * (L.deckW * 0.5 + 0.004 * S), L.deckY, 0], {
      role: 'wing_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: limitsZ },
      defaultOpenRatio: 1.0 - wingFold
    }));
    const wingOff = makeOffsetGroup(wingPivot, `wing_${side}_offset`, { rot: [0, 0, side === 'l' ? wingAngleL : wingAngleR] });

    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const arm = makeMesh(`wing_${side}_arm_${zTag}`, wingArmGeo, matFrame);
      arm.position.set(sgn * (L.wingLen * 0.5), 0, sz * (L.deckD * 0.5 - L.railD * 0.5));
      wingOff.add(arm);
    }

    const tipRail = markNamedPart(makeMesh(`wing_${side}_tip_rail`, wingTipGeo, matFrame));
    tipRail.position.set(sgn * (L.wingLen - L.railD * 0.35), 0, 0);
    wingOff.add(tipRail);

    const wingRodCount = 5;
    for (let r = 0; r < wingRodCount; r++) {
      const rx = sgn * (0.068 * S + r * ((L.wingLen - 0.125 * S) / (wingRodCount - 1)));
      makeStrutBetween(
        `wing_${side}_rod_${r + 1}`,
        [rx, 0, -L.deckD * 0.5 + L.railD * 0.5],
        [rx, 0, L.deckD * 0.5 - L.railD * 0.5],
        L.rRod, matRod, { parent: wingOff, embed: 0.012 * S, radialSeg: 8 }
      );
    }

    const sockBar = makeMesh(`wing_${side}_sock_clip_bar`, sockBarGeo, matHardware);
    sockBar.position.set(sgn * (L.wingLen + 0.008 * S), 0.002 * S, 0);
    wingOff.add(sockBar);

    addAutoCollider(wingOff, {
      name: `col_wing_${side}`,
      type: 'box',
      parentNode: wingOff,
      layer: 'prop'
    });

    return wingOff;
  };

  const wingLOff = buildWing('l');
  const wingROff = buildWing('r');
  wingArmGeo.dispose();
  wingTipGeo.dispose();
  sockBarGeo.dispose();

  if (L.hasShoeShelf) {
    const shelfRailGeo = makeRoundedBox(L.shelfW, 0.020 * S, 0.022 * S, 0.006 * S, 1, 2.5);
    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.030 * S, 0.030 * S, 0.007 * S, 1, 2.5));
    const shelfZ = L.shelfD * 0.5;
    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const sRail = markNamedPart(makeMesh(`rack_shelf_rail_${zTag}`, shelfRailGeo, matFrame));
      sRail.position.set(0, L.shelfY, sz * shelfZ);
      animGroup.add(sRail);

      for (const sx of [-1, 1]) {
        const xTag = sx > 0 ? 'l' : 'r';
        const legT = (L.shelfY - L.footPadH * 0.55) / (L.deckY - 0.012 * S - L.footPadH * 0.55);
        const legCrossX = (-L.legSpreadX + legT * (L.legTopX + L.legSpreadX)) * sx;
        makeStrutBetween(
          `rack_shelf_stay_${xTag}_${zTag}`,
          [sx * (L.shelfW * 0.44), L.shelfY, sz * shelfZ],
          [legCrossX, L.shelfY + 0.006 * S, sz * L.legZ],
          L.rRod * 1.15, matHardware, { parent: animGroup, embed: 0.010 * S, radialSeg: 8 }
        );
        const clip = makeMesh(`rack_shelf_clip_${xTag}_${zTag}`, clipGeo, matRubber);
        clip.position.set(legCrossX, L.shelfY + 0.006 * S, sz * L.legZ);
        animGroup.add(clip);
      }
    }
    const slatCount = 5;
    for (let i = 0; i < slatCount; i++) {
      const u = i / (slatCount - 1);
      const sxPos = -L.shelfW * 0.44 + u * (L.shelfW * 0.88);
      makeStrutBetween(
        `rack_shelf_slat_${i + 1}`,
        [sxPos, L.shelfY + 0.002 * S, -shelfZ],
        [sxPos, L.shelfY + 0.002 * S, shelfZ],
        L.rRod * 0.95, matRod, { parent: animGroup, embed: 0.010 * S, radialSeg: 8 }
      );
    }
    shelfRailGeo.dispose();
    clipGeo.dispose();
  }

  if (L.hasLaundryLoad) {
    const buildDrapedTowel = (namePrefix, xCenter, zRod, widthX, dropFront, dropBack, matBody, matStripe, tiltY) => {
      const towelGrp = makeOffsetGroup(animGroup, `${namePrefix}_group`, {
        pos: [xCenter, L.deckY + L.rRod + 0.005 * S, zRod],
        rot: [0, tiltY, 0]
      });

      const crestGeo = makeRoundedBox(widthX, 0.016 * S, 0.036 * S, 0.007 * S, 2, 2.2);
      const crest = markNamedPart(makeMesh(`${namePrefix}_crest`, crestGeo, matBody));
      crest.position.set(0, 0.002 * S, 0);
      towelGrp.add(crest);
      crestGeo.dispose();

      const frontGeo = makeSubdividedSheet(widthX, dropFront, 0.011 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.98, bottomWidthRatio: 1.04,
        curveZ: 0.018 * S, pleatAmp: 0.007 * S, pleatCount: 3, centered: false
      });
      const frontSheet = markNamedPart(makeMesh(`${namePrefix}_front`, frontGeo, matBody));
      frontSheet.position.set(0, 0.002 * S, 0.015 * S);
      towelGrp.add(frontSheet);
      frontGeo.dispose();

      const backGeo = makeSubdividedSheet(widthX * 0.98, dropBack, 0.010 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.98, bottomWidthRatio: 1.02,
        curveZ: -0.015 * S, pleatAmp: 0.006 * S, pleatCount: 3, centered: false
      });
      const backSheet = makeMesh(`${namePrefix}_back`, backGeo, matBody);
      backSheet.position.set(0, 0.002 * S, -0.015 * S);
      towelGrp.add(backSheet);
      backGeo.dispose();

      const stripeGeo = makeRoundedBox(widthX * 1.01, 0.022 * S, 0.015 * S, 0.004 * S, 1, 2.4);
      const stripe = makeMesh(`${namePrefix}_stripe`, stripeGeo, matStripe);
      stripe.position.set(0, -dropFront * 0.80, 0.021 * S);
      towelGrp.add(stripe);
      stripeGeo.dispose();
    };

    const rodFrontIdx = centerRodZs[5];
    const rodMidIdx = centerRodZs[2];
    buildDrapedTowel(
      'laundry_bath_towel',
      -L.deckW * 0.16,
      rodFrontIdx,
      0.34 * S,
      0.32 * S,
      0.24 * S,
      matTowelMain,
      matTowelAccent,
      (rand() - 0.5) * 0.05
    );
    buildDrapedTowel(
      'laundry_hand_towel',
      L.deckW * 0.21,
      rodMidIdx,
      0.24 * S,
      0.25 * S,
      0.20 * S,
      matTowelAccent,
      matTowelMain,
      (rand() - 0.5) * 0.06
    );

    const pegBodyGeo = makeRoundedBox(0.015 * S, 0.056 * S, 0.018 * S, 0.004 * S, 1, 2.6);
    const pegSpringGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.019 * S, 8);
    pegSpringGeo.rotateZ(Math.PI * 0.5);
    const pegCoords = [
      [-L.deckW * 0.28, rodFrontIdx, 0.06],
      [-L.deckW * 0.04, rodFrontIdx, -0.08],
      [L.deckW * 0.13, rodMidIdx, 0.05],
      [L.deckW * 0.29, rodMidIdx, -0.06]
    ];
    for (let p = 0; p < pegCoords.length; p++) {
      const [px, pz, tiltZ] = pegCoords[p];
      const peg = makeMesh(`laundry_clothespin_${p + 1}`, pegBodyGeo, matFrame);
      peg.position.set(px, L.deckY + 0.028 * S, pz);
      peg.rotation.set(0, 0, tiltZ);
      const spring = makeMesh(`laundry_clothespin_spring_${p + 1}`, pegSpringGeo, matHardware);
      spring.position.set(px, L.deckY + 0.029 * S, pz);
      animGroup.add(peg, spring);
    }
    pegBodyGeo.dispose();
    pegSpringGeo.dispose();

    const basketBaseY = L.hasShoeShelf ? (L.shelfY + 0.010 * S) : 0.0;
    const basketW = 0.32 * S;
    const basketH = 0.19 * S;
    const basketD = 0.26 * S;
    const basketGeo = makeRecessedPanel(basketW, basketH, basketD, 0.024 * S, basketH * 0.72, 0.010 * S, { upAxis: '+y' });
    const basketMesh = markNamedPart(makeMesh('laundry_basket', basketGeo, matBasket));
    basketMesh.position.set(0.03 * S, basketBaseY + basketH * 0.5, 0);
    basketMesh.rotation.y = 0.06;
    animGroup.add(basketMesh);
    basketGeo.dispose();

    const handleGeo = new THREE.TorusGeometry(0.028 * S, 0.007 * S, 8, 12, Math.PI);
    for (const sx of [-1, 1]) {
      const handle = makeMesh(`laundry_basket_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matBasket);
      handle.rotation.y = Math.PI * 0.5;
      handle.position.set(0.03 * S + sx * (basketW * 0.5 + 0.002 * S), basketBaseY + basketH * 0.76, 0);
      animGroup.add(handle);
    }
    handleGeo.dispose();

    const foldMainGeo = makeRoundedBox(basketW * 0.74, 0.055 * S, basketD * 0.72, 0.020 * S, 2, 2.2);
    const foldMain = makeMesh('laundry_folded_stack_1', foldMainGeo, matTowelMain);
    foldMain.position.set(0.03 * S, basketBaseY + basketH * 0.62, 0);
    foldMain.rotation.y = 0.09;
    const foldTopGeo = makeRoundedBox(basketW * 0.62, 0.048 * S, basketD * 0.58, 0.018 * S, 2, 2.2);
    const foldTop = makeMesh('laundry_folded_stack_2', foldTopGeo, matTowelAccent);
    foldTop.position.set(0.025 * S, basketBaseY + basketH * 0.88, 0.008 * S);
    foldTop.rotation.y = -0.05;
    animGroup.add(foldMain, foldTop);
    foldMainGeo.dispose();
    foldTopGeo.dispose();
  }

  addSocket('tabletop_center', animGroup, [0, L.deckY + L.railH * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', wingLOff, [L.wingLen * 0.5, L.railH * 0.45, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', wingROff, [-L.wingLen * 0.5, L.railH * 0.45, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.hasShoeShelf ? (L.shelfY + 0.014 * S) : 0.01 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(legNodes, {
    name: 'col_rack_main',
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