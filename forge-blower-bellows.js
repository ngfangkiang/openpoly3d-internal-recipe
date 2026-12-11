// Asset: forge_blower_bellows | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'forge_blower_bellows',
  name: 'Forge Blower Bellows',
  pack: 'crafting_resource',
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
  affordances: ['placeable_floor', 'interactive_lever', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['forge', 'blacksmith', 'bellows', 'crafting', 'workshop', 'medieval', 'blower'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Lower timber trestle tray for coal buckets, tongs, or smithing pickups',
    top_stack: 'Upper bellows paddle deck for placing weights or small workshop props',
    custom_blast_nozzle: 'Front iron tuyere nozzle tip for forge blast VFX or furnace pipe coupling'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'blacksmith_oak',
      options: ['blacksmith_oak', 'dwarven_iron', 'gilded_alchemist']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bellowsWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.64,
      max: 0.96,
      step: 0.04
    },
    pleatCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasPressureGauge: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pumpAmount: {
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
      label: 'Blacksmith Great Bellows',
      values: {
        colorway: 'blacksmith_oak', accentColor: '', bellowsWidth: 0.78,
        pleatCount: 4, hasPressureGauge: true, pumpAmount: 0.35, nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Field Bellows',
      values: {
        colorway: 'dwarven_iron', accentColor: '', bellowsWidth: 0.64,
        pleatCount: 3, hasPressureGauge: false, pumpAmount: 0.0, nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Masterwork Bellows',
      values: {
        colorway: 'gilded_alchemist', accentColor: '', bellowsWidth: 0.96,
        pleatCount: 5, hasPressureGauge: true, pumpAmount: 0.85, nightMode: false
      }
    },
    night_or_state: {
      label: 'Stoked Night Forge Blast',
      values: {
        colorway: 'dwarven_iron', accentColor: '#FF6B1A', bellowsWidth: 0.82,
        pleatCount: 4, hasPressureGauge: true, pumpAmount: 0.75, nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Wide Alchemical Blower',
      values: {
        colorway: 'gilded_alchemist', accentColor: '#00E5FF', bellowsWidth: 0.90,
        pleatCount: 5, hasPressureGauge: false, pumpAmount: 0.55, nightMode: false
      }
    }
  },
  relatedAssets: [
    'blacksmith_anvil_stump',
    'stone_hearth_forge',
    'quench_water_trough',
    'forge_coal_bucket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['blacksmith_oak', 'dwarven_iron', 'gilded_alchemist'], 'blacksmith_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bellowsWidth = clamp(options.bellowsWidth, 0.64, 0.96, 0.78);
  const pleatCount = clampInt(options.pleatCount, 3, 5, 4);
  const hasPressureGauge = options.hasPressureGauge !== undefined ? Boolean(options.hasPressureGauge) : true;
  const pumpAmount = clamp(options.pumpAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, bellowsWidth, pleatCount, hasPressureGauge, pumpAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    blacksmith_oak: {
      wood: '#8C5A34', woodDark: '#5A3820', leather: '#6B3D24', leatherDark: '#472615',
      iron: '#3B424D', brass: '#D4A24C', ember: '#FF7B24', glass: '#BFE4F5'
    },
    dwarven_iron: {
      wood: '#6B5240', woodDark: '#433328', leather: '#4D362D', leatherDark: '#33221C',
      iron: '#2E343E', brass: '#C49A52', ember: '#FF5E1A', glass: '#A8D8EA'
    },
    gilded_alchemist: {
      wood: '#7A462C', woodDark: '#4F2B1A', leather: '#7E352B', leatherDark: '#54201A',
      iron: '#39404A', brass: '#E6B84C', ember: '#FF9E2C', glass: '#C8F0FA'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.blacksmith_oak;
  const emberHex = resolveHex(accentColor, pal.ember);

  const halfW = bellowsWidth * 0.5;
  const zRear = -0.58;
  const zFront = 0.42;
  const paddleLen = zFront - zRear;
  const footH = 0.045;
  const standH = 0.44;
  const shelfY = 0.16;
  const boardThick = 0.044;
  const lowerBoardY = footH + standH;
  const lowerTopY = lowerBoardY + boardThick * 0.5;
  const closedBellowsH = 0.11 + (pleatCount - 3) * 0.014;
  const hingeZ = zFront - 0.035;
  const hingeY = lowerTopY + closedBellowsH * 0.5;
  const openAngle = 0.11 + pumpAmount * 0.34;
  const leverTilt = -pumpAmount * 0.34;
  const fulcrumX = halfW + 0.072;
  const fulcrumY = lowerTopY + 0.62;
  const fulcrumZ = -0.05;
  const nozzleY = hingeY;
  const nozzleStartZ = zFront + 0.015;
  const nozzleLen = 0.38;
  const nozzleTipZ = nozzleStartZ + nozzleLen;
  const rGauge = 0.072;

  const L = strictLayout({
    bellowsWidth, halfW, zRear, zFront, paddleLen,
    footH, standH, shelfY, boardThick, lowerBoardY, lowerTopY,
    closedBellowsH, hingeZ, hingeY, openAngle, leverTilt,
    fulcrumX, fulcrumY, fulcrumZ, nozzleY, nozzleStartZ, nozzleLen, nozzleTipZ,
    rGauge, pleatCount, hasPressureGauge, pumpAmount
  });

  const smoothVal = roleProfile.smoothness || 2.4;
  const matWood = makeMat('mat_bellows_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_bellows_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.80, metalness: 0.02, weathering: 'subtle'
  });
  const matLeather = makeMat('mat_bellows_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.66, metalness: 0.04, microKind: 'leather', weathering: 'subtle'
  });
  const matLeatherDark = makeMat('mat_bellows_leather_dark', 'primary_surface', {
    color: pal.leatherDark, roughness: 0.72, metalness: 0.03, microKind: 'leather'
  });
  const matIron = makeMat('mat_bellows_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_bellows_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92
  });
  const matEmber = makeMat('mat_bellows_ember', 'emissive_core', {
    color: emberHex, roughness: 0.14, metalness: 0.12,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.24,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_bellows_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.15,
    transparent: true, opacity: 0.32, depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.blacksmith_oak;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_bellows_wood) matByName.mat_bellows_wood.color.set(p.wood);
    if (matByName.mat_bellows_wood_dark) matByName.mat_bellows_wood_dark.color.set(p.woodDark);
    if (matByName.mat_bellows_leather) matByName.mat_bellows_leather.color.set(p.leather);
    if (matByName.mat_bellows_leather_dark) matByName.mat_bellows_leather_dark.color.set(p.leatherDark);
    if (matByName.mat_bellows_iron) matByName.mat_bellows_iron.color.set(p.iron);
    if (matByName.mat_bellows_brass) matByName.mat_bellows_brass.color.set(p.brass);
    if (matByName.mat_bellows_ember) {
      matByName.mat_bellows_ember.color.set(eHex);
      setDayEmissive(matByName.mat_bellows_ember, eHex, 0.24);
      setNightEmissive(matByName.mat_bellows_ember, eHex, 1.55);
    }
  });

  const teardropProfile = [
    [0.00, 0.08], [0.05, 0.54], [0.14, 0.84], [0.26, 1.00],
    [0.40, 0.94], [0.58, 0.72], [0.76, 0.46], [0.90, 0.28], [1.00, 0.22]
  ];
  const evalTeardropHalfW = (u) => {
    const cu = Math.max(0, Math.min(1, u));
    for (let i = 0; i < teardropProfile.length - 1; i++) {
      const [u0, w0] = teardropProfile[i];
      const [u1, w1] = teardropProfile[i + 1];
      if (cu <= u1) {
        const t = (cu - u0) / Math.max(1e-5, u1 - u0);
        return (w0 + (w1 - w0) * t) * L.halfW;
      }
    }
    return 0.22 * L.halfW;
  };

  const roundedRect2D = [
    [-0.86, -1.0], [0.86, -1.0], [1.0, -0.68], [1.0, 0.68],
    [0.86, 1.0], [-0.86, 1.0], [-1.0, 0.68], [-1.0, -0.68]
  ];

  const makePaddleGeo = (z0, z1, halfThick, widthScale) => {
    const pts = [];
    const sts = [];
    const n = 10;
    for (let i = 0; i <= n; i++) {
      const u = i / n;
      const z = z0 + (z1 - z0) * u;
      const endBevel = (i === 0 || i === n) ? 0.72 : 1.0;
      pts.push([0, 0, z]);
      sts.push({
        t: u,
        profile: roundedRect2D,
        scaleX: Math.max(0.02, evalTeardropHalfW(u) * widthScale),
        scaleY: halfThick * endBevel
      });
    }
    return makeLoftSurface(pts, sts, {
      tubularSeg: 14, radialSeg: 12,
      normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
  };

  // --- 1. Heavy Timber A-Frame Trestle Stand ---
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115, L.footH, 0.115, 0.012, 2, smoothVal));
  const postCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082, 0.068, 0.105, 0.012, 2, smoothVal));
  const rivetGeo = new THREE.SphereGeometry(0.012, 8, 6);
  const legSpreadX = L.halfW + 0.068;
  const legRearZ = -0.36;
  const legFrontZ = 0.24;

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const xBase = sx * (legSpreadX + 0.045);
    const xTop = sx * L.fulcrumX;

    for (const [zt, zFoot] of [['rear', legRearZ], ['front', legFrontZ]]) {
      const foot = makeMesh(`trestle_foot_${tag}_${zt}`, footGeo, matIron);
      foot.position.set(xBase, L.footH * 0.5, zFoot);
      animGroup.add(foot);

      makeStrutBetween(
        `trestle_leg_${tag}_${zt}`,
        [xBase, L.footH * 0.75, zFoot],
        [xTop, L.fulcrumY - 0.02, L.fulcrumZ],
        [0.036, 0.030],
        matWoodDark,
        { embed: 0.016, radialSeg: 8, parent: animGroup }
      );
    }

    const yokeCap = makeMesh(`fulcrum_yoke_${tag}`, postCapGeo, matIron);
    yokeCap.position.set(xTop, L.fulcrumY, L.fulcrumZ);
    animGroup.add(yokeCap);

    const sideRail = makeStrutBetween(
      `trestle_side_rail_${tag}`,
      [xBase, L.shelfY, legRearZ],
      [xBase, L.shelfY, legFrontZ],
      [0.024, 0.024],
      matWoodDark,
      { embed: 0.018, radialSeg: 8, parent: animGroup }
    );
    sideRail.rotation.z += (rand() - 0.5) * 0.02;

    const bearingRivet = makeMesh(`fulcrum_bolt_${tag}`, rivetGeo, matBrass);
    bearingRivet.position.set(sx * (L.fulcrumX + 0.046), L.fulcrumY, L.fulcrumZ);
    animGroup.add(bearingRivet);
  }

  // Transverse cradle beams supporting lower paddle + lower tool shelf
  for (const [bIdx, zBeam] of [[1, -0.28], [2, 0.16]]) {
    const beamX = L.fulcrumX + 0.015;
    const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(beamX * 2, 0.056, 0.068, 0.010, 2, smoothVal));
    const beam = makeMesh(`trestle_cradle_beam_${bIdx}`, beamGeo, matWoodDark);
    beam.position.set(0, L.lowerBoardY - L.boardThick * 0.5 - 0.022, zBeam);
    animGroup.add(beam);
    beamGeo.dispose();
  }

  const shelfW = (legSpreadX + 0.02) * 2;
  const shelfGeo = makeRoundedBox(shelfW, 0.032, 0.44, 0.008, 2, smoothVal);
  const shelfMesh = markNamedPart(makeMesh('trestle_tool_shelf', shelfGeo, matWood));
  shelfMesh.position.set(0, L.shelfY, -0.06);
  animGroup.add(shelfMesh);
  shelfGeo.dispose();

  for (const sz of [-1, 1]) {
    const lipGeo = makeRoundedBox(shelfW - 0.04, 0.026, 0.022, 0.006, 1, 2.5);
    const lip = makeMesh(`shelf_lip_${sz > 0 ? 'f' : 'b'}`, lipGeo, matIron);
    lip.position.set(0, L.shelfY + 0.024, -0.06 + sz * 0.205);
    animGroup.add(lip);
    lipGeo.dispose();
  }

  // Forged hearth poker resting on the right side of the lower tray
  makeStrutBetween(
    'shelf_hearth_poker',
    [-shelfW * 0.34, L.shelfY + 0.026, -0.22],
    [-shelfW * 0.24, L.shelfY + 0.026, 0.12],
    [0.010, 0.009],
    matIron,
    { embed: 0.004, radialSeg: 8, parent: animGroup }
  );

  // --- 2. Lower Fixed Teardrop Paddle & Underside Intake Valve ---
  const lowerPaddleGeo = makePaddleGeo(L.zRear, L.zFront, L.boardThick * 0.5, 1.0);
  const lowerPaddle = markNamedPart(makeMesh('bellows_lower_paddle', lowerPaddleGeo, matWood));
  lowerPaddle.position.set(0, L.lowerBoardY, 0);
  animGroup.add(lowerPaddle);
  lowerPaddleGeo.dispose();

  const valveRingGeo = makeLatheProfile(
    [[0, -0.018], [0.115, -0.018], [0.125, -0.006], [0.125, 0.012], [0.095, 0.018], [0, 0.018]],
    16
  );
  const intakeValve = markNamedPart(makeMesh('bellows_intake_valve', valveRingGeo, matIron));
  intakeValve.position.set(0, L.lowerBoardY - L.boardThick * 0.5 - 0.008, -0.26);
  animGroup.add(intakeValve);
  valveRingGeo.dispose();

  // --- 3. Multi-Tier Pleated Leather Accordion Chamber ---
  for (let i = 0; i < L.pleatCount; i++) {
    const f0 = i / L.pleatCount;
    const f1 = (i + 1) / L.pleatCount;
    const fMid = (f0 + f1) * 0.5;
    const pts = [];
    const sts = [];
    const n = 10;

    for (let j = 0; j <= n; j++) {
      const u = j / n;
      const z = (L.zRear + 0.032) + ((L.zFront - 0.028) - (L.zRear + 0.032)) * u;
      const distFromHinge = Math.max(0, L.hingeZ - z);
      const totalH = L.closedBellowsH + distFromHinge * Math.sin(L.openAngle);
      const yCenter = L.lowerTopY + fMid * totalH;
      const halfH = Math.max(0.012, (totalH / L.pleatCount) * 0.54);
      pts.push([0, yCenter, z]);
      sts.push({
        t: u,
        profile: roundedRect2D,
        scaleX: Math.max(0.02, evalTeardropHalfW(u) * 0.94),
        scaleY: halfH
      });
    }
    const pleatGeo = makeLoftSurface(pts, sts, {
      tubularSeg: 14, radialSeg: 12,
      normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const pleatMesh = makeMesh(`leather_pleat_${i + 1}`, pleatGeo, matLeather);
    animGroup.add(pleatMesh);
    pleatGeo.dispose();

    if (i < L.pleatCount - 1) {
      const cPts = [];
      const cSts = [];
      for (let j = 0; j <= n; j++) {
        const u = j / n;
        const z = (L.zRear + 0.052) + ((L.zFront - 0.038) - (L.zRear + 0.052)) * u;
        const distFromHinge = Math.max(0, L.hingeZ - z);
        const totalH = L.closedBellowsH + distFromHinge * Math.sin(L.openAngle);
        const yCrease = L.lowerTopY + f1 * totalH;
        cPts.push([0, yCrease, z]);
        cSts.push({
          t: u,
          profile: roundedRect2D,
          scaleX: Math.max(0.018, evalTeardropHalfW(u) * 0.80),
          scaleY: Math.max(0.008, (totalH / L.pleatCount) * 0.24)
        });
      }
      const creaseGeo = makeLoftSurface(cPts, cSts, {
        tubularSeg: 12, radialSeg: 10,
        normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
      });
      const creaseMesh = makeMesh(`leather_crease_${i + 1}`, creaseGeo, matLeatherDark);
      animGroup.add(creaseMesh);
      creaseGeo.dispose();
    }
  }

  // --- 4. Articulated Upper Bellows Paddle (bellows_top_pivot) ---
  const bellowsTopPivot = markNamedPart(mountPivotAtLocal('bellows_top_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'bellows_paddle_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 32] },
    defaultOpenRatio: pumpAmount
  }));
  const bellowsTopOffset = makeOffsetGroup(bellowsTopPivot, 'bellows_top_offset', { rot: [L.openAngle, 0, 0] });

  const upperPaddleGeo = makePaddleGeo(L.zRear - L.hingeZ, L.zFront - L.hingeZ, L.boardThick * 0.5, 1.0);
  const upperPaddle = markNamedPart(makeMesh('bellows_upper_paddle', upperPaddleGeo, matWood));
  upperPaddle.position.set(0, L.closedBellowsH * 0.5 + L.boardThick * 0.5, 0);
  bellowsTopOffset.add(upperPaddle);
  upperPaddleGeo.dispose();

  const upperDeckY = L.closedBellowsH * 0.5 + L.boardThick;

  // Forged iron spine strap + brass perimeter tacks on upper paddle
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.016, L.paddleLen * 0.78, 0.006, 2, smoothVal));
  const spineMesh = makeMesh('upper_paddle_iron_spine', spineGeo, matIron);
  spineMesh.position.set(0, upperDeckY + 0.006, (L.zRear + L.zFront) * 0.5 - L.hingeZ + 0.02);
  bellowsTopOffset.add(spineMesh);
  spineGeo.dispose();

  const tackSamples = [0.10, 0.24, 0.40, 0.58, 0.76];
  for (const [ti, u] of tackSamples.entries()) {
    const zLocal = (L.zRear + L.paddleLen * u) - L.hingeZ;
    const xRim = evalTeardropHalfW(u) * 0.86;
    for (const sx of [-1, 1]) {
      const tack = makeMesh(`paddle_brass_tack_${ti + 1}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      tack.position.set(sx * xRim, upperDeckY + 0.004, zLocal);
      bellowsTopOffset.add(tack);
    }
  }

  // Rear cast-iron ballast counterweight on upper paddle
  const weightGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.halfW * 0.74, 0.064, 0.16, 0.014, 2, smoothVal));
  const weightMesh = markNamedPart(makeMesh('bellows_counterweight', weightGeo, matIron));
  weightMesh.position.set(0, upperDeckY + 0.030, L.zRear - L.hingeZ + 0.21);
  bellowsTopOffset.add(weightMesh);
  weightGeo.dispose();

  for (const sx of [-1, 1]) {
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.072, 0.172, 0.006, 1, 2.6));
    const strap = makeMesh(`counterweight_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matBrass);
    strap.position.set(sx * L.halfW * 0.22, upperDeckY + 0.032, L.zRear - L.hingeZ + 0.21);
    bellowsTopOffset.add(strap);
    strapGeo.dispose();
  }

  // Blacksmith Guild Crest Decal on Upper Paddle
  const matGuildCrest = makeCanvasDecal('mat_bellows_guild_crest', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#3B2414';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.beginPath();
    ctx2d.moveTo(cx - 54, cy + 16);
    ctx2d.lineTo(cx + 54, cy + 16);
    ctx2d.lineTo(cx + 34, cy - 16);
    ctx2d.lineTo(cx - 42, cy - 16);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FF7B24';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy - 42, 20, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FORGE', cx, cy + 62, w * 0.68);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.24 });

  mountSurfaceDecal('bellows_guild_crest', upperPaddle, matGuildCrest, [0.19, 0.19], {
    face: '+y',
    shape: 'circle',
    offsetUV: [0, -0.02],
    surfaceOffset: 0.0045,
    parent: bellowsTopOffset
  });

  // --- 5. Forged-Iron Tuyere Blast Nozzle & Ember Glow Core (+Z Front) ---
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.halfW * 0.56, L.closedBellowsH + L.boardThick * 2.1, 0.11, 0.016, 2, smoothVal));
  const collarMesh = markNamedPart(makeMesh('nozzle_iron_collar', collarGeo, matIron));
  collarMesh.position.set(0, L.nozzleY, L.zFront - 0.01);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const nozzleProfile = [
    [0, 0.0],
    [0.092, 0.0], [0.095, 0.035], [0.078, 0.055],
    [0.084, 0.095], [0.070, 0.115],
    [0.074, 0.175], [0.060, 0.195],
    [0.052, 0.335], [0.064, 0.355], [0.062, L.nozzleLen],
    [0.044, L.nozzleLen], [0.036, L.nozzleLen - 0.04], [0, L.nozzleLen - 0.04]
  ];
  const nozzleGeo = bakeConvexEdgeHighlight(makeLatheProfile(nozzleProfile, 18));
  const nozzleMesh = markNamedPart(makeMesh('forge_blast_nozzle', nozzleGeo, matIron));
  nozzleMesh.rotation.x = Math.PI * 0.5;
  nozzleMesh.position.set(0, L.nozzleY, L.nozzleStartZ);
  animGroup.add(nozzleMesh);
  nozzleGeo.dispose();

  for (const [ri, rz] of [[1, 0.045], [2, 0.185]]) {
    const ringGeo = new THREE.TorusGeometry(0.082 - ri * 0.008, 0.012, 8, 16);
    const ring = makeMesh(`nozzle_brass_band_${ri}`, ringGeo, matBrass);
    ring.position.set(0, L.nozzleY, L.nozzleStartZ + rz);
    animGroup.add(ring);
    ringGeo.dispose();
  }

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.nozzleY, L.nozzleTipZ - 0.032], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));
  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034, 0)));
  const emberCore = markNamedPart(makeMesh('nozzle_ember_core', emberGeo, matEmber, false));
  corePivot.add(emberCore);
  emberGeo.dispose();

  // --- 6. Overhead Rocking Pump Lever (lever_pivot) & Linkage ---
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.fulcrumY, L.fulcrumZ], {
    role: 'pump_lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-28, 22] },
    defaultOpenRatio: pumpAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pump_offset', { rot: [L.leverTilt, 0, 0] });

  const axleGeo = makeLatheProfile(
    [[0, -L.fulcrumX - 0.03], [0.022, -L.fulcrumX - 0.03], [0.022, L.fulcrumX + 0.03], [0, L.fulcrumX + 0.03]],
    12
  );
  const axleMesh = makeMesh('lever_fulcrum_axle', axleGeo, matIron);
  axleMesh.rotation.z = Math.PI * 0.5;
  leverOffset.add(axleMesh);
  axleGeo.dispose();

  const leverFrontZ = 0.24;
  const leverRearZ = -0.74;
  const leverBeamLen = leverFrontZ - leverRearZ;
  const leverBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062, 0.058, leverBeamLen, 0.012, 2, smoothVal));
  const leverBeam = markNamedPart(makeMesh('pump_lever_beam', leverBeamGeo, matWood));
  leverBeam.position.set(0, 0.036, (leverFrontZ + leverRearZ) * 0.5);
  leverOffset.add(leverBeam);
  leverBeamGeo.dispose();

  const leverHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096, 0.094, 0.125, 0.014, 2, smoothVal));
  const leverHub = makeMesh('lever_iron_hub', leverHubGeo, matIron);
  leverHub.position.set(0, 0.024, 0);
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  // Hanging pull chain + turned wooden T-handle at rear lever tip (gravity-aligned)
  const chainHang = makeGroup('lever_pull_chain_hang');
  chainHang.position.set(0, 0.02, leverRearZ + 0.03);
  chainHang.rotation.x = -L.leverTilt;
  leverOffset.add(chainHang);

  const linkGeo = new THREE.TorusGeometry(0.020, 0.006, 6, 12);
  for (let li = 0; li < 5; li++) {
    const link = makeMesh(`pull_chain_link_${li + 1}`, linkGeo, matIron);
    link.position.set(0, -0.028 - li * 0.032, 0);
    link.rotation.y = (li % 2) * (Math.PI * 0.5);
    chainHang.add(link);
  }
  linkGeo.dispose();

  const handleY = -0.205;
  const handleGeo = makeLatheProfile(
    [[0, -0.095], [0.020, -0.092], [0.026, -0.055], [0.022, 0], [0.026, 0.055], [0.020, 0.092], [0, 0.095]],
    14
  );
  const pullHandle = markNamedPart(makeMesh('lever_pull_handle', handleGeo, matWoodDark));
  pullHandle.rotation.z = Math.PI * 0.5;
  pullHandle.position.set(0, handleY, 0);
  chainHang.add(pullHandle);
  handleGeo.dispose();

  for (const sx of [-1, 1]) {
    const cap = makeMesh(`pull_handle_cap_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    cap.position.set(sx * 0.096, handleY, 0);
    chainHang.add(cap);
  }

  // Analytical iron push-link rod connecting lever front clevis to upper paddle lifting eye
  const leverTipWorldY = L.fulcrumY + 0.036 * Math.cos(L.leverTilt) - leverFrontZ * Math.sin(L.leverTilt);
  const leverTipWorldZ = L.fulcrumZ + 0.036 * Math.sin(L.leverTilt) + leverFrontZ * Math.cos(L.leverTilt);
  const eyeLocalZ = -0.24;
  const eyeLocalY = upperDeckY + 0.024;
  const eyeWorldY = L.hingeY + eyeLocalY * Math.cos(L.openAngle) - eyeLocalZ * Math.sin(L.openAngle);
  const eyeWorldZ = L.hingeZ + eyeLocalY * Math.sin(L.openAngle) + eyeLocalZ * Math.cos(L.openAngle);

  const eyeLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054, 0.044, 0.054, 0.010, 1, 2.6));
  const eyeLug = makeMesh('upper_paddle_lift_eye', eyeLugGeo, matBrass);
  eyeLug.position.set(0, upperDeckY + 0.018, eyeLocalZ);
  bellowsTopOffset.add(eyeLug);
  eyeLugGeo.dispose();

  makeStrutBetween(
    'lever_paddle_link_rod',
    [0, leverTipWorldY, leverTipWorldZ],
    [0, eyeWorldY, eyeWorldZ],
    [0.013, 0.013],
    matIron,
    { embed: 0.018, radialSeg: 8, parent: animGroup }
  );

  // --- 7. Optional Side Blast Pressure Gauge (hasPressureGauge) ---
  if (L.hasPressureGauge) {
    const gx = L.halfW * 0.44 + 0.11;
    const gy = L.nozzleY + 0.22;
    const gz = L.zFront + 0.01;

    const pipeGeo = makeTaperedTube(
      [
        [L.halfW * 0.24, L.nozzleY, gz],
        [gx * 0.82, L.nozzleY + 0.04, gz],
        [gx, L.nozzleY + 0.11, gz],
        [gx, gy - L.rGauge * 0.75, gz]
      ],
      [0.016, 0.014, 0.013, 0.015],
      10,
      10
    );
    const pipeMesh = makeMesh('pressure_gauge_pipe', pipeGeo, matBrass);
    animGroup.add(pipeMesh);
    pipeGeo.dispose();

    const gaugeBodyGeo = makeLatheProfile(
      [[0, -0.028], [L.rGauge, -0.028], [L.rGauge * 1.06, -0.012], [L.rGauge * 1.06, 0.022], [L.rGauge * 0.96, 0.030], [0, 0.030]],
      18
    );
    const gaugeBody = markNamedPart(makeMesh('pressure_gauge_housing', gaugeBodyGeo, matBrass));
    gaugeBody.rotation.x = Math.PI * 0.5;
    gaugeBody.position.set(gx, gy, gz);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const matGaugeDial = makeCanvasDecal('mat_bellows_gauge_dial', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#3B424D';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 16;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.34, -0.4, 0.7);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#2E343E';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + 58, cy - 38);
      ctx2d.stroke();
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#2E343E';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('BAR', cx, cy + 68, w * 0.52);
    }, {
      width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.08,
      dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.04,
      nightEmissive: emberHex, nightEmissiveIntensity: 0.65,
      nightUseAccent: true
    });

    mountSurfaceDecal('pressure_gauge_dial', gaugeBody, matGaugeDial, [L.rGauge * 1.72, L.rGauge * 1.72], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045,
      parent: animGroup
    });

    const lensGeo = new THREE.SphereGeometry(L.rGauge * 0.88, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.36);
    const lensMesh = makeMesh('pressure_gauge_lens', lensGeo, matGlass, false);
    lensMesh.rotation.x = Math.PI * 0.5;
    lensMesh.position.set(gx, gy, gz + 0.012);
    animGroup.add(lensMesh);
    lensGeo.dispose();
  }

  footGeo.dispose();
  postCapGeo.dispose();
  rivetGeo.dispose();

  // --- 8. Sockets & Analytical Colliders ---
  addSocket('slot_1', animGroup, [0.12, L.shelfY + 0.02, -0.06], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('top_stack', bellowsTopOffset, [0, upperDeckY + 0.01, -0.24], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('custom_blast_nozzle', animGroup, [0, L.nozzleY, L.nozzleTipZ + 0.01], [0, 0, 0], {
    accepts: ['vfx_breath', 'vfx_muzzle', 'pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_bellows_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(leverOffset, {
    name: 'col_bellows_lever',
    type: 'box',
    parentNode: leverOffset,
    layer: 'mechanism'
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