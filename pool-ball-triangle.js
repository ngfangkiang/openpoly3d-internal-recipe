// Asset: pool_ball_triangle | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Tabletop billiards triangle rack with liftable hardwood frame, numbered glossy pool balls, felt mat, and chalk accessories.
export const meta = {
  id: 'pool_ball_triangle',
  name: 'Pool Ball Triangle',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'liftable_rack', 'minigame_prop', 'customizable_colorway'],
  sceneTags: ['billiards', 'pool', 'triangle', 'rack', 'balls', 'tabletop', 'minigame', 'lounge'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the racked pool ball triangle for status icons or break-shot VFX',
    top_stack: 'Top of the liftable wooden triangle rack for stacking small tabletop props',
    slot_1: 'Front foot-spot marker ahead of the apex for placing a cue ball or break marker'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_mahogany',
      options: ['classic_mahogany', 'tournament_walnut', 'neon_arcade']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackSize: {
      type: 'select',
      group: 'structure',
      default: 'standard_15',
      options: ['standard_15', 'compact_10', 'mini_6']
    },
    hasAccessories: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    rackLift: {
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
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic 15-Ball Rack',
      values: { colorway: 'classic_mahogany', accentColor: '', rackSize: 'standard_15', hasAccessories: true, rackLift: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Mini 6-Ball Walnut',
      values: { colorway: 'tournament_walnut', accentColor: '', rackSize: 'mini_6', hasAccessories: false, rackLift: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Lifted Break',
      values: { colorway: 'classic_mahogany', accentColor: '', rackSize: 'standard_15', hasAccessories: true, rackLift: 0.5, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Neon Lounge Rack',
      values: { colorway: 'neon_arcade', accentColor: '#00E5FF', rackSize: 'standard_15', hasAccessories: true, rackLift: 0.2, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: '10-Ball Tournament Lift',
      values: { colorway: 'tournament_walnut', accentColor: '#FF9E2C', rackSize: 'compact_10', hasAccessories: true, rackLift: 0.65, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'billiards_cue_stick',
    'pool_table_classic',
    'wall_cue_rack',
    'billiards_chalk_holder'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_mahogany', 'tournament_walnut', 'neon_arcade'], 'classic_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackSize = pick(options.rackSize, ['standard_15', 'compact_10', 'mini_6'], 'standard_15');
  const hasAccessories = options.hasAccessories !== undefined ? Boolean(options.hasAccessories) : true;
  const rackLift = clamp(options.rackLift, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackSize, hasAccessories, rackLift, nightMode, scale: scaleVal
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
    classic_mahogany:  { wood: '#7D3F28', woodDark: '#522718', felt: '#1E6F4A', hardware: '#D4A24C', chalk: '#2E77C9', glow: '#FF9E2C' },
    tournament_walnut: { wood: '#6A4930', woodDark: '#47301E', felt: '#1F5C8C', hardware: '#C4CDD8', chalk: '#398AD6', glow: '#4DE1FF' },
    neon_arcade:       { wood: '#2B303D', woodDark: '#1C2029', felt: '#232C4B', hardware: '#8EA2BC', chalk: '#D6428A', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_mahogany;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rowCount = rackSize === 'mini_6' ? 3 : (rackSize === 'compact_10' ? 4 : 5);
  const rBall = 0.036 * S;
  const ballGap = 0.0018 * S;
  const pitch = rBall * 2 + ballGap;
  const rowPitchZ = pitch * Math.sqrt(3) * 0.5;
  const rackClear = 0.0028 * S;
  const rClear = rBall + rackClear;

  const zApex = ((rowCount - 1) * rowPitchZ) * (2 / 3);
  const zBase = -((rowCount - 1) * rowPitchZ) * (1 / 3);

  const zInnerRear = zBase - rClear;
  const zInnerApex = zApex + 2 * rClear;
  const innerAlt = zInnerApex - zInnerRear;
  const halfWInner = innerAlt / Math.sqrt(3);

  const wallThick = 0.026 * S;
  const zOuterRear = zInnerRear - wallThick;
  const zOuterApex = zInnerApex + 2 * wallThick;
  const outerAlt = zOuterApex - zOuterRear;
  const halfWOuter = outerAlt / Math.sqrt(3);

  const zMidRear = (zInnerRear + zOuterRear) * 0.5;
  const zMidApex = (zInnerApex + zOuterApex) * 0.5;
  const halfWMid = (halfWInner + halfWOuter) * 0.5;

  const rCorner = wallThick * 0.68;
  const rackH = rBall * 1.48;
  const basePadH = 0.022 * S;
  const baseRimH = 0.017 * S;
  const baseTopY = basePadH;
  const maxLiftY = rBall * 3.1;

  const cueBallZ = zOuterApex + rCorner + rBall + 0.032 * S;
  const chalkW = 0.044 * S;
  const chalkH = 0.042 * S;
  const chalkZ = zOuterApex * 0.36;
  const wallXAtChalk = halfWOuter * ((zOuterApex - chalkZ) / outerAlt);
  const chalkX = wallXAtChalk + chalkW * 0.85 + 0.034 * S;

  const extentX = Math.max(halfWOuter + rCorner, hasAccessories ? (chalkX + chalkW * 0.55) : 0) + 0.046 * S;
  const minZ = zOuterRear - rCorner - 0.046 * S;
  const maxZ = (hasAccessories ? (cueBallZ + rBall) : (zOuterApex + rCorner)) + 0.046 * S;
  const padW = extentX * 2;
  const padD = maxZ - minZ;
  const padCenterZ = (minZ + maxZ) * 0.5;

  const L = strictLayout({
    S, rowCount, rBall, ballGap, pitch, rowPitchZ, rClear,
    zApex, zBase, zInnerRear, zInnerApex, halfWInner,
    wallThick, zOuterRear, zOuterApex, outerAlt, halfWOuter,
    zMidRear, zMidApex, halfWMid, rCorner, rackH,
    basePadH, baseRimH, baseTopY, maxLiftY,
    cueBallZ, chalkW, chalkH, chalkX, chalkZ,
    padW, padD, padCenterZ
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.8, 2.45);

  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.03,
    microTexture: true, microKind: 'wood', normalScale: 0.25
  });
  const matWoodDark = makeMat('mat_base_rim_wood', 'secondary_trim', {
    color: pal.woodDark, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'wood', normalScale: 0.22
  });
  const matFelt = makeMat('mat_billiard_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth', normalScale: 0.32
  });
  const matHardware = makeMat('mat_rack_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matChalk = makeMat('mat_billiard_chalk', 'stone_mineral', {
    color: pal.chalk, roughness: 0.90, metalness: 0.0
  });
  const matGlow = makeMat('mat_rack_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.18,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_mahogany;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_base_rim_wood) matByName.mat_base_rim_wood.color.set(p.woodDark);
    if (matByName.mat_billiard_felt) matByName.mat_billiard_felt.color.set(p.felt);
    if (matByName.mat_rack_hardware) matByName.mat_rack_hardware.color.set(p.hardware);
    if (matByName.mat_billiard_chalk) matByName.mat_billiard_chalk.color.set(p.chalk);
    if (matByName.mat_rack_glow) {
      matByName.mat_rack_glow.color.set(gHex);
      setDayEmissive(matByName.mat_rack_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_rack_glow, gHex, 1.45);
    }
  });

  // --- Primary Base: Stylized Billiard Baize Mat & Stepped Hardwood Frame ---
  const rimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.padW + 0.028 * S, L.baseRimH, L.padD + 0.028 * S, 0.010 * S, 2, smoothVal));
  const rimMesh = markNamedPart(makeMesh('table_mat_rim', rimGeo, matWoodDark));
  rimMesh.position.set(0, L.baseRimH * 0.5, L.padCenterZ);
  animGroup.add(rimMesh);
  rimGeo.dispose();

  const padGeo = makeRoundedBox(L.padW, L.basePadH, L.padD, 0.008 * S, 2, smoothVal);
  const padMesh = markNamedPart(makeMesh('billiard_felt_pad', padGeo, matFelt));
  padMesh.position.set(0, L.basePadH * 0.5, L.padCenterZ);
  animGroup.add(padMesh);
  padGeo.dispose();

  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.baseRimH + 0.005 * S, 0.034 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const brk = makeMesh(`mat_corner_brass_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBracketGeo, matHardware);
      brk.position.set(
        sx * (L.padW * 0.5 + 0.005 * S),
        (L.baseRimH + 0.005 * S) * 0.5,
        L.padCenterZ + sz * (L.padD * 0.5 + 0.005 * S)
      );
      animGroup.add(brk);
    }
  }
  cornerBracketGeo.dispose();

  // --- Pool Balls: Authentic Numbered Solids & Stripes ---
  const BALL_SPECS = {
    1:  { color: '#F2B830', stripe: false },
    2:  { color: '#2459C6', stripe: false },
    3:  { color: '#D6333B', stripe: false },
    4:  { color: '#6B35A8', stripe: false },
    5:  { color: '#EE6D26', stripe: false },
    6:  { color: '#247D44', stripe: false },
    7:  { color: '#7A2433', stripe: false },
    8:  { color: '#1F232A', stripe: false },
    9:  { color: '#F2B830', stripe: true },
    10: { color: '#2459C6', stripe: true },
    11: { color: '#D6333B', stripe: true },
    12: { color: '#6B35A8', stripe: true },
    13: { color: '#EE6D26', stripe: true },
    14: { color: '#247D44', stripe: true },
    15: { color: '#7A2433', stripe: true }
  };

  const RACK_ORDERS = {
    standard_15: [1, 9, 2, 3, 8, 10, 11, 4, 14, 5, 6, 12, 7, 13, 15],
    compact_10:  [1, 9, 2, 3, 8, 10, 4, 11, 5, 12],
    mini_6:      [1, 9, 2, 3, 8, 10]
  };
  const ballOrder = RACK_ORDERS[rackSize] || RACK_ORDERS.standard_15;

  const ballGeo = new THREE.SphereGeometry(L.rBall, lodSeg(18, 12), lodSeg(12, 8));
  let bIdx = 0;
  for (let row = 0; row < L.rowCount; row++) {
    for (let col = 0; col <= row; col++) {
      const num = ballOrder[bIdx] || (bIdx + 1);
      const spec = BALL_SPECS[num] || BALL_SPECS[1];
      const bx = (col - row * 0.5) * L.pitch;
      const bz = L.zApex - row * L.rowPitchZ;

      const matBall = makeCanvasDecal(`mat_pool_ball_${num}`, (ctx2d, w, h) => {
        if (spec.stripe) {
          ctx2d.fillStyle = '#F7F1E2';
          ctx2d.fillRect(0, 0, w, h);
          ctx2d.fillStyle = spec.color;
          ctx2d.fillRect(0, h * 0.27, w, h * 0.46);
        } else {
          ctx2d.fillStyle = spec.color;
          ctx2d.fillRect(0, 0, w, h);
        }
        const rDisc = h * 0.20;
        for (const cx of [w * 0.25, w * 0.75]) {
          ctx2d.fillStyle = '#FFF9EC';
          ctx2d.beginPath();
          ctx2d.arc(cx, h * 0.5, rDisc, 0, Math.PI * 2);
          ctx2d.fill();
          ctx2d.strokeStyle = '#2B2E36';
          ctx2d.lineWidth = 2;
          ctx2d.stroke();

          ctx2d.fillStyle = '#181B22';
          ctx2d.font = `bold ${Math.round(h * 0.22)}px sans-serif`;
          ctx2d.textAlign = 'center';
          ctx2d.textBaseline = 'middle';
          ctx2d.fillText(String(num), cx, h * 0.51, rDisc * 1.55);
        }
      }, { width: 256, height: 128, transparent: false, roughness: 0.12, metalness: 0.08 });

      const ballMesh = markNamedPart(makeMesh(`pool_ball_${num}`, ballGeo, matBall));
      ballMesh.position.set(bx, L.baseTopY + L.rBall - 0.0015 * S, bz);
      ballMesh.rotation.set(-0.52 + ((bIdx % 3) - 1) * 0.12, 0.28 * ((bIdx % 5) - 2), ((bIdx % 2) * 2 - 1) * 0.16);
      animGroup.add(ballMesh);
      bIdx++;
    }
  }

  // --- Liftable Triangle Rack Assembly (Prismatic Slide + Zeroed Rest Pose) ---
  const rackLiftPivot = markNamedPart(mountPivotAtLocal('rack_lift_pivot', animGroup, [0, L.baseTopY, 0], {
    role: 'rack_lift',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    slideAxis: [0, 1, 0],
    limitsMeters: { y: [0, L.maxLiftY] },
    defaultOpenRatio: rackLift
  }));
  const rackLiftOffset = makeOffsetGroup(rackLiftPivot, 'rack_lift_offset', { pos: [0, rackLift * L.maxLiftY, 0] });

  const midVerts = [
    [0, L.zMidApex],
    [L.halfWMid, L.zMidRear],
    [-L.halfWMid, L.zMidRear]
  ];
  const railNames = ['rack_rail_left', 'rack_rail_rear', 'rack_rail_right'];

  const cornerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCorner * 0.92, 0],
    [L.rCorner, 0.006 * S],
    [L.rCorner, L.rackH - 0.002 * S],
    [L.rCorner * 0.90, L.rackH + 0.005 * S],
    [0, L.rackH + 0.005 * S]
  ], lodSeg(14, 10)));

  const cornerCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCorner * 0.84, 0],
    [L.rCorner * 0.86, 0.005 * S],
    [L.rCorner * 0.72, 0.011 * S],
    [0, 0.011 * S]
  ], lodSeg(14, 10)));

  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);

  for (let i = 0; i < 3; i++) {
    const pA = midVerts[i];
    const pB = midVerts[(i + 1) % 3];
    const dx = pB[0] - pA[0];
    const dz = pB[1] - pA[1];
    const spanLen = Math.hypot(dx, dz);
    const railLen = Math.max(0.06 * S, spanLen - L.rCorner * 1.1);
    const mx = (pA[0] + pB[0]) * 0.5;
    const mz = (pA[1] + pB[1]) * 0.5;
    const yaw = Math.atan2(dx, dz);

    // Outward normal for CCW vertex order [apex, rear-left, rear-right]
    const outNx = dz / spanLen;
    const outNz = -dx / spanLen;

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick, L.rackH, railLen, 0.006 * S, 2, smoothVal));
    const railMesh = markNamedPart(makeMesh(railNames[i], railGeo, matWood));
    railMesh.position.set(mx, L.rackH * 0.5, mz);
    railMesh.rotation.y = yaw;
    rackLiftOffset.add(railMesh);
    railGeo.dispose();

    // Inner felt bumper cushion along each rail (inset inside wall so zero Z-fighting)
    const cushionGeo = makeRoundedBox(0.004 * S, L.rackH * 0.62, railLen * 0.88, 0.0015 * S, 1, 2.4);
    const cushionMesh = makeMesh(`rack_cushion_${i + 1}`, cushionGeo, matFelt);
    cushionMesh.position.set(
      mx - outNx * (L.wallThick * 0.5 - 0.0005 * S),
      L.rackH * 0.5,
      mz - outNz * (L.wallThick * 0.5 - 0.0005 * S)
    );
    cushionMesh.rotation.y = yaw;
    rackLiftOffset.add(cushionMesh);
    cushionGeo.dispose();

    // Outer brass inlay bar (proud by >= 0.005 * S)
    const inlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.006 * S, 0.011 * S, railLen * 0.72, 0.002 * S, 1, 2.8));
    const inlayMesh = makeMesh(`rack_brass_inlay_${i + 1}`, inlayGeo, matHardware);
    inlayMesh.position.set(
      mx + outNx * (L.wallThick * 0.5 + 0.002 * S),
      L.rackH * 0.52,
      mz + outNz * (L.wallThick * 0.5 + 0.002 * S)
    );
    inlayMesh.rotation.y = yaw;
    rackLiftOffset.add(inlayMesh);
    inlayGeo.dispose();

    // Localized top glowing accent pip strip for night/arcade readability
    const glowStripGeo = makeRoundedBox(0.006 * S, 0.0045 * S, railLen * 0.36, 0.0015 * S, 1, 2.4);
    const glowStrip = makeMesh(`rack_glow_inlay_${i + 1}`, glowStripGeo, matGlow, false);
    glowStrip.position.set(mx, L.rackH + 0.0015 * S, mz);
    glowStrip.rotation.y = yaw;
    rackLiftOffset.add(glowStrip);
    glowStripGeo.dispose();

    // Corner joinery pillar + brass cap + domed rivet
    const cornerMesh = markNamedPart(makeMesh(`rack_corner_${i + 1}`, cornerGeo, matWoodDark));
    cornerMesh.position.set(pA[0], 0, pA[1]);
    rackLiftOffset.add(cornerMesh);

    const capMesh = makeMesh(`rack_corner_cap_${i + 1}`, cornerCapGeo, matHardware);
    capMesh.position.set(pA[0], L.rackH + 0.002 * S, pA[1]);
    rackLiftOffset.add(capMesh);

    const rivetMesh = makeMesh(`rack_corner_rivet_${i + 1}`, rivetGeo, matHardware);
    rivetMesh.position.set(pA[0], L.rackH + 0.013 * S, pA[1]);
    rackLiftOffset.add(rivetMesh);
  }
  cornerGeo.dispose();
  cornerCapGeo.dispose();
  rivetGeo.dispose();

  // Front apex focal gem & rear brass plaque for front_34 + back_34 richness
  const apexGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
  const apexGem = markNamedPart(makeMesh('rack_apex_gem', apexGemGeo, matGlow, false));
  apexGem.position.set(0, L.rackH * 0.56, L.zMidApex + L.rCorner + 0.005 * S);
  rackLiftOffset.add(apexGem);
  apexGemGeo.dispose();

  const rearPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.rackH * 0.54, 0.009 * S, 0.003 * S, 1, 2.8));
  const rearPlaque = markNamedPart(makeMesh('rack_rear_plaque', rearPlaqueGeo, matHardware));
  rearPlaque.position.set(0, L.rackH * 0.5, L.zOuterRear - 0.003 * S);
  rackLiftOffset.add(rearPlaque);
  rearPlaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_rack_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3A2815';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5BA58';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFE4A3';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PRO CLUB 8', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 96, transparent: false, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('rack_rear_plaque_decal', rearPlaque, matPlaqueDecal, [0.094 * S, L.rackH * 0.42], {
    face: '-z',
    surfaceOffset: 0.004 * S,
    parent: rackLiftOffset
  });

  // --- Optional Tabletop Accessories: Cue Ball, Foot Spot & Billiard Chalk Cube ---
  if (hasAccessories) {
    const matCueBall = makeCanvasDecal('mat_cue_ball', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FAF5E8';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#D6333B';
      for (const [ux, vy] of [[0.25, 0.5], [0.75, 0.5], [0.5, 0.25], [0.5, 0.75]]) {
        ctx2d.beginPath();
        ctx2d.arc(w * ux, h * vy, h * 0.055, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }, { width: 256, height: 128, transparent: false, roughness: 0.10, metalness: 0.06 });

    const cueBall = markNamedPart(makeMesh('cue_ball', ballGeo, matCueBall));
    cueBall.position.set(0, L.baseTopY + L.rBall - 0.0015 * S, L.cueBallZ);
    cueBall.rotation.set(0.35, 0.62, -0.2);
    animGroup.add(cueBall);

    const spotRingGeo = new THREE.TorusGeometry(L.rBall * 0.72, 0.0032 * S, 8, 20);
    const spotRing = makeMesh('cue_foot_spot_ring', spotRingGeo, matHardware);
    spotRing.rotation.x = Math.PI * 0.5;
    spotRing.position.set(0, L.baseTopY + 0.0018 * S, L.cueBallZ);
    animGroup.add(spotRing);
    spotRingGeo.dispose();

    const chalkGeo = makeRecessedPanel(L.chalkW, L.chalkH, L.chalkW, 0.0085 * S, 0.014 * S, 0.004 * S, { upAxis: '+y' });
    const chalkMesh = markNamedPart(makeMesh('billiard_chalk_cube', chalkGeo, matChalk));
    chalkMesh.position.set(L.chalkX, L.baseTopY + L.chalkH * 0.5, L.chalkZ);
    chalkMesh.rotation.y = -0.34;
    animGroup.add(chalkMesh);
    chalkGeo.dispose();

    const chalkWrapGeo = makeRoundedBox(L.chalkW + 0.004 * S, L.chalkH * 0.74, L.chalkW + 0.004 * S, 0.004 * S, 1, 2.6);
    const matChalkWrap = makeCanvasDecal('mat_chalk_wrapper', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F5EFE0';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#1D4E89';
      ctx2d.fillRect(0, h * 0.14, w, h * 0.72);
      ctx2d.fillStyle = '#F5EFE0';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CHALK', w * 0.5, h * 0.52, w - 20);
    }, { width: 128, height: 96, transparent: false, roughness: 0.72, metalness: 0.02 });
    const chalkWrap = makeMesh('billiard_chalk_wrapper', chalkWrapGeo, matChalkWrap);
    chalkWrap.position.set(L.chalkX, L.baseTopY + L.chalkH * 0.37, L.chalkZ);
    chalkWrap.rotation.y = -0.34;
    animGroup.add(chalkWrap);
    chalkWrapGeo.dispose();

    // Brass coin break token perched asymmetrically on the front-left felt corner
    const tokenGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.022 * S, 0],
      [0.023 * S, 0.003 * S],
      [0.023 * S, 0.006 * S],
      [0.020 * S, 0.008 * S],
      [0, 0.008 * S]
    ], 16));
    const tokenMesh = markNamedPart(makeMesh('brass_break_token', tokenGeo, matHardware));
    tokenMesh.position.set(-L.chalkX * 0.92, L.baseTopY, L.chalkZ + 0.02 * S);
    animGroup.add(tokenMesh);
    tokenGeo.dispose();
  }

  ballGeo.dispose();

  // --- Standard Sockets & Colliders ---
  addSocket('interior_socket', animGroup, [0, L.baseTopY + L.rBall * 2.0, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', rackLiftOffset, [0, L.rackH + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.baseTopY, L.cueBallZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(padMesh, {
    name: 'col_felt_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(rackLiftOffset, {
    name: 'col_triangle_rack',
    type: 'box',
    parentNode: rackLiftOffset,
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