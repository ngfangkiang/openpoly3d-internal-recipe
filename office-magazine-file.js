// Asset: office_magazine_file | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Multi-bay desktop magazine file organizer with slanted side cheeks, brass label holders, thumb-pull rings, and stylized magazines.
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'office_magazine_file',
  name: 'Desk Magazine File',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['surface_placement', 'document_storage', 'customizable_colorway'],
  sceneTags: ['office', 'desk', 'magazine', 'file', 'organizer', 'stationery', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Interior bay floor for placing extra folders, notebooks, or periodicals',
    top_stack: 'Top front spine ledge for clipping small desk signifiers or sticky notes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'nordic_birch',
      options: ['nordic_birch', 'walnut_brass', 'studio_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    slotCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasMagazines: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Nordic Dual Magazine File',
      values: { colorway: 'nordic_birch', accentColor: '', slotCount: 2, hasMagazines: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Single Slate File',
      values: { colorway: 'studio_slate', accentColor: '', slotCount: 1, hasMagazines: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Triple Walnut Archive',
      values: { colorway: 'walnut_brass', accentColor: '', slotCount: 3, hasMagazines: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late Night Studio Index',
      values: { colorway: 'studio_slate', accentColor: '#00E5FF', slotCount: 2, hasMagazines: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Empty Triple Walnut Rack',
      values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', slotCount: 3, hasMagazines: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'office_desk_organizer',
    'studio_pen_cup',
    'hardcover_archive_binder',
    'minimal_desk_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['nordic_birch', 'walnut_brass', 'studio_slate'], 'nordic_birch');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const slotCount = clampInt(options.slotCount, 1, 3, 2);
  const hasMagazines = options.hasMagazines !== undefined ? Boolean(options.hasMagazines) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({ colorway, accentColor, slotCount, hasMagazines, nightMode, scale: scaleVal });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'ergonomic_furniture',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    nordic_birch: {
      body: '#D8B98E',
      liner: '#E8DFD1',
      metal: '#D4A24C',
      rubber: '#3A414A',
      magA: '#2F6FD6',
      magB: '#C93B4B',
      magC: '#3B8C5A',
      paper: '#FFF6E5',
      glow: '#FF9E2C'
    },
    walnut_brass: {
      body: '#7A4F2B',
      liner: '#5A3A22',
      metal: '#E0AE4E',
      rubber: '#2A2F36',
      magA: '#C93B4B',
      magB: '#2F6FD6',
      magC: '#D4A24C',
      paper: '#F7EBD5',
      glow: '#FF9E2C'
    },
    studio_slate: {
      body: '#454D5A',
      liner: '#2E333B',
      metal: '#B8C4D0',
      rubber: '#20242B',
      magA: '#00A8CC',
      magB: '#FF6B6B',
      magC: '#F2B83B',
      paper: '#EEF5FB',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.nordic_birch;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bayInnerW = 0.096 * S;
  const wallT = 0.015 * S;
  const divT = 0.010 * S;
  const totalW = slotCount * bayInnerW + wallT * 2 + Math.max(0, slotCount - 1) * divT;
  const fileD = 0.255 * S;
  const halfD = fileD * 0.5;
  const footH = 0.012 * S;
  const baseH = 0.018 * S;
  const frontH = 0.305 * S;
  const backH = 0.150 * S;
  const frontWallZ = halfD - wallT * 0.5 - 0.005 * S;
  const backWallZ = -halfD + wallT * 0.5 + 0.005 * S;
  const floorY = footH + baseH;

  const L = strictLayout({
    S, slotCount, bayInnerW, wallT, divT, totalW, fileD, halfD,
    footH, baseH, frontH, backH, frontWallZ, backWallZ, floorY
  });

  const smooth = roleProfile.smoothness || 2.45;
  const matBody = makeMat('mat_file_body', 'wood_natural', {
    color: pal.body, roughness: 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matLiner = makeMat('mat_file_liner', 'secondary_trim', {
    color: pal.liner, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matHardware = makeMat('mat_file_hardware', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_file_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matPaper = makeMat('mat_file_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.80, metalness: 0.01
  });
  const matMagA = makeMat('mat_mag_cover_a', 'primary_surface', {
    color: pal.magA, roughness: 0.38, metalness: 0.04, surfaceFinish: 'satin'
  });
  const matMagB = makeMat('mat_mag_cover_b', 'primary_surface', {
    color: pal.magB, roughness: 0.42, metalness: 0.04, surfaceFinish: 'satin'
  });
  const matMagC = makeMat('mat_mag_cover_c', 'secondary_trim', {
    color: pal.magC, roughness: 0.40, metalness: 0.04, surfaceFinish: 'satin'
  });
  const matLed = makeMat('mat_file_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.nordic_birch;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_file_body) matByName.mat_file_body.color.set(p.body);
    if (matByName.mat_file_liner) matByName.mat_file_liner.color.set(p.liner);
    if (matByName.mat_file_hardware) matByName.mat_file_hardware.color.set(p.metal);
    if (matByName.mat_file_rubber) matByName.mat_file_rubber.color.set(p.rubber);
    if (matByName.mat_file_paper) matByName.mat_file_paper.color.set(p.paper);
    if (matByName.mat_mag_cover_a) matByName.mat_mag_cover_a.color.set(p.magA);
    if (matByName.mat_mag_cover_b) matByName.mat_mag_cover_b.color.set(p.magB);
    if (matByName.mat_mag_cover_c) matByName.mat_mag_cover_c.color.set(p.magC);
    if (matByName.mat_file_led) {
      matByName.mat_file_led.color.set(gHex);
      setDayEmissive(matByName.mat_file_led, gHex, 0.16);
      setNightEmissive(matByName.mat_file_led, gHex, 1.35);
    }
  });

  const basePlinth = markNamedPart(makeMesh(
    'file_base_plinth',
    makeRoundedBox(L.totalW + 0.006 * S, L.baseH, L.fileD + 0.006 * S, 0.006 * S, 2, smooth),
    matBody
  ));
  basePlinth.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(basePlinth);

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.015 * S, 0],
    [0.017 * S, L.footH * 0.45],
    [0.014 * S, L.footH + 0.004 * S],
    [0, L.footH + 0.004 * S]
  ], 10);
  const footInsetX = Math.max(0.022 * S, L.totalW * 0.5 - 0.026 * S);
  const footInsetZ = L.halfD - 0.028 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`file_foot_${fTag}`, footGeo, matRubber);
      foot.position.set(sx * footInsetX, 0, sz * footInsetZ);
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const innerW = L.totalW - L.wallT * 2 + 0.004 * S;
  const frontWall = markNamedPart(makeMesh(
    'file_front_wall',
    makeRoundedBox(innerW, L.frontH, L.wallT, 0.005 * S, 2, smooth),
    matBody
  ));
  frontWall.position.set(0, L.floorY + L.frontH * 0.5 - 0.004 * S, L.frontWallZ);
  animGroup.add(frontWall);

  const backWall = markNamedPart(makeMesh(
    'file_back_wall',
    makeRoundedBox(innerW, L.backH, L.wallT, 0.005 * S, 2, smooth),
    matBody
  ));
  backWall.position.set(0, L.floorY + L.backH * 0.5 - 0.004 * S, L.backWallZ);
  animGroup.add(backWall);

  const sidePts = [
    [-L.halfD, 0],
    [L.halfD, 0],
    [L.halfD, L.frontH],
    [L.halfD * 0.34, L.frontH],
    [-L.halfD, L.backH]
  ];
  const sideWallGeo = makeBeveledExtrude(sidePts, L.wallT, 0.004 * S, {
    axis: 'x', cornerRadius: 0.014 * S, cornerSegments: 3, bevelSegments: 2
  });
  for (const sx of [-1, 1]) {
    const sideWall = markNamedPart(makeMesh(`file_side_wall_${sx > 0 ? 'l' : 'r'}`, sideWallGeo, matBody));
    sideWall.position.set(sx * (L.totalW * 0.5 - L.wallT * 0.5), L.floorY - 0.004 * S, 0);
    animGroup.add(sideWall);
  }
  sideWallGeo.dispose();

  const frontCap = markNamedPart(makeMesh(
    'file_front_cap',
    bakeConvexEdgeHighlight(makeRoundedBox(L.totalW + 0.006 * S, 0.014 * S, L.wallT + 0.010 * S, 0.005 * S, 2, smooth)),
    matHardware
  ));
  frontCap.position.set(0, L.floorY + L.frontH + 0.002 * S, L.frontWallZ);
  animGroup.add(frontCap);

  const backCap = markNamedPart(makeMesh(
    'file_back_cap',
    bakeConvexEdgeHighlight(makeRoundedBox(L.totalW + 0.006 * S, 0.012 * S, L.wallT + 0.008 * S, 0.004 * S, 2, smooth)),
    matHardware
  ));
  backCap.position.set(0, L.floorY + L.backH + 0.001 * S, L.backWallZ);
  animGroup.add(backCap);

  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.036 * S, 0.022 * S, 0.005 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const fGuard = makeMesh(`file_corner_f_${sx > 0 ? 'l' : 'r'}`, cornerGuardGeo, matHardware);
    fGuard.position.set(sx * (L.totalW * 0.5 - 0.002 * S), L.floorY + 0.018 * S, L.halfD - 0.004 * S);
    const bGuard = makeMesh(`file_corner_b_${sx > 0 ? 'l' : 'r'}`, cornerGuardGeo, matHardware);
    bGuard.position.set(sx * (L.totalW * 0.5 - 0.002 * S), L.floorY + 0.018 * S, -L.halfD + 0.004 * S);
    animGroup.add(fGuard, bGuard);
  }
  cornerGuardGeo.dispose();

  const rearBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerW * 0.72, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.6));
  for (const [bIdx, by] of [[1, 0.048 * S], [2, 0.098 * S]]) {
    const rBar = makeMesh(`file_rear_bar_${bIdx}`, rearBarGeo, matHardware);
    rBar.position.set(0, L.floorY + by, L.backWallZ - L.wallT * 0.5 - 0.003 * S);
    animGroup.add(rBar);
  }
  rearBarGeo.dispose();

  if (L.slotCount > 1) {
    const divPts = [
      [L.backWallZ + L.wallT * 0.5 - 0.002 * S, 0],
      [L.frontWallZ - L.wallT * 0.5 + 0.002 * S, 0],
      [L.frontWallZ - L.wallT * 0.5 + 0.002 * S, L.frontH - 0.016 * S],
      [L.halfD * 0.28, L.frontH - 0.016 * S],
      [L.backWallZ + L.wallT * 0.5 - 0.002 * S, L.backH - 0.010 * S]
    ];
    const divGeo = makeBeveledExtrude(divPts, L.divT, 0.003 * S, {
      axis: 'x', cornerRadius: 0.010 * S, cornerSegments: 2, bevelSegments: 1
    });
    for (let d = 1; d < L.slotCount; d++) {
      const dx = -L.totalW * 0.5 + L.wallT + d * L.bayInnerW + (d - 0.5) * L.divT;
      const divMesh = markNamedPart(makeMesh(`file_divider_${d}`, divGeo, matLiner));
      divMesh.position.set(dx, L.floorY - 0.003 * S, 0);
      animGroup.add(divMesh);
    }
    divGeo.dispose();
  }

  const labelTitles = ['ARCHIVE 01', 'DESIGN 02', 'STUDIO 03'];
  const labelW = 0.064 * S;
  const labelH = 0.036 * S;
  const frontOuterZ = L.frontWallZ + L.wallT * 0.5;
  const rRivet = 0.0042 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  const pullRingGeo = new THREE.TorusGeometry(0.015 * S, 0.004 * S, 8, 16);
  const pullWellGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.008 * S, 12);
  pullWellGeo.rotateX(Math.PI * 0.5);
  const ledGeo = new THREE.SphereGeometry(0.0048 * S, 8, 6);
  const magMats = [matMagA, matMagB, matMagC];

  for (let i = 0; i < L.slotCount; i++) {
    const bayX = -L.totalW * 0.5 + L.wallT + i * (L.bayInnerW + L.divT) + L.bayInnerW * 0.5;
    const bayNum = i + 1;
    const labelY = L.floorY + L.frontH * 0.68;

    const frameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(labelW, labelH, 0.010 * S, 0.006 * S, 0.005 * S, 0.0025 * S, { upAxis: '+z' }));
    const labelFrame = markNamedPart(makeMesh(`file_label_frame_${bayNum}`, frameGeo, matHardware));
    labelFrame.position.set(bayX, labelY, frontOuterZ + 0.004 * S);
    animGroup.add(labelFrame);
    frameGeo.dispose();

    const labelCard = makeMesh(
      `file_label_card_${bayNum}`,
      makeRoundedBox(labelW - 0.013 * S, labelH - 0.013 * S, 0.004 * S, 0.001 * S, 1, 2.4),
      matPaper
    );
    labelCard.position.set(bayX, labelY, frontOuterZ + 0.006 * S);
    animGroup.add(labelCard);

    const tagText = labelTitles[i] || `FILE 0${bayNum}`;
    const matLabelDecal = makeCanvasDecal(`mat_file_label_${bayNum}`, (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF8EC';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#B89B72';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#2B313B';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(tagText, w * 0.5, h * 0.44, w - 24);
      ctx2d.fillStyle = '#7A828E';
      ctx2d.fillRect(24, h * 0.72, w - 48, 4);
    }, { width: 256, height: 128, roughness: 0.72, metalness: 0.02 });
    mountSurfaceDecal(`file_label_decal_${bayNum}`, labelCard, matLabelDecal, [labelW - 0.015 * S, labelH - 0.015 * S], {
      face: '+z', surfaceOffset: 0.0025 * S, parent: animGroup
    });

    for (const rsx of [-1, 1]) {
      const rivet = makeMesh(`file_label_rivet_${rsx > 0 ? 'l' : 'r'}_${bayNum}`, rivetGeo, matHardware);
      rivet.position.set(bayX + rsx * (labelW * 0.5 + 0.007 * S), labelY, frontOuterZ + 0.002 * S);
      animGroup.add(rivet);
    }

    const pullY = L.floorY + L.frontH * 0.30;
    const pullWell = makeMesh(`file_pull_well_${bayNum}`, pullWellGeo, matRubber);
    pullWell.position.set(bayX, pullY, frontOuterZ + 0.001 * S);
    const pullRing = markNamedPart(makeMesh(`file_pull_ring_${bayNum}`, pullRingGeo, matHardware));
    pullRing.position.set(bayX, pullY, frontOuterZ + 0.005 * S);
    animGroup.add(pullWell, pullRing);

    const ledMesh = makeMesh(`file_status_led_${bayNum}`, ledGeo, matLed, false);
    ledMesh.position.set(bayX, L.floorY + L.frontH * 0.87, frontOuterZ + 0.003 * S);
    animGroup.add(ledMesh);

    if (hasMagazines) {
      const magSpecs = [
        { dx: -0.026 * S, t: 0.014 * S, h: 0.270 * S, d: 0.196 * S, matIdx: (i + 0) % 3, tabZ: 0.04 * S },
        { dx: 0.001 * S, t: 0.016 * S, h: 0.292 * S, d: 0.208 * S, matIdx: (i + 1) % 3, tabZ: -0.02 * S },
        { dx: 0.027 * S, t: 0.013 * S, h: 0.252 * S, d: 0.184 * S, matIdx: (i + 2) % 3, tabZ: -0.06 * S }
      ];
      for (let m = 0; m < magSpecs.length; m++) {
        const sp = magSpecs[m];
        const tiltZ = (rand() - 0.5) * 0.05;
        const tiltX = -0.02 + (rand() - 0.5) * 0.02;
        const magCover = makeMesh(
          `file_mag_b${bayNum}_m${m + 1}`,
          makeRoundedBox(sp.t, sp.h, sp.d, 0.003 * S, 1, 2.5),
          magMats[sp.matIdx]
        );
        magCover.position.set(bayX + sp.dx, L.floorY + sp.h * 0.5 - 0.002 * S, -0.006 * S);
        magCover.rotation.set(tiltX, 0, tiltZ);
        animGroup.add(magCover);

        const pages = makeMesh(
          `file_pages_b${bayNum}_m${m + 1}`,
          makeRoundedBox(sp.t - 0.004 * S, sp.h - 0.008 * S, sp.d - 0.008 * S, 0.0015 * S, 1, 2.4),
          matPaper
        );
        pages.position.set(bayX + sp.dx, L.floorY + sp.h * 0.5 + 0.005 * S, -0.012 * S);
        pages.rotation.set(tiltX, 0, tiltZ);
        animGroup.add(pages);

        if (m === 1) {
          const tab = makeMesh(
            `file_tab_b${bayNum}`,
            makeRoundedBox(0.004 * S, 0.028 * S, 0.036 * S, 0.0015 * S, 1, 2.4),
            magMats[(sp.matIdx + 1) % 3]
          );
          tab.position.set(bayX + sp.dx, L.floorY + sp.h + 0.008 * S, sp.tabZ);
          tab.rotation.set(tiltX, 0, tiltZ);
          animGroup.add(tab);
        }
      }
    }
  }
  rivetGeo.dispose();
  pullRingGeo.dispose();
  pullWellGeo.dispose();
  ledGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.floorY + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['tome', 'prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.floorY + L.frontH + 0.009 * S, L.frontWallZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_magazine_file',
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