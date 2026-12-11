// Asset: ice_cream_freezer | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Commercial gelato & ice cream display chest freezer with sliding glass lids, chilled tub bay, and backlit flavor header.
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism (dual prismatic_slide lids) | Vinyl Chibi Studio Quality

export const meta = {
  id: 'ice_cream_freezer',
  name: 'Ice Cream Freezer',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'retail_display', 'customizable_colorway'],
  sceneTags: ['retail', 'shop', 'freezer', 'ice_cream', 'gelato', 'display', 'appliance', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside chilled display cavity for ice cream tubs or frozen treats',
    tabletop_center: 'Center display deck above the freezer rim for cone holders or promos',
    top_stack: 'Top surface of the sliding glass lid for small signage or cups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gelato_mint',
      options: ['gelato_mint', 'berry_parlor', 'classic_cream']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.36,
      min: 1.06,
      max: 1.66,
      step: 0.10
    },
    hasMenuHeader: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Mint Gelato Freezer',
      values: { colorway: 'gelato_mint', accentColor: '', widthSpan: 1.36, hasMenuHeader: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cream Chest',
      values: { colorway: 'classic_cream', accentColor: '', widthSpan: 1.06, hasMenuHeader: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Berry Parlor',
      values: { colorway: 'berry_parlor', accentColor: '', widthSpan: 1.66, hasMenuHeader: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Late Night Parlor Glow',
      values: { colorway: 'gelato_mint', accentColor: '#00E5FF', widthSpan: 1.46, hasMenuHeader: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Counter-Height Berry Case',
      values: { colorway: 'berry_parlor', accentColor: '#FF9E2C', widthSpan: 1.26, hasMenuHeader: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'soft_serve_machine',
    'retail_checkout_counter',
    'cafe_pastry_display_case',
    'wooden_sidewalk_menu_board'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gelato_mint', 'berry_parlor', 'classic_cream'], 'gelato_mint');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 1.06, 1.66, 1.36);
  const hasMenuHeader = options.hasMenuHeader !== undefined ? Boolean(options.hasMenuHeader) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, widthSpan, hasMenuHeader, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    gelato_mint: {
      body: '#F4F8F7', trim: '#4CC3A8', accent: '#FF6F91',
      flavA: '#8FE3C8', flavB: '#FFF5E1', flavC: '#F48FB1',
      glow: '#7CEEFF', bannerBg: '#236B62'
    },
    berry_parlor: {
      body: '#FFF7F9', trim: '#D95B7A', accent: '#FFD166',
      flavA: '#F48FB1', flavB: '#FFF3D6', flavC: '#7D4E38',
      glow: '#FF9EBB', bannerBg: '#7A2444'
    },
    classic_cream: {
      body: '#FBF5E8', trim: '#3D7DC4', accent: '#E85D4A',
      flavA: '#FFF2CC', flavB: '#8C583A', flavC: '#A5D6A7',
      glow: '#FFE082', bannerBg: '#244A75'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.gelato_mint;
  const glowHex = resolveHex(accentColor, pal.glow);

  const bodyW = widthSpan * S;
  const bodyD = 0.74 * S;
  const casterH = 0.095 * S;
  const skirtH = 0.065 * S;
  const cabinetH = 0.68 * S;
  const bodyBotY = casterH + skirtH * 0.75;
  const rimY = bodyBotY + cabinetH;
  const wallT = 0.068 * S;
  const cavityD = 0.40 * S;
  const collarH = 0.056 * S;
  const innerW = bodyW - wallT * 2;
  const innerD = bodyD - wallT * 2;
  const lidW = innerW * 0.5 + 0.022 * S;
  const lidD = innerD + 0.018 * S;
  const lidSlideMax = innerW * 0.44;
  const tubCols = widthSpan >= 1.50 ? 4 : (widthSpan <= 1.16 ? 2 : 3);
  const headerTopY = rimY + collarH + 0.42 * S;
  const rCaster = 0.036 * S;

  const L = strictLayout({
    S, bodyW, bodyD, casterH, skirtH, cabinetH, bodyBotY, rimY, wallT,
    cavityD, collarH, innerW, innerD, lidW, lidD, lidSlideMax,
    tubCols, headerTopY, rCaster
  });

  const smooth = roleProfile.smoothness || 2.45;
  const matBody = makeMat('mat_freezer_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.06, clearcoat: 0.35, clearcoatRoughness: 0.24
  });
  const matTrim = makeMat('mat_freezer_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.44, metalness: 0.04
  });
  const matChrome = makeMat('mat_freezer_chrome', 'metal_hardware', {
    color: '#CBD4DE', roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_freezer_dark_metal', 'metal_hardware', {
    color: '#343B46', roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
  });
  const matRubber = makeMat('mat_freezer_rubber', 'secondary_trim', {
    color: '#2A2E35', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matInterior = makeMat('mat_freezer_liner', 'primary_surface', {
    color: '#DDE8EE', roughness: 0.42, metalness: 0.30, hdrMetalness: 0.65
  });
  const matGlass = makeMat('mat_freezer_glass', 'glass_clear', {
    color: '#D4F1FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
  });
  const matFlavA = makeMat('mat_gelato_a', 'cloth_accent', {
    color: pal.flavA, roughness: 0.78, metalness: 0.02
  });
  const matFlavB = makeMat('mat_gelato_b', 'cloth_accent', {
    color: pal.flavB, roughness: 0.80, metalness: 0.02
  });
  const matFlavC = makeMat('mat_gelato_c', 'cloth_accent', {
    color: pal.flavC, roughness: 0.76, metalness: 0.02
  });
  const matCone = makeMat('mat_waffle_cone', 'wood_natural', {
    color: '#D49A5A', roughness: 0.78, metalness: 0.02, microKind: 'woven_basket'
  });
  const matLed = makeMat('mat_freezer_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gelato_mint;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_freezer_body) matByName.mat_freezer_body.color.set(p.body);
    if (matByName.mat_freezer_trim) matByName.mat_freezer_trim.color.set(p.trim);
    if (matByName.mat_gelato_a) matByName.mat_gelato_a.color.set(p.flavA);
    if (matByName.mat_gelato_b) matByName.mat_gelato_b.color.set(p.flavB);
    if (matByName.mat_gelato_c) matByName.mat_gelato_c.color.set(p.flavC);
    if (matByName.mat_freezer_led) {
      matByName.mat_freezer_led.color.set(gHex);
      setDayEmissive(matByName.mat_freezer_led, gHex, 0.22);
      setNightEmissive(matByName.mat_freezer_led, gHex, 1.45);
    }
  });

  // --- 1. Chassis Plinth & 4 Heavy-Duty Swivel Casters ---
  const chassisMesh = markNamedPart(makeMesh(
    'freezer_chassis_base',
    makeRoundedBox(L.bodyW - 0.07 * S, L.skirtH, L.bodyD - 0.07 * S, 0.014 * S, 2, smooth),
    matDarkMetal
  ));
  chassisMesh.position.set(0, L.casterH + L.skirtH * 0.42, 0);
  animGroup.add(chassisMesh);

  const wheelGeo = makeLatheProfile([
    [0, -0.015 * S], [L.rCaster * 0.88, -0.015 * S], [L.rCaster, -0.008 * S],
    [L.rCaster, 0.008 * S], [L.rCaster * 0.88, 0.015 * S], [0, 0.015 * S]
  ], 14);
  const hubGeo = makeLatheProfile([
    [0, -0.018 * S], [L.rCaster * 0.45, -0.018 * S], [L.rCaster * 0.45, 0.018 * S], [0, 0.018 * S]
  ], 10);
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.058 * S, 0.046 * S, 0.008 * S, 1, 2.8));
  const plateGeo = makeRoundedBox(0.072 * S, 0.014 * S, 0.072 * S, 0.005 * S, 1, 2.8);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.bodyW * 0.5 - 0.115 * S);
      const cz = sz * (L.bodyD * 0.5 - 0.115 * S);
      const wheel = makeMesh(`caster_wheel_${tag}`, wheelGeo, matRubber);
      wheel.rotation.z = Math.PI * 0.5;
      wheel.position.set(cx, L.rCaster, cz);
      const hub = makeMesh(`caster_hub_${tag}`, hubGeo, matChrome);
      hub.rotation.z = Math.PI * 0.5;
      hub.position.set(cx, L.rCaster, cz);
      const yoke = makeMesh(`caster_yoke_${tag}`, yokeGeo, matDarkMetal);
      yoke.position.set(cx, L.rCaster + 0.036 * S, cz);
      const plate = makeMesh(`caster_plate_${tag}`, plateGeo, matChrome);
      plate.position.set(cx, L.casterH + 0.004 * S, cz);
      animGroup.add(wheel, hub, yoke, plate);
    }
  }
  wheelGeo.dispose(); hubGeo.dispose(); yokeGeo.dispose(); plateGeo.dispose();

  // --- 2. Main Insulated Freezer Cabinet (True Upward Hollow Cavity) ---
  const cabinetGeo = makeRecessedPanel(L.bodyW, L.cabinetH, L.bodyD, L.wallT, L.cavityD, 0.022 * S, { upAxis: '+y' });
  const cabinetMesh = markNamedPart(makeMesh('freezer_cabinet_body', cabinetGeo, matBody));
  cabinetMesh.position.set(0, L.bodyBotY + L.cabinetH * 0.5, 0);
  animGroup.add(cabinetMesh);
  cabinetGeo.dispose();

  const floorLiner = makeMesh(
    'freezer_cavity_liner',
    makeRoundedBox(L.innerW - 0.008 * S, 0.018 * S, L.innerD - 0.008 * S, 0.004 * S, 1, 2.6),
    matInterior
  );
  floorLiner.position.set(0, L.rimY - L.cavityD + 0.012 * S, 0);
  animGroup.add(floorLiner);

  // Wrap-around pastel bumper bands & corner protectors (stepped proud >= 0.012*S)
  const lowBumper = markNamedPart(makeMesh(
    'freezer_lower_bumper',
    makeRoundedBox(L.bodyW + 0.026 * S, 0.056 * S, L.bodyD + 0.026 * S, 0.016 * S, 2, smooth),
    matTrim
  ));
  lowBumper.position.set(0, L.bodyBotY + 0.058 * S, 0);
  const topTrimBand = makeMesh(
    'freezer_upper_trim_band',
    makeRoundedBox(L.bodyW + 0.024 * S, 0.044 * S, L.bodyD + 0.024 * S, 0.014 * S, 2, smooth),
    matTrim
  );
  topTrimBand.position.set(0, L.rimY - 0.024 * S, 0);
  animGroup.add(lowBumper, topTrimBand);

  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.cabinetH - 0.14 * S, 0.042 * S, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cg = makeMesh(`freezer_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGuardGeo, matChrome);
      cg.position.set(sx * (L.bodyW * 0.5 - 0.006 * S), L.bodyBotY + L.cabinetH * 0.5, sz * (L.bodyD * 0.5 - 0.006 * S));
      animGroup.add(cg);
    }
  }
  cornerGuardGeo.dispose();

  // --- 3. Front Parlor Graphics Plaque & Thermostat Control Bezel (+Z) ---
  const plaqueW = Math.min(L.bodyW * 0.62, 0.86 * S);
  const plaqueH = 0.34 * S;
  const plaqueFrame = markNamedPart(makeMesh(
    'freezer_front_plaque',
    bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.022 * S, 0.010 * S, 2, smooth)),
    matTrim
  ));
  mountOnBounds(plaqueFrame, cabinetMesh, '+z', 0.004 * S, [-0.08 * S, 0.01 * S, 0], animGroup);

  const matFrontDecal = makeCanvasDecal('mat_freezer_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.bannerBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(255,255,255,0.10)';
    for (let i = 0; i < w; i += 36) ctx2d.fillRect(i, 0, 18, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#FFE082';
    ctx2d.beginPath();
    ctx2d.moveTo(82, 198); ctx2d.lineTo(58, 128); ctx2d.lineTo(106, 128); ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = pal.flavA;
    ctx2d.beginPath(); ctx2d.arc(72, 114, 22, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.fillStyle = pal.flavC;
    ctx2d.beginPath(); ctx2d.arc(94, 114, 22, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.fillStyle = pal.flavB;
    ctx2d.beginPath(); ctx2d.arc(82, 90, 22, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 48px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ICE CREAM', w * 0.60, h * 0.44, w * 0.64);
    ctx2d.fillStyle = '#FFE082';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('FRESH GELATO • -18°C', w * 0.60, h * 0.68, w * 0.64);
  }, { width: 512, height: 256, roughness: 0.30, metalness: 0.05 });

  mountSurfaceDecal('freezer_front_graphic', plaqueFrame, matFrontDecal, [plaqueW * 0.90, plaqueH * 0.86], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Lower-right thermostat control bay
  const ctrlX = L.bodyW * 0.5 - 0.14 * S;
  const ctrlY = L.bodyBotY + 0.24 * S;
  const ctrlBox = markNamedPart(makeMesh(
    'freezer_thermostat_panel',
    makeRecessedPanel(0.16 * S, 0.19 * S, 0.028 * S, 0.018 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' }),
    matDarkMetal
  ));
  ctrlBox.position.set(ctrlX, ctrlY, L.bodyD * 0.5 + 0.006 * S);
  animGroup.add(ctrlBox);

  const dialBezelGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.036 * S, 0.018 * S], [0.028 * S, 0.022 * S], [0, 0.022 * S]
  ], 14);
  const dialBezel = makeMesh('freezer_temp_dial', dialBezelGeo, matChrome);
  dialBezel.rotation.x = Math.PI * 0.5;
  dialBezel.position.set(ctrlX, ctrlY + 0.026 * S, L.bodyD * 0.5 + 0.008 * S);
  animGroup.add(dialBezel);
  dialBezelGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_temp_gauge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7FBFF';
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.strokeStyle = '#2F6FD6';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, Math.PI * 0.75, Math.PI * 1.9); ctx2d.stroke();
    ctx2d.strokeStyle = '#E85D4A';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.28, h * 0.34); ctx2d.stroke();
    ctx2d.fillStyle = '#1E242B';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('-18°C', w * 0.5, h * 0.80, w * 0.65);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.22, metalness: 0.05 });

  mountSurfaceDecal('freezer_temp_gauge_face', dialBezel, matDialDecal, [0.050 * S, 0.050 * S], {
    face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
  });

  const powerLed = makeMesh('freezer_power_led', new THREE.SphereGeometry(0.011 * S, 8, 6), matLed, false);
  powerLed.position.set(ctrlX - 0.032 * S, ctrlY - 0.048 * S, L.bodyD * 0.5 + 0.016 * S);
  const powerSwitch = makeMesh('freezer_power_switch', makeRoundedBox(0.034 * S, 0.022 * S, 0.018 * S, 0.004 * S, 1, 2.6), matTrim);
  powerSwitch.position.set(ctrlX + 0.024 * S, ctrlY - 0.048 * S, L.bodyD * 0.5 + 0.014 * S);
  animGroup.add(powerLed, powerSwitch);

  // --- 4. Side Compressor Vent (-X), Side Towel Handle (+X) & Rear Service Bay (-Z) ---
  const sideVent = markNamedPart(makeMesh(
    'freezer_side_vent_bay',
    makeRecessedPanel(0.026 * S, 0.28 * S, 0.38 * S, 0.022 * S, 0.016 * S, 0.006 * S, { upAxis: '-x' }),
    matDarkMetal
  ));
  sideVent.position.set(-L.bodyW * 0.5 - 0.006 * S, L.bodyBotY + 0.23 * S, -0.04 * S);
  animGroup.add(sideVent);

  const louverGeo = makeRoundedBox(0.012 * S, 0.014 * S, 0.32 * S, 0.003 * S, 1, 2.6);
  for (let i = 0; i < 5; i++) {
    const slat = makeMesh(`freezer_side_louver_${i + 1}`, louverGeo, matChrome);
    slat.position.set(-L.bodyW * 0.5 - 0.010 * S, L.bodyBotY + 0.14 * S + i * 0.044 * S, -0.04 * S);
    slat.rotation.z = 0.22;
    animGroup.add(slat);
  }
  louverGeo.dispose();

  // Chrome push/towel bar on +X side
  const barX = L.bodyW * 0.5 + 0.056 * S;
  const barY = L.rimY - 0.12 * S;
  makeStrutBetween('freezer_handle_bar', [barX, barY, -0.18 * S], [barX, barY, 0.18 * S], 0.014 * S, matChrome, { parent: animGroup, embed: 0.010 * S });
  makeStrutBetween('freezer_handle_post_f', [L.bodyW * 0.5 - 0.01 * S, barY, 0.16 * S], [barX, barY, 0.16 * S], 0.011 * S, matChrome, { parent: animGroup, embed: 0.014 * S });
  makeStrutBetween('freezer_handle_post_b', [L.bodyW * 0.5 - 0.01 * S, barY, -0.16 * S], [barX, barY, -0.16 * S], 0.011 * S, matChrome, { parent: animGroup, embed: 0.014 * S });

  // Back (-Z) service grille, spec plate & coiled power cord
  const rearGrille = markNamedPart(makeMesh(
    'freezer_rear_service_bay',
    makeRecessedPanel(L.bodyW * 0.54, 0.32 * S, 0.028 * S, 0.024 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' }),
    matDarkMetal
  ));
  rearGrille.position.set(-L.bodyW * 0.10, L.bodyBotY + 0.26 * S, -L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(rearGrille);

  const rearSlatGeo = makeRoundedBox(L.bodyW * 0.46, 0.014 * S, 0.012 * S, 0.003 * S, 1, 2.6);
  for (let i = 0; i < 5; i++) {
    const rs = makeMesh(`freezer_rear_louver_${i + 1}`, rearSlatGeo, matChrome);
    rs.position.set(-L.bodyW * 0.10, L.bodyBotY + 0.16 * S + i * 0.048 * S, -L.bodyD * 0.5 - 0.010 * S);
    rs.rotation.x = -0.22;
    animGroup.add(rs);
  }
  rearSlatGeo.dispose();

  const cordGeo = makeTaperedTube([
    [L.bodyW * 0.28, L.bodyBotY + 0.18 * S, -L.bodyD * 0.5 + 0.01 * S],
    [L.bodyW * 0.30, L.bodyBotY + 0.14 * S, -L.bodyD * 0.5 - 0.045 * S],
    [L.bodyW * 0.34, L.bodyBotY + 0.09 * S, -L.bodyD * 0.5 - 0.035 * S],
    [L.bodyW * 0.29, L.bodyBotY + 0.08 * S, -L.bodyD * 0.5 - 0.015 * S]
  ], 0.009 * S, 12, 8);
  const powerCord = makeMesh('freezer_power_cord', cordGeo, matRubber);
  animGroup.add(powerCord);
  cordGeo.dispose();

  // --- 5. Interior Gelato Stainless Pans, Sculpted Ice Cream Swirls & Chilled LED Strip ---
  const interiorLed = makeMesh(
    'freezer_interior_led_bar',
    makeRoundedBox(L.innerW - 0.08 * S, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.4),
    matLed, false
  );
  interiorLed.position.set(0, L.rimY - 0.045 * S, L.innerD * 0.5 - 0.022 * S);
  animGroup.add(interiorLed);

  const tubGap = 0.024 * S;
  const tubW = (L.innerW - tubGap * (L.tubCols + 1)) / L.tubCols;
  const tubD = (L.innerD - tubGap * 3) * 0.5;
  const tubH = 0.18 * S;
  const tubY = L.rimY - L.cavityD + 0.020 * S + tubH * 0.5;
  const flavorMats = [matFlavA, matFlavB, matFlavC];

  const tubGeo = makeRecessedPanel(tubW, tubH, tubD, 0.012 * S, tubH * 0.72, 0.005 * S, { upAxis: '+y' });
  for (let row = 0; row < 2; row++) {
    const tz = (row === 0 ? 1 : -1) * (tubD * 0.5 + tubGap * 0.5);
    for (let col = 0; col < L.tubCols; col++) {
      const tx = -L.innerW * 0.5 + tubGap + tubW * 0.5 + col * (tubW + tubGap);
      const idx = row * L.tubCols + col;
      const pan = makeMesh(`gelato_pan_${idx + 1}`, tubGeo, matChrome);
      pan.position.set(tx, tubY, tz);
      animGroup.add(pan);

      const fMat = flavorMats[idx % flavorMats.length];
      const moundGeo = makeSmoothBlob(Math.min(tubW, tubD) * 0.42, {
        wSeg: 10, hSeg: 7, amp: 0.10, freq: 3.2,
        scaleX: (tubW * 0.42) / (Math.min(tubW, tubD) * 0.42),
        scaleY: 0.52,
        scaleZ: (tubD * 0.42) / (Math.min(tubW, tubD) * 0.42),
        seed: 11 + idx * 7
      });
      const mound = makeMesh(`gelato_mound_${idx + 1}`, moundGeo, fMat);
      mound.position.set(tx, tubY + tubH * 0.34, tz);
      animGroup.add(mound);
      moundGeo.dispose();

      // Sculpted decorative swirl peak on top of each tub
      const swirlGeo = makeTaperedTube([
        [tx - tubW * 0.24, tubY + tubH * 0.48, tz - tubD * 0.10],
        [tx, tubY + tubH * 0.62, tz + tubD * 0.12],
        [tx + tubW * 0.24, tubY + tubH * 0.50, tz - tubD * 0.06]
      ], [0.024 * S, 0.032 * S, 0.018 * S], 8, 7, { profile: 'ribbon', aspect: 0.65 });
      const swirl = makeMesh(`gelato_swirl_${idx + 1}`, swirlGeo, fMat);
      animGroup.add(swirl);
      swirlGeo.dispose();
    }
  }
  tubGeo.dispose();

  // Asymmetric hero accent: stainless ice cream scoop resting in front-left tub
  const scoopX = -L.innerW * 0.5 + tubGap + tubW * 0.55;
  const scoopZ = tubD * 0.5 + tubGap * 0.5;
  const scoopY = tubY + tubH * 0.56;
  const scoopBowl = makeMesh('gelato_scoop_bowl', new THREE.SphereGeometry(0.026 * S, 10, 8), matChrome);
  scoopBowl.position.set(scoopX, scoopY, scoopZ);
  animGroup.add(scoopBowl);
  makeStrutBetween(
    'gelato_scoop_handle',
    [scoopX, scoopY, scoopZ],
    [scoopX + 0.075 * S, scoopY + 0.055 * S, scoopZ + 0.050 * S],
    [0.007 * S, 0.011 * S], matChrome, { parent: animGroup, embed: 0.008 * S }
  );

  // --- 6. Upper Track Collar & Dual Sliding Glass Lids (Zeroed Prismatic Slide) ---
  const railThick = 0.034 * S;
  const railF = makeMesh('freezer_track_front', makeRoundedBox(L.bodyW + 0.010 * S, L.collarH, railThick, 0.008 * S, 2, smooth), matChrome);
  railF.position.set(0, L.rimY + L.collarH * 0.5, L.bodyD * 0.5 - railThick * 0.5);
  const railB = makeMesh('freezer_track_back', makeRoundedBox(L.bodyW + 0.010 * S, L.collarH, railThick, 0.008 * S, 2, smooth), matChrome);
  railB.position.set(0, L.rimY + L.collarH * 0.5, -L.bodyD * 0.5 + railThick * 0.5);
  const railL = makeMesh('freezer_track_left', makeRoundedBox(railThick, L.collarH, L.bodyD - railThick * 2 - 0.004 * S, 0.008 * S, 2, smooth), matChrome);
  railL.position.set(L.bodyW * 0.5 - railThick * 0.5, L.rimY + L.collarH * 0.5, 0);
  const railR = makeMesh('freezer_track_right', makeRoundedBox(railThick, L.collarH, L.bodyD - railThick * 2 - 0.004 * S, 0.008 * S, 2, smooth), matChrome);
  railR.position.set(-L.bodyW * 0.5 + railThick * 0.5, L.rimY + L.collarH * 0.5, 0);
  animGroup.add(railF, railB, railL, railR);

  const buildGlassLid = (tag, hostNode, handleSideSign) => {
    const fThick = 0.024 * S;
    const fH = 0.016 * S;
    const edgeF = makeMesh(`lid_${tag}_frame_f`, makeRoundedBox(L.lidW, fH, fThick, 0.004 * S, 1, 2.6), matChrome);
    edgeF.position.set(0, 0, L.lidD * 0.5 - fThick * 0.5);
    const edgeB = makeMesh(`lid_${tag}_frame_b`, makeRoundedBox(L.lidW, fH, fThick, 0.004 * S, 1, 2.6), matChrome);
    edgeB.position.set(0, 0, -L.lidD * 0.5 + fThick * 0.5);
    const sideLen = L.lidD - fThick * 2 - 0.004 * S;
    const edgeL = makeMesh(`lid_${tag}_frame_l`, makeRoundedBox(fThick, fH, sideLen, 0.004 * S, 1, 2.6), matChrome);
    edgeL.position.set(L.lidW * 0.5 - fThick * 0.5, 0, 0);
    const edgeR = makeMesh(`lid_${tag}_frame_r`, makeRoundedBox(fThick, fH, sideLen, 0.004 * S, 1, 2.6), matChrome);
    edgeR.position.set(-L.lidW * 0.5 + fThick * 0.5, 0, 0);

    const glassPane = markNamedPart(makeMesh(
      `lid_${tag}_glass_pane`,
      makeRoundedBox(L.lidW - fThick * 1.8, 0.008 * S, L.lidD - fThick * 1.8, 0.002 * S, 1, 2.4),
      matGlass, false
    ));
    const grip = makeMesh(
      `lid_${tag}_handle`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.024 * S, 0.14 * S, 0.007 * S, 1, 2.6)),
      matTrim
    );
    grip.position.set(handleSideSign * (L.lidW * 0.5 - 0.042 * S), 0.016 * S, 0);
    hostNode.add(edgeF, edgeB, edgeL, edgeR, glassPane, grip);
  };

  // Left lid (+X side, lower track)
  const lidLPivot = markNamedPart(mountPivotAtLocal('lid_l_pivot', animGroup, [L.innerW * 0.25, L.rimY + 0.020 * S, 0], {
    role: 'lid_slide', kind: 'prismatic_slide', axes: ['x'],
    limitsMeters: { x: [-L.lidSlideMax, 0] }, defaultOpenRatio: 0
  }));
  const lidLOffset = makeOffsetGroup(lidLPivot, 'lid_l_slide_offset', { pos: [0, 0, 0] });
  buildGlassLid('l', lidLOffset, 1);

  // Right lid (-X side, upper track — slides cleanly over left lid with 0.022*S vertical clearance)
  const lidRPivot = markNamedPart(mountPivotAtLocal('lid_r_pivot', animGroup, [-L.innerW * 0.25, L.rimY + 0.042 * S, 0], {
    role: 'lid_slide', kind: 'prismatic_slide', axes: ['x'],
    limitsMeters: { x: [0, L.lidSlideMax] }, defaultOpenRatio: openAmount
  }));
  const lidROffset = makeOffsetGroup(lidRPivot, 'lid_r_slide_offset', { pos: [openAmount * L.lidSlideMax, 0, 0] });
  buildGlassLid('r', lidROffset, -1);

  // --- 7. Optional Backlit Flavor Menu Header & Cone Dispenser (`hasMenuHeader`) ---
  if (hasMenuHeader) {
    const postZ = -L.bodyD * 0.5 + 0.024 * S;
    const postSpanX = L.bodyW * 0.42;
    const headerW = L.bodyW * 0.94;
    const headerH = 0.21 * S;
    const headerD = 0.068 * S;
    const headerCenterY = L.headerTopY - headerH * 0.5;

    for (const sgn of [-1, 1]) {
      const px = sgn * postSpanX;
      makeStrutBetween(
        `header_stanchion_${sgn > 0 ? 'l' : 'r'}`,
        [px, L.rimY + L.collarH - 0.015 * S, postZ],
        [px, headerCenterY - headerH * 0.42, postZ],
        0.016 * S, matChrome, { parent: animGroup, embed: 0.016 * S }
      );
      const collar = makeMesh(`header_flange_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.056 * S, 0.022 * S, 0.048 * S, 0.006 * S, 1, 2.6), matDarkMetal);
      collar.position.set(px, L.rimY + L.collarH + 0.008 * S, postZ);
      animGroup.add(collar);
    }

    const headerBox = markNamedPart(makeMesh(
      'freezer_menu_header',
      bakeConvexEdgeHighlight(makeRoundedBox(headerW, headerH, headerD, 0.016 * S, 2, smooth)),
      matTrim
    ));
    headerBox.position.set(0, headerCenterY, postZ);
    animGroup.add(headerBox);

    const headerGlowBar = makeMesh(
      'freezer_header_led_strip',
      makeRoundedBox(headerW - 0.08 * S, 0.016 * S, 0.020 * S, 0.005 * S, 1, 2.4),
      matLed, false
    );
    headerGlowBar.position.set(0, headerCenterY - headerH * 0.5 - 0.006 * S, postZ + 0.016 * S);
    animGroup.add(headerGlowBar);

    const matMenuDecal = makeCanvasDecal('mat_flavor_menu_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFFDF7';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.trim;
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      const cols = [
        { name: 'MINT', price: '$3.50', c: pal.flavA },
        { name: 'VANILLA', price: '$3.00', c: pal.flavB },
        { name: 'BERRY', price: '$3.50', c: pal.flavC }
      ];
      cols.forEach((item, idx) => {
        const cx = (w / 3) * (idx + 0.5);
        ctx2d.fillStyle = item.c;
        ctx2d.beginPath(); ctx2d.arc(cx, h * 0.34, 22, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.fillStyle = '#25303B';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText(item.name, cx, h * 0.68, w / 3 - 24);
        ctx2d.fillStyle = pal.bannerBg;
        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.fillText(item.price, cx, h * 0.88, w / 3 - 24);
      });
    }, {
      width: 512, height: 128, roughness: 0.24, metalness: 0.04,
      dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.08,
      nightEmissive: '#FFF5E1', nightEmissiveIntensity: 0.55
    });

    mountSurfaceDecal('freezer_menu_board_face', headerBox, matMenuDecal, [headerW * 0.92, headerH * 0.80], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Asymmetric waffle-cone caddy mounted on +X stanchion
    const caddyX = postSpanX + 0.068 * S;
    const caddyY = L.rimY + L.collarH + 0.12 * S;
    makeStrutBetween('cone_caddy_bracket', [postSpanX, caddyY, postZ], [caddyX, caddyY, postZ], 0.009 * S, matChrome, { parent: animGroup, embed: 0.012 * S });
    const caddyTubeGeo = makeLatheProfile([
      [0, 0], [0.036 * S, 0], [0.038 * S, 0.14 * S], [0.032 * S, 0.14 * S], [0.030 * S, 0.012 * S], [0, 0.012 * S]
    ], 12);
    const caddyTube = makeMesh('cone_caddy_tube', caddyTubeGeo, matChrome);
    caddyTube.position.set(caddyX, caddyY - 0.07 * S, postZ);
    const coneStackGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0.02 * S], [0.034 * S, 0.095 * S], [0, 0.095 * S]
    ], 10);
    const coneStack = makeMesh('cone_caddy_waffle_stack', coneStackGeo, matCone);
    coneStack.position.set(caddyX, caddyY + 0.03 * S, postZ);
    animGroup.add(caddyTube, coneStack);
    caddyTubeGeo.dispose(); coneStackGeo.dispose();
  }

  // --- 8. Standard Sockets & Analytical Collider ---
  addSocket('interior_socket', animGroup, [0, L.rimY - 0.12 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('tabletop_center', animGroup, [0, L.rimY + L.collarH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', lidROffset, [0, 0.018 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_freezer_body',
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