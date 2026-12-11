// Asset: steel_tray | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'steel_tray',
  name: 'Stainless Steel Serving Tray',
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
  affordances: ['collectible_pickup', 'placeable_floor', 'serving_platter', 'customizable_colorway'],
  sceneTags: ['tray', 'steel', 'kitchen', 'cafeteria', 'food', 'metal', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Primary pickup anchor at tray geometric center',
    slot_1: 'Primary recessed bay for main dish, bowl, or tool kit',
    slot_2: 'Rear-right bay for cup, mug, or side container',
    slot_3: 'Front-right bay for condiments, utensils, or small pickup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'clinical_chrome', 'matte_gunmetal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trayWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.50,
      min: 0.36,
      max: 0.62,
      step: 0.02
    },
    hasHandles: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDividers: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Brushed Cafeteria Tray',
      values: { colorway: 'brushed_steel', accentColor: '', trayWidth: 0.50, hasHandles: true, hasDividers: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Chrome Platter',
      values: { colorway: 'clinical_chrome', accentColor: '', trayWidth: 0.36, hasHandles: false, hasDividers: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Banquet Steel Tray',
      values: { colorway: 'brushed_steel', accentColor: '', trayWidth: 0.62, hasHandles: true, hasDividers: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Gunmetal Service Tray',
      values: { colorway: 'matte_gunmetal', accentColor: '#00E5FF', trayWidth: 0.52, hasHandles: true, hasDividers: false, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Handleless Divided Tray',
      values: { colorway: 'clinical_chrome', accentColor: '#FF9E2C', trayWidth: 0.44, hasHandles: false, hasDividers: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'ceramic_soup_bowl',
    'stainless_cutlery_set',
    'insulated_coffee_mug',
    'cafeteria_bento_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'clinical_chrome', 'matte_gunmetal'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trayWidth = clamp(options.trayWidth, 0.36, 0.62, 0.50);
  const hasHandles = options.hasHandles !== undefined ? Boolean(options.hasHandles) : true;
  const hasDividers = options.hasDividers !== undefined ? Boolean(options.hasDividers) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, trayWidth, hasHandles, hasDividers, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    brushed_steel: {
      steel: '#B8C4D0',
      rim: '#D2DCE6',
      rubber: '#3A414A',
      badge: '#4D5663',
      accent: '#2F6FD6'
    },
    clinical_chrome: {
      steel: '#CDD7E2',
      rim: '#E4ECF4',
      rubber: '#2E5B73',
      badge: '#3E4C5C',
      accent: '#00B8D9'
    },
    matte_gunmetal: {
      steel: '#5A6370',
      rim: '#8A95A5',
      rubber: '#2B3038',
      badge: '#39404A',
      accent: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const accentHex = resolveHex(accentColor, pal.accent);

  const w = trayWidth * S;
  const d = trayWidth * 0.70 * S;
  const bodyH = 0.044 * S;
  const footH = 0.010 * S;
  const bodyBotY = footH - 0.002 * S;
  const bodyTopY = bodyBotY + bodyH;
  const rimW = 0.024 * S;
  const recessDepth = bodyH * 0.68;
  const cavityFloorY = bodyTopY - recessDepth;
  const innerW = w - rimW * 2;
  const innerD = d - rimW * 2;
  const linerThick = 0.006 * S;
  const linerTopY = cavityFloorY + 0.004 * S;
  const cornerCapSize = 0.044 * S;
  const lipThick = 0.016 * S;
  const lipHeight = 0.014 * S;
  const badgeW = Math.min(0.115 * S, innerW * 0.36);
  const badgeH = 0.024 * S;

  const L = strictLayout({
    S, w, d, bodyH, footH, bodyBotY, bodyTopY, rimW, recessDepth,
    cavityFloorY, innerW, innerD, linerThick, linerTopY,
    cornerCapSize, lipThick, lipHeight, badgeW, badgeH
  });

  const matSteel = makeMat('mat_tray_steel', 'primary_surface', {
    color: pal.steel,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matRim = makeMat('mat_tray_rim', 'metal_hardware', {
    color: pal.rim,
    roughness: 0.18,
    metalness: 0.58,
    hdrMetalness: 0.94
  });
  const matRubber = makeMat('mat_tray_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.84,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matBadge = makeMat('mat_tray_badge', 'metal_hardware', {
    color: pal.badge,
    roughness: 0.36,
    metalness: 0.50,
    hdrMetalness: 0.84
  });
  const matLed = makeMat('mat_tray_led', 'emissive_core', {
    color: accentHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: accentHex,
    emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: accentHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: accentHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_tray_steel) matByName.mat_tray_steel.color.set(p.steel);
    if (matByName.mat_tray_rim) matByName.mat_tray_rim.color.set(p.rim);
    if (matByName.mat_tray_rubber) matByName.mat_tray_rubber.color.set(p.rubber);
    if (matByName.mat_tray_badge) matByName.mat_tray_badge.color.set(p.badge);
    if (matByName.mat_tray_led) {
      matByName.mat_tray_led.color.set(aHex);
      setDayEmissive(matByName.mat_tray_led, aHex, 0.18);
      setNightEmissive(matByName.mat_tray_led, aHex, 1.35);
    }
  });

  const bodyGeo = makeRecessedPanel(L.w, L.bodyH, L.d, L.rimW, L.recessDepth, 0.008 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('tray_body_basin', bodyGeo, matSteel));
  bodyMesh.position.set(0, L.bodyBotY + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const lipXLen = Math.max(0.06 * S, L.w - L.cornerCapSize * 2 + 0.006 * S);
  const lipZLen = Math.max(0.04 * S, L.d - L.cornerCapSize * 2 + 0.006 * S);
  const lipXGeo = bakeConvexEdgeHighlight(makeRoundedBox(lipXLen, L.lipHeight, L.lipThick, 0.005 * S, 2, 2.4));
  const lipZGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lipThick, L.lipHeight, lipZLen, 0.005 * S, 2, 2.4));

  for (const sz of [-1, 1]) {
    const lip = markNamedPart(makeMesh(`tray_rolled_lip_${sz > 0 ? 'f' : 'b'}`, lipXGeo, matRim));
    lip.position.set(0, L.bodyTopY + 0.002 * S, sz * (L.d * 0.5 - L.rimW * 0.36));
    animGroup.add(lip);
  }
  for (const sx of [-1, 1]) {
    const lip = markNamedPart(makeMesh(`tray_rolled_lip_${sx > 0 ? 'l' : 'r'}`, lipZGeo, matRim));
    lip.position.set(sx * (L.w * 0.5 - L.rimW * 0.36), L.bodyTopY + 0.002 * S, 0);
    animGroup.add(lip);
  }
  lipXGeo.dispose();
  lipZGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.cornerCapSize, L.lipHeight + 0.006 * S, L.cornerCapSize, 0.010 * S, 2, 2.5
  ));
  const footGeo = makeRoundedBox(0.042 * S, L.footH + 0.002 * S, 0.042 * S, 0.006 * S, 1, 2.4);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cap = makeMesh(`tray_corner_cap_${tag}`, cornerGeo, matRim);
      cap.position.set(
        sx * (L.w * 0.5 - L.cornerCapSize * 0.44),
        L.bodyTopY + 0.003 * S,
        sz * (L.d * 0.5 - L.cornerCapSize * 0.44)
      );
      animGroup.add(cap);

      const foot = makeMesh(`tray_rubber_foot_${tag}`, footGeo, matRubber);
      foot.position.set(
        sx * (L.w * 0.5 - 0.056 * S),
        (L.footH + 0.002 * S) * 0.5,
        sz * (L.d * 0.5 - 0.052 * S)
      );
      animGroup.add(foot);
    }
  }
  cornerGeo.dispose();
  footGeo.dispose();

  const baseRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.006 * S, L.innerD * 0.86, 0.002 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`tray_base_rib_${sx > 0 ? 'l' : 'r'}`, baseRibGeo, matRim);
    rib.position.set(sx * L.innerW * 0.28, L.bodyBotY - 0.001 * S, 0);
    animGroup.add(rib);
  }
  baseRibGeo.dispose();

  const linerGeo = makeRoundedBox(L.innerW - 0.022 * S, L.linerThick, L.innerD - 0.022 * S, 0.006 * S, 2, 2.4);
  const linerMesh = markNamedPart(makeMesh('tray_liner_pad', linerGeo, matRubber));
  linerMesh.position.set(0, L.linerTopY - L.linerThick * 0.5, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.badgeW, L.badgeH, 0.010 * S, 0.003 * S, 1, 2.8));
  const badgePlate = markNamedPart(makeMesh('tray_front_badge_plate', badgeGeo, matBadge));
  badgePlate.position.set(0, L.bodyBotY + L.bodyH * 0.48, L.d * 0.5 + 0.003 * S);
  animGroup.add(badgePlate);
  badgeGeo.dispose();

  const rRivet = 0.0045 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    const rv = makeMesh(`tray_badge_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matRim);
    rv.position.set(sx * (L.badgeW * 0.42), L.bodyBotY + L.bodyH * 0.48, L.d * 0.5 + 0.009 * S);
    animGroup.add(rv);
  }

  const ledGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.008 * S, 0.006 * S, 0.002 * S, 1, 2.5));
  const ledMesh = markNamedPart(makeMesh('tray_front_badge_led', ledGeo, matLed, false));
  ledMesh.position.set(L.badgeW * 0.5 + 0.018 * S, L.bodyBotY + L.bodyH * 0.48, L.d * 0.5 + 0.002 * S);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  const rearBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w * 0.42, 0.014 * S, 0.010 * S, 0.003 * S, 1, 2.6));
  const rearBar = markNamedPart(makeMesh('tray_rear_stamp_bar', rearBarGeo, matBadge));
  rearBar.position.set(0, L.bodyBotY + L.bodyH * 0.48, -L.d * 0.5 - 0.003 * S);
  animGroup.add(rearBar);
  rearBarGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_tray_spec_decal', (ctx2d, cw, ch) => {
    ctx2d.fillStyle = '#2A313A';
    ctx2d.fillRect(0, 0, cw, ch);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, cw - 12, ch - 12);
    ctx2d.fillStyle = '#E4ECF4';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SUS-304 // TRAY', cw * 0.5, ch * 0.52, cw - 28);
  }, { width: 256, height: 64, roughness: 0.32, metalness: 0.25 });

  mountSurfaceDecal('tray_front_decal', badgePlate, matSpecDecal, [L.badgeW * 0.72, L.badgeH * 0.72], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (hasHandles) {
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.024 * S, L.d * 0.44, 0.003 * S, 1, 2.6));
    const rHandle = 0.0075 * S;
    const hHalfZ = L.d * 0.16;
    const hOutX = 0.040 * S;

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const wallX = sx * (L.w * 0.5);

      const hPlate = markNamedPart(makeMesh(`tray_handle_plate_${sideTag}`, plateGeo, matBadge));
      hPlate.position.set(wallX + sx * 0.003 * S, L.bodyBotY + L.bodyH * 0.56, 0);
      animGroup.add(hPlate);

      for (const sz of [-1, 1]) {
        const hRiv = makeMesh(`tray_handle_rivet_${sideTag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matRim);
        hRiv.position.set(wallX + sx * 0.009 * S, L.bodyBotY + L.bodyH * 0.56, sz * (L.d * 0.18));
        animGroup.add(hRiv);
      }

      const handlePts = [
        [wallX - sx * 0.004 * S, L.bodyBotY + L.bodyH * 0.56, -hHalfZ],
        [wallX + sx * (hOutX * 0.78), L.bodyBotY + L.bodyH * 0.64, -hHalfZ * 0.88],
        [wallX + sx * hOutX, L.bodyBotY + L.bodyH * 0.68, -hHalfZ * 0.42],
        [wallX + sx * hOutX, L.bodyBotY + L.bodyH * 0.68, hHalfZ * 0.42],
        [wallX + sx * (hOutX * 0.78), L.bodyBotY + L.bodyH * 0.64, hHalfZ * 0.88],
        [wallX - sx * 0.004 * S, L.bodyBotY + L.bodyH * 0.56, hHalfZ]
      ];
      const barGeo = makeTaperedTube(handlePts, rHandle, 16, 8, { profile: 'round', capEnds: true });
      animGroup.add(markNamedPart(makeMesh(`tray_handle_bar_${sideTag}`, barGeo, matRim)));
      barGeo.dispose();

      const gripPts = [
        [wallX + sx * hOutX, L.bodyBotY + L.bodyH * 0.68, -hHalfZ * 0.46],
        [wallX + sx * hOutX, L.bodyBotY + L.bodyH * 0.68, 0],
        [wallX + sx * hOutX, L.bodyBotY + L.bodyH * 0.68, hHalfZ * 0.46]
      ];
      const gripGeo = makeTaperedTube(gripPts, rHandle * 1.38, 8, 8, { profile: 'round', capEnds: true });
      animGroup.add(markNamedPart(makeMesh(`tray_handle_grip_${sideTag}`, gripGeo, matRubber)));
      gripGeo.dispose();
    }
    plateGeo.dispose();
  }
  rivetGeo.dispose();

  if (hasDividers) {
    const divMainX = L.innerW * 0.12;
    const divThick = 0.012 * S;
    const divH = L.recessDepth * 0.66;
    const divBotY = L.cavityFloorY - 0.002 * S;

    const mainDivGeo = bakeConvexEdgeHighlight(makeRoundedBox(divThick, divH, L.innerD - 0.006 * S, 0.004 * S, 2, 2.5));
    const mainDiv = markNamedPart(makeMesh('tray_divider_main_x', mainDivGeo, matSteel));
    mainDiv.position.set(divMainX, divBotY + divH * 0.5, 0);
    animGroup.add(mainDiv);
    mainDivGeo.dispose();

    const mainCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(divThick + 0.004 * S, 0.006 * S, L.innerD - 0.012 * S, 0.002 * S, 1, 2.5));
    const mainCap = makeMesh('tray_divider_cap_main', mainCapGeo, matRim);
    mainCap.position.set(divMainX, divBotY + divH + 0.001 * S, 0);
    animGroup.add(mainCap);
    mainCapGeo.dispose();

    const subSpanX = (L.innerW * 0.5 - divMainX) - divThick * 0.5 - 0.004 * S;
    const subCenterX = divMainX + divThick * 0.5 + subSpanX * 0.5 - 0.002 * S;
    const subH = divH - 0.004 * S;

    const subDivGeo = bakeConvexEdgeHighlight(makeRoundedBox(subSpanX, subH, divThick, 0.004 * S, 2, 2.5));
    const subDiv = markNamedPart(makeMesh('tray_divider_sub_z', subDivGeo, matSteel));
    subDiv.position.set(subCenterX, divBotY + subH * 0.5, 0);
    animGroup.add(subDiv);
    subDivGeo.dispose();

    const subCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(subSpanX - 0.008 * S, 0.005 * S, divThick + 0.003 * S, 0.002 * S, 1, 2.5));
    const subCap = makeMesh('tray_divider_cap_sub', subCapGeo, matRim);
    subCap.position.set(subCenterX, divBotY + subH + 0.001 * S, 0);
    animGroup.add(subCap);
    subCapGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.bodyBotY + L.bodyH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('slot_1', animGroup, [hasDividers ? -L.innerW * 0.19 : 0, L.linerTopY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.innerW * 0.30, L.linerTopY, -L.innerD * 0.22], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_3', animGroup, [L.innerW * 0.30, L.linerTopY, L.innerD * 0.22], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_steel_tray',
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