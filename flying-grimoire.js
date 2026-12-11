// Asset: flying_grimoire | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Style: vinyl_chibi
// Articulated levitating spellbook with hinged covers, runic pages, core crystal & orbiting arcane halo

export const meta = {
  id: 'flying_grimoire',
  name: 'Flying Grimoire',
  pack: 'loot_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'floating_tome', 'arcane_focus', 'customizable_colorway'],
  sceneTags: ['grimoire', 'spellbook', 'magic', 'flying', 'tome', 'loot', 'fantasy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center of the levitating grimoire for player pickup or floating familiar attachment',
    spell_cast_fx: 'Floating arcane core crystal origin for spell casting beams or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcane_indigo',
      options: ['arcane_indigo', 'crimson_pyromancer', 'emerald_druid']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coverWidthRatio: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.82,
      max: 1.22,
      step: 0.05
    },
    hasArcaneHalo: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.68,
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Arcane Indigo Grimoire',
      values: { colorway: 'arcane_indigo', accentColor: '', coverWidthRatio: 1.0, hasArcaneHalo: true, openAmount: 0.68, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Clasped Pocket Tome',
      values: { colorway: 'emerald_druid', accentColor: '', coverWidthRatio: 0.85, hasArcaneHalo: false, openAmount: 0.10, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Pyromancer Codex',
      values: { colorway: 'crimson_pyromancer', accentColor: '', coverWidthRatio: 1.20, hasArcaneHalo: true, openAmount: 0.92, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Luminous Astral Spellbook',
      values: { colorway: 'arcane_indigo', accentColor: '#00E5FF', coverWidthRatio: 1.05, hasArcaneHalo: true, openAmount: 0.75, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Unbound Solar Grimoire',
      values: { colorway: 'crimson_pyromancer', accentColor: '#FF9E2C', coverWidthRatio: 1.12, hasArcaneHalo: false, openAmount: 0.50, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'arcane_crystal_staff',
    'floating_spell_scroll',
    'alchemist_mana_flask',
    'rune_lectern_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, makeBonePivot,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeSubdividedSheet,
    makeFaceted, bakeConvexEdgeHighlight, makeSkinnedTube,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcane_indigo', 'crimson_pyromancer', 'emerald_druid'], 'arcane_indigo');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coverWidthRatio = clamp(options.coverWidthRatio, 0.82, 1.22, 1.0);
  const hasArcaneHalo = options.hasArcaneHalo !== undefined ? Boolean(options.hasArcaneHalo) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.68);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, coverWidthRatio, hasArcaneHalo, openAmount, nightMode, scale: S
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
    arcane_indigo:      { leather: '#2B356B', trim: '#D4A24C', paper: '#F5E9D0', ribbon: '#C93B4B', core: '#00E5FF', dark: '#1D2242' },
    crimson_pyromancer: { leather: '#6E232E', trim: '#E6B84C', paper: '#F6E6CC', ribbon: '#2F6FD6', core: '#FF9E2C', dark: '#3D151B' },
    emerald_druid:      { leather: '#24523B', trim: '#C8A458', paper: '#F3ECD8', ribbon: '#D97B2B', core: '#4CFF9B', dark: '#183626' }
  };
  const pal = PALETTES[colorway] || PALETTES.arcane_indigo;
  const coreHex = resolveHex(accentColor, pal.core);

  const bookH = 0.34 * S;
  const coverW = 0.235 * S * coverWidthRatio;
  const coverThick = 0.022 * S;
  const pageThick = 0.030 * S;
  const pageInset = 0.015 * S;
  const spineHalfW = pageThick + 0.007 * S;
  const spineDepth = 0.040 * S;
  const centerY = 0.26 * S;
  const spreadAngle = (1.0 - openAmount) * (Math.PI * 0.48);
  const maxBodyOuterR = Math.hypot(spineHalfW + coverW + 0.024 * S, bookH * 0.5 + 0.024 * S);
  const rHalo = maxBodyOuterR + 0.044 * S;
  const rRing2 = rHalo + 0.036 * S;
  const rCore = 0.034 * S;
  const rStud = 0.0085 * S;
  const L = strictLayout({
    S, bookH, coverW, coverThick, pageThick, pageInset, spineHalfW, spineDepth,
    centerY, spreadAngle, maxBodyOuterR, rHalo, rRing2, rCore, rStud
  });

  const matLeather = makeMat('mat_grimoire_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather', weathering: roleProfile.weatheringPreset
  });
  const matLeatherDark = makeMat('mat_grimoire_leather_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.76, metalness: 0.02, microKind: 'leather'
  });
  const matMetal = makeMat('mat_grimoire_metal', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPaper = makeMat('mat_grimoire_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.88, metalness: 0.0, aoMode: 'warm'
  });
  const matRibbon = makeMat('mat_grimoire_ribbon', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.62, metalness: 0.04, microKind: 'cloth_fold'
  });
  const matCore = makeMat('mat_grimoire_core', 'emissive_core', {
    color: coreHex, roughness: 0.12, metalness: 0.15,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.38,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matHaloRing = makeMat('mat_grimoire_halo_ring', 'emissive_core', {
    color: coreHex, roughness: 0.18, metalness: 0.20, aoAxis: 'radial_y',
    emissive: coreHex, emissiveIntensity: nightMode ? 1.25 : 0.28,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.28,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcane_indigo;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_grimoire_leather) matByName.mat_grimoire_leather.color.set(p.leather);
    if (matByName.mat_grimoire_leather_dark) matByName.mat_grimoire_leather_dark.color.set(p.dark);
    if (matByName.mat_grimoire_metal) matByName.mat_grimoire_metal.color.set(p.trim);
    if (matByName.mat_grimoire_ribbon) matByName.mat_grimoire_ribbon.color.set(p.ribbon);
    if (matByName.mat_grimoire_core) {
      matByName.mat_grimoire_core.color.set(cHex);
      setDayEmissive(matByName.mat_grimoire_core, cHex, 0.38);
      setNightEmissive(matByName.mat_grimoire_core, cHex, 1.45);
    }
    if (matByName.mat_grimoire_halo_ring) {
      matByName.mat_grimoire_halo_ring.color.set(cHex);
      setDayEmissive(matByName.mat_grimoire_halo_ring, cHex, 0.28);
      setNightEmissive(matByName.mat_grimoire_halo_ring, cHex, 1.25);
    }
  });

  const bookPivot = markNamedPart(mountPivotAtLocal('book_pivot', animGroup, [0, L.centerY, 0], {
    role: 'floating_body',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-20, 20], y: [-180, 180], z: [-18, 18] },
    idleMotion: { bobAmpMeters: 0.032, bobHz: 0.85, swayAmpDeg: 4, swayHz: 0.55 }
  }));
  const bookOffset = makeOffsetGroup(bookPivot, 'book_pose_offset', { rot: [-0.34, 0, 0] });

  const spineGeo = makeRoundedBox(L.spineHalfW * 2.15, L.bookH + 0.008 * S, L.spineDepth, 0.014 * S, {
    segments: 2, smoothness: 2.25
  });
  const spineMesh = markNamedPart(makeMesh('grimoire_spine', spineGeo, matLeather));
  spineMesh.position.set(0, 0, -L.spineDepth * 0.42);
  bookOffset.add(spineMesh);
  spineGeo.dispose();

  const gutterGeo = makeRoundedBox(L.spineHalfW * 1.65, L.bookH - L.pageInset * 1.8, L.pageThick * 0.65, 0.008 * S, {
    segments: 2, smoothness: 2.3
  });
  const gutterMesh = makeMesh('grimoire_page_gutter', gutterGeo, matPaper);
  gutterMesh.position.set(0, 0, L.pageThick * 0.14);
  bookOffset.add(gutterMesh);
  gutterGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spineHalfW * 2.35, 0.018 * S, L.spineDepth * 0.62, 0.006 * S, {
    segments: 2, smoothness: 2.4
  }));
  for (let i = 0; i < 5; i++) {
    const ry = -L.bookH * 0.38 + (i / 4) * (L.bookH * 0.76);
    const rib = makeMesh(`grimoire_spine_rib_${i + 1}`, ribGeo, i === 2 ? matMetal : matLeatherDark);
    rib.position.set(0, ry, -L.spineDepth * 0.68);
    bookOffset.add(rib);
  }
  ribGeo.dispose();

  const spineGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const spineGem = makeMesh('grimoire_spine_gem', spineGemGeo, matCore, false);
  spineGem.position.set(0, 0, -L.spineDepth * 0.98);
  bookOffset.add(spineGem);
  spineGemGeo.dispose();

  const makePageDecal = (decalName, isLeft) => makeCanvasDecal(decalName, (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5E9D0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9E7438';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = '#C9A24B';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(28, 28, w - 56, h - 56);

    const cx = w * 0.5;
    const cy = isLeft ? h * 0.42 : h * 0.36;
    const rad = Math.min(w, h) * 0.25;
    ctx2d.strokeStyle = isLeft ? '#2D6CDF' : '#B8335A';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.68, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.beginPath();
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2 - Math.PI / 2;
      const a2 = ((k + 2) / 6) * Math.PI * 2 - Math.PI / 2;
      ctx2d.moveTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad);
      ctx2d.lineTo(cx + Math.cos(a2) * rad, cy + Math.sin(a2) * rad);
    }
    ctx2d.stroke();

    ctx2d.fillStyle = '#4A3320';
    ctx2d.font = 'bold 20px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText(isLeft ? 'ARCANA · IV' : 'AETHER · IX', cx, 64, w - 84);

    ctx2d.fillStyle = '#6B4E31';
    const lineStartY = isLeft ? h * 0.72 : h * 0.66;
    for (let li = 0; li < 4; li++) {
      const lw = (w - 96) * (li === 3 ? 0.65 : 0.92);
      ctx2d.fillRect(cx - lw * 0.5, lineStartY + li * 20, lw, 5);
    }
  }, {
    width: 256, height: 384, roughness: 0.84, metalness: 0.04,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.08,
    nightEmissive: coreHex, nightEmissiveIntensity: 0.45,
    nightUseAccent: true
  });

  const matPageDecalL = makePageDecal('mat_grimoire_page_l', true);
  const matPageDecalR = makePageDecal('mat_grimoire_page_r', false);

  const cornerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0], [0.068 * S, 0], [0.068 * S, 0.022 * S], [0.024 * S, 0.022 * S],
    [0.024 * S, 0.068 * S], [0, 0.068 * S]
  ], L.coverThick + 0.010 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }));
  const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
  const medallionFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0.062 * S], [0.046 * S, 0], [0, -0.062 * S], [-0.046 * S, 0]
  ], 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const backGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));

  const buildCoverSide = (side) => {
    const sgn = side === 'l' ? 1 : -1;
    const pivotName = `cover_${side}_pivot`;
    const coverPivot = markNamedPart(mountPivotAtLocal(pivotName, bookOffset, [sgn * L.spineHalfW, 0, 0], {
      role: 'cover_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: side === 'l' ? { y: [-88, 10] } : { y: [-10, 88] },
      defaultOpenRatio: openAmount
    }));
    const coverOffset = makeOffsetGroup(coverPivot, `cover_${side}_open_offset`, {
      rot: [0, -sgn * L.spreadAngle, 0]
    });

    const boardGeo = makeRoundedBox(L.coverW, L.bookH, L.coverThick, 0.008 * S, {
      segments: 2, smoothness: 2.3
    });
    const boardMesh = markNamedPart(makeMesh(`grimoire_cover_${side}`, boardGeo, matLeather));
    boardMesh.position.set(sgn * (L.coverW * 0.5), 0, -L.coverThick * 0.5);
    coverOffset.add(boardMesh);
    boardGeo.dispose();

    const insetPanelGeo = makeRoundedBox(L.coverW * 0.78, L.bookH * 0.80, 0.008 * S, 0.004 * S, {
      segments: 1, smoothness: 2.4
    });
    const insetPanel = makeMesh(`grimoire_back_inlay_${side}`, insetPanelGeo, matLeatherDark);
    insetPanel.position.set(sgn * (L.coverW * 0.5), 0, -L.coverThick - 0.002 * S);
    coverOffset.add(insetPanel);
    insetPanelGeo.dispose();

    const medallion = makeMesh(`grimoire_back_medallion_${side}`, medallionFrameGeo, matMetal);
    medallion.position.set(sgn * (L.coverW * 0.5), 0, -L.coverThick - 0.009 * S);
    coverOffset.add(medallion);

    const backGem = makeMesh(`grimoire_back_gem_${side}`, backGemGeo, matCore, false);
    backGem.position.set(sgn * (L.coverW * 0.5), 0, -L.coverThick - 0.018 * S);
    coverOffset.add(backGem);

    const pageW = L.coverW - L.pageInset * 1.4;
    const pageH = L.bookH - L.pageInset * 2.0;
    const pageGeo = makeRoundedBox(pageW, pageH, L.pageThick, 0.005 * S, {
      segments: 2, smoothness: 2.4
    });
    const pageMesh = markNamedPart(makeMesh(`grimoire_pages_${side}`, pageGeo, matPaper));
    pageMesh.position.set(sgn * (pageW * 0.5 + 0.002 * S), 0, L.pageThick * 0.5 - 0.002 * S);
    coverOffset.add(pageMesh);
    pageGeo.dispose();

    mountSurfaceDecal(`grimoire_rune_page_${side}`, pageMesh, side === 'l' ? matPageDecalL : matPageDecalR, [pageW * 0.88, pageH * 0.88], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: coverOffset
    });

    for (const sy of [-1, 1]) {
      const corner = makeMesh(`grimoire_corner_${side}_${sy > 0 ? 'top' : 'bot'}`, cornerGeo, matMetal);
      corner.position.set(sgn * (L.coverW + 0.004 * S), sy * (L.bookH * 0.5 + 0.004 * S), -L.coverThick * 0.5);
      corner.rotation.z = side === 'l'
        ? (sy > 0 ? Math.PI : Math.PI * 0.5)
        : (sy > 0 ? -Math.PI * 0.5 : 0);
      coverOffset.add(corner);

      const stud = makeMesh(`grimoire_stud_${side}_${sy > 0 ? 'top' : 'bot'}`, studGeo, matMetal);
      stud.position.set(sgn * (L.coverW - 0.022 * S), sy * (L.bookH * 0.5 - 0.022 * S), -L.coverThick - 0.006 * S);
      coverOffset.add(stud);
    }

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, L.coverThick + 0.016 * S, 0.005 * S, {
      segments: 1, smoothness: 2.5
    }));
    const clasp = makeMesh(`grimoire_clasp_${side}`, claspGeo, matMetal);
    clasp.position.set(sgn * (L.coverW + 0.004 * S), side === 'r' ? 0.012 * S : -0.012 * S, -L.coverThick * 0.35);
    coverOffset.add(clasp);
    claspGeo.dispose();

    if (openAmount >= 0.25) {
      const flutterGeo = makeSubdividedSheet(pageW * 0.88, pageH * 0.90, 0.0045 * S, {
        segX: 8, segY: 6, curveZ: 0.024 * S, wrapCurvX: 1.4, pleatAmp: 0.003 * S, pleatCount: 2, centered: false
      });
      const flutter = makeMesh(`grimoire_flutter_page_${side}`, flutterGeo, matPaper);
      flutter.position.set(sgn * 0.006 * S, -pageH * 0.45, L.pageThick + 0.004 * S);
      flutter.rotation.y = side === 'l' ? -0.34 * openAmount : Math.PI + 0.34 * openAmount;
      coverOffset.add(flutter);
      flutterGeo.dispose();
    }

    return coverOffset;
  };

  buildCoverSide('l');
  buildCoverSide('r');
  cornerGeo.dispose();
  studGeo.dispose();
  medallionFrameGeo.dispose();
  backGemGeo.dispose();

  const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', bookOffset, [0, -L.bookH * 0.48, L.pageThick * 0.12], {
    role: 'ribbon_chain',
    kind: 'skinned_bone',
    order: 'XYZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-35, 35], y: [-25, 25], z: [-30, 30] }
  }));
  const tasselRig = makeSkinnedTube('grimoire_bookmark_ribbon', [
    [0, 0.015 * S, 0],
    [0.006 * S, -0.045 * S, 0.012 * S],
    [-0.008 * S, -0.105 * S, 0.020 * S],
    [0.010 * S, -0.165 * S, 0.010 * S]
  ], [0.012 * S, 0.013 * S, 0.014 * S, 0.011 * S], matRibbon, {
    boneCount: 3,
    bonePrefix: 'tassel',
    parent: tasselPivot,
    profile: 'ribbon',
    aspect: 2.2,
    normalHint: [0, 0, 1]
  });
  const charmGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
  const charmMesh = makeMesh('grimoire_bookmark_charm', charmGeo, matMetal);
  charmMesh.position.set(tasselRig.tipLocalPos[0], tasselRig.tipLocalPos[1] - 0.010 * S, tasselRig.tipLocalPos[2]);
  tasselRig.tipBone.add(charmMesh);
  charmGeo.dispose();

  const coreZ = L.pageThick + 0.085 * S + openAmount * 0.045 * S;
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', bookOffset, [0, 0.045 * S, coreZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-180, 180], y: [-180, 180], z: [-180, 180] },
    idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.022, bobHz: 1.15 }
  }));
  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
  const crystalMesh = markNamedPart(makeMesh('grimoire_core_crystal', crystalGeo, matCore, false));
  crystalMesh.scale.set(0.82, 1.38, 0.82);
  crystalMesh.userData.allowFloat = true;
  corePivot.add(crystalMesh);
  crystalGeo.dispose();

  const gimbalGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rCore * 1.48, 0.0045 * S, 8, 22));
  const gimbalA = makeMesh('grimoire_core_gimbal_a', gimbalGeo, matMetal, false);
  gimbalA.rotation.set(0.45, 0.2, 0);
  gimbalA.userData.allowFloat = true;
  corePivot.add(gimbalA);
  const gimbalB = makeMesh('grimoire_core_gimbal_b', gimbalGeo, matMetal, false);
  gimbalB.rotation.set(-0.62, 0.85, 0.35);
  gimbalB.userData.allowFloat = true;
  corePivot.add(gimbalB);
  gimbalGeo.dispose();

  if (hasArcaneHalo) {
    const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', bookPivot, [0, 0, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 16, spinAxis: 'y' }
    }));
    const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_tilt_offset', { rot: [0.32, 0, -0.18] });
    const haloGeo = new THREE.TorusGeometry(L.rHalo, 0.008 * S, 8, 36);
    const haloMesh = markNamedPart(makeMesh('grimoire_arcane_halo_1', haloGeo, matHaloRing, false));
    haloMesh.rotation.x = Math.PI * 0.5;
    haloMesh.userData.allowFloat = true;
    ring1Offset.add(haloMesh);
    haloGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)));
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
      const shard = makeMesh(`grimoire_halo_shard_${i + 1}`, shardGeo, i % 2 === 0 ? matCore : matMetal, false);
      shard.position.set(Math.cos(a) * L.rHalo, 0, Math.sin(a) * L.rHalo);
      shard.scale.set(0.75, 1.35, 0.75);
      shard.userData.allowFloat = true;
      ring1Offset.add(shard);
    }
    shardGeo.dispose();

    const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', bookPivot, [0, 0, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: -22, spinAxis: 'y' }
    }));
    const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_tilt_offset', { rot: [-0.28, 0, 0.24] });
    const ring2Geo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRing2, 0.0055 * S, 8, 36));
    const ring2Mesh = makeMesh('grimoire_arcane_halo_2', ring2Geo, matMetal, false);
    ring2Mesh.rotation.x = Math.PI * 0.5;
    ring2Mesh.userData.allowFloat = true;
    ring2Offset.add(ring2Mesh);
    ring2Geo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.centerY, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('spell_cast_fx', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addAutoCollider(bookOffset, {
    name: 'col_grimoire_body',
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