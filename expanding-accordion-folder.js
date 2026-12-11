// Asset: expanding_accordion_folder | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Sculpted accordion document organizer with hinged flap, prismatic expansion, pleated gussets, and color-coded tabs.

export const meta = {
  id: 'expanding_accordion_folder',
  name: 'Expanding Accordion Folder',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'openable_container', 'document_organizer', 'customizable_colorway'],
  sceneTags: ['folder', 'accordion', 'office', 'stationery', 'organizer', 'documents', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside expanded accordion pockets for document stacks, folders, or keycards',
    top_stack: 'Top flap surface for stacking small desk items or notebooks when closed',
    slot_1: 'Right-side elastic loop for clipping a stylus or pen'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'executive_leather',
      options: ['executive_leather', 'pastel_rainbow', 'nordic_kraft']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pocketCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 4,
      max: 8,
      step: 1
    },
    hasPenAndNotes: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Executive Leather Folio',
      values: { colorway: 'executive_leather', accentColor: '', pocketCount: 6, hasPenAndNotes: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Closed Pocket',
      values: { colorway: 'nordic_kraft', accentColor: '', pocketCount: 4, hasPenAndNotes: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Rainbow Archive',
      values: { colorway: 'pastel_rainbow', accentColor: '', pocketCount: 8, hasPenAndNotes: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Smart Archive Night Mode',
      values: { colorway: 'executive_leather', accentColor: '#00E5FF', pocketCount: 6, hasPenAndNotes: true, openAmount: 0.45, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Clean Nordic Kraft Folio',
      values: { colorway: 'nordic_kraft', accentColor: '#FF9E2C', pocketCount: 7, hasPenAndNotes: false, openAmount: 0.55, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'desktop_magazine_rack',
    'brass_desk_pen_cup',
    'hardcover_archive_binder',
    'sticky_note_dispenser'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['executive_leather', 'pastel_rainbow', 'nordic_kraft'], 'executive_leather');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pocketCount = clampInt(options.pocketCount, 4, 8, 6);
  const hasPenAndNotes = options.hasPenAndNotes !== undefined ? Boolean(options.hasPenAndNotes) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({ colorway, accentColor, pocketCount, hasPenAndNotes, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    executive_leather: {
      cover: '#5E3A26', trim: '#3B2316', gusset: '#343A44', hardware: '#D4A24C',
      paper: '#F6EFE2', pen: '#2B4C7E', led: '#FF9E2C',
      tabs: ['#C94A4A', '#D9822B', '#4A8C62', '#3B6EA5']
    },
    pastel_rainbow: {
      cover: '#E6EFEA', trim: '#3E6E78', gusset: '#BFCBD2', hardware: '#C4CED8',
      paper: '#FAFBFD', pen: '#E86A82', led: '#00E5FF',
      tabs: ['#FF6B7A', '#FFD166', '#4ECDC4', '#8878E8']
    },
    nordic_kraft: {
      cover: '#B3885E', trim: '#2E4057', gusset: '#464C54', hardware: '#3A414A',
      paper: '#F2EAD8', pen: '#C85A53', led: '#3FB950',
      tabs: ['#C85A53', '#D48C46', '#5E8C6A', '#4C7A96']
    }
  };
  const pal = PALETTES[colorway] || PALETTES.executive_leather;
  const ledHex = resolveHex(accentColor, pal.led);
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const folderW = 0.38 * S;
  const folderH = 0.26 * S;
  const wallThick = 0.014 * S;
  const footH = 0.008 * S;
  const baseExpandD = (0.048 + pocketCount * 0.014) * S;
  const expandStroke = 0.042 * S;
  const currExpandD = baseExpandD + openAmount * expandStroke;
  const zRear = -baseExpandD * 0.5;
  const zFrontCurr = zRear + currExpandD;
  const flapDrop = 0.112 * S;
  const pleatDepth = 0.020 * S;
  const gussetThick = 0.005 * S;

  const L = strictLayout({
    S, folderW, folderH, wallThick, footH, pocketCount,
    baseExpandD, expandStroke, currExpandD, zRear, zFrontCurr,
    flapDrop, pleatDepth, gussetThick, smooth
  });

  const coverMicro = colorway === 'nordic_kraft' ? 'cork' : 'leather';
  const coverRough = colorway === 'pastel_rainbow' ? 0.44 : colorway === 'nordic_kraft' ? 0.80 : 0.68;

  const matCover = makeMat('mat_folder_cover', 'primary_surface', {
    color: pal.cover, roughness: coverRough, metalness: 0.03,
    microKind: coverMicro, weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_folder_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.74, metalness: 0.02, microKind: 'leather'
  });
  const matGusset = makeMat('mat_folder_gusset', 'cloth_accent', {
    color: pal.gusset, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matHardware = makeMat('mat_folder_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPaper = makeMat('mat_folder_paper', 'primary_surface', {
    color: pal.paper, roughness: 0.88, metalness: 0.0
  });
  const matPen = makeMat('mat_folder_pen', 'cloth_accent', {
    color: pal.pen, roughness: 0.38, metalness: 0.08
  });
  const matTabs = [0, 1, 2, 3].map((idx) =>
    makeMat(`mat_folder_tab_${idx + 1}`, 'cloth_accent', {
      color: pal.tabs[idx], roughness: 0.52, metalness: 0.02
    })
  );
  const matLed = makeMat('mat_folder_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.20,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.executive_leather;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_folder_cover) matByName.mat_folder_cover.color.set(p.cover);
    if (matByName.mat_folder_trim) matByName.mat_folder_trim.color.set(p.trim);
    if (matByName.mat_folder_gusset) matByName.mat_folder_gusset.color.set(p.gusset);
    if (matByName.mat_folder_hardware) matByName.mat_folder_hardware.color.set(p.hardware);
    if (matByName.mat_folder_paper) matByName.mat_folder_paper.color.set(p.paper);
    if (matByName.mat_folder_pen) matByName.mat_folder_pen.color.set(p.pen);
    for (let i = 0; i < 4; i++) {
      const tm = matByName[`mat_folder_tab_${i + 1}`];
      if (tm) tm.color.set(p.tabs[i]);
    }
    if (matByName.mat_folder_led) {
      matByName.mat_folder_led.color.set(gHex);
      setDayEmissive(matByName.mat_folder_led, gHex, 0.20);
      setNightEmissive(matByName.mat_folder_led, gHex, 1.45);
    }
  });

  // 1. Rear Cover & Back-View Detail
  const rearCoverGeo = makeRoundedBox(L.folderW, L.folderH, L.wallThick, 0.007 * S, 2, L.smooth);
  const rearCover = markNamedPart(makeMesh('folder_rear_cover', rearCoverGeo, matCover));
  rearCover.position.set(0, L.footH + L.folderH * 0.5, L.zRear);
  animGroup.add(rearCover);
  rearCoverGeo.dispose();

  const rearPocketGeo = makeRecessedPanel(0.18 * S, 0.105 * S, 0.012 * S, 0.012 * S, 0.006 * S, 0.004 * S, { upAxis: '-z' });
  const rearPocket = markNamedPart(makeMesh('folder_rear_pocket', rearPocketGeo, matTrim));
  rearPocket.position.set(0, L.footH + L.folderH * 0.44, L.zRear - L.wallThick * 0.5 - 0.004 * S);
  animGroup.add(rearPocket);
  rearPocketGeo.dispose();

  const rearRibGeo = makeRoundedBox(L.folderW * 0.86, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.5);
  for (const [rIdx, ry] of [L.footH + L.folderH * 0.82, L.footH + L.folderH * 0.14].entries()) {
    const rib = makeMesh(`folder_rear_rib_${rIdx + 1}`, rearRibGeo, matTrim);
    rib.position.set(0, ry, L.zRear - L.wallThick * 0.5 - 0.002 * S);
    animGroup.add(rib);
  }
  rearRibGeo.dispose();

  // 2. Bottom Gusset Base & 4 Grounded Feet
  const bottomBaseD = L.currExpandD + L.wallThick * 0.9;
  const bottomBaseGeo = makeRoundedBox(L.folderW - 0.008 * S, L.wallThick * 0.95, bottomBaseD, 0.005 * S, 2, 2.4);
  const bottomBase = markNamedPart(makeMesh('folder_bottom_base', bottomBaseGeo, matTrim));
  bottomBase.position.set(0, L.footH + L.wallThick * 0.45, L.zRear + L.currExpandD * 0.5);
  animGroup.add(bottomBase);
  bottomBaseGeo.dispose();

  const footGeo = makeRoundedBox(0.042 * S, L.footH + 0.004 * S, 0.026 * S, 0.004 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    for (const [fzIdx, fz] of [L.zRear + 0.016 * S, L.zFrontCurr - 0.016 * S].entries()) {
      const foot = makeMesh(`folder_foot_${sx > 0 ? 'l' : 'r'}_${fzIdx === 0 ? 'b' : 'f'}`, footGeo, matHardware);
      foot.position.set(sx * (L.folderW * 0.5 - 0.042 * S), L.footH * 0.5 + 0.002 * S, fz);
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 3. Pleated Accordion Side Gussets (True Zig-Zag Bellows)
  const zGussetStart = L.zRear + L.wallThick * 0.25;
  const zGussetEnd = L.zFrontCurr - L.wallThick * 0.25;
  const gussetSpanZ = Math.max(0.02 * S, zGussetEnd - zGussetStart);
  const gussetH = L.folderH - 0.026 * S;
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const xOuter = sgn * (L.folderW * 0.5 - 0.008 * S);
    const xInner = xOuter - sgn * L.pleatDepth;
    const ptsOuter = [];
    const ptsInner = [];
    const steps = L.pocketCount * 2;
    for (let i = 0; i <= steps; i++) {
      const zPt = zGussetStart + (i / steps) * gussetSpanZ;
      const isPeak = i % 2 === 0;
      const xPt = isPeak ? xOuter : xInner;
      ptsOuter.push([xPt, zPt]);
      ptsInner.push([xPt - sgn * L.gussetThick, zPt]);
    }
    const poly = sgn > 0
      ? [...ptsOuter, ...ptsInner.reverse()]
      : [...ptsInner, ...ptsOuter.reverse()];
    const gussetGeo = makeBeveledExtrude(poly, gussetH, 0.0012 * S, {
      axis: 'y', cornerRadius: 0.0014 * S, cornerSegments: 1, bevelSegments: 1
    });
    const gusset = markNamedPart(makeMesh(`folder_gusset_${tag}`, gussetGeo, matGusset));
    gusset.position.set(0, L.footH + L.wallThick * 0.7 + gussetH * 0.5, 0);
    animGroup.add(gusset);
    gussetGeo.dispose();
  }

  // 4. Color-Coded Accordion Dividers, Staggered Index Tabs & Peeking Documents
  const divW = L.folderW - L.pleatDepth * 2 - 0.022 * S;
  const divH = L.folderH - 0.038 * S;
  const divThick = 0.0042 * S;
  const divGeo = makeRoundedBox(divW, divH, divThick, 0.002 * S, 1, 2.4);
  const tabW = Math.min(0.056 * S, (divW * 0.88) / L.pocketCount);
  const tabH = 0.022 * S;
  const tabGeo = makeBeveledExtrude(
    [[-tabW * 0.5, 0], [tabW * 0.5, 0], [tabW * 0.40, tabH], [-tabW * 0.40, tabH]],
    divThick * 1.05, 0.0012 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  );
  const docGeo = makeRoundedBox(divW * 0.90, divH * 0.94, 0.0035 * S, 0.0014 * S, 1, 2.4);
  const stickyGeo = makeRoundedBox(0.022 * S, 0.014 * S, 0.002 * S, 0.001 * S, 1, 2.2);

  for (let i = 0; i < L.pocketCount; i++) {
    const frac = (i + 0.5) / L.pocketCount;
    const zDiv = zGussetStart + 0.006 * S + frac * (gussetSpanZ - 0.012 * S);
    const tabMat = matTabs[i % matTabs.length];

    const divider = makeMesh(`folder_divider_${i + 1}`, divGeo, tabMat);
    divider.position.set(0, L.footH + L.wallThick * 0.75 + divH * 0.5, zDiv);
    animGroup.add(divider);

    const tabX = -divW * 0.42 + (i + 0.5) * ((divW * 0.84) / L.pocketCount);
    const tab = makeMesh(`folder_tab_${i + 1}`, tabGeo, tabMat);
    tab.position.set(tabX, L.footH + L.wallThick * 0.75 + divH - 0.003 * S, zDiv);
    animGroup.add(tab);

    if (i % 2 === 0 || i === L.pocketCount - 1) {
      const doc = makeMesh(`folder_doc_${i + 1}`, docGeo, matPaper);
      const tiltZ = (rand() - 0.5) * 0.045;
      doc.position.set((rand() - 0.5) * 0.012 * S, L.footH + L.wallThick * 0.8 + divH * 0.5 + 0.005 * S, zDiv + 0.0045 * S);
      doc.rotation.z = tiltZ;
      animGroup.add(doc);

      if (hasPenAndNotes && i < 3) {
        const sticky = makeMesh(`folder_sticky_${i + 1}`, stickyGeo, matTabs[(i + 2) % matTabs.length]);
        sticky.position.set(divW * 0.34 - i * 0.032 * S, L.footH + L.wallThick * 0.8 + divH + 0.004 * S, zDiv + 0.0055 * S);
        sticky.rotation.z = (rand() - 0.5) * 0.10;
        animGroup.add(sticky);
      }
    }
  }
  divGeo.dispose(); tabGeo.dispose(); docGeo.dispose(); stickyGeo.dispose();

  // 5. Prismatic-Slide Front Cover, Label Card Decal, Clasp & Smart LED
  const frontExpandPivot = markNamedPart(mountPivotAtLocal('front_expand_pivot', animGroup, [0, L.footH + L.folderH * 0.5, L.zRear + L.baseExpandD], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.expandStroke] },
    defaultOpenRatio: openAmount
  }));
  const frontOffset = makeOffsetGroup(frontExpandPivot, 'front_expand_offset', { pos: [0, 0, openAmount * L.expandStroke] });

  const frontCoverGeo = makeRoundedBox(L.folderW, L.folderH, L.wallThick, 0.007 * S, 2, L.smooth);
  const frontCover = markNamedPart(makeMesh('folder_front_cover', frontCoverGeo, matCover));
  frontOffset.add(frontCover);
  frontCoverGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.034 * S, L.wallThick + 0.006 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const cFront = makeMesh(`folder_corner_f_${sx > 0 ? 'l' : 'r'}`, cornerGeo, matHardware);
    cFront.position.set(sx * (L.folderW * 0.5 - 0.014 * S), -L.folderH * 0.5 + 0.014 * S, 0);
    frontOffset.add(cFront);

    const cRear = makeMesh(`folder_corner_b_${sx > 0 ? 'l' : 'r'}`, cornerGeo, matHardware);
    cRear.position.set(sx * (L.folderW * 0.5 - 0.014 * S), L.footH + 0.014 * S, L.zRear);
    animGroup.add(cRear);
  }
  cornerGeo.dispose();

  const labelFrameGeo = makeRecessedPanel(0.145 * S, 0.068 * S, 0.010 * S, 0.009 * S, 0.005 * S, 0.003 * S, { upAxis: '+z' });
  const labelFrame = markNamedPart(makeMesh('folder_label_frame', labelFrameGeo, matHardware));
  labelFrame.position.set(0, -L.folderH * 0.22, L.wallThick * 0.5 + 0.004 * S);
  frontOffset.add(labelFrame);
  labelFrameGeo.dispose();

  const matLabelDecal = makeCanvasDecal('mat_folder_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FAF6EC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B424E';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#2B3240';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ARCHIVE FOLIO', w * 0.5, 48, w - 36);
    ctx2d.strokeStyle = '#9AA4B2';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.moveTo(28, 66);
    ctx2d.lineTo(w - 28, 66);
    ctx2d.moveTo(28, 92);
    ctx2d.lineTo(w - 28, 92);
    ctx2d.stroke();
    ctx2d.fillStyle = '#5B6472';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('DOCS  |  A-Z INDEX', w * 0.5, 86, w - 40);
  }, { width: 256, height: 128, roughness: 0.72, metalness: 0.02 });
  mountSurfaceDecal('folder_label_decal', labelFrame, matLabelDecal, [0.120 * S, 0.044 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.004 * S,
    surfaceOffset: 0.0025 * S,
    parent: frontOffset
  });

  const claspY = L.folderH * 0.5 - L.flapDrop + 0.026 * S;
  const claspPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.042 * S, 0.009 * S, 0.004 * S, 1, 2.8));
  const claspPlate = markNamedPart(makeMesh('folder_clasp_plate', claspPlateGeo, matHardware));
  claspPlate.position.set(0, claspY, L.wallThick * 0.5 + 0.004 * S);
  frontOffset.add(claspPlate);
  claspPlateGeo.dispose();

  const rClasp = 0.011 * S;
  const claspStudGeo = makeLatheProfile([[0, 0], [rClasp, 0], [rClasp * 0.85, 0.012 * S], [rClasp * 1.15, 0.018 * S], [0, 0.020 * S]], 10);
  const claspStud = makeMesh('folder_clasp_stud', claspStudGeo, matHardware);
  claspStud.rotation.x = Math.PI * 0.5;
  claspStud.position.set(0, claspY, L.wallThick * 0.5 + 0.006 * S);
  frontOffset.add(claspStud);
  claspStudGeo.dispose();

  const ledBezel = makeMesh('folder_led_bezel', makeRoundedBox(0.018 * S, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.6), matTrim);
  ledBezel.position.set(0.046 * S, claspY, L.wallThick * 0.5 + 0.003 * S);
  const ledCore = makeMesh('folder_led_core', new THREE.SphereGeometry(0.0045 * S, 8, 6), matLed, false);
  ledCore.position.set(0.046 * S, claspY, L.wallThick * 0.5 + 0.007 * S);
  frontOffset.add(ledBezel, ledCore);

  // 6. Hinged Top Flap (lid_pivot at upper-rear rim) + Sculpted Carry Handle
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.footH + L.folderH, L.zRear], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  const lidTopD = L.baseExpandD + L.wallThick * 1.25;
  const lidTopGeo = makeRoundedBox(L.folderW + 0.008 * S, L.wallThick * 0.90, lidTopD, 0.006 * S, 2, L.smooth);
  const lidTop = markNamedPart(makeMesh('folder_lid_top', lidTopGeo, matCover));
  lidTop.position.set(0, L.wallThick * 0.45, lidTopD * 0.5);
  lidOffset.add(lidTop);
  lidTopGeo.dispose();

  const lidSpineGeo = makeTaperedTube(
    [[-L.folderW * 0.48, 0.002 * S, 0], [L.folderW * 0.48, 0.002 * S, 0]],
    L.wallThick * 0.58, 8, 8
  );
  const lidSpine = makeMesh('folder_lid_spine', lidSpineGeo, matTrim);
  lidOffset.add(lidSpine);
  lidSpineGeo.dispose();

  const tongueHalfW = L.folderW * 0.49;
  const tongueTipW = L.folderW * 0.34;
  const lidTongueGeo = makeBeveledExtrude(
    [[-tongueHalfW, 0], [tongueHalfW, 0], [tongueTipW, -L.flapDrop], [-tongueTipW, -L.flapDrop]],
    L.wallThick * 0.85, 0.004 * S, { axis: 'z', cornerRadius: 0.018 * S, cornerSegments: 3, bevelSegments: 2 }
  );
  const lidTongue = markNamedPart(makeMesh('folder_lid_tongue', lidTongueGeo, matCover));
  lidTongue.position.set(0, L.wallThick * 0.40, lidTopD - L.wallThick * 0.42);
  lidOffset.add(lidTongue);
  lidTongueGeo.dispose();

  const eyeletGeo = new THREE.TorusGeometry(0.015 * S, 0.0045 * S, 8, 16);
  const lidEyelet = makeMesh('folder_lid_eyelet', eyeletGeo, matHardware);
  lidEyelet.position.set(0, -L.flapDrop + 0.026 * S, lidTopD + 0.003 * S);
  lidOffset.add(lidEyelet);
  eyeletGeo.dispose();

  const handleY = L.wallThick * 0.85;
  const handleZ = lidTopD * 0.48;
  const handleGeo = makeTaperedTube(
    [[-0.072 * S, handleY, handleZ], [-0.062 * S, handleY + 0.034 * S, handleZ], [0, handleY + 0.042 * S, handleZ], [0.062 * S, handleY + 0.034 * S, handleZ], [0.072 * S, handleY, handleZ]],
    0.0085 * S, 16, 8, { profile: 'strap', aspect: 1.5, normalHint: [0, 0, 1] }
  );
  const lidHandle = markNamedPart(makeMesh('folder_top_handle', handleGeo, matTrim));
  lidOffset.add(lidHandle);
  handleGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.014 * S, 0.024 * S, 0.004 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const br = makeMesh(`folder_handle_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matHardware);
    br.position.set(sx * 0.072 * S, handleY + 0.003 * S, handleZ);
    lidOffset.add(br);
  }
  bracketGeo.dispose();

  // 7. Optional Structure Toggle: Side Elastic Pen Loop & Stylized Pen
  if (hasPenAndNotes) {
    const penX = -L.folderW * 0.5 - 0.015 * S;
    const penY = L.footH + L.folderH * 0.56;
    const penZ = L.zRear + 0.006 * S;
    const loopGeo = makeTaperedTube(
      [[-L.folderW * 0.5 + 0.006 * S, penY, penZ - 0.006 * S], [penX - 0.010 * S, penY, penZ], [-L.folderW * 0.5 + 0.006 * S, penY, penZ + 0.012 * S]],
      0.005 * S, 12, 8, { profile: 'strap', aspect: 2.0, normalHint: [0, 1, 0] }
    );
    const penLoop = markNamedPart(makeMesh('folder_pen_loop', loopGeo, matTrim));
    animGroup.add(penLoop);
    loopGeo.dispose();

    const rPen = 0.0075 * S;
    const penLen = 0.145 * S;
    const penBarrelGeo = makeLatheProfile([
      [0, -penLen * 0.5], [rPen * 0.35, -penLen * 0.42], [rPen, -penLen * 0.30],
      [rPen, penLen * 0.46], [rPen * 0.78, penLen * 0.50], [0, penLen * 0.50]
    ], 10);
    const penBarrel = markNamedPart(makeMesh('folder_pen_barrel', penBarrelGeo, matPen));
    penBarrel.position.set(penX, penY, penZ + 0.003 * S);
    animGroup.add(penBarrel);
    penBarrelGeo.dispose();

    const penClipGeo = makeRoundedBox(0.004 * S, 0.048 * S, 0.005 * S, 0.0015 * S, 1, 2.5);
    const penClip = makeMesh('folder_pen_clip', penClipGeo, matHardware);
    penClip.position.set(penX - rPen - 0.002 * S, penY + 0.032 * S, penZ + 0.003 * S);
    const penClick = makeMesh('folder_pen_clicker', new THREE.SphereGeometry(rPen * 0.65, 8, 6), matHardware);
    penClick.position.set(penX, penY + penLen * 0.52, penZ + 0.003 * S);
    animGroup.add(penClip, penClick);
    penClipGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.footH + L.folderH * 0.52, L.zRear + L.currExpandD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tome']
  });
  addSocket('top_stack', lidOffset, [0, L.wallThick * 0.9, lidTopD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.folderW * 0.5 - 0.015 * S, L.footH + L.folderH * 0.56, L.zRear + 0.009 * S], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_folder_body',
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