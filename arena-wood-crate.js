// Asset: arena_wood_crate | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Blueprint: Hollow arena supply wood crate with hinged lid, switchable timber/iron bracing,
// interior combat supplies, forged rear hinges, top stencil decal, and glowing latch rune.

export const meta = {
  id: 'arena_wood_crate',
  name: 'Arena Wood Crate',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'openable_container', 'cover_prop', 'destructible', 'loot_source'],
  sceneTags: ['arena', 'crate', 'wood', 'destructible', 'cover', 'supply', 'combat'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow crate cavity for arena pickups, health flasks, or loot drops',
    top_stack: 'Top center of hinged crate lid for stacking smaller crates, lanterns, or props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'oak_arena',
      options: ['oak_arena', 'charred_siege', 'painted_supply']
    },
    crateWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.24,
      step: 0.02
    },
    braceStyle: {
      type: 'select',
      group: 'structure',
      default: 'x_brace',
      options: ['x_brace', 'z_brace', 'iron_banded']
    },
    hasArenaSupplies: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Oak Arena Crate',
      values: {
        colorway: 'oak_arena',
        crateWidth: 1.0,
        braceStyle: 'x_brace',
        hasArenaSupplies: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Siege Crate',
      values: {
        colorway: 'charred_siege',
        crateWidth: 0.80,
        braceStyle: 'z_brace',
        hasArenaSupplies: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Supply Chest-Crate',
      values: {
        colorway: 'painted_supply',
        crateWidth: 1.24,
        braceStyle: 'x_brace',
        hasArenaSupplies: true,
        openAmount: 0.6,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Night Arena Loot Drop',
      values: {
        colorway: 'charred_siege',
        crateWidth: 0.96,
        braceStyle: 'iron_banded',
        hasArenaSupplies: true,
        openAmount: 0.5,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Wide Ironbound Crate',
      values: {
        colorway: 'painted_supply',
        crateWidth: 1.12,
        braceStyle: 'iron_banded',
        hasArenaSupplies: false,
        openAmount: 0.3,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'arena_powder_keg',
    'arena_spiked_barricade',
    'arena_weapon_rack',
    'arena_brazier_pillar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['oak_arena', 'charred_siege', 'painted_supply'], 'oak_arena');
  const crateWidth = clamp(options.crateWidth, 0.80, 1.24, 1.0);
  const braceStyle = pick(options.braceStyle, ['x_brace', 'z_brace', 'iron_banded'], 'x_brace');
  const hasArenaSupplies = options.hasArenaSupplies !== undefined ? Boolean(options.hasArenaSupplies) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, crateWidth, braceStyle, hasArenaSupplies, openAmount, nightMode, scale: scaleVal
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
    oak_arena: {
      wood: '#9C6B3F',
      plank: '#82552F',
      iron: '#3A414A',
      brass: '#D4A24C',
      cloth: '#B58D59',
      rune: '#FF9E2C',
      stencil: '#2A1D12'
    },
    charred_siege: {
      wood: '#5E4636',
      plank: '#4A362A',
      iron: '#2E343D',
      brass: '#B89054',
      cloth: '#7A3532',
      rune: '#00E5FF',
      stencil: '#D8C7A8'
    },
    painted_supply: {
      wood: '#88603C',
      plank: '#B85D3B',
      iron: '#454E5A',
      brass: '#E2B454',
      cloth: '#3B6E8C',
      rune: '#3FB950',
      stencil: '#FFF2D6'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.oak_arena;

  const S = scaleVal;
  const baseW = crateWidth * S;
  const baseD = Math.max(0.76 * S, crateWidth * 0.88 * S);
  const skidH = 0.068 * S;
  const baseH = 0.76 * S;
  const wallT = 0.068 * S;
  const lidH = 0.095 * S;
  const postW = 0.088 * S;
  const railH = 0.082 * S;
  const railThick = 0.028 * S;
  const lidHingeY = skidH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const cavityFloorY = skidH + baseH * 0.22;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const rRivet = 0.013 * S;
  const rHandle = 0.056 * S;
  const rPin = 0.016 * S;

  const L = strictLayout({
    S, baseW, baseD, skidH, baseH, wallT, lidH,
    postW, railH, railThick, lidHingeY, lidHingeZ,
    cavityFloorY, innerW, innerD, rRivet, rHandle, rPin
  });

  const smoothVal = roleProfile.smoothness || 2.4;
  const weatherVal = roleProfile.weatheringPreset || 'subtle';

  const matWood = makeMat('mat_crate_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.03,
    weathering: weatherVal
  });
  const matPlank = makeMat('mat_crate_plank', 'wood_natural', {
    color: pal.plank,
    roughness: 0.72,
    metalness: 0.03,
    weathering: weatherVal
  });
  const matIron = makeMat('mat_crate_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.32,
    metalness: 0.56,
    hdrMetalness: 0.88,
    weathering: weatherVal
  });
  const matBrass = makeMat('mat_crate_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matCloth = makeMat('mat_crate_cloth', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_supply_glass', 'glass_clear', {
    color: '#A8E4FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.72,
    depthWrite: false
  });
  const matRune = makeMat('mat_crate_rune', 'emissive_core', {
    color: pal.rune,
    roughness: 0.14,
    metalness: 0.18,
    emissive: pal.rune,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: pal.rune,
    dayEmissiveIntensity: 0.20,
    nightEmissive: pal.rune,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.oak_arena;
    if (matByName.mat_crate_wood) matByName.mat_crate_wood.color.set(p.wood);
    if (matByName.mat_crate_plank) matByName.mat_crate_plank.color.set(p.plank);
    if (matByName.mat_crate_iron) matByName.mat_crate_iron.color.set(p.iron);
    if (matByName.mat_crate_brass) matByName.mat_crate_brass.color.set(p.brass);
    if (matByName.mat_crate_cloth) matByName.mat_crate_cloth.color.set(p.cloth);
    if (matByName.mat_crate_rune) {
      matByName.mat_crate_rune.color.set(p.rune);
      setDayEmissive(matByName.mat_crate_rune, p.rune, 0.20);
      setNightEmissive(matByName.mat_crate_rune, p.rune, 1.45);
    }
  });

  // 1. Pallet Skids & Iron Skid Shoes (grounded at y = 0)
  const skidW = 0.125 * S;
  const skidGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(skidW, L.skidH, L.baseD + 0.024 * S, 0.012 * S, 2, smoothVal)
  );
  const shoeGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(skidW + 0.014 * S, L.skidH * 0.72, 0.075 * S, 0.008 * S, 1, 2.6)
  );
  for (const [idx, sx] of [-1, 1].entries()) {
    const skidX = sx * (L.baseW * 0.5 - skidW * 0.65);
    const skid = markNamedPart(makeMesh(`crate_skid_${idx === 0 ? 'r' : 'l'}`, skidGeo, matPlank));
    skid.position.set(skidX, L.skidH * 0.5, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const shoe = makeMesh(`crate_skid_shoe_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, shoeGeo, matIron);
      shoe.position.set(skidX, L.skidH * 0.42, sz * (L.baseD * 0.5 - 0.026 * S));
      animGroup.add(shoe);
    }
  }
  skidGeo.dispose();
  shoeGeo.dispose();

  // 2. Hollow Recessed Main Crate Cavity
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.baseH * 0.78, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('crate_base', baseGeo, matWood));
  baseMesh.position.set(0, L.skidH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // 3. Corner Timber Posts, Perimeter Frame Rails & Corner Rivets (stepped proud, zero Z-fighting)
  const postGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.postW, L.baseH + 0.008 * S, L.postW, 0.012 * S, 2, smoothVal)
  );
  const capBracketGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.postW + 0.016 * S, 0.072 * S, L.postW + 0.016 * S, 0.008 * S, 1, 2.6)
  );
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const px = sx * (L.baseW * 0.5 - L.postW * 0.34);
      const pz = sz * (L.baseD * 0.5 - L.postW * 0.34);
      const post = makeMesh(`crate_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matPlank);
      post.position.set(px, L.skidH + L.baseH * 0.5, pz);
      animGroup.add(post);

      for (const [bIdx, by] of [L.skidH + 0.044 * S, L.skidH + L.baseH - 0.044 * S].entries()) {
        const brk = makeMesh(`crate_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${bIdx}`, capBracketGeo, matIron);
        brk.position.set(px, by, pz);
        animGroup.add(brk);

        const rivZ = makeMesh(`crate_riv_z_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${bIdx}`, rivetGeo, matBrass);
        rivZ.position.set(px, by, pz + sz * (L.postW * 0.5 + 0.009 * S));
        animGroup.add(rivZ);

        const rivX = makeMesh(`crate_riv_x_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${bIdx}`, rivetGeo, matBrass);
        rivX.position.set(px + sx * (L.postW * 0.5 + 0.009 * S), by, pz);
        animGroup.add(rivX);
      }
    }
  }
  postGeo.dispose();
  capBracketGeo.dispose();

  const spanX = L.baseW - L.postW * 1.38;
  const spanZ = L.baseD - L.postW * 1.38;
  const railXGeo = bakeConvexEdgeHighlight(makeRoundedBox(spanX, L.railH, L.railThick, 0.008 * S, 1, smoothVal));
  const railZGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railThick, L.railH, spanZ, 0.008 * S, 1, smoothVal));
  const railYs = [L.skidH + L.railH * 0.52, L.skidH + L.baseH - L.railH * 0.52];

  for (const sz of [-1, 1]) {
    for (const [rIdx, ry] of railYs.entries()) {
      const rxMesh = makeMesh(`crate_rail_z_${sz > 0 ? 'f' : 'b'}_${rIdx}`, railXGeo, matPlank);
      rxMesh.position.set(0, ry, sz * (L.baseD * 0.5 + L.railThick * 0.28));
      animGroup.add(rxMesh);
    }
  }
  for (const sx of [-1, 1]) {
    for (const [rIdx, ry] of railYs.entries()) {
      const rzMesh = makeMesh(`crate_rail_x_${sx > 0 ? 'l' : 'r'}_${rIdx}`, railZGeo, matPlank);
      rzMesh.position.set(sx * (L.baseW * 0.5 + L.railThick * 0.28), ry, 0);
      animGroup.add(rzMesh);
    }
  }
  railXGeo.dispose();
  railZGeo.dispose();

  // Horizontal recessed plank ribs on all 4 faces for tactile plank relief
  const midPlankXGeo = makeRoundedBox(spanX - 0.012 * S, 0.018 * S, 0.010 * S, 0.003 * S, 1, 2.2);
  const midPlankZGeo = makeRoundedBox(0.010 * S, 0.018 * S, spanZ - 0.012 * S, 0.003 * S, 1, 2.2);
  for (const frac of [0.34, 0.50, 0.66]) {
    const py = L.skidH + L.baseH * frac;
    for (const sz of [-1, 1]) {
      const seamZ = makeMesh(`crate_plank_rib_z_${sz > 0 ? 'f' : 'b'}_${Math.round(frac * 100)}`, midPlankXGeo, matPlank);
      seamZ.position.set(0, py, sz * (L.baseD * 0.5 + 0.003 * S));
      animGroup.add(seamZ);
    }
    for (const sx of [-1, 1]) {
      const seamX = makeMesh(`crate_plank_rib_x_${sx > 0 ? 'l' : 'r'}_${Math.round(frac * 100)}`, midPlankZGeo, matPlank);
      seamX.position.set(sx * (L.baseW * 0.5 + 0.003 * S), py, 0);
      animGroup.add(seamX);
    }
  }
  midPlankXGeo.dispose();
  midPlankZGeo.dispose();

  // 4. Structure Knob: Bracing Style (x_brace | z_brace | iron_banded)
  const midY = L.skidH + L.baseH * 0.5;
  const braceH = L.baseH - L.railH * 1.9;
  const diagLenZ = Math.hypot(spanX - 0.04 * S, braceH);
  const diagAngZ = Math.atan2(braceH, spanX - 0.04 * S);
  const diagLenX = Math.hypot(spanZ - 0.04 * S, braceH);
  const diagAngX = Math.atan2(braceH, spanZ - 0.04 * S);

  if (braceStyle === 'x_brace' || braceStyle === 'z_brace') {
    const braceBarZGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(diagLenZ, 0.064 * S, 0.020 * S, 0.006 * S, 1, smoothVal)
    );
    const braceBarXGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(0.020 * S, 0.064 * S, diagLenX, 0.006 * S, 1, smoothVal)
    );
    const centerBossGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(0.088 * S, 0.088 * S, 0.022 * S, 0.008 * S, 1, 2.5)
    );
    const dirs = braceStyle === 'x_brace' ? [-1, 1] : [1];

    for (const sz of [-1, 1]) {
      for (const [dIdx, dir] of dirs.entries()) {
        const zOff = sz * (L.baseD * 0.5 + 0.011 * S + dIdx * 0.009 * S);
        const bar = makeMesh(`crate_brace_z_${sz > 0 ? 'f' : 'b'}_${dIdx}`, braceBarZGeo, matPlank);
        bar.position.set(0, midY, zOff);
        bar.rotation.z = dir * diagAngZ + (rand() - 0.5) * 0.015;
        animGroup.add(bar);
      }
      if (braceStyle === 'x_brace') {
        const boss = makeMesh(`crate_boss_z_${sz > 0 ? 'f' : 'b'}`, centerBossGeo, matIron);
        boss.position.set(0, midY, sz * (L.baseD * 0.5 + 0.024 * S));
        boss.rotation.z = Math.PI * 0.25;
        animGroup.add(boss);

        const bossRiv = makeMesh(`crate_boss_riv_z_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        bossRiv.position.set(0, midY, sz * (L.baseD * 0.5 + 0.036 * S));
        animGroup.add(bossRiv);
      }
    }

    for (const sx of [-1, 1]) {
      for (const [dIdx, dir] of dirs.entries()) {
        const xOff = sx * (L.baseW * 0.5 + 0.011 * S + dIdx * 0.009 * S);
        const bar = makeMesh(`crate_brace_x_${sx > 0 ? 'l' : 'r'}_${dIdx}`, braceBarXGeo, matPlank);
        bar.position.set(xOff, midY, 0);
        bar.rotation.x = dir * diagAngX + (rand() - 0.5) * 0.015;
        animGroup.add(bar);
      }
    }
    braceBarZGeo.dispose();
    braceBarXGeo.dispose();
    centerBossGeo.dispose();
  } else {
    // iron_banded: twin heavy forged horizontal iron bands + vertical center straps
    const bandXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.044 * S, 0.054 * S, 0.020 * S, 0.006 * S, 1, 2.5));
    const bandZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.054 * S, L.baseD + 0.044 * S, 0.006 * S, 1, 2.5));
    const vStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, braceH + 0.04 * S, 0.022 * S, 0.006 * S, 1, 2.5));

    for (const [bIdx, frac] of [0.32, 0.68].entries()) {
      const by = L.skidH + L.baseH * frac;
      for (const sz of [-1, 1]) {
        const bx = makeMesh(`crate_iron_band_z_${sz > 0 ? 'f' : 'b'}_${bIdx}`, bandXGeo, matIron);
        bx.position.set(0, by, sz * (L.baseD * 0.5 + 0.016 * S));
        animGroup.add(bx);

        for (const rx of [-L.baseW * 0.28, 0, L.baseW * 0.28]) {
          const rv = makeMesh(`crate_band_riv_z_${sz > 0 ? 'f' : 'b'}_${bIdx}_${Math.round(rx * 100)}`, rivetGeo, matBrass);
          rv.position.set(rx, by, sz * (L.baseD * 0.5 + 0.028 * S));
          animGroup.add(rv);
        }
      }
      for (const sx of [-1, 1]) {
        const bz = makeMesh(`crate_iron_band_x_${sx > 0 ? 'l' : 'r'}_${bIdx}`, bandZGeo, matIron);
        bz.position.set(sx * (L.baseW * 0.5 + 0.016 * S), by, 0);
        animGroup.add(bz);
      }
    }
    for (const sz of [-1, 1]) {
      const vs = makeMesh(`crate_vstrap_z_${sz > 0 ? 'f' : 'b'}`, vStrapGeo, matIron);
      vs.position.set(0, midY, sz * (L.baseD * 0.5 + 0.020 * S));
      animGroup.add(vs);
    }
    bandXGeo.dispose();
    bandZGeo.dispose();
    vStrapGeo.dispose();
  }

  // 5. Side Forged Iron Handles, Front Latch Plate + Glowing Rune, & Rear Hinges (4-View Detail)
  const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.072 * S, 0.14 * S, 0.006 * S, 1, 2.5));
  const handleRingGeo = new THREE.TorusGeometry(L.rHandle, 0.013 * S, 8, 16);
  for (const sx of [-1, 1]) {
    const hPlate = makeMesh(`crate_handle_plate_${sx > 0 ? 'l' : 'r'}`, handlePlateGeo, matIron);
    hPlate.position.set(sx * (L.baseW * 0.5 + 0.018 * S), L.skidH + L.baseH * 0.66, 0);
    animGroup.add(hPlate);

    const hRing = markNamedPart(makeMesh(`crate_handle_${sx > 0 ? 'l' : 'r'}`, handleRingGeo, matBrass));
    hRing.rotation.y = Math.PI * 0.5;
    hRing.rotation.x = sx * 0.22;
    hRing.position.set(sx * (L.baseW * 0.5 + 0.032 * S), L.skidH + L.baseH * 0.62, 0);
    animGroup.add(hRing);
  }
  handlePlateGeo.dispose();
  handleRingGeo.dispose();

  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.074 * S, 0.056 * S],
      [0.074 * S, 0.056 * S],
      [0.062 * S, -0.068 * S],
      [0, -0.098 * S],
      [-0.062 * S, -0.068 * S]
    ],
    0.024 * S,
    0.006 * S,
    { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('crate_lock_plate', lockPlateGeo, matIron));
  lockPlate.position.set(0, L.lidHingeY - 0.052 * S, L.baseD * 0.5 + 0.022 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const runeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const runeGem = markNamedPart(makeMesh('crate_latch_rune', runeGemGeo, matRune, false));
  runeGem.position.set(0, L.lidHingeY - 0.052 * S, L.baseD * 0.5 + 0.042 * S);
  animGroup.add(runeGem);
  runeGemGeo.dispose();

  // Rear forged strap hinges (back_34 detail aligned with lid_pivot axis)
  const rearLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.13 * S, 0.018 * S, 0.005 * S, 1, 2.5));
  const hingeKnuckleGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, 0.092 * S, 8);
  hingeKnuckleGeo.rotateZ(Math.PI * 0.5);
  for (const [hIdx, hx] of [-L.baseW * 0.28, L.baseW * 0.28].entries()) {
    const leaf = makeMesh(`crate_rear_hinge_leaf_${hIdx + 1}`, rearLeafGeo, matIron);
    leaf.position.set(hx, L.lidHingeY - 0.068 * S, L.lidHingeZ - 0.016 * S);
    animGroup.add(leaf);

    const knuckle = makeMesh(`crate_rear_hinge_pin_${hIdx + 1}`, hingeKnuckleGeo, matBrass);
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.014 * S);
    animGroup.add(knuckle);
  }
  rearLeafGeo.dispose();
  hingeKnuckleGeo.dispose();

  // 6. Interior Arena Supplies (Structure Knob: hasArenaSupplies)
  if (hasArenaSupplies) {
    const linerGeo = makeRoundedBox(L.innerW - 0.024 * S, 0.026 * S, L.innerD - 0.024 * S, 0.008 * S, 1, 2.2);
    const liner = markNamedPart(makeMesh('crate_cloth_liner', linerGeo, matCloth));
    liner.position.set(0, L.cavityFloorY + 0.013 * S, 0);
    animGroup.add(liner);
    linerGeo.dispose();

    // Analytical pyramid of 3 forged arena ingots on the -X side of the cavity
    const ingotW = Math.min(0.26 * S, L.innerW * 0.36);
    const ingotH = 0.072 * S;
    const ingotD = Math.min(0.11 * S, L.innerD * 0.20);
    const ingotGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(ingotW, ingotH, ingotD, 0.010 * S, 1, 2.6, 0.84)
    );
    const ingotBaseY = L.cavityFloorY + 0.026 * S + ingotH * 0.5;
    const ingotX = -L.innerW * 0.22;
    for (const [iIdx, iz, iy] of [
      [1, -ingotD * 0.62, ingotBaseY],
      [2, ingotD * 0.62, ingotBaseY],
      [3, 0, ingotBaseY + ingotH * 0.96]
    ]) {
      const ing = makeMesh(`supply_ingot_${iIdx}`, ingotGeo, matIron);
      ing.position.set(ingotX, iy, iz);
      ing.rotation.y = (iIdx === 3 ? 0.06 : -0.04) * iIdx;
      animGroup.add(ing);
    }
    ingotGeo.dispose();

    // Coiled rope bundle in rear-right quadrant
    const rCoil = Math.min(0.115 * S, L.innerW * 0.18);
    const ropeCoilGeo = new THREE.TorusGeometry(rCoil, 0.024 * S, 8, 16);
    ropeCoilGeo.rotateX(Math.PI * 0.5);
    for (const [cIdx, cy] of [0, 1].entries()) {
      const coil = makeMesh(`supply_rope_coil_${cIdx + 1}`, ropeCoilGeo, matCloth);
      coil.position.set(L.innerW * 0.20, L.cavityFloorY + 0.048 * S + cy * 0.042 * S, -L.innerD * 0.16);
      animGroup.add(coil);
    }
    ropeCoilGeo.dispose();

    // Arena elixir flask (watertight lathe glass + glowing inner elixir core + cork)
    const flaskX = L.innerW * 0.20;
    const flaskZ = L.innerD * 0.18;
    const flaskBaseY = L.cavityFloorY + 0.026 * S;
    const flaskGeo = makeLatheProfile([
      [0, 0],
      [0.062 * S, 0],
      [0.088 * S, 0.055 * S],
      [0.082 * S, 0.125 * S],
      [0.032 * S, 0.175 * S],
      [0.036 * S, 0.225 * S],
      [0.044 * S, 0.238 * S],
      [0, 0.238 * S]
    ], 14);
    const flask = markNamedPart(makeMesh('supply_elixir_flask', flaskGeo, matGlass));
    flask.position.set(flaskX, flaskBaseY, flaskZ);
    animGroup.add(flask);
    flaskGeo.dispose();

    const liquidGeo = makeLatheProfile([
      [0, 0.012 * S],
      [0.054 * S, 0.012 * S],
      [0.074 * S, 0.058 * S],
      [0.068 * S, 0.112 * S],
      [0, 0.112 * S]
    ], 12);
    const liquid = makeMesh('supply_elixir_core', liquidGeo, matRune, false);
    liquid.position.set(flaskX, flaskBaseY, flaskZ);
    animGroup.add(liquid);
    liquidGeo.dispose();

    const corkGeo = makeLatheProfile([
      [0, 0],
      [0.026 * S, 0],
      [0.032 * S, 0.042 * S],
      [0, 0.042 * S]
    ], 10);
    const cork = makeMesh('supply_elixir_cork', corkGeo, matPlank);
    cork.position.set(flaskX, flaskBaseY + 0.228 * S, flaskZ);
    animGroup.add(cork);
    corkGeo.dispose();
  }

  // 7. Hinged Crate Lid (Zeroed Rest Pose on lid_pivot; preview openAmount sunk in lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidW = L.baseW + 0.036 * S;
  const lidD = L.baseD + 0.036 * S;
  const lidSlabGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(lidW, L.lidH * 0.72, lidD, 0.014 * S, 2, smoothVal)
  );
  const lidSlab = markNamedPart(makeMesh('crate_lid', lidSlabGeo, matWood));
  lidSlab.position.set(0, L.lidH * 0.36, L.baseD * 0.5);
  lidOffset.add(lidSlab);
  lidSlabGeo.dispose();

  // Raised perimeter lid rim rails (leaves unobstructed central panel for top stencil decal)
  const rimThick = 0.076 * S;
  const rimH = L.lidH * 0.36;
  const lidRimXGeo = bakeConvexEdgeHighlight(makeRoundedBox(lidW + 0.012 * S, rimH, rimThick, 0.008 * S, 1, smoothVal));
  const lidRimZGeo = bakeConvexEdgeHighlight(makeRoundedBox(rimThick, rimH, lidD - rimThick * 1.88, 0.008 * S, 1, smoothVal));
  for (const sz of [-1, 1]) {
    const rx = makeMesh(`crate_lid_rim_z_${sz > 0 ? 'f' : 'b'}`, lidRimXGeo, matPlank);
    rx.position.set(0, L.lidH * 0.82, L.baseD * 0.5 + sz * (lidD * 0.5 - rimThick * 0.5));
    lidOffset.add(rx);
  }
  for (const sx of [-1, 1]) {
    const rz = makeMesh(`crate_lid_rim_x_${sx > 0 ? 'l' : 'r'}`, lidRimZGeo, matPlank);
    rz.position.set(sx * (lidW * 0.5 - rimThick * 0.5), L.lidH * 0.82, L.baseD * 0.5);
    lidOffset.add(rz);
  }
  lidRimXGeo.dispose();
  lidRimZGeo.dispose();

  // Twin forged iron lid straps + corner rivets
  const lidStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.020 * S, lidD + 0.014 * S, 0.005 * S, 1, 2.5));
  for (const [sIdx, sx] of [-L.baseW * 0.28, L.baseW * 0.28].entries()) {
    const strap = makeMesh(`crate_lid_strap_${sIdx + 1}`, lidStrapGeo, matIron);
    strap.position.set(sx, L.lidH + 0.004 * S, L.baseD * 0.5);
    lidOffset.add(strap);

    for (const sz of [-1, 1]) {
      const lr = makeMesh(`crate_lid_rivet_${sIdx + 1}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      lr.position.set(sx, L.lidH + 0.016 * S, L.baseD * 0.5 + sz * (lidD * 0.38));
      lidOffset.add(lr);
    }
  }
  lidStrapGeo.dispose();
  rivetGeo.dispose();

  // Front iron hasp connected cleanly to lid front edge
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.11 * S, 0.022 * S, 0.007 * S, 1, 2.6));
  const hasp = markNamedPart(makeMesh('crate_lid_hasp', haspGeo, matBrass));
  hasp.position.set(0, -0.008 * S, L.baseD + 0.024 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // Bridge strut connecting lid rear rim to rear hinge line cleanly
  makeStrutBetween(
    'crate_lid_hinge_bar',
    [-L.baseW * 0.30, 0.012 * S, 0.012 * S],
    [L.baseW * 0.30, 0.012 * S, 0.012 * S],
    0.012 * S,
    matIron,
    { embed: 0.015 * S, radialSeg: 8, parent: lidOffset }
  );

  // 8. Top-Down Arena Stencil Emblem (unobstructed central lid panel)
  const matStencilDecal = makeCanvasDecal('mat_arena_stencil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stencil;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 42);
    ctx2d.lineTo(w - 58, h * 0.44);
    ctx2d.lineTo(w * 0.5, h * 0.72);
    ctx2d.lineTo(58, h * 0.44);
    ctx2d.closePath();
    ctx2d.stroke();

    ctx2d.fillStyle = pal.stencil;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARENA', w * 0.5, h * 0.44, w - 110);

    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('SUPPLY 01', w * 0.5, h * 0.83, w - 80);
  }, { width: 256, height: 256, roughness: 0.78, metalness: 0.04 });

  const decalSize = Math.min(L.baseW * 0.44, L.baseD * 0.44);
  mountSurfaceDecal('crate_top_stencil', lidSlab, matStencilDecal, [decalSize, decalSize], {
    face: '+y',
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: lidOffset
  });

  // 9. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.014 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_crate_body',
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