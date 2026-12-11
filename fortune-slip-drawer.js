// Asset: fortune_slip_drawer | Pack: holiday | OpenPoly3D V1.0 Recipe
// Stylized temple fortune slip (omikuji / kau cim) drawer cabinet with sliding drawers,
// flared shrine canopy, hanging warm lantern, and bamboo fortune stick shaker canister.

export const meta = {
  id: 'fortune_slip_drawer',
  name: 'Fortune Slip Drawer',
  pack: 'holiday',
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
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway'],
  sceneTags: ['holiday', 'shrine', 'temple', 'fortune', 'omikuji', 'drawer', 'cabinet', 'prop', 'festive'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of the cabinet counter for fortune canisters, incense bowls, or shrine props',
    interior_socket: 'Inside the hero sliding fortune drawer for folded fortune slips or talisman pickups',
    slot_1: 'Right-hand counter ledge for coin offerings or small charms'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vermilion_shrine',
      options: ['vermilion_shrine', 'aged_cedar', 'imperial_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.78,
      max: 1.16,
      step: 0.04
    },
    drawerRows: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasShrineCanopy: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      label: 'Vermilion Shrine Cabinet',
      values: { colorway: 'vermilion_shrine', accentColor: '', cabinetWidth: 0.94, drawerRows: 3, hasShrineCanopy: true, openAmount: 0.35, nightMode: false }
    },
    compact_min: {
      label: 'Compact Cedar Chest',
      values: { colorway: 'aged_cedar', accentColor: '', cabinetWidth: 0.78, drawerRows: 2, hasShrineCanopy: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Imperial Fortune Archive',
      values: { colorway: 'imperial_gold', accentColor: '', cabinetWidth: 1.16, drawerRows: 4, hasShrineCanopy: true, openAmount: 0.75, nightMode: false }
    },
    night_or_state: {
      label: 'Lantern-Lit Festival Shrine',
      values: { colorway: 'vermilion_shrine', accentColor: '#FF9E2C', cabinetWidth: 0.98, drawerRows: 3, hasShrineCanopy: true, openAmount: 0.55, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Low Temple Counter',
      values: { colorway: 'aged_cedar', accentColor: '#FF3B6B', cabinetWidth: 1.08, drawerRows: 4, hasShrineCanopy: false, openAmount: 0.25, nightMode: false }
    }
  },
  relatedAssets: [
    'shrine_fortune_canister',
    'paper_temple_lantern',
    'wooden_offering_box',
    'lucky_talisman_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeFlaredRoof, evalFlaredRoofY,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vermilion_shrine', 'aged_cedar', 'imperial_gold'], 'vermilion_shrine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.78, 1.16, 0.94);
  const drawerRows = clampInt(options.drawerRows, 2, 4, 3);
  const hasShrineCanopy = options.hasShrineCanopy !== undefined ? Boolean(options.hasShrineCanopy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, drawerRows, hasShrineCanopy, openAmount, nightMode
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
    vermilion_shrine: {
      wood: '#A63A2E',
      drawerWood: '#B84738',
      trim: '#3D2720',
      brass: '#D8A84E',
      iron: '#363C45',
      paper: '#F7EEDB',
      bamboo: '#C9A25B',
      cord: '#C93B4B',
      glow: '#FF9E2C'
    },
    aged_cedar: {
      wood: '#8C5B36',
      drawerWood: '#9E6C44',
      trim: '#4A311E',
      brass: '#C99B49',
      iron: '#3A4048',
      paper: '#F5EBD6',
      bamboo: '#BA934F',
      cord: '#B8323E',
      glow: '#FFB347'
    },
    imperial_gold: {
      wood: '#6B2420',
      drawerWood: '#7D2E28',
      trim: '#2A1D1B',
      brass: '#E8BE54',
      iron: '#2E323A',
      paper: '#FFF5E1',
      bamboo: '#D4AD5F',
      cord: '#D93B48',
      glow: '#FFC145'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.vermilion_shrine;
  const glowHex = resolveHex(accentColor, pal.glow);

  const drawerCols = 4;
  const cabW = cabinetWidth;
  const cabD = 0.48;
  const footH = 0.055;
  const plinthH = 0.085;
  const plinthTopY = footH + plinthH;
  const frameThick = 0.044;
  const rowH = 0.165;
  const bodyH = drawerRows * rowH + frameThick * 2;
  const bodyCenterY = plinthTopY + bodyH * 0.5;
  const bodyTopY = plinthTopY + bodyH;
  const counterThick = 0.052;
  const counterW = cabW + 0.075;
  const counterD = cabD + 0.068;
  const counterTopY = bodyTopY + counterThick;
  const recessDepth = cabD - 0.055;
  const innerW = cabW - frameThick * 2;
  const innerH = bodyH - frameThick * 2;
  const cellW = innerW / drawerCols;
  const cellH = innerH / drawerRows;
  const drawerDepth = recessDepth - 0.025;
  const maxSlideZ = Math.min(0.26, drawerDepth * 0.68);
  const canopyPostH = 0.54;
  const roofPitchH = 0.22;
  const roofW = counterW + 0.24;
  const roofD = counterD + 0.20;
  const canopyTopY = counterTopY + canopyPostH;

  const L = strictLayout({
    drawerCols, drawerRows, cabW, cabD, footH, plinthH, plinthTopY,
    frameThick, rowH, bodyH, bodyCenterY, bodyTopY,
    counterThick, counterW, counterD, counterTopY,
    recessDepth, innerW, innerH, cellW, cellH,
    drawerDepth, maxSlideZ, canopyPostH, roofPitchH, roofW, roofD, canopyTopY
  });

  const sm = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_cabinet_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.68, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matDrawerWood = makeMat('mat_drawer_wood', 'primary_surface', {
    color: pal.drawerWood, roughness: 0.62, metalness: 0.04,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_cabinet_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.04,
    microTexture: true, microKind: 'wood'
  });
  const matBrass = makeMat('mat_shrine_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_shrine_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matPaper = makeMat('mat_fortune_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matBamboo = makeMat('mat_bamboo_stick', 'wood_natural', {
    color: pal.bamboo, roughness: 0.70, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matCord = makeMat('mat_red_cord', 'cloth_accent', {
    color: pal.cord, roughness: 0.80, metalness: 0.02
  });
  const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: '#FFF2D6', roughness: 0.38, metalness: 0.04,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vermilion_shrine;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cabinet_wood) matByName.mat_cabinet_wood.color.set(p.wood);
    if (matByName.mat_drawer_wood) matByName.mat_drawer_wood.color.set(p.drawerWood);
    if (matByName.mat_cabinet_trim) matByName.mat_cabinet_trim.color.set(p.trim);
    if (matByName.mat_shrine_brass) matByName.mat_shrine_brass.color.set(p.brass);
    if (matByName.mat_shrine_iron) matByName.mat_shrine_iron.color.set(p.iron);
    if (matByName.mat_fortune_paper) matByName.mat_fortune_paper.color.set(p.paper);
    if (matByName.mat_bamboo_stick) matByName.mat_bamboo_stick.color.set(p.bamboo);
    if (matByName.mat_red_cord) matByName.mat_red_cord.color.set(p.cord);
    if (matByName.mat_lantern_glow) {
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.45);
    }
  });

  // 1. Plinth Base & Carved Feet
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115, L.footH, 0.115, 0.014, 2, sm, 0.90));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`cabinet_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.cabW * 0.5 - 0.052), L.footH * 0.5, sz * (L.cabD * 0.5 - 0.052));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.036, L.plinthH, L.cabD + 0.036, 0.015, 2, sm, 0.96));
  const plinthMesh = markNamedPart(makeMesh('cabinet_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5 - 0.004, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.18, 0.034, 0.024, 0.008, 1, sm));
  for (const sz of [-1, 1]) {
    const apron = makeMesh(`plinth_apron_${sz > 0 ? 'f' : 'b'}`, apronGeo, matBrass);
    apron.position.set(0, L.footH + 0.018, sz * (L.cabD * 0.5 + 0.016));
    animGroup.add(apron);
  }
  apronGeo.dispose();

  // 2. Hollow Front-Opening Cabinet Carcass & Internal Cubby Dividers
  const bodyGeo = makeRecessedPanel(L.cabW, L.bodyH, L.cabD, L.frameThick, L.recessDepth, 0.014, { upAxis: '+z' });
  const bodyMesh = markNamedPart(makeMesh('cabinet_body', bodyGeo, matWood));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const shelfGeo = makeRoundedBox(L.innerW - 0.006, 0.016, L.recessDepth - 0.016, 0.004, 1, 2.4);
  for (let r = 1; r < L.drawerRows; r++) {
    const sy = L.plinthTopY + L.frameThick + r * L.cellH;
    const shelf = makeMesh(`cubby_shelf_${r}`, shelfGeo, matTrim);
    shelf.position.set(0, sy, 0.012);
    animGroup.add(shelf);
  }
  shelfGeo.dispose();

  const mullionGeo = makeRoundedBox(0.016, L.innerH - 0.006, L.recessDepth - 0.022, 0.004, 1, 2.4);
  for (let c = 1; c < L.drawerCols; c++) {
    const mx = -L.innerW * 0.5 + c * L.cellW;
    const mullion = makeMesh(`cubby_mullion_${c}`, mullionGeo, matTrim);
    mullion.position.set(mx, L.bodyCenterY, 0.008);
    animGroup.add(mullion);
  }
  mullionGeo.dispose();

  // Corner Brass Brackets, Side Carrying Handles & Back-3/4 Timber Trim
  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.085, 0.044, 0.008, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.0085, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      for (const [tyIdx, ty] of [[0, L.plinthTopY + 0.046], [1, L.bodyTopY - 0.046]]) {
        const brk = makeMesh(`corner_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${tyIdx}`, cornerBracketGeo, matBrass);
        brk.position.set(sx * (L.cabW * 0.5 - 0.014), ty, sz * (L.cabD * 0.5 - 0.014));
        animGroup.add(brk);

        const rv = makeMesh(`corner_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${tyIdx}`, rivetGeo, matIron);
        rv.position.set(sx * (L.cabW * 0.5 + 0.008), ty, sz * (L.cabD * 0.5 - 0.014));
        animGroup.add(rv);
      }
    }

    const sidePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016, 0.11, 0.14, 0.006, 1, 2.5));
    const sidePlate = makeMesh(`side_handle_plate_${sx > 0 ? 'l' : 'r'}`, sidePlateGeo, matBrass);
    sidePlate.position.set(sx * (L.cabW * 0.5 + 0.006), L.bodyCenterY, 0);
    animGroup.add(sidePlate);
    sidePlateGeo.dispose();

    const handleRing = makeMesh(`side_handle_ring_${sx > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(0.042, 0.009, 8, 14), matIron);
    handleRing.rotation.y = Math.PI * 0.5;
    handleRing.position.set(sx * (L.cabW * 0.5 + 0.018), L.bodyCenterY - 0.018, 0);
    animGroup.add(handleRing);
  }
  cornerBracketGeo.dispose();
  rivetGeo.dispose();

  const rearStileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048, L.bodyH - 0.04, 0.018, 0.006, 1, 2.5));
  for (const sx of [-1, 0, 1]) {
    const stile = makeMesh(`rear_stile_${sx + 1}`, rearStileGeo, matTrim);
    stile.position.set(sx * (L.cabW * 0.34), L.bodyCenterY, -L.cabD * 0.5 - 0.006);
    animGroup.add(stile);
  }
  rearStileGeo.dispose();

  const matRearSeal = makeCanvasDecal('mat_rear_seal_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B1E18';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B454';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.44, 34, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF5E1';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LUCK', w * 0.5, h * 0.44, 58);
    ctx2d.fillStyle = '#E8BE54';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('SHRINE ARCHIVE', w * 0.5, h * 0.80, w - 36);
  }, { width: 256, height: 192, roughness: 0.46, metalness: 0.14 });
  mountSurfaceDecal('rear_shrine_plaque', bodyMesh, matRearSeal, [0.22, 0.165], {
    face: '-z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 3. Drawers: 2 Articulated Prismatic-Slide Hero Drawers + Static Cubby Drawers
  const heroTopRow = L.drawerRows - 1;
  const heroTopCol = 1;
  const heroMidRow = 0;
  const heroMidCol = 2;

  const faceW = L.cellW - 0.022;
  const faceH = L.cellH - 0.022;
  const staticFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(faceW, faceH, 0.026, 0.008, 1, 2.4));
  const labelPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(faceW * 0.44, faceH * 0.30, 0.008, 0.003, 1, 2.5));
  const pullPlateGeo = new THREE.CylinderGeometry(0.017, 0.019, 0.008, 8);
  pullPlateGeo.rotateX(Math.PI * 0.5);
  const pullRingGeo = new THREE.TorusGeometry(0.016, 0.0045, 7, 12);

  const matDrawerTag = makeCanvasDecal('mat_drawer_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7EEDB';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8323E';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#2B1B17';
    ctx2d.font = 'bold 46px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('08', w * 0.5, h * 0.52, w - 28);
  }, { width: 128, height: 96, roughness: 0.54, metalness: 0.04 });

  let drawerTopOffset = null;

  const buildHeroSlidingDrawer = (pivotName, offsetName, cx, cy, slideRatio, hasTassel) => {
    const frontZ = L.cabD * 0.5 - 0.012;
    const pivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [cx, cy, frontZ], {
      role: 'drawer_slide',
      kind: 'prismatic_slide',
      axes: ['z'],
      limitsMeters: { z: [0, L.maxSlideZ] },
      defaultOpenRatio: slideRatio
    }));
    const offset = makeOffsetGroup(pivot, offsetName, { rot: [0, 0, 0], pos: [0, 0, slideRatio * L.maxSlideZ] });

    const trayW = faceW - 0.010;
    const trayH = faceH - 0.014;
    const trayGeo = makeRecessedPanel(trayW, trayH, L.drawerDepth, 0.014, trayH * 0.78, 0.005, { upAxis: '+y' });
    const trayMesh = makeMesh(`${pivotName}_tray`, trayGeo, matTrim);
    trayMesh.position.set(0, 0, -L.drawerDepth * 0.5 - 0.004);
    offset.add(trayMesh);
    trayGeo.dispose();

    const faceMesh = makeMesh(`${pivotName}_face`, staticFaceGeo, matDrawerWood);
    faceMesh.position.set(0, 0, 0.006);
    offset.add(faceMesh);

    const pPlate = makeMesh(`${pivotName}_pull_plate`, pullPlateGeo, matBrass);
    pPlate.position.set(0, -faceH * 0.14, 0.020);
    offset.add(pPlate);

    const pRing = makeMesh(`${pivotName}_pull_ring`, pullRingGeo, matBrass);
    pRing.position.set(0, -faceH * 0.22, 0.025);
    pRing.rotation.x = 0.25;
    offset.add(pRing);

    mountSurfaceDecal(`${pivotName}_tag`, faceMesh, matDrawerTag, [faceW * 0.44, faceH * 0.32], {
      face: '+z',
      offsetUV: [0, faceH * 0.24],
      surfaceOffset: 0.0045,
      parent: offset
    });

    // Folded paper fortune slips stacked inside the hollow tray
    const slipW = trayW * 0.76;
    const slipD = L.drawerDepth * 0.74;
    const slipGeo = makeRoundedBox(slipW, 0.009, slipD, 0.002, 1, 2.2);
    for (let s = 0; s < 4; s++) {
      const slip = makeMesh(`${pivotName}_slip_${s}`, slipGeo, matPaper);
      slip.position.set(
        (rand() - 0.5) * 0.008,
        -trayH * 0.22 + s * 0.011,
        -L.drawerDepth * 0.48 + (s === 3 ? 0.022 : 0)
      );
      slip.rotation.y = (rand() - 0.5) * 0.09;
      if (s === 3) slip.rotation.x = -0.08;
      offset.add(slip);
    }
    slipGeo.dispose();

    // Red paper fortune band across top slip
    const bandGeo = makeRoundedBox(slipW + 0.004, 0.011, 0.024, 0.002, 1, 2.2);
    const band = makeMesh(`${pivotName}_slip_band`, bandGeo, matCord);
    band.position.set(0, -trayH * 0.22 + 0.028, -L.drawerDepth * 0.46);
    offset.add(band);
    bandGeo.dispose();

    if (hasTassel) {
      const knotGeo = new THREE.SphereGeometry(0.012, 8, 6);
      const knot = makeMesh(`${pivotName}_tassel_knot`, knotGeo, matCord);
      knot.position.set(faceW * 0.26, -faceH * 0.16, 0.024);
      offset.add(knot);
      knotGeo.dispose();

      const tasselTail = makeMesh(`${pivotName}_tassel_tail`, new THREE.ConeGeometry(0.010, 0.042, 8), matCord);
      tasselTail.position.set(faceW * 0.26, -faceH * 0.16 - 0.030, 0.024);
      offset.add(tasselTail);
    }

    return offset;
  };

  for (let r = 0; r < L.drawerRows; r++) {
    const cy = L.plinthTopY + L.frameThick + (r + 0.5) * L.cellH;
    for (let c = 0; c < L.drawerCols; c++) {
      const cx = -L.innerW * 0.5 + (c + 0.5) * L.cellW;
      if (r === heroTopRow && c === heroTopCol) {
        drawerTopOffset = buildHeroSlidingDrawer('drawer_top_pivot', 'drawer_top_offset', cx, cy, openAmount, true);
        continue;
      }
      if (r === heroMidRow && c === heroMidCol) {
        buildHeroSlidingDrawer('drawer_mid_pivot', 'drawer_mid_offset', cx, cy, openAmount * 0.45, false);
        continue;
      }

      const dFace = makeMesh(`drawer_face_${r}_${c}`, staticFaceGeo, matDrawerWood);
      dFace.position.set(cx, cy, L.cabD * 0.5 - 0.006);
      animGroup.add(dFace);

      const dLabel = makeMesh(`drawer_label_${r}_${c}`, labelPlateGeo, matPaper);
      dLabel.position.set(cx, cy + faceH * 0.24, L.cabD * 0.5 + 0.009);
      animGroup.add(dLabel);

      const dPlate = makeMesh(`drawer_pull_plate_${r}_${c}`, pullPlateGeo, matBrass);
      dPlate.position.set(cx, cy - faceH * 0.14, L.cabD * 0.5 + 0.008);
      animGroup.add(dPlate);

      const dRing = makeMesh(`drawer_pull_ring_${r}_${c}`, pullRingGeo, matBrass);
      dRing.position.set(cx, cy - faceH * 0.22, L.cabD * 0.5 + 0.013);
      dRing.rotation.x = 0.18;
      animGroup.add(dRing);
    }
  }
  staticFaceGeo.dispose();
  labelPlateGeo.dispose();
  pullPlateGeo.dispose();
  pullRingGeo.dispose();

  // 4. Overhanging Countertop Slab & Top Gallery Rails
  const counterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.counterW, L.counterThick, L.counterD, 0.015, 2, sm, 1.04));
  const counterMesh = markNamedPart(makeMesh('cabinet_counter', counterGeo, matTrim));
  counterMesh.position.set(0, L.bodyTopY + L.counterThick * 0.5 - 0.003, 0);
  animGroup.add(counterMesh);
  counterGeo.dispose();

  const railSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026, 0.036, L.counterD - 0.06, 0.008, 1, 2.5));
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`counter_rail_${sx > 0 ? 'l' : 'r'}`, railSideGeo, matWood);
    rail.position.set(sx * (L.counterW * 0.5 - 0.026), L.counterTopY + 0.014, -0.006);
    animGroup.add(rail);
  }
  railSideGeo.dispose();

  const railBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.counterW - 0.06, 0.042, 0.026, 0.008, 1, 2.5));
  const railBack = makeMesh('counter_rail_back', railBackGeo, matWood);
  railBack.position.set(0, L.counterTopY + 0.017, -L.counterD * 0.5 + 0.026);
  animGroup.add(railBack);
  railBackGeo.dispose();

  // 5. Bamboo Fortune Stick Shaker Canister (Kau Cim) on Counter Left (Asymmetric Hero Prop)
  const canisterGroup = markNamedPart(makeGroup('fortune_canister'));
  const canisterX = -L.counterW * 0.30;
  const canisterZ = 0.03;
  canisterGroup.position.set(canisterX, L.counterTopY - 0.004, canisterZ);
  animGroup.add(canisterGroup);

  const rCanister = 0.062;
  const canisterH = 0.21;
  const canisterGeo = makeLatheProfile([
    [0, 0],
    [rCanister * 0.92, 0],
    [rCanister * 1.04, 0.022],
    [rCanister * 0.96, canisterH * 0.45],
    [rCanister * 1.06, canisterH - 0.018],
    [rCanister * 0.98, canisterH],
    [rCanister * 0.80, canisterH],
    [rCanister * 0.78, canisterH * 0.28],
    [0, canisterH * 0.28]
  ], 10);
  const canisterMesh = makeMesh('canister_body', canisterGeo, matBamboo);
  canisterGroup.add(canisterMesh);
  canisterGeo.dispose();

  const hoopGeo = new THREE.TorusGeometry(rCanister * 1.02, 0.0065, 7, 14);
  hoopGeo.rotateX(Math.PI * 0.5);
  for (const [hi, hy] of [[1, 0.045], [2, canisterH - 0.038]]) {
    const hoop = makeMesh(`canister_hoop_${hi}`, hoopGeo, matBrass);
    hoop.position.set(0, hy, 0);
    canisterGroup.add(hoop);
  }
  hoopGeo.dispose();

  const stickGeo = makeRoundedBox(0.012, 0.26, 0.005, 0.002, 1, 2.2);
  const stickTipGeo = makeRoundedBox(0.013, 0.026, 0.006, 0.002, 1, 2.2);
  const stickCount = 8;
  for (let i = 0; i < stickCount; i++) {
    const ang = (i / stickCount) * Math.PI * 2 + 0.3;
    const rad = i === 0 ? 0.0 : rCanister * 0.42;
    const stickPivot = makeGroup(`fortune_stick_${i}`);
    stickPivot.position.set(Math.cos(ang) * rad, canisterH * 0.30, Math.sin(ang) * rad);
    stickPivot.rotation.set(Math.sin(ang) * 0.14 + (rand() - 0.5) * 0.06, ang, -Math.cos(ang) * 0.14 + (rand() - 0.5) * 0.06);
    const sBody = makeMesh(`stick_body_${i}`, stickGeo, matBamboo);
    sBody.position.set(0, 0.13, 0);
    stickPivot.add(sBody);
    const sTip = makeMesh(`stick_tip_${i}`, stickTipGeo, matCord);
    sTip.position.set(0, 0.248, 0);
    stickPivot.add(sTip);
    canisterGroup.add(stickPivot);
  }
  stickGeo.dispose();
  stickTipGeo.dispose();

  // Small Brass Offering Dish on Counter Right
  const dishGeo = makeLatheProfile([
    [0, 0], [0.052, 0], [0.072, 0.014], [0.076, 0.024], [0.066, 0.024], [0.048, 0.010], [0, 0.010]
  ], 14);
  const dishMesh = markNamedPart(makeMesh('offering_dish', dishGeo, matBrass));
  dishMesh.position.set(L.counterW * 0.28, L.counterTopY - 0.003, 0.04);
  animGroup.add(dishMesh);
  dishGeo.dispose();

  // 6. Optional Shrine Canopy, Flared Temple Roof, Signboard Plaque & Hanging Lantern
  const matSignDecal = makeCanvasDecal('mat_shrine_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1914';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6BA56';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#A63A2E';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);
    ctx2d.fillStyle = '#FFF3D4';
    ctx2d.font = 'bold 42px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FORTUNE SLIPS', w * 0.45, h * 0.52, w - 130);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(w - 92, h * 0.26, 48, 48);
    ctx2d.fillStyle = '#FFF5E1';
    ctx2d.font = 'bold 24px serif';
    ctx2d.fillText('OK', w - 68, h * 0.50, 40);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.14 });

  let canopyGroup = null;
  if (hasShrineCanopy) {
    canopyGroup = markNamedPart(makeGroup('shrine_canopy'));
    animGroup.add(canopyGroup);

    const postX = L.counterW * 0.5 - 0.075;
    const postZ = -L.counterD * 0.5 + 0.075;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, L.canopyPostH, 0.056, 0.010, 2, sm));
    const postCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.076, 0.032, 0.076, 0.008, 1, 2.5));
    const bracketArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0], [0.16, 0], [0.16, 0.042], [0.045, 0.085], [0, 0.085]],
      0.040, 0.006, { axis: 'x', cornerRadius: 0.006, bevelSegments: 1 }
    ));

    for (const sx of [-1, 1]) {
      const post = makeMesh(`canopy_post_${sx > 0 ? 'l' : 'r'}`, postGeo, matWood);
      post.position.set(sx * postX, L.counterTopY + L.canopyPostH * 0.5 - 0.010, postZ);
      canopyGroup.add(post);

      const botCollar = makeMesh(`canopy_collar_bot_${sx > 0 ? 'l' : 'r'}`, postCollarGeo, matBrass);
      botCollar.position.set(sx * postX, L.counterTopY + 0.012, postZ);
      canopyGroup.add(botCollar);

      const topCollar = makeMesh(`canopy_collar_top_${sx > 0 ? 'l' : 'r'}`, postCollarGeo, matBrass);
      topCollar.position.set(sx * postX, L.canopyTopY - 0.030, postZ);
      canopyGroup.add(topCollar);

      const arm = makeMesh(`canopy_bracket_${sx > 0 ? 'l' : 'r'}`, bracketArmGeo, matTrim);
      arm.position.set(sx * postX, L.canopyTopY - 0.095, postZ + 0.022);
      canopyGroup.add(arm);
    }
    postGeo.dispose();
    postCollarGeo.dispose();
    bracketArmGeo.dispose();

    const lintelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.counterW + 0.06, 0.058, 0.068, 0.010, 1, 2.5));
    const lintelRear = makeMesh('canopy_lintel_rear', lintelGeo, matWood);
    lintelRear.position.set(0, L.canopyTopY - 0.024, postZ);
    canopyGroup.add(lintelRear);
    lintelGeo.dispose();

    const roofBaseY = L.canopyTopY + 0.002;
    const roofGeo = makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, 0.042, 0.16, { ridgeAxis: 'x' });
    const roofMesh = markNamedPart(makeMesh('canopy_roof', roofGeo, matTrim));
    roofMesh.position.set(0, roofBaseY, 0.015);
    canopyGroup.add(roofMesh);
    roofGeo.dispose();

    const ridgeY = roofBaseY + evalFlaredRoofY(0, 0, L.roofW, L.roofPitchH, L.roofD, 0.16, 'x') + 0.028;
    const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofW * 0.94, 0.046, 0.056, 0.010, 1, 2.4));
    const ridgeMesh = makeMesh('canopy_ridge_beam', ridgeGeo, matBrass);
    ridgeMesh.position.set(0, ridgeY, 0.015);
    canopyGroup.add(ridgeMesh);
    ridgeGeo.dispose();

    const finialGeo = makeLatheProfile([
      [0, 0], [0.026, 0], [0.032, 0.020], [0.018, 0.048], [0.024, 0.062], [0.008, 0.088], [0, 0.096]
    ], 10);
    for (const sx of [-1, 1]) {
      const fin = makeMesh(`roof_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
      fin.position.set(sx * (L.roofW * 0.45), ridgeY + 0.018, 0.015);
      canopyGroup.add(fin);
    }
    finialGeo.dispose();

    // Front Signboard Plaque under Front Eave
    const signW = Math.min(0.46, L.cabW * 0.48);
    const signH = 0.115;
    const signGeo = bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, 0.026, 0.008, 1, 2.4));
    const signMesh = markNamedPart(makeMesh('shrine_signboard', signGeo, matTrim));
    signMesh.position.set(0, roofBaseY - 0.032, L.counterD * 0.36);
    canopyGroup.add(signMesh);
    signGeo.dispose();

    mountSurfaceDecal('shrine_sign_face', signMesh, matSignDecal, [signW - 0.020, signH - 0.018], {
      face: '+z',
      surfaceOffset: 0.0045,
      parent: canopyGroup
    });

    for (const sx of [-1, 1]) {
      makeStrutBetween(`sign_hang_${sx > 0 ? 'l' : 'r'}`,
        [sx * signW * 0.34, roofBaseY + 0.028, L.counterD * 0.36],
        [sx * signW * 0.34, roofBaseY - 0.032 + signH * 0.42, L.counterD * 0.36],
        0.006, matIron, { embed: 0.012, radialSeg: 6, parent: canopyGroup });
    }

    // Hanging Paper Shrine Lantern on Right Eave (Warm Glow Focal Accent)
    const lanternX = L.counterW * 0.40;
    const lanternZ = L.counterD * 0.34;
    const lanternTopY = roofBaseY - 0.085;
    const rLantern = 0.068;
    const lanternH = 0.165;

    makeStrutBetween('lantern_chain',
      [lanternX, roofBaseY + 0.018, lanternZ],
      [lanternX, lanternTopY + 0.012, lanternZ],
      0.0065, matIron, { embed: 0.014, radialSeg: 6, parent: canopyGroup });

    const lanternBodyGeo = makeLatheProfile([
      [0, 0],
      [rLantern * 0.56, 0],
      [rLantern * 0.94, lanternH * 0.22],
      [rLantern * 1.02, lanternH * 0.50],
      [rLantern * 0.94, lanternH * 0.78],
      [rLantern * 0.56, lanternH],
      [0, lanternH]
    ], 14);
    const lanternBody = markNamedPart(makeMesh('hanging_lantern', lanternBodyGeo, matLanternGlow));
    lanternBody.position.set(lanternX, lanternTopY - lanternH, lanternZ);
    canopyGroup.add(lanternBody);
    lanternBodyGeo.dispose();

    const capGeo = new THREE.CylinderGeometry(rLantern * 0.62, rLantern * 0.66, 0.018, 12);
    const topCap = makeMesh('lantern_cap_top', capGeo, matTrim);
    topCap.position.set(lanternX, lanternTopY + 0.004, lanternZ);
    canopyGroup.add(topCap);
    const botCap = makeMesh('lantern_cap_bot', capGeo, matTrim);
    botCap.position.set(lanternX, lanternTopY - lanternH - 0.004, lanternZ);
    canopyGroup.add(botCap);
    capGeo.dispose();

    const lanternTassel = makeMesh('lantern_tassel', new THREE.ConeGeometry(0.013, 0.055, 8), matCord);
    lanternTassel.position.set(lanternX, lanternTopY - lanternH - 0.036, lanternZ);
    canopyGroup.add(lanternTassel);
  } else {
    // Low-profile upright fortune signboard mounted on the back gallery rail when canopy is off
    const standW = Math.min(0.42, L.cabW * 0.46);
    const standH = 0.115;
    const standGeo = bakeConvexEdgeHighlight(makeRoundedBox(standW, standH, 0.026, 0.008, 1, 2.4));
    const standMesh = markNamedPart(makeMesh('counter_signboard', standGeo, matTrim));
    standMesh.position.set(0.04, L.counterTopY + standH * 0.5 + 0.024, -L.counterD * 0.5 + 0.032);
    animGroup.add(standMesh);
    standGeo.dispose();

    mountSurfaceDecal('counter_sign_face', standMesh, matSignDecal, [standW - 0.020, standH - 0.018], {
      face: '+z',
      surfaceOffset: 0.0045,
      parent: animGroup
    });

    // Small glowing shrine tabletop lamp on back-right corner for nightMode parity
    const lampX = L.counterW * 0.34;
    const lampZ = -L.counterD * 0.24;
    const lampBase = makeMesh('table_lamp_base', makeRoundedBox(0.088, 0.024, 0.088, 0.006, 1, 2.5), matTrim);
    lampBase.position.set(lampX, L.counterTopY + 0.009, lampZ);
    animGroup.add(lampBase);
    const lampCore = makeMesh('table_lamp_glow', makeRoundedBox(0.066, 0.115, 0.066, 0.010, 1, 2.3), matLanternGlow);
    lampCore.position.set(lampX, L.counterTopY + 0.075, lampZ);
    animGroup.add(lampCore);
    const lampCap = makeMesh('table_lamp_cap', makeRoundedBox(0.098, 0.022, 0.098, 0.008, 1, 2.4), matBrass);
    lampCap.position.set(lampX, L.counterTopY + 0.138, lampZ);
    animGroup.add(lampCap);
  }

  // 7. Strongly-Bound Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0.02, L.counterTopY, 0.02], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.counterW * 0.28, L.counterTopY + 0.010, 0.04], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  if (drawerTopOffset) {
    addSocket('interior_socket', drawerTopOffset, [0, 0.012, -L.drawerDepth * 0.45], [0, 0, 0], {
      accepts: ['pickup', 'prop_small', 'vfx_status']
    });
  }

  addAutoCollider([plinthMesh, bodyMesh, counterMesh], {
    name: 'col_cabinet_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (canopyGroup) {
    addAutoCollider(canopyGroup, {
      name: 'col_shrine_canopy',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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