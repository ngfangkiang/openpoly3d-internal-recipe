// Asset: woven_laundry_basket | Pack: interior | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'woven_laundry_basket',
  name: 'Woven Laundry Basket',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'storage_hamper', 'customizable_colorway'],
  sceneTags: ['laundry', 'basket', 'hamper', 'interior', 'wicker', 'furniture', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside linen-lined hamper cavity for clothes or small household props',
    top_stack: 'Top center of closed lid for placing folded towels or toiletries'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'natural_wicker',
      options: ['natural_wicker', 'nordic_ash', 'walnut_linen']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    basketHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.46,
      max: 0.78,
      step: 0.04
    },
    hasLaundryPile: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Natural Wicker Hamper',
      values: { colorway: 'natural_wicker', accentColor: '', basketHeight: 0.62, hasLaundryPile: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Basket',
      values: { colorway: 'nordic_ash', accentColor: '', basketHeight: 0.46, hasLaundryPile: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Open Walnut Hamper',
      values: { colorway: 'walnut_linen', accentColor: '', basketHeight: 0.78, hasLaundryPile: true, openAmount: 0.75, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Evening Cozy Hamper',
      values: { colorway: 'walnut_linen', accentColor: '#FF9E2C', basketHeight: 0.66, hasLaundryPile: true, openAmount: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Nordic Linen Bin',
      values: { colorway: 'nordic_ash', accentColor: '#2F6FD6', basketHeight: 0.58, hasLaundryPile: false, openAmount: 0.60, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_coat_rack',
    'folded_towel_stack',
    'ironing_board_stand',
    'compact_washing_machine'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['natural_wicker', 'nordic_ash', 'walnut_linen'], 'natural_wicker');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const basketHeight = clamp(options.basketHeight, 0.46, 0.78, 0.62);
  const hasLaundryPile = options.hasLaundryPile !== undefined ? Boolean(options.hasLaundryPile) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, basketHeight, hasLaundryPile, openAmount, nightMode, scale: scaleVal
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
    natural_wicker: { wicker: '#B68952', wood: '#8A5E34', liner: '#F3EBDC', leather: '#6A4126', brass: '#D4A24C', clothA: '#4E7FA8', clothB: '#E0957A', glow: '#FF9E2C' },
    nordic_ash:     { wicker: '#C8B9A3', wood: '#9E8D78', liner: '#F7F5F0', leather: '#7C624C', brass: '#C2CDD8', clothA: '#5D8F74', clothB: '#D9A760', glow: '#7BDFF2' },
    walnut_linen:   { wicker: '#6F4A2D', wood: '#4D311C', liner: '#E9DFCE', leather: '#3F2718', brass: '#D9A84E', clothA: '#C95A5A', clothB: '#7089A8', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.natural_wicker;
  const clothAHex = resolveHex(accentColor, pal.clothA);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const footH = 0.036 * S;
  const bodyW = 0.50 * S;
  const bodyD = 0.38 * S;
  const bodyH = Math.max(0.36 * S, basketHeight * S - footH - 0.044 * S);
  const wallThick = 0.034 * S;
  const cavityDepth = bodyH * 0.84;
  const innerW = bodyW - wallThick * 2 - 0.006 * S;
  const innerD = bodyD - wallThick * 2 - 0.006 * S;
  const rimY = footH + bodyH;
  const lidH = 0.044 * S;
  const lidHingeY = rimY + 0.012 * S;
  const lidHingeZ = -bodyD * 0.5;
  const rRope = 0.013 * S;
  const rRivet = 0.008 * S;
  const rPin = 0.009 * S;

  const L = strictLayout({
    S, footH, bodyW, bodyD, bodyH, wallThick, cavityDepth, innerW, innerD,
    rimY, lidH, lidHingeY, lidHingeZ, rRope, rRivet, rPin
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matWicker = makeMat('mat_basket_wicker', 'wood_natural', {
    color: pal.wicker, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket', weathering: 'subtle'
  });
  const matWood = makeMat('mat_basket_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.68, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matLiner = makeMat('mat_basket_liner', 'cloth_accent', {
    color: pal.liner, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_basket_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.70, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matBrass = makeMat('mat_basket_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matClothA = makeMat('mat_laundry_primary', 'cloth_accent', {
    color: clothAHex, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matClothB = makeMat('mat_laundry_secondary', 'cloth_accent', {
    color: pal.clothB, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_clasp_bead', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.natural_wicker;
    const cA = rHex(applied.accentColor, p.clothA);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_basket_wicker) matByName.mat_basket_wicker.color.set(p.wicker);
    if (matByName.mat_basket_wood) matByName.mat_basket_wood.color.set(p.wood);
    if (matByName.mat_basket_liner) matByName.mat_basket_liner.color.set(p.liner);
    if (matByName.mat_basket_leather) matByName.mat_basket_leather.color.set(p.leather);
    if (matByName.mat_basket_brass) matByName.mat_basket_brass.color.set(p.brass);
    if (matByName.mat_laundry_primary) matByName.mat_laundry_primary.color.set(cA);
    if (matByName.mat_laundry_secondary) matByName.mat_laundry_secondary.color.set(p.clothB);
    if (matByName.mat_clasp_bead) {
      matByName.mat_clasp_bead.color.set(gHex);
      setDayEmissive(matByName.mat_clasp_bead, gHex, 0.14);
      setNightEmissive(matByName.mat_clasp_bead, gHex, 1.35);
    }
  });

  // Helper points for closed rectangular-rounded perimeter weave loops
  const makeLoopPts = (halfW, halfD, yPos, cornerCut) => [
    [-halfW + cornerCut, yPos, halfD],
    [halfW - cornerCut, yPos, halfD],
    [halfW, yPos, halfD - cornerCut],
    [halfW, yPos, -halfD + cornerCut],
    [halfW - cornerCut, yPos, -halfD],
    [-halfW + cornerCut, yPos, -halfD],
    [-halfW, yPos, -halfD + cornerCut],
    [-halfW, yPos, halfD - cornerCut]
  ];

  // 1. Primary Hollow Wicker Body (native upward-opening cavity)
  const bodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallThick, L.cavityDepth, 0.020 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('basket_body', bodyGeo, matWicker));
  bodyMesh.position.set(0, L.footH + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Base wooden plinth & 4 turned wooden bun feet
  const plinthGeo = makeRoundedBox(L.bodyW - 0.036 * S, 0.022 * S, L.bodyD - 0.036 * S, 0.009 * S, 2, smoothVal);
  const plinthMesh = markNamedPart(makeMesh('basket_base_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + 0.002 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.028 * S, L.footH * 0.45],
    [0.024 * S, L.footH * 0.92], [0.022 * S, L.footH + 0.015 * S], [0, L.footH + 0.015 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`basket_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matWood);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.068 * S), 0, sz * (L.bodyD * 0.5 - 0.062 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Perimeter Woven Wicker Ribs (hollow loops so interior cavity stays completely open)
  const ribSpecs = [
    ['basket_bot_rib', L.footH + 0.032 * S, L.rRope * 0.88, 0.006 * S],
    ['basket_mid_rib', L.footH + L.bodyH * 0.50, L.rRope * 0.82, 0.005 * S],
    ['basket_top_rim', L.rimY - 0.006 * S, L.rRope * 1.15, 0.008 * S]
  ];
  for (const [rName, rY, rRad, rOut] of ribSpecs) {
    const pts = makeLoopPts(L.bodyW * 0.5 + rOut, L.bodyD * 0.5 + rOut, rY, 0.032 * S);
    const ribGeo = makeTaperedTube(pts, rRad, 28, 8, { closed: true, profile: 'round' });
    const ribMesh = markNamedPart(makeMesh(rName, ribGeo, rName === 'basket_top_rim' ? matWood : matWicker));
    animGroup.add(ribMesh);
    ribGeo.dispose();
  }

  // 3. Cotton-Linen Interior Cavity Liner & Folded Rim Cuff
  const linerGeo = makeRecessedPanel(L.innerW, L.cavityDepth + 0.008 * S, L.innerD, 0.014 * S, L.cavityDepth - 0.014 * S, 0.006 * S, { upAxis: '+y' });
  const linerMesh = markNamedPart(makeMesh('basket_liner_cavity', linerGeo, matLiner));
  linerMesh.position.set(0, L.rimY - L.cavityDepth * 0.5, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const cuffH = 0.052 * S;
  const cuffThick = 0.014 * S;
  const cuffY = L.rimY - cuffH * 0.42;
  const cuffFrontGeo = makeRoundedBox(L.bodyW - 0.04 * S, cuffH, cuffThick, 0.006 * S, 2, 2.2);
  for (const sz of [-1, 1]) {
    const flap = makeMesh(`basket_liner_cuff_${sz > 0 ? 'f' : 'b'}`, cuffFrontGeo, matLiner);
    flap.position.set(0, cuffY, sz * (L.bodyD * 0.5 + 0.011 * S));
    animGroup.add(flap);
  }
  cuffFrontGeo.dispose();

  const cuffSideGeo = makeRoundedBox(cuffThick, cuffH, L.bodyD - 0.04 * S, 0.006 * S, 2, 2.2);
  const bowGeo = makeRoundedBox(0.016 * S, 0.022 * S, 0.042 * S, 0.007 * S, 2, 2.2);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const sideFlap = makeMesh(`basket_liner_cuff_${tag}`, cuffSideGeo, matLiner);
    sideFlap.position.set(sx * (L.bodyW * 0.5 + 0.011 * S), cuffY, 0);
    animGroup.add(sideFlap);

    const bow = makeMesh(`basket_liner_bow_${tag}`, bowGeo, matLiner);
    bow.position.set(sx * (L.bodyW * 0.5 + 0.021 * S), cuffY - 0.006 * S, 0.02 * S);
    bow.rotation.x = sx * 0.14;
    animGroup.add(bow);
  }
  cuffSideGeo.dispose();
  bowGeo.dispose();

  // 4. Side Carry Handles with Leather Grips & Brass Rivets
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const handleY = L.footH + L.bodyH * 0.70;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const wallX = sx * (L.bodyW * 0.5);
    const archPts = [
      [wallX - sx * 0.016 * S, handleY - 0.010 * S, -0.068 * S],
      [wallX + sx * 0.036 * S, handleY - 0.022 * S, -0.048 * S],
      [wallX + sx * 0.046 * S, handleY - 0.026 * S, 0],
      [wallX + sx * 0.036 * S, handleY - 0.022 * S, 0.048 * S],
      [wallX - sx * 0.016 * S, handleY - 0.010 * S, 0.068 * S]
    ];
    const hGeo = makeTaperedTube(archPts, 0.011 * S, 14, 8, { profile: 'round' });
    const hMesh = markNamedPart(makeMesh(`basket_handle_${tag}`, hGeo, matLeather));
    animGroup.add(hMesh);
    hGeo.dispose();

    const gripGeo = makeRoundedBox(0.026 * S, 0.028 * S, 0.056 * S, 0.009 * S, 2, 2.3);
    const gripMesh = makeMesh(`basket_handle_grip_${tag}`, gripGeo, matWood);
    gripMesh.position.set(wallX + sx * 0.044 * S, handleY - 0.026 * S, 0);
    animGroup.add(gripMesh);
    gripGeo.dispose();

    for (const sz of [-1, 1]) {
      const rMesh = makeMesh(`basket_handle_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rMesh.position.set(wallX + sx * 0.008 * S, handleY - 0.008 * S, sz * 0.068 * S);
      animGroup.add(rMesh);
    }
  }

  // 5. Front Brand Label Plaque + Canvas Decal & Clasp Stud
  const tagPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.068 * S, 0.016 * S, 0.006 * S, 2, 2.4));
  const tagPlate = markNamedPart(makeMesh('basket_front_tag', tagPlateGeo, matLeather));
  tagPlate.position.set(0, L.footH + L.bodyH * 0.34, L.bodyD * 0.5 + 0.009 * S);
  animGroup.add(tagPlate);
  tagPlateGeo.dispose();

  const matLabelDecal = makeCanvasDecal('mat_laundry_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5ECD8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8A5E34';
    ctx2d.lineWidth = 5;
    ctx2d.setLineDash([8, 5]);
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.setLineDash([]);
    ctx2d.fillStyle = '#4B321C';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LAUNDRY', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 128, roughness: 0.72, metalness: 0.02 });
  mountSurfaceDecal('basket_front_label_decal', tagPlate, matLabelDecal, [0.138 * S, 0.052 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const claspBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.068 * S, 0.018 * S, 0.006 * S, 2, 2.5));
  const claspBase = markNamedPart(makeMesh('basket_clasp_base', claspBaseGeo, matLeather));
  claspBase.position.set(0, L.rimY - 0.064 * S, L.bodyD * 0.5 + 0.012 * S);
  animGroup.add(claspBase);
  claspBaseGeo.dispose();

  const claspStudGeo = new THREE.CylinderGeometry(0.012 * S, 0.013 * S, 0.016 * S, 8);
  const claspStud = makeMesh('basket_clasp_stud', claspStudGeo, matBrass);
  claspStud.rotation.x = Math.PI * 0.5;
  claspStud.position.set(0, L.rimY - 0.064 * S, L.bodyD * 0.5 + 0.024 * S);
  animGroup.add(claspStud);
  claspStudGeo.dispose();

  const claspBeadGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  const claspBead = makeMesh('basket_clasp_bead', claspBeadGeo, matGlow, false);
  claspBead.position.set(0, L.rimY - 0.088 * S, L.bodyD * 0.5 + 0.022 * S);
  animGroup.add(claspBead);
  claspBeadGeo.dispose();

  // 6. Back 3/4 Craftsmanship: Rear Cleat, Twin Leather Hinge Straps & Woven Vent Louvers
  const rearCleatGeo = makeRoundedBox(L.bodyW * 0.78, 0.034 * S, 0.018 * S, 0.006 * S, 2, 2.4);
  const rearCleat = markNamedPart(makeMesh('basket_rear_cleat', rearCleatGeo, matWood));
  rearCleat.position.set(0, L.rimY - 0.072 * S, -L.bodyD * 0.5 - 0.008 * S);
  animGroup.add(rearCleat);
  rearCleatGeo.dispose();

  const rearStrapGeo = makeRoundedBox(0.036 * S, 0.115 * S, 0.016 * S, 0.005 * S, 2, 2.4);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hx = sx * (L.bodyW * 0.28);
    const strap = makeMesh(`basket_rear_strap_${tag}`, rearStrapGeo, matLeather);
    strap.position.set(hx, L.rimY - 0.058 * S, -L.bodyD * 0.5 - 0.012 * S);
    animGroup.add(strap);

    for (const [ri, ry] of [[1, L.rimY - 0.036 * S], [2, L.rimY - 0.086 * S]]) {
      const rv = makeMesh(`basket_rear_rivet_${tag}_${ri}`, rivetGeo, matBrass);
      rv.position.set(hx, ry, -L.bodyD * 0.5 - 0.021 * S);
      animGroup.add(rv);
    }
  }
  rearStrapGeo.dispose();

  const ventBarGeo = makeRoundedBox(L.bodyW * 0.56, 0.016 * S, 0.014 * S, 0.005 * S, 1, 2.4);
  for (const [vi, frac] of [[1, 0.24], [2, 0.34], [3, 0.44]]) {
    const vBar = makeMesh(`basket_rear_vent_${vi}`, ventBarGeo, matWood);
    vBar.position.set(0, L.footH + L.bodyH * frac, -L.bodyD * 0.5 - 0.007 * S);
    animGroup.add(vBar);
  }
  ventBarGeo.dispose();

  // 7. Optional Interior Laundry Pile (seated strictly below closed lid plane)
  if (hasLaundryPile) {
    const pileBaseY = L.rimY - L.cavityDepth * 0.38;
    const moundGeo = makeSmoothBlob(L.innerW * 0.32, {
      wSeg: 12, hSeg: 8, amp: 0.08, freq: 2.8, scaleX: 1.24, scaleY: 0.62, scaleZ: 0.92, seed: 11
    });
    const moundMesh = markNamedPart(makeMesh('laundry_base_pile', moundGeo, matLiner));
    moundMesh.position.set(0, pileBaseY, 0);
    animGroup.add(moundMesh);
    moundGeo.dispose();

    const sweaterGeo = makeRoundedBox(L.innerW * 0.52, 0.068 * S, L.innerD * 0.66, 0.024 * S, 2, 2.15);
    const sweater = markNamedPart(makeMesh('laundry_folded_sweater', sweaterGeo, matClothA));
    sweater.position.set(-L.innerW * 0.14, L.rimY - 0.068 * S, 0.01 * S);
    sweater.rotation.set(0.04, 0.09 + (rand() - 0.5) * 0.06, -0.05);
    animGroup.add(sweater);
    sweaterGeo.dispose();

    const rTowel = 0.040 * S;
    const towelLen = L.innerD * 0.68;
    const towelGeo = makeLatheProfile([
      [0, -towelLen * 0.5], [rTowel * 0.78, -towelLen * 0.5],
      [rTowel, -towelLen * 0.42], [rTowel * 0.96, 0],
      [rTowel, towelLen * 0.42], [rTowel * 0.78, towelLen * 0.5], [0, towelLen * 0.5]
    ], 12);
    for (const [ti, tx, ty, tMat] of [
      [1, L.innerW * 0.24, L.rimY - 0.062 * S, matClothB],
      [2, L.innerW * 0.16, L.rimY - 0.118 * S, matLiner]
    ]) {
      const towel = makeMesh(`laundry_rolled_towel_${ti}`, towelGeo, tMat);
      towel.rotation.set(Math.PI * 0.5, 0.08 * ti, 0.04);
      towel.position.set(tx, ty, 0);
      animGroup.add(towel);
    }
    towelGeo.dispose();

    const teeGeo = makeRoundedBox(L.innerW * 0.40, 0.036 * S, L.innerD * 0.46, 0.014 * S, 2, 2.2);
    const tee = makeMesh('laundry_folded_tee', teeGeo, matClothB);
    tee.position.set(-L.innerW * 0.10, L.rimY - 0.026 * S, -0.012 * S);
    tee.rotation.set(-0.03, -0.14, 0.04);
    animGroup.add(tee);
    teeGeo.dispose();
  }

  // 8. Hinged Wicker Lid (Zeroed Rest Pose + Offset Sink for openAmount)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  const lidW = L.bodyW + 0.028 * S;
  const lidD = L.bodyD + 0.028 * S;
  const lidGeo = makeRoundedBox(lidW, L.lidH, lidD, 0.016 * S, 2, smoothVal);
  const lidMesh = markNamedPart(makeMesh('basket_lid_frame', lidGeo, matWicker));
  lidMesh.position.set(0, L.lidH * 0.5, L.bodyD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidInsetGeo = makeRoundedBox(lidW - 0.085 * S, 0.016 * S, lidD - 0.085 * S, 0.008 * S, 2, smoothVal);
  const lidInset = makeMesh('basket_lid_inset', lidInsetGeo, matWood);
  lidInset.position.set(0, L.lidH + 0.004 * S, L.bodyD * 0.5);
  lidOffset.add(lidInset);
  lidInsetGeo.dispose();

  const lidRimPts = makeLoopPts(lidW * 0.5 + 0.004 * S, lidD * 0.5 + 0.004 * S, L.lidH * 0.52, 0.028 * S).map(
    ([x, y, z]) => [x, y, z + L.bodyD * 0.5]
  );
  const lidRimGeo = makeTaperedTube(lidRimPts, L.rRope * 0.85, 28, 8, { closed: true, profile: 'round' });
  const lidRim = makeMesh('basket_lid_rim', lidRimGeo, matWood);
  lidOffset.add(lidRim);
  lidRimGeo.dispose();

  const lidHandlePts = [
    [-0.068 * S, L.lidH + 0.004 * S, L.bodyD * 0.5],
    [-0.048 * S, L.lidH + 0.042 * S, L.bodyD * 0.5],
    [0, L.lidH + 0.050 * S, L.bodyD * 0.5],
    [0.048 * S, L.lidH + 0.042 * S, L.bodyD * 0.5],
    [0.068 * S, L.lidH + 0.004 * S, L.bodyD * 0.5]
  ];
  const lidHandleGeo = makeTaperedTube(lidHandlePts, 0.010 * S, 14, 8, { profile: 'strap', aspect: 1.5, normalHint: [0, 0, 1] });
  const lidHandle = markNamedPart(makeMesh('basket_lid_handle', lidHandleGeo, matLeather));
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, 0.048 * S, 8);
  const lidStrapGeo = makeRoundedBox(0.036 * S, 0.016 * S, 0.11 * S, 0.005 * S, 2, 2.4);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hx = sx * (L.bodyW * 0.28);

    const hRivet = makeMesh(`basket_lid_handle_rivet_${tag}`, rivetGeo, matBrass);
    hRivet.position.set(sx * 0.068 * S, L.lidH + 0.014 * S, L.bodyD * 0.5);
    lidOffset.add(hRivet);

    const pin = makeMesh(`basket_hinge_pin_${tag}`, hingePinGeo, matBrass);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(hx, 0, -0.008 * S);
    lidOffset.add(pin);

    const topStrap = makeMesh(`basket_lid_strap_${tag}`, lidStrapGeo, matLeather);
    topStrap.position.set(hx, L.lidH + 0.006 * S, 0.048 * S);
    lidOffset.add(topStrap);
  }
  hingePinGeo.dispose();
  lidStrapGeo.dispose();
  rivetGeo.dispose();

  const lidTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.072 * S, 0.014 * S, 0.005 * S, 2, 2.4));
  const lidTab = makeMesh('basket_lid_tab', lidTabGeo, matLeather);
  lidTab.position.set(0, -0.014 * S, L.bodyD + 0.018 * S);
  lidOffset.add(lidTab);
  lidTabGeo.dispose();

  // 9. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.footH + L.bodyH * 0.62, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.012 * S, L.bodyD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_laundry_basket',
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