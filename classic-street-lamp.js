// Asset: classic_street_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'classic_street_lamp',
  name: 'Classic Street Lamp',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['street', 'lamp', 'lantern', 'lighting', 'urban', 'prop', 'night'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    light_emitter: 'Primary lantern filament center for point light or warm glow VFX',
    banner_mount: 'Mid-post bracket mount for hanging street banners or floral baskets',
    top_stack: 'Crown finial perch for small rooftop accents or status signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cast_iron',
      options: ['cast_iron', 'verdigris_bronze', 'royal_ivory']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.20,
      min: 2.50,
      max: 4.00,
      step: 0.10
    },
    lanternStyle: {
      type: 'select',
      group: 'structure',
      default: 'single_arm',
      options: ['single_arm', 'twin_arm', 'post_top']
    },
    hasStreetPlaque: {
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
      label: 'Classic Cast-Iron Lamp',
      values: {
        colorway: 'cast_iron',
        accentColor: '',
        postHeight: 3.20,
        lanternStyle: 'single_arm',
        hasStreetPlaque: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Garden Post-Top Lantern',
      values: {
        colorway: 'verdigris_bronze',
        accentColor: '',
        postHeight: 2.50,
        lanternStyle: 'post_top',
        hasStreetPlaque: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Boulevard Twin Lamp',
      values: {
        colorway: 'royal_ivory',
        accentColor: '',
        postHeight: 4.00,
        lanternStyle: 'twin_arm',
        hasStreetPlaque: true,
        nightMode: false,
        scale: 1.15
      }
    },
    night_or_state: {
      label: 'Warm Amber Night Lamp',
      values: {
        colorway: 'cast_iron',
        accentColor: '#FF9E2C',
        postHeight: 3.40,
        lanternStyle: 'single_arm',
        hasStreetPlaque: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Arcane Promenade Twin Lamp',
      values: {
        colorway: 'verdigris_bronze',
        accentColor: '#00E5FF',
        postHeight: 3.10,
        lanternStyle: 'twin_arm',
        hasStreetPlaque: false,
        nightMode: true,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'park_iron_bench',
    'hanging_tavern_sign',
    'ornate_wall_sconce',
    'cobblestone_bollard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeRecessedPanel, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cast_iron', 'verdigris_bronze', 'royal_ivory'], 'cast_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.50, 4.00, 3.20);
  const lanternStyle = pick(options.lanternStyle, ['single_arm', 'twin_arm', 'post_top'], 'single_arm');
  const hasStreetPlaque = options.hasStreetPlaque !== undefined ? Boolean(options.hasStreetPlaque) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, lanternStyle, hasStreetPlaque, nightMode, scale: scaleVal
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
    cast_iron:        { post: '#2F3640', trim: '#D4A24C', iron: '#1F252D', stone: '#7A828E', glass: '#AEE4FA', glow: '#FF9E2C', plaqueBg: '#232931' },
    verdigris_bronze: { post: '#3A6B5C', trim: '#C89248', iron: '#2A403A', stone: '#8A8478', glass: '#C6F2E8', glow: '#FFB84D', plaqueBg: '#223A33' },
    royal_ivory:      { post: '#E6DFD3', trim: '#D9A84E', iron: '#4B525C', stone: '#989FA8', glass: '#DDF2FF', glow: '#FFE08A', plaqueBg: '#2E3A4D' }
  };
  const pal = PALETTES[colorway] || PALETTES.cast_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = postHeight * S;
  const stonePadW = 0.56 * S;
  const stonePadH = 0.085 * S;
  const pedestalTopY = 0.78 * S;
  const rPedestalBase = 0.21 * S;
  const rPedestalWaist = 0.125 * S;
  const rShaftBot = 0.082 * S;
  const rShaftTop = 0.056 * S;
  const postTopY = lanternStyle === 'post_top' ? totalH - 0.62 * S : totalH - 0.26 * S;
  const midCollarY = pedestalTopY + (postTopY - pedestalTopY) * 0.48;
  const plaqueY = pedestalTopY + (postTopY - pedestalTopY) * 0.58;
  const armReach = (lanternStyle === 'twin_arm' ? 0.62 : 0.68) * S;
  const rLantern = 0.19 * S;
  const lanternBodyH = 0.34 * S;
  const lanternRoofH = 0.18 * S;

  const L = strictLayout({
    S, totalH, stonePadW, stonePadH, pedestalTopY,
    rPedestalBase, rPedestalWaist, rShaftBot, rShaftTop,
    postTopY, midCollarY, plaqueY, armReach,
    rLantern, lanternBodyH, lanternRoofH,
    smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.35)
  });

  const matStone = makeMat('mat_lamp_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matPost = makeMat('mat_lamp_post', 'primary_surface', {
    color: pal.post,
    roughness: 0.44,
    metalness: 0.48,
    hdrMetalness: 0.82,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_lamp_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matDarkIron = makeMat('mat_lamp_dark_iron', 'secondary_trim', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.12,
    metalness: 0.12,
    transparent: true,
    opacity: 0.40,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lamp_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.05,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cast_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lamp_stone) matByName.mat_lamp_stone.color.set(p.stone);
    if (matByName.mat_lamp_post) matByName.mat_lamp_post.color.set(p.post);
    if (matByName.mat_lamp_trim) matByName.mat_lamp_trim.color.set(p.trim);
    if (matByName.mat_lamp_dark_iron) matByName.mat_lamp_dark_iron.color.set(p.iron);
    if (matByName.mat_lamp_glass) matByName.mat_lamp_glass.color.set(p.glass);
    if (matByName.mat_lamp_glow) {
      matByName.mat_lamp_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lamp_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_lamp_glow, gHex, 1.55);
    }
  });

  const baseGroupMeshes = [];
  const upperGroupMeshes = [];

  // 1. Stepped Stone Footing Plinth + Anchor Bolts
  const stonePadGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.stonePadW, L.stonePadH, L.stonePadW, 0.022 * S, 2, L.smoothness, 0.94
  ));
  const stonePad = markNamedPart(makeMesh('lamp_stone_plinth', stonePadGeo, matStone));
  stonePad.position.set(0, L.stonePadH * 0.5, 0);
  animGroup.add(stonePad);
  baseGroupMeshes.push(stonePad);
  stonePadGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.018 * S, 0.020 * S, 0.028 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matTrim);
      bolt.position.set(sx * (L.stonePadW * 0.36), L.stonePadH + 0.008 * S, sz * (L.stonePadW * 0.36));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 2. Sculpted Cast-Iron Pedestal Base (Watertight Lathe)
  const segRadial = lodSeg(14, 10);
  const pedStartY = L.stonePadH - 0.012 * S;
  const pedSpan = L.pedestalTopY - pedStartY;
  const pedProfile = [
    [0, 0],
    [L.rPedestalBase * 1.06, 0],
    [L.rPedestalBase * 1.04, pedSpan * 0.10],
    [L.rPedestalBase * 0.90, pedSpan * 0.18],
    [L.rPedestalBase * 0.86, pedSpan * 0.30],
    [L.rPedestalWaist * 1.24, pedSpan * 0.42],
    [L.rPedestalWaist * 1.08, pedSpan * 0.72],
    [L.rPedestalWaist * 1.26, pedSpan * 0.82],
    [L.rPedestalWaist * 1.00, pedSpan * 0.90],
    [L.rShaftBot * 1.22, pedSpan * 0.96],
    [L.rShaftBot * 1.08, pedSpan],
    [0, pedSpan]
  ];
  const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile(pedProfile, segRadial, null, 34));
  const pedestal = markNamedPart(makeMesh('lamp_pedestal', pedGeo, matPost));
  pedestal.position.set(0, pedStartY, 0);
  animGroup.add(pedestal);
  baseGroupMeshes.push(pedestal);
  pedGeo.dispose();

  // Pedestal 4 Radial Gusset Ribs
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [0, 0],
      [0.088 * S, 0],
      [0.072 * S, pedSpan * 0.16],
      [0.042 * S, pedSpan * 0.44],
      [0, pedSpan * 0.56]
    ],
    0.028 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5;
    const gusset = makeMesh(`pedestal_gusset_${i + 1}`, gussetGeo, matDarkIron);
    gusset.position.set(
      Math.sin(ang) * (L.rPedestalWaist * 0.92),
      L.stonePadH - 0.004 * S,
      Math.cos(ang) * (L.rPedestalWaist * 0.92)
    );
    gusset.rotation.y = ang;
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  // Pedestal Back (-Z) Inspection Service Hatch (Back-3/4 Polish)
  const hatchW = 0.115 * S;
  const hatchH = 0.21 * S;
  const hatchD = 0.036 * S;
  const hatchGeo = bakeConvexEdgeHighlight(makeRecessedPanel(hatchW, hatchH, hatchD, 0.018 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' }));
  const hatch = markNamedPart(makeMesh('pedestal_service_hatch', hatchGeo, matDarkIron));
  hatch.position.set(0, L.stonePadH + pedSpan * 0.56, -(L.rPedestalWaist * 1.06));
  animGroup.add(hatch);
  hatchGeo.dispose();

  const hatchLock = makeMesh('pedestal_hatch_lock', new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.016 * S, 8), matTrim);
  hatchLock.rotation.x = Math.PI * 0.5;
  hatchLock.position.set(0, L.stonePadH + pedSpan * 0.62, -(L.rPedestalWaist * 1.06 + hatchD * 0.46));
  animGroup.add(hatchLock);

  // Brass Pedestal Collar Ring
  const pedCollarGeo = new THREE.TorusGeometry(L.rPedestalWaist * 1.18, 0.016 * S, 8, segRadial);
  const pedCollar = makeMesh('pedestal_brass_collar', pedCollarGeo, matTrim);
  pedCollar.rotation.x = Math.PI * 0.5;
  pedCollar.position.set(0, pedStartY + pedSpan * 0.82, 0);
  animGroup.add(pedCollar);
  pedCollarGeo.dispose();

  // 3. Tapered Main Post Shaft + Decorative Rings
  const shaftStartY = L.pedestalTopY - 0.025 * S;
  const shaftLen = L.postTopY - shaftStartY;
  const shaftProfile = [
    [0, 0],
    [L.rShaftBot * 1.05, 0],
    [L.rShaftBot, shaftLen * 0.06],
    [L.rShaftBot * 0.92, shaftLen * 0.44],
    [L.rShaftBot * 1.18, shaftLen * 0.48],
    [L.rShaftBot * 0.88, shaftLen * 0.52],
    [L.rShaftTop * 1.04, shaftLen * 0.90],
    [L.rShaftTop * 1.48, shaftLen * 0.95],
    [L.rShaftTop * 1.32, shaftLen],
    [0, shaftLen]
  ];
  const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile(shaftProfile, segRadial, null, 32));
  const shaft = markNamedPart(makeMesh('lamp_post_shaft', shaftGeo, matPost));
  shaft.position.set(0, shaftStartY, 0);
  animGroup.add(shaft);
  upperGroupMeshes.push(shaft);
  shaftGeo.dispose();

  const midRingGeo = new THREE.TorusGeometry(L.rShaftBot * 1.12, 0.014 * S, 8, segRadial);
  const midRing = makeMesh('post_mid_brass_ring', midRingGeo, matTrim);
  midRing.rotation.x = Math.PI * 0.5;
  midRing.position.set(0, L.midCollarY, 0);
  animGroup.add(midRing);
  midRingGeo.dispose();

  const capRingGeo = new THREE.TorusGeometry(L.rShaftTop * 1.42, 0.015 * S, 8, segRadial);
  const capRing = makeMesh('post_capital_brass_ring', capRingGeo, matTrim);
  capRing.rotation.x = Math.PI * 0.5;
  capRing.position.set(0, L.postTopY - 0.05 * S, 0);
  animGroup.add(capRing);
  capRingGeo.dispose();

  // Helper: Sculpted Octagonal Street Lantern Assembly (Hanging or Post-Top)
  function buildLanternHead(prefix, anchorPos, isHanging) {
    const rOuter = L.rLantern;
    const rBase = rOuter * 0.54;
    const hBody = L.lanternBodyH;
    const hRoof = L.lanternRoofH;
    const segHex = 8;

    const cupY = isHanging
      ? anchorPos[1] - (hRoof + hBody + 0.06 * S)
      : anchorPos[1] + 0.04 * S;
    const cx = anchorPos[0];
    const cz = anchorPos[2];

    // Base cup (watertight lathe)
    const cupH = 0.075 * S;
    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [isHanging ? 0.022 * S : L.rShaftTop * 1.38, 0],
      [rBase * 0.72, cupH * 0.35],
      [rBase * 1.06, cupH * 0.82],
      [rBase * 1.02, cupH],
      [0, cupH]
    ], segHex, null, 28));
    const cup = markNamedPart(makeMesh(`${prefix}_base_cup`, cupGeo, matDarkIron));
    cup.position.set(cx, cupY, cz);
    animGroup.add(cup);
    upperGroupMeshes.push(cup);
    cupGeo.dispose();

    // Bottom finial pendant (for hanging lanterns)
    if (isHanging) {
      const pendGeo = makeLatheProfile([
        [0, 0],
        [0.012 * S, 0.014 * S],
        [0.026 * S, 0.042 * S],
        [0.018 * S, 0.068 * S],
        [0, 0.074 * S]
      ], 8, null, 28);
      const pendant = makeMesh(`${prefix}_bottom_finial`, pendGeo, matTrim);
      pendant.position.set(cx, cupY - 0.064 * S, cz);
      animGroup.add(pendant);
      pendGeo.dispose();
    }

    // Inner glowing filament bulb (localized emissive core)
    const bulbY = cupY + cupH + hBody * 0.42;
    const bulbGeo = makeLatheProfile([
      [0, -0.075 * S],
      [0.030 * S, -0.062 * S],
      [0.058 * S, -0.015 * S],
      [0.062 * S, 0.032 * S],
      [0.034 * S, 0.072 * S],
      [0, 0.088 * S]
    ], 12, null, 45);
    const bulb = markNamedPart(makeMesh(`${prefix}_filament_bulb`, bulbGeo, matGlow, false));
    bulb.position.set(cx, bulbY, cz);
    animGroup.add(bulb);
    bulbGeo.dispose();

    // Brass bulb holder socket
    const holderGeo = new THREE.CylinderGeometry(0.030 * S, 0.036 * S, 0.045 * S, 8);
    const holder = makeMesh(`${prefix}_bulb_socket`, holderGeo, matTrim);
    holder.position.set(cx, cupY + cupH + 0.018 * S, cz);
    animGroup.add(holder);
    holderGeo.dispose();

    // Tapered translucent glass cage (inset slightly from corner mullions)
    const glassBotY = cupY + cupH - 0.008 * S;
    const glassTopY = cupY + cupH + hBody + 0.008 * S;
    const glassGeo = makeLatheProfile([
      [0, 0],
      [rBase * 0.90, 0],
      [rOuter * 0.88, glassTopY - glassBotY],
      [0, glassTopY - glassBotY]
    ], segHex, null, 25);
    const glassMesh = markNamedPart(makeMesh(`${prefix}_glass_cage`, glassGeo, matGlass, false));
    glassMesh.position.set(cx, glassBotY, cz);
    animGroup.add(glassMesh);
    glassGeo.dispose();

    // 4 Sculpted Corner Mullion Struts
    for (let m = 0; m < 4; m++) {
      const ang = (m * Math.PI) * 0.5 + Math.PI * 0.25;
      const pA = [cx + Math.cos(ang) * (rBase * 0.96), cupY + cupH * 0.72, cz + Math.sin(ang) * (rBase * 0.96)];
      const pB = [cx + Math.cos(ang) * (rOuter * 0.98), cupY + cupH + hBody + 0.014 * S, cz + Math.sin(ang) * (rOuter * 0.98)];
      makeStrutBetween(`${prefix}_mullion_${m + 1}`, pA, pB, 0.013 * S, matDarkIron, {
        embed: 0.010 * S, radialSeg: 6, parent: animGroup
      });
    }

    // Stepped Lantern Bell Roof + Vent Chimney + Brass Crown
    const roofY = cupY + cupH + hBody - 0.006 * S;
    const roofGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [rOuter * 1.16, 0],
      [rOuter * 1.24, hRoof * 0.14],
      [rOuter * 1.04, hRoof * 0.28],
      [rOuter * 0.66, hRoof * 0.62],
      [rOuter * 0.36, hRoof * 0.84],
      [rOuter * 0.42, hRoof * 0.94],
      [rOuter * 0.24, hRoof],
      [0, hRoof]
    ], segHex, null, 26));
    const roofMesh = markNamedPart(makeMesh(`${prefix}_roof_hood`, roofGeo, matPost));
    roofMesh.position.set(cx, roofY, cz);
    animGroup.add(roofMesh);
    upperGroupMeshes.push(roofMesh);
    roofGeo.dispose();

    // Brass eaves trim ring
    const eavesRingGeo = new THREE.TorusGeometry(rOuter * 1.06, 0.012 * S, 6, segHex);
    const eavesRing = makeMesh(`${prefix}_eaves_trim`, eavesRingGeo, matTrim);
    eavesRing.rotation.x = Math.PI * 0.5;
    eavesRing.position.set(cx, roofY + hRoof * 0.12, cz);
    animGroup.add(eavesRing);
    eavesRingGeo.dispose();

    // Top finial ball / suspension link
    const crownTopY = roofY + hRoof;
    if (isHanging) {
      makeStrutBetween(
        `${prefix}_hanger_rod`,
        [cx, crownTopY - 0.012 * S, cz],
        [cx, anchorPos[1] + 0.014 * S, cz],
        0.015 * S, matTrim, { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
      );
      const hangerCollar = makeMesh(`${prefix}_hanger_ring`, new THREE.TorusGeometry(0.026 * S, 0.009 * S, 6, 10), matTrim);
      hangerCollar.position.set(cx, anchorPos[1] - 0.018 * S, cz);
      animGroup.add(hangerCollar);
    } else {
      const tipGeo = makeLatheProfile([
        [0, 0],
        [0.036 * S, 0],
        [0.022 * S, 0.032 * S],
        [0.034 * S, 0.068 * S],
        [0.016 * S, 0.115 * S],
        [0, 0.135 * S]
      ], 10, null, 30);
      const tipFinial = markNamedPart(makeMesh(`${prefix}_crown_finial`, tipGeo, matTrim));
      tipFinial.position.set(cx, crownTopY - 0.008 * S, cz);
      animGroup.add(tipFinial);
      upperGroupMeshes.push(tipFinial);
      tipGeo.dispose();
    }

    return [cx, bulbY, cz];
  }

  // 4. Lantern Arms & Heads (Structure Variations)
  let primaryEmitterPos = [0, L.postTopY + 0.25 * S, 0];
  let topCrownY = L.totalH;

  if (lanternStyle === 'post_top') {
    primaryEmitterPos = buildLanternHead('lantern_main', [0, L.postTopY - 0.02 * S, 0], false);
    topCrownY = L.postTopY + L.lanternBodyH + L.lanternRoofH + 0.22 * S;
  } else {
    // Post-top central finial spire
    const spireH = 0.24 * S;
    const spireGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rShaftTop * 1.32, 0],
      [L.rShaftTop * 0.90, spireH * 0.24],
      [L.rShaftTop * 1.12, spireH * 0.46],
      [L.rShaftTop * 0.54, spireH * 0.72],
      [L.rShaftTop * 0.24, spireH * 0.90],
      [0, spireH]
    ], segRadial, null, 30));
    const spire = markNamedPart(makeMesh('lamp_top_spire', spireGeo, matTrim));
    spire.position.set(0, L.postTopY - 0.012 * S, 0);
    animGroup.add(spire);
    upperGroupMeshes.push(spire);
    spireGeo.dispose();
    topCrownY = L.postTopY + spireH;

    const armDirs = lanternStyle === 'twin_arm'
      ? [{ tag: 'l', dx: 1, dz: 0 }, { tag: 'r', dx: -1, dz: 0 }]
      : [{ tag: 'main', dx: 0, dz: 1 }];

    for (const [idx, dir] of armDirs.entries()) {
      const armStartY = L.postTopY - 0.14 * S;
      const armPts = [
        [dir.dx * 0.02 * S, armStartY, dir.dz * 0.02 * S],
        [dir.dx * (L.armReach * 0.28), armStartY + 0.20 * S, dir.dz * (L.armReach * 0.28)],
        [dir.dx * (L.armReach * 0.64), armStartY + 0.25 * S, dir.dz * (L.armReach * 0.64)],
        [dir.dx * (L.armReach * 0.92), armStartY + 0.15 * S, dir.dz * (L.armReach * 0.92)],
        [dir.dx * L.armReach, armStartY + 0.04 * S, dir.dz * L.armReach]
      ];
      const armGeo = bakeConvexEdgeHighlight(makeTaperedTube(
        armPts,
        [0.036 * S, 0.032 * S, 0.028 * S, 0.025 * S, 0.022 * S],
        lodSeg(16, 10),
        8
      ));
      const armMesh = markNamedPart(makeMesh(`lamp_arm_${dir.tag}`, armGeo, matPost));
      animGroup.add(armMesh);
      upperGroupMeshes.push(armMesh);
      armGeo.dispose();

      // Curved lower scroll brace strut
      const bracePts = [
        [dir.dx * 0.03 * S, armStartY - 0.34 * S, dir.dz * 0.03 * S],
        [dir.dx * (L.armReach * 0.22), armStartY - 0.20 * S, dir.dz * (L.armReach * 0.22)],
        [dir.dx * (L.armReach * 0.34), armStartY + 0.02 * S, dir.dz * (L.armReach * 0.34)],
        [dir.dx * (L.armReach * 0.56), armStartY + 0.22 * S, dir.dz * (L.armReach * 0.56)]
      ];
      const braceGeo = makeTaperedTube(
        bracePts,
        [0.020 * S, 0.017 * S, 0.016 * S, 0.018 * S],
        lodSeg(12, 8),
        6
      );
      const braceMesh = makeMesh(`lamp_scroll_brace_${dir.tag}`, braceGeo, matDarkIron);
      animGroup.add(braceMesh);
      braceGeo.dispose();

      // Decorative brass rosette at scroll inflection
      const rosette = makeMesh(`lamp_scroll_rosette_${dir.tag}`, new THREE.SphereGeometry(0.026 * S, 8, 6), matTrim);
      rosette.position.set(
        dir.dx * (L.armReach * 0.27),
        armStartY - 0.09 * S,
        dir.dz * (L.armReach * 0.27)
      );
      animGroup.add(rosette);

      const tipAnchor = [dir.dx * L.armReach, armStartY + 0.04 * S, dir.dz * L.armReach];
      const emitterPos = buildLanternHead(`lantern_${dir.tag}`, tipAnchor, true);
      if (idx === 0) primaryEmitterPos = emitterPos;
    }
  }

  // 5. Optional Mid-Post Street Plaque & Signage Decal (Structure Knob)
  if (hasStreetPlaque) {
    const plaqueW = 0.42 * S;
    const plaqueH = 0.16 * S;
    const plaqueD = 0.030 * S;
    const mountOnZ = lanternStyle === 'twin_arm';
    const px = mountOnZ ? 0 : (L.rShaftBot + plaqueW * 0.5 + 0.075 * S);
    const pz = mountOnZ ? (L.rShaftBot + 0.14 * S) : 0;

    // Bracket collar around post
    const plaqueCollarGeo = new THREE.CylinderGeometry(L.rShaftBot * 1.18, L.rShaftBot * 1.18, 0.065 * S, segRadial);
    const plaqueCollar = makeMesh('plaque_post_collar', plaqueCollarGeo, matDarkIron);
    plaqueCollar.position.set(0, L.plaqueY + plaqueH * 0.5 + 0.045 * S, 0);
    animGroup.add(plaqueCollar);
    plaqueCollarGeo.dispose();

    // Horizontal top hanger bar + diagonal brace
    const barEndX = mountOnZ ? 0 : (px + plaqueW * 0.48);
    const barEndZ = mountOnZ ? (pz + 0.04 * S) : 0;
    const barY = L.plaqueY + plaqueH * 0.5 + 0.048 * S;
    makeStrutBetween('plaque_top_bar', [0, barY, 0], [barEndX, barY, barEndZ], 0.014 * S, matDarkIron, {
      embed: 0.015 * S, radialSeg: 8, parent: animGroup
    });
    makeStrutBetween(
      'plaque_diag_brace',
      [0, barY - 0.14 * S, 0],
      [mountOnZ ? 0 : (px - plaqueW * 0.10), barY, mountOnZ ? pz : 0],
      0.011 * S, matDarkIron, { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
    );

    // Twin short suspension chains/links
    const linkOffsets = mountOnZ ? [-plaqueW * 0.30, plaqueW * 0.30] : [-plaqueW * 0.30, plaqueW * 0.30];
    if (mountOnZ) {
      makeStrutBetween(
        'plaque_cross_bar',
        [-plaqueW * 0.42, barY, pz],
        [plaqueW * 0.42, barY, pz],
        0.013 * S, matDarkIron, { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
      );
    }
    for (const [li, lOff] of linkOffsets.entries()) {
      const lx = px + lOff;
      makeStrutBetween(
        `plaque_link_${li + 1}`,
        [lx, barY, pz],
        [lx, L.plaqueY + plaqueH * 0.44, pz],
        0.008 * S, matTrim, { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
      );
    }

    // Beveled cast-iron signboard
    const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.012 * S, 2, L.smoothness));
    const boardMesh = markNamedPart(makeMesh('lamp_street_plaque', boardGeo, matDarkIron));
    boardMesh.position.set(px, L.plaqueY, pz);
    animGroup.add(boardMesh);
    upperGroupMeshes.push(boardMesh);
    boardGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_street_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.plaqueBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 30px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('OAKWOOD AVE', w * 0.5, h * 0.42, w - 40);
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.fillText('DISTRICT 04', w * 0.5, h * 0.72, w - 52);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.16 });

    mountSurfaceDecal('street_plaque_front_decal', boardMesh, matPlaqueDecal, [plaqueW * 0.86, plaqueH * 0.76], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
    mountSurfaceDecal('street_plaque_back_decal', boardMesh, matPlaqueDecal, [plaqueW * 0.86, plaqueH * 0.76], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('light_emitter', animGroup, primaryEmitterPos, [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('banner_mount', animGroup, [0, L.midCollarY, L.rShaftBot * 1.15], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, topCrownY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(baseGroupMeshes, {
    name: 'col_lamp_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(upperGroupMeshes, {
    name: 'col_lamp_upper',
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