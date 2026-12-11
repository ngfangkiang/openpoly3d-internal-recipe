// Asset: money_cash_crate | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Blueprint: Armored hinged cash vault crate with hollow vaulted lid, interior liner,
// packed currency stacks, gold bullion bars, security LED lock, and 4-view stencils.

export const meta = {
  id: 'money_cash_crate',
  name: 'Money Cash Crate',
  pack: 'gameplay_trigger',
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
  sceneTags: ['money', 'cash', 'crate', 'vault', 'loot', 'bank', 'reward', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside crate cavity for bonus cash stacks, keycards, or glowing loot',
    top_stack: 'Top center of lid for stacking additional crates, briefcases, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mint_vault',
      options: ['mint_vault', 'bank_oak', 'black_ops_case']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crateWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.76,
      max: 1.16,
      step: 0.05
    },
    cashFillLevel: {
      type: 'select',
      group: 'structure',
      default: 'overflowing',
      options: ['overflowing', 'stacked', 'empty']
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.4,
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
      label: 'Mint Vault Cash Crate',
      values: { colorway: 'mint_vault', accentColor: '', crateWidth: 0.94, cashFillLevel: 'overflowing', openAmount: 0.4, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Crate',
      values: { colorway: 'bank_oak', accentColor: '', crateWidth: 0.76, cashFillLevel: 'empty', openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Bank Reserve Crate',
      values: { colorway: 'bank_oak', accentColor: '', crateWidth: 1.16, cashFillLevel: 'overflowing', openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Black-Ops Vault',
      values: { colorway: 'black_ops_case', accentColor: '#00E5FF', crateWidth: 0.96, cashFillLevel: 'stacked', openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Tactical Cash Case',
      values: { colorway: 'black_ops_case', accentColor: '#FF9E2C', crateWidth: 1.08, cashFillLevel: 'stacked', openAmount: 0.15, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'cash_bundle_stack',
    'gold_bullion_pallet',
    'bank_vault_keycard',
    'armored_money_briefcase'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mint_vault', 'bank_oak', 'black_ops_case'], 'mint_vault');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.76, 1.16, 0.94);
  const cashFillLevel = pick(options.cashFillLevel, ['overflowing', 'stacked', 'empty'], 'overflowing');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.4);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, crateWidth, cashFillLevel, openAmount, nightMode, scale: scaleVal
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
    mint_vault: {
      body: '#5E6B52', trim: '#3D454F', brass: '#D4A24C', liner: '#4A1F28',
      bill: '#4E9A51', band: '#E8D498', gold: '#F2B83B', led: '#00E5FF'
    },
    bank_oak: {
      body: '#8F5E34', trim: '#7D8996', brass: '#DFAD4B', liner: '#22314A',
      bill: '#54A258', band: '#C93B4B', gold: '#FFCA3A', led: '#FF9E2C'
    },
    black_ops_case: {
      body: '#343A42', trim: '#6B7785', brass: '#D4A24C', liner: '#232830',
      bill: '#48A868', band: '#F2B83B', gold: '#F0B429', led: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.mint_vault;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const baseW = crateWidth * S;
  const baseH = 0.42 * S;
  const baseD = 0.60 * S;
  const footH = 0.042 * S;
  const wallThick = 0.052 * S;
  const cavityDepth = baseH * 0.74;
  const cavityFloorY = footH + baseH - cavityDepth;
  const innerW = baseW - wallThick * 2 - 0.024 * S;
  const innerD = baseD - wallThick * 2 - 0.024 * S;
  const lidH = 0.11 * S;
  const archH = 0.065 * S;
  const lidWallThick = 0.032 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const bundleW = 0.165 * S;
  const bundleH = 0.052 * S;
  const bundleD = 0.088 * S;
  const rRivet = 0.011 * S;
  const rHandle = 0.048 * S;
  const rHinge = 0.018 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallThick, cavityDepth, cavityFloorY,
    innerW, innerD, lidH, archH, lidWallThick, lidHingeY, lidHingeZ,
    bundleW, bundleH, bundleD, rRivet, rHandle, rHinge
  });

  const bodyMicro = colorway === 'black_ops_case' ? 'panel_lines' : 'wood';
  const matBody = makeMat('mat_crate_body', 'wood_natural', {
    color: pal.body, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: bodyMicro, weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_crate_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.30, metalness: 0.55, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_crate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLiner = makeMat('mat_crate_liner', 'cloth_accent', {
    color: pal.liner, roughness: 0.88, metalness: 0.01,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matBill = makeMat('mat_cash_bill', 'cloth_accent', {
    color: pal.bill, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'cloth'
  });
  const matBand = makeMat('mat_cash_band', 'secondary_trim', {
    color: pal.band, roughness: 0.60, metalness: 0.04
  });
  const matGold = makeMat('mat_gold_bullion', 'metal_hardware', {
    color: pal.gold, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
  });
  const matLed = makeMat('mat_lock_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.4 : 0.2,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.2,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mint_vault;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_crate_body) matByName.mat_crate_body.color.set(p.body);
    if (matByName.mat_crate_trim) matByName.mat_crate_trim.color.set(p.trim);
    if (matByName.mat_crate_brass) matByName.mat_crate_brass.color.set(p.brass);
    if (matByName.mat_crate_liner) matByName.mat_crate_liner.color.set(p.liner);
    if (matByName.mat_cash_bill) matByName.mat_cash_bill.color.set(p.bill);
    if (matByName.mat_cash_band) matByName.mat_cash_band.color.set(p.band);
    if (matByName.mat_gold_bullion) matByName.mat_gold_bullion.color.set(p.gold);
    if (matByName.mat_lock_led) {
      matByName.mat_lock_led.color.set(lHex);
      setDayEmissive(matByName.mat_lock_led, lHex, 0.2);
      setNightEmissive(matByName.mat_lock_led, lHex, 1.4);
    }
  });

  // 1. Hollow Crate Base
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.cavityDepth, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('crate_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Interior plush lining pad
  const linerH = 0.016 * S;
  const linerGeo = makeRoundedBox(L.innerW, linerH, L.innerD, 0.005 * S, 1, 2.5);
  const linerMesh = markNamedPart(makeMesh('crate_interior_liner', linerGeo, matLiner));
  linerMesh.position.set(0, L.cavityFloorY + linerH * 0.5, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  // 2. Corner Feet, Bumper Armor, Rivets, Side Handles & Rear Hinges
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH, 0.115 * S, 0.012 * S, 2, 2.6));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.baseH + 0.014 * S, 0.056 * S, 0.010 * S, 2, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`crate_foot_${tag}`, footGeo, matTrim);
      foot.position.set(sx * (L.baseW * 0.5 - 0.058 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.058 * S));
      animGroup.add(foot);

      const corner = makeMesh(`crate_corner_${tag}`, cornerGeo, matTrim);
      corner.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.014 * S));
      animGroup.add(corner);

      for (const [ryIdx, ryFrac] of [[1, 0.22], [2, 0.80]]) {
        const rivet = makeMesh(`crate_rivet_${tag}_${ryIdx}`, rivetGeo, matBrass);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * ryFrac, sz * (L.baseD * 0.5 + 0.014 * S));
        animGroup.add(rivet);
      }
    }

    // Side reinforcement plates & heavy carry handles
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.10 * S, 0.15 * S, 0.005 * S, 1, 2.5));
    const handlePlate = makeMesh(`crate_handle_plate_${sx > 0 ? 'l' : 'r'}`, plateGeo, matTrim);
    handlePlate.position.set(sx * (L.baseW * 0.5 + 0.005 * S), L.footH + L.baseH * 0.54, 0);
    animGroup.add(handlePlate);
    plateGeo.dispose();

    const handleRing = markNamedPart(makeMesh(`crate_handle_${sx > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(L.rHandle, 0.011 * S, 8, 14), matBrass));
    handleRing.rotation.y = Math.PI * 0.5;
    handleRing.position.set(sx * (L.baseW * 0.5 + 0.018 * S), L.footH + L.baseH * 0.50, 0);
    animGroup.add(handleRing);
  }
  footGeo.dispose(); cornerGeo.dispose(); rivetGeo.dispose();

  // Front & back horizontal steel trim rails (inset cleanly between corner posts)
  const railSpanX = L.baseW - 0.095 * S;
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(railSpanX, 0.036 * S, 0.016 * S, 0.005 * S, 1, 2.6));
  for (const sz of [-1, 1]) {
    const zTag = sz > 0 ? 'f' : 'b';
    const topRail = makeMesh(`crate_rail_top_${zTag}`, railGeo, matTrim);
    topRail.position.set(0, L.footH + L.baseH - 0.032 * S, sz * (L.baseD * 0.5 + 0.004 * S));
    animGroup.add(topRail);

    const botRail = makeMesh(`crate_rail_bot_${zTag}`, railGeo, matTrim);
    botRail.position.set(0, L.footH + 0.038 * S, sz * (L.baseD * 0.5 + 0.004 * S));
    animGroup.add(botRail);
  }
  railGeo.dispose();

  // Rear heavy hinge barrels (back_34 detail)
  const hingeGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.088 * S, 10));
  hingeGeo.rotateZ(Math.PI * 0.5);
  for (const [hIdx, hx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const hinge = makeMesh(`crate_rear_hinge_${hIdx}`, hingeGeo, matBrass);
    hinge.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.010 * S);
    animGroup.add(hinge);
  }
  hingeGeo.dispose();

  // 3. Front Security Lock Plate, LED Status Bar & Brass Padlock
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.072 * S, 0.058 * S], [0.072 * S, 0.058 * S], [0.058 * S, -0.068 * S], [0, -0.094 * S], [-0.058 * S, -0.068 * S]],
    0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('crate_lock_plate', lockPlateGeo, matTrim));
  lockPlate.position.set(0, L.lidHingeY - 0.052 * S, L.baseD * 0.5 + 0.012 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const ledGeo = makeRoundedBox(0.068 * S, 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const lockLed = markNamedPart(makeMesh('crate_lock_led', ledGeo, matLed, false));
  lockLed.position.set(0, L.lidHingeY - 0.024 * S, L.baseD * 0.5 + 0.026 * S);
  animGroup.add(lockLed);
  ledGeo.dispose();

  const padlockBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.060 * S, 0.026 * S, 0.008 * S, 2, 2.5));
  const padlockBody = markNamedPart(makeMesh('crate_padlock_body', padlockBodyGeo, matBrass));
  padlockBody.position.set(0, L.lidHingeY - 0.092 * S, L.baseD * 0.5 + 0.032 * S);
  animGroup.add(padlockBody);
  padlockBodyGeo.dispose();

  const shackleGeo = new THREE.TorusGeometry(0.018 * S, 0.006 * S, 8, 12, Math.PI);
  const padlockShackle = makeMesh('crate_padlock_shackle', shackleGeo, matTrim);
  padlockShackle.position.set(0, L.lidHingeY - 0.064 * S, L.baseD * 0.5 + 0.032 * S);
  animGroup.add(padlockShackle);
  shackleGeo.dispose();

  // Front bank stencil decal (mounted below lock assembly)
  const matFrontStencil = makeCanvasDecal('mat_crate_front_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2428';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2C94C';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('$ CASH VAULT $', w * 0.5, h * 0.44, w - 32);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('RESERVE UNIT · 04-A', w * 0.5, h * 0.76, w - 36);
  }, { width: 256, height: 112, roughness: 0.42, metalness: 0.16 });

  mountSurfaceDecal('crate_front_stencil', baseMesh, matFrontStencil, [0.34 * S, 0.125 * S], {
    face: '+z',
    offsetUV: [0, -0.075 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 4. Interior Cash Stacks & Gold Bullion Hoard (Structure Knob)
  if (cashFillLevel !== 'empty') {
    const stackFloorY = L.cavityFloorY + linerH;
    const bundleGeo = makeRoundedBox(L.bundleW, L.bundleH, L.bundleD, 0.006 * S, 2, 2.4);
    const bandGeo = makeRoundedBox(L.bundleW * 0.28, L.bundleH + 0.006 * S, L.bundleD + 0.006 * S, 0.004 * S, 1, 2.6);

    const cols = Math.max(2, Math.min(4, Math.floor((L.innerW - 0.016 * S) / (L.bundleW + 0.014 * S))));
    const rows = Math.max(2, Math.min(3, Math.floor((L.innerD - 0.016 * S) / (L.bundleD + 0.016 * S))));
    const spanX = cols > 1 ? L.innerW - L.bundleW - 0.024 * S : 0;
    const spanZ = rows > 1 ? L.innerD - L.bundleD - 0.024 * S : 0;

    let stackIdx = 0;
    const tiers = cashFillLevel === 'overflowing' ? 3 : 2;
    for (let t = 0; t < tiers; t++) {
      const yCenter = stackFloorY + L.bundleH * (0.5 + t) + t * 0.002 * S;
      // Guarantee every tier stays strictly below closed hollow lid ceiling
      if (yCenter + L.bundleH * 0.5 > L.lidHingeY + L.lidH - L.lidWallThick - 0.016 * S) break;

      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          // Leave top-right corner open on tier 2+ for gold bullion bars
          if (cashFillLevel === 'overflowing' && t >= 2 && c === cols - 1 && r === 0) continue;
          stackIdx += 1;
          const bx = cols > 1 ? -spanX * 0.5 + (c / (cols - 1)) * spanX : 0;
          const bz = rows > 1 ? -spanZ * 0.5 + (r / (rows - 1)) * spanZ : 0;
          const yawJitter = (rand() - 0.5) * 0.07;

          const bundle = makeMesh(`cash_bundle_${stackIdx}`, bundleGeo, matBill);
          bundle.position.set(bx, yCenter, bz);
          bundle.rotation.y = yawJitter;
          animGroup.add(bundle);

          const band = makeMesh(`cash_band_${stackIdx}`, bandGeo, matBand);
          band.position.set(bx, yCenter, bz);
          band.rotation.y = yawJitter;
          animGroup.add(band);
        }
      }
    }

    // Gold bullion bars & hero angled cash stack in overflowing mode
    if (cashFillLevel === 'overflowing') {
      const barGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.032 * S, 0], [0.032 * S, 0], [0.022 * S, 0.034 * S], [-0.022 * S, 0.034 * S]],
        0.135 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
      ));
      const barBaseY = stackFloorY + L.bundleH * 2 + 0.004 * S;
      const rightX = spanX * 0.5 - 0.02 * S;
      const frontZ = -spanZ * 0.5 + 0.01 * S;
      for (const [gi, gxOff, gyOff, gYaw] of [[1, -0.034 * S, 0, 0.14], [2, 0.034 * S, 0, -0.08], [3, 0, 0.034 * S, 0.04]]) {
        const bar = markNamedPart(makeMesh(`gold_bullion_${gi}`, barGeo, matGold));
        bar.position.set(rightX + gxOff, barBaseY + gyOff, frontZ);
        bar.rotation.y = Math.PI * 0.5 + gYaw;
        animGroup.add(bar);
      }
      barGeo.dispose();

      // Hero top fanned cash bundle tucked safely inside vaulted lid arch
      const heroStackY = stackFloorY + L.bundleH * 3.42;
      if (heroStackY + L.bundleH * 0.55 <= L.lidHingeY + L.lidH + L.archH * 0.65 - L.lidWallThick) {
        const heroBundle = markNamedPart(makeMesh('cash_bundle_hero', bundleGeo, matBill));
        heroBundle.position.set(-0.08 * S, heroStackY, 0.03 * S);
        heroBundle.rotation.set(0.06, 0.34, -0.05);
        animGroup.add(heroBundle);

        const heroBand = makeMesh('cash_band_hero', bandGeo, matBand);
        heroBand.position.copy(heroBundle.position);
        heroBand.rotation.copy(heroBundle.rotation);
        animGroup.add(heroBand);
      }
    }

    bundleGeo.dispose();
    bandGeo.dispose();
  }

  // 5. Hinged Hollow Vaulted Lid (Zeroed Rest Pose + Preview Offset Sink)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 1.01, L.lidH, L.baseD, L.baseD * 1.01, L.archH, {
    hollow: true, wallThickness: L.lidWallThick
  });
  const lidMesh = markNamedPart(makeMesh('crate_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.066 * S, 0.070 * S, L.lidH + 0.014 * S, L.baseD + 0.022 * S, L.baseD + 0.026 * S, L.archH + 0.012 * S,
    { hollow: true, wallThickness: 0.024 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.baseW * 0.31], [2, L.baseW * 0.31]]) {
    const band = makeMesh(`crate_lid_band_${bIdx}`, lidBandGeo, matTrim);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.088 * S, 0.022 * S, 0.007 * S, 1, 2.8));
  const lidHasp = markNamedPart(makeMesh('crate_lid_hasp', haspGeo, matBrass));
  lidHasp.position.set(0, -0.010 * S, L.baseD + 0.016 * S);
  lidOffset.add(lidHasp);
  haspGeo.dispose();

  // Top-down lid emblem stencil decal
  const matTopStencil = makeCanvasDecal('mat_crate_top_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2428';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2C94C';
    ctx2d.font = 'bold 38px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('$ 100K RESERVE', w * 0.5, h * 0.5, w - 32);
  }, { width: 256, height: 112, roughness: 0.42, metalness: 0.16 });

  mountSurfaceDecal('crate_lid_stencil', lidMesh, matTopStencil, [0.36 * S, 0.15 * S], {
    face: '+y',
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: lidOffset
  });

  // 6. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + L.cavityDepth * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_cash_crate_body',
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