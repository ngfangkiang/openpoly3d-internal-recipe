// Asset: wooden_apple_crate | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Slatted orchard wooden crate with iron brackets, rope handles, stencil decals, and stacked apples.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
  id: 'wooden_apple_crate',
  name: 'Wooden Apple Crate',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'stackable_prop', 'resource_container', 'customizable_colorway'],
  sceneTags: ['crate', 'apple', 'orchard', 'farm', 'wood', 'harvest', 'produce', 'market', 'resource'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of crate interior cavity for produce, loot, or harvest pickups',
    top_stack: 'Top rim center for stacking additional crates, baskets, or lanterns'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'red_orchard',
      options: ['red_orchard', 'green_granny', 'golden_harvest']
    },
    crateWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.82,
      min: 0.66,
      max: 1.04,
      step: 0.04
    },
    appleFill: {
      type: 'select',
      group: 'structure',
      default: 'overflowing',
      options: ['overflowing', 'level', 'empty']
    },
    hasCornerBrackets: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasMarketSign: {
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
      min: 0.70,
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Red Orchard Harvest Crate',
      values: {
        colorway: 'red_orchard',
        crateWidth: 0.82,
        appleFill: 'overflowing',
        hasCornerBrackets: true,
        hasMarketSign: false,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Small Empty Produce Box',
      values: {
        colorway: 'green_granny',
        crateWidth: 0.66,
        appleFill: 'empty',
        hasCornerBrackets: false,
        hasMarketSign: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Market Apple Crate',
      values: {
        colorway: 'golden_harvest',
        crateWidth: 1.04,
        appleFill: 'overflowing',
        hasCornerBrackets: true,
        hasMarketSign: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Evening Market Lantern Crate',
      values: {
        colorway: 'red_orchard',
        crateWidth: 0.86,
        appleFill: 'level',
        hasCornerBrackets: true,
        hasMarketSign: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Wide Bare Slatted Crate',
      values: {
        colorway: 'green_granny',
        crateWidth: 0.96,
        appleFill: 'level',
        hasCornerBrackets: false,
        hasMarketSign: false,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'wooden_harvest_barrel',
    'wicker_apple_basket',
    'orchard_wooden_ladder',
    'market_produce_stall'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeCurvedPatch, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['red_orchard', 'green_granny', 'golden_harvest'], 'red_orchard');
  const crateWidth = clamp(options.crateWidth, 0.66, 1.04, 0.82);
  const appleFill = pick(options.appleFill, ['overflowing', 'level', 'empty'], 'overflowing');
  const hasCornerBrackets = options.hasCornerBrackets !== undefined ? Boolean(options.hasCornerBrackets) : true;
  const hasMarketSign = Boolean(options.hasMarketSign);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.70, 1.40, 1.0);

  setAppliedOptions({
    colorway,
    crateWidth,
    appleFill,
    hasCornerBrackets,
    hasMarketSign,
    nightMode,
    scale: scaleVal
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
    red_orchard: {
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      iron: '#3A414A',
      brass: '#D4A24C',
      rope: '#C9A875',
      straw: '#DFB968',
      appleMain: '#C92A38',
      appleAlt: '#E2583E',
      leaf: '#4B8E3F',
      stem: '#5A3A22',
      glow: '#FF9E2C'
    },
    green_granny: {
      wood: '#A67A4B',
      woodDark: '#73502E',
      iron: '#454C56',
      brass: '#C99E52',
      rope: '#CDB282',
      straw: '#E4C476',
      appleMain: '#63B23C',
      appleAlt: '#96C942',
      leaf: '#2E6F40',
      stem: '#5A3D24',
      glow: '#FFAE42'
    },
    golden_harvest: {
      wood: '#8D5B34',
      woodDark: '#5E3B1E',
      iron: '#363C45',
      brass: '#E2B24E',
      rope: '#C4A06B',
      straw: '#E8C56B',
      appleMain: '#E8AD35',
      appleAlt: '#D96B32',
      leaf: '#4E8F3E',
      stem: '#593820',
      glow: '#FFB347'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.red_orchard;

  const S = scaleVal;
  const crateW = crateWidth * S;
  const crateD = Math.max(0.48 * S, crateWidth * 0.68 * S);
  const skidH = 0.036 * S;
  const skidW = 0.068 * S;
  const floorThick = 0.022 * S;
  const wallH = 0.40 * S;
  const slatThick = 0.022 * S;
  const slatH = 0.096 * S;
  const slatGap = (wallH - slatH * 3) / 2;
  const postW = 0.048 * S;
  const floorTopY = skidH + floorThick;
  const rimY = floorTopY + wallH;
  const innerW = crateW - slatThick * 2 - postW * 0.35;
  const innerD = crateD - slatThick * 2 - postW * 0.35;
  const rApple = 0.066 * S;
  const rRivet = 0.0085 * S;
  const rRope = 0.011 * S;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S,
    crateW,
    crateD,
    skidH,
    skidW,
    floorThick,
    wallH,
    slatThick,
    slatH,
    slatGap,
    postW,
    floorTopY,
    rimY,
    innerW,
    innerD,
    rApple,
    rRivet,
    rRope,
    smoothness
  });

  const matWood = makeMat('mat_crate_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_crate_wood_dark', 'wood_natural', {
    color: pal.woodDark,
    roughness: 0.80,
    metalness: 0.02,
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_crate_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.30,
    metalness: 0.55,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_crate_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRope = makeMat('mat_crate_rope', 'cloth_accent', {
    color: pal.rope,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matStraw = makeMat('mat_crate_straw', 'cloth_accent', {
    color: pal.straw,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matAppleMain = makeMat('mat_apple_main', 'primary_surface', {
    color: pal.appleMain,
    roughness: 0.22,
    metalness: 0.03,
    clearcoat: 0.45,
    clearcoatRoughness: 0.16,
    aoMode: 'warm'
  });
  const matAppleAlt = makeMat('mat_apple_alt', 'primary_surface', {
    color: pal.appleAlt,
    roughness: 0.24,
    metalness: 0.03,
    clearcoat: 0.40,
    clearcoatRoughness: 0.18,
    aoMode: 'warm'
  });
  const matLeaf = makeMat('mat_apple_leaf', 'secondary_trim', {
    color: pal.leaf,
    roughness: 0.54,
    metalness: 0.02
  });
  const matStem = makeMat('mat_apple_stem', 'wood_natural', {
    color: pal.stem,
    roughness: 0.82,
    metalness: 0.02
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#FFF4DC',
    roughness: 0.12,
    metalness: 0.10,
    transparent: true,
    opacity: 0.38,
    depthWrite: false
  });
  const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: pal.glow,
    roughness: 0.16,
    metalness: 0.05,
    emissive: pal.glow,
    emissiveIntensity: nightMode ? 1.55 : 0.14,
    dayEmissive: pal.glow,
    dayEmissiveIntensity: 0.14,
    nightEmissive: pal.glow,
    nightEmissiveIntensity: 1.55
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.red_orchard;
    if (matByName.mat_crate_wood) matByName.mat_crate_wood.color.set(p.wood);
    if (matByName.mat_crate_wood_dark) matByName.mat_crate_wood_dark.color.set(p.woodDark);
    if (matByName.mat_crate_iron) matByName.mat_crate_iron.color.set(p.iron);
    if (matByName.mat_crate_brass) matByName.mat_crate_brass.color.set(p.brass);
    if (matByName.mat_crate_rope) matByName.mat_crate_rope.color.set(p.rope);
    if (matByName.mat_crate_straw) matByName.mat_crate_straw.color.set(p.straw);
    if (matByName.mat_apple_main) matByName.mat_apple_main.color.set(p.appleMain);
    if (matByName.mat_apple_alt) matByName.mat_apple_alt.color.set(p.appleAlt);
    if (matByName.mat_apple_leaf) matByName.mat_apple_leaf.color.set(p.leaf);
    if (matByName.mat_apple_stem) matByName.mat_apple_stem.color.set(p.stem);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(p.glow);
      setDayEmissive(matByName.mat_lantern_core, p.glow, 0.14);
      setNightEmissive(matByName.mat_lantern_core, p.glow, 1.55);
    }
  });

  // 1. Primary Structure: Bottom Skids, Slatted Floorboards & Corner Posts
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.crateD - 0.02 * S, 0.008 * S, 2, L.smoothness));
  for (const [idx, sx] of [-1, 1].entries()) {
    const skid = makeMesh(`crate_skid_${idx === 0 ? 'r' : 'l'}`, skidGeo, matWoodDark);
    skid.position.set(sx * (L.crateW * 0.5 - L.skidW * 0.5 - 0.036 * S), L.skidH * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  const floorPlankCount = 4;
  const floorPlankD = (L.crateD - 0.044 * S) / floorPlankCount - 0.010 * S;
  const floorPlankGeo = makeRoundedBox(L.crateW - 0.028 * S, L.floorThick, floorPlankD, 0.006 * S, 2, L.smoothness);
  for (let i = 0; i < floorPlankCount; i++) {
    const u = (i + 0.5) / floorPlankCount - 0.5;
    const plank = makeMesh(`crate_floor_plank_${i + 1}`, floorPlankGeo, i % 2 === 0 ? matWoodDark : matWood);
    plank.position.set(0, L.skidH + L.floorThick * 0.5, u * (L.crateD - 0.044 * S));
    animGroup.add(plank);
  }
  floorPlankGeo.dispose();

  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.wallH - 0.004 * S, L.postW, 0.009 * S, 2, L.smoothness));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const post = makeMesh(`crate_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matWoodDark);
      post.position.set(
        sx * (L.crateW * 0.5 - L.slatThick - L.postW * 0.5 + 0.004 * S),
        L.floorTopY + (L.wallH - 0.004 * S) * 0.5 - 0.003 * S,
        sz * (L.crateD * 0.5 - L.slatThick - L.postW * 0.5 + 0.004 * S)
      );
      animGroup.add(post);
    }
  }
  postGeo.dispose();

  // 2. Horizontal Slatted Walls (Front/Back full-width; Left/Right inset cleanly between them)
  const frontSlatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crateW, L.slatH, L.slatThick, 0.007 * S, 2, L.smoothness));
  const sideSlatLen = L.crateD - L.slatThick * 2 - 0.006 * S;
  const sideSlatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slatThick, L.slatH, sideSlatLen, 0.007 * S, 2, L.smoothness));

  let frontMidSlat = null;
  let backMidSlat = null;

  for (let row = 0; row < 3; row++) {
    const slatY = L.floorTopY + L.slatH * 0.5 + row * (L.slatH + L.slatGap);
    const matRow = row === 1 ? matWood : (row === 0 ? matWoodDark : matWood);

    for (const sz of [-1, 1]) {
      const slat = makeMesh(`crate_slat_${sz > 0 ? 'front' : 'back'}_${row + 1}`, frontSlatGeo, matRow);
      slat.position.set(0, slatY, sz * (L.crateD * 0.5 - L.slatThick * 0.5));
      if (row !== 1) {
        slat.rotation.z = (rand() - 0.5) * 0.016;
      }
      if (sz > 0 && row === 1) {
        frontMidSlat = markNamedPart(slat);
      } else if (sz < 0 && row === 1) {
        backMidSlat = markNamedPart(slat);
      }
      animGroup.add(slat);
    }

    for (const sx of [-1, 1]) {
      const slat = makeMesh(`crate_slat_${sx > 0 ? 'left' : 'right'}_${row + 1}`, sideSlatGeo, matRow);
      slat.position.set(sx * (L.crateW * 0.5 - L.slatThick * 0.5), slatY, 0);
      slat.rotation.x = (rand() - 0.5) * 0.016;
      animGroup.add(slat);
    }
  }
  frontSlatGeo.dispose();
  sideSlatGeo.dispose();

  // 3. Orchard Stencil Decals (Front Hero Brand + Back Batch Stamp)
  const matFrontStencil = makeCanvasDecal('mat_crate_front_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(54, 30, 14, 0.86)';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    ctx2d.fillStyle = 'rgba(138, 34, 32, 0.88)';
    ctx2d.beginPath();
    ctx2d.arc(58, h * 0.52, 22, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = 'rgba(56, 106, 44, 0.90)';
    ctx2d.beginPath();
    ctx2d.ellipse(68, h * 0.30, 10, 5, -0.45, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = 'rgba(48, 26, 12, 0.92)';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ORCHARD FRESH', w * 0.56, h * 0.42, w * 0.68);

    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillStyle = 'rgba(72, 42, 20, 0.85)';
    ctx2d.fillText('GRADE A · HAND PICKED', w * 0.56, h * 0.70, w * 0.68);
  }, { width: 512, height: 144, roughness: 0.78, metalness: 0.0, transparent: true });

  if (frontMidSlat) {
    mountSurfaceDecal('crate_front_stencil', frontMidSlat, matFrontStencil, [L.crateW * 0.64, L.slatH * 0.82], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  const matBackStencil = makeCanvasDecal('mat_crate_back_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(54, 30, 14, 0.78)';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = 'rgba(54, 30, 14, 0.85)';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LOT 04 · NET 18 KG', w * 0.5, h * 0.52, w * 0.82);
  }, { width: 384, height: 112, roughness: 0.78, metalness: 0.0, transparent: true });

  if (backMidSlat) {
    mountSurfaceDecal('crate_back_stencil', backMidSlat, matBackStencil, [L.crateW * 0.50, L.slatH * 0.76], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 4. Secondary Hardware: Corner Iron L-Brackets, Rivets & Side Rope Handles
  if (hasCornerBrackets) {
    const bracketH = L.slatH * 0.72;
    const bracketLen = 0.072 * S;
    const bracketThick = 0.009 * S;
    const bracketGeoX = bakeConvexEdgeHighlight(makeRoundedBox(bracketLen, bracketH, bracketThick, 0.003 * S, 1, 2.8));
    const bracketGeoZ = bakeConvexEdgeHighlight(makeRoundedBox(bracketThick, bracketH, bracketLen - bracketThick, 0.003 * S, 1, 2.8));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    for (const by of [L.floorTopY + L.slatH * 0.5, L.rimY - L.slatH * 0.5]) {
      const tierTag = by < L.floorTopY + L.wallH * 0.5 ? 'bot' : 'top';
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          const tag = `${tierTag}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
          const bxMesh = makeMesh(`crate_bracket_x_${tag}`, bracketGeoX, matIron);
          bxMesh.position.set(
            sx * (L.crateW * 0.5 - bracketLen * 0.5 + 0.006 * S),
            by,
            sz * (L.crateD * 0.5 + bracketThick * 0.5 + 0.001 * S)
          );
          animGroup.add(bxMesh);

          const bzMesh = makeMesh(`crate_bracket_z_${tag}`, bracketGeoZ, matIron);
          bzMesh.position.set(
            sx * (L.crateW * 0.5 + bracketThick * 0.5 + 0.001 * S),
            by,
            sz * (L.crateD * 0.5 - (bracketLen - bracketThick) * 0.5 + 0.001 * S)
          );
          animGroup.add(bzMesh);

          const rivF = makeMesh(`crate_rivet_f_${tag}`, rivetGeo, matBrass);
          rivF.position.set(
            sx * (L.crateW * 0.5 - bracketLen * 0.65),
            by,
            sz * (L.crateD * 0.5 + bracketThick + 0.002 * S)
          );
          animGroup.add(rivF);

          const rivS = makeMesh(`crate_rivet_s_${tag}`, rivetGeo, matBrass);
          rivS.position.set(
            sx * (L.crateW * 0.5 + bracketThick + 0.002 * S),
            by,
            sz * (L.crateD * 0.5 - bracketLen * 0.62)
          );
          animGroup.add(rivS);
        }
      }
    }
    bracketGeoX.dispose();
    bracketGeoZ.dispose();
    rivetGeo.dispose();

    const grommetGeo = new THREE.TorusGeometry(0.017 * S, 0.0055 * S, 8, 12);
    const handleY = L.rimY - L.slatH * 0.5;
    const handleSpan = 0.082 * S;
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const wallX = sx * (L.crateW * 0.5);
      for (const [gi, gz] of [-handleSpan, handleSpan].entries()) {
        const grom = makeMesh(`crate_grommet_${sideTag}_${gi + 1}`, grommetGeo, matIron);
        grom.rotation.y = Math.PI * 0.5;
        grom.position.set(wallX + sx * 0.003 * S, handleY, gz);
        animGroup.add(grom);
      }
      const ropePts = [
        [wallX - sx * 0.010 * S, handleY, -handleSpan],
        [wallX + sx * 0.032 * S, handleY - 0.022 * S, -handleSpan * 0.72],
        [wallX + sx * 0.044 * S, handleY - 0.044 * S, 0],
        [wallX + sx * 0.032 * S, handleY - 0.022 * S, handleSpan * 0.72],
        [wallX - sx * 0.010 * S, handleY, handleSpan]
      ];
      const ropeGeo = makeTaperedTube(ropePts, L.rRope, 14, 8, { capEnds: true });
      const ropeMesh = markNamedPart(makeMesh(`crate_rope_handle_${sideTag}`, ropeGeo, matRope));
      animGroup.add(ropeMesh);
      ropeGeo.dispose();
    }
    grommetGeo.dispose();
  }

  // 5. Interior Straw Bed & Analytically Packed Stylized Apples
  if (appleFill !== 'empty') {
    const strawH = 0.085 * S;
    const strawGeo = makeSmoothBlob(0.5, {
      wSeg: 14,
      hSeg: 8,
      amp: 0.045,
      freq: 3.4,
      scaleX: L.innerW * 0.94,
      scaleY: strawH,
      scaleZ: L.innerD * 0.94,
      seed: 19
    });
    const strawMesh = markNamedPart(makeMesh('crate_straw_bed', strawGeo, matStraw));
    strawMesh.position.set(0, L.floorTopY + strawH * 0.44, 0);
    animGroup.add(strawMesh);
    strawGeo.dispose();

    const rA = L.rApple;
    const appleProfile = [
      [0, -rA * 0.76],
      [rA * 0.28, -rA * 0.88],
      [rA * 0.66, -rA * 0.82],
      [rA * 0.92, -rA * 0.45],
      [rA * 1.00, 0.02 * rA],
      [rA * 0.96, rA * 0.48],
      [rA * 0.74, rA * 0.84],
      [rA * 0.34, rA * 0.92],
      [rA * 0.14, rA * 0.76],
      [0, rA * 0.68]
    ];
    const appleGeo = makeLatheProfile(appleProfile, 12, [1.0, 0.96, 1.0]);
    const stemGeo = makeTaperedTube(
      [[0, rA * 0.62, 0], [rA * 0.06, rA * 0.96, rA * 0.04], [rA * 0.14, rA * 1.18, rA * 0.08]],
      [rA * 0.085, rA * 0.065, rA * 0.055],
      6,
      6,
      { capEnds: true }
    );
    const leafGeo = makeCurvedPatch(rA * 0.68, rA * 0.36, rA * 0.045, 0.8, 0.5, { segX: 4, segY: 3, oval: 0.92 });

    const pitchX = rA * 2.02;
    const pitchZ = rA * 1.98;
    const cols1 = Math.max(3, Math.floor((L.innerW - 0.02 * S) / pitchX));
    const rows1 = Math.max(2, Math.floor((L.innerD - 0.02 * S) / pitchZ));
    const yLayer1 = L.floorTopY + strawH * 0.68 + rA * 0.84;
    const yLayer2 = yLayer1 + rA * 1.48;
    const yLayer3 = yLayer2 + rA * 1.40;

    const layers = [
      { cols: cols1, rows: rows1, y: yLayer1, hasLeaf: false },
      { cols: Math.max(2, cols1 - 1), rows: Math.max(2, rows1 - 1), y: yLayer2, hasLeaf: appleFill === 'level' }
    ];
    if (appleFill === 'overflowing') {
      layers.push({ cols: Math.max(2, cols1 - 2), rows: Math.max(1, rows1 - 1), y: yLayer3, hasLeaf: true });
    }

    let appleIdx = 0;
    for (let li = 0; li < layers.length; li++) {
      const layer = layers[li];
      const spanX = (layer.cols - 1) * pitchX;
      const spanZ = (layer.rows - 1) * pitchZ;
      for (let cx = 0; cx < layer.cols; cx++) {
        for (let cz = 0; cz < layer.rows; cz++) {
          appleIdx += 1;
          const ax = -spanX * 0.5 + cx * pitchX + (rand() - 0.5) * rA * 0.14;
          const az = -spanZ * 0.5 + cz * pitchZ + (rand() - 0.5) * rA * 0.14;
          const ay = layer.y + (rand() - 0.5) * rA * 0.08;
          const isAlt = (appleIdx % 4 === 0);
          const appleMesh = makeMesh(`crate_apple_${appleIdx}`, appleGeo, isAlt ? matAppleAlt : matAppleMain);
          const aScale = 0.94 + rand() * 0.12;
          appleMesh.scale.set(aScale, aScale * (0.96 + rand() * 0.08), aScale);
          appleMesh.position.set(ax, ay, az);
          appleMesh.rotation.set((rand() - 0.5) * 0.45, rand() * Math.PI * 2, (rand() - 0.5) * 0.45);
          animGroup.add(appleMesh);

          if (li >= layers.length - 1 || appleIdx % 2 === 1) {
            const stem = makeMesh(`crate_apple_stem_${appleIdx}`, stemGeo, matStem, false);
            appleMesh.add(stem);
          }
          if (layer.hasLeaf && (appleIdx % 2 === 0)) {
            const leaf = makeMesh(`crate_apple_leaf_${appleIdx}`, leafGeo, matLeaf, false);
            leaf.position.set(rA * 0.24, rA * 0.94, rA * 0.06);
            leaf.rotation.set(-0.55, 0.65, -0.35);
            appleMesh.add(leaf);
          }
        }
      }
    }

    appleGeo.dispose();
    stemGeo.dispose();
    leafGeo.dispose();
  }

  // 6. Optional Market Orchard Placard & Clip-On Brass Lantern (hasMarketSign)
  if (hasMarketSign) {
    const stakeX = L.crateW * 0.5 - L.slatThick - L.postW * 0.5;
    const stakeZ = L.crateD * 0.5 - L.slatThick - L.postW * 0.5;
    const stakeH = 0.34 * S;
    const stakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, stakeH, 0.030 * S, 0.005 * S, 1, 2.8));
    const stakeMesh = markNamedPart(makeMesh('market_sign_stake', stakeGeo, matWoodDark));
    stakeMesh.position.set(stakeX, L.rimY + stakeH * 0.5 - 0.075 * S, stakeZ);
    animGroup.add(stakeMesh);
    stakeGeo.dispose();

    const boardW = 0.28 * S;
    const boardH = 0.16 * S;
    const boardD = 0.022 * S;
    const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(boardW, boardH, boardD, 0.007 * S, 2, L.smoothness));
    const boardMesh = markNamedPart(makeMesh('market_sign_board', boardGeo, matWoodDark));
    boardMesh.position.set(stakeX - 0.02 * S, L.rimY + stakeH - 0.11 * S, stakeZ + 0.022 * S);
    boardMesh.rotation.set(-0.14, -0.18, 0.03);
    animGroup.add(boardMesh);
    boardGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_market_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#24292E';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E8D5B5';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 34px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('FRESH APPLES', w * 0.5, h * 0.36, w * 0.84);
      ctx2d.fillStyle = '#FFCA3A';
      ctx2d.font = 'bold 36px sans-serif';
      ctx2d.fillText('$2 / BAG', w * 0.5, h * 0.70, w * 0.84);
    }, { width: 320, height: 180, roughness: 0.72, metalness: 0.0, transparent: false });

    mountSurfaceDecal('market_sign_face', boardMesh, matSignDecal, [boardW * 0.86, boardH * 0.82], {
      face: '+z',
      surfaceOffset: 0.004 * S,
      parent: boardMesh
    });

    // Hanging Brass Market Lantern on Side Hook
    const hookPts = [
      [stakeX + 0.010 * S, L.rimY + 0.14 * S, stakeZ],
      [stakeX + 0.075 * S, L.rimY + 0.16 * S, stakeZ + 0.01 * S],
      [stakeX + 0.115 * S, L.rimY + 0.12 * S, stakeZ + 0.01 * S]
    ];
    const hookGeo = makeTaperedTube(hookPts, 0.007 * S, 10, 6, { capEnds: true });
    const hookMesh = makeMesh('market_lantern_hook', hookGeo, matIron);
    animGroup.add(hookMesh);
    hookGeo.dispose();

    const lx = stakeX + 0.115 * S;
    const ly = L.rimY + 0.055 * S;
    const lz = stakeZ + 0.01 * S;
    const rLantern = 0.036 * S;
    const lanternCapGeo = makeLatheProfile([
      [0, -0.052 * S],
      [rLantern * 0.95, -0.052 * S],
      [rLantern * 1.05, -0.036 * S],
      [rLantern * 0.80, -0.032 * S],
      [0, -0.032 * S]
    ], 12);
    const lanternBase = makeMesh('market_lantern_base', lanternCapGeo, matBrass);
    lanternBase.position.set(lx, ly, lz);
    animGroup.add(lanternBase);
    lanternCapGeo.dispose();

    const lanternHoodGeo = makeLatheProfile([
      [0, 0.028 * S],
      [rLantern * 1.12, 0.028 * S],
      [rLantern * 0.72, 0.054 * S],
      [rLantern * 0.25, 0.064 * S],
      [0, 0.068 * S]
    ], 12);
    const lanternHood = markNamedPart(makeMesh('market_lantern_hood', lanternHoodGeo, matBrass));
    lanternHood.position.set(lx, ly, lz);
    animGroup.add(lanternHood);
    lanternHoodGeo.dispose();

    const glassGeo = makeLatheProfile([
      [0, -0.032 * S],
      [rLantern * 0.76, -0.030 * S],
      [rLantern * 0.86, 0],
      [rLantern * 0.74, 0.030 * S],
      [0, 0.030 * S]
    ], 12);
    const lanternGlass = makeMesh('market_lantern_glass', glassGeo, matGlass, false);
    lanternGlass.position.set(lx, ly, lz);
    animGroup.add(lanternGlass);
    glassGeo.dispose();

    const coreGeo = new THREE.SphereGeometry(rLantern * 0.36, 10, 8);
    const lanternCore = markNamedPart(makeMesh('market_lantern_core', coreGeo, matLanternCore, false));
    lanternCore.position.set(lx, ly - 0.002 * S, lz);
    animGroup.add(lanternCore);
    coreGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.floorTopY + L.wallH * 0.48, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.rimY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_wooden_apple_crate',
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