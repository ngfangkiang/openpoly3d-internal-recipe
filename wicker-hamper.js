// Asset: wicker_hamper | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'wicker_hamper',
  name: 'Wicker Laundry Hamper',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'storage_hamper', 'customizable_colorway'],
  sceneTags: ['interior', 'hamper', 'wicker', 'laundry', 'basket', 'furniture', 'cozy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow wicker basket cavity for laundry, linens, or small props',
    top_stack: 'Top center of the closed wicker lid for folded towels or bath accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'honey_rattan',
      options: ['honey_rattan', 'espresso_weave', 'bleached_seagrass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hamperWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.50,
      min: 0.42,
      max: 0.64,
      step: 0.04
    },
    hasLaundryFill: {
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
      label: 'Honey Rattan Hamper',
      values: {
        colorway: 'honey_rattan',
        accentColor: '',
        hamperWidth: 0.50,
        hasLaundryFill: true,
        hasSideHandles: true,
        openAmount: 0.0,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Seagrass Basket',
      values: {
        colorway: 'bleached_seagrass',
        accentColor: '',
        hamperWidth: 0.42,
        hasLaundryFill: false,
        hasSideHandles: false,
        openAmount: 0.0,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Grand Espresso Laundry Chest',
      values: {
        colorway: 'espresso_weave',
        accentColor: '',
        hamperWidth: 0.64,
        hasLaundryFill: true,
        hasSideHandles: true,
        openAmount: 0.5,
        scale: 1.20
      }
    },
    night_or_state: {
      label: 'Open Laundry Day',
      values: {
        colorway: 'honey_rattan',
        accentColor: '#2F6FD6',
        hamperWidth: 0.54,
        hasLaundryFill: true,
        hasSideHandles: true,
        openAmount: 0.8,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Wide Empty Bath Hamper',
      values: {
        colorway: 'espresso_weave',
        accentColor: '#C93B4B',
        hamperWidth: 0.58,
        hasLaundryFill: false,
        hasSideHandles: true,
        openAmount: 0.3,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'linen_storage_bench',
    'ceramic_bath_caddy',
    'wooden_towel_ladder',
    'woven_floor_mat'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeBeveledExtrude, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['honey_rattan', 'espresso_weave', 'bleached_seagrass'], 'honey_rattan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hamperWidth = clamp(options.hamperWidth, 0.42, 0.64, 0.50);
  const hasLaundryFill = options.hasLaundryFill !== undefined ? Boolean(options.hasLaundryFill) : true;
  const hasSideHandles = options.hasSideHandles !== undefined ? Boolean(options.hasSideHandles) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, hamperWidth, hasLaundryFill, hasSideHandles, openAmount, scale: scaleVal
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
    honey_rattan: {
      wicker: '#B9874E',
      wickerDark: '#926232',
      wood: '#7A4E2A',
      liner: '#F4EDE1',
      leather: '#6A3F22',
      brass: '#D4A24C',
      towel: '#4F84A8'
    },
    espresso_weave: {
      wicker: '#5E3E29',
      wickerDark: '#442B1B',
      wood: '#3A2417',
      liner: '#EAE0D2',
      leather: '#7C4B28',
      brass: '#E0AE56',
      towel: '#3B8C5A'
    },
    bleached_seagrass: {
      wicker: '#D8C5A0',
      wickerDark: '#B8A07A',
      wood: '#9A7852',
      liner: '#FAF7F0',
      leather: '#8C5B36',
      brass: '#C8A65E',
      towel: '#D97B66'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.honey_rattan;
  const towelHex = resolveHex(accentColor, pal.towel);

  const S = scaleVal;
  const bodyW = hamperWidth * S;
  const bodyD = 0.38 * S;
  const bodyH = 0.54 * S;
  const wallT = 0.036 * S;
  const cavityD = bodyH * 0.82;
  const footH = 0.042 * S;
  const lidH = 0.052 * S;
  const lidW = bodyW + 0.026 * S;
  const lidD = bodyD + 0.026 * S;
  const lidHingeY = footH + bodyH;
  const lidHingeZ = -bodyD * 0.5;
  const rRim = 0.015 * S;
  const rHinge = 0.013 * S;
  const rRivet = 0.008 * S;

  const L = strictLayout({
    S, bodyW, bodyD, bodyH, wallT, cavityD, footH,
    lidH, lidW, lidD, lidHingeY, lidHingeZ,
    rRim, rHinge, rRivet, hasLaundryFill, hasSideHandles
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matWicker = makeMat('mat_hamper_wicker', 'wood_natural', {
    color: pal.wicker, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket', normalScale: 0.85,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matWickerBand = makeMat('mat_hamper_band', 'wood_natural', {
    color: pal.wickerDark, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket', normalScale: 0.75
  });
  const matWood = makeMat('mat_hamper_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.03,
    microTexture: true, microKind: 'wood'
  });
  const matLiner = makeMat('mat_hamper_liner', 'cloth_accent', {
    color: pal.liner, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.55
  });
  const matLeather = makeMat('mat_hamper_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.66, metalness: 0.03,
    microTexture: true, microKind: 'leather', normalScale: 0.60
  });
  const matBrass = makeMat('mat_hamper_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTowel = makeMat('mat_hamper_towel', 'cloth_accent', {
    color: towelHex, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.65
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex }) => {
    const p = PALETTES[applied.colorway] || PALETTES.honey_rattan;
    const tHex = rHex(applied.accentColor, p.towel);
    if (matByName.mat_hamper_wicker) matByName.mat_hamper_wicker.color.set(p.wicker);
    if (matByName.mat_hamper_band) matByName.mat_hamper_band.color.set(p.wickerDark);
    if (matByName.mat_hamper_wood) matByName.mat_hamper_wood.color.set(p.wood);
    if (matByName.mat_hamper_liner) matByName.mat_hamper_liner.color.set(p.liner);
    if (matByName.mat_hamper_leather) matByName.mat_hamper_leather.color.set(p.leather);
    if (matByName.mat_hamper_brass) matByName.mat_hamper_brass.color.set(p.brass);
    if (matByName.mat_hamper_towel) matByName.mat_hamper_towel.color.set(tHex);
  });

  const makeRectLoopPoints = (hw, hd, yPos, cornerR) => {
    const cr = Math.min(cornerR, hw * 0.45, hd * 0.45);
    const pts = [];
    const corners = [
      [hw - cr, hd - cr, 0, Math.PI * 0.5],
      [-(hw - cr), hd - cr, Math.PI * 0.5, Math.PI],
      [-(hw - cr), -(hd - cr), Math.PI, Math.PI * 1.5],
      [hw - cr, -(hd - cr), Math.PI * 1.5, Math.PI * 2]
    ];
    for (const [cx, cz, a0, a1] of corners) {
      for (let i = 0; i <= 3; i++) {
        const a = a0 + (a1 - a0) * (i / 3);
        pts.push([cx + Math.cos(a) * cr, yPos, cz + Math.sin(a) * cr]);
      }
    }
    return pts;
  };

  // 1. Hollow Wicker Basket Body (true upward cavity)
  const bodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallT, L.cavityD, 0.020 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('hamper_body', bodyGeo, matWicker));
  bodyMesh.position.set(0, L.footH + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 2. Four Turned Wooden Bun Feet (watertight lathe, embedded into base)
  const footGeo = makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.032 * S, L.footH * 0.45],
    [0.028 * S, L.footH],
    [0.024 * S, L.footH + 0.014 * S],
    [0, L.footH + 0.014 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = markNamedPart(makeMesh(`hamper_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matWood));
      foot.position.set(
        sx * (L.bodyW * 0.5 - 0.068 * S),
        0,
        sz * (L.bodyD * 0.5 - 0.064 * S)
      );
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 3. Coiled Rattan Perimeter Bands (bottom, mid-belly, top rim)
  const bandSpecs = [
    ['hamper_band_bottom', L.footH + 0.022 * S, L.rRim * 1.05, 0.009 * S],
    ['hamper_band_mid', L.footH + L.bodyH * 0.50, L.rRim * 0.85, 0.008 * S],
    ['hamper_band_top', L.footH + L.bodyH - 0.018 * S, L.rRim * 1.10, 0.010 * S]
  ];
  for (const [bName, bY, bRad, proud] of bandSpecs) {
    const loopPts = makeRectLoopPoints(L.bodyW * 0.5 + proud, L.bodyD * 0.5 + proud, bY, 0.042 * S);
    const bandGeo = makeTaperedTube(loopPts, bRad, 32, 8, { closed: true, profile: 'round' });
    const bandMesh = markNamedPart(makeMesh(bName, bandGeo, matWickerBand));
    animGroup.add(bandMesh);
    bandGeo.dispose();
  }

  // 4. Four Vertical Corner Rattan Ribs (sculpted silhouette + rear 3/4 depth)
  const cornerRibGeo = makeRoundedBox(0.032 * S, L.bodyH - 0.024 * S, 0.032 * S, 0.011 * S, 2, smoothVal);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rib = makeMesh(`hamper_corner_rib_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerRibGeo, matWickerBand);
      rib.position.set(
        sx * (L.bodyW * 0.5 - 0.008 * S),
        L.footH + L.bodyH * 0.5,
        sz * (L.bodyD * 0.5 - 0.008 * S)
      );
      animGroup.add(rib);
    }
  }
  cornerRibGeo.dispose();

  // 5. Removable Cotton Liner (inner floor pad + folded over-rim cloth cuff)
  const innerW = L.bodyW - L.wallT * 2 - 0.012 * S;
  const innerD = L.bodyD - L.wallT * 2 - 0.012 * S;
  const cavityFloorY = L.footH + (L.bodyH - L.cavityD);
  const linerFloorGeo = makeRoundedBox(innerW, 0.018 * S, innerD, 0.007 * S, 1, 2.3);
  const linerFloor = makeMesh('hamper_liner_floor', linerFloorGeo, matLiner);
  linerFloor.position.set(0, cavityFloorY + 0.009 * S, 0);
  animGroup.add(linerFloor);
  linerFloorGeo.dispose();

  const cuffPts = makeRectLoopPoints(L.bodyW * 0.5 + 0.014 * S, L.bodyD * 0.5 + 0.014 * S, L.footH + L.bodyH - 0.044 * S, 0.044 * S);
  const cuffGeo = makeTaperedTube(cuffPts, 0.019 * S, 32, 8, { closed: true, profile: 'strap', aspect: 2.1, normalHint: [0, 1, 0] });
  const linerCuff = markNamedPart(makeMesh('hamper_liner_cuff', cuffGeo, matLiner));
  animGroup.add(linerCuff);
  cuffGeo.dispose();

  // 6. Front Stitched Linen Label Plaque + Canvas Decal (high-contrast front focal detail)
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, 0.072 * S, 0.016 * S, 0.006 * S, 2, 2.4));
  const plaqueMesh = markNamedPart(makeMesh('hamper_front_label', plaqueGeo, matLiner));
  mountOnBounds(plaqueMesh, bodyMesh, '+z', 0.003 * S, [0, -0.055 * S, 0], animGroup);
  plaqueGeo.dispose();

  const matLabelDecal = makeCanvasDecal('mat_hamper_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F4EDE1';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8C5B36';
    ctx2d.lineWidth = 4;
    ctx2d.setLineDash([8, 6]);
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.setLineDash([]);
    ctx2d.fillStyle = '#5E3E29';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LINEN', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 128, roughness: 0.84, metalness: 0.0 });
  mountSurfaceDecal('hamper_label_decal', plaqueMesh, matLabelDecal, [0.138 * S, 0.056 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Front Brass Clasp Catch & Turn-Buckle Stud (tactile openable affordance)
  const catchPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.016 * S, 0.006 * S, 2, 2.5));
  const catchPlate = markNamedPart(makeMesh('hamper_front_clasp_plate', catchPlateGeo, matBrass));
  catchPlate.position.set(0, L.lidHingeY - 0.052 * S, L.bodyD * 0.5 + 0.012 * S);
  animGroup.add(catchPlate);
  catchPlateGeo.dispose();

  const studGeo = makeLatheProfile([
    [0, 0],
    [0.011 * S, 0],
    [0.008 * S, 0.010 * S],
    [0.013 * S, 0.016 * S],
    [0.011 * S, 0.022 * S],
    [0, 0.022 * S]
  ], 10);
  const catchStud = makeMesh('hamper_front_clasp_stud', studGeo, matBrass);
  catchStud.rotation.x = Math.PI * 0.5;
  catchStud.position.set(0, L.lidHingeY - 0.052 * S, L.bodyD * 0.5 + 0.018 * S);
  animGroup.add(catchStud);
  studGeo.dispose();

  // 8. Rear Leather Hinge Straps, Brass Knuckles & Rivets (Back 3/4 craftsmanship)
  const hingeStrapGeo = makeRoundedBox(0.046 * S, 0.115 * S, 0.014 * S, 0.005 * S, 2, 2.4);
  const hingeBarrelGeo = makeLatheProfile([
    [0, -0.028 * S],
    [L.rHinge, -0.028 * S],
    [L.rHinge, 0.028 * S],
    [0, 0.028 * S]
  ], 10);
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const hx = sgn * (L.bodyW * 0.28);

    const rearStrap = markNamedPart(makeMesh(`hamper_rear_hinge_strap_${tag}`, hingeStrapGeo, matLeather));
    rearStrap.position.set(hx, L.lidHingeY - 0.058 * S, L.lidHingeZ - 0.010 * S);
    animGroup.add(rearStrap);

    const barrel = markNamedPart(makeMesh(`hamper_hinge_knuckle_${tag}`, hingeBarrelGeo, matBrass));
    barrel.rotation.z = Math.PI * 0.5;
    barrel.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.010 * S);
    animGroup.add(barrel);

    for (const [rIdx, ry] of [L.lidHingeY - 0.036 * S, L.lidHingeY - 0.088 * S].entries()) {
      const rv = makeMesh(`hamper_rear_rivet_${tag}_${rIdx + 1}`, rivetGeo, matBrass);
      rv.position.set(hx, ry, L.lidHingeZ - 0.017 * S);
      animGroup.add(rv);
    }
  }
  hingeStrapGeo.dispose();
  hingeBarrelGeo.dispose();

  // Rear woven horizontal reinforcement bar for extra back-3/4 visual richness
  const rearBarGeo = makeRoundedBox(L.bodyW * 0.72, 0.032 * S, 0.016 * S, 0.007 * S, 2, 2.4);
  const rearBar = makeMesh('hamper_rear_brace', rearBarGeo, matWood);
  rearBar.position.set(0, L.footH + L.bodyH * 0.26, L.lidHingeZ - 0.006 * S);
  animGroup.add(rearBar);
  rearBarGeo.dispose();

  // 9. Optional Sculpted Leather Side Carry Handles (structure knob)
  if (L.hasSideHandles) {
    const sidePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.044 * S, 0.145 * S, 0.006 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const sideX = sgn * (L.bodyW * 0.5 + 0.008 * S);
      const handleY = L.footH + L.bodyH * 0.74;

      const plate = markNamedPart(makeMesh(`hamper_side_handle_plate_${tag}`, sidePlateGeo, matLeather));
      plate.position.set(sideX, handleY, 0);
      animGroup.add(plate);

      for (const [rzIdx, rz] of [-0.048 * S, 0.048 * S].entries()) {
        const rv = makeMesh(`hamper_side_rivet_${tag}_${rzIdx + 1}`, rivetGeo, matBrass);
        rv.position.set(sideX + sgn * 0.008 * S, handleY, rz);
        animGroup.add(rv);
      }

      const loopPts = [
        [sideX - sgn * 0.004 * S, handleY, -0.048 * S],
        [sideX + sgn * 0.042 * S, handleY - 0.014 * S, -0.036 * S],
        [sideX + sgn * 0.056 * S, handleY - 0.022 * S, 0],
        [sideX + sgn * 0.042 * S, handleY - 0.014 * S, 0.036 * S],
        [sideX - sgn * 0.004 * S, handleY, 0.048 * S]
      ];
      const loopGeo = makeTaperedTube(loopPts, 0.011 * S, 16, 8, { profile: 'strap', aspect: 1.5, normalHint: [0, 1, 0] });
      const loopMesh = markNamedPart(makeMesh(`hamper_side_handle_loop_${tag}`, loopGeo, matLeather));
      animGroup.add(loopMesh);
      loopGeo.dispose();
    }
    sidePlateGeo.dispose();
  }

  // 10. Optional Cozy Folded Laundry Fill (structure knob, strictly below lidHingeY)
  if (L.hasLaundryFill) {
    const moundGeo = makeSmoothBlob(Math.min(innerW, innerD) * 0.38, {
      wSeg: 12, hSeg: 8, amp: 0.07, freq: 2.8,
      scaleX: (innerW / Math.min(innerW, innerD)) * 1.15,
      scaleY: 0.55,
      scaleZ: 1.05,
      seed: 19
    });
    const laundryMound = markNamedPart(makeMesh('hamper_laundry_base', moundGeo, matLiner));
    laundryMound.position.set(0, L.footH + L.bodyH * 0.58, 0);
    animGroup.add(laundryMound);
    moundGeo.dispose();

    const towelW = innerW * 0.72;
    const towelD = innerD * 0.68;
    const towel1Geo = makeRoundedBox(towelW, 0.068 * S, towelD, 0.024 * S, 2, 2.15);
    const towel1 = markNamedPart(makeMesh('hamper_folded_towel_1', towel1Geo, matTowel));
    towel1.position.set(-0.022 * S, L.footH + L.bodyH * 0.74, -0.012 * S);
    towel1.rotation.set((rand() - 0.5) * 0.06, 0.12, (rand() - 0.5) * 0.05);
    animGroup.add(towel1);
    towel1Geo.dispose();

    const towel2Geo = makeRoundedBox(towelW * 0.84, 0.056 * S, towelD * 0.82, 0.020 * S, 2, 2.15);
    const towel2 = markNamedPart(makeMesh('hamper_folded_towel_2', towel2Geo, matLiner));
    towel2.position.set(0.024 * S, L.footH + L.bodyH * 0.84, 0.015 * S);
    towel2.rotation.set((rand() - 0.5) * 0.05, -0.18, (rand() - 0.5) * 0.06);
    animGroup.add(towel2);
    towel2Geo.dispose();

    const rollLen = innerW * 0.52;
    const rTowel = 0.040 * S;
    const rollGeo = makeLatheProfile([
      [0, -rollLen * 0.5],
      [rTowel * 0.88, -rollLen * 0.5],
      [rTowel, -rollLen * 0.36],
      [rTowel, rollLen * 0.36],
      [rTowel * 0.88, rollLen * 0.5],
      [0, rollLen * 0.5]
    ], 12);
    const towelRoll = markNamedPart(makeMesh('hamper_rolled_towel', rollGeo, matTowel));
    towelRoll.rotation.set(0.05, 0.28, Math.PI * 0.5 - 0.04);
    towelRoll.position.set(-0.015 * S, L.footH + L.bodyH * 0.90, -0.028 * S);
    animGroup.add(towelRoll);
    rollGeo.dispose();
  }

  // 11. Articulated Hinged Wicker Lid (Zeroed Rest Pose -> preview angle sunk into lidOffset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-102, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  const lidSlabGeo = makeRoundedBox(L.lidW, L.lidH, L.lidD, 0.020 * S, 2, smoothVal);
  const lidMesh = markNamedPart(makeMesh('hamper_lid', lidSlabGeo, matWicker));
  lidMesh.position.set(0, L.lidH * 0.5 + 0.004 * S, L.bodyD * 0.5);
  lidOffset.add(lidMesh);
  lidSlabGeo.dispose();

  const lidRimPts = makeRectLoopPoints(L.lidW * 0.5 + 0.008 * S, L.lidD * 0.5 + 0.008 * S, L.lidH * 0.45 + 0.004 * S, 0.044 * S);
  const lidRimGeo = makeTaperedTube(lidRimPts, L.rRim * 0.95, 32, 8, { closed: true, profile: 'round' });
  const lidRim = markNamedPart(makeMesh('hamper_lid_rim', lidRimGeo, matWickerBand));
  lidRim.position.set(0, 0, L.bodyD * 0.5);
  lidOffset.add(lidRim);
  lidRimGeo.dispose();

  // Lid Top Leather Straps & Rivets (rich top-down detail)
  const lidStrapGeo = makeRoundedBox(0.044 * S, 0.012 * S, L.lidD * 0.84, 0.005 * S, 2, 2.4);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sx = sgn * (L.bodyW * 0.28);
    const lStrap = makeMesh(`hamper_lid_strap_${tag}`, lidStrapGeo, matLeather);
    lStrap.position.set(sx, L.lidH + 0.007 * S, L.bodyD * 0.5);
    lidOffset.add(lStrap);

    for (const [rIdx, rz] of [L.bodyD * 0.16, L.bodyD * 0.84].entries()) {
      const rv = makeMesh(`hamper_lid_rivet_${tag}_${rIdx + 1}`, rivetGeo, matBrass);
      rv.position.set(sx, L.lidH + 0.013 * S, rz);
      lidOffset.add(rv);
    }
  }
  lidStrapGeo.dispose();

  // Central Top Leather Loop Handle + Brass Mount Plates
  const topHandlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.010 * S, 0.032 * S, 0.004 * S, 1, 2.5));
  for (const sgn of [-1, 1]) {
    const hp = makeMesh(`hamper_lid_handle_plate_${sgn > 0 ? 'l' : 'r'}`, topHandlePlateGeo, matBrass);
    hp.position.set(sgn * 0.062 * S, L.lidH + 0.006 * S, L.bodyD * 0.5);
    lidOffset.add(hp);
  }
  topHandlePlateGeo.dispose();

  const topLoopPts = [
    [-0.062 * S, L.lidH + 0.004 * S, L.bodyD * 0.5],
    [-0.048 * S, L.lidH + 0.044 * S, L.bodyD * 0.5],
    [0, L.lidH + 0.056 * S, L.bodyD * 0.5],
    [0.048 * S, L.lidH + 0.044 * S, L.bodyD * 0.5],
    [0.062 * S, L.lidH + 0.004 * S, L.bodyD * 0.5]
  ];
  const topLoopGeo = makeTaperedTube(topLoopPts, 0.011 * S, 16, 8, { profile: 'strap', aspect: 1.6, normalHint: [0, 0, 1] });
  const topLoop = markNamedPart(makeMesh('hamper_lid_handle', topLoopGeo, matLeather));
  lidOffset.add(topLoop);
  topLoopGeo.dispose();

  // Front Hanging Leather Clasp Tongue (moves cleanly with lid)
  const tongueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.022 * S, 0.028 * S],
      [0.022 * S, 0.028 * S],
      [0.019 * S, -0.052 * S],
      [0, -0.072 * S],
      [-0.019 * S, -0.052 * S]
    ],
    0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const lidTongue = markNamedPart(makeMesh('hamper_lid_clasp_tongue', tongueGeo, matLeather));
  lidTongue.position.set(0, 0.008 * S, L.bodyD + 0.020 * S);
  lidOffset.add(lidTongue);
  tongueGeo.dispose();
  rivetGeo.dispose();

  // 12. Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.footH + L.bodyH * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.012 * S, L.bodyD * 0.5], [0, 0, 0], {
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