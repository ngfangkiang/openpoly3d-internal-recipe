// Asset: giant_paper_bag | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'giant_paper_bag',
  name: 'Giant Paper Bag',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['paper_bag', 'giant', 'grocery', 'gift', 'container', 'casual', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of hollow paper bag cavity for oversized pickups or glowing props',
    slot_1: 'Secondary interior pocket slot for extra groceries or collectibles',
    top_stack: 'Top center of closed fold-over paper flap for stacking small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'kraft_classic',
      options: ['kraft_classic', 'bakery_cream', 'festival_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bagHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.10,
      max: 1.85,
      step: 0.05
    },
    hasContents: {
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
      min: 0.75,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Kraft Market Bag',
      values: { colorway: 'kraft_classic', accentColor: '', bagHeight: 1.45, hasContents: true, openAmount: 0.55, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Closed Bakery Bag',
      values: { colorway: 'bakery_cream', accentColor: '', bagHeight: 1.10, hasContents: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Festival Gift Bag',
      values: { colorway: 'festival_crimson', accentColor: '', bagHeight: 1.85, hasContents: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Glowing Night Lantern Bag',
      values: { colorway: 'festival_crimson', accentColor: '#00E5FF', bagHeight: 1.50, hasContents: true, openAmount: 0.70, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Empty Artisan Sack',
      values: { colorway: 'bakery_cream', accentColor: '#FF9E2C', bagHeight: 1.70, hasContents: false, openAmount: 0.15, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'giant_cardboard_box',
    'oversized_bakery_baguette',
    'giant_coffee_cup_prop',
    'stylized_market_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['kraft_classic', 'bakery_cream', 'festival_crimson'], 'kraft_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bagHeight = clamp(options.bagHeight, 1.10, 1.85, 1.45);
  const hasContents = options.hasContents !== undefined ? Boolean(options.hasContents) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.55);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, bagHeight, hasContents, openAmount, nightMode, scale: scaleVal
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
    kraft_classic:    { paper: '#C89B67', inner: '#9C7244', rope: '#E2C69A', tape: '#D95B43', metal: '#D4A24C', parcel: '#2F6FD6', seal: '#FF9E2C', ink: '#4A311B' },
    bakery_cream:     { paper: '#ECE0CA', inner: '#C7B69B', rope: '#B88958', tape: '#3B8C5A', metal: '#C6A15B', parcel: '#C93B4B', seal: '#FF6B4A', ink: '#3F2D1E' },
    festival_crimson: { paper: '#B83B48', inner: '#842632', rope: '#F0D49E', tape: '#E6B84C', metal: '#E2B44F', parcel: '#FFF6E5', seal: '#00E5FF', ink: '#FFF4DE' }
  };
  const pal = PALETTES[colorway] || PALETTES.kraft_classic;
  const sealHex = resolveHex(accentColor, pal.seal);

  const S = scaleVal;
  const bagW = 1.02 * S;
  const bagH = bagHeight * S;
  const bagD = 0.64 * S;
  const basePadH = 0.032 * S;
  const wallT = 0.052 * S;
  const cavityD = bagH * 0.78;
  const cavityFloorY = basePadH + bagH - cavityD;
  const hingeY = basePadH + bagH;
  const hingeZ = -bagD * 0.5;
  const flapThick = 0.034 * S;
  const flapLipH = 0.088 * S;
  const rRope = 0.018 * S;
  const rGrommet = 0.028 * S;
  const handleX = bagW * 0.24;
  const handleAnchorY = hingeY - 0.16 * S;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, bagW, bagH, bagD, basePadH, wallT, cavityD, cavityFloorY,
    hingeY, hingeZ, flapThick, flapLipH, rRope, rGrommet, handleX, handleAnchorY, smooth
  });

  const matPaper = makeMat('mat_bag_paper', 'primary_surface', {
    color: pal.paper, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.35
  });
  const matInner = makeMat('mat_bag_inner', 'secondary_trim', {
    color: pal.inner, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.30
  });
  const matRope = makeMat('mat_bag_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.80, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket', normalScale: 0.45
  });
  const matTape = makeMat('mat_bag_tape', 'secondary_trim', {
    color: pal.tape, roughness: 0.44, metalness: 0.04
  });
  const matMetal = makeMat('mat_bag_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matParcel = makeMat('mat_bag_parcel', 'cloth_accent', {
    color: pal.parcel, roughness: 0.52, metalness: 0.03
  });
  const matBread = makeMat('mat_bag_bread', 'wood_natural', {
    color: '#C9823A', roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'cork', normalScale: 0.35
  });
  const matProduce = makeMat('mat_bag_produce', 'cloth_accent', {
    color: '#4D9E4A', roughness: 0.54, metalness: 0.02
  });
  const matFruit = makeMat('mat_bag_fruit', 'organic_skin', {
    color: '#E65C3A', roughness: 0.32, metalness: 0.04
  });
  const matSeal = makeMat('mat_bag_seal', 'emissive_core', {
    color: sealHex, roughness: 0.14, metalness: 0.15,
    emissive: sealHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: sealHex, dayEmissiveIntensity: 0.16,
    nightEmissive: sealHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.kraft_classic;
    const sHex = rHex(applied.accentColor, p.seal);
    if (matByName.mat_bag_paper) matByName.mat_bag_paper.color.set(p.paper);
    if (matByName.mat_bag_inner) matByName.mat_bag_inner.color.set(p.inner);
    if (matByName.mat_bag_rope) matByName.mat_bag_rope.color.set(p.rope);
    if (matByName.mat_bag_tape) matByName.mat_bag_tape.color.set(p.tape);
    if (matByName.mat_bag_metal) matByName.mat_bag_metal.color.set(p.metal);
    if (matByName.mat_bag_parcel) matByName.mat_bag_parcel.color.set(p.parcel);
    if (matByName.mat_bag_seal) {
      matByName.mat_bag_seal.color.set(sHex);
      setDayEmissive(matByName.mat_bag_seal, sHex, 0.16);
      setNightEmissive(matByName.mat_bag_seal, sHex, 1.35);
    }
  });

  const bodyGeo = makeRecessedPanel(L.bagW, L.bagH, L.bagD, L.wallT, L.cavityD, 0.020 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('bag_body', bodyGeo, matPaper));
  bodyMesh.position.set(0, L.basePadH + L.bagH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const basePadGeo = makeRoundedBox(L.bagW - 0.018 * S, L.basePadH, L.bagD - 0.018 * S, 0.010 * S, 2, L.smooth);
  const basePad = markNamedPart(makeMesh('bag_base_pad', basePadGeo, matInner));
  basePad.position.set(0, L.basePadH * 0.5, 0);
  animGroup.add(basePad);
  basePadGeo.dispose();

  const cuffH = 0.052 * S;
  const cuffT = 0.022 * S;
  const cuffFBGeo = makeRoundedBox(L.bagW + 0.024 * S, cuffH, cuffT, 0.008 * S, 2, L.smooth);
  const cuffLRGeo = makeRoundedBox(cuffT, cuffH, L.bagD - 0.018 * S, 0.008 * S, 2, L.smooth);
  for (const sz of [-1, 1]) {
    const cuffFB = makeMesh(`bag_cuff_${sz > 0 ? 'front' : 'back'}`, cuffFBGeo, matInner);
    cuffFB.position.set(0, L.hingeY - cuffH * 0.45, sz * (L.bagD * 0.5 + cuffT * 0.35));
    animGroup.add(cuffFB);
  }
  for (const sx of [-1, 1]) {
    const cuffLR = makeMesh(`bag_cuff_${sx > 0 ? 'l' : 'r'}`, cuffLRGeo, matInner);
    cuffLR.position.set(sx * (L.bagW * 0.5 + cuffT * 0.35), L.hingeY - cuffH * 0.45, 0);
    animGroup.add(cuffLR);
  }
  cuffFBGeo.dispose();
  cuffLRGeo.dispose();

  const gussetRibGeo = makeBeveledExtrude(
    [[-0.018 * S, 0], [0.018 * S, 0], [0.008 * S, L.bagH - 0.14 * S], [-0.008 * S, L.bagH - 0.14 * S]],
    0.024 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }
  );
  const gussetFoldTriGeo = makeBeveledExtrude(
    [[-L.bagD * 0.36, 0], [L.bagD * 0.36, 0], [0, L.bagD * 0.28]],
    0.020 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1 }
  );
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    for (const [rIdx, zOff] of [[1, -0.075 * S], [2, 0.075 * S]]) {
      const rib = makeMesh(`bag_gusset_rib_${sideTag}_${rIdx}`, gussetRibGeo, matInner);
      rib.position.set(sx * (L.bagW * 0.5 + 0.006 * S), L.basePadH + 0.06 * S, zOff);
      animGroup.add(rib);
    }
    const tri = makeMesh(`bag_gusset_fold_${sideTag}`, gussetFoldTriGeo, matInner);
    tri.position.set(sx * (L.bagW * 0.5 + 0.010 * S), L.basePadH + 0.012 * S, 0);
    animGroup.add(tri);
  }
  gussetRibGeo.dispose();
  gussetFoldTriGeo.dispose();

  const backSeamGeo = makeRoundedBox(0.056 * S, L.bagH - 0.08 * S, 0.018 * S, 0.006 * S, 1, 2.8);
  const backSeam = markNamedPart(makeMesh('bag_back_seam', backSeamGeo, matInner));
  backSeam.position.set(L.bagW * 0.18, L.basePadH + L.bagH * 0.48, -(L.bagD * 0.5 + 0.004 * S));
  animGroup.add(backSeam);
  backSeamGeo.dispose();

  const reinforceGeo = makeRoundedBox(L.handleX * 2 + 0.14 * S, 0.085 * S, 0.018 * S, 0.008 * S, 1, 2.8);
  const grommetGeo = new THREE.TorusGeometry(L.rGrommet, 0.009 * S, 8, 16);
  for (const sz of [-1, 1]) {
    const faceTag = sz > 0 ? 'front' : 'back';
    const reinf = makeMesh(`bag_handle_patch_${faceTag}`, reinforceGeo, matInner);
    reinf.position.set(0, L.handleAnchorY, sz * (L.bagD * 0.5 + 0.004 * S));
    animGroup.add(reinf);

    for (const sx of [-1, 1]) {
      const grom = makeMesh(`bag_grommet_${faceTag}_${sx > 0 ? 'l' : 'r'}`, grommetGeo, matMetal);
      grom.position.set(sx * L.handleX, L.handleAnchorY, sz * (L.bagD * 0.5 + 0.014 * S));
      animGroup.add(grom);
    }

    const ropeZOut = sz * (L.bagD * 0.5 + 0.052 * S);
    const ropeZMid = sz * (L.bagD * 0.5 + 0.064 * S);
    const ropePts = [
      [-L.handleX, L.handleAnchorY, sz * (L.bagD * 0.5 + 0.006 * S)],
      [-L.handleX * 0.88, L.handleAnchorY - 0.10 * S, ropeZOut],
      [-L.handleX * 0.42, L.handleAnchorY - 0.21 * S, ropeZMid],
      [0, L.handleAnchorY - 0.24 * S, ropeZMid],
      [L.handleX * 0.42, L.handleAnchorY - 0.21 * S, ropeZMid],
      [L.handleX * 0.88, L.handleAnchorY - 0.10 * S, ropeZOut],
      [L.handleX, L.handleAnchorY, sz * (L.bagD * 0.5 + 0.006 * S)]
    ];
    const ropeGeo = makeTaperedTube(ropePts, L.rRope, 16, 8, { profile: 'round', capEnds: true });
    const ropeMesh = markNamedPart(makeMesh(`bag_rope_handle_${faceTag}`, ropeGeo, matRope));
    animGroup.add(ropeMesh);
    ropeGeo.dispose();
  }
  reinforceGeo.dispose();
  grommetGeo.dispose();

  const tagAnchor = [-L.handleX, L.handleAnchorY - 0.015 * S, L.bagD * 0.5 + 0.028 * S];
  const tagCenter = [-L.handleX - 0.10 * S, L.handleAnchorY - 0.20 * S, L.bagD * 0.5 + 0.056 * S];
  makeStrutBetween('bag_tag_cord', tagAnchor, [tagCenter[0] + 0.02 * S, tagCenter[1] + 0.065 * S, tagCenter[2]], 0.005 * S, matRope, { embed: 0.008 * S, parent: animGroup });
  const tagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.062 * S, 0.085 * S], [0.062 * S, 0.085 * S], [0.062 * S, -0.060 * S], [0, -0.095 * S], [-0.062 * S, -0.060 * S]],
    0.016 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const tagMesh = markNamedPart(makeMesh('bag_gift_tag', tagGeo, matTape));
  tagMesh.position.set(tagCenter[0], tagCenter[1], tagCenter[2]);
  tagMesh.rotation.set(0.06, -0.14, 0.22);
  animGroup.add(tagMesh);
  tagGeo.dispose();

  const tagRing = makeMesh('bag_tag_eyelet', new THREE.TorusGeometry(0.014 * S, 0.0045 * S, 6, 12), matMetal);
  tagRing.position.set(tagCenter[0] + 0.016 * S, tagCenter[1] + 0.056 * S, tagCenter[2] + 0.008 * S);
  tagRing.rotation.set(0.06, -0.14, 0.22);
  animGroup.add(tagRing);

  const cornerTapeGeo = makeRoundedBox(0.16 * S, 0.044 * S, 0.014 * S, 0.004 * S, 1, 2.6);
  const cornerTape = makeMesh('bag_corner_tape', cornerTapeGeo, matTape);
  cornerTape.position.set(L.bagW * 0.34, L.hingeY - 0.18 * S, L.bagD * 0.5 + 0.008 * S);
  cornerTape.rotation.z = -0.34;
  animGroup.add(cornerTape);
  cornerTapeGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_bag_front_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(32, 32, w - 64, h - 64);
    ctx2d.fillStyle = pal.ink;
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GIANT SUPPLY', w * 0.5, h * 0.38, w - 96);
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('EST. 2026  •  FRESH PACK', w * 0.5, h * 0.68, w - 110);
  }, { width: 512, height: 256, roughness: 0.78, metalness: 0.02 });
  mountSurfaceDecal('bag_front_logo', bodyMesh, matFrontDecal, [L.bagW * 0.68, L.bagW * 0.34], {
    face: '+z',
    offsetUV: [0, -L.bagH * 0.16],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matBackDecal = makeCanvasDecal('mat_bag_back_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.ink;
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('100% KRAFT', w * 0.5, h * 0.38, w - 44);
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('BATCH NO. 042', w * 0.5, h * 0.70, w - 44);
  }, { width: 256, height: 128, roughness: 0.80, metalness: 0.02 });
  mountSurfaceDecal('bag_back_stamp', bodyMesh, matBackDecal, [L.bagW * 0.36, L.bagW * 0.18], {
    face: '-z',
    offsetUV: [-L.bagW * 0.16, -L.bagH * 0.22],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (hasContents) {
    const innerW = L.bagW - L.wallT * 2;
    const innerD = L.bagD - L.wallT * 2;
    const maxItemTopY = L.hingeY - 0.026 * S;
    const availH = Math.max(0.24 * S, maxItemTopY - L.cavityFloorY);

    const tissueGeo = makeSmoothBlob(innerW * 0.32, {
      wSeg: 12, hSeg: 8, amp: 0.10, freq: 2.8, scaleX: 1.25, scaleY: 0.34, scaleZ: 0.72, seed: 11
    });
    const tissue = markNamedPart(makeMesh('bag_tissue_bed', tissueGeo, matRope));
    tissue.position.set(0, L.cavityFloorY + 0.12 * S, 0);
    animGroup.add(tissue);
    tissueGeo.dispose();

    const parcelH = Math.min(availH * 0.68, 0.52 * S);
    const parcelW = innerW * 0.38;
    const parcelD = innerD * 0.56;
    const parcelGeo = makeRoundedBox(parcelW, parcelH, parcelD, 0.018 * S, 2, 2.5);
    const parcel = markNamedPart(makeMesh('bag_parcel_box', parcelGeo, matParcel));
    const parcelX = innerW * 0.22;
    const parcelY = L.cavityFloorY + 0.16 * S + parcelH * 0.5;
    parcel.position.set(parcelX, Math.min(parcelY, maxItemTopY - parcelH * 0.5), -0.02 * S);
    parcel.rotation.y = 0.14;
    animGroup.add(parcel);
    parcelGeo.dispose();

    const ribBandGeo = makeRoundedBox(parcelW + 0.014 * S, 0.042 * S, parcelD + 0.014 * S, 0.008 * S, 1, 2.6);
    const ribBand = makeMesh('bag_parcel_ribbon', ribBandGeo, matTape);
    ribBand.position.copy(parcel.position);
    ribBand.rotation.copy(parcel.rotation);
    animGroup.add(ribBand);
    ribBandGeo.dispose();

    const loafH = Math.min(availH * 0.84, 0.76 * S);
    const loafGeo = makeLatheProfile([
      [0, 0], [0.065 * S, 0.04 * S], [0.095 * S, loafH * 0.28],
      [0.098 * S, loafH * 0.72], [0.068 * S, loafH * 0.94], [0, loafH]
    ], 12);
    for (const [bIdx, bx, bz, rotZ] of [[1, -innerW * 0.24, -0.04 * S, 0.12], [2, -innerW * 0.12, 0.08 * S, -0.08]]) {
      const loaf = makeMesh(`bag_baguette_${bIdx}`, loafGeo, matBread);
      const loafBaseY = Math.min(L.cavityFloorY + 0.14 * S, maxItemTopY - loafH * Math.cos(rotZ));
      loaf.position.set(bx, loafBaseY, bz);
      loaf.rotation.set(0.05 * bIdx, 0.4 * bIdx, rotZ);
      animGroup.add(loaf);
    }
    loafGeo.dispose();

    const rFruit = 0.088 * S;
    const fruitGeo = makeSmoothBlob(rFruit, { wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.2, scaleY: 0.92, seed: 19 });
    const stemGeo = new THREE.CylinderGeometry(0.008 * S, 0.011 * S, 0.042 * S, 6);
    for (const [fIdx, fx, fz, fyOff] of [[1, 0.02 * S, 0.10 * S, 0.28 * S], [2, -0.10 * S, -0.11 * S, 0.30 * S], [3, 0.14 * S, 0.12 * S, 0.26 * S]]) {
      const fy = Math.min(L.cavityFloorY + fyOff, maxItemTopY - rFruit - 0.03 * S);
      const fruit = makeMesh(`bag_fruit_${fIdx}`, fruitGeo, fIdx === 2 ? matProduce : matFruit);
      fruit.position.set(fx, fy, fz);
      fruit.rotation.set((rand() - 0.5) * 0.2, rand() * 3.0, (rand() - 0.5) * 0.2);
      animGroup.add(fruit);

      const stem = makeMesh(`bag_fruit_stem_${fIdx}`, stemGeo, matBread);
      stem.position.set(fx, fy + rFruit * 0.92, fz);
      animGroup.add(stem);
    }
    fruitGeo.dispose();
    stemGeo.dispose();

    const orbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 1)));
    const orb = markNamedPart(makeMesh('bag_lantern_orb', orbGeo, matSeal, false));
    orb.position.set(0, Math.min(L.cavityFloorY + 0.34 * S, maxItemTopY - 0.08 * S), 0.02 * S);
    animGroup.add(orb);
    orbGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  const flapTopGeo = makeRoundedBox(L.bagW + 0.016 * S, L.flapThick, L.bagD + 0.024 * S, 0.012 * S, 2, L.smooth);
  const flapTop = markNamedPart(makeMesh('bag_top_flap', flapTopGeo, matPaper));
  flapTop.position.set(0, L.flapThick * 0.5, L.bagD * 0.5);
  lidOffset.add(flapTop);
  flapTopGeo.dispose();

  const flapLipGeo = makeRoundedBox(L.bagW * 0.88, L.flapLipH, 0.024 * S, 0.008 * S, 2, L.smooth);
  const flapLip = markNamedPart(makeMesh('bag_flap_lip', flapLipGeo, matPaper));
  flapLip.position.set(0, -L.flapLipH * 0.42, L.bagD + 0.016 * S);
  lidOffset.add(flapLip);
  flapLipGeo.dispose();

  const sealGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.064 * S, 0.068 * S, 0.018 * S, 8)));
  const sealMesh = markNamedPart(makeMesh('bag_wax_seal', sealGeo, matSeal, false));
  sealMesh.rotation.x = Math.PI * 0.5;
  sealMesh.position.set(0, -L.flapLipH * 0.48, L.bagD + 0.032 * S);
  lidOffset.add(sealMesh);
  sealGeo.dispose();

  const clipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.048 * S, 0], [0.048 * S, 0], [0.036 * S, 0.056 * S], [-0.036 * S, 0.056 * S]],
    0.042 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const clipMesh = markNamedPart(makeMesh('bag_binder_clip', clipGeo, matMetal));
  clipMesh.position.set(L.bagW * 0.24, L.flapThick + 0.004 * S, L.bagD - 0.012 * S);
  lidOffset.add(clipMesh);
  clipGeo.dispose();

  const wireLoopGeo = new THREE.TorusGeometry(0.030 * S, 0.0055 * S, 6, 12);
  for (const [wIdx, zShift, tiltX] of [[1, -0.016 * S, -0.35], [2, 0.016 * S, 0.35]]) {
    const wire = makeMesh(`bag_clip_wire_${wIdx}`, wireLoopGeo, matMetal);
    wire.position.set(L.bagW * 0.24, L.flapThick + 0.064 * S, L.bagD - 0.012 * S + zShift);
    wire.rotation.x = tiltX;
    lidOffset.add(wire);
  }
  wireLoopGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.28 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.bagW * 0.22, L.cavityFloorY + 0.22 * S, 0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.flapThick + 0.008 * S, L.bagD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_paper_bag_body',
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