// Asset: spiked_tire_barricade | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Industrial-hazard spiked tire roadblock with bolted steel skids, rebar stakes, rear kick-braces, and warning beacon.
// Archetype: interactive_prop | Rig: static_diorama | Alignment: bottom-only

export const meta = {
  id: 'spiked_tire_barricade',
  name: 'Spiked Tire Barricade',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.2,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_obstacle', 'cover_barrier', 'hazard_blocker', 'customizable_colorway'],
  sceneTags: ['barricade', 'tire', 'spikes', 'roadblock', 'wasteland', 'debris', 'hazard', 'cover'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front hazard face (+Z) for impact VFX, road flares, or breach charges',
    snap_left: 'Left end rail connector for chaining barricades into a perimeter wall',
    snap_right: 'Right end rail connector for chaining barricades into a perimeter wall',
    top_stack: 'Top center beam mount for stacking warning signs, lanterns, or wire coils',
    slot_1: 'Left steel stake cap mount for auxiliary beacons or flags',
    slot_2: 'Right steel stake cap mount for auxiliary beacons or flags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'wasteland_hazard',
      options: ['wasteland_hazard', 'raider_crimson', 'military_drab']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barricadeWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.10,
      min: 1.60,
      max: 2.70,
      step: 0.10
    },
    tireColumns: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasWarningSign: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Wasteland Hazard Barricade',
      values: { colorway: 'wasteland_hazard', accentColor: '', barricadeWidth: 2.10, tireColumns: 3, hasWarningSign: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Twin-Stack Blocker',
      values: { colorway: 'military_drab', accentColor: '', barricadeWidth: 1.60, tireColumns: 2, hasWarningSign: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Raider Roadblock',
      values: { colorway: 'raider_crimson', accentColor: '', barricadeWidth: 2.70, tireColumns: 4, hasWarningSign: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Checkpoint Barricade',
      values: { colorway: 'wasteland_hazard', accentColor: '#FF9E2C', barricadeWidth: 2.20, tireColumns: 3, hasWarningSign: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Fortified Tire Wall',
      values: { colorway: 'military_drab', accentColor: '#FF3B6B', barricadeWidth: 2.40, tireColumns: 4, hasWarningSign: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'rusted_oil_drum_cluster',
    'concrete_jersey_barrier',
    'barbed_wire_coil_trap',
    'scrap_metal_watch_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['wasteland_hazard', 'raider_crimson', 'military_drab'], 'wasteland_hazard');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barricadeWidth = clamp(options.barricadeWidth, 1.60, 2.70, 2.10);
  const tireColumns = clampInt(options.tireColumns, 2, 4, 3);
  const hasWarningSign = options.hasWarningSign !== undefined ? Boolean(options.hasWarningSign) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, barricadeWidth, tireColumns, hasWarningSign, nightMode, scale: scaleVal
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
    wasteland_hazard: {
      rubber: '#2A2E36',
      paint: '#D99B26',
      iron: '#3A414A',
      steel: '#B8C4D0',
      wood: '#8C5E38',
      beacon: '#FF9E2C'
    },
    raider_crimson: {
      rubber: '#262930',
      paint: '#B83B44',
      iron: '#343840',
      steel: '#C4CCD6',
      wood: '#6E4726',
      beacon: '#FF3B6B'
    },
    military_drab: {
      rubber: '#2B3035',
      paint: '#56694A',
      iron: '#383F47',
      steel: '#AAB6C2',
      wood: '#7A5434',
      beacon: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.wasteland_hazard;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const spanW = barricadeWidth * S;
  const colSpacing = spanW / tireColumns;
  const rTire = Math.min(0.33 * S, colSpacing * 0.45);
  const rRim = rTire * 0.56;
  const tireH = Math.max(0.22 * S, rTire * 0.80);
  const skidH = 0.085 * S;
  const skidD = 0.11 * S;
  const frontSkidZ = rTire * 0.76;
  const rearSkidZ = -rTire * 1.32;
  const stackTopY = skidH + tireH * 2 - 0.010 * S;
  const beamH = 0.145 * S;
  const beamD = 0.105 * S;
  const beamY = skidH + tireH * 1.48;
  const beamZ = rTire + beamD * 0.42;
  const rearBraceY = skidH + tireH * 1.18;
  const rearBraceZ = -rTire - 0.045 * S;
  const rStake = 0.042 * S;
  const stakeH = stackTopY + 0.24 * S;
  const rSpike = 0.028 * S;
  const spikeLen = 0.34 * S;
  const signW = Math.min(0.68 * S, spanW * 0.36);
  const signH = 0.34 * S;

  const L = strictLayout({
    S, spanW, colSpacing, rTire, rRim, tireH, skidH, skidD,
    frontSkidZ, rearSkidZ, stackTopY, beamH, beamD, beamY, beamZ,
    rearBraceY, rearBraceZ, rStake, stakeH, rSpike, spikeLen, signW, signH,
    tireColumns, hasWarningSign
  });

  const smooth = roleProfile.smoothness || 2.5;
  const matRubber = makeMat('mat_tire_rubber', 'primary_surface', {
    color: pal.rubber, roughness: 0.84, metalness: 0.03,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matPaint = makeMat('mat_beam_paint', 'secondary_trim', {
    color: pal.paint, roughness: 0.54, metalness: 0.18,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matIron = makeMat('mat_dark_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_spike_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
    microTexture: true, microKind: 'metal'
  });
  const matWood = makeMat('mat_timber_fill', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#D4EEFA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.wasteland_hazard;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_tire_rubber) matByName.mat_tire_rubber.color.set(p.rubber);
    if (matByName.mat_beam_paint) matByName.mat_beam_paint.color.set(p.paint);
    if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
    if (matByName.mat_spike_steel) matByName.mat_spike_steel.color.set(p.steel);
    if (matByName.mat_timber_fill) matByName.mat_timber_fill.color.set(p.wood);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.22);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.65);
    }
  });

  // --- Base Steel Skids & Cross-Ties (Grounded on y = 0) ---
  const frontSkidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spanW + 0.10 * S, L.skidH, L.skidD, 0.014 * S, 1, smooth));
  const frontSkid = markNamedPart(makeMesh('base_skid_front', frontSkidGeo, matIron));
  frontSkid.position.set(0, L.skidH * 0.5, L.frontSkidZ);
  animGroup.add(frontSkid);

  const rearSkid = markNamedPart(makeMesh('base_skid_rear', frontSkidGeo, matIron));
  rearSkid.position.set(0, L.skidH * 0.5, L.rearSkidZ);
  animGroup.add(rearSkid);
  frontSkidGeo.dispose();

  const skidCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, L.skidH + 0.022 * S, L.skidD + 0.022 * S, 0.010 * S, 1, smooth));
  for (const sx of [-1, 1]) {
    for (const [tag, zPos] of [['f', L.frontSkidZ], ['r', L.rearSkidZ]]) {
      const cap = makeMesh(`skid_cap_${sx > 0 ? 'l' : 'r'}_${tag}`, skidCapGeo, matPaint);
      cap.position.set(sx * (L.spanW * 0.5 + 0.048 * S), (L.skidH + 0.022 * S) * 0.5, zPos);
      animGroup.add(cap);
    }
  }
  skidCapGeo.dispose();

  // --- Shared Tire, Rim, Lug, Stake & Spike Geometries ---
  const halfTH = L.tireH * 0.5;
  const tireProfile = [
    [0, -halfTH * 0.58],
    [L.rRim * 0.92, -halfTH * 0.58],
    [L.rRim, -halfTH * 0.88],
    [L.rTire * 0.84, -halfTH],
    [L.rTire * 0.98, -halfTH * 0.82],
    [L.rTire, -halfTH * 0.35],
    [L.rTire, halfTH * 0.35],
    [L.rTire * 0.98, halfTH * 0.82],
    [L.rTire * 0.84, halfTH],
    [L.rRim, halfTH * 0.88],
    [L.rRim * 0.92, halfTH * 0.58],
    [0, halfTH * 0.58]
  ];
  const tireGeo = makeLatheProfile(tireProfile, 16);

  const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -halfTH * 0.64],
    [L.rRim * 0.86, -halfTH * 0.64],
    [L.rRim * 0.94, -halfTH * 0.44],
    [L.rRim * 0.94, halfTH * 0.44],
    [L.rRim * 0.86, halfTH * 0.64],
    [0, halfTH * 0.64]
  ], 12));

  const lugGeo = makeRoundedBox(0.068 * S, L.tireH * 0.58, 0.042 * S, 0.008 * S, 1, 2.3);
  const stakeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rStake, 0],
    [L.rStake, L.stakeH - 0.11 * S],
    [L.rStake * 1.28, L.stakeH - 0.10 * S],
    [L.rStake * 1.28, L.stakeH - 0.065 * S],
    [L.rStake * 0.95, L.stakeH - 0.06 * S],
    [0, L.stakeH]
  ], 10));

  const tieDepth = L.frontSkidZ - L.rearSkidZ + L.skidD * 0.6;
  const tieMidZ = (L.frontSkidZ + L.rearSkidZ) * 0.5;
  const crossTieGeo = makeRoundedBox(0.14 * S, L.skidH * 0.86, tieDepth, 0.012 * S, 1, 2.4);

  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.08 * S, 0], [0.08 * S, 0], [0.05 * S, 0.12 * S], [-0.05 * S, 0.12 * S]],
    0.036 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));

  const colXs = [];
  for (let i = 0; i < L.tireColumns; i++) {
    const cx = -L.spanW * 0.5 + L.colSpacing * (i + 0.5);
    colXs.push(cx);

    const tie = makeMesh(`base_crosstie_${i + 1}`, crossTieGeo, matWood);
    tie.position.set(cx, L.skidH * 0.43, tieMidZ);
    animGroup.add(tie);

    for (let tier = 0; tier < 2; tier++) {
      const zJitter = tier === 1 ? (rand() - 0.5) * 0.035 * S : 0;
      const xJitter = tier === 1 ? (rand() - 0.5) * 0.025 * S : 0;
      const yaw = rand() * Math.PI * 2;
      const ty = L.skidH + L.tireH * (tier + 0.5) - (tier === 1 ? 0.010 * S : 0.004 * S);

      const tire = markNamedPart(makeMesh(`tire_col_${i + 1}_tier_${tier + 1}`, tireGeo, matRubber));
      tire.position.set(cx + xJitter, ty, zJitter);
      tire.rotation.y = yaw;
      animGroup.add(tire);

      const rim = makeMesh(`tire_rim_${i + 1}_tier_${tier + 1}`, rimGeo, tier === 1 ? matIron : matWood);
      rim.position.set(cx + xJitter, ty, zJitter);
      animGroup.add(rim);

      const lugCount = 6;
      for (let li = 0; li < lugCount; li++) {
        const ang = yaw + (li / lugCount) * Math.PI * 2;
        const lug = makeMesh(`tire_lug_${i + 1}_${tier + 1}_${li + 1}`, lugGeo, matRubber);
        lug.position.set(
          cx + xJitter + Math.sin(ang) * (L.rTire - 0.006 * S),
          ty,
          zJitter + Math.cos(ang) * (L.rTire - 0.006 * S)
        );
        lug.rotation.y = ang;
        animGroup.add(lug);
      }
    }

    const stake = markNamedPart(makeMesh(`rebar_stake_${i + 1}`, stakeGeo, matIron));
    stake.position.set(cx, L.skidH * 0.4, 0);
    animGroup.add(stake);

    // Steel binding strap wrapping around each tire stack
    const strapPts = [];
    const rStrap = L.rTire + 0.014 * S;
    for (let si = 0; si < 12; si++) {
      const a = (si / 12) * Math.PI * 2;
      strapPts.push([cx + Math.sin(a) * rStrap, L.skidH + L.tireH * 0.98, Math.cos(a) * rStrap]);
    }
    const strapGeo = makeTaperedTube(strapPts, 0.018 * S, {
      closed: true, profile: 'strap', aspect: 1.8, tubularSeg: 16, radialSeg: 6, normalHint: [0, 1, 0]
    });
    const strap = makeMesh(`tire_strap_${i + 1}`, strapGeo, matIron);
    animGroup.add(strap);
    strapGeo.dispose();

    // Rear diagonal steel kick-brace (strong back-3/4 detail)
    makeStrutBetween(
      `rear_kick_brace_${i + 1}`,
      [cx, L.skidH * 0.72, L.rearSkidZ],
      [cx, L.rearBraceY, L.rearBraceZ],
      [0.028 * S, 0.024 * S],
      matIron,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );

    const gusset = makeMesh(`rear_gusset_${i + 1}`, gussetGeo, matPaint);
    gusset.position.set(cx, L.skidH * 0.82, L.rearSkidZ);
    animGroup.add(gusset);
  }
  tireGeo.dispose(); rimGeo.dispose(); lugGeo.dispose(); stakeGeo.dispose(); crossTieGeo.dispose(); gussetGeo.dispose();

  // --- Front & Rear Structural Crossbeams ---
  const frontBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spanW + 0.14 * S, L.beamH, L.beamD, 0.015 * S, 1, smooth));
  const frontBeam = markNamedPart(makeMesh('barricade_front_beam', frontBeamGeo, matPaint));
  frontBeam.position.set(0, L.beamY, L.beamZ);
  animGroup.add(frontBeam);
  frontBeamGeo.dispose();

  const lowerRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spanW + 0.06 * S, 0.088 * S, 0.075 * S, 0.012 * S, 1, smooth));
  const lowerRail = markNamedPart(makeMesh('barricade_lower_rail', lowerRailGeo, matIron));
  lowerRail.position.set(0, L.skidH + L.tireH * 0.52, L.beamZ - 0.010 * S);
  animGroup.add(lowerRail);
  lowerRailGeo.dispose();

  const rearBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spanW + 0.04 * S, 0.115 * S, 0.085 * S, 0.012 * S, 1, smooth));
  const rearBeam = markNamedPart(makeMesh('barricade_rear_beam', rearBeamGeo, matIron));
  rearBeam.position.set(0, L.rearBraceY, L.rearBraceZ);
  animGroup.add(rearBeam);
  rearBeamGeo.dispose();

  // Heavy end-brackets tying front beam to outer stakes
  for (const [sideIdx, cx] of [[0, colXs[0]], [1, colXs[colXs.length - 1]]]) {
    makeStrutBetween(
      `beam_tie_front_${sideIdx + 1}`,
      [cx, L.beamY, 0],
      [cx, L.beamY, L.beamZ],
      0.026 * S,
      matIron,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      `beam_tie_rear_${sideIdx + 1}`,
      [cx, L.rearBraceY, 0],
      [cx, L.rearBraceY, L.rearBraceZ],
      0.024 * S,
      matIron,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // --- Forged Steel Spikes (Front Barrier Row + Lower Bumper Row + Crown Row) ---
  const spikeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rSpike * 1.48, 0],
    [L.rSpike * 1.48, 0.028 * S],
    [L.rSpike * 1.05, 0.036 * S],
    [L.rSpike * 0.72, L.spikeLen * 0.55],
    [0, L.spikeLen]
  ], 8));

  const shortSpikeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rSpike * 1.32, 0],
    [L.rSpike * 1.32, 0.024 * S],
    [L.rSpike * 0.90, 0.032 * S],
    [0, L.spikeLen * 0.68]
  ], 8));

  const boltGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);

  const frontSpikeCount = L.tireColumns * 2 + 1;
  for (let si = 0; si < frontSpikeCount; si++) {
    const u = frontSpikeCount > 1 ? si / (frontSpikeCount - 1) : 0.5;
    const sx = (u - 0.5) * (L.spanW - 0.08 * S);

    const upperSpike = makeMesh(`front_spike_upper_${si + 1}`, spikeGeo, matSteel);
    upperSpike.position.set(sx, L.beamY + 0.012 * S, L.beamZ + L.beamD * 0.36);
    upperSpike.rotation.set(Math.PI * 0.36 + (rand() - 0.5) * 0.06, 0, (rand() - 0.5) * 0.08);
    animGroup.add(upperSpike);

    if (si % 2 === 0) {
      const lowerSpike = makeMesh(`front_spike_lower_${si + 1}`, shortSpikeGeo, matSteel);
      lowerSpike.position.set(sx, L.skidH + L.tireH * 0.52, L.beamZ + 0.020 * S);
      lowerSpike.rotation.set(Math.PI * 0.44, 0, (rand() - 0.5) * 0.06);
      animGroup.add(lowerSpike);
    }

    const crownSpike = makeMesh(`crown_spike_${si + 1}`, shortSpikeGeo, matSteel);
    crownSpike.position.set(sx, L.beamY + L.beamH * 0.42, L.beamZ - 0.012 * S);
    crownSpike.rotation.set(0.22 + (rand() - 0.5) * 0.08, 0, (rand() - 0.5) * 0.14);
    animGroup.add(crownSpike);
  }

  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`beam_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matSteel);
      bolt.position.set(sx * (L.spanW * 0.5 + 0.02 * S), L.beamY + sy * (L.beamH * 0.28), L.beamZ + L.beamD * 0.52);
      animGroup.add(bolt);
    }
  }
  spikeGeo.dispose(); shortSpikeGeo.dispose();

  // --- Optional Asymmetric Hazard Warning Sign & Industrial Beacon Lamp ---
  if (L.hasWarningSign) {
    const signX = -L.spanW * 0.18;
    const signY = L.stackTopY + L.signH * 0.46;
    const signZ = L.beamZ - 0.025 * S;

    for (const [bi, bxOff] of [[1, -L.signW * 0.30], [2, L.signW * 0.30]]) {
      makeStrutBetween(
        `sign_post_${bi}`,
        [signX + bxOff, L.beamY, L.beamZ - 0.02 * S],
        [signX + bxOff, signY, signZ - 0.018 * S],
        0.018 * S,
        matIron,
        { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const signGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, 0.032 * S, 0.010 * S, 1, smooth));
    const signPlate = markNamedPart(makeMesh('hazard_sign_plate', signGeo, matIron));
    signPlate.position.set(signX, signY, signZ);
    signPlate.rotation.z = -0.045;
    animGroup.add(signPlate);
    signGeo.dispose();

    for (const rx of [-1, 1]) {
      for (const ry of [-1, 1]) {
        const rivet = makeMesh(`sign_rivet_${rx > 0 ? 'l' : 'r'}_${ry > 0 ? 't' : 'b'}`, boltGeo, matSteel);
        rivet.position.set(
          signX + rx * (L.signW * 0.42),
          signY + ry * (L.signH * 0.38),
          signZ + 0.018 * S
        );
        animGroup.add(rivet);
      }
    }

    const matHazardDecal = makeCanvasDecal('mat_hazard_stencil_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#E6A82E';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#1E2228';
      const stripeW = 42;
      for (let x = -h; x < w + h; x += stripeW * 2) {
        ctx2d.beginPath();
        ctx2d.moveTo(x, 0);
        ctx2d.lineTo(x + stripeW, 0);
        ctx2d.lineTo(x + stripeW - h * 0.65, h);
        ctx2d.lineTo(x - h * 0.65, h);
        ctx2d.closePath();
        ctx2d.fill();
      }
      ctx2d.fillStyle = '#1E2228';
      ctx2d.fillRect(44, 54, w - 88, h - 108);
      ctx2d.strokeStyle = '#F2C14E';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(52, 62, w - 104, h - 124);
      ctx2d.fillStyle = '#F7F3E8';
      ctx2d.font = 'bold 84px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('STOP', w * 0.5, h * 0.5 + 4, w - 140);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.08 });

    mountSurfaceDecal('hazard_sign_decal', signPlate, matHazardDecal, [L.signW * 0.88, L.signH * 0.84], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // --- Asymmetric Industrial Warning Beacon (Rightmost Stake Top) ---
  const beaconX = colXs[colXs.length - 1];
  const beaconBaseY = L.stakeH - 0.055 * S;
  const beaconBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.072 * S, 0],
    [0.072 * S, 0.038 * S],
    [0.058 * S, 0.055 * S],
    [0, 0.055 * S]
  ], 12));
  const beaconBase = markNamedPart(makeMesh('beacon_housing', beaconBaseGeo, matIron));
  beaconBase.position.set(beaconX, beaconBaseY, 0);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconCorePivot = markNamedPart(mountPivotAtLocal('beacon_core', animGroup, [beaconX, beaconBaseY + 0.052 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 24, spinAxis: 'y' }
  }));

  const beaconBulbGeo = makeLatheProfile([
    [0, 0],
    [0.032 * S, 0],
    [0.036 * S, 0.048 * S],
    [0.022 * S, 0.082 * S],
    [0, 0.090 * S]
  ], 10);
  const beaconBulb = makeMesh('beacon_filament', beaconBulbGeo, matBeaconCore, false);
  beaconCorePivot.add(beaconBulb);
  beaconBulbGeo.dispose();

  const beaconDomeGeo = makeLatheProfile([
    [0, 0.004 * S],
    [0.054 * S, 0.004 * S],
    [0.054 * S, 0.075 * S],
    [0.040 * S, 0.115 * S],
    [0, 0.128 * S]
  ], 14);
  const beaconDome = markNamedPart(makeMesh('beacon_lens', beaconDomeGeo, matGlass, false));
  beaconDome.position.set(beaconX, beaconBaseY + 0.048 * S, 0);
  animGroup.add(beaconDome);
  beaconDomeGeo.dispose();
  boltGeo.dispose();

  // --- Standard Sockets & Colliders ---
  addSocket('front_entry', animGroup, [0, L.beamY, L.beamZ + L.spikeLen * 0.9], [0, 0, 0], {
    accepts: ['vfx_impact', 'prop_small']
  });
  addSocket('snap_left', animGroup, [L.spanW * 0.5 + 0.07 * S, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });
  addSocket('snap_right', animGroup, [-L.spanW * 0.5 - 0.07 * S, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.stackTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [colXs[0], L.stakeH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [colXs[colXs.length - 1], L.stakeH + 0.12 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_barricade_main',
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