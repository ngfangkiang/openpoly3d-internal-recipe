// Asset: woven_clothes_bin | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'woven_clothes_bin',
  name: 'Woven Clothes Bin',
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
  affordances: ['placeable_floor', 'openable_container', 'storage_laundry', 'customizable_colorway'],
  sceneTags: ['interior', 'laundry', 'clothes_bin', 'hamper', 'basket', 'furniture', 'cozy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the cotton-lined clothes bin cavity for laundry items or small props',
    top_stack: 'Top center of the closed hamper lid for stacking folded towels or detergent bottles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'natural_rattan',
      options: ['natural_rattan', 'nordic_bamboo', 'slate_linen']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    binHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.64,
      min: 0.50,
      max: 0.78,
      step: 0.04
    },
    hasLaundryPile: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideHandles: {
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
      values: { colorway: 'natural_rattan', accentColor: '', binHeight: 0.64, hasLaundryPile: true, hasSideHandles: true, openAmount: 0.0, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Basket',
      values: { colorway: 'nordic_bamboo', accentColor: '', binHeight: 0.50, hasLaundryPile: false, hasSideHandles: false, openAmount: 0.0, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Slate Family Bin',
      values: { colorway: 'slate_linen', accentColor: '', binHeight: 0.78, hasLaundryPile: true, hasSideHandles: true, openAmount: 0.6, scale: 1.20 }
    },
    night_or_state: {
      label: 'Open Laundry Day Bin',
      values: { colorway: 'natural_rattan', accentColor: '#C93B4B', binHeight: 0.68, hasLaundryPile: true, hasSideHandles: true, openAmount: 0.8, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Nordic Empty Hamper',
      values: { colorway: 'nordic_bamboo', accentColor: '#2F6FD6', binHeight: 0.60, hasLaundryPile: false, hasSideHandles: true, openAmount: 0.3, scale: 1.0 }
    }
  },
  relatedAssets: [
    'folding_drying_rack',
    'wooden_laundry_stool',
    'detergent_caddy_tray',
    'linen_storage_cabinet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['natural_rattan', 'nordic_bamboo', 'slate_linen'], 'natural_rattan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binHeight = clamp(options.binHeight, 0.50, 0.78, 0.64);
  const hasLaundryPile = options.hasLaundryPile !== undefined ? Boolean(options.hasLaundryPile) : true;
  const hasSideHandles = options.hasSideHandles !== undefined ? Boolean(options.hasSideHandles) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, binHeight, hasLaundryPile, hasSideHandles, openAmount, scale: scaleVal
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
    natural_rattan: {
      woven: '#B98D58',
      frame: '#7A4F2B',
      liner: '#F2EADF',
      leather: '#6B4226',
      hardware: '#D4A24C',
      clothA: '#4E7FB8',
      clothB: '#C95B6B',
      clothC: '#E5C478'
    },
    nordic_bamboo: {
      woven: '#D5BB8E',
      frame: '#9C7648',
      liner: '#F7F4EE',
      leather: '#8A5B36',
      hardware: '#B8C4D0',
      clothA: '#4A8B74',
      clothB: '#5B789C',
      clothC: '#E29E73'
    },
    slate_linen: {
      woven: '#565E6B',
      frame: '#343A44',
      liner: '#E8E4DC',
      leather: '#3E2D24',
      hardware: '#C89B4B',
      clothA: '#2F6FD6',
      clothB: '#C93B4B',
      clothC: '#D7C5A5'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.natural_rattan;
  const accentClothHex = resolveHex(accentColor, pal.clothB);

  const S = scaleVal;
  const footH = 0.042 * S;
  const plinthH = 0.032 * S;
  const lidThick = 0.036 * S;
  const bodyW = 0.48 * S;
  const bodyD = 0.36 * S;
  const bodyH = Math.max(0.36 * S, binHeight * S - footH - plinthH - lidThick);
  const wallT = 0.032 * S;
  const cavityDepth = bodyH - 0.032 * S;
  const bodyBotY = footH + plinthH;
  const hingeY = bodyBotY + bodyH;
  const hingeZ = -bodyD * 0.5;
  const innerW = bodyW - wallT * 2;
  const innerD = bodyD - wallT * 2;
  const rRivet = 0.007 * S;

  const L = strictLayout({
    S, footH, plinthH, lidThick, bodyW, bodyD, bodyH, wallT,
    cavityDepth, bodyBotY, hingeY, hingeZ, innerW, innerD, rRivet,
    smooth: Math.min(2.6, Math.max(2.2, roleProfile.smoothness || 2.35))
  });

  const matWoven = makeMat('mat_bin_woven', 'primary_surface', {
    color: pal.woven, roughness: 0.78, metalness: 0.02, microKind: 'woven_basket'
  });
  const matFrame = makeMat('mat_bin_frame', 'wood_natural', {
    color: pal.frame, roughness: 0.68, metalness: 0.02, microKind: 'wood'
  });
  const matLiner = makeMat('mat_bin_liner', 'cloth_accent', {
    color: pal.liner, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_bin_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
  });
  const matHardware = makeMat('mat_bin_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matClothA = makeMat('mat_laundry_a', 'cloth_accent', {
    color: pal.clothA, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matClothB = makeMat('mat_laundry_b', 'cloth_accent', {
    color: accentClothHex, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matClothC = makeMat('mat_laundry_c', 'cloth_accent', {
    color: pal.clothC, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex }) => {
    const p = PALETTES[applied.colorway] || PALETTES.natural_rattan;
    const accHex = rHex(applied.accentColor, p.clothB);
    if (matByName.mat_bin_woven) matByName.mat_bin_woven.color.set(p.woven);
    if (matByName.mat_bin_frame) matByName.mat_bin_frame.color.set(p.frame);
    if (matByName.mat_bin_liner) matByName.mat_bin_liner.color.set(p.liner);
    if (matByName.mat_bin_leather) matByName.mat_bin_leather.color.set(p.leather);
    if (matByName.mat_bin_hardware) matByName.mat_bin_hardware.color.set(p.hardware);
    if (matByName.mat_laundry_a) matByName.mat_laundry_a.color.set(p.clothA);
    if (matByName.mat_laundry_b) matByName.mat_laundry_b.color.set(accHex);
    if (matByName.mat_laundry_c) matByName.mat_laundry_c.color.set(p.clothC);
  });

  // Base plinth and turned wooden feet with brass ferrules
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.022 * S, L.plinthH, L.bodyD + 0.022 * S, 0.010 * S, 2, L.smooth));
  const plinthMesh = markNamedPart(makeMesh('bin_base_plinth', plinthGeo, matFrame));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.022 * S, L.footH * 0.35],
    [0.026 * S, L.footH + 0.010 * S],
    [0, L.footH + 0.010 * S]
  ], 12);
  const ferruleGeo = makeLatheProfile([
    [0, 0],
    [0.019 * S, 0],
    [0.021 * S, L.footH * 0.32],
    [0, L.footH * 0.32]
  ], 12);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.bodyW * 0.5 - 0.048 * S);
      const fz = sz * (L.bodyD * 0.5 - 0.048 * S);
      const foot = markNamedPart(makeMesh(`bin_foot_${tag}`, footGeo, matFrame));
      foot.position.set(fx, 0, fz);
      const ferrule = makeMesh(`bin_ferrule_${tag}`, ferruleGeo, matHardware);
      ferrule.position.set(fx, 0, fz);
      animGroup.add(foot, ferrule);
    }
  }
  footGeo.dispose();
  ferruleGeo.dispose();

  // Hollow woven main body cavity (native upward +Y opening)
  const bodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallT, L.cavityDepth, 0.014 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('bin_woven_body', bodyGeo, matWoven));
  bodyMesh.position.set(0, L.bodyBotY + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Interior cotton liner floor pad
  const innerFloorGeo = makeRoundedBox(L.innerW - 0.008 * S, 0.016 * S, L.innerD - 0.008 * S, 0.006 * S, 1, 2.3);
  const innerFloor = makeMesh('bin_liner_floor', innerFloorGeo, matLiner);
  innerFloor.position.set(0, L.bodyBotY + (L.bodyH - L.cavityDepth) + 0.008 * S, 0);
  animGroup.add(innerFloor);
  innerFloorGeo.dispose();

  // Four rounded corner structural timber posts
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.bodyH + 0.012 * S, 0.036 * S, 0.010 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const post = makeMesh(`bin_corner_post_${tag}`, postGeo, matFrame);
      post.position.set(
        sx * (L.bodyW * 0.5 - 0.012 * S),
        L.bodyBotY + L.bodyH * 0.5,
        sz * (L.bodyD * 0.5 - 0.012 * S)
      );
      animGroup.add(post);
    }
  }
  postGeo.dispose();

  // Fold-over cotton liner cuff around upper rim (inset from corner posts, zero Z-fighting)
  const cuffH = 0.052 * S;
  const cuffThick = 0.016 * S;
  const cuffFBGeo = makeRoundedBox(L.bodyW - 0.064 * S, cuffH, cuffThick, 0.007 * S, 2, 2.2);
  const cuffLRGeo = makeRoundedBox(cuffThick, cuffH, L.bodyD - 0.064 * S, 0.007 * S, 2, 2.2);
  for (const [tag, pos, geo] of [
    ['front', [0, L.hingeY - cuffH * 0.46, L.bodyD * 0.5 + 0.004 * S], cuffFBGeo],
    ['back', [0, L.hingeY - cuffH * 0.46, -L.bodyD * 0.5 - 0.004 * S], cuffFBGeo],
    ['left', [L.bodyW * 0.5 + 0.004 * S, L.hingeY - cuffH * 0.46, 0], cuffLRGeo],
    ['right', [-L.bodyW * 0.5 - 0.004 * S, L.hingeY - cuffH * 0.46, 0], cuffLRGeo]
  ]) {
    const cuff = makeMesh(`bin_liner_cuff_${tag}`, geo, matLiner);
    cuff.position.set(pos[0], pos[1], pos[2]);
    animGroup.add(cuff);
  }
  cuffFBGeo.dispose();
  cuffLRGeo.dispose();

  // Front leather/wood nameplate + brass rivets + LAUNDRY canvas decal
  const tagW = 0.16 * S;
  const tagH = 0.068 * S;
  const tagPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(tagW, tagH, 0.014 * S, 0.006 * S, 2, 2.4));
  const tagPlate = markNamedPart(makeMesh('bin_front_label_plate', tagPlateGeo, matLeather));
  mountOnBounds(tagPlate, bodyMesh, '+z', 0.004 * S, [0, L.bodyH * 0.14, 0], animGroup);
  tagPlateGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    const tagRivet = makeMesh(`bin_label_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matHardware);
    tagRivet.position.set(sx * (tagW * 0.41), tagPlate.position.y, tagPlate.position.z + 0.008 * S);
    animGroup.add(tagRivet);
  }

  const matLabelDecal = makeCanvasDecal('mat_bin_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2EADF';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#7A4F2B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#4A311D';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LAUNDRY', w * 0.5, h * 0.52, w - 40);
  }, { width: 256, height: 112, roughness: 0.76, metalness: 0.02 });
  mountSurfaceDecal('bin_front_label_decal', tagPlate, matLabelDecal, [tagW * 0.72, tagH * 0.68], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // Rear ventilation panel & louvers for back-3/4 polish
  const ventW = L.bodyW * 0.56;
  const ventH = L.bodyH * 0.34;
  const ventFrameGeo = makeRecessedPanel(ventW, ventH, 0.018 * S, 0.016 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' });
  const ventFrame = markNamedPart(makeMesh('bin_rear_vent_frame', ventFrameGeo, matFrame));
  ventFrame.position.set(0, L.bodyBotY + L.bodyH * 0.46, -L.bodyD * 0.5 - 0.005 * S);
  animGroup.add(ventFrame);
  ventFrameGeo.dispose();

  const slatGeo = makeRoundedBox(ventW - 0.036 * S, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.5);
  for (let i = 0; i < 3; i++) {
    const slat = makeMesh(`bin_rear_vent_slat_${i + 1}`, slatGeo, matWoven);
    slat.position.set(0, ventFrame.position.y + (i - 1) * (ventH * 0.24), -L.bodyD * 0.5 - 0.007 * S);
    slat.rotation.x = 0.26;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // Rear brass hinge plates & barrels
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.010 * S, 0.003 * S, 1, 2.6));
  const hingeBarrelGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.040 * S, 8);
  for (const sx of [-1, 1]) {
    const hx = sx * (L.bodyW * 0.28);
    const leaf = makeMesh(`bin_rear_hinge_leaf_${sx > 0 ? 'l' : 'r'}`, hingeLeafGeo, matHardware);
    leaf.position.set(hx, L.hingeY - 0.026 * S, L.hingeZ - 0.006 * S);
    const barrel = makeMesh(`bin_rear_hinge_barrel_${sx > 0 ? 'l' : 'r'}`, hingeBarrelGeo, matHardware);
    barrel.rotation.z = Math.PI * 0.5;
    barrel.position.set(hx, L.hingeY, L.hingeZ - 0.008 * S);
    animGroup.add(leaf, barrel);
  }
  hingeLeafGeo.dispose();
  hingeBarrelGeo.dispose();

  // Optional leather side carry handles (structure knob)
  if (hasSideHandles) {
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.028 * S, 0.024 * S, 0.004 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const handleY = L.bodyBotY + L.bodyH * 0.64;
      const wallX = sx * (L.bodyW * 0.5);
      const strapPts = [
        [wallX - sx * 0.006 * S, handleY, -0.068 * S],
        [wallX + sx * 0.028 * S, handleY - 0.014 * S, -0.042 * S],
        [wallX + sx * 0.034 * S, handleY - 0.018 * S, 0],
        [wallX + sx * 0.028 * S, handleY - 0.014 * S, 0.042 * S],
        [wallX - sx * 0.006 * S, handleY, 0.068 * S]
      ];
      const strapGeo = makeTaperedTube(strapPts, 0.012 * S, 12, 8, {
        profile: 'strap', aspect: 0.45, normalHint: [sx, 0, 0]
      });
      const strapMesh = markNamedPart(makeMesh(`bin_side_handle_${sideTag}`, strapGeo, matLeather));
      animGroup.add(strapMesh);
      strapGeo.dispose();

      for (const sz of [-1, 1]) {
        const anchorZ = sz * 0.068 * S;
        const bracket = makeMesh(`bin_handle_bracket_${sideTag}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matHardware);
        bracket.position.set(wallX + sx * 0.004 * S, handleY, anchorZ);
        const hRivet = makeMesh(`bin_handle_rivet_${sideTag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matHardware);
        hRivet.position.set(wallX + sx * 0.011 * S, handleY, anchorZ);
        animGroup.add(bracket, hRivet);
      }
    }
    bracketGeo.dispose();
  }

  // Optional folded & rumpled laundry pile inside cavity (structure knob)
  if (hasLaundryPile) {
    const pileBaseY = L.hingeY - 0.14 * S;
    const itemSpecs = [
      { name: 'laundry_folded_sweater', mat: matClothA, size: [L.innerW * 0.56, 0.056 * S, L.innerD * 0.54], pos: [-L.innerW * 0.14, pileBaseY + 0.028 * S, -L.innerD * 0.10], rot: [0.03, 0.12, -0.04] },
      { name: 'laundry_folded_towel', mat: matClothC, size: [L.innerW * 0.50, 0.048 * S, L.innerD * 0.48], pos: [L.innerW * 0.16, pileBaseY + 0.064 * S, L.innerD * 0.12], rot: [-0.04, -0.18, 0.05] },
      { name: 'laundry_accent_shirt', mat: matClothB, size: [L.innerW * 0.46, 0.044 * S, L.innerD * 0.44], pos: [-L.innerW * 0.06, pileBaseY + 0.096 * S, 0.01 * S], rot: [0.05, 0.24, -0.03] }
    ];
    for (const item of itemSpecs) {
      const g = makeRoundedBox(item.size[0], item.size[1], item.size[2], 0.016 * S, 2, 2.15);
      const m = markNamedPart(makeMesh(item.name, g, item.mat));
      m.position.set(item.pos[0], item.pos[1], item.pos[2]);
      m.rotation.set(item.rot[0], item.rot[1], item.rot[2]);
      animGroup.add(m);
      g.dispose();
    }

    const puffGeo = makeSmoothBlob(0.062 * S, {
      wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.6, scaleX: 1.25, scaleY: 0.62, scaleZ: 0.95, seed: 19
    });
    const puff = makeMesh('laundry_rumpled_sock_bundle', puffGeo, matClothA);
    puff.position.set(L.innerW * 0.18, pileBaseY + 0.105 * S, -L.innerD * 0.14);
    puff.rotation.set(0.05 * (rand() - 0.5), 0.4, 0.06 * (rand() - 0.5));
    animGroup.add(puff);
    puffGeo.dispose();
  }

  // Articulated hinged lid (zeroed rest pose, preview open angle in lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  const lidW = L.bodyW + 0.024 * S;
  const lidD = L.bodyD + 0.024 * S;
  const lidCenterZ = L.bodyD * 0.5;

  const lidFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(lidW, L.lidThick, lidD, 0.012 * S, 2, L.smooth));
  const lidFrame = markNamedPart(makeMesh('bin_lid_frame', lidFrameGeo, matFrame));
  lidFrame.position.set(0, L.lidThick * 0.5, lidCenterZ);
  lidOffset.add(lidFrame);
  lidFrameGeo.dispose();

  // Woven top center panel proud of lid frame top by 0.006*S (zero Z-fighting)
  const lidInlayGeo = makeRoundedBox(lidW - 0.072 * S, 0.012 * S, lidD - 0.072 * S, 0.005 * S, 2, 2.3);
  const lidInlay = markNamedPart(makeMesh('bin_lid_woven_top', lidInlayGeo, matWoven));
  lidInlay.position.set(0, L.lidThick + 0.002 * S, lidCenterZ);
  lidOffset.add(lidInlay);
  lidInlayGeo.dispose();

  // Underside stop battens (visible when lid opens, inset within inner cavity)
  const battenGeo = makeRoundedBox(L.innerW - 0.04 * S, 0.012 * S, 0.024 * S, 0.004 * S, 1, 2.5);
  for (const [bTag, bz] of [['rear', lidCenterZ - L.innerD * 0.34], ['front', lidCenterZ + L.innerD * 0.34]]) {
    const batten = makeMesh(`bin_lid_batten_${bTag}`, battenGeo, matFrame);
    batten.position.set(0, -0.004 * S, bz);
    lidOffset.add(batten);
  }
  battenGeo.dispose();

  // Front curved leather lift tab + brass rivet
  const tabPts = [
    [0, L.lidThick * 0.5, lidCenterZ + lidD * 0.5 - 0.014 * S],
    [0, L.lidThick * 0.45, lidCenterZ + lidD * 0.5 + 0.022 * S],
    [0, L.lidThick * 0.10, lidCenterZ + lidD * 0.5 + 0.032 * S],
    [0, -0.018 * S, lidCenterZ + lidD * 0.5 + 0.020 * S]
  ];
  const tabGeo = makeTaperedTube(tabPts, 0.016 * S, 10, 8, {
    profile: 'strap', aspect: 0.35, normalHint: [0, 1, 0]
  });
  const liftTab = markNamedPart(makeMesh('bin_lid_lift_tab', tabGeo, matLeather));
  lidOffset.add(liftTab);
  tabGeo.dispose();

  const tabRivet = makeMesh('bin_lid_tab_rivet', rivetGeo, matHardware);
  tabRivet.position.set(0, L.lidThick * 0.52, lidCenterZ + lidD * 0.5 + 0.008 * S);
  lidOffset.add(tabRivet);
  rivetGeo.dispose();

  // Standard sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, L.bodyBotY + L.bodyH * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.008 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_clothes_bin_body',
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