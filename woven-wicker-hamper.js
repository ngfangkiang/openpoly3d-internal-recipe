// Asset: woven_wicker_hamper | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Cozy Artisan Woven Wicker Laundry Hamper

export const meta = {
  id: 'woven_wicker_hamper',
  name: 'Woven Wicker Hamper',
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
  affordances: ['placeable_floor', 'openable_container', 'storage_furniture', 'customizable_colorway'],
  sceneTags: ['interior', 'hamper', 'wicker', 'basket', 'laundry', 'storage', 'cozy', 'furniture', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside wicker hamper cavity for folded laundry, linens, or small props',
    top_stack: 'Top center of closed hamper lid for stacking folded towels or small bath accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'honey_rattan',
      options: ['honey_rattan', 'espresso_weave', 'coastal_whitewash']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hamperWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.38,
      max: 0.62,
      step: 0.04
    },
    hasLinerAndLaundry: {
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
      values: { colorway: 'honey_rattan', accentColor: '', hamperWidth: 0.48, hasLinerAndLaundry: true, openAmount: 0.0, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Coastal Basket',
      values: { colorway: 'coastal_whitewash', accentColor: '', hamperWidth: 0.38, hasLinerAndLaundry: false, openAmount: 0.0, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Espresso Hamper',
      values: { colorway: 'espresso_weave', accentColor: '', hamperWidth: 0.62, hasLinerAndLaundry: true, openAmount: 0.6, scale: 1.20 }
    },
    night_or_state: {
      label: 'Open Laundry Day',
      values: { colorway: 'honey_rattan', accentColor: '#2F6FD6', hamperWidth: 0.48, hasLinerAndLaundry: true, openAmount: 0.8, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Unlined Basket',
      values: { colorway: 'coastal_whitewash', accentColor: '#C93B4B', hamperWidth: 0.56, hasLinerAndLaundry: false, openAmount: 0.3, scale: 1.0 }
    }
  },
  relatedAssets: [
    'folded_linen_towel_stack',
    'ceramic_bathroom_stool',
    'wooden_laundry_drying_rack',
    'woven_storage_ottoman'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountOnBounds, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['honey_rattan', 'espresso_weave', 'coastal_whitewash'], 'honey_rattan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hamperWidth = clamp(options.hamperWidth, 0.38, 0.62, 0.48);
  const hasLinerAndLaundry = options.hasLinerAndLaundry !== undefined ? Boolean(options.hasLinerAndLaundry) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, hamperWidth, hasLinerAndLaundry, openAmount, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    honey_rattan:      { wicker: '#B98448', trim: '#8A5B2C', leather: '#6B4226', linen: '#F4ECE0', cloth: '#5B7F6E', brass: '#D4A24C' },
    espresso_weave:    { wicker: '#5E4029', trim: '#3D2718', leather: '#472B19', linen: '#EBE2D3', cloth: '#B55B4A', brass: '#C99B4E' },
    coastal_whitewash: { wicker: '#DDD3C2', trim: '#B8AC96', leather: '#8C623E', linen: '#FAF7F2', cloth: '#4F7FA6', brass: '#B8C4D0' }
  };
  const pal = PALETTES[colorway] || PALETTES.honey_rattan;
  const accentHex = resolveHex(accentColor, pal.cloth);

  const S = scaleVal;
  const bodyW = hamperWidth * S;
  const bodyD = hamperWidth * 0.78 * S;
  const footH = 0.044 * S;
  const bodyH = 0.56 * S;
  const wallThick = 0.034 * S;
  const innerW = bodyW - wallThick * 2;
  const innerD = bodyD - wallThick * 2;
  const plinthH = 0.036 * S;
  const lidH = 0.044 * S;
  const lidHingeY = footH + bodyH;
  const lidHingeZ = -bodyD * 0.5;
  const L = strictLayout({
    S, bodyW, bodyD, footH, bodyH, wallThick, innerW, innerD,
    plinthH, lidH, lidHingeY, lidHingeZ,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matWicker = makeMat('mat_hamper_wicker', 'wood_natural', {
    color: pal.wicker, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket', normalScale: 1.15
  });
  const matWickerDark = makeMat('mat_hamper_wicker_dark', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket', normalScale: 1.10
  });
  const matLeather = makeMat('mat_hamper_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.66, metalness: 0.03,
    microTexture: true, microKind: 'leather', normalScale: 0.85
  });
  const matLinen = makeMat('mat_hamper_linen', 'cloth_accent', {
    color: pal.linen, roughness: 0.90, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.75
  });
  const matAccentCloth = makeMat('mat_hamper_accent_cloth', 'cloth_accent', {
    color: accentHex, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.80
  });
  const matBrass = makeMat('mat_hamper_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex }) => {
    const p = PALETTES[applied.colorway] || PALETTES.honey_rattan;
    const cHex = rHex(applied.accentColor, p.cloth);
    if (matByName.mat_hamper_wicker) matByName.mat_hamper_wicker.color.set(p.wicker);
    if (matByName.mat_hamper_wicker_dark) matByName.mat_hamper_wicker_dark.color.set(p.trim);
    if (matByName.mat_hamper_leather) matByName.mat_hamper_leather.color.set(p.leather);
    if (matByName.mat_hamper_linen) matByName.mat_hamper_linen.color.set(p.linen);
    if (matByName.mat_hamper_accent_cloth) matByName.mat_hamper_accent_cloth.color.set(cHex);
    if (matByName.mat_hamper_brass) matByName.mat_hamper_brass.color.set(p.brass);
  });

  const buildRoundedLoop = (halfX, halfZ, yVal, rCorner) => {
    const cx = Math.max(0.01 * S, halfX - rCorner);
    const cz = Math.max(0.01 * S, halfZ - rCorner);
    const pts = [];
    const corners = [
      [cx, cz, 0, Math.PI * 0.5],
      [-cx, cz, Math.PI * 0.5, Math.PI],
      [-cx, -cz, Math.PI, Math.PI * 1.5],
      [cx, -cz, Math.PI * 1.5, Math.PI * 2]
    ];
    for (const [ox, oz, a0, a1] of corners) {
      for (let i = 0; i < 4; i++) {
        const a = a0 + (a1 - a0) * (i / 4);
        pts.push([ox + Math.cos(a) * rCorner, yVal, oz + Math.sin(a) * rCorner]);
      }
    }
    return pts;
  };

  // Primary hollow woven wicker body (upAxis: '+y' true concave cavity)
  const bodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallThick, L.bodyH - 0.042 * S, 0.024 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('hamper_body', bodyGeo, matWicker));
  bodyMesh.position.set(0, L.footH + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Base wooden plinth ring stepped proud of lower body
  const plinthGeo = makeRoundedBox(L.bodyW + 0.018 * S, L.plinthH, L.bodyD + 0.018 * S, 0.012 * S, 2, L.smoothness);
  const plinthMesh = markNamedPart(makeMesh('hamper_base_plinth', plinthGeo, matWickerDark));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 4 Turned wooden bun feet with brass ferrules embedded into plinth
  const footGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.028 * S, 0.016 * S],
    [0.032 * S, 0.030 * S], [0.026 * S, L.footH + 0.014 * S], [0, L.footH + 0.014 * S]
  ], 12);
  const ferruleGeo = makeLatheProfile([
    [0, 0], [0.0235 * S, 0], [0.0275 * S, 0.014 * S], [0, 0.014 * S]
  ], 12);
  const footOffX = L.bodyW * 0.5 - 0.062 * S;
  const footOffZ = L.bodyD * 0.5 - 0.056 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`hamper_foot_${tag}`, footGeo, matWickerDark);
      foot.position.set(sx * footOffX, 0, sz * footOffZ);
      const ferrule = makeMesh(`hamper_ferrule_${tag}`, ferruleGeo, matBrass);
      ferrule.position.set(sx * footOffX, 0, sz * footOffZ);
      animGroup.add(foot, ferrule);
    }
  }
  footGeo.dispose();
  ferruleGeo.dispose();

  // Horizontal braided rattan bands & chunky top rim collar
  const bandSpecs = [
    ['hamper_braid_low', L.footH + L.bodyH * 0.24, 0.013 * S, 0.008 * S, matWickerDark],
    ['hamper_braid_mid', L.footH + L.bodyH * 0.62, 0.013 * S, 0.008 * S, matWickerDark],
    ['hamper_top_rim', L.footH + L.bodyH - 0.016 * S, 0.021 * S, 0.010 * S, matWickerDark]
  ];
  for (const [bName, bY, rCoil, outOff, bMat] of bandSpecs) {
    const loopPts = buildRoundedLoop(L.bodyW * 0.5 + outOff, L.bodyD * 0.5 + outOff, bY, 0.032 * S);
    const bandGeo = makeTaperedTube(loopPts, rCoil, 48, 8, { closed: true, profile: 'round' });
    const bandMesh = markNamedPart(makeMesh(bName, bandGeo, bMat));
    animGroup.add(bandMesh);
    bandGeo.dispose();
  }

  // 4 Vertical corner rattan stakes
  const cornerRibGeo = makeRoundedBox(0.024 * S, L.bodyH - 0.024 * S, 0.024 * S, 0.010 * S, 2, 2.2);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const rib = makeMesh(`hamper_corner_rib_${tag}`, cornerRibGeo, matWickerDark);
      rib.position.set(
        sx * (L.bodyW * 0.5 - 0.006 * S),
        L.footH + L.bodyH * 0.5,
        sz * (L.bodyD * 0.5 - 0.006 * S)
      );
      animGroup.add(rib);
    }
  }
  cornerRibGeo.dispose();

  // Side leather carry handles + brass escutcheon plates + rivets
  const rRivet = 0.0085 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.044 * S, 0.145 * S, 0.005 * S, 1, 2.6));
  const handleLoopGeo = makeTaperedTube([
    [0, 0.006 * S, -0.052 * S],
    [0.028 * S, -0.012 * S, -0.038 * S],
    [0.036 * S, -0.026 * S, 0],
    [0.028 * S, -0.012 * S, 0.038 * S],
    [0, 0.006 * S, 0.052 * S]
  ], 0.010 * S, 18, 8, { profile: 'strap', aspect: 1.65, normalHint: [0, 1, 0] });

  const handleY = L.footH + L.bodyH * 0.72;
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const wallX = sx * (L.bodyW * 0.5 + 0.004 * S);
    const plate = markNamedPart(makeMesh(`hamper_handle_plate_${sideTag}`, handlePlateGeo, matLeather));
    plate.position.set(wallX, handleY, 0);
    animGroup.add(plate);

    const loop = markNamedPart(makeMesh(`hamper_handle_${sideTag}`, handleLoopGeo, matLeather));
    loop.position.set(wallX, handleY - 0.004 * S, 0);
    if (sx < 0) loop.rotation.y = Math.PI;
    animGroup.add(loop);

    for (const sz of [-1, 1]) {
      const riv = makeMesh(`hamper_handle_rivet_${sideTag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      riv.position.set(wallX + sx * 0.006 * S, handleY, sz * 0.052 * S);
      animGroup.add(riv);
    }
  }
  handlePlateGeo.dispose();
  handleLoopGeo.dispose();

  // Rear leather hinge straps & ventilation grommets (back_34 craftsmanship)
  const rearStrapGeo = makeRoundedBox(0.038 * S, 0.135 * S, 0.012 * S, 0.004 * S, 1, 2.5);
  const grommetGeo = new THREE.TorusGeometry(0.013 * S, 0.0045 * S, 6, 12);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const strapX = sx * L.bodyW * 0.28;
    const rearStrap = markNamedPart(makeMesh(`hamper_rear_strap_${tag}`, rearStrapGeo, matLeather));
    rearStrap.position.set(strapX, L.lidHingeY - 0.072 * S, -L.bodyD * 0.5 - 0.004 * S);
    animGroup.add(rearStrap);

    for (const [rIdx, ry] of [[1, L.lidHingeY - 0.042 * S], [2, L.lidHingeY - 0.105 * S]]) {
      const rRiv = makeMesh(`hamper_rear_rivet_${tag}_${rIdx}`, rivetGeo, matBrass);
      rRiv.position.set(strapX, ry, -L.bodyD * 0.5 - 0.010 * S);
      animGroup.add(rRiv);
    }

    const grom = makeMesh(`hamper_rear_vent_${tag}`, grommetGeo, matBrass);
    grom.position.set(sx * L.bodyW * 0.16, L.footH + L.bodyH * 0.43, -L.bodyD * 0.5 - 0.004 * S);
    animGroup.add(grom);
  }
  rearStrapGeo.dispose();
  grommetGeo.dispose();

  // Front leather buckle latch & stitched artisan woven label decal
  const frontPatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.068 * S, 0.012 * S, 0.005 * S, 1, 2.5));
  const frontPatch = markNamedPart(makeMesh('hamper_front_label_patch', frontPatchGeo, matLeather));
  mountOnBounds(frontPatch, bodyMesh, '+z', 0.002 * S, [0, 0.018 * S, 0], animGroup);
  frontPatchGeo.dispose();

  const matLabelDecal = makeCanvasDecal('mat_hamper_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5EDE0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8A5B2C';
    ctx2d.lineWidth = 5;
    ctx2d.setLineDash([8, 6]);
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.setLineDash([]);
    ctx2d.fillStyle = '#4A311A';
    ctx2d.font = 'bold 30px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LINEN', w * 0.5, h * 0.44, w - 36);
    ctx2d.fillStyle = '#8A5B2C';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('HANDWOVEN', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 128, roughness: 0.76, metalness: 0.02 });
  mountSurfaceDecal('hamper_front_label_decal', frontPatch, matLabelDecal, [0.125 * S, 0.052 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const catchBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.054 * S, 0.014 * S, 0.005 * S, 1, 2.6));
  const catchBase = markNamedPart(makeMesh('hamper_front_catch', catchBaseGeo, matBrass));
  catchBase.position.set(0, L.lidHingeY - 0.052 * S, L.bodyD * 0.5 + 0.007 * S);
  const catchStud = makeMesh('hamper_front_stud', rivetGeo, matBrass);
  catchStud.position.set(0, L.lidHingeY - 0.052 * S, L.bodyD * 0.5 + 0.016 * S);
  animGroup.add(catchBase, catchStud);
  catchBaseGeo.dispose();

  // Optional cotton liner + neatly folded laundry inside hollow cavity
  if (hasLinerAndLaundry) {
    const linerFloorGeo = makeRoundedBox(L.innerW - 0.008 * S, 0.020 * S, L.innerD - 0.008 * S, 0.008 * S, 1, 2.2);
    const linerFloor = markNamedPart(makeMesh('hamper_liner_floor', linerFloorGeo, matLinen));
    linerFloor.position.set(0, L.footH + 0.054 * S, 0);
    animGroup.add(linerFloor);
    linerFloorGeo.dispose();

    const linerRimPts = buildRoundedLoop(L.innerW * 0.5 + 0.006 * S, L.innerD * 0.5 + 0.006 * S, L.lidHingeY - 0.012 * S, 0.024 * S);
    const linerRimGeo = makeTaperedTube(linerRimPts, 0.014 * S, 44, 8, { closed: true, profile: 'round' });
    const linerRim = markNamedPart(makeMesh('hamper_liner_collar', linerRimGeo, matLinen));
    animGroup.add(linerRim);
    linerRimGeo.dispose();

    const towelSpecs = [
      ['hamper_towel_1', L.innerW * 0.76, 0.095 * S, L.innerD * 0.72, L.footH + 0.115 * S, matLinen, (rand() - 0.5) * 0.09],
      ['hamper_towel_2', L.innerW * 0.70, 0.088 * S, L.innerD * 0.68, L.footH + 0.210 * S, matAccentCloth, (rand() - 0.5) * 0.12],
      ['hamper_towel_3', L.innerW * 0.64, 0.082 * S, L.innerD * 0.62, L.footH + 0.298 * S, matLinen, (rand() - 0.5) * 0.14]
    ];
    for (const [tName, tw, th, td, ty, tMat, yaw] of towelSpecs) {
      const tGeo = makeRoundedBox(tw, th, td, 0.026 * S, 2, 2.15);
      const tMesh = markNamedPart(makeMesh(tName, tGeo, tMat));
      tMesh.position.set((rand() - 0.5) * 0.016 * S, ty, (rand() - 0.5) * 0.014 * S);
      tMesh.rotation.set((rand() - 0.5) * 0.04, yaw, (rand() - 0.5) * 0.04);
      animGroup.add(tMesh);
      tGeo.dispose();
    }
  }

  // Hinged lid assembly (Zeroed Rest Pose on lid_pivot, openAmount sunk into lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  const lidGeo = makeRoundedBox(L.bodyW + 0.022 * S, L.lidH, L.bodyD + 0.022 * S, 0.016 * S, 2, L.smoothness);
  const lidMesh = markNamedPart(makeMesh('hamper_lid_panel', lidGeo, matWicker));
  lidMesh.position.set(0, L.lidH * 0.5, L.bodyD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBraidPts = buildRoundedLoop(L.bodyW * 0.5 + 0.014 * S, L.bodyD * 0.5 + 0.014 * S, L.lidH * 0.52, 0.030 * S);
  const lidBraidGeo = makeTaperedTube(lidBraidPts, 0.015 * S, 48, 8, { closed: true, profile: 'round' });
  const lidBraid = markNamedPart(makeMesh('hamper_lid_braid', lidBraidGeo, matWickerDark));
  lidBraid.position.set(0, 0, L.bodyD * 0.5);
  lidOffset.add(lidBraid);
  lidBraidGeo.dispose();

  const lidInlayGeo = makeRoundedBox(L.bodyW * 0.68, 0.012 * S, L.bodyD * 0.62, 0.008 * S, 2, 2.3);
  const lidInlay = makeMesh('hamper_lid_inlay', lidInlayGeo, matWickerDark);
  lidInlay.position.set(0, L.lidH + 0.003 * S, L.bodyD * 0.5);
  lidOffset.add(lidInlay);
  lidInlayGeo.dispose();

  // Front leather pull tab on lid
  const pullStrapGeo = makeTaperedTube([
    [0, L.lidH + 0.004 * S, L.bodyD - 0.048 * S],
    [0, L.lidH + 0.005 * S, L.bodyD + 0.014 * S],
    [0, L.lidH * 0.25, L.bodyD + 0.022 * S],
    [0, -0.038 * S, L.bodyD + 0.018 * S]
  ], 0.011 * S, 16, 8, { profile: 'strap', aspect: 2.2, normalHint: [0, 1, 0] });
  const pullStrap = markNamedPart(makeMesh('hamper_lid_pull_strap', pullStrapGeo, matLeather));
  lidOffset.add(pullStrap);
  pullStrapGeo.dispose();

  const pullRivet = makeMesh('hamper_lid_pull_rivet', rivetGeo, matBrass);
  pullRivet.position.set(0, L.lidH + 0.011 * S, L.bodyD - 0.034 * S);
  lidOffset.add(pullRivet);

  // Rear lid leather hinge tails & brass hinge pins
  const lidHingeTailGeo = makeRoundedBox(0.038 * S, 0.012 * S, 0.088 * S, 0.004 * S, 1, 2.5);
  const rPin = 0.008 * S;
  const hingePinGeo = new THREE.CylinderGeometry(rPin, rPin, 0.048 * S, 8);
  hingePinGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hx = sx * L.bodyW * 0.28;
    const tail = makeMesh(`hamper_lid_hinge_strap_${tag}`, lidHingeTailGeo, matLeather);
    tail.position.set(hx, L.lidH + 0.005 * S, 0.042 * S);
    const tailRiv = makeMesh(`hamper_lid_hinge_rivet_${tag}`, rivetGeo, matBrass);
    tailRiv.position.set(hx, L.lidH + 0.012 * S, 0.064 * S);
    const pin = makeMesh(`hamper_hinge_pin_${tag}`, hingePinGeo, matBrass);
    pin.position.set(hx, 0, -0.004 * S);
    lidOffset.add(tail, tailRiv, pin);
  }
  lidHingeTailGeo.dispose();
  hingePinGeo.dispose();
  rivetGeo.dispose();

  // Sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, L.footH + L.bodyH * 0.62, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.010 * S, L.bodyD * 0.5], [0, 0, 0], {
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