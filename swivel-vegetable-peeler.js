// Asset: swivel_vegetable_peeler | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Blueprint: Y-frame swivel vegetable peeler with contoured soft-touch grip, stainless wishbone fork,
// articulated slotted double-edge swivel blade, potato-eye scooper, optional snap-on guard & display plinth.

export const meta = {
  id: 'swivel_vegetable_peeler',
  name: 'Swivel Vegetable Peeler',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'handheld_tool', 'customizable_colorway'],
  sceneTags: ['kitchen', 'peeler', 'utensil', 'culinary', 'ecommerce', 'product', 'tool'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above the swivel blade head for product callout tags or status indicators',
    grip: 'Mid-handle ergonomic grip anchor for handheld culinary tool attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'chef_obsidian',
      options: ['chef_obsidian', 'studio_sage', 'copper_walnut']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    headWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.38,
      max: 0.60,
      step: 0.02
    },
    hasDisplayStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBladeGuard: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Chef Obsidian Showcase',
      values: {
        colorway: 'chef_obsidian',
        accentColor: '',
        headWidth: 0.48,
        hasDisplayStand: true,
        hasBladeGuard: false,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Sage Standalone',
      values: {
        colorway: 'studio_sage',
        accentColor: '',
        headWidth: 0.38,
        hasDisplayStand: false,
        hasBladeGuard: false,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Grand Copper Guarded Edition',
      values: {
        colorway: 'copper_walnut',
        accentColor: '',
        headWidth: 0.60,
        hasDisplayStand: true,
        hasBladeGuard: true,
        nightMode: false,
        scale: 1.18
      }
    },
    night_or_state: {
      label: 'Night Studio Spotlight',
      values: {
        colorway: 'chef_obsidian',
        accentColor: '#00E5FF',
        headWidth: 0.50,
        hasDisplayStand: true,
        hasBladeGuard: false,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Guarded Walnut Utility',
      values: {
        colorway: 'copper_walnut',
        accentColor: '#FF9E2C',
        headWidth: 0.54,
        hasDisplayStand: false,
        hasBladeGuard: true,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'chef_santoku_knife',
    'wooden_cutting_board',
    'stainless_box_grater',
    'silicone_kitchen_whisk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeLoftSurface, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['chef_obsidian', 'studio_sage', 'copper_walnut'], 'chef_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const headWidth = clamp(options.headWidth, 0.38, 0.60, 0.48);
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const hasBladeGuard = Boolean(options.hasBladeGuard);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, headWidth, hasDisplayStand, hasBladeGuard, nightMode, scale: S
  });

  const PALETTES = {
    chef_obsidian: {
      handle: '#2E343E',
      handleRough: 0.46,
      grip: '#1E2229',
      steel: '#C4CFD9',
      blade: '#DCE4EC',
      plinth: '#232831',
      guard: '#8FD3F4',
      trim: '#D9483B',
      glow: '#00E5FF'
    },
    studio_sage: {
      handle: '#5E8C75',
      handleRough: 0.44,
      grip: '#2F3A36',
      steel: '#CBD5DF',
      blade: '#E2E9F0',
      plinth: '#252E2C',
      guard: '#9BE5C4',
      trim: '#E8DFCF',
      glow: '#3FB950'
    },
    copper_walnut: {
      handle: '#7D4E2D',
      handleRough: 0.72,
      grip: '#472B18',
      steel: '#D49454',
      blade: '#D4DDE6',
      plinth: '#2A221D',
      guard: '#F4C98E',
      trim: '#383E46',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.chef_obsidian;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const footH = 0.024 * S;
  const plinthW = 0.66 * S;
  const plinthH = 0.14 * S;
  const plinthD = 0.48 * S;
  const plinthTopY = footH + plinthH;
  const handleBotY = hasDisplayStand ? (plinthTopY + 0.055 * S) : (0.095 * S);
  const handleH = 0.62 * S;
  const handleMidY = handleBotY + handleH * 0.50;
  const neckY = handleBotY + handleH;
  const ferruleH = 0.088 * S;
  const forkBaseY = neckY + ferruleH * 0.72;
  const forkHalfW = headWidth * 0.5 * S;
  const bladeY = forkBaseY + 0.34 * S;
  const bladeSpan = Math.max(0.18 * S, (forkHalfW - 0.032 * S) * 2);

  const L = strictLayout({
    S,
    footH,
    plinthW,
    plinthH,
    plinthD,
    plinthTopY,
    handleBotY,
    handleH,
    handleMidY,
    neckY,
    ferruleH,
    forkBaseY,
    forkHalfW,
    bladeY,
    bladeSpan
  });

  const matHandle = makeMat('mat_peeler_handle', 'primary_surface', {
    color: pal.handle,
    roughness: pal.handleRough,
    metalness: 0.04,
    hdrClearcoat: colorway === 'copper_walnut' ? 0.15 : 0.45,
    microKind: colorway === 'copper_walnut' ? 'wood' : 'rubber'
  });
  const matGrip = makeMat('mat_peeler_grip', 'secondary_trim', {
    color: pal.grip,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matSteel = makeMat('mat_peeler_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matBlade = makeMat('mat_peeler_blade', 'metal_hardware', {
    color: pal.blade,
    roughness: 0.16,
    metalness: 0.58,
    hdrMetalness: 0.94
  });
  const matTrim = makeMat('mat_peeler_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.36,
    metalness: 0.18
  });
  const matPlinth = makeMat('mat_peeler_plinth', 'secondary_trim', {
    color: pal.plinth,
    roughness: 0.84,
    metalness: 0.04,
    microKind: 'rubber'
  });
  const matGuard = makeMat('mat_peeler_guard', 'glass_clear', {
    color: pal.guard,
    roughness: 0.10,
    metalness: 0.08,
    transparent: true,
    opacity: 0.42,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matGlow = makeMat('mat_peeler_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.chef_obsidian;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_peeler_handle) {
      matByName.mat_peeler_handle.color.set(p.handle);
      setBasePbr(matByName.mat_peeler_handle, { roughness: p.handleRough });
    }
    if (matByName.mat_peeler_grip) matByName.mat_peeler_grip.color.set(p.grip);
    if (matByName.mat_peeler_steel) matByName.mat_peeler_steel.color.set(p.steel);
    if (matByName.mat_peeler_blade) matByName.mat_peeler_blade.color.set(p.blade);
    if (matByName.mat_peeler_trim) matByName.mat_peeler_trim.color.set(p.trim);
    if (matByName.mat_peeler_plinth) matByName.mat_peeler_plinth.color.set(p.plinth);
    if (matByName.mat_peeler_guard) matByName.mat_peeler_guard.color.set(p.guard);
    if (matByName.mat_peeler_glow) {
      matByName.mat_peeler_glow.color.set(g);
      setDayEmissive(matByName.mat_peeler_glow, g, 0.22);
      setNightEmissive(matByName.mat_peeler_glow, g, 1.45);
    }
  });

  // --- Optional Studio Ecommerce Display Plinth ---
  if (hasDisplayStand) {
    const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness);
    const plinth = markNamedPart(makeMesh('peeler_display_plinth', plinthGeo, matPlinth));
    plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    plinthGeo.dispose();

    const footGeo = makeRoundedBox(0.10 * S, L.footH, 0.10 * S, 0.008 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`peeler_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matSteel);
        foot.position.set(sx * (L.plinthW * 0.39), L.footH * 0.5, sz * (L.plinthD * 0.37));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const ledRingGeo = new THREE.TorusGeometry(0.175 * S, 0.0085 * S, 8, 28);
    const ledRing = makeMesh('peeler_plinth_led_ring', ledRingGeo, matGlow, false);
    ledRing.rotation.x = Math.PI * 0.5;
    ledRing.position.set(0, L.plinthTopY + 0.004 * S, 0);
    animGroup.add(ledRing);
    ledRingGeo.dispose();

    const cradleGeo = makeLatheProfile([
      [0, 0],
      [0.145 * S, 0],
      [0.150 * S, 0.018 * S],
      [0.118 * S, 0.068 * S],
      [0.106 * S, 0.095 * S],
      [0, 0.095 * S]
    ], 20, [1.0, 1.0, 0.82]);
    const cradle = markNamedPart(makeMesh('peeler_stand_cradle', cradleGeo, matSteel));
    cradle.position.set(0, L.plinthTopY - 0.010 * S, 0);
    animGroup.add(cradle);
    cradleGeo.dispose();

    const plaqueBezelGeo = makeRoundedBox(0.32 * S, 0.086 * S, 0.036 * S, 0.010 * S, 2, roleProfile.smoothness);
    const plaqueBezel = markNamedPart(makeMesh('peeler_plaque_bezel', plaqueBezelGeo, matSteel));
    mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
    plaqueBezelGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_peeler_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#11161E';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('SWIVEL PEELER', w * 0.5, h * 0.48, w - 56);
      ctx2d.fillStyle = glowHex;
      ctx2d.font = '600 24px sans-serif';
      ctx2d.fillText('420 STAINLESS · PRO SERIES', w * 0.5, h * 0.78, w - 56);
    }, {
      width: 512,
      height: 144,
      roughness: 0.24,
      metalness: 0.15,
      dayEmissive: glowHex,
      dayEmissiveIntensity: 0.22,
      nightEmissive: glowHex,
      nightEmissiveIntensity: 1.25,
      nightUseAccent: true
    });
    mountSurfaceDecal('peeler_plaque_face', plaqueBezel, matPlaque, [0.28 * S, 0.064 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const rearPortGeo = makeRecessedPanel(0.22 * S, 0.056 * S, 0.028 * S, 0.016 * S, 0.016 * S, 0.006 * S);
    const rearPort = makeMesh('peeler_plinth_rear_bay', rearPortGeo, matGrip);
    rearPort.rotation.y = Math.PI;
    rearPort.position.set(0, L.footH + L.plinthH * 0.48, -L.plinthD * 0.5 + 0.008 * S);
    animGroup.add(rearPort);
    rearPortGeo.dispose();
  }

  // --- Primary Ergonomic Sculpted Handle (Lofted Flattened Oval) ---
  const ovalProfile = [];
  const pSegs = 16;
  for (let i = 0; i < pSegs; i++) {
    const a = (i / pSegs) * Math.PI * 2;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const sx = Math.sign(ca) * Math.pow(Math.abs(ca), 0.85);
    const sy = Math.sign(sa) * Math.pow(Math.abs(sa), 0.85);
    ovalProfile.push([sx, sy]);
  }
  const handlePath = [
    [0, L.handleBotY, 0],
    [0, L.handleBotY + L.handleH * 0.22, 0],
    [0, L.handleBotY + L.handleH * 0.52, 0],
    [0, L.handleBotY + L.handleH * 0.82, 0],
    [0, L.neckY + 0.012 * S, 0]
  ];
  const handleStations = [
    { t: 0.00, profile: ovalProfile, scaleX: 0.070 * S, scaleY: 0.052 * S },
    { t: 0.22, profile: ovalProfile, scaleX: 0.088 * S, scaleY: 0.064 * S },
    { t: 0.52, profile: ovalProfile, scaleX: 0.098 * S, scaleY: 0.070 * S },
    { t: 0.82, profile: ovalProfile, scaleX: 0.086 * S, scaleY: 0.062 * S },
    { t: 1.00, profile: ovalProfile, scaleX: 0.064 * S, scaleY: 0.048 * S }
  ];
  const handleGeo = makeLoftSurface(handlePath, handleStations, {
    tubularSeg: 20,
    radialSeg: pSegs,
    normalHint: [1, 0, 0],
    binormalHint: [0, 0, 1],
    smoothCapNormals: true
  });
  const handleMesh = markNamedPart(makeMesh('peeler_handle_core', handleGeo, matHandle));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  // --- Side Soft-Touch Rubber Grip Pads & Tactile Ribs ---
  const padGeo = makeRoundedBox(0.024 * S, L.handleH * 0.62, 0.072 * S, 0.010 * S, 2, 2.5);
  const ribGeo = makeRoundedBox(0.014 * S, 0.016 * S, 0.056 * S, 0.005 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const pad = makeMesh(`peeler_grip_pad_${sx > 0 ? 'l' : 'r'}`, padGeo, matGrip);
    pad.position.set(sx * 0.084 * S, L.handleMidY, 0);
    animGroup.add(pad);

    for (let rIdx = 0; rIdx < 4; rIdx++) {
      const ry = L.handleMidY + (rIdx - 1.5) * 0.068 * S;
      const rib = makeMesh(`peeler_grip_rib_${sx > 0 ? 'l' : 'r'}_${rIdx + 1}`, ribGeo, matTrim);
      rib.position.set(sx * 0.094 * S, ry, 0);
      animGroup.add(rib);
    }
  }
  padGeo.dispose();
  ribGeo.dispose();

  // --- Front Brand Badge Recess & Decal (+Z) ---
  const brandRecessGeo = makeRecessedPanel(0.084 * S, 0.22 * S, 0.024 * S, 0.012 * S, 0.010 * S, 0.005 * S);
  const brandRecess = markNamedPart(makeMesh('peeler_brand_recess', brandRecessGeo, matGrip));
  brandRecess.position.set(0, L.handleMidY + 0.02 * S, 0.062 * S);
  animGroup.add(brandRecess);
  brandRecessGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_peeler_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C4CFD9';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(w * 0.22, h * 0.16, w * 0.56, 14);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PRO', w * 0.5, h * 0.52, w - 32);
    ctx2d.fillStyle = '#C4CFD9';
    ctx2d.font = '600 22px sans-serif';
    ctx2d.fillText('CHEF', w * 0.5, h * 0.76, w - 32);
  }, { width: 160, height: 320, roughness: 0.28, metalness: 0.22 });
  mountSurfaceDecal('peeler_brand_decal', brandRecess, matBrandDecal, [0.056 * S, 0.175 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Rear Contoured Thumb Bolster & Traction Ridges (-Z Back-3/4 Polish) ---
  const bolsterGeo = makeRoundedBox(0.092 * S, 0.18 * S, 0.032 * S, 0.012 * S, 2, 2.5);
  const bolster = markNamedPart(makeMesh('peeler_thumb_bolster', bolsterGeo, matGrip));
  bolster.position.set(0, L.handleMidY + 0.06 * S, -0.058 * S);
  animGroup.add(bolster);
  bolsterGeo.dispose();

  const thumbRidgeGeo = makeRoundedBox(0.066 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.4);
  for (let tIdx = 0; tIdx < 3; tIdx++) {
    const ridge = makeMesh(`peeler_thumb_ridge_${tIdx + 1}`, thumbRidgeGeo, matTrim);
    ridge.position.set(0, L.handleMidY + (0.01 + tIdx * 0.044) * S, -0.072 * S);
    animGroup.add(ridge);
  }
  thumbRidgeGeo.dispose();

  // --- Pommel End-Cap & Sculpted Hanging Loop ---
  const pommelGeo = makeLatheProfile([
    [0, -0.026 * S],
    [0.056 * S, -0.026 * S],
    [0.068 * S, -0.012 * S],
    [0.072 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 18, [1.0, 1.0, 0.76]);
  const pommel = markNamedPart(makeMesh('peeler_pommel_cap', pommelGeo, matSteel));
  pommel.position.set(0, L.handleBotY, 0);
  animGroup.add(pommel);
  pommelGeo.dispose();

  const loopPts = [
    [-0.036 * S, L.handleBotY - 0.008 * S, 0],
    [-0.046 * S, L.handleBotY - 0.058 * S, 0],
    [0, L.handleBotY - 0.078 * S, 0],
    [0.046 * S, L.handleBotY - 0.058 * S, 0],
    [0.036 * S, L.handleBotY - 0.008 * S, 0]
  ];
  const loopGeo = makeTaperedTube(loopPts, 0.013 * S, 16, 8, {
    profile: 'strap',
    aspect: 1.5,
    widthHint: [0, 0, 1]
  });
  const hangLoop = markNamedPart(makeMesh('peeler_hang_loop', loopGeo, matSteel));
  animGroup.add(hangLoop);
  loopGeo.dispose();

  // --- Brushed Stainless Ferrule Bolster Collar & Rivets ---
  const ferruleGeo = makeLatheProfile([
    [0, 0],
    [0.068 * S, 0],
    [0.074 * S, 0.022 * S],
    [0.068 * S, 0.062 * S],
    [0.056 * S, L.ferruleH],
    [0, L.ferruleH]
  ], 20, [1.0, 1.0, 0.76]);
  const ferrule = markNamedPart(makeMesh('peeler_ferrule_collar', ferruleGeo, matSteel));
  ferrule.position.set(0, L.neckY - 0.008 * S, 0);
  animGroup.add(ferrule);
  ferruleGeo.dispose();

  const rRivet = 0.012 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sz of [-1, 1]) {
    const rivet = makeMesh(`peeler_ferrule_rivet_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
    rivet.position.set(0, L.neckY + L.ferruleH * 0.42, sz * 0.052 * S);
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  const statusPipGeo = makeRoundedBox(0.044 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  const statusPip = makeMesh('peeler_status_pip', statusPipGeo, matGlow, false);
  statusPip.position.set(0, L.neckY + 0.008 * S, 0.052 * S);
  animGroup.add(statusPip);
  statusPipGeo.dispose();

  // --- Twin Y-Shaped Wishbone Fork Arms, Axle Bosses & Asymmetric Potato-Eye Scooper ---
  const bossGeo = makeLatheProfile([
    [0, -0.018 * S],
    [0.028 * S, -0.018 * S],
    [0.030 * S, 0.014 * S],
    [0.022 * S, 0.022 * S],
    [0, 0.022 * S]
  ], 16);
  const capGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const armPts = [
      [sx * 0.022 * S, L.forkBaseY - 0.024 * S, 0],
      [sx * (L.forkHalfW * 0.56), L.forkBaseY + 0.075 * S, 0],
      [sx * (L.forkHalfW * 0.96), L.forkBaseY + 0.20 * S, 0],
      [sx * L.forkHalfW, L.bladeY + 0.010 * S, 0]
    ];
    const armRadii = [0.024 * S, 0.021 * S, 0.018 * S, 0.018 * S];
    const armGeo = makeTaperedTube(armPts, armRadii, 18, 10, {
      profile: 'strap',
      aspect: 1.55,
      widthHint: [0, 0, 1]
    });
    const armMesh = markNamedPart(makeMesh(`peeler_fork_arm_${sideTag}`, armGeo, matSteel));
    animGroup.add(armMesh);
    armGeo.dispose();

    const boss = makeMesh(`peeler_axle_boss_${sideTag}`, bossGeo, matSteel);
    boss.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    boss.position.set(sx * L.forkHalfW, L.bladeY, 0);
    animGroup.add(boss);

    const cap = makeMesh(`peeler_axle_cap_${sideTag}`, capGeo, matTrim);
    cap.position.set(sx * (L.forkHalfW + 0.018 * S), L.bladeY, 0);
    animGroup.add(cap);
  }
  bossGeo.dispose();
  capGeo.dispose();

  // Asymmetric Potato-Eye Gouger Loop on +X Arm
  const scoopBaseX = L.forkHalfW * 0.90;
  const scoopBaseY = L.forkBaseY + 0.175 * S;
  const scoopPts = [
    [scoopBaseX - 0.010 * S, scoopBaseY - 0.032 * S, 0],
    [scoopBaseX + 0.048 * S, scoopBaseY - 0.018 * S, 0],
    [scoopBaseX + 0.062 * S, scoopBaseY + 0.008 * S, 0],
    [scoopBaseX + 0.044 * S, scoopBaseY + 0.032 * S, 0],
    [scoopBaseX - 0.006 * S, scoopBaseY + 0.030 * S, 0]
  ];
  const scoopGeo = makeTaperedTube(scoopPts, 0.010 * S, 14, 8, {
    profile: 'strap',
    aspect: 1.4,
    widthHint: [0, 0, 1]
  });
  const scoopMesh = markNamedPart(makeMesh('peeler_eye_scooper', scoopGeo, matSteel));
  animGroup.add(scoopMesh);
  scoopGeo.dispose();

  const gussetGeo = makeRoundedBox(0.026 * S, 0.068 * S, 0.022 * S, 0.006 * S, 1, 2.5);
  const gusset = makeMesh('peeler_eye_gusset', gussetGeo, matSteel);
  gusset.position.set(scoopBaseX + 0.004 * S, scoopBaseY, 0);
  animGroup.add(gusset);
  gussetGeo.dispose();

  // --- Articulated Zeroed Swivel Blade Assembly (blade_swivel_pivot) ---
  const bladePivot = markNamedPart(mountPivotAtLocal('blade_swivel_pivot', animGroup, [0, L.bladeY, 0], {
    role: 'blade_swivel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-32, 32] }
  }));

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.038 * S, 0.072 * S, 0.006 * S, 1, 2.6));
  const halfBladeSpan = L.bladeSpan * 0.5;
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `peeler_blade_pin_${sideTag}`,
      [sx * (L.forkHalfW + 0.004 * S), 0, 0],
      [sx * (halfBladeSpan - 0.008 * S), 0, 0],
      0.011 * S,
      matSteel,
      { embed: 0.006 * S, radialSeg: 10, parent: bladePivot }
    );

    const cheek = makeMesh(`peeler_blade_cheek_${sideTag}`, cheekGeo, matSteel);
    cheek.position.set(sx * halfBladeSpan, 0, 0);
    bladePivot.add(cheek);
  }
  cheekGeo.dispose();

  // Twin Parallel Curved Cutting Rails with Open Central Peel Slot
  const railProfile = [
    [-0.018 * S, -0.004 * S],
    [0.018 * S, -0.006 * S],
    [0.022 * S, 0.003 * S],
    [0.002 * S, 0.008 * S],
    [-0.020 * S, 0.003 * S]
  ];
  const railGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(railProfile, L.bladeSpan + 0.016 * S, 0.0025 * S, {
    axis: 'x',
    cornerRadius: 0.002 * S,
    bevelSegments: 1
  }));
  const railFront = markNamedPart(makeMesh('peeler_blade_rail_f', railGeo, matBlade));
  railFront.position.set(0, 0.006 * S, 0.024 * S);
  railFront.rotation.x = 0.22;
  bladePivot.add(railFront);

  const railBack = markNamedPart(makeMesh('peeler_blade_rail_b', railGeo, matBlade));
  railBack.position.set(0, 0.006 * S, -0.024 * S);
  railBack.rotation.x = -0.22;
  bladePivot.add(railBack);
  railGeo.dispose();

  // --- Optional Translucent Snap-On Safety Blade Guard ---
  if (hasBladeGuard) {
    const guardProfile = [
      [-0.056 * S, -0.036 * S],
      [-0.056 * S, 0.030 * S],
      [-0.038 * S, 0.048 * S],
      [0.038 * S, 0.048 * S],
      [0.056 * S, 0.030 * S],
      [0.056 * S, -0.036 * S],
      [0.044 * S, -0.036 * S],
      [0.044 * S, 0.024 * S],
      [0.030 * S, 0.036 * S],
      [-0.030 * S, 0.036 * S],
      [-0.044 * S, 0.024 * S],
      [-0.044 * S, -0.036 * S]
    ];
    const guardGeo = makeBeveledExtrude(guardProfile, L.bladeSpan + 0.042 * S, 0.004 * S, {
      axis: 'x',
      cornerRadius: 0.005 * S,
      bevelSegments: 2
    });
    const guardMesh = markNamedPart(makeMesh('peeler_blade_guard', guardGeo, matGuard, false));
    guardMesh.position.set(0, L.bladeY + 0.004 * S, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const clipGeo = makeRoundedBox(0.018 * S, 0.052 * S, 0.056 * S, 0.005 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
      const clip = makeMesh(`peeler_guard_clip_${sx > 0 ? 'l' : 'r'}`, clipGeo, matTrim);
      clip.position.set(sx * (halfBladeSpan + 0.016 * S), L.bladeY - 0.018 * S, 0);
      animGroup.add(clip);
    }
    clipGeo.dispose();
  }

  addSocket('label_anchor', animGroup, [0, L.bladeY + 0.16 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('grip', animGroup, [0, L.handleMidY, 0], [0, 0, 0], {
    provides: 'tool'
  });

  addAutoCollider(animGroup, {
    name: 'col_peeler_main',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}