// Asset: stacked_tin_cans | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Pyramid stack of ribbed pantry tin cans with wrapped paper labels, pull-tabs, optional open food top & tray.

export const meta = {
  id: 'stacked_tin_cans',
  name: 'Stacked Tin Cans',
  pack: 'food_pack',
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
  affordances: ['collectible_pickup', 'consumable_food', 'pantry_prop', 'customizable_colorway'],
  sceneTags: ['food', 'tin', 'can', 'canned', 'pantry', 'rations', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grasp and pickup anchor for the stacked tin cans bundle'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tomato_soup',
      options: ['tomato_soup', 'camp_beans', 'sweet_corn']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tierCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 3,
      step: 1
    },
    hasOpenTopCan: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTrayBase: {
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
      label: 'Classic Tomato Soup Stack',
      values: { colorway: 'tomato_soup', accentColor: '', tierCount: 3, hasOpenTopCan: true, hasTrayBase: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sweet Corn Cluster',
      values: { colorway: 'sweet_corn', accentColor: '', tierCount: 2, hasOpenTopCan: false, hasTrayBase: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Camp Beans Display',
      values: { colorway: 'camp_beans', accentColor: '', tierCount: 3, hasOpenTopCan: true, hasTrayBase: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Pantry Night Rations',
      values: { colorway: 'tomato_soup', accentColor: '#FF9E2C', tierCount: 3, hasOpenTopCan: true, hasTrayBase: false, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Two-Tier Camp Tray',
      values: { colorway: 'camp_beans', accentColor: '#3B8C5A', tierCount: 2, hasOpenTopCan: true, hasTrayBase: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'wooden_pantry_crate',
    'camp_ration_mess_tin',
    'glass_jam_jar_trio',
    'vintage_can_opener'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tomato_soup', 'camp_beans', 'sweet_corn'], 'tomato_soup');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tierCount = clampInt(options.tierCount, 2, 3, 3);
  const hasOpenTopCan = options.hasOpenTopCan !== undefined ? Boolean(options.hasOpenTopCan) : true;
  const hasTrayBase = options.hasTrayBase !== undefined ? Boolean(options.hasTrayBase) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, tierCount, hasOpenTopCan, hasTrayBase, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    tomato_soup: {
      label: '#C93B4B',
      band: '#FFF6E5',
      food: '#D64532',
      morsel: '#E86A42',
      garnish: '#4F9E4A',
      tray: '#9C6B3F',
      seal: '#FF9E2C',
      title: 'TOMATO',
      sub: 'CLASSIC SOUP'
    },
    camp_beans: {
      label: '#2F6FD6',
      band: '#F5E8CE',
      food: '#8F4222',
      morsel: '#B85D34',
      garnish: '#56A846',
      tray: '#825530',
      seal: '#FFB838',
      title: 'BEANS',
      sub: 'CAMP RATION'
    },
    sweet_corn: {
      label: '#E0A82E',
      band: '#FFF8E8',
      food: '#F2C53D',
      morsel: '#FFE066',
      garnish: '#3B8C5A',
      tray: '#A67848',
      seal: '#FF6B35',
      title: 'CORN',
      sub: 'GOLDEN SWEET'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.tomato_soup;
  const accentHex = resolveHex(accentColor, pal.label);
  const sealHex = resolveHex(accentColor, pal.seal);

  const rCan = 0.064 * S;
  const rRim = 0.0685 * S;
  const rLabel = 0.0666 * S;
  const canH = 0.156 * S;
  const canStackStepY = canH - 0.004 * S;
  const canStepX = rRim * 2 + 0.007 * S;
  const canStepZ = canStepX * Math.sqrt(3) * 0.5;
  const trayH = 0.056 * S;
  const trayRecess = 0.034 * S;
  const trayWallT = 0.018 * S;
  const trayFloorY = hasTrayBase ? (trayH - trayRecess) : 0;
  const baseStartY = hasTrayBase ? (trayFloorY - 0.002 * S) : 0;
  const baseZFront = ((tierCount - 1) / 3) * canStepZ;
  const baseZBack = baseZFront - (tierCount - 1) * canStepZ;
  const trayCenterZ = (baseZFront + baseZBack) * 0.5;
  const trayInnerW = (tierCount - 1) * canStepX + rRim * 2 + 0.030 * S;
  const trayInnerD = (tierCount - 1) * canStepZ + rRim * 2 + 0.030 * S;
  const trayW = trayInnerW + trayWallT * 2;
  const trayD = trayInnerD + trayWallT * 2;
  const totalStackH = baseStartY + (tierCount - 1) * canStackStepY + canH;

  const L = strictLayout({
    S, tierCount, rCan, rRim, rLabel, canH, canStackStepY,
    canStepX, canStepZ, trayH, trayRecess, trayWallT, trayFloorY,
    baseStartY, baseZFront, baseZBack, trayCenterZ,
    trayInnerW, trayInnerD, trayW, trayD, totalStackH
  });

  const matTin = makeMat('mat_tin_metal', 'metal_hardware', {
    color: '#C2CCD6', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matTinDark = makeMat('mat_tin_seam', 'metal_hardware', {
    color: '#7E8A98', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
  });
  const matLabel = makeMat('mat_can_label', 'cloth_accent', {
    color: accentHex, roughness: 0.78, metalness: 0.02
  });
  const matBand = makeMat('mat_can_band', 'secondary_trim', {
    color: pal.band, roughness: 0.74, metalness: 0.02
  });
  const matTray = makeMat('mat_pantry_tray', 'wood_natural', {
    color: pal.tray, roughness: 0.74, metalness: 0.02, microKind: 'wood'
  });
  const matTrayBracket = makeMat('mat_tray_bracket', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
  });
  const matFood = makeMat('mat_can_food', 'organic_skin', {
    color: pal.food, roughness: 0.14, metalness: 0.04, clearcoat: 0.45, clearcoatRoughness: 0.14
  });
  const matMorsel = makeMat('mat_can_morsel', 'organic_skin', {
    color: pal.morsel, roughness: 0.22, metalness: 0.02
  });
  const matGarnish = makeMat('mat_can_garnish', 'organic_skin', {
    color: pal.garnish, roughness: 0.48, metalness: 0.0
  });
  const matSeal = makeMat('mat_can_seal', 'emissive_core', {
    color: sealHex, roughness: 0.16, metalness: 0.18,
    emissive: sealHex, emissiveIntensity: nightMode ? 1.25 : 0.08,
    dayEmissive: sealHex, dayEmissiveIntensity: 0.08,
    nightEmissive: sealHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tomato_soup;
    const aHex = rHex(applied.accentColor, p.label);
    const sHex = rHex(applied.accentColor, p.seal);
    if (matByName.mat_can_label) matByName.mat_can_label.color.set(aHex);
    if (matByName.mat_can_band) matByName.mat_can_band.color.set(p.band);
    if (matByName.mat_pantry_tray) matByName.mat_pantry_tray.color.set(p.tray);
    if (matByName.mat_can_food) matByName.mat_can_food.color.set(p.food);
    if (matByName.mat_can_morsel) matByName.mat_can_morsel.color.set(p.morsel);
    if (matByName.mat_can_garnish) matByName.mat_can_garnish.color.set(p.garnish);
    if (matByName.mat_can_seal) {
      matByName.mat_can_seal.color.set(sHex);
      setDayEmissive(matByName.mat_can_seal, sHex, 0.08);
      setNightEmissive(matByName.mat_can_seal, sHex, 1.25);
    }
  });

  const matFrontDecal = makeCanvasDecal('mat_can_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.band;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = accentHex;
    ctx2d.fillRect(0, 0, w, Math.round(h * 0.56));
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.title, w * 0.5, h * 0.30, w - 32);
    ctx2d.fillStyle = '#3A2C22';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText(pal.sub, w * 0.5, h * 0.72, w - 32);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.56, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 192, roughness: 0.72, metalness: 0.04 });

  const matBackDecal = makeCanvasDecal('mat_can_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF8EC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#2B3038';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'top';
    ctx2d.fillText('NUTRITION', 18, 16, w - 36);
    ctx2d.fillRect(18, 44, w - 36, 4);
    for (let li = 0; li < 4; li++) {
      ctx2d.fillRect(18, 58 + li * 16, w - 36, 2);
    }
    for (let bi = 0; bi < 10; bi++) {
      ctx2d.fillRect(22 + bi * 14, h - 38, bi % 2 === 0 ? 6 : 3, 22);
    }
  }, { width: 192, height: 160, roughness: 0.76, metalness: 0.02 });

  const closedCanGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCan * 0.90, 0],
    [L.rRim, 0.004 * S],
    [L.rRim, 0.012 * S],
    [L.rCan, 0.016 * S],
    [L.rCan, L.canH * 0.16],
    [L.rCan * 1.016, L.canH * 0.18],
    [L.rCan, L.canH * 0.20],
    [L.rCan, L.canH * 0.80],
    [L.rCan * 1.016, L.canH * 0.82],
    [L.rCan, L.canH * 0.84],
    [L.rCan, L.canH - 0.016 * S],
    [L.rRim, L.canH - 0.012 * S],
    [L.rRim, L.canH - 0.003 * S],
    [L.rCan * 0.93, L.canH],
    [L.rCan * 0.86, L.canH - 0.008 * S],
    [L.rCan * 0.56, L.canH - 0.006 * S],
    [L.rCan * 0.34, L.canH - 0.008 * S],
    [0, L.canH - 0.007 * S]
  ], 18));

  const openCanGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCan * 0.90, 0],
    [L.rRim, 0.004 * S],
    [L.rRim, 0.012 * S],
    [L.rCan, 0.016 * S],
    [L.rCan, L.canH - 0.016 * S],
    [L.rRim, L.canH - 0.012 * S],
    [L.rRim, L.canH - 0.003 * S],
    [L.rCan * 0.92, L.canH],
    [L.rCan * 0.88, L.canH - 0.006 * S],
    [L.rCan * 0.88, L.canH * 0.55],
    [0, L.canH * 0.55]
  ], 18));

  const labelSleeveGeo = makeLatheProfile([
    [L.rCan * 0.99, L.canH * 0.16],
    [L.rLabel, L.canH * 0.165],
    [L.rLabel, L.canH * 0.835],
    [L.rCan * 0.99, L.canH * 0.84]
  ], 18);

  const labelStripeGeo = makeLatheProfile([
    [L.rLabel, L.canH * 0.22],
    [L.rLabel + 0.0012 * S, L.canH * 0.225],
    [L.rLabel + 0.0012 * S, L.canH * 0.30],
    [L.rLabel, L.canH * 0.305]
  ], 18);

  const tabRingGeo = new THREE.TorusGeometry(0.014 * S, 0.0028 * S, 6, 12);
  const tabRivetGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.004 * S, 8);

  if (hasTrayBase) {
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.trayWallT, L.trayRecess, 0.008 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('pantry_tray_base', trayGeo, matTray));
    trayMesh.position.set(0, L.trayH * 0.5, L.trayCenterZ);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.trayH + 0.006 * S, 0.032 * S, 0.006 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const b = makeMesh(`tray_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matTrayBracket);
        b.position.set(sx * (L.trayW * 0.5 - 0.012 * S), L.trayH * 0.5, L.trayCenterZ + sz * (L.trayD * 0.5 - 0.012 * S));
        animGroup.add(b);
      }
      const handleGeo = makeRoundedBox(0.014 * S, 0.016 * S, L.trayD * 0.36, 0.005 * S, 1, 2.5);
      const handle = makeMesh(`tray_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matTrayBracket);
      handle.position.set(sx * (L.trayW * 0.5 + 0.006 * S), L.trayH * 0.58, L.trayCenterZ);
      animGroup.add(handle);
      handleGeo.dispose();
    }
    bumperGeo.dispose();

    const matTrayStencil = makeCanvasDecal('mat_tray_stencil', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#3E2A1A';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(5, 5, w - 10, h - 10);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(`PANTRY PACK · ${pal.title}`, w * 0.5, h * 0.5, w - 20);
    }, { width: 256, height: 56, roughness: 0.68, metalness: 0.06 });

    mountSurfaceDecal('tray_front_stencil', trayMesh, matTrayStencil, [L.trayW * 0.58, L.trayH * 0.58], {
      face: '+z',
      surfaceOffset: 0.0035 * S,
      parent: animGroup
    });
  }

  let canIndex = 0;
  let apexCanPos = [0, L.baseStartY + (L.tierCount - 1) * L.canStackStepY, 0];

  for (let tier = 0; tier < L.tierCount; tier++) {
    const nSide = L.tierCount - tier;
    const tierY = L.baseStartY + tier * L.canStackStepY;
    const tierZFront = ((nSide - 1) / 3) * L.canStepZ;

    for (let row = 0; row < nSide; row++) {
      const rowCols = nSide - row;
      const cz = tierZFront - row * L.canStepZ;

      for (let col = 0; col < rowCols; col++) {
        canIndex += 1;
        const cx = (col - (rowCols - 1) * 0.5) * L.canStepX;
        const isApex = (tier === L.tierCount - 1);
        const isOpenApex = isApex && hasOpenTopCan;
        const isFrontRow = (row === 0);
        const isRearMost = (tier === 0 && row === nSide - 1 && col === 0);

        if (isApex) apexCanPos = [cx, tierY, cz];

        const yawJitter = isFrontRow ? ((rand() - 0.5) * 0.14) : ((rand() - 0.5) * 0.45);
        const canGeo = isOpenApex ? openCanGeo : closedCanGeo;
        const canMesh = markNamedPart(makeMesh(`tin_can_${canIndex}`, canGeo, matTin));
        canMesh.position.set(cx, tierY, cz);
        canMesh.rotation.y = yawJitter;
        animGroup.add(canMesh);

        const sleeve = makeMesh(`tin_can_label_${canIndex}`, labelSleeveGeo, matLabel);
        sleeve.position.set(cx, tierY, cz);
        sleeve.rotation.y = yawJitter;
        animGroup.add(sleeve);

        const stripe = makeMesh(`tin_can_stripe_${canIndex}`, labelStripeGeo, matBand);
        stripe.position.set(cx, tierY, cz);
        stripe.rotation.y = yawJitter;
        animGroup.add(stripe);

        if (isFrontRow) {
          mountSurfaceDecal(`tin_can_front_art_${canIndex}`, sleeve, matFrontDecal, [L.rLabel * 1.42, L.canH * 0.54], {
            face: '+z',
            surfaceOffset: 0.0025 * S,
            conformToSurface: 'auto',
            parent: animGroup
          });
        } else if (isRearMost) {
          mountSurfaceDecal(`tin_can_back_art_${canIndex}`, sleeve, matBackDecal, [L.rLabel * 1.25, L.canH * 0.50], {
            face: '-z',
            surfaceOffset: 0.0025 * S,
            conformToSurface: 'auto',
            parent: animGroup
          });
        }

        if (!isOpenApex) {
          const tab = makeMesh(`tin_can_pulltab_${canIndex}`, tabRingGeo, matTinDark);
          tab.rotation.x = Math.PI * 0.5;
          tab.position.set(cx + Math.sin(yawJitter) * 0.016 * S, tierY + L.canH - 0.005 * S, cz + Math.cos(yawJitter) * 0.016 * S);
          animGroup.add(tab);

          const rivet = makeMesh(`tin_can_rivet_${canIndex}`, tabRivetGeo, matTinDark);
          rivet.position.set(cx, tierY + L.canH - 0.005 * S, cz);
          animGroup.add(rivet);
        }
      }
    }
  }

  closedCanGeo.dispose();
  openCanGeo.dispose();
  labelSleeveGeo.dispose();
  labelStripeGeo.dispose();
  tabRingGeo.dispose();
  tabRivetGeo.dispose();

  const sealGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
  const sealMesh = markNamedPart(makeMesh('pantry_quality_seal', sealGeo, matSeal, false));
  sealMesh.position.set(apexCanPos[0], apexCanPos[1] + L.canH * 0.50, apexCanPos[2] + L.rLabel + 0.006 * S);
  sealMesh.scale.set(1.0, 1.0, 0.42);
  animGroup.add(sealMesh);
  sealGeo.dispose();

  if (hasOpenTopCan) {
    const [ax, ay, az] = apexCanPos;
    const foodY = ay + L.canH * 0.80;

    const brothGeo = makeSmoothBlob(L.rCan * 0.86, {
      wSeg: 14, hSeg: 8, amp: 0.06, freq: 3.2, scaleX: 1.0, scaleY: 0.24, scaleZ: 1.0, seed: 11
    });
    const brothMesh = markNamedPart(makeMesh('apex_can_food_surface', brothGeo, matFood));
    brothMesh.position.set(ax, foodY, az);
    animGroup.add(brothMesh);
    brothGeo.dispose();

    const morselGeo = makeSmoothBlob(0.016 * S, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.8, scaleX: 1.15, scaleY: 0.72, scaleZ: 0.92, seed: 19
    });
    for (const [mi, mx, my, mz] of [
      [1, -0.020, 0.011, 0.014],
      [2, 0.018, 0.012, 0.012],
      [3, -0.004, 0.014, -0.018],
      [4, 0.022, 0.009, -0.010],
      [5, -0.022, 0.009, -0.008]
    ]) {
      const m = makeMesh(`apex_food_morsel_${mi}`, morselGeo, matMorsel);
      m.position.set(ax + mx * S, foodY + my * S, az + mz * S);
      m.rotation.set(0.25 * mi, 0.8 * mi, 0.18 * mi);
      animGroup.add(m);
    }
    morselGeo.dispose();

    const leafGeo = makeBeveledExtrude(
      [[0, 0], [0.012 * S, 0.008 * S], [0.022 * S, 0], [0.012 * S, -0.008 * S]],
      0.004 * S, 0.0015 * S, { axis: 'y', bevelSegments: 1 }
    );
    for (const [li, lx, lz, lrot] of [[1, -0.008, 0.006, 0.4], [2, 0.010, -0.005, -0.7]]) {
      const leaf = makeMesh(`apex_food_garnish_${li}`, leafGeo, matGarnish);
      leaf.position.set(ax + lx * S, foodY + 0.017 * S, az + lz * S);
      leaf.rotation.set(0.15, lrot, 0.1);
      animGroup.add(leaf);
    }
    leafGeo.dispose();

    const curledLidGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rCan * 0.84, 0],
      [L.rCan * 0.88, 0.004 * S],
      [L.rCan * 0.84, 0.007 * S],
      [0, 0.006 * S]
    ], 16));
    const openLid = markNamedPart(makeMesh('apex_can_open_lid', curledLidGeo, matTin));
    openLid.position.set(ax, ay + L.canH + 0.036 * S, az - L.rCan * 0.68);
    openLid.rotation.x = -1.16;
    animGroup.add(openLid);
    curledLidGeo.dispose();

    const hingeTabGeo = makeRoundedBox(0.022 * S, 0.014 * S, 0.010 * S, 0.003 * S, 1, 2.5);
    const hingeTab = makeMesh('apex_can_lid_hinge', hingeTabGeo, matTinDark);
    hingeTab.position.set(ax, ay + L.canH - 0.002 * S, az - L.rCan * 0.88);
    animGroup.add(hingeTab);
    hingeTabGeo.dispose();

    const spoonHandleGeo = makeRoundedBox(0.011 * S, 0.135 * S, 0.006 * S, 0.003 * S, 1, 2.6, 1.15);
    const spoonHandle = markNamedPart(makeMesh('apex_tasting_spoon', spoonHandleGeo, matTray));
    spoonHandle.position.set(ax + 0.024 * S, foodY + 0.044 * S, az + 0.008 * S);
    spoonHandle.rotation.set(0.12, -0.25, -0.36);
    animGroup.add(spoonHandle);
    spoonHandleGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.totalStackH * 0.5, L.trayCenterZ], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_stacked_cans_main',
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