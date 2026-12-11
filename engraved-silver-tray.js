// Asset: engraved_silver_tray | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (#6) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'engraved_silver_tray',
  name: 'Engraved Silver Tray',
  pack: 'loot_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'placeable_tabletop', 'decorative_tray', 'customizable_colorway'],
  sceneTags: ['tray', 'silver', 'engraved', 'heirloom', 'serving', 'loot', 'pickup', 'royal', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip anchor for collecting or carrying the engraved silver tray',
    top_stack: 'Center of the recessed engraved tray bed for placing goblets, teapots, or relics'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sterling_silver',
      options: ['sterling_silver', 'gilded_pewter', 'obsidian_niello']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trayWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.42,
      max: 0.64,
      step: 0.02
    },
    hasOrnateHandles: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasVelvetInlay: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Sterling Royal Salver',
      values: {
        colorway: 'sterling_silver',
        accentColor: '',
        trayWidth: 0.56,
        hasOrnateHandles: true,
        hasVelvetInlay: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Pewter Platter',
      values: {
        colorway: 'gilded_pewter',
        accentColor: '',
        trayWidth: 0.42,
        hasOrnateHandles: false,
        hasVelvetInlay: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Banquet Tray',
      values: {
        colorway: 'gilded_pewter',
        accentColor: '#D4A24C',
        trayWidth: 0.64,
        hasOrnateHandles: true,
        hasVelvetInlay: true,
        nightMode: false,
        scale: 1.20
      }
    },
    night_or_state: {
      label: 'Moonlit Niello Relic',
      values: {
        colorway: 'obsidian_niello',
        accentColor: '#00E5FF',
        trayWidth: 0.56,
        hasOrnateHandles: true,
        hasVelvetInlay: false,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Rimless Velvet Salver',
      values: {
        colorway: 'sterling_silver',
        accentColor: '#C93B4B',
        trayWidth: 0.52,
        hasOrnateHandles: false,
        hasVelvetInlay: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'ornate_silver_teapot',
    'royal_silver_goblet',
    'silver_serving_cloche',
    'embossed_sugar_bowl'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sterling_silver', 'gilded_pewter', 'obsidian_niello'], 'sterling_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trayWidth = clamp(options.trayWidth, 0.42, 0.64, 0.56);
  const hasOrnateHandles = options.hasOrnateHandles !== undefined ? Boolean(options.hasOrnateHandles) : true;
  const hasVelvetInlay = options.hasVelvetInlay !== undefined ? Boolean(options.hasVelvetInlay) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    trayWidth,
    hasOrnateHandles,
    hasVelvetInlay,
    nightMode,
    scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity: 'epic'
  });

  const PALETTES = {
    sterling_silver: {
      silver: '#C8D2DC',
      trim: '#D8DEE6',
      niello: '#48525E',
      velvet: '#2F4D8A',
      wood: '#5C3D28',
      gem: '#2F81F7',
      ink: '#3C4652',
      inkLight: '#EEF4FA'
    },
    gilded_pewter: {
      silver: '#B4BCC4',
      trim: '#D4A24C',
      niello: '#4A433C',
      velvet: '#7E2634',
      wood: '#6E4726',
      gem: '#FF9E2C',
      ink: '#4A3820',
      inkLight: '#F7E7C4'
    },
    obsidian_niello: {
      silver: '#8E99A8',
      trim: '#B8C4D0',
      niello: '#2C333D',
      velvet: '#3A2858',
      wood: '#3E302A',
      gem: '#00E5FF',
      ink: '#1E242C',
      inkLight: '#CFE8F8'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sterling_silver;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const trayW = trayWidth * S;
  const trayD = trayW * 0.70;
  const footH = 0.022 * S;
  const skirtH = 0.018 * S;
  const trayH = 0.036 * S;
  const rimBorder = 0.044 * S;
  const recessDepth = 0.018 * S;
  const bodyCenterY = footH + skirtH * 0.55 + trayH * 0.5;
  const rimTopY = bodyCenterY + trayH * 0.5;
  const cavityFloorY = rimTopY - recessDepth;
  const innerPlateW = trayW - rimBorder * 2 - 0.024 * S;
  const innerPlateD = trayD - rimBorder * 2 - 0.024 * S;
  const rRimBead = 0.0085 * S;
  const rFoot = 0.022 * S;
  const rMedallion = Math.min(innerPlateW, innerPlateD) * 0.34;
  const rHandle = 0.0085 * S;
  const rRosette = 0.016 * S;
  const rGem = 0.011 * S;
  const handleOut = 0.068 * S;
  const handleSpan = trayD * 0.24;

  const L = strictLayout({
    S,
    trayW,
    trayD,
    footH,
    skirtH,
    trayH,
    rimBorder,
    recessDepth,
    bodyCenterY,
    rimTopY,
    cavityFloorY,
    innerPlateW,
    innerPlateD,
    rRimBead,
    rFoot,
    rMedallion,
    rHandle,
    rRosette,
    rGem,
    handleOut,
    handleSpan
  });

  const matSilver = makeMat('mat_tray_silver', 'primary_surface', {
    color: pal.silver,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_tray_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matNiello = makeMat('mat_tray_niello', 'metal_hardware', {
    color: pal.niello,
    roughness: 0.46,
    metalness: 0.48,
    hdrMetalness: 0.78
  });
  const matVelvet = makeMat('mat_tray_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_tray_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.78,
    metalness: 0.02
  });
  const matGem = makeMat('mat_tray_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.14,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sterling_silver;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_tray_silver) matByName.mat_tray_silver.color.set(p.silver);
    if (matByName.mat_tray_trim) matByName.mat_tray_trim.color.set(p.trim);
    if (matByName.mat_tray_niello) matByName.mat_tray_niello.color.set(p.niello);
    if (matByName.mat_tray_velvet) matByName.mat_tray_velvet.color.set(p.velvet);
    if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(p.wood);
    if (matByName.mat_tray_gem) {
      matByName.mat_tray_gem.color.set(gHex);
      setDayEmissive(matByName.mat_tray_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_tray_gem, gHex, 1.35);
    }
  });

  // 1. Sculpted Bun Feet & Tapered Under-Skirt with Matte Wood Base
  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.62, 0],
    [L.rFoot * 0.96, L.footH * 0.42],
    [L.rFoot * 0.88, L.footH * 0.78],
    [L.rFoot * 0.56, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 14));

  const footOffX = L.trayW * 0.5 - 0.068 * S;
  const footOffZ = L.trayD * 0.5 - 0.056 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matNiello);
      foot.position.set(sx * footOffX, 0, sz * footOffZ);
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const skirtGeo = makeRoundedBox(
    L.trayW * 0.90,
    L.skirtH + 0.008 * S,
    L.trayD * 0.88,
    0.010 * S,
    2,
    2.4,
    1.06
  );
  const skirtMesh = markNamedPart(makeMesh('tray_under_skirt', skirtGeo, matNiello));
  skirtMesh.position.set(0, L.footH + L.skirtH * 0.46, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const woodBaseGeo = makeRoundedBox(L.trayW * 0.68, 0.008 * S, L.trayD * 0.62, 0.003 * S, 1, 2.6);
  const woodBaseMesh = markNamedPart(makeMesh('tray_underside_wood', woodBaseGeo, matWood));
  woodBaseMesh.position.set(0, L.footH + 0.002 * S, 0);
  animGroup.add(woodBaseMesh);
  woodBaseGeo.dispose();

  // 2. Primary Recessed Silver Tray Body
  const bodyGeo = makeRecessedPanel(
    L.trayW,
    L.trayH,
    L.trayD,
    L.rimBorder,
    L.recessDepth,
    0.009 * S,
    { upAxis: '+y' }
  );
  const bodyMesh = markNamedPart(makeMesh('tray_body_main', bodyGeo, matSilver));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 3. Ornate Perimeter Rim Molding, Corner Cartouches, Heraldic Crests & Hallmark
  const rxRim = L.trayW * 0.5 - 0.010 * S;
  const rzRim = L.trayD * 0.5 - 0.010 * S;
  const cCut = 0.028 * S;
  const rimPts = [
    [-rxRim + cCut, L.rimTopY + 0.002 * S, rzRim],
    [rxRim - cCut, L.rimTopY + 0.002 * S, rzRim],
    [rxRim, L.rimTopY + 0.002 * S, rzRim - cCut],
    [rxRim, L.rimTopY + 0.002 * S, -rzRim + cCut],
    [rxRim - cCut, L.rimTopY + 0.002 * S, -rzRim],
    [-rxRim + cCut, L.rimTopY + 0.002 * S, -rzRim],
    [-rxRim, L.rimTopY + 0.002 * S, -rzRim + cCut],
    [-rxRim, L.rimTopY + 0.002 * S, rzRim - cCut]
  ];
  const rimGeo = bakeConvexEdgeHighlight(makeTaperedTube(rimPts, L.rRimBead, 40, 8, {
    closed: true,
    profile: 'd_trim',
    normalHint: [0, 1, 0]
  }));
  animGroup.add(markNamedPart(makeMesh('tray_rim_molding', rimGeo, matTrim)));
  rimGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.024 * S, -0.024 * S],
      [0.024 * S, -0.016 * S],
      [0.028 * S, 0.022 * S],
      [-0.016 * S, 0.026 * S]
    ],
    0.012 * S,
    0.004 * S,
    { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const studGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  let cIdx = 0;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      cIdx += 1;
      const boss = makeMesh(`tray_corner_boss_${cIdx}`, cornerGeo, matTrim);
      boss.position.set(sx * (L.trayW * 0.5 - 0.022 * S), L.rimTopY + 0.004 * S, sz * (L.trayD * 0.5 - 0.022 * S));
      boss.rotation.y = Math.atan2(sx, sz) + Math.PI * 0.25;
      animGroup.add(boss);

      const stud = makeMesh(`tray_corner_stud_${cIdx}`, studGeo, matSilver);
      stud.position.set(sx * (L.trayW * 0.5 - 0.022 * S), L.rimTopY + 0.012 * S, sz * (L.trayD * 0.5 - 0.022 * S));
      animGroup.add(stud);
    }
  }
  cornerGeo.dispose();
  studGeo.dispose();

  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.056 * S, -0.014 * S],
      [-0.032 * S, -0.022 * S],
      [0, -0.028 * S],
      [0.032 * S, -0.022 * S],
      [0.056 * S, -0.014 * S],
      [0.044 * S, 0.016 * S],
      [0, 0.022 * S],
      [-0.044 * S, 0.016 * S]
    ],
    0.014 * S,
    0.004 * S,
    { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));

  for (const sz of [1, -1]) {
    const tag = sz > 0 ? 'front' : 'back';
    const crest = markNamedPart(makeMesh(`tray_crest_${tag}`, crestGeo, matTrim));
    crest.position.set(0, L.rimTopY + 0.005 * S, sz * (L.trayD * 0.5 - 0.014 * S));
    if (sz < 0) crest.rotation.y = Math.PI;
    animGroup.add(crest);

    const gem = makeMesh(`tray_crest_gem_${tag}`, gemGeo, matGem, false);
    gem.position.set(0, L.rimTopY + 0.014 * S, sz * (L.trayD * 0.5 - 0.014 * S));
    gem.scale.set(1.1, 0.55, 0.9);
    animGroup.add(gem);
  }
  crestGeo.dispose();

  const hallmarkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.008 * S, 0.016 * S, 0.003 * S, 1, 2.8));
  const hallmark = makeMesh('tray_hallmark_stamp', hallmarkGeo, matNiello);
  hallmark.position.set(-L.trayW * 0.24, L.rimTopY + 0.003 * S, -(L.trayD * 0.5 - 0.020 * S));
  animGroup.add(hallmark);
  hallmarkGeo.dispose();

  // 4. Engraved Surface & Optional Royal Velvet Inlay
  const drawFiligree = (ctx2d, w, h, isCircular) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = pal.silver;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = isCircular ? 6 : 7;
    if (isCircular) {
      const rOuter = w * 0.45;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
      ctx2d.stroke();

      ctx2d.lineWidth = 3;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rOuter * 0.86, 0, Math.PI * 2);
      ctx2d.stroke();

      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const px = cx + Math.cos(a) * rOuter * 0.93;
        const py = cy + Math.sin(a) * rOuter * 0.93;
        ctx2d.fillStyle = i % 2 === 0 ? pal.ink : pal.inkLight;
        ctx2d.beginPath();
        ctx2d.arc(px, py, 5, 0, Math.PI * 2);
        ctx2d.fill();
      }
    } else {
      ctx2d.strokeRect(22, 22, w - 44, h - 44);
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(38, 38, w - 76, h - 76);

      for (const [kx, ky] of [[56, 56], [w - 56, 56], [56, h - 56], [w - 56, h - 56]]) {
        ctx2d.beginPath();
        ctx2d.arc(kx, ky, 22, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.inkLight;
        ctx2d.beginPath();
        ctx2d.arc(kx, ky, 8, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }

    const rStar = Math.min(w, h) * (isCircular ? 0.30 : 0.24);
    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 4;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const aMid = a + Math.PI / 8;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.quadraticCurveTo(
        cx + Math.cos(aMid) * rStar * 0.65,
        cy + Math.sin(aMid) * rStar * 0.65,
        cx + Math.cos(a) * rStar,
        cy + Math.sin(a) * rStar
      );
      ctx2d.stroke();
    }

    ctx2d.fillStyle = pal.inkLight;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rStar * 0.34, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 4;
    ctx2d.stroke();

    ctx2d.fillStyle = pal.ink;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rStar * 0.14, 0, Math.PI * 2);
    ctx2d.fill();
  };

  let topStackY = L.cavityFloorY + 0.010 * S;

  if (hasVelvetInlay) {
    const padH = 0.010 * S;
    const padGeo = makeRoundedBox(L.innerPlateW, padH, L.innerPlateD, 0.004 * S, 2, 2.3);
    const padMesh = markNamedPart(makeMesh('tray_velvet_pad', padGeo, matVelvet));
    padMesh.position.set(0, L.cavityFloorY + padH * 0.42, 0);
    animGroup.add(padMesh);
    padGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.006 * S, 0.028 * S, 0.002 * S, 1, 2.8));
    let clIdx = 0;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        clIdx += 1;
        const clasp = makeMesh(`tray_inlay_clasp_${clIdx}`, claspGeo, matTrim);
        clasp.position.set(
          sx * (L.innerPlateW * 0.5 - 0.018 * S),
          L.cavityFloorY + padH * 0.88,
          sz * (L.innerPlateD * 0.5 - 0.018 * S)
        );
        clasp.rotation.y = Math.PI * 0.25;
        animGroup.add(clasp);
      }
    }
    claspGeo.dispose();

    const medH = 0.008 * S;
    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rMedallion, 0],
      [L.rMedallion * 0.94, medH],
      [0, medH]
    ], 24));
    const medMesh = markNamedPart(makeMesh('tray_medallion_plate', medGeo, matSilver));
    medMesh.position.set(0, L.cavityFloorY + padH * 0.85, 0);
    animGroup.add(medMesh);
    medGeo.dispose();

    const matMedDecal = makeCanvasDecal(
      'mat_tray_engraving_decal',
      (ctx2d, w, h) => drawFiligree(ctx2d, w, h, true),
      { width: 512, height: 512, roughness: 0.30, metalness: 0.45, clipCircle: true }
    );
    const decalD = L.rMedallion * 1.72;
    mountSurfaceDecal('tray_engraving_decal', medMesh, matMedDecal, [decalD, decalD], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    topStackY = L.cavityFloorY + padH * 0.85 + medH;
  } else {
    const bedH = 0.008 * S;
    const bedGeo = makeRoundedBox(L.innerPlateW, bedH, L.innerPlateD, 0.003 * S, 1, 2.6);
    const bedMesh = markNamedPart(makeMesh('tray_engraved_bed', bedGeo, matSilver));
    bedMesh.position.set(0, L.cavityFloorY + bedH * 0.45, 0);
    animGroup.add(bedMesh);
    bedGeo.dispose();

    const matBedDecal = makeCanvasDecal(
      'mat_tray_engraving_decal',
      (ctx2d, w, h) => drawFiligree(ctx2d, w, h, false),
      { width: 512, height: 384, roughness: 0.30, metalness: 0.45 }
    );
    mountSurfaceDecal('tray_engraving_decal', bedMesh, matBedDecal, [L.innerPlateW * 0.92, L.innerPlateD * 0.92], {
      face: '+y',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    topStackY = L.cavityFloorY + bedH * 0.95;
  }

  // 5. Optional Ornate Twin Scrolled Handles
  if (hasOrnateHandles) {
    const rosetteGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rRosette, 0],
      [L.rRosette * 0.82, 0.012 * S],
      [L.rRosette * 0.48, 0.016 * S],
      [0, 0.016 * S]
    ], 12));
    const gripGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.036 * S],
      [L.rHandle * 1.15, -0.032 * S],
      [L.rHandle * 1.55, 0],
      [L.rHandle * 1.15, 0.032 * S],
      [0, 0.036 * S]
    ], 12));

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const edgeX = sx * (L.trayW * 0.5 - 0.012 * S);
      const outX = sx * (L.trayW * 0.5 + L.handleOut);
      const hY = L.rimTopY - 0.004 * S;

      const handlePts = [
        [edgeX, hY, -L.handleSpan],
        [sx * (L.trayW * 0.5 + L.handleOut * 0.52), hY + 0.014 * S, -L.handleSpan * 1.06],
        [outX, hY + 0.022 * S, -L.handleSpan * 0.48],
        [outX + sx * 0.006 * S, hY + 0.024 * S, 0],
        [outX, hY + 0.022 * S, L.handleSpan * 0.48],
        [sx * (L.trayW * 0.5 + L.handleOut * 0.52), hY + 0.014 * S, L.handleSpan * 1.06],
        [edgeX, hY, L.handleSpan]
      ];
      const handleGeo = makeTaperedTube(handlePts, L.rHandle, 24, 8, { profile: 'round' });
      animGroup.add(markNamedPart(makeMesh(`tray_handle_loop_${side}`, handleGeo, matTrim)));
      handleGeo.dispose();

      for (const [rIdx, sz] of [[1, -1], [2, 1]]) {
        const ros = makeMesh(`tray_handle_rosette_${side}_${rIdx}`, rosetteGeo, matSilver);
        ros.position.set(sx * (L.trayW * 0.5 - 0.002 * S), hY, sz * L.handleSpan);
        ros.rotation.z = -sx * Math.PI * 0.5;
        animGroup.add(ros);
      }

      const grip = makeMesh(`tray_handle_grip_${side}`, gripGeo, matSilver);
      grip.position.set(outX + sx * 0.006 * S, hY + 0.024 * S, 0);
      grip.rotation.x = Math.PI * 0.5;
      animGroup.add(grip);

      const hGem = makeMesh(`tray_handle_gem_${side}`, gemGeo, matGem, false);
      hGem.position.set(outX + sx * (0.006 * S + L.rHandle * 1.45), hY + 0.024 * S, 0);
      hGem.scale.set(0.55, 0.9, 0.9);
      animGroup.add(hGem);
    }

    rosetteGeo.dispose();
    gripGeo.dispose();
  }

  gemGeo.dispose();

  // 6. Standard Sockets & Analytical Physics Collider
  addSocket('pickup_center', animGroup, [0, L.bodyCenterY, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', animGroup, [0, topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_silver_tray',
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