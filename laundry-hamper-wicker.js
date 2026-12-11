// Asset: laundry_hamper_wicker | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'laundry_hamper_wicker',
  name: 'Wicker Laundry Hamper',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'storage_basket', 'customizable_colorway'],
  sceneTags: ['interior', 'laundry', 'hamper', 'wicker', 'rattan', 'basket', 'bathroom', 'bedroom', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the canvas-lined wicker hamper cavity for laundry or small props',
    top_stack: 'Top center of the hinged wicker lid for folded towels or bath accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'natural_rattan',
      options: ['natural_rattan', 'honey_willow', 'coastal_whitewash']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hamperWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.42,
      max: 0.68,
      step: 0.04
    },
    hasLaundryPile: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasLeatherStraps: {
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
      label: 'Natural Rattan Hamper',
      values: { colorway: 'natural_rattan', accentColor: '', hamperWidth: 0.54, hasLaundryPile: true, hasLeatherStraps: true, openAmount: 0.0, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Whitewash Basket',
      values: { colorway: 'coastal_whitewash', accentColor: '', hamperWidth: 0.42, hasLaundryPile: false, hasLeatherStraps: false, openAmount: 0.0, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Honey Willow Hamper',
      values: { colorway: 'honey_willow', accentColor: '', hamperWidth: 0.68, hasLaundryPile: true, hasLeatherStraps: true, openAmount: 0.3, scale: 1.15 }
    },
    night_or_state: {
      label: 'Open Laundry Day',
      values: { colorway: 'natural_rattan', accentColor: '#2F6FD6', hamperWidth: 0.56, hasLaundryPile: true, hasLeatherStraps: true, openAmount: 0.85, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Minimalist Hamper',
      values: { colorway: 'coastal_whitewash', accentColor: '#C93B4B', hamperWidth: 0.62, hasLaundryPile: false, hasLeatherStraps: true, openAmount: 0.2, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_bathroom_vanity',
    'folded_towel_stack',
    'ceramic_soap_dispenser',
    'linen_storage_cabinet'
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
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['natural_rattan', 'honey_willow', 'coastal_whitewash'], 'natural_rattan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hamperWidth = clamp(options.hamperWidth, 0.42, 0.68, 0.54);
  const hasLaundryPile = options.hasLaundryPile !== undefined ? Boolean(options.hasLaundryPile) : true;
  const hasLeatherStraps = options.hasLeatherStraps !== undefined ? Boolean(options.hasLeatherStraps) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, hamperWidth, hasLaundryPile, hasLeatherStraps, openAmount, scale: S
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
    natural_rattan:    { wicker: '#C2955B', rim: '#9C6B3F', liner: '#F5EFE4', leather: '#6B4226', brass: '#D4A24C', clothA: '#5B84B1', clothB: '#D97B66', clothC: '#88A98E' },
    honey_willow:      { wicker: '#B67B3E', rim: '#845023', liner: '#FFF6E5', leather: '#5A3A22', brass: '#E0AE4F', clothA: '#3B8C5A', clothB: '#E29E5B', clothC: '#D6CFC2' },
    coastal_whitewash: { wicker: '#D6CEC0', rim: '#B4A999', liner: '#FAF8F4', leather: '#8D6E53', brass: '#B8C4D0', clothA: '#4E7CA6', clothB: '#C96F6F', clothC: '#9EB3A8' }
  };
  const pal = PALETTES[colorway] || PALETTES.natural_rattan;
  const clothAHex = resolveHex(accentColor, pal.clothA);

  const bodyW = hamperWidth * S;
  const bodyH = 0.56 * S;
  const bodyD = 0.38 * S;
  const footH = 0.034 * S;
  const wallT = 0.030 * S;
  const cavityDepth = bodyH * 0.84;
  const cavityFloorY = footH + bodyH - cavityDepth;
  const lidW = bodyW + 0.026 * S;
  const lidD = bodyD + 0.026 * S;
  const lidH = 0.040 * S;
  const lidHingeY = footH + bodyH + 0.008 * S;
  const lidHingeZ = -bodyD * 0.5 - 0.008 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, wallT, cavityDepth, cavityFloorY,
    lidW, lidD, lidH, lidHingeY, lidHingeZ,
    innerW: bodyW - wallT * 2.1,
    innerD: bodyD - wallT * 2.1,
    smooth: roleProfile.smoothness || 2.35
  });

  const matWicker = makeMat('mat_hamper_wicker', 'primary_surface', {
    color: pal.wicker, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket', weathering: 'subtle'
  });
  const matRim = makeMat('mat_hamper_rim', 'wood_natural', {
    color: pal.rim, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket', weathering: 'subtle'
  });
  const matLiner = makeMat('mat_hamper_liner', 'cloth_accent', {
    color: pal.liner, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_hamper_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.62, metalness: 0.04,
    microTexture: true, microKind: 'leather'
  });
  const matBrass = makeMat('mat_hamper_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matClothA = makeMat('mat_laundry_cloth_a', 'cloth_accent', {
    color: clothAHex, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matClothB = makeMat('mat_laundry_cloth_b', 'cloth_accent', {
    color: pal.clothB, roughness: 0.90, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matClothC = makeMat('mat_laundry_cloth_c', 'cloth_accent', {
    color: pal.clothC, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex }) => {
    const p = PALETTES[applied.colorway] || PALETTES.natural_rattan;
    const cA = rHex(applied.accentColor, p.clothA);
    if (matByName.mat_hamper_wicker) matByName.mat_hamper_wicker.color.set(p.wicker);
    if (matByName.mat_hamper_rim) matByName.mat_hamper_rim.color.set(p.rim);
    if (matByName.mat_hamper_liner) matByName.mat_hamper_liner.color.set(p.liner);
    if (matByName.mat_hamper_leather) matByName.mat_hamper_leather.color.set(p.leather);
    if (matByName.mat_hamper_brass) matByName.mat_hamper_brass.color.set(p.brass);
    if (matByName.mat_laundry_cloth_a) matByName.mat_laundry_cloth_a.color.set(cA);
    if (matByName.mat_laundry_cloth_b) matByName.mat_laundry_cloth_b.color.set(p.clothB);
    if (matByName.mat_laundry_cloth_c) matByName.mat_laundry_cloth_c.color.set(p.clothC);
  });

  // 1. Turned wooden bun feet & bottom plinth
  const rFootBot = 0.024 * S;
  const rFootMid = 0.032 * S;
  const rFootTop = 0.028 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFootBot, 0], [rFootMid, L.footH * 0.45], [rFootTop, L.footH + 0.010 * S], [0, L.footH + 0.010 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = markNamedPart(makeMesh(`hamper_foot_${tag}`, footGeo, matRim));
      foot.position.set(sx * (L.bodyW * 0.5 - 0.062 * S), 0, sz * (L.bodyD * 0.5 - 0.062 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = makeRoundedBox(L.bodyW - 0.03 * S, 0.020 * S, L.bodyD - 0.03 * S, 0.008 * S, 2, L.smooth);
  const plinthMesh = makeMesh('hamper_bottom_plinth', plinthGeo, matRim);
  plinthMesh.position.set(0, L.footH + 0.006 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Primary hollow woven wicker basket body (upward cavity)
  const bodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallT, L.cavityDepth, 0.018 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('hamper_wicker_body', bodyGeo, matWicker));
  bodyMesh.position.set(0, L.footH + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 3. Secondary braided horizontal bands & corner vertical wicker posts
  const botBandGeo = makeRoundedBox(L.bodyW + 0.016 * S, 0.038 * S, L.bodyD + 0.016 * S, 0.014 * S, 2, L.smooth);
  const botBand = makeMesh('hamper_braid_bottom', botBandGeo, matRim);
  botBand.position.set(0, L.footH + 0.024 * S, 0);
  animGroup.add(botBand);
  botBandGeo.dispose();

  const midBandGeo = makeRoundedBox(L.bodyW + 0.012 * S, 0.026 * S, L.bodyD + 0.012 * S, 0.010 * S, 2, L.smooth);
  const midBand = makeMesh('hamper_braid_mid', midBandGeo, matRim);
  midBand.position.set(0, L.footH + L.bodyH * 0.48, 0);
  animGroup.add(midBand);
  midBandGeo.dispose();

  const rPost = 0.018 * S;
  const postGeo = makeLatheProfile([
    [0, 0], [rPost, 0], [rPost * 1.05, L.bodyH * 0.5], [rPost, L.bodyH - 0.006 * S], [0, L.bodyH - 0.006 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const post = makeMesh(`hamper_corner_post_${tag}`, postGeo, matRim);
      post.position.set(sx * (L.bodyW * 0.5 - 0.006 * S), L.footH + 0.004 * S, sz * (L.bodyD * 0.5 - 0.006 * S));
      animGroup.add(post);
    }
  }
  postGeo.dispose();

  // Top rim rails framing the open hollow cavity
  const rimY = L.footH + L.bodyH - 0.010 * S;
  const rimFBGeo = makeRoundedBox(L.bodyW + 0.022 * S, 0.028 * S, 0.034 * S, 0.010 * S, 2, L.smooth);
  const rimLRGeo = makeRoundedBox(0.034 * S, 0.028 * S, L.bodyD - 0.018 * S, 0.010 * S, 2, L.smooth);
  for (const sz of [-1, 1]) {
    const rail = makeMesh(`hamper_top_rim_${sz > 0 ? 'f' : 'b'}`, rimFBGeo, matRim);
    rail.position.set(0, rimY, sz * (L.bodyD * 0.5 - 0.002 * S));
    animGroup.add(rail);
  }
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`hamper_top_rim_${sx > 0 ? 'l' : 'r'}`, rimLRGeo, matRim);
    rail.position.set(sx * (L.bodyW * 0.5 - 0.002 * S), rimY, 0);
    animGroup.add(rail);
  }
  rimFBGeo.dispose();
  rimLRGeo.dispose();

  // 4. Removable canvas inner liner & folded exterior rim cuffs
  const linerFloorGeo = makeRoundedBox(L.innerW - 0.008 * S, 0.018 * S, L.innerD - 0.008 * S, 0.006 * S, 1, 2.4);
  const linerFloor = makeMesh('hamper_liner_floor', linerFloorGeo, matLiner);
  linerFloor.position.set(0, L.cavityFloorY + 0.009 * S, 0);
  animGroup.add(linerFloor);
  linerFloorGeo.dispose();

  const cuffDrop = 0.072 * S;
  const cuffY = L.footH + L.bodyH - cuffDrop * 0.5 + 0.004 * S;
  const cuffFrontGeo = makeRoundedBox(L.bodyW - 0.040 * S, cuffDrop, 0.014 * S, 0.006 * S, 2, 2.2);
  const cuffFront = markNamedPart(makeMesh('hamper_liner_cuff_f', cuffFrontGeo, matLiner));
  cuffFront.position.set(0, cuffY, L.bodyD * 0.5 + 0.014 * S);
  const cuffBack = makeMesh('hamper_liner_cuff_b', cuffFrontGeo, matLiner);
  cuffBack.position.set(0, cuffY, -L.bodyD * 0.5 - 0.014 * S);
  animGroup.add(cuffFront, cuffBack);
  cuffFrontGeo.dispose();

  const cuffSideGeo = makeRoundedBox(0.014 * S, cuffDrop, L.bodyD - 0.040 * S, 0.006 * S, 2, 2.2);
  for (const sx of [-1, 1]) {
    const cuffSide = makeMesh(`hamper_liner_cuff_${sx > 0 ? 'l' : 'r'}`, cuffSideGeo, matLiner);
    cuffSide.position.set(sx * (L.bodyW * 0.5 + 0.014 * S), cuffY, 0);
    animGroup.add(cuffSide);
  }
  cuffSideGeo.dispose();

  // Stitched linen front care label via mountSurfaceDecal
  const matLabelDecal = makeCanvasDecal('mat_hamper_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EFE6D5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9C6B3F';
    ctx2d.lineWidth = 6;
    ctx2d.setLineDash([10, 6]);
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.setLineDash([]);
    ctx2d.fillStyle = '#5A3A22';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LAUNDRY', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 96, roughness: 0.84, metalness: 0.0 });
  mountSurfaceDecal('hamper_front_label', cuffFront, matLabelDecal, [0.14 * S, 0.046 * S], {
    face: '+z',
    offsetUV: [0, -0.004 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Rear hardware (back 3/4 view polish: twin brass hinges + rivets + rear maker tab)
  const hingePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, 0.010 * S, 0.003 * S, 1, 2.8));
  const rKnuckle = 0.009 * S;
  const knuckleGeo = new THREE.CylinderGeometry(rKnuckle, rKnuckle, 0.048 * S, 8);
  const rRivet = 0.006 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const [idx, hx] of [[-1, -L.bodyW * 0.28], [1, L.bodyW * 0.28]]) {
    const tag = idx < 0 ? 'r' : 'l';
    const plate = makeMesh(`hamper_rear_hinge_plate_${tag}`, hingePlateGeo, matBrass);
    plate.position.set(hx, L.lidHingeY - 0.032 * S, -L.bodyD * 0.5 - 0.022 * S);
    animGroup.add(plate);

    const knuckle = makeMesh(`hamper_rear_hinge_pin_${tag}`, knuckleGeo, matBrass);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.010 * S);
    animGroup.add(knuckle);

    for (const ry of [-0.014 * S, 0.012 * S]) {
      const riv = makeMesh(`hamper_rear_rivet_${tag}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      riv.position.set(hx, L.lidHingeY - 0.032 * S + ry, -L.bodyD * 0.5 - 0.027 * S);
      animGroup.add(riv);
    }
  }
  hingePlateGeo.dispose();
  knuckleGeo.dispose();

  const rearTabGeo = makeRoundedBox(0.072 * S, 0.032 * S, 0.010 * S, 0.004 * S, 1, 2.6);
  const rearTab = makeMesh('hamper_rear_maker_tab', rearTabGeo, matLeather);
  rearTab.position.set(0, L.footH + L.bodyH * 0.48, -L.bodyD * 0.5 - 0.009 * S);
  animGroup.add(rearTab);
  rearTabGeo.dispose();

  // 6. Optional leather straps, buckles & side braided carry handles
  if (hasLeatherStraps) {
    const grommetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.036 * S, 0.036 * S, 0.004 * S, 1, 2.6));
    const handleY = L.footH + L.bodyH * 0.72;
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const baseX = sx * (L.bodyW * 0.5 + 0.004 * S);
      for (const sz of [-1, 1]) {
        const grom = makeMesh(`hamper_handle_mount_${tag}_${sz > 0 ? 'f' : 'b'}`, grommetGeo, matBrass);
        grom.position.set(baseX, handleY, sz * 0.068 * S);
        animGroup.add(grom);
      }
      const handlePts = [
        [baseX - sx * 0.008 * S, handleY, -0.068 * S],
        [baseX + sx * 0.040 * S, handleY - 0.012 * S, -0.044 * S],
        [baseX + sx * 0.050 * S, handleY - 0.018 * S, 0],
        [baseX + sx * 0.040 * S, handleY - 0.012 * S, 0.044 * S],
        [baseX - sx * 0.008 * S, handleY, 0.068 * S]
      ];
      const handleGeo = makeTaperedTube(handlePts, 0.011 * S, 12, 8, { profile: 'strap', aspect: 1.35, normalHint: [0, 1, 0] });
      const handle = markNamedPart(makeMesh(`hamper_side_handle_${tag}`, handleGeo, matLeather));
      animGroup.add(handle);
      handleGeo.dispose();
    }
    grommetGeo.dispose();

    const strapGeo = makeRoundedBox(0.032 * S, 0.145 * S, 0.012 * S, 0.004 * S, 1, 2.6);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.038 * S, 0.016 * S, 0.005 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const sxPos = sx * (L.bodyW * 0.28);
      const strap = markNamedPart(makeMesh(`hamper_front_strap_${tag}`, strapGeo, matLeather));
      strap.position.set(sxPos, L.footH + L.bodyH - 0.088 * S, L.bodyD * 0.5 + 0.022 * S);
      animGroup.add(strap);

      const buckle = makeMesh(`hamper_front_buckle_${tag}`, buckleGeo, matBrass);
      buckle.position.set(sxPos, L.footH + L.bodyH - 0.118 * S, L.bodyD * 0.5 + 0.024 * S);
      animGroup.add(buckle);

      const sRiv = makeMesh(`hamper_strap_rivet_${tag}`, rivetGeo, matBrass);
      sRiv.position.set(sxPos, L.footH + L.bodyH - 0.044 * S, L.bodyD * 0.5 + 0.029 * S);
      animGroup.add(sRiv);
    }
    strapGeo.dispose();
    buckleGeo.dispose();
  }

  // 7. Optional interior folded laundry pile (strictly below closed lid plane)
  if (hasLaundryPile) {
    const foldW = L.innerW * 0.84;
    const foldD = L.innerD * 0.82;
    const foldH = 0.18 * S;
    const foldBaseGeo = makeRoundedBox(foldW, foldH, foldD, 0.036 * S, 2, 2.2);
    const foldBase = markNamedPart(makeMesh('hamper_laundry_blanket', foldBaseGeo, matClothA));
    foldBase.position.set(0, L.cavityFloorY + 0.018 * S + foldH * 0.5, 0);
    foldBase.rotation.y = (rand() - 0.5) * 0.08;
    animGroup.add(foldBase);
    foldBaseGeo.dispose();

    const rTowel = Math.min(L.innerD * 0.24, 0.068 * S);
    const towelLen = L.innerW * 0.68;
    const towelGeo = makeLatheProfile([
      [0, -towelLen * 0.5], [rTowel * 0.88, -towelLen * 0.5], [rTowel, -towelLen * 0.36],
      [rTowel * 0.96, 0], [rTowel, towelLen * 0.36], [rTowel * 0.88, towelLen * 0.5], [0, towelLen * 0.5]
    ], 12);

    const stackY = L.cavityFloorY + 0.018 * S + foldH + rTowel * 0.88;
    const towel1 = markNamedPart(makeMesh('hamper_laundry_towel_1', towelGeo, matClothB));
    towel1.rotation.set(0, 0.06, Math.PI * 0.5);
    towel1.position.set(-0.02 * S, stackY, -L.innerD * 0.18);
    animGroup.add(towel1);

    const towel2 = makeMesh('hamper_laundry_towel_2', towelGeo, matClothC);
    towel2.rotation.set(0, -0.05, Math.PI * 0.5);
    towel2.position.set(0.02 * S, stackY - 0.008 * S, L.innerD * 0.17);
    animGroup.add(towel2);
    towelGeo.dispose();

    const sweaterR = Math.min(L.innerW * 0.26, L.innerD * 0.32, 0.105 * S);
    const sweaterGeo = makeSmoothBlob(sweaterR, {
      wSeg: 12, hSeg: 8, amp: 0.08, freq: 2.6, scaleX: 1.25, scaleY: 0.56, scaleZ: 0.95, seed: 11
    });
    const sweater = markNamedPart(makeMesh('hamper_laundry_sweater', sweaterGeo, matClothA));
    const sweaterY = Math.min(stackY + rTowel * 0.92, L.lidHingeY - sweaterR * 0.62 - 0.018 * S);
    sweater.position.set(0.01 * S, sweaterY, -0.01 * S);
    sweater.rotation.set(0.06, 0.25, -0.04);
    animGroup.add(sweater);
    sweaterGeo.dispose();
  }

  // 8. Articulated hinged wicker lid (Zeroed Rest Pose + makeOffsetGroup preview)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * (Math.PI * 0.50), 0, 0] });

  const lidCenterZ = L.bodyD * 0.5 + 0.008 * S;
  const lidFrameGeo = makeRoundedBox(L.lidW, L.lidH, L.lidD, 0.014 * S, 2, L.smooth);
  const lidFrame = markNamedPart(makeMesh('hamper_lid_frame', lidFrameGeo, matRim));
  lidFrame.position.set(0, L.lidH * 0.5, lidCenterZ);
  lidOffset.add(lidFrame);
  lidFrameGeo.dispose();

  const lidCrownGeo = makeRoundedBox(L.lidW - 0.068 * S, 0.018 * S, L.lidD - 0.068 * S, 0.008 * S, 2, L.smooth);
  const lidCrown = makeMesh('hamper_lid_crown', lidCrownGeo, matWicker);
  lidCrown.position.set(0, L.lidH + 0.004 * S, lidCenterZ);
  lidOffset.add(lidCrown);
  lidCrownGeo.dispose();

  // Front leather lift-loop affordance on lid
  const pullZ = lidCenterZ + L.lidD * 0.5 - 0.004 * S;
  const liftPts = [
    [-0.036 * S, L.lidH * 0.52, pullZ - 0.006 * S],
    [-0.026 * S, L.lidH * 0.48, pullZ + 0.032 * S],
    [0, L.lidH * 0.46, pullZ + 0.042 * S],
    [0.026 * S, L.lidH * 0.48, pullZ + 0.032 * S],
    [0.036 * S, L.lidH * 0.52, pullZ - 0.006 * S]
  ];
  const liftGeo = makeTaperedTube(liftPts, 0.008 * S, 10, 8, { profile: 'strap', aspect: 1.4, normalHint: [0, 1, 0] });
  const liftHandle = markNamedPart(makeMesh('hamper_lid_lift_loop', liftGeo, matLeather));
  lidOffset.add(liftHandle);
  liftGeo.dispose();

  const liftRiv = makeMesh('hamper_lid_lift_rivet', rivetGeo, matBrass);
  liftRiv.position.set(0, L.lidH * 0.55, pullZ + 0.004 * S);
  lidOffset.add(liftRiv);

  // Rear lid hinge leaves
  const lidLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.010 * S, 0.056 * S, 0.003 * S, 1, 2.8));
  for (const [idx, hx] of [[-1, -L.bodyW * 0.28], [1, L.bodyW * 0.28]]) {
    const tag = idx < 0 ? 'r' : 'l';
    const leaf = makeMesh(`hamper_lid_hinge_leaf_${tag}`, lidLeafGeo, matBrass);
    leaf.position.set(hx, L.lidH + 0.002 * S, 0.032 * S);
    lidOffset.add(leaf);
  }
  lidLeafGeo.dispose();

  if (hasLeatherStraps) {
    const lidTabGeo = makeRoundedBox(0.032 * S, 0.012 * S, 0.064 * S, 0.004 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const tab = makeMesh(`hamper_lid_strap_tab_${tag}`, lidTabGeo, matLeather);
      tab.position.set(sx * (L.bodyW * 0.28), L.lidH + 0.003 * S, pullZ - 0.024 * S);
      lidOffset.add(tab);
    }
    lidTabGeo.dispose();
  }
  rivetGeo.dispose();

  // 9. Sockets & analytical physics collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.014 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_hamper_body',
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