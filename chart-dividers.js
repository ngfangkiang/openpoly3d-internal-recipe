// Asset: chart_dividers | Pack: detective_mystery_pack | OpenPoly3D V1.0 Recipe
// Maritime one-handed brass bow chart dividers with articulated legs, graduated lock arc & mahogany chart plinth.

export const meta = {
  id: 'chart_dividers',
  name: 'Nautical Brass Chart Dividers',
  pack: 'detective_mystery_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.30,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'navigation_tool', 'articulated_caliper', 'customizable_colorway'],
  sceneTags: ['chart_dividers', 'nautical', 'navigation', 'compass', 'brass', 'cartography', 'detective', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grab anchor for picking up or inspecting the chart dividers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'admiralty_brass',
      options: ['admiralty_brass', 'antique_bronze', 'silver_surveyor']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spreadAngle: {
      type: 'number',
      group: 'proportion',
      default: 24,
      min: 14,
      max: 44,
      step: 2
    },
    hasChartPlinth: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasArcQuadrant: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Admiralty Chart Dividers',
      values: { colorway: 'admiralty_brass', accentColor: '', spreadAngle: 24, hasChartPlinth: true, hasArcQuadrant: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket Draft Dividers',
      values: { colorway: 'silver_surveyor', accentColor: '', spreadAngle: 16, hasChartPlinth: false, hasArcQuadrant: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Master Cartographer',
      values: { colorway: 'admiralty_brass', accentColor: '', spreadAngle: 36, hasChartPlinth: true, hasArcQuadrant: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Watch Navigator',
      values: { colorway: 'antique_bronze', accentColor: '#00E5FF', spreadAngle: 28, hasChartPlinth: true, hasArcQuadrant: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Free-Standing Bow Dividers',
      values: { colorway: 'antique_bronze', accentColor: '#FF9E2C', spreadAngle: 32, hasChartPlinth: false, hasArcQuadrant: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'brass_maritime_sextant',
    'parallel_navigation_ruler',
    'rolled_nautical_chart',
    'pocket_brass_compass'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['admiralty_brass', 'antique_bronze', 'silver_surveyor'], 'admiralty_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spreadAngle = clamp(options.spreadAngle, 14, 44, 24);
  const hasChartPlinth = options.hasChartPlinth !== undefined ? Boolean(options.hasChartPlinth) : true;
  const hasArcQuadrant = options.hasArcQuadrant !== undefined ? Boolean(options.hasArcQuadrant) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, spreadAngle, hasChartPlinth, hasArcQuadrant, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    admiralty_brass: { brass: '#D4A24C', brassDark: '#A67832', steel: '#C2CDD8', wood: '#6E3F24', parchment: '#F0E4CC', jewel: '#2F81F7' },
    antique_bronze:  { brass: '#A97848', brassDark: '#754F2C', steel: '#AEB8C2', wood: '#5A331D', parchment: '#E8D8B8', jewel: '#FF9E2C' },
    silver_surveyor: { brass: '#BCC7D4', brassDark: '#7F8B99', steel: '#DCE4EC', wood: '#4A3628', parchment: '#F4EFE4', jewel: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.admiralty_brass;
  const jewelHex = resolveHex(accentColor, pal.jewel);

  const spreadRad = (spreadAngle * Math.PI) / 180;
  const legLen = 0.34 * S;
  const legDropY = legLen * Math.cos(spreadRad);
  const tipHalfX = legLen * Math.sin(spreadRad);
  const plinthH = 0.044 * S;
  const plinthFootH = 0.014 * S;
  const plinthW = Math.max(0.46 * S, tipHalfX * 2 + 0.14 * S);
  const plinthD = 0.28 * S;
  const chartTopY = hasChartPlinth ? plinthH + 0.004 * S : 0;
  const hingeY = chartTopY + legDropY;
  const rHinge = 0.036 * S;
  const hingeD = 0.044 * S;
  const rBow = 0.046 * S;
  const rArc = legLen * 0.44;
  const rJewel = 0.014 * S;

  const L = strictLayout({
    S, spreadRad, legLen, legDropY, tipHalfX,
    plinthH, plinthFootH, plinthW, plinthD, chartTopY,
    hingeY, rHinge, hingeD, rBow, rArc, rJewel,
    hasChartPlinth, hasArcQuadrant
  });

  const matBrass = makeMat('mat_dividers_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matBrassDark = makeMat('mat_dividers_knurl', 'secondary_trim', {
    color: pal.brassDark, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84,
    microKind: 'knurled_grip'
  });
  const matSteel = makeMat('mat_dividers_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_plinth_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
  });
  const matParchment = makeMat('mat_chart_parchment', 'primary_surface', {
    color: pal.parchment, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matJewel = makeMat('mat_crown_jewel', 'emissive_core', {
    color: jewelHex, roughness: 0.10, metalness: 0.15,
    emissive: jewelHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: jewelHex, dayEmissiveIntensity: 0.22,
    nightEmissive: jewelHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.admiralty_brass;
    const jHex = rHex(applied.accentColor, p.jewel);
    if (matByName.mat_dividers_brass) matByName.mat_dividers_brass.color.set(p.brass);
    if (matByName.mat_dividers_knurl) matByName.mat_dividers_knurl.color.set(p.brassDark);
    if (matByName.mat_dividers_steel) matByName.mat_dividers_steel.color.set(p.steel);
    if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.wood);
    if (matByName.mat_chart_parchment) matByName.mat_chart_parchment.color.set(p.parchment);
    if (matByName.mat_crown_jewel) {
      matByName.mat_crown_jewel.color.set(jHex);
      setDayEmissive(matByName.mat_crown_jewel, jHex, 0.22);
      setNightEmissive(matByName.mat_crown_jewel, jHex, 1.45);
    }
  });

  // ---- 1. Optional Carved Mahogany Nautical Chart Plinth ----
  if (L.hasChartPlinth) {
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.plinthW + 0.022 * S, L.plinthFootH, L.plinthD + 0.022 * S, 0.006 * S, 2, 2.5
    ));
    const footMesh = markNamedPart(makeMesh('chart_plinth_foot', footGeo, matWood));
    footMesh.position.set(0, L.plinthFootH * 0.5, 0);
    animGroup.add(footMesh);
    footGeo.dispose();

    const bodyH = L.plinthH - L.plinthFootH + 0.004 * S;
    const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.plinthW, bodyH, L.plinthD, 0.008 * S, 2, 2.4, 0.96
    ));
    const bodyMesh = markNamedPart(makeMesh('chart_plinth_body', bodyGeo, matWood));
    bodyMesh.position.set(0, L.plinthFootH - 0.004 * S + bodyH * 0.5, 0);
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    const chartW = L.plinthW - 0.044 * S;
    const chartD = L.plinthD - 0.044 * S;
    const chartGeo = makeRoundedBox(chartW, 0.008 * S, chartD, 0.002 * S, 1, 2.8);
    const chartSlab = markNamedPart(makeMesh('nautical_chart_slab', chartGeo, matParchment));
    chartSlab.position.set(0, L.plinthH, 0);
    animGroup.add(chartSlab);
    chartGeo.dispose();

    const matChartDecal = makeCanvasDecal('mat_nautical_chart_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F0E4CC';
      ctx2d.fillRect(0, 0, w, h);

      ctx2d.strokeStyle = '#6E5233';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.lineWidth = 1.5;
      ctx2d.strokeRect(20, 20, w - 40, h - 40);

      // Latitude / longitude grid
      ctx2d.strokeStyle = 'rgba(110, 82, 51, 0.35)';
      ctx2d.lineWidth = 1.2;
      for (let gx = 64; gx < w - 32; gx += 64) {
        ctx2d.beginPath();
        ctx2d.moveTo(gx, 20);
        ctx2d.lineTo(gx, h - 20);
        ctx2d.stroke();
      }
      for (let gy = 56; gy < h - 32; gy += 56) {
        ctx2d.beginPath();
        ctx2d.moveTo(20, gy);
        ctx2d.lineTo(w - 20, gy);
        ctx2d.stroke();
      }

      // Rhumb lines radiating from compass rose
      const cx = w * 0.5;
      const cy = h * 0.44;
      ctx2d.strokeStyle = 'rgba(130, 88, 42, 0.28)';
      ctx2d.lineWidth = 1;
      for (let i = 0; i < 16; i++) {
        const ang = (i * Math.PI) / 8;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + Math.cos(ang) * w * 0.46, cy + Math.sin(ang) * h * 0.46);
        ctx2d.stroke();
      }

      // 8-point compass rose
      ctx2d.strokeStyle = '#4B341E';
      ctx2d.lineWidth = 2.5;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 52, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 44, 0, Math.PI * 2);
      ctx2d.stroke();

      for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI) / 4;
        const rOuter = i % 2 === 0 ? 48 : 34;
        const rSide = 9;
        ctx2d.fillStyle = i === 6 ? '#A63A2B' : '#3E2B19';
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + Math.cos(ang - 0.22) * rSide, cy + Math.sin(ang - 0.22) * rSide);
        ctx2d.lineTo(cx + Math.cos(ang) * rOuter, cy + Math.sin(ang) * rOuter);
        ctx2d.closePath();
        ctx2d.fill();

        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + Math.cos(ang + 0.22) * rSide, cy + Math.sin(ang + 0.22) * rSide);
        ctx2d.lineTo(cx + Math.cos(ang) * rOuter, cy + Math.sin(ang) * rOuter);
        ctx2d.closePath();
        ctx2d.fill();
      }

      // Nautical mile scale bar along bottom
      const barY = h - 46;
      const barX0 = 56;
      const barW = w - 112;
      ctx2d.strokeStyle = '#3E2B19';
      ctx2d.lineWidth = 2;
      ctx2d.strokeRect(barX0, barY, barW, 12);
      const segs = 8;
      const segW = barW / segs;
      for (let s = 0; s < segs; s++) {
        ctx2d.fillStyle = s % 2 === 0 ? '#3E2B19' : '#D4A24C';
        ctx2d.fillRect(barX0 + s * segW, barY, segW, 12);
      }

      ctx2d.fillStyle = '#3E2B19';
      ctx2d.font = 'bold 16px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('NAUTICAL MILES  ·  ADMIRALTY CHART', w * 0.5, barY - 8, w - 80);
    }, { width: 512, height: 256, roughness: 0.78, metalness: 0.02 });

    mountSurfaceDecal('nautical_chart_map', chartSlab, matChartDecal, [chartW * 0.94, chartD * 0.92], {
      face: '+y',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Brass corner clasps & rivets
    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.plinthH * 0.72, 0.036 * S, 0.004 * S, 1, 3.0));
    const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const cx = sx * (L.plinthW * 0.5 - 0.012 * S);
        const cz = sz * (L.plinthD * 0.5 - 0.012 * S);
        const clasp = makeMesh(`plinth_clasp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, claspGeo, matBrass);
        clasp.position.set(cx, L.plinthFootH + (L.plinthH - L.plinthFootH) * 0.5, cz);
        animGroup.add(clasp);

        const riv = makeMesh(`plinth_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrassDark);
        riv.position.set(cx, L.plinthH + 0.002 * S, cz);
        animGroup.add(riv);
      }
    }
    claspGeo.dispose();
    rivetGeo.dispose();

    // Front & back brass nameplates
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.018 * S, 0.008 * S, 0.003 * S, 1, 3.0));
    for (const [tag, sz] of [['front', 1], ['back', -1]]) {
      const plaque = makeMesh(`plinth_plaque_${tag}`, plaqueGeo, matBrass);
      plaque.position.set(0, L.plinthFootH + (L.plinthH - L.plinthFootH) * 0.48, sz * (L.plinthD * 0.5 + 0.002 * S));
      animGroup.add(plaque);
    }
    plaqueGeo.dispose();

    // Brass needle-seat grommets under both divider tips
    const grommetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.013 * S, 0], [0.013 * S, 0.004 * S], [0.008 * S, 0.007 * S], [0, 0.005 * S]
    ], 14));
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const grom = makeMesh(`chart_pin_seat_${side}`, grommetGeo, matBrass);
      grom.position.set(sx * L.tipHalfX, L.chartTopY - 0.002 * S, 0);
      animGroup.add(grom);
    }
    grommetGeo.dispose();
  }

  // ---- 2. Brass Bow-Top Head & Friction Hinge Crown ----
  const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -L.hingeD * 0.5],
    [L.rHinge * 0.82, -L.hingeD * 0.5],
    [L.rHinge, -L.hingeD * 0.36],
    [L.rHinge, L.hingeD * 0.36],
    [L.rHinge * 0.82, L.hingeD * 0.5],
    [0, L.hingeD * 0.5]
  ], 20));
  const hingeDrum = markNamedPart(makeMesh('dividers_hinge_drum', drumGeo, matBrass));
  hingeDrum.rotation.x = Math.PI * 0.5;
  hingeDrum.position.set(0, L.hingeY, 0);
  animGroup.add(hingeDrum);
  drumGeo.dispose();

  // Front & rear knurled tension collars + slotted steel cap nuts
  const capNutGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rHinge * 0.66, 0], [L.rHinge * 0.66, 0.009 * S],
    [L.rHinge * 0.48, 0.014 * S], [0, 0.014 * S]
  ], 16));
  for (const [tag, sz] of [['front', 1], ['back', -1]]) {
    const cap = makeMesh(`hinge_tension_cap_${tag}`, capNutGeo, matBrassDark);
    cap.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    cap.position.set(0, L.hingeY, sz * (L.hingeD * 0.5 - 0.002 * S));
    animGroup.add(cap);
  }
  capNutGeo.dispose();

  // Luminous navigation cabochon jewel on front crown + engraved steel boss on rear
  const jewelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rJewel, 1)));
  const crownJewel = markNamedPart(makeMesh('hinge_crown_jewel', jewelGeo, matJewel, false));
  crownJewel.scale.set(1.0, 1.0, 0.58);
  crownJewel.position.set(0, L.hingeY, L.hingeD * 0.5 + 0.013 * S);
  animGroup.add(crownJewel);
  jewelGeo.dispose();

  const rearBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rJewel * 1.05, 0], [L.rJewel * 0.85, 0.008 * S], [0, 0.009 * S]
  ], 12));
  const rearBoss = makeMesh('hinge_rear_boss', rearBossGeo, matSteel);
  rearBoss.rotation.x = -Math.PI * 0.5;
  rearBoss.position.set(0, L.hingeY, -(L.hingeD * 0.5 + 0.010 * S));
  animGroup.add(rearBoss);
  rearBossGeo.dispose();

  // One-handed circular maritime bow handle arch above hinge
  const bowCenterY = L.hingeY + L.rHinge * 0.72 + L.rBow * 0.78;
  const bowPts = [];
  const bowSteps = 18;
  for (let i = 0; i <= bowSteps; i++) {
    const u = i / bowSteps;
    const ang = -Math.PI * 0.78 + u * (Math.PI * 1.56);
    bowPts.push([Math.sin(ang) * L.rBow, bowCenterY + Math.cos(ang) * L.rBow, 0]);
  }
  const bowGeo = bakeConvexEdgeHighlight(makeTaperedTube(bowPts, 0.011 * S, 20, 10, {
    profile: 'd_trim', aspect: 1.25, normalHint: [0, 0, 1]
  }));
  const bowArch = markNamedPart(makeMesh('dividers_bow_handle', bowGeo, matBrass));
  animGroup.add(bowArch);
  bowGeo.dispose();

  // Knurled top finial grip on bow apex
  const finialY = bowCenterY + L.rBow;
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.008 * S], [0.015 * S, -0.008 * S], [0.018 * S, 0.006 * S],
    [0.013 * S, 0.018 * S], [0.017 * S, 0.030 * S], [0.015 * S, 0.044 * S],
    [0.008 * S, 0.052 * S], [0, 0.054 * S]
  ], 16));
  const finialMesh = markNamedPart(makeMesh('dividers_top_finial', finialGeo, matBrassDark));
  finialMesh.position.set(0, finialY, 0);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  const finialRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.020 * S, 0.008 * S], [0, 0.008 * S]
  ], 16));
  const finialCollar = makeMesh('dividers_finial_collar', finialRingGeo, matBrass);
  finialCollar.position.set(0, finialY + 0.002 * S, 0);
  animGroup.add(finialCollar);
  finialRingGeo.dispose();

  // ---- 3. Articulated Left (+X) & Right (-X) Divider Legs ----
  const tangGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.058 * S, 0.028 * S, 0.006 * S, 2, 2.5));
  const legBladePts = [
    [-0.016 * S, -0.030 * S],
    [0.016 * S, -0.030 * S],
    [0.021 * S, -0.095 * S],
    [0.015 * S, -L.legLen * 0.44],
    [0.010 * S, -L.legLen * 0.74],
    [-0.010 * S, -L.legLen * 0.74],
    [-0.015 * S, -L.legLen * 0.44],
    [-0.021 * S, -0.095 * S]
  ];
  const legBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(legBladePts, 0.020 * S, 0.004 * S, {
    axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2
  }));
  const inlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, L.legLen * 0.42, 0.024 * S, 0.002 * S, 1, 2.8));
  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -L.legLen * 0.79],
    [0.012 * S, -L.legLen * 0.79],
    [0.015 * S, -L.legLen * 0.76],
    [0.015 * S, -L.legLen * 0.71],
    [0.012 * S, -L.legLen * 0.69],
    [0, -L.legLen * 0.69]
  ], 14));
  const needleGeo = makeLatheProfile([
    [0, -L.legLen],
    [0.0026 * S, -L.legLen + 0.003 * S],
    [0.0085 * S, -L.legLen * 0.77],
    [0, -L.legLen * 0.77]
  ], 14);
  const clampScrewGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.0045 * S, 0], [0.0045 * S, 0.012 * S],
    [0.0095 * S, 0.012 * S], [0.0095 * S, 0.021 * S], [0, 0.021 * S]
  ], 12));

  for (const [side, sgn] of [['l', 1], ['r', -1]]) {
    const legPivot = markNamedPart(mountPivotAtLocal(`leg_${side}_pivot`, animGroup, [0, L.hingeY, 0], {
      role: 'caliper_leg',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: side === 'l' ? { z: [-18, 28] } : { z: [-28, 18] }
    }));
    const legOffset = makeOffsetGroup(legPivot, `leg_${side}_offset`, { rot: [0, 0, sgn * L.spreadRad] });

    const tang = makeMesh(`leg_${side}_tang`, tangGeo, matBrass);
    tang.position.set(0, -0.024 * S, 0);
    legOffset.add(tang);

    const body = markNamedPart(makeMesh(`leg_${side}_body`, legBodyGeo, matBrass));
    legOffset.add(body);

    const inlay = makeMesh(`leg_${side}_inlay`, inlayGeo, matSteel);
    inlay.position.set(sgn * 0.010 * S, -L.legLen * 0.41, 0);
    legOffset.add(inlay);

    const ferrule = markNamedPart(makeMesh(`leg_${side}_ferrule`, ferruleGeo, matBrassDark));
    legOffset.add(ferrule);

    const needle = markNamedPart(makeMesh(`leg_${side}_needle`, needleGeo, matSteel));
    legOffset.add(needle);

    const screw = makeMesh(`leg_${side}_clamp_screw`, clampScrewGeo, matBrass);
    screw.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    screw.position.set(sgn * 0.010 * S, -L.legLen * 0.745, 0);
    legOffset.add(screw);
  }

  tangGeo.dispose();
  legBodyGeo.dispose();
  inlayGeo.dispose();
  ferruleGeo.dispose();
  needleGeo.dispose();
  clampScrewGeo.dispose();

  // ---- 4. Optional Graduated Brass Wing-Quadrant & Locking Thumbscrew ----
  if (L.hasArcQuadrant) {
    const arcSpan = L.spreadRad + 0.16;
    const arcPts = [];
    const arcSegs = 18;
    for (let i = 0; i <= arcSegs; i++) {
      const u = i / arcSegs;
      const a = -arcSpan + u * (arcSpan * 2);
      arcPts.push([Math.sin(a) * L.rArc, L.hingeY - Math.cos(a) * L.rArc, 0]);
    }
    const arcGeo = bakeConvexEdgeHighlight(makeTaperedTube(arcPts, 0.0075 * S, 20, 8, {
      profile: 'strap', aspect: 1.65, normalHint: [0, 0, 1]
    }));
    const arcMesh = markNamedPart(makeMesh('dividers_wing_arc', arcGeo, matBrass));
    animGroup.add(arcMesh);
    arcGeo.dispose();

    // Raised degree tick pips on front of wing arc
    const tickGeo = makeRoundedBox(0.003 * S, 0.008 * S, 0.005 * S, 0.001 * S, 1, 2.5);
    for (let t = -3; t <= 3; t++) {
      const ta = (t / 3.5) * L.spreadRad;
      const tick = makeMesh(`wing_arc_tick_${t + 4}`, tickGeo, matBrassDark);
      tick.position.set(Math.sin(ta) * L.rArc, L.hingeY - Math.cos(ta) * L.rArc, 0.008 * S);
      tick.rotation.z = ta;
      animGroup.add(tick);
    }
    tickGeo.dispose();

    // Knurled brass locking thumbscrew on right-leg arc intersection
    const lockX = -Math.sin(L.spreadRad) * L.rArc;
    const lockY = L.hingeY - Math.cos(L.spreadRad) * L.rArc;
    const thumbGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.009 * S, 0], [0.009 * S, 0.012 * S],
      [0.017 * S, 0.014 * S], [0.017 * S, 0.026 * S], [0.012 * S, 0.029 * S], [0, 0.029 * S]
    ], 16));
    const thumbScrew = markNamedPart(makeMesh('wing_lock_thumbscrew', thumbGeo, matBrassDark));
    thumbScrew.rotation.x = Math.PI * 0.5;
    thumbScrew.position.set(lockX, lockY, 0.008 * S);
    animGroup.add(thumbScrew);
    thumbGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.hingeY * 0.52, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_chart_dividers',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}