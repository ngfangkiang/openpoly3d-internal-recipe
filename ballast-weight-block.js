// Asset: ballast_weight_block | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Heavy industrial concrete-and-steel counterweight ballast block with forklift skids,
// interlocking stack tiers, forged lifting shackles, recessed stencil bays, and hazard beacon.

export const meta = {
  id: 'ballast_weight_block',
  name: 'Ballast Weight Block',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'stackable_surface', 'industrial_counterweight', 'customizable_colorway'],
  sceneTags: ['industrial', 'construction', 'ballast', 'weight', 'counterweight', 'concrete', 'hazard', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top interlocking crown recess for stacking additional blocks, crates, or beacons',
    slot_1: 'Left forged lifting lug eye anchor for crane hooks or sling chains',
    slot_2: 'Right forged lifting lug eye anchor for crane hooks or sling chains'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_concrete',
      options: ['hazard_concrete', 'maritime_cast', 'tactical_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    blockWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.10,
      min: 0.80,
      max: 1.50,
      step: 0.05
    },
    tierCount: {
      type: 'number',
      group: 'structure',
      default: 1,
      min: 1,
      max: 2,
      step: 1
    },
    hasLiftingShackles: {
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
      label: 'Hazard Concrete 2.5T Block',
      values: { colorway: 'hazard_concrete', accentColor: '', blockWidth: 1.10, tierCount: 1, hasLiftingShackles: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Maritime Ballast',
      values: { colorway: 'maritime_cast', accentColor: '', blockWidth: 0.80, tierCount: 1, hasLiftingShackles: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Double-Stack Crane Counterweight',
      values: { colorway: 'hazard_concrete', accentColor: '', blockWidth: 1.45, tierCount: 2, hasLiftingShackles: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Site Tactical Ballast',
      values: { colorway: 'tactical_olive', accentColor: '#FF9E2C', blockWidth: 1.15, tierCount: 1, hasLiftingShackles: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Twin-Tier Pier Anchor',
      values: { colorway: 'maritime_cast', accentColor: '#00E5FF', blockWidth: 1.30, tierCount: 2, hasLiftingShackles: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'steel_barrier_barricade',
    'heavy_chain_hoist_hook',
    'industrial_cable_reel',
    'construction_hazard_cone'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_concrete', 'maritime_cast', 'tactical_olive'], 'hazard_concrete');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const blockWidth = clamp(options.blockWidth, 0.80, 1.50, 1.10);
  const tierCount = clampInt(options.tierCount, 1, 2, 1);
  const hasLiftingShackles = options.hasLiftingShackles !== undefined ? Boolean(options.hasLiftingShackles) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, blockWidth, tierCount, hasLiftingShackles, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    hazard_concrete: {
      concrete: '#7D848F',
      steel: '#E5A924',
      iron: '#363D47',
      brass: '#C99B42',
      rubber: '#262B32',
      beacon: '#FF9E2C',
      stripeBg: '#E5A924',
      stripeInk: '#22262C'
    },
    maritime_cast: {
      concrete: '#697482',
      steel: '#C9463B',
      iron: '#2E3642',
      brass: '#D4A84E',
      rubber: '#232830',
      beacon: '#00E5FF',
      stripeBg: '#D9534F',
      stripeInk: '#F4F6F8'
    },
    tactical_olive: {
      concrete: '#6A6E62',
      steel: '#5A6949',
      iron: '#323836',
      brass: '#C49A45',
      rubber: '#242724',
      beacon: '#FF9E2C',
      stripeBg: '#D9A738',
      stripeInk: '#232722'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_concrete;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const baseW = blockWidth * S;
  const baseD = 0.68 * S;
  const skidH = 0.105 * S;
  const skidW = 0.21 * S;
  const skidX = Math.max(0.22 * S, baseW * 0.5 - 0.145 * S);
  const tierH = 0.56 * S;
  const tierGap = 0.022 * S;
  const upperW = baseW * 0.91;
  const upperD = baseD * 0.90;
  const crownH = 0.068 * S;
  const rBevel = 0.032 * S;
  const bodyBottomY = skidH - 0.010 * S;
  const tier1TopY = bodyBottomY + tierH;
  const topDeckY = tierCount === 2 ? tier1TopY + tierGap + tierH * 0.86 : tier1TopY;
  const crownTopY = topDeckY + crownH - 0.014 * S;
  const lugX = (tierCount === 2 ? upperW : baseW) * 0.27;
  const lugEyeY = crownTopY + 0.068 * S;
  const bayW = baseW * 0.56;
  const bayH = tierH * 0.56;
  const bayD = 0.044 * S;
  const bayRecessD = 0.020 * S;
  const rBolt = 0.013 * S;
  const rShackle = 0.056 * S;
  const rPin = 0.014 * S;
  const rBeacon = 0.038 * S;
  const totalH = crownTopY + (hasLiftingShackles ? 0.145 * S : 0.078 * S);

  const L = strictLayout({
    S, baseW, baseD, skidH, skidW, skidX, tierH, tierGap, upperW, upperD, crownH, rBevel,
    bodyBottomY, tier1TopY, topDeckY, crownTopY, lugX, lugEyeY,
    bayW, bayH, bayD, bayRecessD, rBolt, rShackle, rPin, rBeacon, totalH,
    tierCount, hasLiftingShackles
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.25, 2.65, 2.48);
  const matConcrete = makeMat('mat_ballast_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.03,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_ballast_steel', 'secondary_trim', {
    color: pal.steel, roughness: 0.44, metalness: 0.24, hdrMetalness: 0.52,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matIron = makeMat('mat_ballast_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_ballast_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_ballast_rubber', 'primary_surface', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matBeacon = makeMat('mat_ballast_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.12, metalness: 0.14,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.16,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_concrete;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_ballast_concrete) matByName.mat_ballast_concrete.color.set(p.concrete);
    if (matByName.mat_ballast_steel) matByName.mat_ballast_steel.color.set(p.steel);
    if (matByName.mat_ballast_iron) matByName.mat_ballast_iron.color.set(p.iron);
    if (matByName.mat_ballast_brass) matByName.mat_ballast_brass.color.set(p.brass);
    if (matByName.mat_ballast_rubber) matByName.mat_ballast_rubber.color.set(p.rubber);
    if (matByName.mat_ballast_beacon) {
      matByName.mat_ballast_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_ballast_beacon, bHex, 0.16);
      setNightEmissive(matByName.mat_ballast_beacon, bHex, 1.45);
    }
  });

  // 1. Forklift skid rails & under-chassis cross-braces
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.baseD + 0.036 * S, 0.016 * S, {
    segments: 2, smoothness: smoothVal
  }));
  const skidFootPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW * 0.86, 0.022 * S, 0.12 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const skid = markNamedPart(makeMesh(`ballast_skid_${tag}`, skidGeo, matIron));
    skid.position.set(sx * L.skidX, L.skidH * 0.5, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const pad = makeMesh(`ballast_skid_pad_${tag}_${sz > 0 ? 'f' : 'b'}`, skidFootPadGeo, matRubber);
      pad.position.set(sx * L.skidX, 0.011 * S, sz * (L.baseD * 0.5 - 0.055 * S));
      animGroup.add(pad);
    }
  }
  skidGeo.dispose();
  skidFootPadGeo.dispose();

  for (const [ci, cz] of [[1, -L.baseD * 0.28], [2, L.baseD * 0.28]]) {
    makeStrutBetween(
      `skid_crossbar_${ci}`,
      [-L.skidX, L.skidH * 0.72, cz],
      [L.skidX, L.skidH * 0.72, cz],
      [0.018 * S, 0.018 * S],
      matIron,
      { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // 2. Primary monolithic ballast core (Tier 1)
  const coreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.tierH, L.baseD, L.rBevel, {
    segments: 2, smoothness: smoothVal, taper: 0.94, taperAnchor: 'bottom'
  }));
  const coreMesh = markNamedPart(makeMesh('ballast_core_tier1', coreGeo, matConcrete));
  coreMesh.position.set(0, L.bodyBottomY + L.tierH * 0.5, 0);
  animGroup.add(coreMesh);
  coreGeo.dispose();

  // 3. Corner steel armor guards, rubber shock bumpers & chunky hex bolts
  const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.tierH * 0.92, 0.088 * S, 0.014 * S, {
    segments: 2, smoothness: smoothVal
  }));
  const bumperGeo = makeRoundedBox(0.064 * S, L.tierH * 0.62, 0.028 * S, 0.010 * S, 1, 2.4);
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.024 * S, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const gx = sx * (L.baseW * 0.5 - 0.032 * S);
      const gz = sz * (L.baseD * 0.5 - 0.032 * S);
      const gy = L.bodyBottomY + L.tierH * 0.5;
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;

      const guard = makeMesh(`corner_guard_${tag}`, guardGeo, matSteel);
      guard.position.set(gx, gy, gz);
      animGroup.add(guard);

      const bumper = makeMesh(`corner_bumper_${tag}`, bumperGeo, matRubber);
      bumper.position.set(gx, gy, sz * (L.baseD * 0.5 + 0.016 * S));
      animGroup.add(bumper);

      for (const [bi, byFrac] of [[1, 0.22], [2, 0.78]]) {
        const bolt = makeMesh(`corner_bolt_${tag}_${bi}`, boltGeo, matBrass);
        bolt.rotation.x = Math.PI * 0.5;
        bolt.position.set(gx, L.bodyBottomY + L.tierH * byFrac, sz * (L.baseD * 0.5 + 0.020 * S));
        animGroup.add(bolt);
      }
    }
  }
  guardGeo.dispose();
  bumperGeo.dispose();

  // 4. Side reinforcement ribs & tie-down bars (+X / -X faces)
  const ribPts = [
    [-0.034 * S, -L.tierH * 0.38],
    [0.034 * S, -L.tierH * 0.38],
    [0.024 * S, L.tierH * 0.38],
    [-0.024 * S, L.tierH * 0.38]
  ];
  const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribPts, 0.032 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    for (const [ri, rz] of [[1, -L.baseD * 0.21], [2, L.baseD * 0.21]]) {
      const rib = makeMesh(`side_rib_${tag}_${ri}`, ribGeo, matIron);
      rib.position.set(sx * (L.baseW * 0.5 - 0.006 * S), L.bodyBottomY + L.tierH * 0.5, rz);
      animGroup.add(rib);
    }
    makeStrutBetween(
      `side_tie_bar_${tag}`,
      [sx * (L.baseW * 0.5 + 0.014 * S), L.bodyBottomY + L.tierH * 0.5, -L.baseD * 0.21],
      [sx * (L.baseW * 0.5 + 0.014 * S), L.bodyBottomY + L.tierH * 0.5, L.baseD * 0.21],
      [0.014 * S, 0.014 * S],
      matBrass,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
  }
  ribGeo.dispose();

  // 5. Front & Rear recessed stencil bays + 512px industrial weight decals
  const bayFrontGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.034 * S, L.bayRecessD, 0.010 * S, { upAxis: '+z' });
  const bayFront = markNamedPart(makeMesh('ballast_front_bay', bayFrontGeo, matIron));
  bayFront.position.set(0, L.bodyBottomY + L.tierH * 0.52, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(bayFront);
  bayFrontGeo.dispose();

  const bayRearGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.034 * S, L.bayRecessD, 0.010 * S, { upAxis: '-z' });
  const bayRear = markNamedPart(makeMesh('ballast_rear_bay', bayRearGeo, matIron));
  bayRear.position.set(0, L.bodyBottomY + L.tierH * 0.52, -(L.baseD * 0.5 + 0.008 * S));
  animGroup.add(bayRear);
  bayRearGeo.dispose();

  const massKg = Math.round(blockWidth * 2250 * tierCount * scaleVal / 50) * 50;
  const drawHazardStencil = (ctx2d, w, h, isFront) => {
    ctx2d.fillStyle = '#2B313A';
    ctx2d.fillRect(0, 0, w, h);

    // Top & bottom hazard stripes
    const stripeH = Math.round(h * 0.18);
    ctx2d.fillStyle = pal.stripeBg;
    ctx2d.fillRect(0, 0, w, stripeH);
    ctx2d.fillRect(0, h - stripeH, w, stripeH);
    ctx2d.fillStyle = pal.stripeInk;
    for (let x = -h; x < w + h; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 24, 0);
      ctx2d.lineTo(x + 6, stripeH);
      ctx2d.lineTo(x - 18, stripeH);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.beginPath();
      ctx2d.moveTo(x, h - stripeH);
      ctx2d.lineTo(x + 24, h - stripeH);
      ctx2d.lineTo(x + 6, h);
      ctx2d.lineTo(x - 18, h);
      ctx2d.closePath();
      ctx2d.fill();
    }

    ctx2d.strokeStyle = pal.stripeBg;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, stripeH + 8, w - 20, h - stripeH * 2 - 16);

    ctx2d.fillStyle = '#F3F6FA';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    if (isFront) {
      ctx2d.font = 'bold 74px monospace';
      ctx2d.fillText(`${massKg} KG`, w * 0.5, h * 0.44, w - 56);
      ctx2d.fillStyle = pal.stripeBg;
      ctx2d.font = 'bold 26px monospace';
      ctx2d.fillText('HEAVY BALLAST · LIFT VERTICAL', w * 0.5, h * 0.68, w - 56);
    } else {
      // Rear center-of-gravity crosshair + spec text
      const cx = w * 0.24;
      const cy = h * 0.5;
      const rCog = 34;
      ctx2d.strokeStyle = '#F3F6FA';
      ctx2d.lineWidth = 5;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rCog, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = pal.stripeBg;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.arc(cx, cy, rCog - 2, 0, Math.PI * 0.5);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.arc(cx, cy, rCog - 2, Math.PI, Math.PI * 1.5);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.fillStyle = '#F3F6FA';
      ctx2d.font = 'bold 42px monospace';
      ctx2d.fillText(`CLASS-${tierCount}T`, w * 0.64, h * 0.42, w * 0.56);
      ctx2d.fillStyle = pal.stripeBg;
      ctx2d.font = 'bold 24px monospace';
      ctx2d.fillText('OP3D-BW04 · DO NOT DROP', w * 0.64, h * 0.64, w * 0.56);
    }
  };

  const matFrontDecal = makeCanvasDecal('mat_ballast_stencil_front', (c, w, h) => drawHazardStencil(c, w, h, true), {
    width: 512, height: 256, roughness: 0.52, metalness: 0.08
  });
  mountSurfaceDecal('ballast_front_stencil', bayFront, matFrontDecal, [L.bayW - 0.078 * S, L.bayH - 0.076 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: L.bayRecessD,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRearDecal = makeCanvasDecal('mat_ballast_stencil_rear', (c, w, h) => drawHazardStencil(c, w, h, false), {
    width: 512, height: 256, roughness: 0.52, metalness: 0.08
  });
  mountSurfaceDecal('ballast_rear_stencil', bayRear, matRearDecal, [L.bayW - 0.078 * S, L.bayH - 0.076 * S], {
    face: '-z',
    insideRecess: true,
    recessDepth: L.bayRecessD,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Optional Tier 2 interlocking counterweight slab + vertical tie-rods
  if (tierCount === 2) {
    const seamPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.upperW + 0.024 * S, L.tierGap + 0.020 * S, L.upperD + 0.024 * S, 0.008 * S, 1, 2.6));
    const seamPlate = markNamedPart(makeMesh('ballast_tier_interlock', seamPlateGeo, matIron));
    seamPlate.position.set(0, L.tier1TopY + L.tierGap * 0.5, 0);
    animGroup.add(seamPlate);
    seamPlateGeo.dispose();

    const upperH = L.tierH * 0.86;
    const upperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.upperW, upperH, L.upperD, L.rBevel * 0.9, {
      segments: 2, smoothness: smoothVal, taper: 0.95, taperAnchor: 'bottom'
    }));
    const upperMesh = markNamedPart(makeMesh('ballast_core_tier2', upperGeo, matConcrete));
    upperMesh.position.set(0, L.tier1TopY + L.tierGap + upperH * 0.5, 0);
    animGroup.add(upperMesh);
    upperGeo.dispose();

    const upGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, upperH * 0.88, 0.074 * S, 0.012 * S, 1, smoothVal));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const ug = makeMesh(`tier2_guard_${tag}`, upGuardGeo, matSteel);
        ug.position.set(sx * (L.upperW * 0.5 - 0.028 * S), L.tier1TopY + L.tierGap + upperH * 0.5, sz * (L.upperD * 0.5 - 0.028 * S));
        animGroup.add(ug);
      }
      makeStrutBetween(
        `tier_tension_rod_${sx > 0 ? 'l' : 'r'}`,
        [sx * (L.upperW * 0.5 + 0.010 * S), L.tier1TopY - 0.10 * S, 0],
        [sx * (L.upperW * 0.5 + 0.010 * S), L.topDeckY - 0.08 * S, 0],
        [0.015 * S, 0.015 * S],
        matBrass,
        { embed: 0.020 * S, radialSeg: 8, parent: animGroup }
      );
    }
    upGuardGeo.dispose();
  }

  // 7. Top interlocking crown recess collar (top-down detail)
  const topW = tierCount === 2 ? L.upperW : L.baseW;
  const topD = tierCount === 2 ? L.upperD : L.baseD;
  const crownGeo = makeRecessedPanel(topW * 0.82, L.crownH, topD * 0.78, 0.062 * S, L.crownH * 0.65, 0.012 * S, { upAxis: '+y' });
  const crownMesh = markNamedPart(makeMesh('ballast_top_crown', crownGeo, matSteel));
  crownMesh.position.set(0, L.topDeckY + L.crownH * 0.5 - 0.014 * S, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  // 8. Forged lifting lugs & heavy D-ring shackles (structure toggle)
  if (hasLiftingShackles) {
    const lugPts = [
      [-0.056 * S, 0],
      [0.056 * S, 0],
      [0.042 * S, 0.092 * S],
      [0.018 * S, 0.112 * S],
      [-0.018 * S, 0.112 * S],
      [-0.042 * S, 0.092 * S]
    ];
    const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lugPts, 0.032 * S, 0.008 * S, {
      axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1
    }));
    const lugBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.024 * S, 0.11 * S, 0.008 * S, 1, 2.8));
    const shackleGeo = new THREE.TorusGeometry(L.rShackle, 0.015 * S, 8, 16);
    const pinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, 0.088 * S, 10);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const lx = sx * L.lugX;

      const lugBase = makeMesh(`lifting_lug_plate_${tag}`, lugBaseGeo, matIron);
      lugBase.position.set(lx, L.crownTopY - 0.002 * S, 0);
      animGroup.add(lugBase);

      const lug = markNamedPart(makeMesh(`lifting_lug_${tag}`, lugGeo, matIron));
      lug.position.set(lx, L.crownTopY - 0.012 * S, 0);
      animGroup.add(lug);

      const pin = makeMesh(`shackle_pin_${tag}`, pinGeo, matBrass);
      pin.rotation.x = Math.PI * 0.5;
      pin.position.set(lx, L.lugEyeY, 0);
      animGroup.add(pin);

      const shackle = markNamedPart(makeMesh(`lifting_shackle_${tag}`, shackleGeo, matIron));
      shackle.rotation.y = Math.PI * 0.5;
      shackle.position.set(lx, L.lugEyeY + L.rShackle * 0.58, 0);
      animGroup.add(shackle);

      for (const sz of [-1, 1]) {
        const lBolt = makeMesh(`lug_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
        lBolt.position.set(lx + sx * 0.048 * S, L.crownTopY + 0.012 * S, sz * 0.032 * S);
        animGroup.add(lBolt);
      }
    }
    lugGeo.dispose();
    lugBaseGeo.dispose();
    shackleGeo.dispose();
    pinGeo.dispose();
  }
  boltGeo.dispose();

  // 9. Asymmetric corner solar/LED hazard beacon (focal affordance & night glow)
  const beaconX = -(topW * 0.36);
  const beaconZ = topD * 0.28;
  const beaconBaseGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(L.rBeacon * 1.18, L.rBeacon * 1.32, 0.034 * S, 12));
  const beaconBase = markNamedPart(makeMesh('hazard_beacon_base', beaconBaseGeo, matIron));
  beaconBase.position.set(beaconX, L.crownTopY + 0.006 * S, beaconZ);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconLensGeo = new THREE.CylinderGeometry(L.rBeacon * 0.86, L.rBeacon * 0.96, 0.056 * S, 12);
  const beaconLens = markNamedPart(makeMesh('hazard_beacon_lens', beaconLensGeo, matBeacon, false));
  beaconLens.position.set(beaconX, L.crownTopY + 0.046 * S, beaconZ);
  animGroup.add(beaconLens);
  beaconLensGeo.dispose();

  const beaconCapGeo = new THREE.CylinderGeometry(L.rBeacon * 0.92, L.rBeacon * 0.92, 0.012 * S, 12);
  const beaconCap = makeMesh('hazard_beacon_cap', beaconCapGeo, matIron);
  beaconCap.position.set(beaconX, L.crownTopY + 0.076 * S, beaconZ);
  animGroup.add(beaconCap);
  beaconCapGeo.dispose();

  const cageGeo = new THREE.TorusGeometry(L.rBeacon * 1.05, 0.005 * S, 6, 14, Math.PI);
  for (const [ci, rotY] of [[1, 0], [2, Math.PI * 0.5]]) {
    const cage = makeMesh(`hazard_beacon_cage_${ci}`, cageGeo, matBrass);
    cage.rotation.y = rotY;
    cage.position.set(beaconX, L.crownTopY + 0.022 * S, beaconZ);
    animGroup.add(cage);
  }
  cageGeo.dispose();

  // 10. Sockets & analytical collider
  addSocket('top_stack', animGroup, [0, L.crownTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.lugX, L.lugEyeY, 0], [0, 0, 0], {
    accepts: ['tool', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [L.lugX, L.lugEyeY, 0], [0, 0, 0], {
    accepts: ['tool', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_ballast_block',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}