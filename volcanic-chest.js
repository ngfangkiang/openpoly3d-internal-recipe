// Asset: volcanic_chest | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'volcanic_chest',
  name: 'Volcanic Magma Chest',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'volcanic', 'lava', 'obsidian', 'magma', 'chest', 'treasure', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow volcanic chest cavity for magma relics or loot pickups',
    top_stack: 'Top center of vaulted lid for stacking lanterns, runestones, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_magma',
      options: ['obsidian_magma', 'basalt_ember', 'forged_brimstone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chestWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.74,
      max: 1.20,
      step: 0.02
    },
    hasMagmaHoard: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHornedSpikes: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Obsidian Magma Chest',
      values: {
        colorway: 'obsidian_magma',
        accentColor: '',
        chestWidth: 0.94,
        hasMagmaHoard: true,
        hasHornedSpikes: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Basalt Strongbox',
      values: {
        colorway: 'basalt_ember',
        accentColor: '',
        chestWidth: 0.74,
        hasMagmaHoard: false,
        hasHornedSpikes: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Brimstone Vault',
      values: {
        colorway: 'forged_brimstone',
        accentColor: '',
        chestWidth: 1.20,
        hasMagmaHoard: true,
        hasHornedSpikes: true,
        openAmount: 0.6,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Molten Night Reliquary',
      values: {
        colorway: 'obsidian_magma',
        accentColor: '#FF4500',
        chestWidth: 0.98,
        hasMagmaHoard: true,
        hasHornedSpikes: true,
        openAmount: 0.5,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Wide Horned Ember Coffer',
      values: {
        colorway: 'basalt_ember',
        accentColor: '#00E5FF',
        chestWidth: 1.08,
        hasMagmaHoard: false,
        hasHornedSpikes: true,
        openAmount: 0.3,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'obsidian_forge_key',
    'magma_crystal_cluster',
    'volcanic_brazier_stand',
    'basalt_rune_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_magma', 'basalt_ember', 'forged_brimstone'], 'obsidian_magma');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chestWidth = clamp(options.chestWidth, 0.74, 1.20, 0.94);
  const hasMagmaHoard = options.hasMagmaHoard !== undefined ? Boolean(options.hasMagmaHoard) : true;
  const hasHornedSpikes = options.hasHornedSpikes !== undefined ? Boolean(options.hasHornedSpikes) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, chestWidth, hasMagmaHoard, hasHornedSpikes, openAmount, nightMode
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
    obsidian_magma: {
      basalt: '#3A3D45',
      obsidian: '#1D1F26',
      iron: '#2E333C',
      brass: '#C98F3E',
      lining: '#5E1B24',
      magma: '#FF5A1F'
    },
    basalt_ember: {
      basalt: '#4E4A47',
      obsidian: '#2B2726',
      iron: '#3E434D',
      brass: '#B8844A',
      lining: '#4A201A',
      magma: '#FF8C24'
    },
    forged_brimstone: {
      basalt: '#36343A',
      obsidian: '#221E26',
      iron: '#453B34',
      brass: '#E2AC44',
      lining: '#6B2218',
      magma: '#FFB020'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_magma;
  const magmaHex = resolveHex(accentColor, pal.magma);

  const baseW = chestWidth;
  const baseH = 0.40;
  const baseD = 0.58;
  const wallThick = 0.058;
  const recessDepth = baseH * 0.74;
  const footH = 0.048;
  const plinthH = 0.036;
  const lidH = 0.145;
  const archH = 0.13;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const cavityFloorY = footH + baseH - recessDepth;
  const innerW = baseW - wallThick * 2;
  const innerD = baseD - wallThick * 2;
  const L = strictLayout({
    baseW, baseH, baseD, wallThick, recessDepth, footH, plinthH,
    lidH, archH, lidHingeY, lidHingeZ, cavityFloorY, innerW, innerD,
    hasMagmaHoard, hasHornedSpikes
  });

  const matBasalt = makeMat('mat_volcanic_basalt', 'stone_mineral', {
    color: pal.basalt,
    roughness: 0.88,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matObsidian = makeMat('mat_volcanic_obsidian', 'secondary_trim', {
    color: pal.obsidian,
    roughness: 0.22,
    metalness: 0.20,
    hdrMetalness: 0.40,
    clearcoat: 0.35,
    clearcoatRoughness: 0.18
  });
  const matIron = makeMat('mat_volcanic_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_volcanic_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matLining = makeMat('mat_volcanic_lining', 'cloth_accent', {
    color: pal.lining,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matMagma = makeMat('mat_volcanic_magma', 'emissive_core', {
    color: magmaHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: magmaHex,
    emissiveIntensity: nightMode ? 1.55 : 0.42,
    dayEmissive: magmaHex,
    dayEmissiveIntensity: 0.42,
    nightEmissive: magmaHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_magma;
    const mHex = rHex(applied.accentColor, p.magma);
    if (matByName.mat_volcanic_basalt) matByName.mat_volcanic_basalt.color.set(p.basalt);
    if (matByName.mat_volcanic_obsidian) matByName.mat_volcanic_obsidian.color.set(p.obsidian);
    if (matByName.mat_volcanic_iron) matByName.mat_volcanic_iron.color.set(p.iron);
    if (matByName.mat_volcanic_brass) matByName.mat_volcanic_brass.color.set(p.brass);
    if (matByName.mat_volcanic_lining) matByName.mat_volcanic_lining.color.set(p.lining);
    if (matByName.mat_volcanic_magma) {
      matByName.mat_volcanic_magma.color.set(mHex);
      setDayEmissive(matByName.mat_volcanic_magma, mHex, 0.42);
      setNightEmissive(matByName.mat_volcanic_magma, mHex, 1.55);
    }
  });

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.recessDepth, 0.018, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('chest_basalt_base', baseGeo, matBasalt));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.036, L.plinthH, L.baseD + 0.036, 0.010, 2, 2.4));
  const plinthMesh = markNamedPart(makeMesh('chest_base_plinth', plinthGeo, matIron));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5 + 0.008, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const liningGeo = makeRoundedBox(L.innerW - 0.014, 0.018, L.innerD - 0.014, 0.006, 1, 2.6);
  const liningMesh = makeMesh('chest_interior_lining', liningGeo, matLining);
  liningMesh.position.set(0, L.cavityFloorY + 0.009, 0);
  animGroup.add(liningMesh);
  liningGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115, L.footH + 0.012, 0.115, 0.016, 2, 2.5, 0.86));
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, L.baseH + 0.016, 0.064, 0.012, 2, 2.6));
  const rRivet = 0.012;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`chest_claw_foot_${tag}`, footGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.052), L.footH * 0.5 + 0.004, sz * (L.baseD * 0.5 - 0.052));
      animGroup.add(foot);

      const post = makeMesh(`chest_obsidian_post_${tag}`, cornerPostGeo, matObsidian);
      post.position.set(sx * (L.baseW * 0.5 - 0.012), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.012));
      animGroup.add(post);

      for (const ry of [0.26, 0.78]) {
        const rivet = makeMesh(`chest_corner_rivet_${tag}_${ry > 0.5 ? 'top' : 'bot'}`, rivetGeo, matBrass);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.010), L.footH + L.baseH * ry, sz * (L.baseD * 0.5 + 0.020));
        animGroup.add(rivet);
      }
    }

    const mountPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.095, 0.13, 0.008, 1, 2.6));
    const mountPlate = makeMesh(`chest_handle_plate_${sx > 0 ? 'l' : 'r'}`, mountPlateGeo, matIron);
    mountPlate.position.set(sx * (L.baseW * 0.5 + 0.004), L.footH + L.baseH * 0.56, 0);
    animGroup.add(mountPlate);
    mountPlateGeo.dispose();

    const rHandle = 0.056;
    const handleRing = makeMesh(`chest_side_handle_${sx > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(rHandle, 0.013, 8, 16), matBrass);
    handleRing.rotation.y = Math.PI / 2;
    handleRing.position.set(sx * (L.baseW * 0.5 + 0.020), L.footH + L.baseH * 0.50, 0);
    animGroup.add(handleRing);

    const sideMagmaGeo = makeRoundedBox(0.014, 0.024, L.baseD * 0.58, 0.005, 1, 2.4);
    const sideMagma = makeMesh(`chest_side_magma_seam_${sx > 0 ? 'l' : 'r'}`, sideMagmaGeo, matMagma, false);
    sideMagma.position.set(sx * (L.baseW * 0.5 + 0.003), L.footH + L.baseH * 0.24, 0);
    animGroup.add(sideMagma);
    sideMagmaGeo.dispose();
  }
  footGeo.dispose();
  cornerPostGeo.dispose();

  const frontMagmaGeo = makeRoundedBox(L.baseW * 0.66, 0.022, 0.014, 0.005, 1, 2.4);
  for (const sz of [-1, 1]) {
    const seam = makeMesh(`chest_magma_seam_${sz > 0 ? 'front' : 'back'}`, frontMagmaGeo, matMagma, false);
    seam.position.set(0, L.footH + L.baseH * 0.24, sz * (L.baseD * 0.5 + 0.003));
    animGroup.add(seam);
  }
  frontMagmaGeo.dispose();

  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.078, 0.062], [0.078, 0.062], [0.062, -0.058], [0, -0.105], [-0.062, -0.058]],
    0.026, 0.007, { axis: 'z', cornerRadius: 0.008, bevelSegments: 2 }
  ));
  const lockPlate = markNamedPart(makeMesh('chest_volcanic_lock_plate', lockPlateGeo, matBrass));
  lockPlate.position.set(0, L.lidHingeY - 0.052, L.baseD * 0.5 + 0.010);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const lockCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030, 0)));
  const lockCore = markNamedPart(makeMesh('chest_magma_lock_core', lockCoreGeo, matMagma, false));
  lockCore.position.set(0, L.lidHingeY - 0.048, L.baseD * 0.5 + 0.028);
  animGroup.add(lockCore);
  lockCoreGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.44, 0.12, 0.022, 0.008, 1, 2.6));
  const rearPlate = makeMesh('chest_rear_forge_plate', rearPlateGeo, matIron);
  rearPlate.position.set(0, L.footH + L.baseH * 0.56, -L.baseD * 0.5 - 0.004);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const matRuneDecal = makeCanvasDecal('mat_volcanic_rune_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E1B1F';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C98F3E';
    ctx2d.lineWidth = 7;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#FF5A1F';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 22);
    ctx2d.lineTo(w * 0.64, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 22);
    ctx2d.lineTo(w * 0.36, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFB020';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 11, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.25 });

  mountSurfaceDecal('chest_front_rune_crest', baseMesh, matRuneDecal, [0.22, 0.095], {
    face: '+z',
    offsetUV: [0, -0.095],
    surfaceOffset: 0.005,
    parent: animGroup
  });

  if (L.hasMagmaHoard) {
    const moundGeo = makeSmoothBlob(L.innerW * 0.32, {
      wSeg: 12, hSeg: 8, amp: 0.08, freq: 3.2, scaleX: 1.32, scaleY: 0.38, scaleZ: 0.72, seed: 19
    });
    const mound = markNamedPart(makeMesh('chest_ember_hoard_mound', moundGeo, matBrass));
    mound.position.set(0, L.cavityFloorY + 0.068, 0);
    animGroup.add(mound);
    moundGeo.dispose();

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044, 0)));
    const crystalSpecs = [
      [1, -0.15, 0.055, 0.05, 1.0],
      [2, 0.14, 0.062, -0.04, 1.15],
      [3, 0.01, 0.085, 0.01, 1.32],
      [4, -0.07, 0.048, -0.07, 0.85],
      [5, 0.08, 0.052, 0.07, 0.90]
    ];
    for (const [ci, cx, cy, cz, cs] of crystalSpecs) {
      const crystal = makeMesh(`chest_magma_crystal_${ci}`, crystalGeo, matMagma, false);
      crystal.position.set(cx * (L.baseW / 0.94), L.cavityFloorY + 0.085 + cy, cz);
      crystal.scale.set(cs * 0.82, cs * 1.35, cs * 0.82);
      crystal.rotation.set(0.22 * ci, 0.65 * ci, (rand() - 0.5) * 0.35);
      animGroup.add(crystal);
    }
    crystalGeo.dispose();

    const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.036, 0.056, 0.008, 1, 2.8, 0.82));
    const ingotSpecs = [
      [1, -0.22, 0.045, 0.04, 0.25],
      [2, 0.21, 0.042, 0.05, -0.32],
      [3, -0.17, 0.046, -0.06, 0.42],
      [4, 0.18, 0.044, -0.07, -0.18]
    ];
    for (const [ii, ix, iy, iz, iry] of ingotSpecs) {
      const ingot = makeMesh(`chest_molten_ingot_${ii}`, ingotGeo, matBrass);
      ingot.position.set(ix * (L.baseW / 0.94), L.cavityFloorY + iy, iz);
      ingot.rotation.set((rand() - 0.5) * 0.08, iry, (rand() - 0.5) * 0.08);
      animGroup.add(ingot);
    }
    ingotGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 1.03, L.lidH, L.baseD, L.baseD * 1.03, L.archH, {
    hollow: true,
    wallThickness: 0.038
  });
  const lidMesh = markNamedPart(makeMesh('chest_volcanic_lid', lidGeo, matBasalt));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.074, 0.078, L.lidH + 0.018, L.baseD + 0.028, L.baseD + 0.032, L.archH + 0.016,
    { hollow: true, wallThickness: 0.026 }
  ));
  const rHinge = 0.020;
  const hingeBarrelGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.095, 10);
  hingeBarrelGeo.rotateZ(Math.PI / 2);

  for (const [bIdx, bx] of [[1, -L.baseW * 0.30], [2, L.baseW * 0.30]]) {
    const band = makeMesh(`chest_lid_iron_band_${bIdx}`, bandGeo, matIron);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);

    const hingeBarrel = makeMesh(`chest_rear_hinge_${bIdx}`, hingeBarrelGeo, matBrass);
    hingeBarrel.position.set(bx, L.lidHingeY, L.lidHingeZ - 0.010);
    animGroup.add(hingeBarrel);

    for (const [rIdx, rzFrac, ryOff] of [[1, 0.22, 0.088], [2, 0.50, 0.132], [3, 0.78, 0.088]]) {
      const lidRivet = makeMesh(`chest_lid_rivet_${bIdx}_${rIdx}`, rivetGeo, matBrass);
      lidRivet.position.set(bx, L.lidH + ryOff, L.baseD * rzFrac);
      lidOffset.add(lidRivet);
    }
  }
  bandGeo.dispose();
  hingeBarrelGeo.dispose();
  rivetGeo.dispose();

  const lidCenterTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.54, 0.022, 0.028, 0.006, 1, 2.6));
  const lidCenterTrim = makeMesh('chest_lid_crown_magma', lidCenterTrimGeo, matMagma, false);
  lidCenterTrim.position.set(0, L.lidH + L.archH - 0.004, L.baseD * 0.5);
  lidOffset.add(lidCenterTrim);
  lidCenterTrimGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062, 0.105, 0.028, 0.009, 2, 2.8));
  const hasp = markNamedPart(makeMesh('chest_lid_hasp', haspGeo, matBrass));
  hasp.position.set(0, -0.014, L.baseD + 0.018);
  lidOffset.add(hasp);
  haspGeo.dispose();

  if (L.hasHornedSpikes) {
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const hornPts = [
          [0, -0.015, 0],
          [sx * 0.036, 0.048, sz * 0.022],
          [sx * 0.068, 0.118, sz * 0.036],
          [sx * 0.058, 0.172, sz * 0.020]
        ];
        const hornGeo = bakeConvexEdgeHighlight(makeFaceted(makeTaperedTube(hornPts, [0.032, 0.024, 0.014, 0.004], 10, 6)));
        const horn = makeMesh(`chest_obsidian_horn_${tag}`, hornGeo, matObsidian);
        horn.position.set(
          sx * (L.baseW * 0.5 - 0.030),
          L.lidH + 0.020,
          L.baseD * 0.5 + sz * (L.baseD * 0.5 - 0.055)
        );
        lidOffset.add(horn);
        hornGeo.dispose();
      }
    }

    const finGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
      [[-0.045, 0], [0.045, 0], [0.016, 0.062], [-0.016, 0.062]],
      0.030, 0.005, { axis: 'z', bevelSegments: 1 }
    )));
    for (const [fi, fx] of [[1, -L.baseW * 0.15], [2, 0], [3, L.baseW * 0.15]]) {
      const fin = makeMesh(`chest_crown_fin_${fi}`, finGeo, matObsidian);
      fin.position.set(fx, L.lidH + L.archH - 0.006, L.baseD * 0.5);
      lidOffset.add(fin);
    }
    finGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.09, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + (L.hasHornedSpikes ? 0.058 : 0.010), L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_volcanic_chest_body',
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