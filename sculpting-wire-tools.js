// Asset: sculpting_wire_tools | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Tiered hardwood sculpting wire tool caddy with distinct spring-steel loop profiles,
// recessed clay/sponge tray, toggle wire clay cutter, rear spool, and warm mini bench lamp.

export const meta = {
  id: 'sculpting_wire_tools',
  name: 'Sculpting Wire Tools',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'crafting_station_prop', 'tool_organizer', 'customizable_colorway'],
  sceneTags: ['sculpting', 'pottery', 'clay', 'wire_tools', 'craft', 'artisan', 'workshop', 'studio'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Front recessed tray bay for clay blocks, sponges, or small studio pickups',
    top_stack: 'Upper deck anchor on the rear hardwood tool block',
    slot_1: 'Side brass utility peg for hanging a toggle wire clay cutter or spare tool'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_walnut',
      options: ['warm_walnut', 'birch_studio', 'ebony_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caddyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.34,
      max: 0.56,
      step: 0.02
    },
    toolCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 6,
      step: 1
    },
    hasWireCutter: {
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
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Warm Walnut Studio Set',
      values: { colorway: 'warm_walnut', accentColor: '', caddyWidth: 0.44, toolCount: 5, hasWireCutter: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Birch Starter',
      values: { colorway: 'birch_studio', accentColor: '', caddyWidth: 0.34, toolCount: 3, hasWireCutter: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Master Sculptor Rack',
      values: { colorway: 'ebony_brass', accentColor: '', caddyWidth: 0.56, toolCount: 6, hasWireCutter: true, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Late-Night Bench Lamp',
      values: { colorway: 'ebony_brass', accentColor: '#FF9E2C', caddyWidth: 0.46, toolCount: 5, hasWireCutter: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Birch Open Tray',
      values: { colorway: 'birch_studio', accentColor: '#00E5FF', caddyWidth: 0.50, toolCount: 4, hasWireCutter: false, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'pottery_banding_wheel',
    'terracotta_clay_block',
    'wooden_sculpting_calipers',
    'ceramic_glaze_jar_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_walnut', 'birch_studio', 'ebony_brass'], 'warm_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caddyWidth = clamp(options.caddyWidth, 0.34, 0.56, 0.44);
  const toolCount = clampInt(options.toolCount, 3, 6, 5);
  const hasWireCutter = options.hasWireCutter !== undefined ? Boolean(options.hasWireCutter) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, caddyWidth, toolCount, hasWireCutter, nightMode, scale: scaleVal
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
    warm_walnut: {
      wood: '#8A5A36',
      handle: '#B87B4B',
      brass: '#D4A24C',
      steel: '#BCC6D1',
      leather: '#5A3A22',
      clay: '#C86D4B',
      sponge: '#E6B852',
      lamp: '#FF9E2C'
    },
    birch_studio: {
      wood: '#C8A575',
      handle: '#9E6A3E',
      brass: '#C99742',
      steel: '#C4CED8',
      leather: '#6B4429',
      clay: '#B86245',
      sponge: '#ECC25E',
      lamp: '#FFAE42'
    },
    ebony_brass: {
      wood: '#463A34',
      handle: '#9C6B3F',
      brass: '#E2B254',
      steel: '#B4C0CC',
      leather: '#3E2B22',
      clay: '#CF7450',
      sponge: '#E0AF4A',
      lamp: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_walnut;
  const lampHex = resolveHex(accentColor, pal.lamp);
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const S = scaleVal;
  const baseW = caddyWidth * S;
  const baseD = 0.25 * S;
  const footH = 0.016 * S;
  const plinthH = 0.024 * S;
  const deckY = footH + plinthH;
  const rearBlockW = baseW - 0.020 * S;
  const rearBlockH = 0.095 * S;
  const rearBlockD = 0.105 * S;
  const rearBlockZ = -baseD * 0.5 + rearBlockD * 0.5 + 0.014 * S;
  const rearTopY = deckY + rearBlockH;
  const frontTrayW = baseW - 0.024 * S;
  const frontTrayH = 0.044 * S;
  const frontTrayD = 0.108 * S;
  const frontTrayZ = baseD * 0.5 - frontTrayD * 0.5 - 0.012 * S;
  const trayFloorY = deckY + frontTrayH * 0.28;
  const rHandle = 0.0135 * S;
  const rFerrule = 0.0150 * S;
  const rWire = 0.0038 * S;
  const rFoot = 0.016 * S;
  const rPeg = 0.0065 * S;
  const rSpool = 0.024 * S;
  const rBulb = 0.015 * S;

  const L = strictLayout({
    S, baseW, baseD, footH, plinthH, deckY,
    rearBlockW, rearBlockH, rearBlockD, rearBlockZ, rearTopY,
    frontTrayW, frontTrayH, frontTrayD, frontTrayZ, trayFloorY,
    rHandle, rFerrule, rWire, rFoot, rPeg, rSpool, rBulb,
    toolCount, hasWireCutter
  });

  const matWood = makeMat('mat_caddy_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
  });
  const matHandleWood = makeMat('mat_tool_handle_wood', 'wood_natural', {
    color: pal.handle, roughness: 0.64, metalness: 0.02
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_wire_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_strap_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.76, metalness: 0.03, microKind: 'leather'
  });
  const matRubber = makeMat('mat_foot_rubber', 'secondary_trim', {
    color: '#2E333B', roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matClay = makeMat('mat_terracotta_clay', 'stone_mineral', {
    color: pal.clay, roughness: 0.85, metalness: 0.02
  });
  const matSponge = makeMat('mat_studio_sponge', 'cloth_accent', {
    color: pal.sponge, roughness: 0.90, metalness: 0.0, microKind: 'cork'
  });
  const matLampGlow = makeMat('mat_bench_lamp_glow', 'emissive_core', {
    color: lampHex, roughness: 0.14, metalness: 0.10,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.65 : 0.16,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.16,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_walnut;
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_caddy_wood) matByName.mat_caddy_wood.color.set(p.wood);
    if (matByName.mat_tool_handle_wood) matByName.mat_tool_handle_wood.color.set(p.handle);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_wire_steel) matByName.mat_wire_steel.color.set(p.steel);
    if (matByName.mat_strap_leather) matByName.mat_strap_leather.color.set(p.leather);
    if (matByName.mat_terracotta_clay) matByName.mat_terracotta_clay.color.set(p.clay);
    if (matByName.mat_studio_sponge) matByName.mat_studio_sponge.color.set(p.sponge);
    if (matByName.mat_bench_lamp_glow) {
      matByName.mat_bench_lamp_glow.color.set(lHex);
      setDayEmissive(matByName.mat_bench_lamp_glow, lHex, 0.16);
      setNightEmissive(matByName.mat_bench_lamp_glow, lHex, 1.65);
    }
  });

  const plinthGeo = makeRoundedBox(L.baseW, L.plinthH, L.baseD, 0.008 * S, { segments: 2, smoothness: smooth, taper: 0.98 });
  const plinthMesh = markNamedPart(makeMesh('caddy_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.92, 0], [L.rFoot, L.footH * 0.45],
    [L.rFoot * 0.88, L.footH + 0.005 * S], [0, L.footH + 0.005 * S]
  ], lodSeg(12, 8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`caddy_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.030 * S), 0, sz * (L.baseD * 0.5 - 0.030 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const rearBlockGeo = makeRoundedBox(L.rearBlockW, L.rearBlockH, L.rearBlockD, 0.010 * S, { segments: 2, smoothness: smooth, taper: 0.95 });
  const rearBlockMesh = markNamedPart(makeMesh('tool_holder_block', rearBlockGeo, matWood));
  rearBlockMesh.position.set(0, L.deckY + L.rearBlockH * 0.5 - 0.004 * S, L.rearBlockZ);
  animGroup.add(rearBlockMesh);
  rearBlockGeo.dispose();

  const frontTrayGeo = makeRecessedPanel(
    L.frontTrayW, L.frontTrayH, L.frontTrayD,
    0.014 * S, L.frontTrayH * 0.68, 0.006 * S,
    { upAxis: '+y' }
  );
  const frontTrayMesh = markNamedPart(makeMesh('clay_catch_tray', frontTrayGeo, matWood));
  frontTrayMesh.position.set(0, L.deckY + L.frontTrayH * 0.5 - 0.003 * S, L.frontTrayZ);
  animGroup.add(frontTrayMesh);
  frontTrayGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.rearBlockH * 0.86, 0.022 * S, 0.005 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0052 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const br = makeMesh(`brass_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matBrass);
      br.position.set(
        sx * (L.rearBlockW * 0.5 - 0.005 * S),
        L.deckY + L.rearBlockH * 0.48,
        L.rearBlockZ + sz * (L.rearBlockD * 0.5 - 0.005 * S)
      );
      animGroup.add(br);

      const rv = makeMesh(`brass_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(
        sx * (L.rearBlockW * 0.5 + 0.006 * S),
        L.deckY + L.rearBlockH * 0.72,
        L.rearBlockZ + sz * (L.rearBlockD * 0.5 - 0.012 * S)
      );
      animGroup.add(rv);
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  const matNameplate = makeCanvasDecal('mat_caddy_nameplate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2816';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B254';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F6DFB0';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CLAY WIRE TOOLS', w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.35 });
  mountSurfaceDecal('caddy_front_nameplate', frontTrayMesh, matNameplate, [0.135 * S, 0.028 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matBackStamp = makeCanvasDecal('mat_caddy_back_stamp', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2F2217';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C99742';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E8D3A8';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARTISAN SET', w * 0.5, h * 0.38, w - 24);
    ctx2d.font = '15px sans-serif';
    ctx2d.fillText('SPRING STEEL', w * 0.5, h * 0.70, w - 24);
  }, { width: 256, height: 96, roughness: 0.45, metalness: 0.15 });
  mountSurfaceDecal('caddy_rear_stamp', rearBlockMesh, matBackStamp, [0.10 * S, 0.038 * S], {
    face: '-z',
    offsetUV: [0.065 * S, 0.005 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const strapPts = [
    [-0.085 * S, L.deckY + L.rearBlockH * 0.58, L.rearBlockZ - L.rearBlockD * 0.5 + 0.006 * S],
    [-0.060 * S, L.deckY + L.rearBlockH * 0.58, L.rearBlockZ - L.rearBlockD * 0.5 - 0.022 * S],
    [-0.025 * S, L.deckY + L.rearBlockH * 0.58, L.rearBlockZ - L.rearBlockD * 0.5 - 0.026 * S],
    [0.000 * S, L.deckY + L.rearBlockH * 0.58, L.rearBlockZ - L.rearBlockD * 0.5 + 0.006 * S]
  ];
  const backStrapGeo = makeTaperedTube(strapPts, 0.0085 * S, 12, 8, { profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0] });
  const backStrap = markNamedPart(makeMesh('rear_carry_strap', backStrapGeo, matLeather));
  animGroup.add(backStrap);
  backStrapGeo.dispose();

  const spoolGroup = makeGroup('rear_wire_spool_group');
  const spoolFlangeGeo = makeLatheProfile([
    [0, 0], [L.rSpool, 0], [L.rSpool, 0.005 * S], [L.rSpool * 0.55, 0.006 * S],
    [L.rSpool * 0.55, 0.020 * S], [L.rSpool, 0.021 * S], [L.rSpool, 0.026 * S], [0, 0.026 * S]
  ], lodSeg(14, 10));
  const spoolBody = markNamedPart(makeMesh('spare_wire_spool', spoolFlangeGeo, matBrass));
  spoolBody.rotation.x = -Math.PI * 0.5;
  spoolGroup.add(spoolBody);
  spoolFlangeGeo.dispose();

  const wireWrapGeo = makeLatheProfile([
    [0, 0.0055 * S], [L.rSpool * 0.84, 0.0055 * S], [L.rSpool * 0.86, 0.013 * S],
    [L.rSpool * 0.84, 0.0205 * S], [0, 0.0205 * S]
  ], lodSeg(12, 8));
  const wireWrap = makeMesh('spare_wire_coil', wireWrapGeo, matSteel);
  wireWrap.rotation.x = -Math.PI * 0.5;
  spoolGroup.add(wireWrap);
  wireWrapGeo.dispose();

  spoolGroup.position.set(-L.rearBlockW * 0.34, L.deckY + L.rearBlockH * 0.50, L.rearBlockZ - L.rearBlockD * 0.5 + 0.005 * S);
  animGroup.add(spoolGroup);

  const socketCollarGeo = makeLatheProfile([
    [0, -0.004 * S], [L.rFerrule * 1.18, -0.004 * S], [L.rFerrule * 1.24, 0.004 * S],
    [L.rFerrule * 1.10, 0.010 * S], [0, 0.010 * S]
  ], lodSeg(12, 8));

  const handleBaseH = 0.135 * S;
  const ferruleH = 0.032 * S;
  const handleGeo = makeLatheProfile([
    [0, 0],
    [L.rHandle * 0.72, 0.004 * S],
    [L.rHandle * 0.96, handleBaseH * 0.28],
    [L.rHandle * 1.12, handleBaseH * 0.56],
    [L.rHandle * 0.94, handleBaseH * 0.84],
    [L.rHandle * 0.82, handleBaseH],
    [0, handleBaseH]
  ], lodSeg(14, 10));

  const ferruleGeo = makeLatheProfile([
    [0, 0],
    [L.rFerrule * 0.96, 0],
    [L.rFerrule * 1.04, ferruleH * 0.18],
    [L.rFerrule * 0.96, ferruleH * 0.45],
    [L.rFerrule * 0.92, ferruleH * 0.85],
    [L.rFerrule * 0.78, ferruleH],
    [0, ferruleH]
  ], lodSeg(12, 8));

  const buildLoopPoints = (kind, s) => {
    const y0 = -0.006 * s;
    if (kind === 'pear') {
      return [
        [-0.005 * s, y0, 0], [-0.012 * s, 0.018 * s, 0], [-0.018 * s, 0.044 * s, 0],
        [-0.012 * s, 0.068 * s, 0], [0, 0.076 * s, 0], [0.012 * s, 0.068 * s, 0],
        [0.018 * s, 0.044 * s, 0], [0.012 * s, 0.018 * s, 0], [0.005 * s, y0, 0]
      ];
    }
    if (kind === 'square_ribbon') {
      return [
        [-0.005 * s, y0, 0], [-0.015 * s, 0.018 * s, 0], [-0.022 * s, 0.056 * s, 0],
        [-0.018 * s, 0.064 * s, 0], [0.018 * s, 0.064 * s, 0], [0.022 * s, 0.056 * s, 0],
        [0.015 * s, 0.018 * s, 0], [0.005 * s, y0, 0]
      ];
    }
    if (kind === 'triangle_v') {
      return [
        [-0.005 * s, y0, 0], [-0.014 * s, 0.022 * s, 0], [-0.020 * s, 0.046 * s, 0],
        [0, 0.078 * s, 0], [0.020 * s, 0.046 * s, 0], [0.014 * s, 0.022 * s, 0], [0.005 * s, y0, 0]
      ];
    }
    if (kind === 'oval_hollow') {
      return [
        [-0.005 * s, y0, 0], [-0.016 * s, 0.016 * s, 0.003 * s], [-0.020 * s, 0.042 * s, 0.005 * s],
        [-0.011 * s, 0.064 * s, 0.002 * s], [0, 0.069 * s, 0], [0.011 * s, 0.064 * s, -0.002 * s],
        [0.020 * s, 0.042 * s, -0.005 * s], [0.016 * s, 0.016 * s, -0.003 * s], [0.005 * s, y0, 0]
      ];
    }
    if (kind === 'angled_rake') {
      return [
        [-0.005 * s, y0, 0], [-0.012 * s, 0.020 * s, 0.004 * s], [-0.018 * s, 0.052 * s, 0.012 * s],
        [0, 0.060 * s, 0.015 * s], [0.018 * s, 0.052 * s, 0.012 * s],
        [0.012 * s, 0.020 * s, 0.004 * s], [0.005 * s, y0, 0]
      ];
    }
    return [
      [-0.004 * s, y0, 0], [-0.009 * s, 0.024 * s, 0], [-0.010 * s, 0.054 * s, 0],
      [0, 0.066 * s, 0], [0.010 * s, 0.054 * s, 0], [0.009 * s, 0.024 * s, 0], [0.004 * s, y0, 0]
    ];
  };

  const loopKinds = ['pear', 'square_ribbon', 'triangle_v', 'oval_hollow', 'angled_rake', 'needle_loop'];
  const lampReserveX = 0.058 * S;
  const usableLeftX = -L.rearBlockW * 0.5 + lampReserveX + 0.028 * S;
  const usableRightX = L.rearBlockW * 0.5 - 0.036 * S;
  const stepX = L.toolCount > 1 ? (usableRightX - usableLeftX) / (L.toolCount - 1) : 0;

  for (let i = 0; i < L.toolCount; i++) {
    const tx = L.toolCount > 1 ? usableLeftX + i * stepX : 0.02 * S;
    const tz = L.rearBlockZ + ((i % 2 === 0) ? -0.010 * S : 0.012 * S);
    const kind = loopKinds[i % loopKinds.length];

    const collar = makeMesh(`tool_socket_collar_${i + 1}`, socketCollarGeo, matBrass);
    collar.position.set(tx, L.rearTopY - 0.004 * S, tz);
    animGroup.add(collar);

    const toolGroup = makeGroup(`sculpting_tool_${i + 1}`);
    toolGroup.position.set(tx, L.rearTopY - 0.026 * S, tz);
    toolGroup.rotation.set(
      0.06 + (rand() - 0.5) * 0.04,
      (i % 2 === 0 ? 0.14 : -0.16) + (rand() - 0.5) * 0.12,
      (rand() - 0.5) * 0.04
    );

    const handle = markNamedPart(makeMesh(`wire_tool_handle_${i + 1}`, handleGeo, matHandleWood));
    toolGroup.add(handle);

    const ferrule = makeMesh(`wire_tool_ferrule_${i + 1}`, ferruleGeo, matBrass);
    ferrule.position.set(0, handleBaseH - 0.006 * S, 0);
    toolGroup.add(ferrule);

    const loopPts = buildLoopPoints(kind, S);
    const isRibbon = kind === 'square_ribbon' || kind === 'angled_rake';
    const loopGeo = makeTaperedTube(loopPts, isRibbon ? L.rWire * 1.15 : L.rWire, lodSeg(18, 12), 6, {
      profile: isRibbon ? 'ribbon' : 'round',
      aspect: isRibbon ? 0.42 : 1.0,
      normalHint: [0, 0, 1]
    });
    const loopMesh = markNamedPart(makeMesh(`wire_tool_loop_${i + 1}`, loopGeo, matSteel));
    loopMesh.position.set(0, handleBaseH + ferruleH - 0.008 * S, 0);
    toolGroup.add(loopMesh);
    loopGeo.dispose();

    if (i === 0 || i === 2) {
      const smudgeGeo = makeSmoothBlob(0.0068 * S, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.2, scaleX: 1.25, scaleY: 0.75, scaleZ: 0.85, seed: 11 + i });
      const smudge = makeMesh(`wire_clay_smudge_${i + 1}`, smudgeGeo, matClay);
      smudge.position.set(0, handleBaseH + ferruleH + 0.062 * S, 0);
      toolGroup.add(smudge);
      smudgeGeo.dispose();
    }

    animGroup.add(toolGroup);
  }
  socketCollarGeo.dispose();
  handleGeo.dispose();
  ferruleGeo.dispose();

  const lampAnchorX = -L.rearBlockW * 0.5 + 0.034 * S;
  const lampAnchorZ = L.rearBlockZ - 0.016 * S;
  const lampBaseGeo = makeLatheProfile([
    [0, -0.006 * S], [0.022 * S, -0.006 * S], [0.020 * S, 0.012 * S],
    [0.012 * S, 0.018 * S], [0, 0.018 * S]
  ], lodSeg(12, 8));
  const lampBase = markNamedPart(makeMesh('bench_lamp_base', lampBaseGeo, matBrass));
  lampBase.position.set(lampAnchorX, L.rearTopY - 0.003 * S, lampAnchorZ);
  animGroup.add(lampBase);
  lampBaseGeo.dispose();

  const neckPts = [
    [lampAnchorX, L.rearTopY + 0.008 * S, lampAnchorZ],
    [lampAnchorX - 0.016 * S, L.rearTopY + 0.115 * S, lampAnchorZ - 0.012 * S],
    [lampAnchorX + 0.006 * S, L.rearTopY + 0.215 * S, lampAnchorZ + 0.012 * S],
    [lampAnchorX + 0.044 * S, L.rearTopY + 0.232 * S, lampAnchorZ + 0.042 * S],
    [lampAnchorX + 0.062 * S, L.rearTopY + 0.216 * S, lampAnchorZ + 0.056 * S]
  ];
  const neckGeo = makeTaperedTube(neckPts, 0.0058 * S, lodSeg(16, 10), 8, { profile: 'round' });
  const lampNeck = markNamedPart(makeMesh('bench_lamp_neck', neckGeo, matBrass));
  animGroup.add(lampNeck);
  neckGeo.dispose();

  const lampHeadGroup = makeGroup('bench_lamp_head');
  lampHeadGroup.position.set(lampAnchorX + 0.062 * S, L.rearTopY + 0.216 * S, lampAnchorZ + 0.056 * S);
  lampHeadGroup.rotation.set(0.45, 0.35, -0.52);

  const shadeGeo = makeLatheProfile([
    [0, 0.014 * S], [0.012 * S, 0.012 * S], [0.020 * S, -0.006 * S],
    [0.032 * S, -0.028 * S], [0.027 * S, -0.030 * S], [0.014 * S, -0.008 * S], [0, -0.006 * S]
  ], lodSeg(16, 10));
  const lampShade = markNamedPart(makeMesh('bench_lamp_shade', shadeGeo, matBrass));
  lampHeadGroup.add(lampShade);
  shadeGeo.dispose();

  const bulbGeo = new THREE.SphereGeometry(L.rBulb, 12, 10);
  const lampBulb = markNamedPart(makeMesh('bench_lamp_bulb', bulbGeo, matLampGlow, false));
  lampBulb.position.set(0, -0.018 * S, 0);
  lampHeadGroup.add(lampBulb);
  bulbGeo.dispose();
  animGroup.add(lampHeadGroup);

  const spongeGeo = makeSmoothBlob(0.028 * S, {
    wSeg: 12, hSeg: 9, amp: 0.10, freq: 3.4, scaleX: 1.32, scaleY: 0.68, scaleZ: 0.96, seed: 23
  });
  const spongeMesh = markNamedPart(makeMesh('pottery_sponge', spongeGeo, matSponge));
  spongeMesh.position.set(-L.frontTrayW * 0.28, L.trayFloorY + 0.016 * S, L.frontTrayZ - 0.004 * S);
  spongeMesh.rotation.y = 0.28;
  animGroup.add(spongeMesh);
  spongeGeo.dispose();

  const clayLumpGeo = makeSmoothBlob(0.026 * S, {
    wSeg: 12, hSeg: 9, amp: 0.14, freq: 2.8, scaleX: 1.24, scaleY: 0.72, scaleZ: 0.92, seed: 41
  });
  const clayLump = markNamedPart(makeMesh('terracotta_clay_lump', clayLumpGeo, matClay));
  clayLump.position.set(L.frontTrayW * 0.26, L.trayFloorY + 0.016 * S, L.frontTrayZ + 0.002 * S);
  clayLump.rotation.y = -0.35;
  animGroup.add(clayLump);
  clayLumpGeo.dispose();

  if (L.hasWireCutter) {
    const pegGeo = makeLatheProfile([
      [0, 0], [L.rPeg, 0], [L.rPeg, 0.024 * S], [L.rPeg * 1.35, 0.027 * S],
      [L.rPeg * 1.35, 0.032 * S], [0, 0.032 * S]
    ], lodSeg(10, 8));
    for (const [pIdx, pz] of [[1, L.rearBlockZ - 0.022 * S], [2, L.rearBlockZ + 0.022 * S]]) {
      const peg = makeMesh(`side_cutter_peg_${pIdx}`, pegGeo, matBrass);
      peg.rotation.z = -Math.PI * 0.5;
      peg.position.set(L.rearBlockW * 0.5 - 0.006 * S, L.deckY + L.rearBlockH * 0.62, pz);
      animGroup.add(peg);
    }
    pegGeo.dispose();

    const toggleGeo = makeLatheProfile([
      [0, -0.032 * S], [0.0085 * S, -0.030 * S], [0.0115 * S, -0.012 * S],
      [0.0105 * S, 0], [0.0115 * S, 0.012 * S], [0.0085 * S, 0.030 * S], [0, 0.032 * S]
    ], lodSeg(12, 8));

    const toggleLPos = [-0.048 * S, L.trayFloorY + 0.012 * S, L.frontTrayZ + 0.016 * S];
    const toggleRPos = [0.052 * S, L.trayFloorY + 0.012 * S, L.frontTrayZ - 0.012 * S];

    const toggleL = markNamedPart(makeMesh('wire_cutter_toggle_l', toggleGeo, matHandleWood));
    toggleL.position.set(...toggleLPos);
    toggleL.rotation.set(Math.PI * 0.5, 0, 0.42);
    animGroup.add(toggleL);

    const toggleR = markNamedPart(makeMesh('wire_cutter_toggle_r', toggleGeo, matHandleWood));
    toggleR.position.set(...toggleRPos);
    toggleR.rotation.set(Math.PI * 0.5, 0, -0.34);
    animGroup.add(toggleR);
    toggleGeo.dispose();

    const cutWirePts = [
      [toggleLPos[0], toggleLPos[1], toggleLPos[2]],
      [-0.024 * S, L.trayFloorY + 0.018 * S, L.frontTrayZ + 0.026 * S],
      [0.002 * S, L.trayFloorY + 0.010 * S, L.frontTrayZ + 0.018 * S],
      [0.028 * S, L.trayFloorY + 0.016 * S, L.frontTrayZ + 0.002 * S],
      [toggleRPos[0], toggleRPos[1], toggleRPos[2]]
    ];
    const cutWireGeo = makeTaperedTube(cutWirePts, 0.0026 * S, lodSeg(16, 10), 6, { profile: 'round' });
    const cutWire = markNamedPart(makeMesh('toggle_cutting_wire', cutWireGeo, matSteel));
    animGroup.add(cutWire);
    cutWireGeo.dispose();

    const curlPts = [
      [L.frontTrayW * 0.14, L.trayFloorY + 0.005 * S, L.frontTrayZ + 0.024 * S],
      [L.frontTrayW * 0.18, L.trayFloorY + 0.012 * S, L.frontTrayZ + 0.030 * S],
      [L.frontTrayW * 0.22, L.trayFloorY + 0.008 * S, L.frontTrayZ + 0.022 * S],
      [L.frontTrayW * 0.19, L.trayFloorY + 0.005 * S, L.frontTrayZ + 0.016 * S]
    ];
    const curlGeo = makeTaperedTube(curlPts, 0.0048 * S, 12, 6, { profile: 'ribbon', aspect: 0.45, normalHint: [0, 1, 0] });
    const clayCurl = makeMesh('clay_shaving_curl', curlGeo, matClay);
    animGroup.add(clayCurl);
    curlGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.trayFloorY + 0.008 * S, L.frontTrayZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.rearTopY, L.rearBlockZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rearBlockW * 0.5 + 0.022 * S, L.deckY + L.rearBlockH * 0.62, L.rearBlockZ], [0, Math.PI * 0.5, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_sculpting_wire_tools_caddy',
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