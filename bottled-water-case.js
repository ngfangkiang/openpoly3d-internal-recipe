// Asset: bottled_water_case | Pack: food_pack | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'bottled_water_case',
  name: 'Bottled Water Case',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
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
  affordances: ['collectible_pickup', 'consumable_beverage', 'placeable_floor', 'stackable_prop'],
  sceneTags: ['water', 'bottle', 'beverage', 'case', 'pack', 'food', 'drink', 'retail', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip anchor for carrying or picking up the water case',
    top_stack: 'Top surface anchor for stacking another water case or small supply item'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alpine_spring',
      options: ['alpine_spring', 'sparkling_mint', 'electrolyte_sport']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    packLayout: {
      type: 'select',
      group: 'proportion',
      default: '12_pack',
      options: ['6_pack', '12_pack', '18_pack']
    },
    hasShrinkWrap: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCarryHandle: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Alpine 12-Pack',
      values: {
        colorway: 'alpine_spring', accentColor: '', packLayout: '12_pack',
        hasShrinkWrap: true, hasCarryHandle: true, nightMode: false, scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact 6-Pack Tray',
      values: {
        colorway: 'sparkling_mint', accentColor: '', packLayout: '6_pack',
        hasShrinkWrap: false, hasCarryHandle: false, nightMode: false, scale: 0.80
      }
    },
    grand_max: {
      label: 'Bulk 18-Pack Case',
      values: {
        colorway: 'electrolyte_sport', accentColor: '', packLayout: '18_pack',
        hasShrinkWrap: true, hasCarryHandle: true, nightMode: false, scale: 1.25
      }
    },
    night_or_state: {
      label: 'Chilled Night Supply',
      values: {
        colorway: 'alpine_spring', accentColor: '#00E5FF', packLayout: '12_pack',
        hasShrinkWrap: true, hasCarryHandle: false, nightMode: true, scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Open Retail 12-Pack',
      values: {
        colorway: 'sparkling_mint', accentColor: '#3FB950', packLayout: '12_pack',
        hasShrinkWrap: false, hasCarryHandle: true, nightMode: false, scale: 0.95
      }
    }
  },
  relatedAssets: [
    'insulated_water_jug',
    'aluminum_soda_sixpack',
    'camping_cooler_box',
    'wooden_market_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alpine_spring', 'sparkling_mint', 'electrolyte_sport'], 'alpine_spring');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const packLayout = pick(options.packLayout, ['6_pack', '12_pack', '18_pack'], '12_pack');
  const hasShrinkWrap = options.hasShrinkWrap !== undefined ? Boolean(options.hasShrinkWrap) : true;
  const hasCarryHandle = options.hasCarryHandle !== undefined ? Boolean(options.hasCarryHandle) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, packLayout, hasShrinkWrap, hasCarryHandle, nightMode, scale: scaleVal
  });

  inferPropVfxRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
  });

  const PALETTES = {
    alpine_spring: {
      tray: '#D6B992', inner: '#B8976D', cap: '#1F75FE', label: '#EEF7FF',
      water: '#6ED4FF', foil: '#C4D4E0', glow: '#00E5FF', brand: 'ALPINE SPRING', sub: 'PURE MINERAL'
    },
    sparkling_mint: {
      tray: '#C9B89D', inner: '#A89476', cap: '#2E9E66', label: '#F0FFF7',
      water: '#7DE8C8', foil: '#C8DDD4', glow: '#3FB950', brand: 'SPARKLE MINT', sub: 'CRISP FIZZ'
    },
    electrolyte_sport: {
      tray: '#4A5568', inner: '#363F4D', cap: '#FF6B2B', label: '#FFF7ED',
      water: '#56C8FF', foil: '#D4DBE3', glow: '#FF9E2C', brand: 'HYDRO SPORT', sub: 'ION BOOST'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.alpine_spring;
  const capHex = resolveHex(accentColor, pal.cap);
  const glowHex = resolveHex(accentColor, pal.glow);

  const LAYOUTS = {
    '6_pack': { cols: 3, rows: 2, countText: '6 x 500mL' },
    '12_pack': { cols: 4, rows: 3, countText: '12 x 500mL' },
    '18_pack': { cols: 6, rows: 3, countText: '18 x 500mL' }
  };
  const grid = LAYOUTS[packLayout] || LAYOUTS['12_pack'];

  const S = scaleVal;
  const rBottle = 0.036 * S;
  const rNeck = 0.0135 * S;
  const rCap = 0.0155 * S;
  const pitch = 0.082 * S;
  const wallT = 0.018 * S;
  const innerMargin = 0.010 * S;
  const innerW = grid.cols * pitch + innerMargin * 2;
  const innerD = grid.rows * pitch + innerMargin * 2;
  const caseW = innerW + wallT * 2;
  const caseD = innerD + wallT * 2;
  const floorT = 0.016 * S;
  const trayH = 0.095 * S;
  const bottleH = 0.212 * S;
  const capH = 0.020 * S;
  const totalBottleH = bottleH + capH;
  const caseH = floorT + totalBottleH + 0.008 * S;

  const L = strictLayout({
    S, cols: grid.cols, rows: grid.rows, rBottle, rNeck, rCap, pitch,
    wallT, innerMargin, innerW, innerD, caseW, caseD,
    floorT, trayH, bottleH, capH, totalBottleH, caseH
  });

  const matTray = makeMat('mat_tray_cardboard', 'wood_natural', {
    color: pal.tray, roughness: 0.86, metalness: 0.0, microKind: 'cork', aoMode: 'warm'
  });
  const matTrayInner = makeMat('mat_tray_inner', 'secondary_trim', {
    color: pal.inner, roughness: 0.80, metalness: 0.0, aoMode: 'warm'
  });
  const matLabel = makeMat('mat_bottle_label', 'primary_surface', {
    color: pal.label, roughness: 0.56, metalness: 0.02
  });
  const matCap = makeMat('mat_bottle_cap', 'cloth_accent', {
    color: capHex, roughness: 0.34, metalness: 0.04
  });
  const matFoil = makeMat('mat_foil_trim', 'metal_hardware', {
    color: pal.foil, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWater = makeMat('mat_water_liquid', 'emissive_core', {
    color: pal.water, roughness: 0.10, metalness: 0.06,
    emissive: pal.water, emissiveIntensity: nightMode ? 0.32 : 0.06,
    dayEmissive: pal.water, dayEmissiveIntensity: 0.06,
    nightEmissive: pal.water, nightEmissiveIntensity: 0.32
  });
  const matFreshLed = makeMat('mat_fresh_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matPet = makeMat('mat_bottle_pet', 'glass_clear', {
    color: '#DCF4FF', roughness: 0.08, metalness: 0.10,
    transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false,
    renderOrder: 2, transparentLayer: 'inner'
  });
  const matShrinkWrap = makeMat('mat_shrink_wrap', 'glass_clear', {
    color: '#F2FAFF', roughness: 0.14, metalness: 0.06,
    transparent: true, opacity: 0.22, side: THREE.FrontSide, depthWrite: false,
    renderOrder: 4, transparentLayer: 'outer'
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alpine_spring;
    const cHex = rHex(applied.accentColor, p.cap);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tray_cardboard) matByName.mat_tray_cardboard.color.set(p.tray);
    if (matByName.mat_tray_inner) matByName.mat_tray_inner.color.set(p.inner);
    if (matByName.mat_bottle_label) matByName.mat_bottle_label.color.set(p.label);
    if (matByName.mat_bottle_cap) matByName.mat_bottle_cap.color.set(cHex);
    if (matByName.mat_foil_trim) matByName.mat_foil_trim.color.set(p.foil);
    if (matByName.mat_water_liquid) {
      matByName.mat_water_liquid.color.set(p.water);
      setDayEmissive(matByName.mat_water_liquid, p.water, 0.06);
      setNightEmissive(matByName.mat_water_liquid, p.water, 0.32);
    }
    if (matByName.mat_fresh_led) {
      matByName.mat_fresh_led.color.set(gHex);
      setDayEmissive(matByName.mat_fresh_led, gHex, 0.16);
      setNightEmissive(matByName.mat_fresh_led, gHex, 1.35);
    }
  });

  const trayGeo = makeRecessedPanel(
    L.caseW, L.trayH, L.caseD, L.wallT, L.trayH - L.floorT, 0.008 * S, { upAxis: '+y' }
  );
  const trayMesh = markNamedPart(makeMesh('water_case_tray', trayGeo, matTray));
  trayMesh.position.set(0, L.trayH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, L.trayH + 0.006 * S, 0.030 * S, 0.006 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const corner = makeMesh(`tray_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matTrayInner);
      corner.position.set(
        sx * (L.caseW * 0.5 - 0.011 * S),
        L.trayH * 0.5 + 0.003 * S,
        sz * (L.caseD * 0.5 - 0.011 * S)
      );
      animGroup.add(corner);
    }
  }
  cornerGeo.dispose();

  for (const sx of [-1, 1]) {
    const gripGeo = makeRecessedPanel(0.012 * S, 0.034 * S, 0.092 * S, 0.007 * S, 0.007 * S, 0.003 * S, {
      upAxis: sx > 0 ? '+x' : '-x'
    });
    const grip = makeMesh(`tray_side_grip_${sx > 0 ? 'l' : 'r'}`, gripGeo, matTrayInner);
    grip.position.set(sx * (L.caseW * 0.5 + 0.004 * S), L.trayH * 0.56, 0);
    animGroup.add(grip);
    gripGeo.dispose();
  }

  const divH_X = L.trayH * 0.70;
  const divH_Z = L.trayH * 0.64;
  const xDivGeo = makeRoundedBox(L.innerW - 0.008 * S, divH_X, 0.004 * S, 0.0015 * S, 1, 2.4);
  for (let r = 1; r < L.rows; r++) {
    const dz = ((r - L.rows * 0.5) * L.pitch);
    const divX = makeMesh(`tray_divider_x_${r}`, xDivGeo, matTrayInner);
    divX.position.set(0, L.floorT + divH_X * 0.5 - 0.002 * S, dz);
    animGroup.add(divX);
  }
  xDivGeo.dispose();

  const zDivGeo = makeRoundedBox(0.004 * S, divH_Z, L.innerD - 0.008 * S, 0.0015 * S, 1, 2.4);
  for (let c = 1; c < L.cols; c++) {
    const dx = ((c - L.cols * 0.5) * L.pitch);
    const divZ = makeMesh(`tray_divider_z_${c}`, zDivGeo, matTrayInner);
    divZ.position.set(dx, L.floorT + divH_Z * 0.5 - 0.002 * S, 0);
    animGroup.add(divZ);
  }
  zDivGeo.dispose();

  const ledBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.018 * S, 0.008 * S, 0.003 * S, 1, 2.6));
  const ledBezel = makeMesh('tray_chilled_badge_bezel', ledBezelGeo, matFoil);
  ledBezel.position.set(L.caseW * 0.5 - 0.056 * S, L.trayH * 0.74, L.caseD * 0.5 + 0.003 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledStripGeo = makeRoundedBox(0.032 * S, 0.008 * S, 0.006 * S, 0.002 * S, 1, 2.4);
  const ledStrip = markNamedPart(makeMesh('tray_chilled_indicator', ledStripGeo, matFreshLed, false));
  ledStrip.position.set(L.caseW * 0.5 - 0.056 * S, L.trayH * 0.74, L.caseD * 0.5 + 0.0065 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_case_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.label;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = capHex;
    ctx2d.fillRect(0, 0, w, h * 0.28);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.brand, w * 0.5, h * 0.15, w - 36);
    ctx2d.fillStyle = '#1E293B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText(grid.countText, w * 0.34, h * 0.62, w * 0.52);
    ctx2d.fillStyle = capHex;
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText(pal.sub, w * 0.34, h * 0.82, w * 0.52);
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.78, h * 0.40);
    ctx2d.quadraticCurveTo(w * 0.90, h * 0.68, w * 0.78, h * 0.86);
    ctx2d.quadraticCurveTo(w * 0.66, h * 0.68, w * 0.78, h * 0.40);
    ctx2d.fill();
  }, { width: 512, height: 192, roughness: 0.48, metalness: 0.04 });

  mountSurfaceDecal('case_front_label', trayMesh, matFrontDecal, [L.caseW * 0.64, L.trayH * 0.68], {
    face: '+z',
    offsetUV: [-0.020 * S, -0.004 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matBackDecal = makeCanvasDecal('mat_case_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E293B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1E293B';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NUTRITION FACTS', 24, 34, w * 0.50);
    ctx2d.font = '16px sans-serif';
    ctx2d.fillText('0 CALORIES | PURE H2O', 24, 68, w * 0.50);
    ctx2d.fillText('RECYCLABLE PET-1', 24, 96, w * 0.50);
    for (let b = 0; b < 18; b++) {
      ctx2d.fillRect(w * 0.60 + b * 10, 26, (b % 3 === 0 ? 6 : 3), h - 52);
    }
  }, { width: 512, height: 160, roughness: 0.52, metalness: 0.02 });

  mountSurfaceDecal('case_back_barcode', trayMesh, matBackDecal, [L.caseW * 0.66, L.trayH * 0.62], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const petGeo = makeLatheProfile([
    [0, 0],
    [L.rBottle * 0.86, 0],
    [L.rBottle, 0.014 * S],
    [L.rBottle, 0.044 * S],
    [L.rBottle * 0.93, 0.056 * S],
    [L.rBottle, 0.068 * S],
    [L.rBottle, 0.118 * S],
    [L.rBottle * 0.94, 0.132 * S],
    [L.rBottle * 0.96, 0.148 * S],
    [L.rBottle * 0.72, 0.176 * S],
    [L.rNeck * 1.12, 0.194 * S],
    [L.rNeck, 0.198 * S],
    [L.rNeck, L.bottleH],
    [0, L.bottleH]
  ], 12);

  const waterGeo = makeLatheProfile([
    [0, 0.014 * S],
    [L.rBottle * 0.80, 0.014 * S],
    [L.rBottle * 0.85, 0.048 * S],
    [L.rBottle * 0.85, 0.140 * S],
    [L.rBottle * 0.76, 0.162 * S],
    [0, 0.162 * S]
  ], 10);

  const labelGeo = makeLatheProfile([
    [L.rBottle + 0.0020 * S, 0.064 * S],
    [L.rBottle + 0.0022 * S, 0.066 * S],
    [L.rBottle + 0.0022 * S, 0.120 * S],
    [L.rBottle + 0.0020 * S, 0.122 * S]
  ], 12);

  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.bottleH - 0.006 * S],
    [L.rCap * 1.06, L.bottleH - 0.006 * S],
    [L.rCap * 1.06, L.bottleH - 0.001 * S],
    [L.rCap, L.bottleH],
    [L.rCap, L.bottleH + L.capH - 0.004 * S],
    [L.rCap * 0.88, L.bottleH + L.capH],
    [0, L.bottleH + L.capH]
  ], 10));

  const sealGeo = new THREE.CylinderGeometry(L.rCap * 0.54, L.rCap * 0.54, 0.0025 * S, 8);
  const bottleY = L.floorT - 0.001 * S;
  let bIdx = 0;

  for (let r = 0; r < L.rows; r++) {
    for (let c = 0; c < L.cols; c++) {
      bIdx++;
      const bx = (c - (L.cols - 1) * 0.5) * L.pitch;
      const bz = (r - (L.rows - 1) * 0.5) * L.pitch;
      const yaw = (rand() - 0.5) * 0.7;

      const waterMesh = makeMesh(`bottle_water_${bIdx}`, waterGeo, matWater, false);
      waterMesh.position.set(bx, bottleY, bz);
      animGroup.add(waterMesh);

      const petMesh = makeMesh(`bottle_pet_${bIdx}`, petGeo, matPet, false);
      petMesh.position.set(bx, bottleY, bz);
      petMesh.rotation.y = yaw;
      animGroup.add(petMesh);

      const lblMesh = makeMesh(`bottle_label_${bIdx}`, labelGeo, matLabel);
      lblMesh.position.set(bx, bottleY, bz);
      lblMesh.rotation.y = yaw;
      animGroup.add(lblMesh);

      const capMesh = makeMesh(`bottle_cap_${bIdx}`, capGeo, matCap);
      capMesh.position.set(bx, bottleY, bz);
      animGroup.add(capMesh);

      const sealMesh = makeMesh(`bottle_seal_${bIdx}`, sealGeo, matFoil);
      sealMesh.position.set(bx, bottleY + L.bottleH + L.capH + 0.0012 * S, bz);
      animGroup.add(sealMesh);
    }
  }
  petGeo.dispose(); waterGeo.dispose(); labelGeo.dispose(); capGeo.dispose(); sealGeo.dispose();

  if (hasShrinkWrap) {
    const wrapW = L.caseW + 0.014 * S;
    const wrapH = L.caseH + 0.008 * S;
    const wrapD = L.caseD + 0.014 * S;
    const wrapGeo = makeRoundedBox(wrapW, wrapH, wrapD, 0.022 * S, 2, 2.3);
    const wrapMesh = markNamedPart(makeMesh('case_shrink_wrap', wrapGeo, matShrinkWrap, false));
    wrapMesh.position.set(0, wrapH * 0.5 + 0.004 * S, 0);
    animGroup.add(wrapMesh);
    wrapGeo.dispose();

    const seamGeo = makeRoundedBox(L.caseW - 0.05 * S, 0.004 * S, 0.010 * S, 0.002 * S, 1, 2.4);
    const topSeam = makeMesh('wrap_top_seam', seamGeo, matFoil);
    topSeam.position.set(0, wrapH + 0.006 * S, 0);
    animGroup.add(topSeam);
    seamGeo.dispose();

    for (const sx of [-1, 1]) {
      const ovalPts = [];
      for (let k = 0; k < 12; k++) {
        const a = (k / 12) * Math.PI * 2;
        ovalPts.push([
          sx * (wrapW * 0.5 + 0.002 * S),
          L.caseH * 0.56 + Math.sin(a) * 0.048 * S,
          Math.cos(a) * (L.caseD * 0.24)
        ]);
      }
      const bullseyeGeo = makeTaperedTube(ovalPts, 0.0035 * S, 16, 6, { closed: true, profile: 'round' });
      animGroup.add(makeMesh(`wrap_side_bullseye_${sx > 0 ? 'l' : 'r'}`, bullseyeGeo, matFoil));
      bullseyeGeo.dispose();
    }
  }

  if (hasCarryHandle) {
    const anchorX = L.caseW * 0.5 + (hasShrinkWrap ? 0.009 * S : 0.001 * S);
    const anchorY = L.caseH * 0.72;
    const archPeakY = L.caseH + (hasShrinkWrap ? 0.058 * S : 0.052 * S);

    const anchorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.036 * S, 0.046 * S, 0.004 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
      const anchor = makeMesh(`handle_anchor_${sx > 0 ? 'l' : 'r'}`, anchorGeo, matCap);
      anchor.position.set(sx * anchorX, anchorY, 0);
      animGroup.add(anchor);
    }
    anchorGeo.dispose();

    const strapPts = [
      [-anchorX, anchorY, 0],
      [-anchorX * 0.92, L.caseH + 0.022 * S, 0],
      [-anchorX * 0.42, archPeakY, 0],
      [0, archPeakY + 0.006 * S, 0],
      [anchorX * 0.42, archPeakY, 0],
      [anchorX * 0.92, L.caseH + 0.022 * S, 0],
      [anchorX, anchorY, 0]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.011 * S, 18, 6, {
      profile: 'strap', aspect: 0.35, normalHint: [0, 1, 0]
    });
    animGroup.add(markNamedPart(makeMesh('case_carry_strap', strapGeo, matCap)));
    strapGeo.dispose();

    const gripPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.018 * S, 0.030 * S, 0.006 * S, 1, 2.6));
    const gripPad = makeMesh('case_carry_grip_pad', gripPadGeo, matFoil);
    gripPad.position.set(0, archPeakY + 0.006 * S, 0);
    animGroup.add(gripPad);
    gripPadGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.caseH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', animGroup, [0, L.caseH + (hasShrinkWrap ? 0.012 * S : 0.004 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_water_case_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}