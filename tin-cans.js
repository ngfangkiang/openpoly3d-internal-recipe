// Asset: tin_cans | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Style: vinyl_chibi

export const meta = {
  id: 'tin_cans',
  name: 'Stylized Pantry Tin Cans',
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
  affordances: ['collectible_pickup', 'consumable_food', 'stackable_prop', 'customizable_colorway'],
  sceneTags: ['tin_cans', 'canned_food', 'food', 'pantry', 'kitchen', 'survival', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center pickup anchor for carrying or spawning the tin can cluster',
    top_stack: 'Top center of the stack for placing utensils or small pantry props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tomato_soup',
      options: ['tomato_soup', 'golden_peach', 'baked_beans']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    canCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    canHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.20,
      min: 0.16,
      max: 0.24,
      step: 0.02
    },
    hasOpenCan: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openRatio: {
      type: 'number',
      group: 'state',
      default: 0.7,
      min: 0.0,
      max: 1.0,
      step: 0.1
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Tomato Soup Stack',
      values: { colorway: 'tomato_soup', accentColor: '', canCount: 3, canHeight: 0.20, hasOpenCan: true, openRatio: 0.7, scale: 1.0 }
    },
    compact_min: {
      label: 'Sealed Pantry Pair',
      values: { colorway: 'baked_beans', accentColor: '', canCount: 2, canHeight: 0.16, hasOpenCan: false, openRatio: 0.0, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Peach Ration Pack',
      values: { colorway: 'golden_peach', accentColor: '', canCount: 4, canHeight: 0.24, hasOpenCan: true, openRatio: 0.8, scale: 1.25 }
    },
    night_or_state: {
      label: 'Wide-Open Soup Can',
      values: { colorway: 'tomato_soup', accentColor: '#FF9E2C', canCount: 3, canHeight: 0.22, hasOpenCan: true, openRatio: 1.0, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Full Sealed Ration Bundle',
      values: { colorway: 'baked_beans', accentColor: '#3FB950', canCount: 4, canHeight: 0.18, hasOpenCan: false, openRatio: 0.0, scale: 1.0 }
    }
  },
  relatedAssets: [
    'vintage_can_opener',
    'wooden_pantry_crate',
    'glass_jam_jar',
    'camping_enamel_mug'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
    makeSmoothBlob, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tomato_soup', 'golden_peach', 'baked_beans'], 'tomato_soup');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const canCount = clampInt(options.canCount, 2, 4, 3);
  const canHeight = clamp(options.canHeight, 0.16, 0.24, 0.20);
  const hasOpenCan = options.hasOpenCan !== undefined ? Boolean(options.hasOpenCan) : true;
  const openRatio = clamp(options.openRatio, 0.0, 1.0, 0.7);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, canCount, canHeight, hasOpenCan, openRatio, scale: scaleVal
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    tomato_soup: {
      label: '#C93B4B', band: '#FFF5E4', emblem: '#E8533F',
      sauce: '#B8292F', chunk: '#E34E36', garnish: '#3B8C5A',
      tab: '#D8A84E', title: 'TOMATO', sub: 'SOUP'
    },
    golden_peach: {
      label: '#DE852B', band: '#FFF8E8', emblem: '#F5B841',
      sauce: '#E89B2D', chunk: '#FFBE55', garnish: '#4E9E56',
      tab: '#E0B552', title: 'PEACH', sub: 'HALVES'
    },
    baked_beans: {
      label: '#2D68C4', band: '#F9ECD4', emblem: '#D96B27',
      sauce: '#9B3A1E', chunk: '#C96C38', garnish: '#4A8A48',
      tab: '#B8C4D0', title: 'BAKED', sub: 'BEANS'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.tomato_soup;
  const labelHex = resolveHex(accentColor, pal.label);

  const S = scaleVal;
  const rCan = 0.088 * S;
  const rRim = rCan * 1.065;
  const hCan = canHeight * S;
  const rShort = 0.076 * S;
  const hShort = 0.092 * S;
  const stackH = canCount >= 3 ? hCan * 2 - 0.004 * S : hCan;
  const L = strictLayout({
    S, rCan, rRim, hCan, rShort, hShort, stackH,
    rimH: 0.014 * S,
    labelBotY: hCan * 0.17,
    labelTopY: hCan * 0.83,
    rLabel: rCan + 0.005 * S,
    centerY: stackH * 0.5,
    topStackY: stackH + (hasOpenCan ? 0.010 * S : 0.004 * S)
  });

  const matTin = makeMat('mat_tin_metal', 'metal_hardware', {
    color: '#C8D1DA', roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTinDark = makeMat('mat_tin_dark', 'metal_hardware', {
    color: '#525A66', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matTab = makeMat('mat_pulltab_brass', 'metal_hardware', {
    color: pal.tab, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLabel = makeMat('mat_label_paper', 'primary_surface', {
    color: labelHex, roughness: 0.80, metalness: 0.0, microKind: 'cloth'
  });
  const matBand = makeMat('mat_label_band', 'secondary_trim', {
    color: pal.band, roughness: 0.76, metalness: 0.0
  });
  const matSauce = makeMat('mat_food_sauce', 'organic_skin', {
    color: pal.sauce, roughness: 0.14, metalness: 0.04, aoMode: 'warm'
  });
  const matChunk = makeMat('mat_food_chunk', 'organic_skin', {
    color: pal.chunk, roughness: 0.22, metalness: 0.02, aoMode: 'warm'
  });
  const matGarnish = makeMat('mat_food_garnish', 'cloth_accent', {
    color: pal.garnish, roughness: 0.44, metalness: 0.02
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tomato_soup;
    const lbl = rHex(applied.accentColor, p.label);
    if (matByName.mat_label_paper) matByName.mat_label_paper.color.set(lbl);
    if (matByName.mat_label_band) matByName.mat_label_band.color.set(p.band);
    if (matByName.mat_food_sauce) matByName.mat_food_sauce.color.set(p.sauce);
    if (matByName.mat_food_chunk) matByName.mat_food_chunk.color.set(p.chunk);
    if (matByName.mat_food_garnish) matByName.mat_food_garnish.color.set(p.garnish);
    if (matByName.mat_pulltab_brass) matByName.mat_pulltab_brass.color.set(p.tab);
  });

  const matFrontDecal = makeCanvasDecal('mat_can_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.band;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = labelHex;
    ctx2d.fillRect(0, 0, w, h * 0.48);
    ctx2d.strokeStyle = pal.tab;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = pal.band;
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.title, w * 0.5, h * 0.24, w - 36);

    ctx2d.fillStyle = pal.emblem;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.50, 34, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.band;
    ctx2d.lineWidth = 5;
    ctx2d.stroke();

    ctx2d.fillStyle = pal.garnish;
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5 + 10, h * 0.50 - 24, 14, 7, -0.45, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#3B2820';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText(pal.sub, w * 0.5, h * 0.78, w - 36);
  }, { width: 256, height: 256, roughness: 0.72, metalness: 0.0 });

  const matBackDecal = makeCanvasDecal('mat_can_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.band;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B2820';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);

    ctx2d.fillStyle = '#3B2820';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NET WT 400G', w * 0.5, h * 0.24, w - 40);

    for (let i = 0; i < 4; i++) {
      ctx2d.fillRect(28, h * (0.38 + i * 0.08), w - 56, 5);
    }
    for (let b = 0; b < 14; b++) {
      const bw = b % 3 === 0 ? 7 : 4;
      ctx2d.fillRect(36 + b * 13, h * 0.72, bw, 46);
    }
  }, { width: 256, height: 256, roughness: 0.74, metalness: 0.0 });

  const buildClosedCanGeo = (r, h) => {
    const rr = r * 1.065;
    const rh = 0.013 * S;
    const ribIn = r * 0.968;
    const ribOut = r * 1.018;
    const pts = [
      [0, 0.005 * S], [r * 0.86, 0.005 * S], [r * 0.94, 0], [rr, 0.003 * S], [rr, rh],
      [r, rh + 0.004 * S],
      [ribOut, h * 0.11], [ribIn, h * 0.135], [r, h * 0.16],
      [r, h * 0.84],
      [ribIn, h * 0.865], [ribOut, h * 0.89],
      [r, h - rh - 0.004 * S], [rr, h - rh], [rr, h - 0.003 * S], [r * 0.94, h],
      [r * 0.86, h - 0.009 * S], [r * 0.62, h - 0.007 * S], [r * 0.54, h - 0.010 * S],
      [r * 0.28, h - 0.008 * S], [0, h - 0.008 * S]
    ];
    return makeLatheProfile(pts, 22);
  };

  const buildOpenCanGeo = (r, h) => {
    const rr = r * 1.065;
    const rh = 0.013 * S;
    const ribIn = r * 0.968;
    const ribOut = r * 1.018;
    const innerR = r * 0.91;
    const cavityBotY = h * 0.72;
    const pts = [
      [0, 0.005 * S], [r * 0.86, 0.005 * S], [r * 0.94, 0], [rr, 0.003 * S], [rr, rh],
      [r, rh + 0.004 * S],
      [ribOut, h * 0.11], [ribIn, h * 0.135], [r, h * 0.16],
      [r, h * 0.84],
      [ribIn, h * 0.865], [ribOut, h * 0.89],
      [r, h - rh - 0.004 * S], [rr, h - rh], [rr, h - 0.003 * S], [r * 0.95, h],
      [innerR, h - 0.004 * S], [innerR, cavityBotY], [0, cavityBotY]
    ];
    return makeLatheProfile(pts, 22);
  };

  const buildLabelSleeveGeo = (r, h) => {
    const rl = r + 0.005 * S;
    const y0 = h * 0.175;
    const y1 = h * 0.825;
    return makeLatheProfile([
      [r, y0], [rl, y0 + 0.003 * S], [rl, y1 - 0.003 * S], [r, y1]
    ], 22);
  };

  const buildBandGeo = (r, y0, y1) => {
    const rb = r + 0.0075 * S;
    return makeLatheProfile([
      [r + 0.004 * S, y0], [rb, y0 + 0.002 * S], [rb, y1 - 0.002 * S], [r + 0.004 * S, y1]
    ], 22);
  };

  const pullTabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.016 * S, -0.024 * S], [0.016 * S, -0.024 * S],
      [0.021 * S, 0.008 * S], [0.014 * S, 0.026 * S],
      [-0.014 * S, 0.026 * S], [-0.021 * S, 0.008 * S]
    ],
    0.006 * S, 0.002 * S,
    {
      axis: 'y',
      cornerRadius: 0.006 * S,
      bevelSegments: 1,
      holes: [[
        [-0.009 * S, -0.002 * S], [0.009 * S, -0.002 * S],
        [0.009 * S, 0.016 * S], [-0.009 * S, 0.016 * S]
      ]]
    }
  ));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);

  const closedTallGeo = buildClosedCanGeo(L.rCan, L.hCan);
  const labelTallGeo = buildLabelSleeveGeo(L.rCan, L.hCan);
  const topBandTallGeo = buildBandGeo(L.rCan, L.hCan * 0.77, L.hCan * 0.815);
  const botBandTallGeo = buildBandGeo(L.rCan, L.hCan * 0.185, L.hCan * 0.23);

  const addPullTabOnLid = (parent, namePrefix, yDeck, yawRad) => {
    const tabGrp = makeGroup(`${namePrefix}_tab_grp`);
    tabGrp.position.set(0, yDeck, 0);
    tabGrp.rotation.y = yawRad;
    parent.add(tabGrp);

    const tab = makeMesh(`${namePrefix}_pulltab`, pullTabGeo, matTab);
    tab.position.set(0, 0.004 * S, 0.016 * S);
    tabGrp.add(tab);

    const riv = makeMesh(`${namePrefix}_rivet`, rivetGeo, matTinDark);
    riv.position.set(0, 0.005 * S, -0.004 * S);
    tabGrp.add(riv);
  };

  const addCanAssembly = (idx, posXYZ, yawRad, isOpen, isShort) => {
    const r = isShort ? L.rShort : L.rCan;
    const h = isShort ? L.hShort : L.hCan;
    const canGrp = makeGroup(`tin_can_${idx}_grp`);
    canGrp.position.set(posXYZ[0], posXYZ[1], posXYZ[2]);
    canGrp.rotation.y = yawRad;
    animGroup.add(canGrp);

    let bodyGeo = closedTallGeo;
    let disposeBody = false;
    if (isOpen) {
      bodyGeo = buildOpenCanGeo(r, h);
      disposeBody = true;
    } else if (isShort) {
      bodyGeo = buildClosedCanGeo(r, h);
      disposeBody = true;
    }
    const bodyMesh = markNamedPart(makeMesh(`tin_can_${idx}_body`, bodyGeo, matTin));
    canGrp.add(bodyMesh);
    if (disposeBody) bodyGeo.dispose();

    let lblGeo = labelTallGeo;
    let disposeLbl = false;
    if (isShort) {
      lblGeo = buildLabelSleeveGeo(r, h);
      disposeLbl = true;
    }
    const lblMesh = makeMesh(`tin_can_${idx}_label`, lblGeo, matLabel);
    canGrp.add(lblMesh);
    if (disposeLbl) lblGeo.dispose();

    if (!isShort) {
      canGrp.add(makeMesh(`tin_can_${idx}_band_top`, topBandTallGeo, matBand));
      canGrp.add(makeMesh(`tin_can_${idx}_band_bot`, botBandTallGeo, matBand));
    } else {
      const sbGeo = buildBandGeo(r, h * 0.22, h * 0.34);
      canGrp.add(makeMesh(`tin_can_${idx}_band_short`, sbGeo, matBand));
      sbGeo.dispose();
    }

    const decalH = isShort ? h * 0.56 : h * 0.54;
    const decalW = isShort ? r * 1.18 : r * 1.24;
    mountSurfaceDecal(`tin_can_${idx}_front_decal`, lblMesh, matFrontDecal, [decalW, decalH], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      conformToSurface: true,
      parent: canGrp
    });
    mountSurfaceDecal(`tin_can_${idx}_back_decal`, lblMesh, matBackDecal, [decalW * 0.88, decalH * 0.85], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      conformToSurface: true,
      parent: canGrp
    });

    if (!isOpen) {
      addPullTabOnLid(canGrp, `tin_can_${idx}`, h - 0.007 * S, (rand() - 0.5) * 0.9);
    } else {
      const sauceY = h * 0.84;
      const sauceGeo = makeLatheProfile([
        [0, h * 0.725], [r * 0.89, h * 0.725],
        [r * 0.89, sauceY], [r * 0.55, sauceY + 0.007 * S], [0, sauceY + 0.009 * S]
      ], 18);
      canGrp.add(markNamedPart(makeMesh(`tin_can_${idx}_sauce`, sauceGeo, matSauce)));
      sauceGeo.dispose();

      const chunkPositions = [
        [-0.026, 0.007, 0.018, 1.05],
        [0.028, 0.006, 0.020, 0.95],
        [0.004, 0.009, -0.024, 1.10],
        [-0.030, 0.005, -0.018, 0.88],
        [0.024, 0.007, -0.014, 0.92]
      ];
      for (const [ci, [cx, cy, cz, cs]] of chunkPositions.entries()) {
        const cGeo = makeSmoothBlob(0.019 * S * cs, {
          wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.8,
          scaleX: 1.15, scaleY: 0.68, scaleZ: 0.95, seed: 13 + ci * 7
        });
        const chunk = makeMesh(`tin_can_${idx}_chunk_${ci + 1}`, cGeo, matChunk);
        chunk.position.set(cx * S, sauceY + cy * S, cz * S);
        chunk.rotation.set((rand() - 0.5) * 0.4, rand() * Math.PI, (rand() - 0.5) * 0.4);
        canGrp.add(chunk);
        cGeo.dispose();
      }

      const leafGeo = makeSmoothBlob(0.014 * S, {
        wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.2, scaleX: 1.45, scaleY: 0.25, scaleZ: 0.75, seed: 91
      });
      const leaf = makeMesh(`tin_can_${idx}_garnish`, leafGeo, matGarnish);
      leaf.position.set(0.006 * S, sauceY + 0.014 * S, 0.004 * S);
      leaf.rotation.set(0.18, 0.6, -0.22);
      canGrp.add(leaf);
      leafGeo.dispose();

      const rLid = r * 0.89;
      const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', canGrp, [0, h - 0.005 * S, -rLid], {
        role: 'lid_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-115, 0] },
        defaultOpenRatio: openRatio
      }));
      const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openRatio * 1.85, 0, 0] });

      const lidDiscGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [rLid, 0], [rLid, 0.005 * S], [rLid * 0.72, 0.007 * S],
        [rLid * 0.62, 0.004 * S], [rLid * 0.34, 0.006 * S], [0, 0.006 * S]
      ], 20));
      const lidDisc = markNamedPart(makeMesh('tin_can_peeled_lid', lidDiscGeo, matTin));
      lidDisc.position.set(0, 0, rLid);
      lidOffset.add(lidDisc);
      lidDiscGeo.dispose();

      const tabOnLid = makeMesh('tin_can_lid_pulltab', pullTabGeo, matTab);
      tabOnLid.position.set(0, 0.008 * S, rLid + 0.018 * S);
      lidOffset.add(tabOnLid);

      const lidRiv = makeMesh('tin_can_lid_rivet', rivetGeo, matTinDark);
      lidRiv.position.set(0, 0.008 * S, rLid - 0.004 * S);
      lidOffset.add(lidRiv);
    }
  };

  if (canCount === 2) {
    addCanAssembly(1, [-L.rCan * 1.14, 0, 0.012 * S], 0.14, hasOpenCan, false);
    addCanAssembly(2, [L.rCan * 1.14, 0, -0.018 * S], -0.22, false, false);
  } else {
    addCanAssembly(1, [-L.rCan * 1.12, 0, 0.014 * S], 0.18, false, false);
    addCanAssembly(2, [L.rCan * 1.12, 0, -0.022 * S], -0.24, false, false);
    addCanAssembly(3, [0, L.hCan - 0.004 * S, -0.004 * S], -0.06, hasOpenCan, false);
    if (canCount >= 4) {
      addCanAssembly(4, [0.068 * S, 0, L.rCan * 2.18], 0.35, false, true);
    }
  }

  closedTallGeo.dispose();
  labelTallGeo.dispose();
  topBandTallGeo.dispose();
  botBandTallGeo.dispose();
  pullTabGeo.dispose();
  rivetGeo.dispose();

  const openerGrp = makeGroup('can_opener_grp');
  openerGrp.position.set(-L.rCan * 1.28, 0, L.rCan * 1.62);
  openerGrp.rotation.y = 0.58;
  animGroup.add(openerGrp);

  const openerHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.016 * S, 0.088 * S, 0.006 * S, 2, 2.4));
  const openerHandle = markNamedPart(makeMesh('can_opener_handle', openerHandleGeo, matLabel));
  openerHandle.position.set(0, 0.008 * S, 0.028 * S);
  openerGrp.add(openerHandle);
  openerHandleGeo.dispose();

  const openerShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.008 * S, 0.064 * S, 0.003 * S, 1, 2.6));
  const openerShaft = makeMesh('can_opener_shaft', openerShaftGeo, matTin);
  openerShaft.position.set(0, 0.008 * S, -0.040 * S);
  openerGrp.add(openerShaft);
  openerShaftGeo.dispose();

  const openerHookGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.012 * S, -0.016 * S], [0.012 * S, -0.016 * S], [0.015 * S, 0.006 * S], [0, 0.018 * S], [-0.015 * S, 0.006 * S]],
    0.006 * S, 0.0015 * S, { axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  const openerHook = makeMesh('can_opener_hook', openerHookGeo, matTab);
  openerHook.position.set(0, 0.009 * S, -0.072 * S);
  openerGrp.add(openerHook);
  openerHookGeo.dispose();

  addSocket('pickup_center', animGroup, [0, L.centerY, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', animGroup, [0, L.topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_tin_cans_cluster',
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