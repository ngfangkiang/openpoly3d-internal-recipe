// Asset: vinyl_record_crate | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: #11 interactive_prop | RigClass: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'vinyl_record_crate',
  name: 'Vinyl Record Crate',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['retro', 'vinyl', 'record', 'crate', 'music', 'prop', 'audio', 'storage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside crate record bay for featured LP album or collectible item',
    top_stack: 'Top surface of closed dust-cover lid for stacking headphones or small props',
    slot_1: 'Front-facing featured vinyl sleeve display slot',
    slot_2: 'Mid-bay vinyl category divider slot'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vintage_walnut',
      options: ['vintage_walnut', 'neon_synthwave', 'studio_birch']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crateWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.44,
      max: 0.76,
      step: 0.04
    },
    recordCount: {
      type: 'number',
      group: 'structure',
      default: 8,
      min: 4,
      max: 12,
      step: 2
    },
    hasDustCoverLid: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.65,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Vintage Walnut Record Crate',
      values: {
        colorway: 'vintage_walnut',
        accentColor: '',
        crateWidth: 0.56,
        recordCount: 8,
        hasDustCoverLid: true,
        openAmount: 0.65,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Open Singles Bin',
      values: {
        colorway: 'studio_birch',
        accentColor: '',
        crateWidth: 0.44,
        recordCount: 4,
        hasDustCoverLid: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Archival Tour Flight Crate',
      values: {
        colorway: 'vintage_walnut',
        accentColor: '#FF9E2C',
        crateWidth: 0.76,
        recordCount: 12,
        hasDustCoverLid: true,
        openAmount: 0.85,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Neon Synthwave DJ Crate',
      values: {
        colorway: 'neon_synthwave',
        accentColor: '#00E5FF',
        crateWidth: 0.60,
        recordCount: 10,
        hasDustCoverLid: true,
        openAmount: 0.75,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Wide Studio Browser Crate',
      values: {
        colorway: 'studio_birch',
        accentColor: '#FF3B6B',
        crateWidth: 0.68,
        recordCount: 6,
        hasDustCoverLid: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.10
      }
    }
  },
  relatedAssets: [
    'vintage_turntable_deck',
    'studio_monitor_speaker',
    'retro_boombox_stereo',
    'neon_record_shop_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vintage_walnut', 'neon_synthwave', 'studio_birch'], 'vintage_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.44, 0.76, 0.56);
  const recordCount = clampInt(options.recordCount, 4, 12, 8);
  const hasDustCoverLid = options.hasDustCoverLid !== undefined ? Boolean(options.hasDustCoverLid) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.65);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, crateWidth, recordCount, hasDustCoverLid, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    vintage_walnut: {
      wood: '#8C5832',
      woodDark: '#5E3A1E',
      metal: '#3A414A',
      brass: '#D4A24C',
      felt: '#C93B4B',
      vinyl: '#1E2229',
      sleeveA: '#E2C285',
      sleeveB: '#2F6FD6',
      sleeveC: '#C93B4B',
      sleeveD: '#3B8C5A',
      glass: '#8FD3F4',
      glow: '#FF9E2C'
    },
    neon_synthwave: {
      wood: '#2E333B',
      woodDark: '#1F2329',
      metal: '#B8C4D0',
      brass: '#FF3B6B',
      felt: '#2F6FD6',
      vinyl: '#16191F',
      sleeveA: '#FF3B6B',
      sleeveB: '#00E5FF',
      sleeveC: '#FFF6E5',
      sleeveD: '#2F6FD6',
      glass: '#8FD3F4',
      glow: '#00E5FF'
    },
    studio_birch: {
      wood: '#D8B589',
      woodDark: '#9C6B3F',
      metal: '#525964',
      brass: '#D4A24C',
      felt: '#3B8C5A',
      vinyl: '#20242B',
      sleeveA: '#2F6FD6',
      sleeveB: '#C93B4B',
      sleeveC: '#E2C285',
      sleeveD: '#56A846',
      glass: '#EEF5FB',
      glow: '#FF3B6B'
    }
  };

  const pal = PALETTES[colorway] || PALETTES.vintage_walnut;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = crateWidth * S;
  const baseH = 0.36 * S;
  const baseD = 0.48 * S;
  const footH = 0.032 * S;
  const wallT = 0.034 * S;
  const recessD = baseH * 0.78;
  const floorY = footH + (baseH - recessD);
  const innerW = baseW - wallT * 2.2;
  const innerD = baseD - wallT * 2.2;
  const slatGap = 0.014 * S;
  const slatH = 0.072 * S;
  const cornerW = 0.048 * S;
  const lidH = 0.068 * S;
  const lidWallT = 0.018 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5 + 0.018 * S;
  const rDisc = Math.min(innerW * 0.44, 0.175 * S);
  const sleeveW = Math.min(innerW * 0.90, 0.36 * S);
  const sleeveH = 0.35 * S;
  const sleeveThick = 0.014 * S;
  const rRivet = 0.009 * S;

  const L = strictLayout({
    S,
     crateWidth,
    recordCount,
    hasDustCoverLid,
    openAmount,
    baseW,
    baseH,
    baseD,
    footH,
    wallT,
    recessD,
    floorY,
    innerW,
    innerD,
    slatGap,
    slatH,
    cornerW,
    lidH,
    lidWallT,
    lidHingeY,
    lidHingeZ,
    rDisc,
    sleeveW,
    sleeveH,
    sleeveThick,
    rRivet
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matWood = makeMat('mat_crate_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.03,
    weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_crate_wood_dark', 'secondary_trim', {
    color: pal.woodDark,
    roughness: 0.78,
    metalness: 0.04,
    microTexture: true,
    microKind: 'wood'
  });
  const matMetal = makeMat('mat_crate_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_crate_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matFelt = makeMat('mat_crate_felt', 'cloth_accent', {
    color: pal.felt,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_crate_leather', 'secondary_trim', {
    color: '#5A3A22',
    roughness: 0.70,
    metalness: 0.04,
    microTexture: true,
    microKind: 'leather'
  });
  const matVinyl = makeMat('mat_vinyl_disc', 'primary_surface', {
    color: pal.vinyl,
    roughness: 0.16,
    metalness: 0.18,
    surfaceFinish: 'glossy',
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matSleeveA = makeMat('mat_sleeve_a', 'primary_surface', {
    color: pal.sleeveA,
    roughness: 0.46,
    metalness: 0.04
  });
  const matSleeveB = makeMat('mat_sleeve_b', 'primary_surface', {
    color: pal.sleeveB,
    roughness: 0.44,
    metalness: 0.04
  });
  const matSleeveC = makeMat('mat_sleeve_c', 'primary_surface', {
    color: pal.sleeveC,
    roughness: 0.46,
    metalness: 0.04
  });
  const matSleeveD = makeMat('mat_sleeve_d', 'primary_surface', {
    color: pal.sleeveD,
    roughness: 0.48,
    metalness: 0.04
  });
  const matGlass = makeMat('mat_dust_cover_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.38,
    depthWrite: false
  });
  const matGlow = makeMat('mat_crate_led_strip', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.15,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vintage_walnut;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_crate_wood) matByName.mat_crate_wood.color.set(p.wood);
    if (matByName.mat_crate_wood_dark) matByName.mat_crate_wood_dark.color.set(p.woodDark);
    if (matByName.mat_crate_metal) matByName.mat_crate_metal.color.set(p.metal);
    if (matByName.mat_crate_brass) matByName.mat_crate_brass.color.set(p.brass);
    if (matByName.mat_crate_felt) matByName.mat_crate_felt.color.set(p.felt);
    if (matByName.mat_vinyl_disc) matByName.mat_vinyl_disc.color.set(p.vinyl);
    if (matByName.mat_sleeve_a) matByName.mat_sleeve_a.color.set(p.sleeveA);
    if (matByName.mat_sleeve_b) matByName.mat_sleeve_b.color.set(p.sleeveB);
    if (matByName.mat_sleeve_c) matByName.mat_sleeve_c.color.set(p.sleeveC);
    if (matByName.mat_sleeve_d) matByName.mat_sleeve_d.color.set(p.sleeveD);
    if (matByName.mat_dust_cover_glass) matByName.mat_dust_cover_glass.color.set(p.glass);
    if (matByName.mat_crate_led_strip) {
      matByName.mat_crate_led_strip.color.set(gHex);
      setDayEmissive(matByName.mat_crate_led_strip, gHex, 0.22);
      setNightEmissive(matByName.mat_crate_led_strip, gHex, 1.45);
    }
  });

  // 1. Primary Crate Base Shell (Hollow upward cavity via makeRecessedPanel)
  const baseGeo = makeRecessedPanel(
    L.baseW,
    L.baseH,
    L.baseD,
    L.wallT,
    L.recessD,
    0.014 * S,
    { upAxis: '+y' }
  );
  const baseMesh = markNamedPart(makeMesh('crate_base_hull', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Interior felt lining pad at bottom of cavity
  const padGeo = makeRoundedBox(
    L.innerW - 0.012 * S,
    0.014 * S,
    L.innerD - 0.012 * S,
    0.004 * S,
    { smoothness: smoothVal }
  );
  const padMesh = markNamedPart(makeMesh('crate_felt_pad', padGeo, matFelt));
  padMesh.position.set(0, L.floorY + 0.007 * S, 0);
  animGroup.add(padMesh);
  padGeo.dispose();

  // 2. Exterior Slatted Side Battens & Lower Plinth Trim (Stepped to avoid coplanar Z-fighting)
  const sideBattenGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.016 * S, L.slatH, L.baseD - 0.065 * S, 0.005 * S, { smoothness: smoothVal })
  );
  const backBattenGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.baseW - 0.065 * S, L.slatH, 0.016 * S, 0.005 * S, { smoothness: smoothVal })
  );

  for (const [rIdx, yFrac] of [0.28, 0.56, 0.82].entries()) {
    const railY = L.footH + L.baseH * yFrac;
    for (const [sIdx, sx] of [-1, 1].entries()) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const batten = makeMesh(`crate_side_slat_${sideTag}_${rIdx + 1}`, sideBattenGeo, matWoodDark);
      batten.position.set(sx * (L.baseW * 0.5 + 0.005 * S), railY, 0);
      animGroup.add(batten);
    }
    const backBatten = makeMesh(`crate_back_slat_${rIdx + 1}`, backBattenGeo, matWoodDark);
    backBatten.position.set(0, railY, -(L.baseD * 0.5 + 0.005 * S));
    animGroup.add(backBatten);
  }
  sideBattenGeo.dispose();
  backBattenGeo.dispose();

  // 3. Rubberized Isolation Feet, Heavy Flight-Case Corner Bumpers & Domed Brass Rivets
  const footGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.088 * S, L.footH, 0.088 * S, 0.012 * S, { smoothness: 2.5, taper: 1.08 })
  );
  const cornerPostGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.cornerW, L.baseH + 0.012 * S, L.cornerW, 0.010 * S, { smoothness: 2.5 })
  );
  const cornerCapGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.cornerW + 0.010 * S, 0.044 * S, L.cornerW + 0.010 * S, 0.010 * S, { smoothness: 2.4 })
  );
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const xTag = sx > 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const foot = makeMesh(`crate_foot_${xTag}_${zTag}`, footGeo, matMetal);
      foot.position.set(
        sx * (L.baseW * 0.5 - 0.048 * S),
        L.footH * 0.5,
        sz * (L.baseD * 0.5 - 0.048 * S)
      );
      animGroup.add(foot);

      const post = makeMesh(`crate_corner_stile_${xTag}_${zTag}`, cornerPostGeo, matMetal);
      post.position.set(
        sx * (L.baseW * 0.5 - 0.012 * S),
        L.footH + L.baseH * 0.5,
        sz * (L.baseD * 0.5 - 0.012 * S)
      );
      animGroup.add(post);

      const botCap = makeMesh(`crate_corner_cap_bot_${xTag}_${zTag}`, cornerCapGeo, matBrass);
      botCap.position.set(
        sx * (L.baseW * 0.5 - 0.010 * S),
        L.footH + 0.022 * S,
        sz * (L.baseD * 0.5 - 0.010 * S)
      );
      animGroup.add(botCap);

      const topCap = makeMesh(`crate_corner_cap_top_${xTag}_${zTag}`, cornerCapGeo, matBrass);
      topCap.position.set(
        sx * (L.baseW * 0.5 - 0.010 * S),
        L.footH + L.baseH - 0.022 * S,
        sz * (L.baseD * 0.5 - 0.010 * S)
      );
      animGroup.add(topCap);

      const rivet = makeMesh(`crate_rivet_${xTag}_${zTag}`, rivetGeo, matBrass);
      rivet.position.set(
        sx * (L.baseW * 0.5 - 0.012 * S),
        L.footH + L.baseH - 0.022 * S,
        sz * (L.baseD * 0.5 + 0.016 * S)
      );
      animGroup.add(rivet);
    }

    // Recessed Side Carry Handle + Leather Grip Strap
    const handleEscutcheonGeo = makeRecessedPanel(
      0.024 * S,
      0.088 * S,
      0.16 * S,
      0.016 * S,
      0.014 * S,
      0.005 * S,
      { upAxis: sx > 0 ? '+x' : '-x' }
    );
    const escutcheon = markNamedPart(makeMesh(`crate_handle_bay_${xTag}`, handleEscutcheonGeo, matMetal));
    escutcheon.position.set(sx * (L.baseW * 0.5 + 0.008 * S), L.footH + L.baseH * 0.64, 0);
    animGroup.add(escutcheon);
    handleEscutcheonGeo.dispose();

    const strapCurve = [
      [sx * (L.baseW * 0.5 + 0.012 * S), L.footH + L.baseH * 0.64, -0.056 * S],
      [sx * (L.baseW * 0.5 + 0.032 * S), L.footH + L.baseH * 0.64, 0],
      [sx * (L.baseW * 0.5 + 0.012 * S), L.footH + L.baseH * 0.64, 0.056 * S]
    ];
    const strapGeo = makeTaperedTube(strapCurve, [0.012 * S, 0.015 * S, 0.012 * S], 10, 8, {
      profile: 'strap',
      aspect: 1.8,
      normalHint: [0, 1, 0]
    });
    const strapMesh = makeMesh(`crate_leather_handle_${xTag}`, strapGeo, matLeather);
    animGroup.add(strapMesh);
    strapGeo.dispose();
  }
  footGeo.dispose();
  cornerPostGeo.dispose();
  cornerCapGeo.dispose();
  rivetGeo.dispose();

  // 4. Front Index Card Frame, Brass Latch Escutcheon & Illuminated Now-Playing LED Bar
  const latchPlateGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(
      [
        [-0.065 * S, 0.038 * S],
        [0.065 * S, 0.038 * S],
        [0.052 * S, -0.042 * S],
        [0, -0.058 * S],
        [-0.052 * S, -0.042 * S]
      ],
      0.018 * S,
      0.005 * S,
      { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }
    )
  );
  const latchPlate = markNamedPart(makeMesh('crate_front_latch_plate', latchPlateGeo, matBrass));
  latchPlate.position.set(0, L.lidHingeY - 0.042 * S, L.baseD * 0.5 + 0.006 * S);
  animGroup.add(latchPlate);
  latchPlateGeo.dispose();

  const ledStripGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.baseW * 0.54, 0.018 * S, 0.016 * S, 0.005 * S, { smoothness: 2.2 })
  );
  const ledStrip = markNamedPart(makeMesh('crate_front_led_strip', ledStripGeo, matGlow, false));
  ledStrip.position.set(0, L.footH + 0.036 * S, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  // Front Brass Nameplate / Catalog Badge Decal
  const matFrontBadgeDecal = makeCanvasDecal('mat_crate_front_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E1A17';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(48, h * 0.5, 22, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#1E1A17';
    ctx2d.beginPath();
    ctx2d.arc(48, h * 0.5, 7, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HI-FI ARCHIVE', w * 0.58, h * 0.38, w * 0.62);

    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('33 1/3 RPM · LP STEREO', w * 0.58, h * 0.68, w * 0.62);
  }, {
    width: 256,
    height: 128,
    roughness: 0.32,
    metalness: 0.28,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });

  mountSurfaceDecal('crate_front_badge_decal', baseMesh, matFrontBadgeDecal, [0.24 * S, 0.105 * S], {
    face: '+z',
    offsetUV: [0, -0.025 * S],
    surfaceOffset: 0.0045,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Back Inspection Serial Stencil Decal (4-view back_34 polish)
  const matBackStencilDecal = makeCanvasDecal('mat_crate_back_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#231F1C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E2C285';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STUDIO LOT #A-12', w * 0.5, h * 0.42, w - 32);
    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.font = '16px monospace';
    ctx2d.fillText('HANDLE WITH CARE', w * 0.5, h * 0.72, w - 32);
  }, {
    width: 256,
    height: 96,
    roughness: 0.55,
    metalness: 0.12
  });

  mountSurfaceDecal('crate_back_stencil_decal', baseMesh, matBackStencilDecal, [0.22 * S, 0.075 * S], {
    face: '-z',
    offsetUV: [0, -0.04 * S],
    surfaceOffset: 0.008 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 5. Interior Vinyl Records, Sleeves, Tab Dividers & Pulled-Out Hero Record
  const sleeveMats = [matSleeveA, matSleeveB, matSleeveC, matSleeveD];
  const sleeveGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.sleeveW, L.sleeveH, L.sleeveThick, 0.004 * S, { smoothness: 2.2 })
  );

  // Sculpted watertight Vinyl LP Disc via makeLatheProfile
  const discHalfT = 0.0035 * S;
  const discGeo = makeLatheProfile(
    [
      [0, -discHalfT],
      [L.rDisc * 0.34, -discHalfT * 1.25],
      [L.rDisc * 0.96, -discHalfT],
      [L.rDisc, 0],
      [L.rDisc * 0.96, discHalfT],
      [L.rDisc * 0.34, discHalfT * 1.25],
      [0, discHalfT]
    ],
    24,
    null,
    35
  );

  // Center circular record label decal
  const matRecordLabelDecal = makeCanvasDecal('mat_record_center_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI);
    ctx2d.fill();
    ctx2d.fillStyle = '#1E2229';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SIDE A', w * 0.5, h * 0.34, w * 0.65);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('STEREO 45', w * 0.5, h * 0.72, w * 0.65);
    ctx2d.fillStyle = '#16191F';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.07, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 128,
    height: 128,
    clipCircle: true,
    roughness: 0.38,
    metalness: 0.05
  });

  // Front Hero Album Cover Artwork Decal
  const matHeroCoverDecal = makeCanvasDecal('mat_hero_album_cover_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2234';
    ctx2d.fillRect(0, 0, w, h);

    // Sunburst synth horizon
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.54, w * 0.28, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(w * 0.14, h * 0.58, w * 0.72, 10);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(w * 0.14, h * 0.66, w * 0.72, 8);

    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('POLY SYNTH', w * 0.5, h * 0.18, w - 40);
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillText('LIMITED EDITION LP', w * 0.5, h * 0.84, w - 40);
  }, {
    width: 256,
    height: 256,
    roughness: 0.36,
    metalness: 0.06,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.05,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.45,
    nightUseAccent: true
  });

  const zStart = -L.innerD * 0.40;
  const zEnd = L.innerD * 0.38;
  const zSpan = zEnd - zStart;

  for (let i = 0; i < L.recordCount; i++) {
    const t = L.recordCount > 1 ? i / (L.recordCount - 1) : 0.5;
    const recZ = zStart + t * zSpan;
    const isFrontHero = i === L.recordCount - 1;
    const isPulledLp = i === Math.floor(L.recordCount * 0.55);

    const microYaw = (rand() - 0.5) * 0.045;
    const microShiftX = (rand() - 0.5) * 0.018 * S;
    const leanPitch = isFrontHero ? 0.14 : (t - 0.35) * 0.16;

    const sleeveMat = sleeveMats[i % sleeveMats.length];
    const sleeveMesh = makeMesh(`vinyl_sleeve_${i + 1}`, sleeveGeo, sleeveMat);
    sleeveMesh.position.set(
      microShiftX,
      L.floorY + L.sleeveH * 0.5 + 0.010 * S,
      recZ
    );
    sleeveMesh.rotation.set(leanPitch, microYaw, 0);
    animGroup.add(sleeveMesh);

    if (isFrontHero) {
      markNamedPart(sleeveMesh);
      mountSurfaceDecal('hero_sleeve_artwork_decal', sleeveMesh, matHeroCoverDecal, [L.sleeveW * 0.84, L.sleeveH * 0.84], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: sleeveMesh
      });
    }

    if (isPulledLp || isFrontHero) {
      const discTag = isFrontHero ? 'hero_vinyl_disc' : 'featured_vinyl_disc';
      const discMesh = markNamedPart(makeMesh(discTag, discGeo, matVinyl));
      // Rotate lathe Y axis -> Z axis so flat record faces +Z/-Z inside the sleeve
      discMesh.rotation.x = Math.PI * 0.5;
      discMesh.position.set(
        isFrontHero ? 0.045 * S : -0.038 * S,
        L.sleeveH * 0.24,
        L.sleeveThick * 0.25
      );
      sleeveMesh.add(discMesh);

      const labelDia = L.rDisc * 0.62;
      mountSurfaceDecal(`${discTag}_label`, discMesh, matRecordLabelDecal, [labelDia, labelDia], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.004,
        parent: discMesh
      });
    }
  }
  sleeveGeo.dispose();
  discGeo.dispose();

  // Genre Index Divider Card rising slightly above records
  const dividerProfile = [
    [-L.sleeveW * 0.48, -L.sleeveH * 0.48],
    [L.sleeveW * 0.48, -L.sleeveH * 0.48],
    [L.sleeveW * 0.48, L.sleeveH * 0.46],
    [L.sleeveW * 0.14, L.sleeveH * 0.46],
    [L.sleeveW * 0.10, L.sleeveH * 0.56],
    [-L.sleeveW * 0.42, L.sleeveH * 0.56],
    [-L.sleeveW * 0.48, L.sleeveH * 0.46]
  ];
  const dividerGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(dividerProfile, 0.008 * S, 0.002 * S, {
      axis: 'z',
      cornerRadius: 0.004 * S,
      bevelSegments: 2
    })
  );
  const dividerCard = markNamedPart(makeMesh('crate_genre_divider_card', dividerGeo, matBrass));
  dividerCard.position.set(0, L.floorY + L.sleeveH * 0.52, 0.015 * S);
  dividerCard.rotation.x = -0.04;
  animGroup.add(dividerCard);
  dividerGeo.dispose();

  // 6. Articulated Rear Hinge Mechanism & Optional Dust-Cover Lid (`lid_pivot` Zeroed Rest Pose)
  const lidPivot = markNamedPart(
    mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
      role: 'lid_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-105, 0] },
      defaultOpenRatio: hasDustCoverLid ? openAmount : 0
    })
  );

  // Sink preview open angle into lid_open_offset (NEVER directly on lid_pivot.rotation)
  const previewRad = hasDustCoverLid ? -openAmount * 1.45 : 0;
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [previewRad, 0, 0] });

  // Twin Rear Hinge Knuckles bridging crate back rim and lid
  const knuckleGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.056 * S, 0.036 * S, 0.036 * S, 0.008 * S, { smoothness: 2.4 })
  );
  for (const [kIdx, kx] of [-L.baseW * 0.32, L.baseW * 0.32].entries()) {
    const knuckle = makeMesh(`crate_hinge_knuckle_${kIdx + 1}`, knuckleGeo, matMetal);
    knuckle.position.set(kx, L.lidHingeY - 0.006 * S, L.lidHingeZ - 0.008 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  if (hasDustCoverLid) {
    // Outer protective frame rim of the lid (hollow downward cavity via -y makeRecessedPanel so tall records never clip)
    const lidFrameGeo = makeRecessedPanel(
      L.baseW,
      L.lidH,
      L.baseD,
      L.lidWallT,
      L.lidH * 0.76,
      0.010 * S,
      { upAxis: '-y' }
    );
    const lidFrameMesh = markNamedPart(makeMesh('crate_lid_frame', lidFrameGeo, matWoodDark));
    lidFrameMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5 - 0.018 * S);
    lidOffset.add(lidFrameMesh);
    lidFrameGeo.dispose();

    // Tinted acrylic inspection window inset into top of lid frame
    const windowGeo = makeRoundedBox(
      L.baseW - L.lidWallT * 2.6,
      0.010 * S,
      L.baseD - L.lidWallT * 2.6,
      0.003 * S,
      { smoothness: 2.2 }
    );
    const windowMesh = markNamedPart(makeMesh('crate_lid_acrylic_window', windowGeo, matGlass, false));
    windowMesh.position.set(0, L.lidH + 0.002 * S, L.baseD * 0.5 - 0.018 * S);
    lidOffset.add(windowMesh);
    windowGeo.dispose();

    // Front brass clasp hasp on lid
    const lidHaspGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(0.052 * S, 0.058 * S, 0.022 * S, 0.006 * S, { smoothness: 2.5 })
    );
    const lidHasp = markNamedPart(makeMesh('crate_lid_clasp', lidHaspGeo, matBrass));
    lidHasp.position.set(0, 0.008 * S, L.baseD - 0.010 * S);
    lidOffset.add(lidHasp);
    lidHaspGeo.dispose();

    // Twin Lid Corner Reinforcements
    const lidCornerGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(0.052 * S, L.lidH + 0.008 * S, 0.052 * S, 0.008 * S, { smoothness: 2.4 })
    );
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const lidCorner = makeMesh(`crate_lid_corner_${sideTag}`, lidCornerGeo, matBrass);
      lidCorner.position.set(
        sx * (L.baseW * 0.5 - 0.014 * S),
        L.lidH * 0.5,
        L.baseD - 0.032 * S
      );
      lidOffset.add(lidCorner);
    }
    lidCornerGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Box Collider
  addSocket('interior_socket', animGroup, [0, L.floorY + 0.16 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.floorY + 0.18 * S, L.innerD * 0.36], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [0, L.floorY + 0.18 * S, -L.innerD * 0.12], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket(
    'top_stack',
    hasDustCoverLid ? lidOffset : animGroup,
    hasDustCoverLid
      ? [0, L.lidH + 0.008 * S, L.baseD * 0.5 - 0.018 * S]
      : [0, L.footH + L.baseH + L.sleeveH * 0.32, 0],
    [0, 0, 0],
    { accepts: ['prop_small', 'pickup'] }
  );

  addAutoCollider(animGroup, {
    name: 'col_vinyl_crate_body',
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