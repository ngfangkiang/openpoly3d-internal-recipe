// Asset: plastic_laundry_basket | Pack: interior | OpenPoly3D V1.0 Recipe
// Ventilated molded polypropylene hamper with hinged lid, soft-grip handles & folded laundry pile
// Rig: hinge_mechanism (lid_pivot at upper-rear rim) | Sockets: interior_socket, top_stack

export const meta = {
  id: 'plastic_laundry_basket',
  name: 'Plastic Laundry Basket',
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
  affordances: ['placeable_floor', 'openable_container', 'household_storage', 'customizable_colorway'],
  sceneTags: ['laundry', 'basket', 'hamper', 'plastic', 'interior', 'household', 'storage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow hamper cavity for laundry items or small household props',
    top_stack: 'Top center of hinged lid for stacking folded towels or detergent bottles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'nordic_cream',
      options: ['nordic_cream', 'sky_pastel', 'sage_mint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    basketHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.42,
      max: 0.72,
      step: 0.05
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
      label: 'Nordic Cream Hamper',
      values: { colorway: 'nordic_cream', accentColor: '', basketHeight: 0.56, hasLaundryPile: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Basket',
      values: { colorway: 'sky_pastel', accentColor: '', basketHeight: 0.42, hasLaundryPile: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Open Family Hamper',
      values: { colorway: 'sage_mint', accentColor: '', basketHeight: 0.72, hasLaundryPile: true, openAmount: 0.7, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Smart Freshness Mode',
      values: { colorway: 'sky_pastel', accentColor: '#00E5FF', basketHeight: 0.60, hasLaundryPile: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Low Wide Empty Tub',
      values: { colorway: 'sage_mint', accentColor: '#FF9E2C', basketHeight: 0.48, hasLaundryPile: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'front_load_washing_machine',
    'folding_ironing_board',
    'laundry_detergent_bottle',
    'wooden_drying_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['nordic_cream', 'sky_pastel', 'sage_mint'], 'nordic_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const basketHeight = clamp(options.basketHeight, 0.42, 0.72, 0.56);
  const hasLaundryPile = options.hasLaundryPile !== undefined ? Boolean(options.hasLaundryPile) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, basketHeight, hasLaundryPile, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const PALETTES = {
    nordic_cream: {
      plastic: '#F2ECE1', trim: '#D8C7B2', rubber: '#58606B', hardware: '#B8C4D0',
      ventDark: '#474C54', clothA: '#4E7AA8', clothB: '#E59A6E', clothC: '#F7F3EA', led: '#00E5FF'
    },
    sky_pastel: {
      plastic: '#CFE3F2', trim: '#7AA7CC', rubber: '#3E5063', hardware: '#C4CFD9',
      ventDark: '#394B5C', clothA: '#F5EFE6', clothB: '#D96B78', clothC: '#F2C96B', led: '#00E5FF'
    },
    sage_mint: {
      plastic: '#C9DDD0', trim: '#6E9B80', rubber: '#3D4D45', hardware: '#C0CAC4',
      ventDark: '#384740', clothA: '#F4EDE2', clothB: '#D48A5A', clothC: '#587CA3', led: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.nordic_cream;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const bodyW = 0.46 * S;
  const bodyD = 0.36 * S;
  const footH = 0.024 * S;
  const bodyH = basketHeight * S - footH;
  const wallT = 0.028 * S;
  const rimH = 0.036 * S;
  const rimOverhang = 0.018 * S;
  const lidW = bodyW + rimOverhang * 1.8;
  const lidD = bodyD + rimOverhang * 1.8;
  const lidThick = 0.028 * S;
  const lidHingeY = footH + bodyH + rimH * 0.45;
  const lidHingeZ = -(bodyD * 0.5 + rimOverhang * 0.6);
  const cavityFloorY = footH + bodyH * 0.14;
  const L = strictLayout({
    S, bodyW, bodyD, footH, bodyH, wallT, rimH, rimOverhang,
    lidW, lidD, lidThick, lidHingeY, lidHingeZ, cavityFloorY
  });

  const matPlastic = makeMat('mat_basket_plastic', 'primary_surface', {
    color: pal.plastic, roughness: 0.42, metalness: 0.02,
    microKind: 'woven_basket', normalScale: 0.35, weathering: 'none'
  });
  const matTrim = makeMat('mat_basket_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.34, metalness: 0.04, weathering: 'none'
  });
  const matRubber = makeMat('mat_basket_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.0, microKind: 'rubber'
  });
  const matHardware = makeMat('mat_basket_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
  });
  const matVentDark = makeMat('mat_basket_vent', 'secondary_trim', {
    color: pal.ventDark, roughness: 0.78, metalness: 0.02
  });
  const matClothA = makeMat('mat_laundry_cloth_a', 'cloth_accent', {
    color: pal.clothA, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matClothB = makeMat('mat_laundry_cloth_b', 'cloth_accent', {
    color: pal.clothB, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matClothC = makeMat('mat_laundry_cloth_c', 'cloth_accent', {
    color: pal.clothC, roughness: 0.85, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matLed = makeMat('mat_basket_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.20,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.nordic_cream;
    const g = rHex(applied.accentColor, p.led);
    if (matByName.mat_basket_plastic) matByName.mat_basket_plastic.color.set(p.plastic);
    if (matByName.mat_basket_trim) matByName.mat_basket_trim.color.set(p.trim);
    if (matByName.mat_basket_rubber) matByName.mat_basket_rubber.color.set(p.rubber);
    if (matByName.mat_basket_hardware) matByName.mat_basket_hardware.color.set(p.hardware);
    if (matByName.mat_basket_vent) matByName.mat_basket_vent.color.set(p.ventDark);
    if (matByName.mat_laundry_cloth_a) matByName.mat_laundry_cloth_a.color.set(p.clothA);
    if (matByName.mat_laundry_cloth_b) matByName.mat_laundry_cloth_b.color.set(p.clothB);
    if (matByName.mat_laundry_cloth_c) matByName.mat_laundry_cloth_c.color.set(p.clothC);
    if (matByName.mat_basket_led) {
      matByName.mat_basket_led.color.set(g);
      setDayEmissive(matByName.mat_basket_led, g, 0.20);
      setNightEmissive(matByName.mat_basket_led, g, 1.45);
    }
  });

  // Base plinth & 4 rubber non-slip feet
  const plinthGeo = makeRoundedBox(L.bodyW * 0.94, L.footH * 0.9, L.bodyD * 0.94, 0.012 * S, 2, smooth);
  const plinthMesh = markNamedPart(makeMesh('basket_base_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH * 0.65, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footPadGeo = makeRoundedBox(0.068 * S, L.footH * 0.85, 0.068 * S, 0.010 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`basket_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footPadGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.065 * S), L.footH * 0.425, sz * (L.bodyD * 0.5 - 0.065 * S));
      animGroup.add(foot);
    }
  }
  footPadGeo.dispose();

  // Main hollow tub body (upward-opening recessed cavity)
  const tubGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallT, L.bodyH * 0.86, 0.018 * S, { upAxis: '+y' });
  const tubMesh = markNamedPart(makeMesh('basket_tub_body', tubGeo, matPlastic));
  tubMesh.position.set(0, L.footH + L.bodyH * 0.5, 0);
  animGroup.add(tubMesh);
  tubGeo.dispose();

  // Molded horizontal collar rim (4 perimeter rails stepped clear of tub)
  const rimY = L.footH + L.bodyH - L.rimH * 0.15;
  const rimFrontBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + L.rimOverhang * 2.0, L.rimH, L.wallT + L.rimOverhang, 0.012 * S, 2, smooth));
  for (const [tag, sz] of [['front', 1], ['back', -1]]) {
    const rail = markNamedPart(makeMesh(`basket_rim_${tag}`, rimFrontBackGeo, matTrim));
    rail.position.set(0, rimY, sz * (L.bodyD * 0.5 + L.rimOverhang * 0.25));
    animGroup.add(rail);
  }
  rimFrontBackGeo.dispose();

  const rimSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallT + L.rimOverhang, L.rimH * 0.96, L.bodyD - L.wallT * 0.4, 0.011 * S, 2, smooth));
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const rail = markNamedPart(makeMesh(`basket_rim_${tag}`, rimSideGeo, matTrim));
    rail.position.set(sx * (L.bodyW * 0.5 + L.rimOverhang * 0.25), rimY, 0);
    animGroup.add(rail);
  }
  rimSideGeo.dispose();

  // Ventilation slot arrays on Front (+Z), Back (-Z), and Sides (+X/-X)
  const ventRows = L.bodyH > 0.58 * S ? 4 : 3;
  const ventSpanY = L.bodyH * 0.56;
  const ventStartY = L.footH + L.bodyH * 0.22;
  const frontSlotGeo = makeRoundedBox(0.068 * S, 0.022 * S, 0.010 * S, 0.005 * S, 1, 2.4);
  const sideSlotGeo = makeRoundedBox(0.010 * S, 0.022 * S, 0.056 * S, 0.005 * S, 1, 2.4);
  const ribHGeo = makeRoundedBox(L.bodyW * 0.84, 0.010 * S, 0.009 * S, 0.003 * S, 1, 2.4);

  for (let r = 0; r < ventRows; r++) {
    const vy = ventStartY + (ventRows > 1 ? (r / (ventRows - 1)) * ventSpanY : ventSpanY * 0.5);
    for (const [faceTag, sz] of [['f', 1], ['b', -1]]) {
      for (const [colIdx, cx] of [[1, -0.115 * S], [2, 0], [3, 0.115 * S]]) {
        const slot = makeMesh(`basket_vent_${faceTag}_${r}_${colIdx}`, frontSlotGeo, matVentDark, false);
        slot.position.set(cx, vy, sz * (L.bodyD * 0.5 + 0.003 * S));
        animGroup.add(slot);
      }
      if (r < ventRows - 1) {
        const rib = makeMesh(`basket_rib_${faceTag}_${r}`, ribHGeo, matTrim, false);
        rib.position.set(0, vy + ventSpanY / (ventRows - 1) * 0.5, sz * (L.bodyD * 0.5 + 0.004 * S));
        animGroup.add(rib);
      }
    }
    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      for (const [colIdx, cz] of [[1, -0.068 * S], [2, 0.068 * S]]) {
        const slot = makeMesh(`basket_vent_${sideTag}_${r}_${colIdx}`, sideSlotGeo, matVentDark, false);
        slot.position.set(sx * (L.bodyW * 0.5 + 0.003 * S), vy, cz);
        animGroup.add(slot);
      }
    }
  }
  frontSlotGeo.dispose();
  sideSlotGeo.dispose();
  ribHGeo.dispose();

  // Rear vertical stiffening spine for back-3/4 visual richness
  const rearSpineGeo = makeRoundedBox(0.032 * S, L.bodyH * 0.78, 0.014 * S, 0.006 * S, 1, 2.5);
  const rearSpine = markNamedPart(makeMesh('basket_rear_spine', rearSpineGeo, matTrim));
  rearSpine.position.set(0, L.footH + L.bodyH * 0.48, -(L.bodyD * 0.5 + 0.005 * S));
  animGroup.add(rearSpine);
  rearSpineGeo.dispose();

  // Ergonomic side carry handles with rubberized grips (+X and -X)
  const handleY = L.footH + L.bodyH * 0.78;
  const rGrip = 0.011 * S;
  const bossGeo = makeRoundedBox(0.024 * S, 0.032 * S, 0.032 * S, 0.008 * S, 1, 2.4);
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const baseX = sx * (L.bodyW * 0.5);
    const outX = sx * (L.bodyW * 0.5 + 0.044 * S);
    const archPts = [
      [baseX - sx * 0.012 * S, handleY, -0.072 * S],
      [outX, handleY + 0.008 * S, -0.056 * S],
      [outX + sx * 0.006 * S, handleY + 0.012 * S, 0],
      [outX, handleY + 0.008 * S, 0.056 * S],
      [baseX - sx * 0.012 * S, handleY, 0.072 * S]
    ];
    const handleGeo = makeTaperedTube(archPts, rGrip, 14, 8, { profile: 'round', capEnds: true });
    const handleMesh = markNamedPart(makeMesh(`basket_handle_${tag}`, handleGeo, matTrim));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const gripPts = [
      [outX + sx * 0.003 * S, handleY + 0.010 * S, -0.040 * S],
      [outX + sx * 0.006 * S, handleY + 0.012 * S, 0],
      [outX + sx * 0.003 * S, handleY + 0.010 * S, 0.040 * S]
    ];
    const gripGeo = makeTaperedTube(gripPts, rGrip * 1.32, 8, 8, { profile: 'round', capEnds: true });
    const gripMesh = makeMesh(`basket_handle_grip_${tag}`, gripGeo, matRubber);
    animGroup.add(gripMesh);
    gripGeo.dispose();

    for (const [bTag, bz] of [['f', 0.072 * S], ['b', -0.072 * S]]) {
      const boss = makeMesh(`basket_handle_boss_${tag}_${bTag}`, bossGeo, matTrim);
      boss.position.set(baseX + sx * 0.004 * S, handleY, bz);
      animGroup.add(boss);
    }
  }
  bossGeo.dispose();

  // Front molded emblem badge + crisp canvas decal + smart freshness LED pill
  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.052 * S, 0.014 * S, 0.007 * S, 1, 2.5));
  const badgeMesh = markNamedPart(makeMesh('basket_front_badge', badgeGeo, matHardware));
  mountOnBounds(badgeMesh, tubMesh, '+z', 0.002 * S, [0, L.bodyH * 0.34, 0], animGroup);
  badgeGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_basket_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3440';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8C7B2';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2ECE1';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LAUNDRY', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.15 });
  mountSurfaceDecal('basket_front_label', badgeMesh, matBadgeDecal, [0.128 * S, 0.040 * S], {
    face: '+z', surfaceOffset: 0.003 * S, parent: animGroup
  });

  const ledPillGeo = makeRoundedBox(0.028 * S, 0.009 * S, 0.008 * S, 0.004 * S, 1, 2.4);
  const ledPill = markNamedPart(makeMesh('basket_fresh_led', ledPillGeo, matLed, false));
  ledPill.position.set(0, rimY, L.bodyD * 0.5 + L.rimOverhang * 0.82);
  animGroup.add(ledPill);
  ledPillGeo.dispose();

  // Interior folded laundry pile (strictly below closed lid plane)
  if (hasLaundryPile) {
    const innerW = L.bodyW - L.wallT * 2.5;
    const innerD = L.bodyD - L.wallT * 2.5;
    const maxPileTopY = L.lidHingeY - 0.028 * S;
    const availH = Math.max(0.14 * S, maxPileTopY - L.cavityFloorY);

    const towel1H = availH * 0.34;
    const towel1Geo = makeRoundedBox(innerW * 0.90, towel1H, innerD * 0.86, 0.026 * S, 2, 2.2);
    const towel1 = markNamedPart(makeMesh('laundry_towel_bottom', towel1Geo, matClothA));
    towel1.position.set(-0.008 * S, L.cavityFloorY + towel1H * 0.5, 0.005 * S);
    towel1.rotation.set((rand() - 0.5) * 0.04, 0.06, (rand() - 0.5) * 0.04);
    animGroup.add(towel1);
    towel1Geo.dispose();

    const towel2H = availH * 0.32;
    const towel2Geo = makeRoundedBox(innerW * 0.82, towel2H, innerD * 0.78, 0.028 * S, 2, 2.15);
    const towel2 = markNamedPart(makeMesh('laundry_towel_mid', towel2Geo, matClothB));
    towel2.position.set(0.012 * S, L.cavityFloorY + towel1H + towel2H * 0.46, -0.008 * S);
    towel2.rotation.set((rand() - 0.5) * 0.05, -0.10, (rand() - 0.5) * 0.05);
    animGroup.add(towel2);
    towel2Geo.dispose();

    const sweaterGeo = makeSmoothBlob(innerW * 0.32, {
      wSeg: 12, hSeg: 9, amp: 0.09, freq: 2.6, scaleX: 1.25, scaleY: 0.42, scaleZ: 0.92, seed: 19
    });
    const sweater = markNamedPart(makeMesh('laundry_folded_sweater', sweaterGeo, matClothC));
    sweater.position.set(-0.022 * S, L.cavityFloorY + towel1H + towel2H + availH * 0.14, 0.010 * S);
    sweater.rotation.set(0.05, 0.18, -0.04);
    animGroup.add(sweater);
    sweaterGeo.dispose();

    const rolledSockGeo = makeTaperedTube(
      [[-0.045 * S, 0, 0], [0, 0.012 * S, 0.012 * S], [0.048 * S, 0.004 * S, -0.008 * S]],
      [0.024 * S, 0.028 * S, 0.022 * S], 10, 8, { profile: 'round', capEnds: true }
    );
    const rolledSock = makeMesh('laundry_rolled_garment', rolledSockGeo, matClothA);
    rolledSock.position.set(innerW * 0.24, L.cavityFloorY + towel1H + towel2H + availH * 0.12, -innerD * 0.14);
    rolledSock.rotation.set(0.12, -0.35, 0.08);
    animGroup.add(rolledSock);
    rolledSockGeo.dispose();
  }

  // Rear barrel-hinge knuckles bridging tub rim & lid_pivot
  const rPin = 0.011 * S;
  const hingeKnuckleGeo = new THREE.CylinderGeometry(rPin, rPin, 0.056 * S, 10);
  hingeKnuckleGeo.rotateZ(Math.PI * 0.5);
  for (const [hTag, hx] of [['l', L.bodyW * 0.32], ['r', -L.bodyW * 0.32]]) {
    const knuckle = makeMesh(`basket_hinge_knuckle_${hTag}`, hingeKnuckleGeo, matHardware);
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // Hinged flip-top lid (Zeroed Rest Pose on lid_pivot; preview angle in lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-102, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeRecessedPanel(L.lidW, L.lidThick, L.lidD, 0.036 * S, L.lidThick * 0.36, 0.010 * S, { upAxis: '+y' });
  const lidMesh = markNamedPart(makeMesh('basket_lid_panel', lidGeo, matPlastic));
  lidMesh.position.set(0, L.lidThick * 0.5, L.lidD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Lid ventilation slots for top-down detail
  const lidSlotGeo = makeRoundedBox(0.086 * S, 0.008 * S, 0.020 * S, 0.004 * S, 1, 2.4);
  for (const [rowIdx, lz] of [[1, L.lidD * 0.34], [2, L.lidD * 0.66]]) {
    for (const [colIdx, lx] of [[1, -0.095 * S], [2, 0.095 * S]]) {
      const lSlot = makeMesh(`basket_lid_vent_${rowIdx}_${colIdx}`, lidSlotGeo, matVentDark, false);
      lSlot.position.set(lx, L.lidThick * 0.72, lz);
      lidOffset.add(lSlot);
    }
  }
  lidSlotGeo.dispose();

  // Front thumb-lift latch tab on lid
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.020 * S, 0.034 * S, 0.007 * S, 1, 2.5));
  const latchMesh = markNamedPart(makeMesh('basket_lid_latch', latchGeo, matTrim));
  latchMesh.position.set(0, L.lidThick * 0.38, L.lidD + 0.012 * S);
  lidOffset.add(latchMesh);
  latchGeo.dispose();

  // Top-down care-icon graphic decal in center of lid
  const matLidDecal = makeCanvasDecal('mat_basket_lid_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E7782';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#58606B';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('30°C', w * 0.5, h * 0.52, w * 0.64);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.38, metalness: 0.05 });
  mountSurfaceDecal('basket_lid_care_icon', lidMesh, matLidDecal, [0.088 * S, 0.088 * S], {
    face: '+y', shape: 'circle', surfaceOffset: 0.004 * S, parent: lidOffset
  });

  // Standard sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, L.footH + L.bodyH * 0.52, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick, L.lidD * 0.5], [0, 0, 0], {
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