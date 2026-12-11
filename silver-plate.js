// Asset: silver_plate | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Ornate stylized silver charger/banquet plate with turned foot, rim pearls, optional handles, and table setting.
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'silver_plate',
  name: 'Silver Plate',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'tableware_platter', 'stackable_surface', 'customizable_colorway'],
  sceneTags: ['silver', 'plate', 'platter', 'tableware', 'banquet', 'food', 'dining', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Primary pickup grip anchor at the center of the silver plate',
    top_stack: 'Center well surface for placing plated dishes, goblets, or serving cloches'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_silver',
      options: ['royal_silver', 'antique_pewter', 'gilded_banquet']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plateDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.38,
      min: 0.28,
      max: 0.48,
      step: 0.02
    },
    hasOrnateHandles: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTableSetting: {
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
      min: 0.80,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Silver Charger',
      values: { colorway: 'royal_silver', accentColor: '', plateDiameter: 0.38, hasOrnateHandles: true, hasTableSetting: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Simple Pewter Side Plate',
      values: { colorway: 'antique_pewter', accentColor: '', plateDiameter: 0.28, hasOrnateHandles: false, hasTableSetting: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Gilded Banquet Platter',
      values: { colorway: 'gilded_banquet', accentColor: '', plateDiameter: 0.48, hasOrnateHandles: true, hasTableSetting: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Moonlit Silver Service',
      values: { colorway: 'royal_silver', accentColor: '#00E5FF', plateDiameter: 0.40, hasOrnateHandles: true, hasTableSetting: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Empty Handled Serving Tray',
      values: { colorway: 'gilded_banquet', accentColor: '#FF9E2C', plateDiameter: 0.42, hasOrnateHandles: true, hasTableSetting: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'silver_goblet',
    'ornate_serving_cloche',
    'silver_cutlery_set',
    'roasted_banquet_platter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_silver', 'antique_pewter', 'gilded_banquet'], 'royal_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plateDiameter = clamp(options.plateDiameter, 0.28, 0.48, 0.38);
  const hasOrnateHandles = options.hasOrnateHandles !== undefined ? Boolean(options.hasOrnateHandles) : true;
  const hasTableSetting = options.hasTableSetting !== undefined ? Boolean(options.hasTableSetting) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, plateDiameter, hasOrnateHandles, hasTableSetting, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity: colorway === 'gilded_banquet' ? 'legendary' : colorway === 'royal_silver' ? 'epic' : 'rare'
  });

  const PALETTES = {
    royal_silver: {
      silver: '#D6DEE6', well: '#C0CBD6', trim: '#E5ECF2', foot: '#545E6B',
      napkin: '#FFF6E5', ring: '#D4A24C', wax: '#C93B4B', gem: '#2F6FD6', ink: '#4A5568'
    },
    antique_pewter: {
      silver: '#9FA9B5', well: '#88929E', trim: '#BAC4CF', foot: '#3E454F',
      napkin: '#E9DFCE', ring: '#9C7E48', wax: '#8C3B3B', gem: '#FF9E2C', ink: '#3A414A'
    },
    gilded_banquet: {
      silver: '#DFE4E8', well: '#C8CFD6', trim: '#E0B24C', foot: '#5A4A3A',
      napkin: '#9E2A3B', ring: '#F0C454', wax: '#D4A24C', gem: '#FF3B6B', ink: '#6B4E24'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_silver;
  const gemHex = resolveHex(accentColor, pal.gem);

  const rOuter = plateDiameter * 0.5 * S;
  const rWell = rOuter * 0.62;
  const rFoot = rOuter * 0.56;
  const rRimMid = (rWell * 1.06 + rOuter * 0.92) * 0.5;
  const wellTopY = 0.024 * S;
  const inlayTopY = 0.029 * S;
  const rimInnerY = 0.041 * S;
  const rimOuterY = 0.056 * S;
  const rimMidY = (rimInnerY + 0.052 * S) * 0.5;
  const rimSlopeRad = Math.atan2(0.052 * S - rimInnerY, rOuter * 0.92 - rWell * 1.06);
  const rPearl = 0.0085 * S;

  const L = strictLayout({
    S, rOuter, rWell, rFoot, rRimMid, wellTopY, inlayTopY,
    rimInnerY, rimOuterY, rimMidY, rimSlopeRad, rPearl,
    hasOrnateHandles, hasTableSetting
  });

  const matSilver = makeMat('mat_plate_silver', 'primary_surface', {
    color: pal.silver, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92,
    weathering: roleProfile.weatheringPreset
  });
  const matWell = makeMat('mat_plate_well', 'secondary_trim', {
    color: pal.well, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.84
  });
  const matTrim = makeMat('mat_plate_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matFoot = makeMat('mat_plate_foot', 'metal_hardware', {
    color: pal.foot, roughness: 0.54, metalness: 0.38, hdrMetalness: 0.68
  });
  const matNapkin = makeMat('mat_plate_napkin', 'cloth_accent', {
    color: pal.napkin, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matRing = makeMat('mat_plate_napkin_ring', 'metal_hardware', {
    color: pal.ring, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWax = makeMat('mat_plate_wax', 'organic_skin', {
    color: pal.wax, roughness: 0.52, metalness: 0.04
  });
  const matGem = makeMat('mat_plate_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_silver;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_plate_silver) matByName.mat_plate_silver.color.set(p.silver);
    if (matByName.mat_plate_well) matByName.mat_plate_well.color.set(p.well);
    if (matByName.mat_plate_trim) matByName.mat_plate_trim.color.set(p.trim);
    if (matByName.mat_plate_foot) matByName.mat_plate_foot.color.set(p.foot);
    if (matByName.mat_plate_napkin) matByName.mat_plate_napkin.color.set(p.napkin);
    if (matByName.mat_plate_napkin_ring) matByName.mat_plate_napkin_ring.color.set(p.ring);
    if (matByName.mat_plate_wax) matByName.mat_plate_wax.color.set(p.wax);
    if (matByName.mat_plate_gem) {
      matByName.mat_plate_gem.color.set(gHex);
      setDayEmissive(matByName.mat_plate_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_plate_gem, gHex, 1.35);
    }
  });

  // Primary silhouette: watertight sculpted silver plate body
  const plateGeo = makeLatheProfile([
    [0, 0.010 * S],
    [L.rFoot * 0.88, 0.010 * S],
    [L.rFoot * 0.94, 0.003 * S],
    [L.rFoot * 1.02, 0.003 * S],
    [L.rFoot * 1.07, 0.015 * S],
    [L.rOuter * 0.82, 0.025 * S],
    [L.rOuter * 0.97, 0.043 * S],
    [L.rOuter, 0.050 * S],
    [L.rOuter * 0.99, L.rimOuterY],
    [L.rOuter * 0.955, L.rimOuterY + 0.001 * S],
    [L.rOuter * 0.92, 0.052 * S],
    [L.rWell * 1.06, L.rimInnerY],
    [L.rWell * 1.01, 0.036 * S],
    [L.rWell * 0.95, L.wellTopY + 0.001 * S],
    [0, L.wellTopY]
  ], 32);
  const plateMesh = markNamedPart(makeMesh('plate_body', plateGeo, matSilver));
  animGroup.add(plateMesh);
  plateGeo.dispose();

  // Secondary base foot ring (patinated pewter contrast)
  const footGeo = makeLatheProfile([
    [L.rFoot * 0.90, 0.0],
    [L.rFoot * 1.03, 0.0],
    [L.rFoot * 1.05, 0.009 * S],
    [L.rFoot * 0.92, 0.009 * S],
    [L.rFoot * 0.90, 0.0]
  ], 28);
  animGroup.add(markNamedPart(makeMesh('plate_foot_ring', footGeo, matFoot)));
  footGeo.dispose();

  // Satin-brushed inner well inlay disc (clean step above wellTopY, host for engraved decal)
  const wellInlayGeo = makeLatheProfile([
    [0, L.wellTopY - 0.002 * S],
    [L.rWell * 0.90, L.wellTopY - 0.002 * S],
    [L.rWell * 0.88, L.inlayTopY],
    [0, L.inlayTopY]
  ], 28);
  const wellInlayMesh = markNamedPart(makeMesh('plate_well_inlay', wellInlayGeo, matWell));
  animGroup.add(wellInlayMesh);
  wellInlayGeo.dispose();

  // Sculpted inner verge bead & rolled outer lip trim
  const vergeGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rWell * 1.035, 0.0052 * S, 8, 28));
  const vergeMesh = markNamedPart(makeMesh('plate_verge_bead', vergeGeo, matTrim));
  vergeMesh.rotation.x = Math.PI * 0.5;
  vergeMesh.position.set(0, 0.0385 * S, 0);
  animGroup.add(vergeMesh);
  vergeGeo.dispose();

  const lipTrimGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rOuter * 0.985, 0.0062 * S, 8, 32));
  const lipTrimMesh = markNamedPart(makeMesh('plate_outer_lip_trim', lipTrimGeo, matTrim));
  lipTrimMesh.rotation.x = Math.PI * 0.5;
  lipTrimMesh.position.set(0, 0.0525 * S, 0);
  animGroup.add(lipTrimMesh);
  lipTrimGeo.dispose();

  // Tertiary rim detailing: 8 beaded rim pearls staggered between 4 cardinal cartouche medallions
  const pearlGeo = new THREE.SphereGeometry(L.rPearl, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i + 0.5) * Math.PI * 0.25;
    const pearl = makeMesh(`plate_rim_pearl_${i + 1}`, pearlGeo, matTrim);
    pearl.position.set(Math.cos(ang) * L.rRimMid, L.rimMidY + 0.0035 * S, Math.sin(ang) * L.rRimMid);
    pearl.scale.set(1.0, 0.65, 1.0);
    animGroup.add(pearl);
  }
  pearlGeo.dispose();

  const medGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.011 * S, 0.024 * S, 0.004 * S, 1, 2.5));
  const cardinals = [
    ['front', 0, L.rRimMid, 0, -L.rimSlopeRad],
    ['back', 0, -L.rRimMid, Math.PI, -L.rimSlopeRad],
    ['left', L.rRimMid, 0, Math.PI * 0.5, -L.rimSlopeRad],
    ['right', -L.rRimMid, 0, -Math.PI * 0.5, -L.rimSlopeRad]
  ];
  for (const [tag, mx, mz, ry, rx] of cardinals) {
    const med = makeMesh(`plate_rim_medallion_${tag}`, medGeo, matTrim);
    med.position.set(mx, L.rimMidY + 0.002 * S, mz);
    med.rotation.order = 'YXZ';
    med.rotation.set(rx, ry, 0);
    animGroup.add(med);
  }
  medGeo.dispose();

  // Localized emissive jewel inset on front (+Z) rim cartouche
  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0095 * S, 0)));
  const crestGem = markNamedPart(makeMesh('plate_crest_gem', gemGeo, matGem, false));
  crestGem.position.set(0, L.rimMidY + 0.0095 * S, L.rRimMid);
  crestGem.scale.set(1.0, 0.65, 1.0);
  animGroup.add(crestGem);
  gemGeo.dispose();

  // Circular engraved royal filigree crest decal on the well inlay
  const matCrestDecal = makeCanvasDecal('mat_plate_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.arc(cx + Math.cos(a) * r * 0.92, cy + Math.sin(a) * r * 0.92, 4, 0, Math.PI * 2);
      ctx2d.fillStyle = pal.ink;
      ctx2d.fill();
    }
    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - r * 0.45);
    ctx2d.lineTo(cx + r * 0.34, cy);
    ctx2d.lineTo(cx, cy + r * 0.45);
    ctx2d.lineTo(cx - r * 0.34, cy);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = pal.ink;
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('R·D', cx, cy, r * 0.65);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.35 });

  const crestDiam = L.hasTableSetting ? L.rWell * 0.72 : L.rWell * 1.24;
  const crestOffsetU = L.hasTableSetting ? L.rWell * 0.34 : 0;
  mountSurfaceDecal('plate_center_crest', wellInlayMesh, matCrestDecal, [crestDiam, crestDiam], {
    face: '+y',
    shape: 'circle',
    offsetUV: [crestOffsetU, 0],
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  // Optional Structure 1: Twin sculpted banquet serving handles on ±X
  if (L.hasOrnateHandles) {
    const mountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.015 * S, 0.024 * S, 0.004 * S, 1, 2.5));
    const gripGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.022 * S], [0.012 * S, -0.022 * S], [0.015 * S, 0], [0.012 * S, 0.022 * S], [0, 0.022 * S]
    ], 12));

    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const zSpan = L.rOuter * 0.34;
      const xBase = sx * (L.rOuter * 0.94);
      const xOut = sx * (L.rOuter + 0.044 * S);
      const yBase = L.rimOuterY - 0.005 * S;
      const yArch = L.rimOuterY + 0.018 * S;

      const handleGeo = makeTaperedTube([
        [xBase, yBase, -zSpan],
        [xOut * 0.96, yArch * 0.96, -zSpan * 0.72],
        [xOut, yArch, 0],
        [xOut * 0.96, yArch * 0.96, zSpan * 0.72],
        [xBase, yBase, zSpan]
      ], [0.0085 * S, 0.010 * S, 0.011 * S, 0.010 * S, 0.0085 * S], 16, 8);
      animGroup.add(markNamedPart(makeMesh(`plate_handle_${side}`, handleGeo, matTrim)));
      handleGeo.dispose();

      for (const [endTag, sz] of [['f', 1], ['b', -1]]) {
        const mnt = makeMesh(`plate_handle_mount_${side}_${endTag}`, mountGeo, matSilver);
        mnt.position.set(sx * (L.rOuter * 0.96), yBase + 0.002 * S, sz * zSpan);
        animGroup.add(mnt);
      }

      const grip = makeMesh(`plate_handle_grip_${side}`, gripGeo, matSilver);
      grip.rotation.x = Math.PI * 0.5;
      grip.position.set(xOut, yArch, 0);
      animGroup.add(grip);
    }
    mountGeo.dispose();
    gripGeo.dispose();
  }

  // Optional Structure 2: Folded linen napkin, brass napkin ring & wax-sealed banquet card
  if (L.hasTableSetting) {
    const napW = L.rWell * 0.62;
    const napH = 0.018 * S;
    const napD = L.rWell * 1.12;
    const napX = -L.rWell * 0.30;
    const napTiltY = (rand() - 0.5) * 0.08;

    const napBodyGeo = makeRoundedBox(napW, napH, napD, 0.006 * S, 2, 2.4);
    const napBody = markNamedPart(makeMesh('plate_napkin_body', napBodyGeo, matNapkin));
    napBody.position.set(napX, L.inlayTopY + napH * 0.5 - 0.001 * S, 0);
    napBody.rotation.y = napTiltY;
    animGroup.add(napBody);
    napBodyGeo.dispose();

    const flapGeo = makeRoundedBox(napW * 0.86, 0.008 * S, napD * 0.68, 0.003 * S, 2, 2.4);
    const napFlap = makeMesh('plate_napkin_flap', flapGeo, matNapkin);
    napFlap.position.set(napX + 0.004 * S, L.inlayTopY + napH + 0.003 * S, 0.010 * S);
    napFlap.rotation.y = napTiltY + 0.03;
    animGroup.add(napFlap);
    flapGeo.dispose();

    const ringGeo = bakeConvexEdgeHighlight(makeRoundedBox(napW + 0.014 * S, napH + 0.014 * S, 0.030 * S, 0.006 * S, 2, 2.6));
    const napRing = markNamedPart(makeMesh('plate_napkin_ring', ringGeo, matRing));
    napRing.position.set(napX, L.inlayTopY + napH * 0.5 + 0.002 * S, 0);
    napRing.rotation.y = napTiltY;
    animGroup.add(napRing);
    ringGeo.dispose();

    const waxGeo = makeLatheProfile([
      [0, 0], [0.014 * S, 0], [0.015 * S, 0.005 * S], [0.011 * S, 0.007 * S], [0, 0.006 * S]
    ], 14);
    const waxSeal = makeMesh('plate_napkin_wax_seal', waxGeo, matWax);
    waxSeal.position.set(napX, L.inlayTopY + napH + 0.007 * S, 0);
    animGroup.add(waxSeal);
    waxGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.inlayTopY + 0.004 * S, 0], [0, 0, 0], {
    provides: 'pickup',
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.inlayTopY + 0.008 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_silver_plate',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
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