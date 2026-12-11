// Asset: crumbling_brick_block | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Stylized vinyl_chibi destructible masonry block
// Features 4-course running-bond brickwork, crumble fracture core, iron bracing, rebar, and base rubble.

export const meta = {
  id: 'crumbling_brick_block',
  name: 'Crumbling Brick Block',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_obstacle', 'platform_step', 'customizable_colorway'],
  sceneTags: ['brick', 'block', 'crumbling', 'destructible', 'debris', 'platformer', 'masonry', 'ruin'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of brick block for stacking blocks, pickups, or hazards',
    interior_socket: 'Inner fracture cavity for hidden loot drops or shatter impact VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'terracotta_classic',
      options: ['terracotta_classic', 'dungeon_slate', 'sandstone_ruin']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    blockHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    hasRubbleScatter: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasIronBracing: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    crumbleAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Crumbling Brick',
      values: {
        colorway: 'terracotta_classic',
        accentColor: '',
        blockHeight: 1.0,
        hasRubbleScatter: true,
        hasIronBracing: true,
        crumbleAmount: 0.35,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Low Intact Curb Block',
      values: {
        colorway: 'dungeon_slate',
        accentColor: '',
        blockHeight: 0.75,
        hasRubbleScatter: false,
        hasIronBracing: false,
        crumbleAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Tall Shattering Pillar Block',
      values: {
        colorway: 'sandstone_ruin',
        accentColor: '',
        blockHeight: 1.35,
        hasRubbleScatter: true,
        hasIronBracing: true,
        crumbleAmount: 0.9,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Ember-Core Dungeon Block',
      values: {
        colorway: 'dungeon_slate',
        accentColor: '#FF9E2C',
        blockHeight: 1.05,
        hasRubbleScatter: true,
        hasIronBracing: false,
        crumbleAmount: 0.7,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Reinforced Sandstone Monolith',
      values: {
        colorway: 'sandstone_ruin',
        accentColor: '#00E5FF',
        blockHeight: 1.15,
        hasRubbleScatter: false,
        hasIronBracing: true,
        crumbleAmount: 0.45,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'stone_rubble_pile',
    'wooden_dungeon_crate',
    'spring_bounce_pad',
    'spike_floor_trap'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['terracotta_classic', 'dungeon_slate', 'sandstone_ruin'], 'terracotta_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const blockHeight = clamp(options.blockHeight, 0.75, 1.35, 1.0);
  const hasRubbleScatter = options.hasRubbleScatter !== undefined ? Boolean(options.hasRubbleScatter) : true;
  const hasIronBracing = options.hasIronBracing !== undefined ? Boolean(options.hasIronBracing) : true;
  const crumbleAmount = clamp(options.crumbleAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, blockHeight, hasRubbleScatter, hasIronBracing, crumbleAmount, nightMode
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
    terracotta_classic: {
      brick: '#B85A3A',
      brickAlt: '#A14B31',
      mortar: '#8E887E',
      iron: '#3A414A',
      brass: '#D4A24C',
      moss: '#56A846',
      core: '#FF9E2C'
    },
    dungeon_slate: {
      brick: '#5F6875',
      brickAlt: '#4D5561',
      mortar: '#3D434D',
      iron: '#2C323B',
      brass: '#C99A49',
      moss: '#468755',
      core: '#00E5FF'
    },
    sandstone_ruin: {
      brick: '#C99D66',
      brickAlt: '#B58953',
      mortar: '#9E8C70',
      iron: '#4E4238',
      brass: '#E0B050',
      moss: '#6F8E47',
      core: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.terracotta_classic;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = 1.0;
  const blockW = 0.96 * S;
  const blockD = 0.96 * S;
  const plinthH = 0.075 * S;
  const capH = 0.085 * S;
  const bodyH = Math.max(0.52 * S, blockHeight - plinthH - capH);
  const courseCount = 4;
  const courseH = bodyH / courseCount;
  const mortarCoreW = blockW * 0.80;
  const mortarCoreD = blockD * 0.80;
  const mortarCoreH = bodyH * 0.92;
  const coreY = plinthH + bodyH * 0.62;
  const topY = plinthH + bodyH + capH;
  const rRivet = 0.015 * S;
  const rRebar = 0.013 * S;
  const rCore = 0.14 * S;

  const L = strictLayout({
    S, blockW, blockD, plinthH, capH, bodyH, courseCount, courseH,
    mortarCoreW, mortarCoreD, mortarCoreH, coreY, topY,
    rRivet, rRebar, rCore, crumbleAmount, hasRubbleScatter, hasIronBracing
  });

  const matBrick = makeMat('mat_brick_primary', 'stone_mineral', {
    color: pal.brick,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matBrickAlt = makeMat('mat_brick_alt', 'primary_surface', {
    color: pal.brickAlt,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matMortar = makeMat('mat_mortar_core', 'secondary_trim', {
    color: pal.mortar,
    roughness: 0.90,
    metalness: 0.0,
    microTexture: true,
    microKind: 'stone'
  });
  const matIron = makeMat('mat_iron_brace', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_brass_rivet', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matMoss = makeMat('mat_moss_tuft', 'cloth_accent', {
    color: pal.moss,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matCore = makeMat('mat_fracture_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.14,
    metalness: 0.18,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.terracotta_classic;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_brick_primary) matByName.mat_brick_primary.color.set(p.brick);
    if (matByName.mat_brick_alt) matByName.mat_brick_alt.color.set(p.brickAlt);
    if (matByName.mat_mortar_core) matByName.mat_mortar_core.color.set(p.mortar);
    if (matByName.mat_iron_brace) matByName.mat_iron_brace.color.set(p.iron);
    if (matByName.mat_brass_rivet) matByName.mat_brass_rivet.color.set(p.brass);
    if (matByName.mat_moss_tuft) matByName.mat_moss_tuft.color.set(p.moss);
    if (matByName.mat_fracture_core) {
      matByName.mat_fracture_core.color.set(cHex);
      setDayEmissive(matByName.mat_fracture_core, cHex, 0.22);
      setNightEmissive(matByName.mat_fracture_core, cHex, 1.45);
    }
  });

  // 1. Primary Foundation Plinth & Inner Mortar Core
  const plinthGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.blockW * 0.98, L.plinthH, L.blockD * 0.98, 0.016 * S, { segments: 2, smoothness: 2.35, taper: 0.97 })
  );
  const plinthMesh = markNamedPart(makeMesh('block_plinth', plinthGeo, matMortar));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const coreMortarGeo = makeRoundedBox(L.mortarCoreW, L.mortarCoreH, L.mortarCoreD, 0.028 * S, { segments: 2, smoothness: 2.25 });
  const coreMortarMesh = markNamedPart(makeMesh('block_mortar_core', coreMortarGeo, matMortar));
  coreMortarMesh.position.set(0, L.plinthH + L.mortarCoreH * 0.5 - 0.012 * S, 0);
  animGroup.add(coreMortarMesh);
  coreMortarGeo.dispose();

  const fractureCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1)));
  const fractureCoreMesh = markNamedPart(makeMesh('block_fracture_core', fractureCoreGeo, matCore, false));
  fractureCoreMesh.scale.set(1.2, 0.92, 1.2);
  fractureCoreMesh.position.set(0.06 * S, L.coreY, 0.06 * S);
  fractureCoreMesh.rotation.set(0.28, 0.65, 0.18);
  animGroup.add(fractureCoreMesh);
  fractureCoreGeo.dispose();

  // 2. Sculpted 4-Course Running-Bond Brickwork (All 4 Sides)
  const brickThick = 0.21 * S;
  const fullBrickW = (L.blockW - 0.036 * S) * 0.5;
  const halfBrickW = (L.blockW - 0.048 * S) * 0.30;
  const centerBrickW = (L.blockW - 0.048 * S) * 0.40;
  const brickH = L.courseH - 0.012 * S;

  const fullBrickGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(fullBrickW, brickH, brickThick, 0.018 * S, { segments: 2, smoothness: 2.35 })
  );
  const centerBrickGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(centerBrickW, brickH, brickThick, 0.018 * S, { segments: 2, smoothness: 2.35 })
  );
  const halfBrickGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(halfBrickW, brickH, brickThick, 0.016 * S, { segments: 2, smoothness: 2.35 })
  );

  let heroFrontBrick = null;
  let heroBackBrick = null;

  const faces = [
    { tag: 'f', axis: 'z', sign: 1, rotY: 0 },
    { tag: 'b', axis: 'z', sign: -1, rotY: Math.PI },
    { tag: 'l', axis: 'x', sign: 1, rotY: Math.PI * 0.5 },
    { tag: 'r', axis: 'x', sign: -1, rotY: -Math.PI * 0.5 }
  ];

  for (let c = 0; c < L.courseCount; c++) {
    const cy = L.plinthH + (c + 0.5) * L.courseH;
    const isStaggered = c % 2 === 1;
    const upperFactor = c >= 2 ? (c - 1) * 0.5 : 0;

    for (const face of faces) {
      const slots = isStaggered
        ? [
            { id: 'a', geo: halfBrickGeo, u: -(centerBrickW * 0.5 + halfBrickW * 0.5 + 0.012 * S) },
            { id: 'm', geo: centerBrickGeo, u: 0 },
            { id: 'c', geo: halfBrickGeo, u: centerBrickW * 0.5 + halfBrickW * 0.5 + 0.012 * S }
          ]
        : [
            { id: 'a', geo: fullBrickGeo, u: -(fullBrickW * 0.5 + 0.010 * S) },
            { id: 'b', geo: fullBrickGeo, u: fullBrickW * 0.5 + 0.010 * S }
          ];

      for (let si = 0; si < slots.length; si++) {
        const slot = slots[si];
        // Leave a deliberate fractured corner notch on upper-right-front when crumbleAmount is high
        const isHeroFractureCorner = c === 3 && ((face.tag === 'f' && slot.id === 'c') || (face.tag === 'r' && slot.id === 'a'));
        const isSecondaryFracture = c === 2 && face.tag === 'b' && slot.id === 'a';

        const radialBase = (face.axis === 'z' ? L.blockD : L.blockW) * 0.5 - brickThick * 0.5;
        const outwardShift =
          upperFactor * L.crumbleAmount * 0.026 * S +
          (isHeroFractureCorner ? L.crumbleAmount * 0.042 * S : 0) +
          (isSecondaryFracture ? L.crumbleAmount * 0.028 * S : 0);

        const radialDist = radialBase + outwardShift;
        const useAlt = (c + si + (face.sign > 0 ? 1 : 0)) % 2 === 1;
        const brickMesh = makeMesh(`brick_c${c}_${face.tag}_${slot.id}`, slot.geo, useAlt ? matBrickAlt : matBrick);

        const jitterY = (rand() - 0.5) * 0.008 * S + (isHeroFractureCorner ? L.crumbleAmount * 0.022 * S : 0);
        const jitterRotX = (rand() - 0.5) * 0.045 + (isHeroFractureCorner ? L.crumbleAmount * 0.14 : 0);
        const jitterRotZ = (rand() - 0.5) * 0.045 + (isSecondaryFracture ? -L.crumbleAmount * 0.11 : 0);

        if (face.axis === 'z') {
          brickMesh.position.set(slot.u * (face.sign > 0 ? 1 : -1), cy + jitterY, face.sign * radialDist);
        } else {
          brickMesh.position.set(face.sign * radialDist, cy + jitterY, -slot.u * (face.sign > 0 ? 1 : -1));
        }
        brickMesh.rotation.set(jitterRotX, face.rotY, jitterRotZ);
        animGroup.add(brickMesh);

        if (c === 1 && face.tag === 'f' && slot.id === 'm') heroFrontBrick = brickMesh;
        if (c === 1 && face.tag === 'b' && slot.id === 'm') heroBackBrick = brickMesh;
      }
    }
  }
  fullBrickGeo.dispose();
  centerBrickGeo.dispose();
  halfBrickGeo.dispose();

  // 3. Sculpted Top Capstone Slabs (4-View Top-Down Detail & Fissure Reveal)
  const capDefs = [
    { name: 'cap_fl', sx: 1, sz: 1, w: 0.44, d: 0.44, hOff: 0.004, crumbleMult: 0.75 },
    { name: 'cap_fr', sx: -1, sz: 1, w: 0.43, d: 0.42, hOff: -0.004, crumbleMult: 1.25 },
    { name: 'cap_bl', sx: 1, sz: -1, w: 0.45, d: 0.44, hOff: 0.008, crumbleMult: 0.65 },
    { name: 'cap_br', sx: -1, sz: -1, w: 0.43, d: 0.43, hOff: 0.0, crumbleMult: 0.90 }
  ];
  for (let i = 0; i < capDefs.length; i++) {
    const cd = capDefs[i];
    const capGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(cd.w * S, L.capH + cd.hOff * S, cd.d * S, 0.016 * S, { segments: 2, smoothness: 2.35 })
    );
    const capMesh = markNamedPart(makeMesh(cd.name, capGeo, i % 2 === 0 ? matBrick : matBrickAlt));
    const spread = 0.235 * S + L.crumbleAmount * 0.036 * cd.crumbleMult * S;
    const tilt = L.crumbleAmount * 0.11 * cd.crumbleMult;
    capMesh.position.set(
      cd.sx * spread,
      L.plinthH + L.bodyH + (L.capH + cd.hOff * S) * 0.46,
      cd.sz * spread
    );
    capMesh.rotation.set(cd.sz * tilt, (rand() - 0.5) * 0.05, -cd.sx * tilt);
    animGroup.add(capMesh);
    capGeo.dispose();
  }

  // Asymmetric Moss Cushion tucked into rear-left upper mortar crevice (back_34 & top_down focal accent)
  const mossMainGeo = makeSmoothBlob(0.11 * S, {
    wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.8, scaleX: 1.35, scaleY: 0.48, scaleZ: 1.05, seed: 19
  });
  const mossMain = makeMesh('block_moss_top', mossMainGeo, matMoss);
  mossMain.position.set(L.blockW * 0.24, L.topY - 0.018 * S, -L.blockD * 0.26);
  mossMain.rotation.set(0.12, 0.45, -0.08);
  animGroup.add(mossMain);
  mossMainGeo.dispose();

  const mossSideGeo = makeSmoothBlob(0.075 * S, {
    wSeg: 8, hSeg: 6, amp: 0.16, freq: 3.1, scaleX: 0.95, scaleY: 0.62, scaleZ: 1.25, seed: 29
  });
  const mossSide = makeMesh('block_moss_back', mossSideGeo, matMoss);
  mossSide.position.set(L.blockW * 0.34, L.plinthH + L.bodyH * 0.72, -L.blockD * 0.47);
  animGroup.add(mossSide);
  mossSideGeo.dispose();

  // 4. Secondary Structure: Forged Iron Corner Bracing & Exposed Bent Rebar
  if (L.hasIronBracing) {
    const strapW = 0.16 * S;
    const strapH = 0.072 * S;
    const strapThick = 0.026 * S;
    const strapGeoX = bakeConvexEdgeHighlight(makeRoundedBox(strapW, strapH, strapThick, 0.006 * S, { segments: 1, smoothness: 2.6 }));
    const strapGeoZ = bakeConvexEdgeHighlight(makeRoundedBox(strapThick, strapH, strapW, 0.006 * S, { segments: 1, smoothness: 2.6 }));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    const braceHeights = [L.plinthH + L.courseH * 0.98, L.plinthH + L.courseH * 2.98];
    for (let bi = 0; bi < braceHeights.length; bi++) {
      const by = braceHeights[bi];
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          const cx = sx * (L.blockW * 0.5 + 0.008 * S);
          const cz = sz * (L.blockD * 0.5 + 0.008 * S);

          const armX = makeMesh(`iron_brace_x_${bi}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, strapGeoX, matIron);
          armX.position.set(cx - sx * (strapW * 0.5 - strapThick * 0.5), by, cz);
          animGroup.add(armX);

          const armZ = makeMesh(`iron_brace_z_${bi}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, strapGeoZ, matIron);
          armZ.position.set(cx, by, cz - sz * (strapW * 0.5 - strapThick * 0.5));
          animGroup.add(armZ);

          const rivX = makeMesh(`iron_rivet_x_${bi}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
          rivX.position.set(cx - sx * (strapW * 0.62), by, cz + sz * (strapThick * 0.45));
          animGroup.add(rivX);

          const rivZ = makeMesh(`iron_rivet_z_${bi}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
          rivZ.position.set(cx + sx * (strapThick * 0.45), by, cz - sz * (strapW * 0.62));
          animGroup.add(rivZ);
        }
      }
    }
    strapGeoX.dispose();
    strapGeoZ.dispose();
    rivetGeo.dispose();

    // Two bent iron rebar rods emerging from fractured upper corners
    const rebar1Geo = makeTaperedTube(
      [
        [-0.18 * S, L.plinthH + L.bodyH * 0.74, 0.18 * S],
        [-0.38 * S, L.plinthH + L.bodyH * 0.86, 0.38 * S],
        [-0.49 * S, L.plinthH + L.bodyH * 0.96, 0.49 * S],
        [-0.53 * S, L.plinthH + L.bodyH * 0.91, 0.56 * S]
      ],
      [L.rRebar * 1.15, L.rRebar, L.rRebar * 0.92, L.rRebar * 0.72],
      12,
      8
    );
    const rebar1 = markNamedPart(makeMesh('rebar_front_right', rebar1Geo, matIron));
    animGroup.add(rebar1);
    rebar1Geo.dispose();

    const rebar2Geo = makeTaperedTube(
      [
        [0.16 * S, L.plinthH + L.bodyH * 0.66, -0.18 * S],
        [0.39 * S, L.plinthH + L.bodyH * 0.74, -0.40 * S],
        [0.52 * S, L.plinthH + L.bodyH * 0.78, -0.50 * S]
      ],
      [L.rRebar * 1.1, L.rRebar * 0.95, L.rRebar * 0.72],
      10,
      8
    );
    const rebar2 = markNamedPart(makeMesh('rebar_back_left', rebar2Geo, matIron));
    animGroup.add(rebar2);
    rebar2Geo.dispose();
  }

  // 5. Tertiary Rubble Scatter around Base Perimeter (Floor-Seated, Zero Lift)
  if (L.hasRubbleScatter) {
    const rubbleSpecs = [
      { name: 'rubble_chunk_1', x: -0.56, z: 0.44, r: 0.085, sx: 1.35, sy: 0.56, sz: 0.92, ry: 0.42, mat: matBrick, seed: 41 },
      { name: 'rubble_chunk_2', x: -0.44, z: 0.57, r: 0.058, sx: 1.10, sy: 0.58, sz: 0.88, ry: 1.18, mat: matMortar, seed: 47 },
      { name: 'rubble_chunk_3', x: 0.55, z: 0.36, r: 0.072, sx: 1.25, sy: 0.52, sz: 0.96, ry: -0.65, mat: matBrickAlt, seed: 53 },
      { name: 'rubble_chunk_4', x: 0.48, z: -0.54, r: 0.080, sx: 1.30, sy: 0.54, sz: 0.90, ry: 0.85, mat: matBrick, seed: 59 },
      { name: 'rubble_chunk_5', x: -0.52, z: -0.46, r: 0.066, sx: 1.18, sy: 0.50, sz: 0.94, ry: -1.10, mat: matMortar, seed: 67 },
      { name: 'rubble_chunk_6', x: 0.14, z: 0.58, r: 0.052, sx: 1.22, sy: 0.48, sz: 0.85, ry: 0.25, mat: matBrickAlt, seed: 73 }
    ];
    for (const rs of rubbleSpecs) {
      const blobGeo = makeSmoothBlob(rs.r * S, {
        wSeg: 8, hSeg: 6, amp: 0.18, freq: 2.6, scaleX: rs.sx, scaleY: rs.sy, scaleZ: rs.sz, seed: rs.seed
      });
      const chunkGeo = bakeConvexEdgeHighlight(makeFaceted(blobGeo));
      const chunk = makeMesh(rs.name, chunkGeo, rs.mat);
      chunk.position.set(rs.x * S, rs.r * rs.sy * 0.72 * S, rs.z * S);
      chunk.rotation.set(0, rs.ry, 0);
      animGroup.add(chunk);
      chunkGeo.dispose();
    }
  }

  // 6. Surface Crack & Masonry Stencil Decals (Front & Back)
  const matCrackDecal = makeCanvasDecal('mat_brick_crack_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#231A14';
    ctx2d.lineWidth = 7;
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.18, h * 0.15);
    ctx2d.lineTo(w * 0.42, h * 0.44);
    ctx2d.lineTo(w * 0.36, h * 0.66);
    ctx2d.lineTo(w * 0.62, h * 0.88);
    ctx2d.stroke();
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.42, h * 0.44);
    ctx2d.lineTo(w * 0.76, h * 0.32);
    ctx2d.moveTo(w * 0.36, h * 0.66);
    ctx2d.lineTo(w * 0.16, h * 0.78);
    ctx2d.stroke();
    ctx2d.fillStyle = 'rgba(255, 210, 140, 0.38)';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('IV', w - 16, h - 14, w - 32);
  }, { width: 256, height: 128, roughness: 0.88, metalness: 0.0 });

  if (heroFrontBrick) {
    mountSurfaceDecal('brick_front_crack_decal', heroFrontBrick, matCrackDecal, [centerBrickW * 0.82, brickH * 0.76], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }
  if (heroBackBrick) {
    mountSurfaceDecal('brick_back_crack_decal', heroBackBrick, matCrackDecal, [centerBrickW * 0.78, brickH * 0.72], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  // 7. Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, L.topY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.coreY, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_impact']
  });
  addAutoCollider(animGroup, {
    name: 'col_crumbling_brick_block',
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