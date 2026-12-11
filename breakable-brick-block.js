// Asset: breakable_brick_block | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Sculpted 3-course running-bond breakable brick block with recessed mortar, optional iron braces, and fracture states.
export const meta = {
  id: 'breakable_brick_block',
  name: 'Breakable Brick Block',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'destructible_prop', 'stackable_block', 'customizable_colorway'],
  sceneTags: ['brick', 'block', 'breakable', 'destructible', 'debris', 'platformer', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center masonry cap for stacking blocks, pickups, or small props',
    interior_socket: 'Inner core cavity for spawning hidden loot, coins, or shatter VFX',
    impact_point: 'Bottom-center impact target for upward strike or break VFX'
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
    blockWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.30,
      step: 0.05
    },
    hasCornerBraces: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    crackState: {
      type: 'select',
      group: 'state',
      default: 'cracked',
      options: ['intact', 'cracked', 'fracturing']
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
      label: 'Classic Cracked Brick',
      values: { colorway: 'terracotta_classic', accentColor: '', blockWidth: 1.0, hasCornerBraces: true, crackState: 'cracked', nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Intact Slate',
      values: { colorway: 'dungeon_slate', accentColor: '', blockWidth: 0.75, hasCornerBraces: false, crackState: 'intact', nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Fracturing Block',
      values: { colorway: 'sandstone_ruin', accentColor: '', blockWidth: 1.30, hasCornerBraces: true, crackState: 'fracturing', nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Glowing Ruin Fracture',
      values: { colorway: 'dungeon_slate', accentColor: '#00E5FF', blockWidth: 1.05, hasCornerBraces: true, crackState: 'fracturing', nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Unbraced Sandstone Block',
      values: { colorway: 'sandstone_ruin', accentColor: '#FF9E2C', blockWidth: 1.15, hasCornerBraces: false, crackState: 'cracked', nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'question_mystery_block',
    'wooden_supply_crate',
    'stone_rubble_pile',
    'explosive_hazard_barrel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['terracotta_classic', 'dungeon_slate', 'sandstone_ruin'], 'terracotta_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const blockWidth = clamp(options.blockWidth, 0.75, 1.30, 1.0);
  const hasCornerBraces = options.hasCornerBraces !== undefined ? Boolean(options.hasCornerBraces) : true;
  const crackState = pick(options.crackState, ['intact', 'cracked', 'fracturing'], 'cracked');
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.70, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, blockWidth, hasCornerBraces, crackState, nightMode, scale: scaleVal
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
      brickA: '#B85A3A',
      brickB: '#9E482C',
      mortar: '#4B3E38',
      iron: '#3A414A',
      brass: '#D4A24C',
      core: '#FF9E2C',
      crackInk: '#2B1B14'
    },
    dungeon_slate: {
      brickA: '#66707E',
      brickB: '#515A66',
      mortar: '#2F343D',
      iron: '#343A44',
      brass: '#9AA6B5',
      core: '#00E5FF',
      crackInk: '#1A1E24'
    },
    sandstone_ruin: {
      brickA: '#CCA16A',
      brickB: '#B38752',
      mortar: '#634E39',
      iron: '#4A3E35',
      brass: '#E2B354',
      core: '#FFCA3A',
      crackInk: '#38281A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.terracotta_classic;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const blockW = blockWidth * S;
  const blockH = 0.96 * S;
  const blockD = blockWidth * S;
  const mortarGap = 0.022 * S;
  const capThick = 0.125 * S;
  const wallThick = Math.min(0.16 * S, blockW * 0.22);
  const sideSpanH = blockH - capThick - mortarGap;
  const courseH = (sideSpanH - mortarGap * 2) / 3;
  const expand = crackState === 'fracturing' ? 0.022 * S : (crackState === 'cracked' ? 0.006 * S : 0.0);
  const coreW = blockW - 0.064 * S;
  const coreH = blockH - 0.064 * S;
  const coreD = blockD - 0.064 * S;
  const smoothVal = Math.min(2.55, Math.max(2.25, roleProfile.smoothness || 2.35));
  const dayGlow = crackState === 'fracturing' ? 0.48 : (crackState === 'cracked' ? 0.16 : 0.04);
  const nightGlow = crackState === 'fracturing' ? 1.55 : (crackState === 'cracked' ? 1.15 : 0.35);

  const L = strictLayout({
    S, blockW, blockH, blockD, mortarGap, capThick, wallThick,
    sideSpanH, courseH, expand, coreW, coreH, coreD,
    smoothVal, dayGlow, nightGlow
  });

  const matBrickA = makeMat('mat_brick_primary', 'stone_mineral', {
    color: pal.brickA, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'stone', aoMode: 'warm', weathering: 'subtle'
  });
  const matBrickB = makeMat('mat_brick_alt', 'primary_surface', {
    color: pal.brickB, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', aoMode: 'warm', weathering: 'subtle'
  });
  const matMortar = makeMat('mat_mortar_core', 'stone_mineral', {
    color: pal.mortar, roughness: 0.92, metalness: 0.0,
    microTexture: true, microKind: 'stone', aoMode: 'warm'
  });
  const matIron = makeMat('mat_brace_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_rivet_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCore = makeMat('mat_fissure_core', 'emissive_core', {
    color: coreHex, roughness: 0.14, metalness: 0.15,
    emissive: coreHex, emissiveIntensity: nightMode ? L.nightGlow : L.dayGlow,
    dayEmissive: coreHex, dayEmissiveIntensity: L.dayGlow,
    nightEmissive: coreHex, nightEmissiveIntensity: L.nightGlow,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.terracotta_classic;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_brick_primary) matByName.mat_brick_primary.color.set(p.brickA);
    if (matByName.mat_brick_alt) matByName.mat_brick_alt.color.set(p.brickB);
    if (matByName.mat_mortar_core) matByName.mat_mortar_core.color.set(p.mortar);
    if (matByName.mat_brace_iron) matByName.mat_brace_iron.color.set(p.iron);
    if (matByName.mat_rivet_brass) matByName.mat_rivet_brass.color.set(p.brass);
    if (matByName.mat_fissure_core) {
      matByName.mat_fissure_core.color.set(cHex);
      setDayEmissive(matByName.mat_fissure_core, cHex, L.dayGlow);
      setNightEmissive(matByName.mat_fissure_core, cHex, L.nightGlow);
    }
  });

  const mortarGeo = makeRoundedBox(L.coreW, L.coreH, L.coreD, 0.018 * S, 1, 2.5);
  const mortarMesh = markNamedPart(makeMesh('brick_mortar_core', mortarGeo, matMortar));
  mortarMesh.position.set(0, L.blockH * 0.5, 0);
  animGroup.add(mortarMesh);
  mortarGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.blockH * 0.5, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.9 }
  }));

  const rCore = Math.min(L.coreW, L.coreH) * 0.34;
  const innerCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rCore, 0)));
  const innerCoreMesh = markNamedPart(makeMesh('brick_inner_core', innerCoreGeo, matCore, false));
  corePivot.add(innerCoreMesh);
  innerCoreGeo.dispose();

  if (crackState !== 'intact') {
    const veinThick = crackState === 'fracturing' ? 0.022 * S : 0.014 * S;
    const veinSpan = L.blockW - 0.044 * S;
    const veinHGeo = makeRoundedBox(veinSpan, veinThick, L.blockD - 0.044 * S, 0.005 * S, 1, 2.4);
    const veinH = markNamedPart(makeMesh('brick_glow_seam_h', veinHGeo, matCore, false));
    veinH.position.set(0, L.courseH + L.mortarGap * 0.5, 0);
    animGroup.add(veinH);
    veinHGeo.dispose();

    const veinVGeo = makeRoundedBox(veinThick, L.sideSpanH - 0.04 * S, L.blockD - 0.044 * S, 0.005 * S, 1, 2.4);
    const veinV = makeMesh('brick_glow_seam_v', veinVGeo, matCore, false);
    veinV.position.set(0, L.sideSpanH * 0.5, 0);
    animGroup.add(veinV);
    veinVGeo.dispose();
  }

  const halfW = L.blockW * 0.5;
  const halfD = L.blockD * 0.5;
  const pairSpanW = (L.blockW - L.mortarGap) * 0.5;
  const centerSpanW = L.blockW - L.wallThick * 2 - L.mortarGap * 2;
  const pairSpanD = (L.blockD - L.mortarGap) * 0.5;
  const centerSpanD = L.blockD - L.wallThick * 2 - L.mortarGap * 2;
  const brickBevel = 0.016 * S;

  const geoPairZ = bakeConvexEdgeHighlight(makeRoundedBox(pairSpanW, L.courseH, L.wallThick, brickBevel, 2, L.smoothVal));
  const geoCenterX = bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick, L.courseH, centerSpanD, brickBevel, 2, L.smoothVal));
  const geoPairX = bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick, L.courseH, pairSpanD, brickBevel, 2, L.smoothVal));
  const geoCenterZ = bakeConvexEdgeHighlight(makeRoundedBox(centerSpanW, L.courseH, L.wallThick, brickBevel, 2, L.smoothVal));

  let heroFrontBrick = null;
  let heroBackBrick = null;

  for (let row = 0; row < 3; row++) {
    const yRow = row * (L.courseH + L.mortarGap) + L.courseH * 0.5;
    const rowExpand = row === 0 ? L.expand * 0.45 : (row === 1 ? L.expand * 0.85 : L.expand * 1.15);
    const tiltAmp = crackState === 'fracturing' ? 0.052 : (crackState === 'cracked' ? 0.024 : 0.012);

    if (row % 2 === 0) {
      for (const sz of [-1, 1]) {
        for (const sx of [-1, 1]) {
          const matUse = ((row + (sx > 0 ? 1 : 0) + (sz > 0 ? 1 : 0)) % 2 === 0) ? matBrickA : matBrickB;
          const bName = `brick_r${row}_${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`;
          const mesh = makeMesh(bName, geoPairZ, matUse);
          const xPos = sx * (pairSpanW * 0.5 + L.mortarGap * 0.5) + sx * rowExpand * 0.65;
          const zPos = sz * (halfD - L.wallThick * 0.5) + sz * rowExpand + (rand() - 0.5) * 0.004 * S;
          mesh.position.set(xPos, yRow, zPos);
          mesh.rotation.set(
            (rand() - 0.5) * tiltAmp + (row === 2 ? sz * tiltAmp * 0.45 : 0),
            (rand() - 0.5) * tiltAmp * 0.6,
            (rand() - 0.5) * tiltAmp * 0.7
          );
          animGroup.add(mesh);
        }
      }
      for (const sx of [-1, 1]) {
        const matUse = ((row + (sx > 0 ? 0 : 1)) % 2 === 0) ? matBrickB : matBrickA;
        const mesh = makeMesh(`brick_r${row}_side_${sx > 0 ? 'l' : 'r'}`, geoCenterX, matUse);
        mesh.position.set(
          sx * (halfW - L.wallThick * 0.5) + sx * rowExpand + (rand() - 0.5) * 0.004 * S,
          yRow,
          0
        );
        mesh.rotation.set(
          (rand() - 0.5) * tiltAmp * 0.6,
          (rand() - 0.5) * tiltAmp * 0.6,
          (rand() - 0.5) * tiltAmp - (row === 2 ? sx * tiltAmp * 0.4 : 0)
        );
        animGroup.add(mesh);
      }
    } else {
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          const matUse = ((sx > 0 ? 1 : 0) + (sz > 0 ? 0 : 1)) % 2 === 0 ? matBrickA : matBrickB;
          const mesh = makeMesh(`brick_r${row}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, geoPairX, matUse);
          mesh.position.set(
            sx * (halfW - L.wallThick * 0.5) + sx * rowExpand + (rand() - 0.5) * 0.004 * S,
            yRow,
            sz * (pairSpanD * 0.5 + L.mortarGap * 0.5) + sz * rowExpand * 0.65
          );
          mesh.rotation.set(
            (rand() - 0.5) * tiltAmp * 0.6,
            (rand() - 0.5) * tiltAmp * 0.6,
            (rand() - 0.5) * tiltAmp
          );
          animGroup.add(mesh);
        }
      }
      for (const sz of [-1, 1]) {
        const matUse = sz > 0 ? matBrickA : matBrickB;
        const mesh = markNamedPart(makeMesh(`brick_r1_center_${sz > 0 ? 'f' : 'b'}`, geoCenterZ, matUse));
        mesh.position.set(
          0,
          yRow,
          sz * (halfD - L.wallThick * 0.5) + sz * rowExpand
        );
        mesh.rotation.set(0, 0, (rand() - 0.5) * tiltAmp * 0.35);
        animGroup.add(mesh);
        if (sz > 0) heroFrontBrick = mesh;
        else heroBackBrick = mesh;
      }
    }
  }
  geoPairZ.dispose();
  geoCenterX.dispose();
  geoPairX.dispose();
  geoCenterZ.dispose();

  const capSlabW = (L.blockW - L.mortarGap) * 0.5;
  const capSlabD = (L.blockD - L.mortarGap) * 0.5;
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(capSlabW, L.capThick, capSlabD, brickBevel, 2, L.smoothVal));
  const capY = L.blockH - L.capThick * 0.5 + L.expand * 0.9;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const capMat = (sx * sz > 0) ? matBrickA : matBrickB;
      const cap = makeMesh(`brick_top_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, capGeo, capMat);
      cap.position.set(
        sx * (capSlabW * 0.5 + L.mortarGap * 0.5) + sx * L.expand * 0.7,
        capY + (rand() - 0.5) * 0.004 * S,
        sz * (capSlabD * 0.5 + L.mortarGap * 0.5) + sz * L.expand * 0.7
      );
      const capTilt = crackState === 'fracturing' ? 0.048 : (crackState === 'cracked' ? 0.018 : 0.008);
      cap.rotation.set(sz * capTilt * 0.5, (rand() - 0.5) * capTilt * 0.4, -sx * capTilt * 0.5);
      animGroup.add(cap);
    }
  }
  capGeo.dispose();

  const matCrackDecal = makeCanvasDecal('mat_brick_crack_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.crackInk;
    ctx2d.lineWidth = crackState === 'intact' ? 4 : (crackState === 'cracked' ? 9 : 13);
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.14, h * 0.22);
    ctx2d.lineTo(w * 0.36, h * 0.42);
    ctx2d.lineTo(w * 0.52, h * 0.36);
    ctx2d.lineTo(w * 0.74, h * 0.64);
    ctx2d.lineTo(w * 0.88, h * 0.76);
    ctx2d.stroke();

    if (crackState !== 'intact') {
      ctx2d.lineWidth = crackState === 'fracturing' ? 8 : 5;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.52, h * 0.36);
      ctx2d.lineTo(w * 0.66, h * 0.16);
      ctx2d.moveTo(w * 0.36, h * 0.42);
      ctx2d.lineTo(w * 0.26, h * 0.76);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = 'rgba(255,246,229,0.22)';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
  }, { width: 256, height: 128, roughness: 0.78, metalness: 0.04, transparent: true });

  if (heroFrontBrick) {
    mountSurfaceDecal('brick_front_crack_decal', heroFrontBrick, matCrackDecal, [centerSpanW * 0.84, L.courseH * 0.78], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  if (heroBackBrick) {
    mountSurfaceDecal('brick_back_crack_decal', heroBackBrick, matCrackDecal, [centerSpanW * 0.84, L.courseH * 0.78], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  if (hasCornerBraces) {
    const braceW = 0.145 * S;
    const braceH = 0.115 * S;
    const braceT = 0.026 * S;
    const braceArmXGeo = bakeConvexEdgeHighlight(makeRoundedBox(braceW, braceH, braceT, 0.008 * S, 1, 2.8));
    const braceArmZGeo = bakeConvexEdgeHighlight(makeRoundedBox(braceT, braceH, braceW, 0.008 * S, 1, 2.8));
    const rRivet = 0.015 * S;
    const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

    const braceYs = [braceH * 0.5 + 0.012 * S, L.blockH - braceH * 0.5 - 0.012 * S + L.expand * 0.8];
    for (const [yi, by] of braceYs.entries()) {
      const yExpand = yi === 0 ? L.expand * 0.45 : L.expand * 1.0;
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          const tag = `${yi === 0 ? 'bot' : 'top'}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
          const armX = makeMesh(`corner_brace_x_${tag}`, braceArmXGeo, matIron);
          armX.position.set(
            sx * (halfW - braceW * 0.5 + 0.014 * S + yExpand),
            by,
            sz * (halfD + braceT * 0.32 + yExpand)
          );
          animGroup.add(armX);

          const armZ = makeMesh(`corner_brace_z_${tag}`, braceArmZGeo, matIron);
          armZ.position.set(
            sx * (halfW + braceT * 0.32 + yExpand),
            by,
            sz * (halfD - braceW * 0.5 + 0.014 * S + yExpand)
          );
          animGroup.add(armZ);

          const rivF = makeMesh(`corner_rivet_z_${tag}`, rivetGeo, matBrass);
          rivF.position.set(
            sx * (halfW - braceW * 0.62 + yExpand),
            by,
            sz * (halfD + braceT * 0.82 + yExpand)
          );
          animGroup.add(rivF);

          const rivS = makeMesh(`corner_rivet_x_${tag}`, rivetGeo, matBrass);
          rivS.position.set(
            sx * (halfW + braceT * 0.82 + yExpand),
            by,
            sz * (halfD - braceW * 0.62 + yExpand)
          );
          animGroup.add(rivS);
        }
      }
    }
    braceArmXGeo.dispose();
    braceArmZGeo.dispose();
    rivetGeo.dispose();

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.13 * S, 0.13 * S, 0.008 * S, 1, 2.8));
    const rRing = 0.056 * S;
    const ringGeo = new THREE.TorusGeometry(rRing, 0.012 * S, 8, 16);
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const plate = markNamedPart(makeMesh(`side_anchor_plate_${sideTag}`, plateGeo, matIron));
      plate.position.set(sx * (halfW + 0.010 * S + L.expand * 0.85), L.courseH + L.mortarGap + L.courseH * 0.5, 0);
      animGroup.add(plate);

      const ring = makeMesh(`side_lift_ring_${sideTag}`, ringGeo, matBrass);
      ring.rotation.y = Math.PI * 0.5;
      ring.position.set(sx * (halfW + 0.026 * S + L.expand * 0.85), L.courseH + L.mortarGap + L.courseH * 0.34, 0);
      animGroup.add(ring);
    }
    plateGeo.dispose();
    ringGeo.dispose();
  }

  if (crackState !== 'intact') {
    const fissureGeo = makeBeveledExtrude(
      [[-0.075 * S, 0.016 * S], [0.015 * S, 0.024 * S], [0.085 * S, -0.012 * S], [0.010 * S, -0.026 * S]],
      0.032 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
    );
    const fissurePlacements = [
      { name: 'fissure_wedge_front', pos: [0.08 * S, L.courseH * 2 + L.mortarGap * 1.5, halfD - 0.004 * S + L.expand], rot: [0, 0, -0.22] },
      { name: 'fissure_wedge_back', pos: [-0.07 * S, L.courseH + L.mortarGap * 0.5, -(halfD - 0.004 * S + L.expand)], rot: [0, Math.PI, 0.18] },
      { name: 'fissure_wedge_top', pos: [0.02 * S, L.blockH + L.expand * 0.85, 0.04 * S], rot: [-Math.PI * 0.5, 0, 0.45] }
    ];
    for (const fp of fissurePlacements) {
      const wedge = makeMesh(fp.name, fissureGeo, matCore, false);
      wedge.position.set(fp.pos[0], fp.pos[1], fp.pos[2]);
      wedge.rotation.set(fp.rot[0], fp.rot[1], fp.rot[2]);
      animGroup.add(wedge);
    }
    fissureGeo.dispose();

    const rubbleSpecs = crackState === 'fracturing'
      ? [
          { r: 0.056 * S, x: halfW + 0.11 * S, z: halfD * 0.62, mat: matBrickA },
          { r: 0.044 * S, x: halfW * 0.58, z: halfD + 0.10 * S, mat: matBrickB },
          { r: 0.050 * S, x: -(halfW + 0.10 * S), z: -halfD * 0.52, mat: matBrickB },
          { r: 0.038 * S, x: -halfW * 0.68, z: halfD + 0.09 * S, mat: matMortar },
          { r: 0.042 * S, x: halfW + 0.09 * S, z: -halfD * 0.72, mat: matBrickA }
        ]
      : [
          { r: 0.048 * S, x: halfW + 0.09 * S, z: halfD * 0.55, mat: matBrickA },
          { r: 0.038 * S, x: -halfW * 0.62, z: halfD + 0.08 * S, mat: matBrickB },
          { r: 0.040 * S, x: -(halfW + 0.08 * S), z: -halfD * 0.48, mat: matMortar }
        ];

    for (const [ri, rb] of rubbleSpecs.entries()) {
      const rChip = rb.r;
      const chipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(rChip, 0)));
      const chip = makeMesh(`brick_rubble_chip_${ri + 1}`, chipGeo, rb.mat);
      chip.scale.set(1.18, 0.58, 0.94);
      chip.position.set(rb.x, rChip * 0.52, rb.z);
      chip.rotation.set(0.25 * (ri + 1), 0.85 * (ri + 1), 0.15 * (ri + 1));
      animGroup.add(chip);
      chipGeo.dispose();
    }
  }

  addSocket('top_stack', animGroup, [0, L.blockH + L.expand * 0.9, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('impact_point', animGroup, [0, 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_impact']
  });

  addAutoCollider(animGroup, {
    name: 'col_brick_block',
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