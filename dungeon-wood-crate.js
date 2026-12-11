// Asset: dungeon_wood_crate | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'dungeon_wood_crate',
  name: 'Dungeon Wood Crate',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'destructible_prop', 'customizable_colorway'],
  sceneTags: ['dungeon', 'crate', 'wood', 'container', 'prop', 'fantasy', 'loot', 'storage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of hollow crate cavity for dungeon loot or supply pickups',
    slot_1: 'Front-left interior supply slot for potion flasks or small props',
    slot_2: 'Front-right interior supply slot for pouches or scrolls',
    top_stack: 'Top center of crate lid for stacking candles, lanterns, or smaller crates'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'dungeon_oak',
      options: ['dungeon_oak', 'crypt_pine', 'ironwood_vault']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crateWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.76,
      max: 1.24,
      step: 0.04
    },
    braceStyle: {
      type: 'select',
      group: 'structure',
      default: 'ironbound',
      options: ['timber', 'ironbound', 'arcane_sealed']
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
      min: 0.7,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ironbound Dungeon Crate',
      values: { colorway: 'dungeon_oak', accentColor: '', crateWidth: 0.96, braceStyle: 'ironbound', openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Timber Supply Box',
      values: { colorway: 'crypt_pine', accentColor: '', crateWidth: 0.76, braceStyle: 'timber', openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Arcane Vault Crate',
      values: { colorway: 'ironwood_vault', accentColor: '', crateWidth: 1.24, braceStyle: 'arcane_sealed', openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Glowing Rune Supply Crate',
      values: { colorway: 'ironwood_vault', accentColor: '#00E5FF', crateWidth: 1.00, braceStyle: 'arcane_sealed', openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Timber Crate',
      values: { colorway: 'crypt_pine', accentColor: '#FF9E2C', crateWidth: 1.12, braceStyle: 'timber', openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_dungeon_barrel',
    'stylized_treasure_chest',
    'wall_mounted_torch',
    'dungeon_stone_urn'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['dungeon_oak', 'crypt_pine', 'ironwood_vault'], 'dungeon_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.76, 1.24, 0.96);
  const braceStyle = pick(options.braceStyle, ['timber', 'ironbound', 'arcane_sealed'], 'ironbound');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, crateWidth, braceStyle, openAmount, nightMode, scale: scaleVal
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
    dungeon_oak:    { plank: '#9C6B3F', frame: '#6E4726', iron: '#3A414A', brass: '#D4A24C', cloth: '#B89B6A', leather: '#5A3A22', rune: '#FF9E2C', elixir: '#C93B4B' },
    crypt_pine:     { plank: '#7C644B', frame: '#52402F', iron: '#434C57', brass: '#C49A52', cloth: '#9E8C6E', leather: '#4D3422', rune: '#3FB950', elixir: '#2F6FD6' },
    ironwood_vault: { plank: '#5C4332', frame: '#3E2C20', iron: '#2F3540', brass: '#E2B44C', cloth: '#8B7963', leather: '#42291A', rune: '#00E5FF', elixir: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.dungeon_oak;
  const runeHex = resolveHex(accentColor, pal.rune);
  const isIronbound = braceStyle !== 'timber';
  const isArcane = braceStyle === 'arcane_sealed';
  const smoothVal = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);
  const weatherMode = roleProfile.weatheringPreset === 'none' ? 'none' : 'subtle';

  const S = scaleVal;
  const baseW = crateWidth * S;
  const baseH = 0.74 * S;
  const baseD = 0.84 * S;
  const skidH = 0.058 * S;
  const wallT = 0.068 * S;
  const cavityDepth = baseH * 0.76;
  const cavityFloorY = skidH + baseH - cavityDepth;
  const innerW = baseW - wallT * 2.2;
  const innerD = baseD - wallT * 2.2;
  const lidH = 0.082 * S;
  const lidW = baseW + 0.032 * S;
  const lidD = baseD + 0.032 * S;
  const lidHingeY = skidH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const rRivet = 0.014 * S;
  const rRing = 0.056 * S;
  const rPin = 0.015 * S;
  const rBottle = 0.062 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, skidH, wallT, cavityDepth, cavityFloorY,
    innerW, innerD, lidH, lidW, lidD, lidHingeY, lidHingeZ,
    rRivet, rRing, rPin, rBottle
  });

  const matPlank = makeMat('mat_crate_plank', 'wood_natural', {
    color: pal.plank, roughness: 0.74, metalness: 0.03, weathering: weatherMode
  });
  const matFrame = makeMat('mat_crate_frame', 'wood_natural', {
    color: pal.frame, roughness: 0.78, metalness: 0.03, weathering: weatherMode
  });
  const matIron = makeMat('mat_crate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: weatherMode
  });
  const matBrass = makeMat('mat_crate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matStraw = makeMat('mat_crate_straw', 'cloth_accent', {
    color: pal.cloth, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'woven_basket'
  });
  const matLeather = makeMat('mat_crate_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.68, metalness: 0.04, microTexture: true, microKind: 'leather'
  });
  const matCork = makeMat('mat_crate_cork', 'wood_natural', {
    color: '#A9825A', roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'cork'
  });
  const matRune = makeMat('mat_crate_rune', 'emissive_core', {
    color: runeHex, roughness: 0.12, metalness: 0.16,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.20,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matElixir = makeMat('mat_crate_elixir', 'emissive_core', {
    color: pal.elixir, roughness: 0.10, metalness: 0.14,
    emissive: pal.elixir, emissiveIntensity: nightMode ? 0.95 : 0.14,
    dayEmissive: pal.elixir, dayEmissiveIntensity: 0.14,
    nightEmissive: pal.elixir, nightEmissiveIntensity: 0.95
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.dungeon_oak;
    const rColor = rHex(applied.accentColor, p.rune);
    if (matByName.mat_crate_plank) matByName.mat_crate_plank.color.set(p.plank);
    if (matByName.mat_crate_frame) matByName.mat_crate_frame.color.set(p.frame);
    if (matByName.mat_crate_iron) matByName.mat_crate_iron.color.set(p.iron);
    if (matByName.mat_crate_brass) matByName.mat_crate_brass.color.set(p.brass);
    if (matByName.mat_crate_straw) matByName.mat_crate_straw.color.set(p.cloth);
    if (matByName.mat_crate_leather) matByName.mat_crate_leather.color.set(p.leather);
    if (matByName.mat_crate_rune) {
      matByName.mat_crate_rune.color.set(rColor);
      setDayEmissive(matByName.mat_crate_rune, rColor, 0.20);
      setNightEmissive(matByName.mat_crate_rune, rColor, 1.45);
    }
    if (matByName.mat_crate_elixir) {
      matByName.mat_crate_elixir.color.set(p.elixir);
      setDayEmissive(matByName.mat_crate_elixir, p.elixir, 0.14);
      setNightEmissive(matByName.mat_crate_elixir, p.elixir, 0.95);
    }
  });

  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.skidH, L.baseD - 0.04 * S, 0.012 * S, 2, smoothVal));
  for (const [sIdx, sx] of [-1, 1].entries()) {
    const skid = markNamedPart(makeMesh(`crate_skid_${sIdx + 1}`, skidGeo, matFrame));
    skid.position.set(sx * (L.baseW * 0.5 - 0.11 * S), L.skidH * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  const crossSkidGeo = makeRoundedBox(L.baseW - 0.30 * S, L.skidH * 0.72, 0.08 * S, 0.010 * S, 2, smoothVal);
  for (const [cIdx, sz] of [-1, 1].entries()) {
    const cSkid = makeMesh(`crate_cross_skid_${cIdx + 1}`, crossSkidGeo, matFrame);
    cSkid.position.set(0, L.skidH * 0.58, sz * (L.baseD * 0.5 - 0.15 * S));
    animGroup.add(cSkid);
  }
  crossSkidGeo.dispose();

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('crate_body', baseGeo, matPlank));
  baseMesh.position.set(0, L.skidH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const railHorizFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.024 * S, 0.072 * S, 0.036 * S, 0.010 * S, 2, smoothVal));
  const railHorizLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.072 * S, L.baseD + 0.024 * S, 0.010 * S, 2, smoothVal));
  const railYs = [L.skidH + 0.046 * S, L.skidH + L.baseH - 0.046 * S];

  for (const [ryIdx, ry] of railYs.entries()) {
    for (const [szIdx, sz] of [-1, 1].entries()) {
      const fbRail = makeMesh(`crate_rail_fb_${ryIdx + 1}_${szIdx + 1}`, railHorizFBGeo, matFrame);
      fbRail.position.set(0, ry, sz * (L.baseD * 0.5 + 0.008 * S));
      animGroup.add(fbRail);
    }
    for (const [sxIdx, sx] of [-1, 1].entries()) {
      const lrRail = makeMesh(`crate_rail_lr_${ryIdx + 1}_${sxIdx + 1}`, railHorizLRGeo, matFrame);
      lrRail.position.set(sx * (L.baseW * 0.5 + 0.008 * S), ry, 0);
      animGroup.add(lrRail);
    }
  }
  railHorizFBGeo.dispose();
  railHorizLRGeo.dispose();

  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.076 * S, L.baseH + 0.012 * S, 0.076 * S, 0.012 * S, 2, smoothVal));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const post = makeMesh(`crate_corner_post_${tag}`, cornerPostGeo, matFrame);
      post.position.set(sx * (L.baseW * 0.5 - 0.020 * S), L.skidH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.020 * S));
      animGroup.add(post);
    }
  }
  cornerPostGeo.dispose();

  const sideDiagLen = Math.hypot(L.baseD - 0.22 * S, L.baseH - 0.22 * S);
  const sideDiagAng = Math.atan2(L.baseH - 0.22 * S, L.baseD - 0.22 * S);
  const sideBraceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.068 * S, sideDiagLen, 0.008 * S, 2, smoothVal));
  for (const [sxIdx, sx] of [-1, 1].entries()) {
    const sBrace = makeMesh(`crate_side_brace_${sxIdx + 1}`, sideBraceGeo, matFrame);
    sBrace.position.set(sx * (L.baseW * 0.5 + 0.009 * S), L.skidH + L.baseH * 0.5, 0);
    sBrace.rotation.x = sx * sideDiagAng;
    animGroup.add(sBrace);
  }
  sideBraceGeo.dispose();

  const backDiagLen = Math.hypot(L.baseW - 0.22 * S, L.baseH - 0.22 * S);
  const backDiagAng = Math.atan2(L.baseH - 0.22 * S, L.baseW - 0.22 * S);
  const backBraceGeo = bakeConvexEdgeHighlight(makeRoundedBox(backDiagLen, 0.068 * S, 0.026 * S, 0.008 * S, 2, smoothVal));
  const backBrace = markNamedPart(makeMesh('crate_back_brace', backBraceGeo, matFrame));
  backBrace.position.set(0, L.skidH + L.baseH * 0.5, -(L.baseD * 0.5 + 0.009 * S));
  backBrace.rotation.z = backDiagAng;
  animGroup.add(backBrace);
  backBraceGeo.dispose();

  const slatFBGeo = makeRoundedBox(L.baseW - 0.19 * S, 0.018 * S, 0.016 * S, 0.005 * S, 1, 2.6);
  const slatLRGeo = makeRoundedBox(0.016 * S, 0.018 * S, L.baseD - 0.19 * S, 0.005 * S, 1, 2.6);
  for (const [gIdx, gyFrac] of [0.34, 0.66].entries()) {
    const gy = L.skidH + L.baseH * gyFrac;
    const tilt = (rand() - 0.5) * 0.025;
    const backSeam = makeMesh(`crate_back_slat_seam_${gIdx + 1}`, slatFBGeo, matFrame);
    backSeam.position.set(0, gy, -(L.baseD * 0.5 + 0.003 * S));
    backSeam.rotation.z = tilt;
    animGroup.add(backSeam);

    for (const sx of [-1, 1]) {
      const sideSeam = makeMesh(`crate_side_slat_seam_${sx > 0 ? 'l' : 'r'}_${gIdx + 1}`, slatLRGeo, matFrame);
      sideSeam.position.set(sx * (L.baseW * 0.5 + 0.003 * S), gy, 0);
      sideSeam.rotation.x = -tilt;
      animGroup.add(sideSeam);
    }
  }
  slatFBGeo.dispose();
  slatLRGeo.dispose();

  const matStencilDecal = makeCanvasDecal('mat_crate_stencil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B2414';
    ctx2d.lineWidth = 7;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#3B2414';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 28);
    ctx2d.lineTo(w * 0.5 + 24, 54);
    ctx2d.lineTo(w * 0.5, 76);
    ctx2d.lineTo(w * 0.5 - 24, 54);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#E8C47C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, 52, 8, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#2B1A0E';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DUNGEON SUPPLY', w * 0.5, h * 0.78, w - 56);
  }, { width: 256, height: 128, roughness: 0.72, metalness: 0.05 });

  mountSurfaceDecal('crate_front_stencil', baseMesh, matStencilDecal, [L.baseW * 0.48, 0.21 * S], {
    face: '+z',
    offsetUV: [0, -0.055 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  if (isIronbound) {
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.098 * S, 0.092 * S, 0.098 * S, 0.012 * S, 2, 2.8));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const cornerTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        for (const [bIdx, by] of [L.skidH + 0.048 * S, L.skidH + L.baseH - 0.048 * S].entries()) {
          const bracket = makeMesh(`crate_iron_bracket_${cornerTag}_${bIdx + 1}`, bracketGeo, matIron);
          bracket.position.set(sx * (L.baseW * 0.5 - 0.020 * S), by, sz * (L.baseD * 0.5 - 0.020 * S));
          animGroup.add(bracket);

          const rivetFB = makeMesh(`crate_rivet_fb_${cornerTag}_${bIdx + 1}`, rivetGeo, matBrass);
          rivetFB.position.set(sx * (L.baseW * 0.5 - 0.036 * S), by, sz * (L.baseD * 0.5 + 0.028 * S));
          animGroup.add(rivetFB);

          const rivetLR = makeMesh(`crate_rivet_lr_${cornerTag}_${bIdx + 1}`, rivetGeo, matBrass);
          rivetLR.position.set(sx * (L.baseW * 0.5 + 0.028 * S), by, sz * (L.baseD * 0.5 - 0.036 * S));
          animGroup.add(rivetLR);
        }
      }
    }
    bracketGeo.dispose();
    rivetGeo.dispose();

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.11 * S, 0.13 * S, 0.008 * S, 2, 2.8));
    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.013 * S, 8, 16);
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const plate = makeMesh(`crate_handle_plate_${sideTag}`, plateGeo, matIron);
      plate.position.set(sx * (L.baseW * 0.5 + 0.016 * S), L.skidH + L.baseH * 0.54, 0);
      animGroup.add(plate);

      const ring = markNamedPart(makeMesh(`crate_handle_ring_${sideTag}`, ringGeo, matIron));
      ring.rotation.y = Math.PI * 0.5;
      ring.position.set(sx * (L.baseW * 0.5 + 0.032 * S), L.skidH + L.baseH * 0.50, 0);
      animGroup.add(ring);
    }
    plateGeo.dispose();
    ringGeo.dispose();
  }

  if (isArcane) {
    const bandFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.044 * S, 0.046 * S, 0.022 * S, 0.007 * S, 2, 2.8));
    const bandLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.046 * S, L.baseD + 0.044 * S, 0.007 * S, 2, 2.8));
    const midY = L.skidH + L.baseH * 0.5;
    const bandBack = makeMesh('crate_arcane_band_back', bandFBGeo, matIron);
    bandBack.position.set(0, midY, -(L.baseD * 0.5 + 0.018 * S));
    animGroup.add(bandBack);
    for (const sx of [-1, 1]) {
      const bandSide = makeMesh(`crate_arcane_band_${sx > 0 ? 'l' : 'r'}`, bandLRGeo, matIron);
      bandSide.position.set(sx * (L.baseW * 0.5 + 0.018 * S), midY, 0);
      animGroup.add(bandSide);
    }
    bandFBGeo.dispose();
    bandLRGeo.dispose();
  }

  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.072 * S, 0.056 * S], [0.072 * S, 0.056 * S], [0.058 * S, -0.062 * S], [0, -0.094 * S], [-0.058 * S, -0.062 * S]],
    0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }
  ));
  const lockPlate = markNamedPart(makeMesh('crate_lock_plate', lockPlateGeo, isIronbound ? matBrass : matFrame));
  lockPlate.position.set(0, L.lidHingeY - 0.062 * S, L.baseD * 0.5 + 0.018 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const lockRuneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const lockRune = markNamedPart(makeMesh('crate_lock_rune', lockRuneGeo, matRune, false));
  lockRune.position.set(0, L.lidHingeY - 0.058 * S, L.baseD * 0.5 + 0.036 * S);
  animGroup.add(lockRune);
  lockRuneGeo.dispose();

  const strawMatGeo = makeRoundedBox(L.innerW * 0.94, 0.044 * S, L.innerD * 0.94, 0.012 * S, 2, 2.4);
  const strawMat = makeMesh('crate_straw_bedding', strawMatGeo, matStraw);
  strawMat.position.set(0, L.cavityFloorY + 0.020 * S, 0);
  animGroup.add(strawMat);
  strawMatGeo.dispose();

  const bottleGeo = makeLatheProfile([
    [0, 0],
    [L.rBottle * 0.78, 0],
    [L.rBottle, 0.045 * S],
    [L.rBottle * 0.96, 0.125 * S],
    [L.rBottle * 0.42, 0.175 * S],
    [L.rBottle * 0.36, 0.215 * S],
    [L.rBottle * 0.46, 0.232 * S],
    [0, 0.232 * S]
  ], 14);
  const corkGeo = makeLatheProfile([
    [0, 0],
    [L.rBottle * 0.28, 0],
    [L.rBottle * 0.34, 0.042 * S],
    [0, 0.042 * S]
  ], 10);

  const bottlePositions = isArcane
    ? [[-L.innerW * 0.24, L.innerD * 0.16], [-L.innerW * 0.06, L.innerD * 0.22], [L.innerW * 0.22, -L.innerD * 0.18]]
    : [[-L.innerW * 0.24, L.innerD * 0.16], [L.innerW * 0.22, -L.innerD * 0.18]];

  for (const [bIdx, [bx, bz]] of bottlePositions.entries()) {
    const bottle = makeMesh(`crate_potion_bottle_${bIdx + 1}`, bottleGeo, bIdx === 1 && isArcane ? matRune : matElixir);
    bottle.position.set(bx, L.cavityFloorY + 0.036 * S, bz);
    bottle.rotation.z = (bIdx - 0.5) * 0.05;
    animGroup.add(bottle);

    const cork = makeMesh(`crate_potion_cork_${bIdx + 1}`, corkGeo, matCork);
    cork.position.set(bx, L.cavityFloorY + 0.258 * S, bz);
    animGroup.add(cork);
  }
  bottleGeo.dispose();
  corkGeo.dispose();

  const pouchGeo = makeSmoothBlob(0.095 * S, {
    wSeg: 12, hSeg: 8, amp: 0.09, freq: 3.2, scaleX: 1.05, scaleY: 0.85, scaleZ: 0.98, seed: 11
  });
  const pouch = markNamedPart(makeMesh('crate_supply_pouch', pouchGeo, matLeather));
  pouch.position.set(L.innerW * 0.20, L.cavityFloorY + 0.105 * S, L.innerD * 0.16);
  animGroup.add(pouch);
  pouchGeo.dispose();

  const scrollGeo = makeRoundedBox(L.innerW * 0.42, 0.085 * S, 0.092 * S, 0.034 * S, 2, 2.2);
  const scrollBundle = makeMesh('crate_supply_scroll', scrollGeo, matStraw);
  scrollBundle.position.set(-L.innerW * 0.12, L.cavityFloorY + 0.078 * S, -L.innerD * 0.18);
  scrollBundle.rotation.y = 0.22;
  animGroup.add(scrollBundle);
  scrollGeo.dispose();

  const scrollStrapGeo = makeRoundedBox(0.028 * S, 0.096 * S, 0.104 * S, 0.008 * S, 1, 2.6);
  const scrollStrap = makeMesh('crate_scroll_strap', scrollStrapGeo, matLeather);
  scrollStrap.position.set(-L.innerW * 0.12, L.cavityFloorY + 0.078 * S, -L.innerD * 0.18);
  scrollStrap.rotation.y = 0.22;
  animGroup.add(scrollStrap);
  scrollStrapGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  const lidCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidH, L.lidD, 0.015 * S, 2, smoothVal));
  const lidMesh = markNamedPart(makeMesh('crate_lid', lidCoreGeo, matPlank));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidCoreGeo.dispose();

  const topPlankW = (L.lidW - 0.12 * S) / 3;
  const topPlankGeo = bakeConvexEdgeHighlight(makeRoundedBox(topPlankW - 0.014 * S, 0.022 * S, L.lidD - 0.09 * S, 0.007 * S, 2, smoothVal));
  for (const [pIdx, px] of [-topPlankW, 0, topPlankW].entries()) {
    const plank = makeMesh(`crate_lid_plank_${pIdx + 1}`, topPlankGeo, matPlank);
    plank.position.set(px, L.lidH + 0.006 * S, L.baseD * 0.5);
    lidOffset.add(plank);
  }
  topPlankGeo.dispose();

  const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW + 0.014 * S, 0.032 * S, 0.078 * S, 0.009 * S, 2, smoothVal));
  for (const [bIdx, bz] of [L.baseD * 0.18, L.baseD * 0.82].entries()) {
    const batten = makeMesh(`crate_lid_batten_${bIdx + 1}`, battenGeo, matFrame);
    batten.position.set(0, L.lidH + 0.012 * S, bz);
    lidOffset.add(batten);
  }
  battenGeo.dispose();

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.048 * S, 0.056 * S, 0.008 * S, 2, 2.8));
  const hingePinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, 0.082 * S, 10);
  for (const [hIdx, hx] of [-L.baseW * 0.30, L.baseW * 0.30].entries()) {
    const knuckle = makeMesh(`crate_hinge_knuckle_${hIdx + 1}`, hingeKnuckleGeo, isIronbound ? matIron : matFrame);
    knuckle.position.set(hx, 0.012 * S, -0.012 * S);
    lidOffset.add(knuckle);

    const pin = makeMesh(`crate_hinge_pin_${hIdx + 1}`, hingePinGeo, isIronbound ? matBrass : matIron);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(hx, 0, -0.018 * S);
    animGroup.add(pin);
  }
  hingeKnuckleGeo.dispose();
  hingePinGeo.dispose();

  if (isIronbound) {
    const lidStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, L.lidD + 0.014 * S, 0.007 * S, 2, 2.8));
    for (const [lsIdx, lx] of [-L.baseW * 0.30, L.baseW * 0.30].entries()) {
      const strap = makeMesh(`crate_lid_strap_${lsIdx + 1}`, lidStrapGeo, matIron);
      strap.position.set(lx, L.lidH + 0.024 * S, L.baseD * 0.5);
      lidOffset.add(strap);
    }
    lidStrapGeo.dispose();
  }

  if (isArcane) {
    const lidRuneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
    for (const [rIdx, rx] of [-L.baseW * 0.30, L.baseW * 0.30].entries()) {
      const lidRune = makeMesh(`crate_lid_rune_${rIdx + 1}`, lidRuneGeo, matRune, false);
      lidRune.position.set(rx, L.lidH + 0.036 * S, L.baseD * 0.5);
      lidOffset.add(lidRune);
    }
    lidRuneGeo.dispose();
  }

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.098 * S, 0.026 * S, 0.008 * S, 2, 2.8));
  const hasp = markNamedPart(makeMesh('crate_lid_hasp', haspGeo, isIronbound ? matBrass : matFrame));
  hasp.position.set(0, -0.014 * S, L.baseD + 0.024 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.09 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.24, L.cavityFloorY + 0.06 * S, L.innerD * 0.16], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.innerW * 0.22, L.cavityFloorY + 0.06 * S, L.innerD * 0.16], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.028 * S, L.baseD * 0.5], [0, 0, 0], {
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