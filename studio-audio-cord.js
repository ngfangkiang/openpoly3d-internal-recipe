// Asset: studio_audio_cord | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Coiled braided studio audio cord with dual gold-plated TRS plugs, cinch straps, inline DAC pod, and display base.

export const meta = {
  id: 'studio_audio_cord',
  name: 'Studio Audio Cord',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'product_display', 'customizable_colorway'],
  sceneTags: ['audio', 'cord', 'cable', 'studio', 'electronics', 'product', 'showcase', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above coiled audio cord for floating product specs or price callouts',
    cable_port_l: 'Left TRS plug tip anchor for connecting into audio jacks or interfaces',
    cable_port_r: 'Right TRS plug tip anchor for connecting into headphones or speakers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_obsidian',
      options: ['studio_obsidian', 'crimson_braid', 'vintage_tweed']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coilLoops: {
      type: 'number',
      group: 'proportion',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasInlineControl: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDisplayBase: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Studio Obsidian Cord',
      values: {
        colorway: 'studio_obsidian',
        accentColor: '',
        coilLoops: 3,
        hasInlineControl: true,
        hasDisplayBase: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Loose Patch Cord',
      values: {
        colorway: 'studio_obsidian',
        accentColor: '',
        coilLoops: 2,
        hasInlineControl: false,
        hasDisplayBase: false,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Grand Vintage Tweed Pro',
      values: {
        colorway: 'vintage_tweed',
        accentColor: '',
        coilLoops: 4,
        hasInlineControl: true,
        hasDisplayBase: true,
        nightMode: false,
        scale: 1.2
      }
    },
    night_or_state: {
      label: 'Night Studio DAC Cord',
      values: {
        colorway: 'studio_obsidian',
        accentColor: '#00E5FF',
        coilLoops: 3,
        hasInlineControl: true,
        hasDisplayBase: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Crimson Inline Bare Cord',
      values: {
        colorway: 'crimson_braid',
        accentColor: '#FF9E2C',
        coilLoops: 2,
        hasInlineControl: true,
        hasDisplayBase: false,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'studio_overear_headphones',
    'usb_c_braided_cable',
    'desktop_audio_interface',
    'studio_condenser_mic'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeBeveledExtrude, makeCogPoints,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_obsidian', 'crimson_braid', 'vintage_tweed'], 'studio_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coilLoops = clampInt(options.coilLoops, 2, 4, 3);
  const hasInlineControl = options.hasInlineControl !== undefined ? Boolean(options.hasInlineControl) : true;
  const hasDisplayBase = options.hasDisplayBase !== undefined ? Boolean(options.hasDisplayBase) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, coilLoops, hasInlineControl, hasDisplayBase, nightMode, scale: S
  });

  const PALETTES = {
    studio_obsidian: {
      jacket: '#2B313B',
      rubber: '#1E222A',
      metal: '#B8C4D0',
      gold: '#E5B44B',
      strap: '#4A5260',
      base: '#242933',
      glow: '#00E5FF'
    },
    crimson_braid: {
      jacket: '#B83242',
      rubber: '#23262E',
      metal: '#3A414A',
      gold: '#E8B84A',
      strap: '#5A3A22',
      base: '#2B2426',
      glow: '#FF9E2C'
    },
    vintage_tweed: {
      jacket: '#C49A5B',
      rubber: '#2C241E',
      metal: '#D4A24C',
      gold: '#F0C451',
      strap: '#6E4726',
      base: '#332820',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_obsidian;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const rCable = 0.028 * S;
  const rBarrel = 0.042 * S;
  const rShaft = 0.015 * S;
  const footH = hasDisplayBase ? 0.020 * S : 0;
  const baseH = hasDisplayBase ? 0.082 * S : 0;
  const deckY = footH + baseH;
  const coilRx = 0.30 * S;
  const coilRz = 0.22 * S;
  const coilCenterZ = -0.07 * S;
  const loopStepY = rCable * 1.84;
  const bundleH = rCable * 2.0 + (coilLoops - 1) * loopStepY;
  const topY = deckY + bundleH + 0.04 * S;

  const L = strictLayout({
    S,
    rCable,
    rBarrel,
    rShaft,
    footH,
    baseH,
    deckY,
    baseW: 0.92 * S,
    baseD: 0.78 * S,
    coilRx,
    coilRz,
    coilCenterZ,
    loopStepY,
    bundleH,
    topY,
    plugBootLen: 0.068 * S,
    plugBarrelLen: 0.118 * S,
    plugShaftLen: 0.124 * S,
    podW: 0.076 * S,
    podH: 0.046 * S,
    podD: 0.152 * S
  });

  const matJacket = makeMat('mat_cable_jacket', 'primary_surface', {
    color: pal.jacket, roughness: 0.76, metalness: 0.04, microKind: 'woven_basket'
  });
  const matRubber = makeMat('mat_rubber_boot', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_plug_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'knurled_grip'
  });
  const matGold = makeMat('mat_plug_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
  });
  const matStrap = makeMat('mat_strap_cloth', 'cloth_accent', {
    color: pal.strap, roughness: 0.72, metalness: 0.03, microKind: 'leather'
  });
  const matBase = makeMat('mat_display_base', 'secondary_trim', {
    color: pal.base, roughness: 0.80, metalness: 0.05, microKind: 'rubber'
  });
  const matLed = makeMat('mat_led_accent', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_obsidian;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cable_jacket) matByName.mat_cable_jacket.color.set(p.jacket);
    if (matByName.mat_rubber_boot) matByName.mat_rubber_boot.color.set(p.rubber);
    if (matByName.mat_plug_metal) matByName.mat_plug_metal.color.set(p.metal);
    if (matByName.mat_plug_gold) matByName.mat_plug_gold.color.set(p.gold);
    if (matByName.mat_strap_cloth) matByName.mat_strap_cloth.color.set(p.strap);
    if (matByName.mat_display_base) matByName.mat_display_base.color.set(p.base);
    if (matByName.mat_led_accent) {
      matByName.mat_led_accent.color.set(g);
      setDayEmissive(matByName.mat_led_accent, g, 0.28);
      setNightEmissive(matByName.mat_led_accent, g, 1.45);
    }
    if (matByName.mat_plaque_decal) {
      setDayEmissive(matByName.mat_plaque_decal, g, 0.20);
      setNightEmissive(matByName.mat_plaque_decal, g, 1.20);
    }
    if (matByName.mat_pod_oled_decal) {
      setDayEmissive(matByName.mat_pod_oled_decal, g, 0.30);
      setNightEmissive(matByName.mat_pod_oled_decal, g, 1.35);
    }
  });

  // 1. Optional Studio Display Base + Plaque + Rear Vent + Plug Cradles
  if (hasDisplayBase) {
    const baseGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.026 * S, 3, roleProfile.smoothness);
    const baseMesh = markNamedPart(makeMesh('cord_display_base', baseGeo, matBase));
    baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0.02 * S);
    animGroup.add(baseMesh);
    baseGeo.dispose();

    const footGeo = makeRoundedBox(0.11 * S, L.footH + 0.008 * S, 0.11 * S, 0.010 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`base_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
        foot.position.set(sx * (L.baseW * 0.40), L.footH * 0.5 + 0.004 * S, 0.02 * S + sz * (L.baseD * 0.38));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const plaqueHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.060 * S, 0.032 * S, 0.009 * S, 2, 2.6));
    const plaqueHousing = markNamedPart(makeMesh('base_spec_plaque', plaqueHousingGeo, matMetal));
    mountOnBounds(plaqueHousing, baseMesh, '+z', 0.010 * S, [0, 0, 0], animGroup);
    plaqueHousingGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#141820';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#F2F5F9';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('TRS 6.35 PRO', 28, h * 0.42, w - 56);
      ctx2d.fillStyle = glowHex;
      ctx2d.font = 'bold 26px monospace';
      ctx2d.fillText('OFC BRAIDED  24K', 28, h * 0.74, w - 56);
    }, {
      width: 512, height: 128, roughness: 0.24, metalness: 0.12,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.20,
      nightUseAccent: true
    });
    mountSurfaceDecal('base_spec_plaque_face', plaqueHousing, matPlaqueDecal, [0.27 * S, 0.044 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearBayGeo = makeRecessedPanel(0.46 * S, 0.052 * S, 0.030 * S, 0.014 * S, 0.018 * S, 0.005 * S, { upAxis: '-z' });
    const rearBay = makeMesh('base_rear_vent_bay', rearBayGeo, matRubber);
    rearBay.position.set(0, L.footH + L.baseH * 0.52, 0.02 * S - L.baseD * 0.5 + 0.008 * S);
    animGroup.add(rearBay);
    rearBayGeo.dispose();

    const cradleGeo = makeRoundedBox(0.11 * S, 0.024 * S, 0.08 * S, 0.008 * S, 2, 2.5);
    for (const [cx, cz, cyaw, tag] of [[-0.21 * S, 0.23 * S, -0.32, 'l'], [0.21 * S, 0.24 * S, 0.24, 'r']]) {
      const cradle = makeMesh(`plug_cradle_${tag}`, cradleGeo, matRubber);
      cradle.position.set(cx, L.deckY + 0.008 * S, cz);
      cradle.rotation.y = cyaw;
      animGroup.add(cradle);
    }
    cradleGeo.dispose();
  }

  // 2. Coiled Braided Cable Loops (Stacked Oval Bundle)
  const coilPtsCount = lodSeg(32, 20);
  const coilRadialSeg = lodSeg(12, 8);
  for (let i = 0; i < coilLoops; i++) {
    const yBase = L.deckY + L.rCable - (hasDisplayBase ? 0.005 * S : 0) + i * L.loopStepY;
    const rx = L.coilRx - i * 0.008 * S;
    const rz = L.coilRz - i * 0.006 * S;
    const pts = [];
    for (let k = 0; k < coilPtsCount; k++) {
      const th = (k / coilPtsCount) * Math.PI * 2;
      const waveY = Math.sin(th * 2.0 + i * 1.15) * (L.rCable * 0.10);
      pts.push([
        Math.cos(th) * rx,
        yBase + waveY,
        L.coilCenterZ + Math.sin(th) * rz
      ]);
    }
    const loopGeo = makeTaperedTube(pts, L.rCable, lodSeg(42, 24), coilRadialSeg, { closed: true });
    const loopMesh = markNamedPart(makeMesh(`cord_coil_loop_${i + 1}`, loopGeo, matJacket));
    animGroup.add(loopMesh);
    loopGeo.dispose();
  }

  // 3. Cinch Straps (Back Primary Strap with Buckle + Asymmetric Side Strap)
  const strapConfigs = [
    {
      name: 'back',
      cx: 0,
      cz: L.coilCenterZ - L.coilRz + (coilLoops - 1) * 0.003 * S,
      yaw: 0,
      hasTab: true
    },
    {
      name: 'side_l',
      cx: -L.coilRx + (coilLoops - 1) * 0.004 * S,
      cz: L.coilCenterZ - 0.02 * S,
      yaw: Math.PI * 0.5,
      hasTab: false
    }
  ];

  const rStrap = 0.008 * S;
  const strapHalfH = L.bundleH * 0.5 + 0.006 * S;
  const strapHalfT = L.rCable * 1.18 + (coilLoops - 1) * 0.004 * S;
  const strapCenterY = L.deckY + L.bundleH * 0.5 - (hasDisplayBase ? 0.004 * S : 0);

  for (const cfg of strapConfigs) {
    const strapGrp = makeGroup(`cinch_strap_${cfg.name}`);
    strapGrp.position.set(cfg.cx, strapCenterY, cfg.cz);
    strapGrp.rotation.y = cfg.yaw;
    animGroup.add(strapGrp);

    const sPts = [];
    for (let k = 0; k < 16; k++) {
      const a = (k / 16) * Math.PI * 2;
      sPts.push([0, Math.sin(a) * strapHalfH, Math.cos(a) * strapHalfT]);
    }
    const strapGeo = makeTaperedTube(sPts, rStrap, 28, 8, {
      closed: true, profile: 'strap', aspect: 2.8, widthHint: [1, 0, 0]
    });
    strapGrp.add(markNamedPart(makeMesh(`strap_band_${cfg.name}`, strapGeo, matStrap)));
    strapGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.036 * S, 0.005 * S, 2, 2.5));
    const buckle = makeMesh(`strap_buckle_${cfg.name}`, buckleGeo, matMetal);
    buckle.position.set(0, strapHalfH + 0.004 * S, 0);
    strapGrp.add(buckle);
    buckleGeo.dispose();

    if (cfg.hasTab) {
      const tabGeo = makeRoundedBox(0.044 * S, 0.012 * S, 0.068 * S, 0.004 * S, 2, 2.4);
      const tab = makeMesh('strap_pull_tab', tabGeo, matStrap);
      tab.position.set(0, strapHalfH + 0.008 * S, -0.042 * S);
      tab.rotation.x = 0.24;
      strapGrp.add(tab);
      tabGeo.dispose();

      const rivetGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.016 * S, 10);
      const rivet = makeMesh('strap_tab_rivet', rivetGeo, matGold);
      rivet.position.set(0, strapHalfH + 0.014 * S, -0.052 * S);
      rivet.rotation.x = 0.24;
      strapGrp.add(rivet);
      rivetGeo.dispose();
    }
  }

  // 4. Sweeping Foreground Cable Leads (Embedded Inside Coil -> Plug Tails)
  const plugBaseY = L.deckY + L.rBarrel - (hasDisplayBase ? 0.004 * S : 0.002 * S);
  const plugLOrigin = [-0.24 * S, plugBaseY, 0.16 * S];
  const plugLYaw = -0.32;
  const plugROrigin = [0.24 * S, plugBaseY, 0.17 * S];
  const plugRYaw = 0.24;

  const leadLPts = [
    [-L.coilRx * 0.68, L.deckY + L.rCable * 1.1, L.coilCenterZ + L.coilRz * 0.68],
    [-L.coilRx * 0.92, L.deckY + L.rCable * 1.35, 0.03 * S],
    [-0.27 * S, plugBaseY + 0.006 * S, 0.10 * S],
    [plugLOrigin[0] - Math.sin(plugLYaw) * 0.025 * S, plugBaseY, plugLOrigin[2] - Math.cos(plugLYaw) * 0.025 * S],
    [plugLOrigin[0] + Math.sin(plugLYaw) * 0.018 * S, plugBaseY, plugLOrigin[2] + Math.cos(plugLYaw) * 0.018 * S]
  ];
  const leadLGeo = makeTaperedTube(leadLPts, L.rCable, lodSeg(24, 16), coilRadialSeg, { capEnds: true });
  animGroup.add(markNamedPart(makeMesh('cord_lead_l', leadLGeo, matJacket)));
  leadLGeo.dispose();

  const leadRPts = [
    [L.coilRx * 0.68, L.deckY + L.rCable * 1.1, L.coilCenterZ + L.coilRz * 0.68],
    [L.coilRx * 0.90, L.deckY + L.rCable * 1.25, 0.01 * S],
    [0.25 * S, plugBaseY + 0.004 * S, 0.09 * S],
    [plugROrigin[0] - Math.sin(plugRYaw) * 0.025 * S, plugBaseY, plugROrigin[2] - Math.cos(plugRYaw) * 0.025 * S],
    [plugROrigin[0] + Math.sin(plugRYaw) * 0.018 * S, plugBaseY, plugROrigin[2] + Math.cos(plugRYaw) * 0.018 * S]
  ];
  const leadRGeo = makeTaperedTube(leadRPts, L.rCable, lodSeg(24, 16), coilRadialSeg, { capEnds: true });
  animGroup.add(markNamedPart(makeMesh('cord_lead_r', leadRGeo, matJacket)));
  leadRGeo.dispose();

  // 5. Dual Hero Gold-Plated TRS Plugs (Watertight Lathe Profiles Along Local +Z)
  const latheSeg = lodSeg(16, 12);
  const bootGeo = makeLatheProfile([
    [0, 0],
    [L.rCable * 1.18, 0],
    [L.rCable * 1.22, 0.012 * S],
    [L.rCable * 1.06, 0.016 * S],
    [L.rCable * 1.26, 0.024 * S],
    [L.rCable * 1.12, 0.030 * S],
    [L.rCable * 1.32, 0.040 * S],
    [L.rCable * 1.20, 0.046 * S],
    [L.rBarrel * 0.90, L.plugBootLen],
    [0, L.plugBootLen]
  ], latheSeg, null, 45);
  bootGeo.rotateX(Math.PI * 0.5);

  const zB0 = L.plugBootLen - 0.006 * S;
  const zB1 = zB0 + L.plugBarrelLen;
  const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, zB0],
    [L.rBarrel * 0.84, zB0],
    [L.rBarrel, zB0 + 0.012 * S],
    [L.rBarrel, zB0 + 0.044 * S],
    [L.rBarrel * 0.90, zB0 + 0.052 * S],
    [L.rBarrel * 0.90, zB0 + 0.084 * S],
    [L.rBarrel, zB0 + 0.092 * S],
    [L.rBarrel, zB1 - 0.010 * S],
    [L.rBarrel * 0.82, zB1],
    [0, zB1]
  ], latheSeg, null, 40));
  barrelGeo.rotateX(Math.PI * 0.5);

  const ringBandGeo = makeLatheProfile([
    [0, zB0 + 0.098 * S],
    [L.rBarrel * 1.04, zB0 + 0.098 * S],
    [L.rBarrel * 1.04, zB0 + 0.107 * S],
    [0, zB0 + 0.107 * S]
  ], latheSeg, null, 40);
  ringBandGeo.rotateX(Math.PI * 0.5);

  const collarGeo = makeLatheProfile([
    [0, zB1 - 0.004 * S],
    [L.rBarrel * 0.62, zB1 - 0.004 * S],
    [L.rBarrel * 0.58, zB1 + 0.018 * S],
    [L.rShaft * 1.25, zB1 + 0.022 * S],
    [0, zB1 + 0.022 * S]
  ], latheSeg, null, 40);
  collarGeo.rotateX(Math.PI * 0.5);

  const zS0 = zB1 + 0.018 * S;
  const sleeveGeo = makeLatheProfile([
    [0, zS0],
    [L.rShaft, zS0],
    [L.rShaft, zS0 + 0.054 * S],
    [0, zS0 + 0.054 * S]
  ], latheSeg, null, 40);
  sleeveGeo.rotateX(Math.PI * 0.5);

  const ins1Geo = makeLatheProfile([
    [0, zS0 + 0.053 * S],
    [L.rShaft * 0.96, zS0 + 0.053 * S],
    [L.rShaft * 0.96, zS0 + 0.063 * S],
    [0, zS0 + 0.063 * S]
  ], latheSeg, null, 40);
  ins1Geo.rotateX(Math.PI * 0.5);

  const trsRingGeo = makeLatheProfile([
    [0, zS0 + 0.062 * S],
    [L.rShaft, zS0 + 0.062 * S],
    [L.rShaft, zS0 + 0.084 * S],
    [0, zS0 + 0.084 * S]
  ], latheSeg, null, 40);
  trsRingGeo.rotateX(Math.PI * 0.5);

  const ins2Geo = makeLatheProfile([
    [0, zS0 + 0.083 * S],
    [L.rShaft * 0.96, zS0 + 0.083 * S],
    [L.rShaft * 0.96, zS0 + 0.093 * S],
    [0, zS0 + 0.093 * S]
  ], latheSeg, null, 40);
  ins2Geo.rotateX(Math.PI * 0.5);

  const tipEndZ = zS0 + L.plugShaftLen;
  const tipGeo = makeLatheProfile([
    [0, zS0 + 0.092 * S],
    [L.rShaft * 0.86, zS0 + 0.092 * S],
    [L.rShaft * 1.06, zS0 + 0.104 * S],
    [L.rShaft * 0.72, zS0 + 0.118 * S],
    [L.rShaft * 0.28, tipEndZ - 0.002 * S],
    [0, tipEndZ]
  ], latheSeg, null, 40);
  tipGeo.rotateX(Math.PI * 0.5);

  const plugDefs = [
    { tag: 'l', pos: plugLOrigin, yaw: plugLYaw },
    { tag: 'r', pos: plugROrigin, yaw: plugRYaw }
  ];

  for (const pd of plugDefs) {
    const plugGrp = markNamedPart(makeGroup(`audio_plug_${pd.tag}`));
    plugGrp.position.set(pd.pos[0], pd.pos[1], pd.pos[2]);
    plugGrp.rotation.y = pd.yaw;
    animGroup.add(plugGrp);

    plugGrp.add(makeMesh(`plug_boot_${pd.tag}`, bootGeo, matRubber));
    plugGrp.add(makeMesh(`plug_barrel_${pd.tag}`, barrelGeo, matMetal));
    plugGrp.add(makeMesh(`plug_led_ring_${pd.tag}`, ringBandGeo, matLed, false));
    plugGrp.add(makeMesh(`plug_collar_${pd.tag}`, collarGeo, matGold));
    plugGrp.add(makeMesh(`plug_sleeve_${pd.tag}`, sleeveGeo, matGold));
    plugGrp.add(makeMesh(`plug_insulator_1_${pd.tag}`, ins1Geo, matRubber));
    plugGrp.add(makeMesh(`plug_ring_${pd.tag}`, trsRingGeo, matGold));
    plugGrp.add(makeMesh(`plug_insulator_2_${pd.tag}`, ins2Geo, matRubber));
    plugGrp.add(makeMesh(`plug_tip_${pd.tag}`, tipGeo, matGold));

    addSocket(`cable_port_${pd.tag}`, plugGrp, [0, 0, tipEndZ], [0, 0, 0], {
      provides: 'pipe_port'
    });
  }

  bootGeo.dispose();
  barrelGeo.dispose();
  ringBandGeo.dispose();
  collarGeo.dispose();
  sleeveGeo.dispose();
  ins1Geo.dispose();
  trsRingGeo.dispose();
  ins2Geo.dispose();
  tipGeo.dispose();

  // 6. Optional Inline DAC / Volume Controller Pod on Right Lead
  if (hasInlineControl) {
    const podCenterY = L.deckY + L.podH * 0.5 - (hasDisplayBase ? 0.003 * S : 0);
    const podGrp = markNamedPart(makeGroup('inline_dac_controller'));
    podGrp.position.set(0.255 * S, podCenterY, 0.075 * S);
    podGrp.rotation.y = 0.08;
    animGroup.add(podGrp);

    const podBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.podW, L.podH, L.podD, 0.012 * S, 3, 2.6));
    const podBody = makeMesh('inline_pod_housing', podBodyGeo, matMetal);
    podGrp.add(podBody);
    podBodyGeo.dispose();

    const podRecessGeo = makeRecessedPanel(L.podW * 0.72, 0.014 * S, L.podD * 0.62, 0.008 * S, 0.007 * S, 0.003 * S, { upAxis: '+y' });
    const podRecess = makeMesh('inline_pod_deck', podRecessGeo, matRubber);
    podRecess.position.set(0, L.podH * 0.5 - 0.004 * S, -0.008 * S);
    podGrp.add(podRecess);
    podRecessGeo.dispose();

    const matPodOled = makeCanvasDecal('mat_pod_oled_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#0D1117';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = glowHex;
      for (let b = 0; b < 6; b++) {
        const bh = 36 + ((b * 29) % 72);
        ctx2d.fillRect(28 + b * 34, h * 0.56 - bh * 0.5, 22, bh);
      }
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 34px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('-12 dB', w * 0.5, h * 0.84, w - 32);
    }, {
      width: 256, height: 320, transparent: false, roughness: 0.14, metalness: 0.05,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
      nightUseAccent: true
    });
    mountSurfaceDecal('inline_pod_oled', podBody, matPodOled, [L.podW * 0.58, L.podD * 0.48], {
      face: '+y', offsetUV: [0, 0.008 * S], surfaceOffset: 0.0045 * S, parent: podGrp
    });

    const muteBtnGeo = makeRoundedBox(0.026 * S, 0.012 * S, 0.022 * S, 0.004 * S, 2, 2.4);
    const muteBtn = makeMesh('inline_mute_button', muteBtnGeo, matRubber);
    muteBtn.position.set(-0.008 * S, L.podH * 0.5 + 0.003 * S, 0.050 * S);
    podGrp.add(muteBtn);
    muteBtnGeo.dispose();

    const ledDotGeo = new THREE.SphereGeometry(0.007 * S, 10, 8);
    const ledDot = makeMesh('inline_status_led', ledDotGeo, matLed, false);
    ledDot.position.set(0.018 * S, L.podH * 0.5 + 0.002 * S, 0.050 * S);
    podGrp.add(ledDot);
    ledDotGeo.dispose();

    const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', podGrp, [L.podW * 0.48, 0.002 * S, 0.012 * S], {
      role: 'volume_dial', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-180, 180] }
    }));
    const dialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      makeCogPoints(14, 0.022 * S, 0.019 * S, 0.5),
      0.016 * S, 0.003 * S, { axis: 'x', bevelSegments: 1 }
    ));
    dialPivot.add(makeMesh('inline_volume_wheel', dialGeo, matGold));
    dialGeo.dispose();

    const podCollarGeo = makeLatheProfile([
      [0, 0],
      [L.rCable * 1.24, 0],
      [L.rCable * 1.12, 0.024 * S],
      [0, 0.024 * S]
    ], 12, null, 40);
    podCollarGeo.rotateX(Math.PI * 0.5);
    const collarF = makeMesh('inline_collar_front', podCollarGeo, matRubber);
    collarF.position.set(0, 0, L.podD * 0.5 - 0.004 * S);
    const collarB = makeMesh('inline_collar_rear', podCollarGeo, matRubber);
    collarB.position.set(0, 0, -L.podD * 0.5 + 0.004 * S);
    collarB.rotation.y = Math.PI;
    podGrp.add(collarF, collarB);
    podCollarGeo.dispose();
  }

  addSocket('label_anchor', animGroup, [0, L.topY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_audio_cord_main',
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