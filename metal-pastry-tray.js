// Asset: metal_pastry_tray | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Stylized vinyl-chibi brushed metal bakery tray with rolled rim, riveted handles, parchment liner, and artisan pastries.
// Rig: handheld_showcase | Pivot: bottom-center (auto-bottom) | Sockets: pickup_center, top_stack

export const meta = {
  id: 'metal_pastry_tray',
  name: 'Metal Pastry Tray',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'culinary_prop', 'customizable_colorway', 'stackable_surface'],
  sceneTags: ['pastry', 'tray', 'bakery', 'metal', 'food', 'croissant', 'culinary', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip point for picking up or holding the metal pastry tray',
    top_stack: 'Top center of the tray liner for placing additional small pastries or cups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'patisserie_copper', 'vintage_tin']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trayWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.38,
      max: 0.60,
      step: 0.02
    },
    pastryCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 0,
      max: 6,
      step: 2
    },
    hasSideHandles: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Bakery Tray',
      values: { colorway: 'brushed_steel', accentColor: '', trayWidth: 0.48, pastryCount: 6, hasSideHandles: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Empty Baking Sheet',
      values: { colorway: 'vintage_tin', accentColor: '', trayWidth: 0.38, pastryCount: 0, hasSideHandles: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Copper Patisserie',
      values: { colorway: 'patisserie_copper', accentColor: '', trayWidth: 0.60, pastryCount: 6, hasSideHandles: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Warm Display Case Tray',
      values: { colorway: 'patisserie_copper', accentColor: '#FF9E2C', trayWidth: 0.50, pastryCount: 4, hasSideHandles: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimal Two-Pastry Plate',
      values: { colorway: 'brushed_steel', accentColor: '#FF3B6B', trayWidth: 0.42, pastryCount: 2, hasSideHandles: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'artisan_croissant_basket',
    'ceramic_espresso_cup',
    'bakery_cooling_rack',
    'glass_cake_cloche_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'patisserie_copper', 'vintage_tin'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trayWidth = clamp(options.trayWidth, 0.38, 0.60, 0.48);
  const rawPastryCount = clampInt(options.pastryCount, 0, 6, 6);
  const pastryCount = Math.round(rawPastryCount / 2) * 2;
  const hasSideHandles = options.hasSideHandles !== undefined ? Boolean(options.hasSideHandles) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, trayWidth, pastryCount, hasSideHandles, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    brushed_steel: {
      metal: '#B8C4D0',
      trim: '#D4A24C',
      iron: '#3E4652',
      parchment: '#FFF6E5',
      crust: '#D99346',
      crustDark: '#8E4E22',
      glaze: '#E03A5C',
      icing: '#FFF9EE'
    },
    patisserie_copper: {
      metal: '#C87D55',
      trim: '#E6B84C',
      iron: '#4A382E',
      parchment: '#FBF0D9',
      crust: '#D48A3E',
      crustDark: '#7C421C',
      glaze: '#FF8A2B',
      icing: '#FFF6E8'
    },
    vintage_tin: {
      metal: '#8E99A8',
      trim: '#B88A44',
      iron: '#343A44',
      parchment: '#F5EBD6',
      crust: '#CE8842',
      crustDark: '#7A4520',
      glaze: '#C93B4B',
      icing: '#F8F1E3'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const glazeHex = resolveHex(accentColor, pal.glaze);

  const trayW = trayWidth * S;
  const trayD = Math.max(0.28, trayWidth * 0.72) * S;
  const trayH = 0.036 * S;
  const footH = 0.008 * S;
  const wallThick = 0.020 * S;
  const recessDepth = trayH * 0.66;
  const innerW = trayW - wallThick * 2;
  const innerD = trayD - wallThick * 2;
  const cavityFloorY = footH + trayH - recessDepth;
  const parchmentH = 0.004 * S;
  const pastryBaseY = cavityFloorY + parchmentH + 0.002 * S;
  const rRim = 0.0085 * S;
  const rHandle = 0.0075 * S;
  const rRivet = 0.0055 * S;

  const L = strictLayout({
    S, trayW, trayD, trayH, footH, wallThick, recessDepth,
    innerW, innerD, cavityFloorY, parchmentH, pastryBaseY,
    rRim, rHandle, rRivet
  });

  const matTrayMetal = makeMat('mat_tray_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_tray_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matFoot = makeMat('mat_tray_foot', 'metal_hardware', {
    color: pal.iron, roughness: 0.54, metalness: 0.42, hdrMetalness: 0.72,
    microTexture: true, microKind: 'rubber'
  });
  const matParchment = makeMat('mat_tray_parchment', 'cloth_accent', {
    color: pal.parchment, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', aoMode: 'warm'
  });
  const matCrust = makeMat('mat_pastry_crust', 'organic_skin', {
    color: pal.crust, roughness: 0.72, metalness: 0.02, aoMode: 'warm'
  });
  const matCrustDark = makeMat('mat_pastry_swirl', 'wood_natural', {
    color: pal.crustDark, roughness: 0.62, metalness: 0.03, aoMode: 'warm'
  });
  const matIcing = makeMat('mat_pastry_icing', 'primary_surface', {
    color: pal.icing, roughness: 0.36, metalness: 0.02, aoMode: 'warm'
  });
  const matGlaze = makeMat('mat_pastry_glaze', 'emissive_core', {
    color: glazeHex, roughness: 0.12, metalness: 0.08,
    emissive: glazeHex, emissiveIntensity: nightMode ? 0.85 : 0.04,
    dayEmissive: glazeHex, dayEmissiveIntensity: 0.04,
    nightEmissive: glazeHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const gHex = rHex(applied.accentColor, p.glaze);
    if (matByName.mat_tray_metal) matByName.mat_tray_metal.color.set(p.metal);
    if (matByName.mat_tray_trim) matByName.mat_tray_trim.color.set(p.trim);
    if (matByName.mat_tray_foot) matByName.mat_tray_foot.color.set(p.iron);
    if (matByName.mat_tray_parchment) matByName.mat_tray_parchment.color.set(p.parchment);
    if (matByName.mat_pastry_crust) matByName.mat_pastry_crust.color.set(p.crust);
    if (matByName.mat_pastry_swirl) matByName.mat_pastry_swirl.color.set(p.crustDark);
    if (matByName.mat_pastry_icing) matByName.mat_pastry_icing.color.set(p.icing);
    if (matByName.mat_pastry_glaze) {
      matByName.mat_pastry_glaze.color.set(gHex);
      setDayEmissive(matByName.mat_pastry_glaze, gHex, 0.04);
      setNightEmissive(matByName.mat_pastry_glaze, gHex, 0.85);
    }
  });

  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.wallThick, L.recessDepth, 0.007 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('tray_body', trayGeo, matTrayMetal));
  trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const rimHalfW = L.trayW * 0.5 - L.wallThick * 0.35;
  const rimHalfD = L.trayD * 0.5 - L.wallThick * 0.35;
  const rimY = L.footH + L.trayH + L.rRim * 0.25;
  const cornerCut = 0.026 * S;
  const rimPts = [
    [-rimHalfW + cornerCut, rimY, rimHalfD],
    [rimHalfW - cornerCut, rimY, rimHalfD],
    [rimHalfW, rimY, rimHalfD - cornerCut],
    [rimHalfW, rimY, -rimHalfD + cornerCut],
    [rimHalfW - cornerCut, rimY, -rimHalfD],
    [-rimHalfW + cornerCut, rimY, -rimHalfD],
    [-rimHalfW, rimY, -rimHalfD + cornerCut],
    [-rimHalfW, rimY, rimHalfD - cornerCut]
  ];
  const rimGeo = bakeConvexEdgeHighlight(makeTaperedTube(rimPts, L.rRim, 32, 8, { closed: true, profile: 'round' }));
  const rimMesh = markNamedPart(makeMesh('tray_rolled_rim', rimGeo, matTrayMetal));
  animGroup.add(rimMesh);
  rimGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.footH + 0.004 * S, 0.036 * S, 0.005 * S, 1, 2.4));
  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.trayH * 0.72, 0.032 * S, 0.006 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`tray_foot_${tag}`, footGeo, matFoot);
      foot.position.set(sx * (L.trayW * 0.5 - 0.042 * S), (L.footH + 0.004 * S) * 0.5, sz * (L.trayD * 0.5 - 0.042 * S));
      animGroup.add(foot);

      const gusset = makeMesh(`tray_corner_gusset_${tag}`, gussetGeo, matTrim);
      gusset.position.set(sx * (L.trayW * 0.5 - 0.011 * S), L.footH + L.trayH * 0.48, sz * (L.trayD * 0.5 - 0.011 * S));
      animGroup.add(gusset);

      const rivet = makeMesh(`tray_corner_rivet_${tag}`, rivetGeo, matTrim);
      rivet.position.set(sx * (L.trayW * 0.5 - 0.012 * S), rimY + L.rRim * 0.65, sz * (L.trayD * 0.5 - 0.012 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  gussetGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.018 * S, 0.008 * S, 0.003 * S, 1, 2.6));
  const frontPlaque = markNamedPart(makeMesh('tray_front_plaque', plaqueGeo, matTrim));
  frontPlaque.position.set(0, L.footH + L.trayH * 0.52, L.trayD * 0.5 + 0.002 * S);
  animGroup.add(frontPlaque);

  const backRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW * 0.34, 0.014 * S, 0.007 * S, 0.003 * S, 1, 2.5));
  for (const [bi, bx] of [[1, -L.trayW * 0.22], [2, L.trayW * 0.22]]) {
    const backRib = makeMesh(`tray_back_rib_${bi}`, backRibGeo, matTrim);
    backRib.position.set(bx, L.footH + L.trayH * 0.50, -L.trayD * 0.5 - 0.0015 * S);
    animGroup.add(backRib);
  }
  backRibGeo.dispose();

  for (const sx of [-1, 1]) {
    const pRiv = makeMesh(`tray_plaque_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matTrayMetal);
    pRiv.position.set(sx * 0.036 * S, L.footH + L.trayH * 0.52, L.trayD * 0.5 + 0.006 * S);
    animGroup.add(pRiv);
  }
  plaqueGeo.dispose();

  const parchmentW = L.innerW - 0.014 * S;
  const parchmentD = L.innerD - 0.014 * S;
  const parchmentGeo = makeRoundedBox(parchmentW, L.parchmentH, parchmentD, 0.002 * S, 1, 2.2);
  const parchmentMesh = markNamedPart(makeMesh('tray_parchment_liner', parchmentGeo, matParchment));
  parchmentMesh.position.set(0, L.cavityFloorY + L.parchmentH * 0.5 + 0.002 * S, 0);
  animGroup.add(parchmentMesh);
  parchmentGeo.dispose();

  const matStampDecal = makeCanvasDecal('mat_parchment_stamp', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8844A';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#8C5828';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PATISSERIE', w * 0.5, h * 0.44, w - 52);
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillStyle = '#B07638';
    ctx2d.fillText('FRESH BAKED', w * 0.5, h * 0.72, w - 60);
  }, { width: 256, height: 128, roughness: 0.84, metalness: 0.0 });
  mountSurfaceDecal('tray_bakery_decal', parchmentMesh, matStampDecal, [parchmentW * 0.58, parchmentD * 0.42], {
    face: '+y',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  if (hasSideHandles) {
    const mountPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.022 * S, 0.096 * S, 0.003 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const mountX = sx * (L.trayW * 0.5 + 0.002 * S);
      const plate = markNamedPart(makeMesh(`tray_handle_plate_${sideTag}`, mountPlateGeo, matTrim));
      plate.position.set(mountX, L.footH + L.trayH * 0.58, 0);
      animGroup.add(plate);

      for (const sz of [-1, 1]) {
        const hRiv = makeMesh(`tray_handle_rivet_${sideTag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matTrayMetal);
        hRiv.position.set(sx * (L.trayW * 0.5 + 0.006 * S), L.footH + L.trayH * 0.58, sz * 0.036 * S);
        animGroup.add(hRiv);
      }

      const hPts = [
        [sx * (L.trayW * 0.5 - 0.004 * S), L.footH + L.trayH * 0.58, -0.034 * S],
        [sx * (L.trayW * 0.5 + 0.028 * S), L.footH + L.trayH * 0.78, -0.030 * S],
        [sx * (L.trayW * 0.5 + 0.044 * S), L.footH + L.trayH * 0.96, 0],
        [sx * (L.trayW * 0.5 + 0.028 * S), L.footH + L.trayH * 0.78, 0.030 * S],
        [sx * (L.trayW * 0.5 - 0.004 * S), L.footH + L.trayH * 0.58, 0.034 * S]
      ];
      const handleGeo = bakeConvexEdgeHighlight(makeTaperedTube(hPts, L.rHandle, 14, 8, { profile: 'round' }));
      const handle = markNamedPart(makeMesh(`tray_side_handle_${sideTag}`, handleGeo, matTrim));
      animGroup.add(handle);
      handleGeo.dispose();
    }
    mountPlateGeo.dispose();
  }
  rivetGeo.dispose();

  if (pastryCount > 0) {
    const cols = pastryCount === 6 ? 3 : 2;
    const rows = pastryCount === 2 ? 1 : 2;
    const usableW = L.innerW - 0.042 * S;
    const usableD = L.innerD - 0.042 * S;
    const cellW = usableW / cols;
    const cellD = usableD / rows;
    const rPastry = Math.min(cellW * 0.42, cellD * 0.42, 0.056 * S);

    const tartShellGeo = makeLatheProfile([
      [0, 0],
      [rPastry * 0.78, 0],
      [rPastry * 0.96, rPastry * 0.36],
      [rPastry * 0.88, rPastry * 0.52],
      [rPastry * 0.68, rPastry * 0.40],
      [0, rPastry * 0.32]
    ], 14);
    const jamDomeGeo = makeSmoothBlob(rPastry * 0.58, {
      wSeg: 10, hSeg: 8, amp: 0.06, freq: 3.0, scaleX: 1.0, scaleY: 0.46, scaleZ: 1.0, seed: 11
    });
    const berryGeo = new THREE.SphereGeometry(rPastry * 0.14, 8, 6);

    const bunBaseGeo = makeRoundedBox(rPastry * 1.72, rPastry * 0.72, rPastry * 1.72, rPastry * 0.32, 2, 2.2);
    const icingCapGeo = makeSmoothBlob(rPastry * 0.68, {
      wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.8, scaleX: 1.05, scaleY: 0.28, scaleZ: 1.02, seed: 19
    });

    const croissantPts = [
      [-rPastry * 0.92, rPastry * 0.22, -rPastry * 0.42],
      [-rPastry * 0.58, rPastry * 0.34, rPastry * 0.14],
      [0, rPastry * 0.42, rPastry * 0.32],
      [rPastry * 0.58, rPastry * 0.34, rPastry * 0.14],
      [rPastry * 0.92, rPastry * 0.22, -rPastry * 0.42]
    ];
    const croissantRadii = [rPastry * 0.18, rPastry * 0.36, rPastry * 0.46, rPastry * 0.36, rPastry * 0.18];
    const croissantGeo = makeTaperedTube(croissantPts, croissantRadii, 16, 10, { profile: 'round' });
    const ribBandGeo = makeSmoothBlob(rPastry * 0.38, {
      wSeg: 10, hSeg: 6, amp: 0.04, freq: 2.0, scaleX: 0.52, scaleY: 0.98, scaleZ: 1.05, seed: 5
    });

    let pIndex = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (pIndex >= pastryCount) break;
        const px = -usableW * 0.5 + cellW * (c + 0.5);
        const pz = -usableD * 0.5 + cellD * (r + 0.5);
        const microYaw = (rand() - 0.5) * 0.34;
        const microTiltX = (rand() - 0.5) * 0.04;
        const microTiltZ = (rand() - 0.5) * 0.04;
        const kind = pIndex % 3;
        const pGroup = new THREE.Group();
        pGroup.name = `pastry_item_${pIndex + 1}`;
        pGroup.position.set(px, L.pastryBaseY - 0.002 * S, pz);
        pGroup.rotation.set(microTiltX, microYaw, microTiltZ);

        if (kind === 0) {
          const body = markNamedPart(makeMesh(`croissant_body_${pIndex + 1}`, croissantGeo, matCrust));
          pGroup.add(body);
          for (const [bi, bx] of [[1, -rPastry * 0.24], [2, 0], [3, rPastry * 0.24]]) {
            const band = makeMesh(`croissant_band_${pIndex + 1}_${bi}`, ribBandGeo, matCrustDark);
            band.position.set(bx, rPastry * 0.44, rPastry * 0.24 - Math.abs(bx) * 0.18);
            pGroup.add(band);
          }
        } else if (kind === 1) {
          const shell = markNamedPart(makeMesh(`tart_shell_${pIndex + 1}`, tartShellGeo, matCrust));
          pGroup.add(shell);
          const jam = makeMesh(`tart_jam_${pIndex + 1}`, jamDomeGeo, matGlaze);
          jam.position.set(0, rPastry * 0.42, 0);
          pGroup.add(jam);
          const berry = makeMesh(`tart_berry_${pIndex + 1}`, berryGeo, matIcing);
          berry.position.set(rPastry * 0.12, rPastry * 0.62, rPastry * 0.06);
          pGroup.add(berry);
        } else {
          const bun = markNamedPart(makeMesh(`cinnamon_bun_${pIndex + 1}`, bunBaseGeo, matCrust));
          bun.position.set(0, rPastry * 0.36, 0);
          pGroup.add(bun);
          const swirlPts = [];
          for (let k = 0; k <= 10; k++) {
            const t = k / 10;
            const ang = t * Math.PI * 3.4;
            const rad = rPastry * (0.08 + 0.52 * t);
            swirlPts.push([Math.cos(ang) * rad, rPastry * 0.72, Math.sin(ang) * rad]);
          }
          const swirlGeo = makeTaperedTube(swirlPts, rPastry * 0.075, 14, 6, { profile: 'round' });
          pGroup.add(makeMesh(`cinnamon_swirl_${pIndex + 1}`, swirlGeo, matCrustDark));
          swirlGeo.dispose();
          const icing = makeMesh(`cinnamon_icing_${pIndex + 1}`, icingCapGeo, matIcing);
          icing.position.set(0, rPastry * 0.76, 0);
          pGroup.add(icing);
        }

        animGroup.add(pGroup);
        pIndex += 1;
      }
    }

    tartShellGeo.dispose();
    jamDomeGeo.dispose();
    berryGeo.dispose();
    bunBaseGeo.dispose();
    icingCapGeo.dispose();
    croissantGeo.dispose();
    ribBandGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.footH + L.trayH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', animGroup, [0, L.pastryBaseY + 0.002 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_pastry_tray',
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