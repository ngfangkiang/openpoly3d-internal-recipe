// Asset: jousting_tilt_barrier | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m medieval jousting tilt barrier with A-frame timber braces, iron straps, heraldic shields, and skinned banners/pennants.

export const meta = {
  id: 'jousting_tilt_barrier',
  name: 'Jousting Tilt Barrier',
  pack: 'boundary_fence',
  archetype: 'modular_2m_kit',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'arena_divider', 'tiling_fence', 'customizable_colorway'],
  sceneTags: ['medieval', 'jousting', 'tournament', 'barrier', 'fence', 'heraldry', 'modular'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular mating plane for seamless tilt barrier chaining',
    snap_right: 'Right 2.0m modular mating plane for seamless tilt barrier chaining',
    wall_mount: 'Front center shield mount for custom heraldic crests or tournament plaques'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_crimson',
      options: ['royal_crimson', 'azure_lion', 'emerald_stag']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrierHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.25,
      max: 1.75,
      step: 0.05
    },
    plankRows: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    topTrimStyle: {
      type: 'select',
      group: 'structure',
      default: 'pennants',
      options: ['pennants', 'lanterns', 'finials_only']
    },
    hasHeraldry: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Crimson Tilt',
      values: { colorway: 'royal_crimson', accentColor: '', barrierHeight: 1.45, plankRows: 4, topTrimStyle: 'pennants', hasHeraldry: true, nightMode: false }
    },
    compact_min: {
      label: 'Practice Timber Rail',
      values: { colorway: 'emerald_stag', accentColor: '', barrierHeight: 1.25, plankRows: 3, topTrimStyle: 'finials_only', hasHeraldry: false, nightMode: false }
    },
    grand_max: {
      label: 'Grand Tourney Tilt',
      values: { colorway: 'azure_lion', accentColor: '', barrierHeight: 1.75, plankRows: 5, topTrimStyle: 'pennants', hasHeraldry: true, nightMode: false }
    },
    night_or_state: {
      label: 'Night Torchlight Lists',
      values: { colorway: 'royal_crimson', accentColor: '#FF9E2C', barrierHeight: 1.50, plankRows: 4, topTrimStyle: 'lanterns', hasHeraldry: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Azure Lantern Fence',
      values: { colorway: 'azure_lion', accentColor: '#D4A24C', barrierHeight: 1.60, plankRows: 4, topTrimStyle: 'lanterns', hasHeraldry: false, nightMode: false }
    }
  },
  relatedAssets: [
    'jousting_tournament_lance',
    'medieval_pavilion_tent',
    'heraldic_banner_stand',
    'armored_warhorse_mount'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeSubdividedSheet,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    bindAutoSkinByAxis, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_crimson', 'azure_lion', 'emerald_stag'], 'royal_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrierHeight = clamp(options.barrierHeight, 1.25, 1.75, 1.45);
  const plankRows = clampInt(options.plankRows, 3, 5, 4);
  const topTrimStyle = pick(options.topTrimStyle, ['pennants', 'lanterns', 'finials_only'], 'pennants');
  const hasHeraldry = options.hasHeraldry !== undefined ? Boolean(options.hasHeraldry) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, barrierHeight, plankRows, topTrimStyle, hasHeraldry, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    royal_crimson: { wood: '#96653A', woodDark: '#684223', cloth: '#C93B4B', clothAlt: '#FFF6E5', iron: '#3A414A', brass: '#D4A24C', flame: '#FF9E2C' },
    azure_lion:    { wood: '#8D623C', woodDark: '#5E3E24', cloth: '#2F6FD6', clothAlt: '#F2C14E', iron: '#38404B', brass: '#DEB052', flame: '#FF9E2C' },
    emerald_stag:  { wood: '#9B6E43', woodDark: '#6A4728', cloth: '#3B8C5A', clothAlt: '#FFF6E5', iron: '#3E454E', brass: '#D4A24C', flame: '#FFAE42' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_crimson;
  const clothHex = resolveHex(accentColor, pal.cloth);
  const flameHex = resolveHex(accentColor, pal.flame);

  const sillH = 0.14;
  const topRailH = 0.11;
  const plankSpanH = barrierHeight - sillH - topRailH;
  const plankStepH = plankSpanH / plankRows;
  const plankH = plankStepH - 0.010;
  const L = strictLayout({
    wallW: 2.0,
    barrierH: barrierHeight,
    sillH,
    sillD: 0.24,
    topRailH,
    topRailD: 0.24,
    plankD: 0.11,
    postW: 0.16,
    postD: 0.28,
    postX: 0.88,
    postH: barrierHeight + 0.14,
    centerPostW: 0.14,
    centerPostD: 0.20,
    braceFootZ: 0.42,
    braceTopY: barrierHeight * 0.62,
    plankSpanH,
    plankStepH,
    plankH,
    bannerTopY: barrierHeight - topRailH - 0.03,
    bannerH: Math.min(0.76, plankSpanH * 0.72),
    bannerW: 0.46,
    shieldY: sillH + plankSpanH * 0.56,
    poleH: 0.86,
    pennantLen: 0.56,
    pennantH: 0.22
  });

  const smooth = roleProfile.smoothness || 2.4;
  const matWoodMain = makeMat('mat_tilt_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, aoYRange: [0, L.postH]
  });
  const matWoodDark = makeMat('mat_tilt_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, aoYRange: [0, L.postH]
  });
  const matCloth = makeMat('mat_tilt_cloth', 'cloth_accent', {
    color: clothHex, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matClothTrim = makeMat('mat_tilt_cloth_trim', 'cloth_accent', {
    color: pal.clothAlt, roughness: 0.80, metalness: 0.04, microKind: 'cloth_fold'
  });
  const matIron = makeMat('mat_tilt_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_tilt_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_tilt_glass', 'glass_clear', {
    color: '#FFF1D0', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false
  });
  const matFlame = makeMat('mat_tilt_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.05,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.50 : 0.22,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.22,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_crimson;
    const cHex = rHex(applied.accentColor, p.cloth);
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_tilt_wood) matByName.mat_tilt_wood.color.set(p.wood);
    if (matByName.mat_tilt_wood_dark) matByName.mat_tilt_wood_dark.color.set(p.woodDark);
    if (matByName.mat_tilt_cloth) matByName.mat_tilt_cloth.color.set(cHex);
    if (matByName.mat_tilt_cloth_trim) matByName.mat_tilt_cloth_trim.color.set(p.clothAlt);
    if (matByName.mat_tilt_iron) matByName.mat_tilt_iron.color.set(p.iron);
    if (matByName.mat_tilt_brass) matByName.mat_tilt_brass.color.set(p.brass);
    if (matByName.mat_tilt_flame) {
      matByName.mat_tilt_flame.color.set(fHex);
      setDayEmissive(matByName.mat_tilt_flame, fHex, 0.22);
      setNightEmissive(matByName.mat_tilt_flame, fHex, 1.50);
    }
  });

  // 1. Primary 2.0m Seamless Timber Sill, Recessed Spine, Horizontal Planks & Top Cap Rail
  const sillGeo = makeRoundedBox(L.wallW, L.sillH, L.sillD, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
  const sillMesh = markNamedPart(makeMesh('tilt_sill_beam', sillGeo, matWoodDark));
  sillMesh.position.set(0, L.sillH * 0.5, 0);
  animGroup.add(sillMesh);
  sillGeo.dispose();

  const spineGeo = makeRoundedBox(L.wallW, L.plankSpanH + 0.02, 0.055, 0.006, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
  const spineMesh = makeMesh('tilt_plank_spine', spineGeo, matWoodDark);
  spineMesh.position.set(0, L.sillH + L.plankSpanH * 0.5, 0);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  for (let i = 0; i < plankRows; i++) {
    const depthOffset = (i % 2 === 0 ? 0.008 : 0.0);
    const pGeo = makeRoundedBox(L.wallW, L.plankH, L.plankD + depthOffset, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const plank = markNamedPart(makeMesh(`tilt_plank_${i + 1}`, pGeo, i % 2 === 0 ? matWoodMain : matWoodDark));
    plank.position.set(0, L.sillH + (i + 0.5) * L.plankStepH, 0);
    animGroup.add(plank);
    pGeo.dispose();
  }

  const railGeo = makeRoundedBox(L.wallW, L.topRailH, L.topRailD, 0.018, { segments: 2, smoothness: smooth, flatAxes: ['x'], taper: 0.90 });
  const topRail = markNamedPart(makeMesh('tilt_top_rail', railGeo, matWoodMain));
  topRail.position.set(0, L.barrierH - L.topRailH * 0.5, 0);
  animGroup.add(topRail);
  railGeo.dispose();

  // 2. Twin Structural End Posts (inset within |x| <= 0.96), Plinths, Iron Bands, Finials & A-Frame Braces
  const postGeo = makeRoundedBox(L.postW, L.postH, L.postD, 0.014, 2, smooth);
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.042, 0.20, L.postD + 0.044, 0.012, 1, 2.8, 0.92));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.046, 0.056, L.postD + 0.046, 0.012, 1, 2.8, 0.88));
  const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.018, 0.058, L.postD + 0.018, 0.008, 1, 3.0));
  const footPadGeo = makeRoundedBox(0.14, 0.068, 0.20, 0.012, 1, 2.6, 0.90);
  const rivetGeo = new THREE.SphereGeometry(0.012, 8, 6);
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile(
    [[0, 0], [0.052, 0], [0.058, 0.022], [0.032, 0.050], [0.054, 0.098], [0.044, 0.145], [0.018, 0.185], [0, 0.205]],
    14
  ));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'r' : 'l';
    const px = sgn * L.postX;

    const post = markNamedPart(makeMesh(`tilt_post_${tag}`, postGeo, matWoodDark));
    post.position.set(px, L.postH * 0.5, 0);
    animGroup.add(post);

    const plinth = makeMesh(`tilt_post_plinth_${tag}`, plinthGeo, matIron);
    plinth.position.set(px, 0.10, 0);
    animGroup.add(plinth);

    const cap = makeMesh(`tilt_post_cap_${tag}`, capGeo, matBrass);
    cap.position.set(px, L.postH + 0.026, 0);
    animGroup.add(cap);

    for (const [bIdx, by] of [[1, L.sillH + L.plankSpanH * 0.24], [2, L.sillH + L.plankSpanH * 0.78]]) {
      const band = makeMesh(`tilt_iron_band_${tag}_${bIdx}`, bandGeo, matIron);
      band.position.set(px, by, 0);
      animGroup.add(band);

      for (const sz of [-1, 1]) {
        const rv = makeMesh(`tilt_band_rivet_${tag}_${bIdx}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        rv.position.set(px, by, sz * (L.postD * 0.5 + 0.012));
        animGroup.add(rv);
      }
    }

    for (const sz of [-1, 1]) {
      const fTag = sz > 0 ? 'f' : 'b';
      const footPad = markNamedPart(makeMesh(`tilt_foot_pad_${tag}_${fTag}`, footPadGeo, matWoodDark));
      footPad.position.set(px, 0.034, sz * L.braceFootZ);
      animGroup.add(footPad);

      const brace = makeStrutBetween(
        `tilt_brace_${tag}_${fTag}`,
        [px, 0.055, sz * L.braceFootZ],
        [px, L.braceTopY, sz * (L.postD * 0.36)],
        [0.044, 0.038],
        matWoodMain,
        { embed: 0.024, radialSeg: 8, parent: animGroup }
      );
      markNamedPart(brace);

      const collar = makeMesh(`tilt_brace_bolt_${tag}_${fTag}`, rivetGeo, matIron);
      collar.position.set(px, 0.068, sz * (L.braceFootZ + 0.04));
      animGroup.add(collar);
    }

    if (topTrimStyle === 'finials_only') {
      const finial = markNamedPart(makeMesh(`tilt_finial_${tag}`, finialGeo, matBrass));
      finial.position.set(px, L.postH + 0.048, 0);
      animGroup.add(finial);
    } else if (topTrimStyle === 'pennants') {
      const poleBaseY = L.postH + 0.045;
      const poleTopY = poleBaseY + L.poleH;
      const pole = markNamedPart(makeStrutBetween(
        `tilt_pennant_pole_${tag}`,
        [px, poleBaseY, 0],
        [px, poleTopY, 0],
        [0.022, 0.016],
        matWoodDark,
        { embed: 0.020, radialSeg: 10, parent: animGroup }
      ));
      const spearTip = makeMesh(`tilt_pole_tip_${tag}`, finialGeo, matBrass);
      spearTip.scale.set(0.75, 0.85, 0.75);
      spearTip.position.set(px, poleTopY - 0.01, 0);
      animGroup.add(spearTip);

      const penGeo = makeSubdividedSheet(L.pennantH, L.pennantLen, 0.012, {
        segX: 4, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.16,
        curveZ: 0.032 * sgn, pleatAmp: 0.016, pleatCount: 2, centered: false
      });
      penGeo.rotateZ(sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
      const penRig = bindAutoSkinByAxis(`flag_pennant_${tag}`, penGeo, matCloth, {
        boneCount: 3, bonePrefix: `flag_pennant_${tag}`, axis: 'x',
        invert: sgn > 0, pinRoot: true, parent: animGroup
      });
      penRig.group.position.set(px - sgn * 0.018, poleTopY - 0.14, 0);
      penGeo.dispose();

      const ringGeo = new THREE.TorusGeometry(0.026, 0.007, 6, 12);
      for (const [rIdx, ry] of [[1, poleTopY - 0.05], [2, poleTopY - 0.23]]) {
        const ring = makeMesh(`tilt_pole_ring_${tag}_${rIdx}`, ringGeo, matBrass);
        ring.rotation.x = Math.PI * 0.5;
        ring.position.set(px, ry, 0);
        animGroup.add(ring);
      }
      ringGeo.dispose();
    } else if (topTrimStyle === 'lanterns') {
      const lBaseY = L.postH + 0.052;
      const lH = 0.24;
      const lDeck = markNamedPart(makeMesh(`tilt_lantern_base_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.15, 0.032, 0.15, 0.008, 1, 2.8)), matIron));
      lDeck.position.set(px, lBaseY + 0.014, 0);
      animGroup.add(lDeck);

      const lRoof = markNamedPart(makeMesh(`tilt_lantern_roof_${tag}`, bakeConvexEdgeHighlight(makeLatheProfile(
        [[0, 0], [0.105, 0], [0.092, 0.032], [0.050, 0.088], [0.020, 0.118], [0, 0.132]], 8
      )), matIron));
      lRoof.position.set(px, lBaseY + lH, 0);
      animGroup.add(lRoof);

      const lGlass = makeMesh(`tilt_lantern_glass_${tag}`, makeRoundedBox(0.115, lH - 0.028, 0.115, 0.010, 1, 2.6), matGlass, false);
      lGlass.position.set(px, lBaseY + lH * 0.5 + 0.01, 0);
      animGroup.add(lGlass);

      const lFlame = markNamedPart(makeMesh(`tilt_lantern_flame_${tag}`, makeFaceted(new THREE.OctahedronGeometry(0.044, 0)), matFlame, false));
      lFlame.scale.set(0.85, 1.35, 0.85);
      lFlame.position.set(px, lBaseY + lH * 0.48 + 0.01, 0);
      animGroup.add(lFlame);

      for (const cx of [-0.062, 0.062]) {
        for (const cz of [-0.062, 0.062]) {
          makeStrutBetween(
            `tilt_lantern_bar_${tag}_${cx > 0 ? 'p' : 'n'}_${cz > 0 ? 'f' : 'b'}`,
            [px + cx, lBaseY + 0.02, cz],
            [px + cx, lBaseY + lH + 0.01, cz],
            0.008,
            matIron,
            { embed: 0.010, radialSeg: 6, parent: animGroup }
          );
        }
      }
    }
  }
  postGeo.dispose(); plinthGeo.dispose(); capGeo.dispose(); bandGeo.dispose(); footPadGeo.dispose(); finialGeo.dispose();

  // 3. Center Pilaster, Cross Iron Straps & Center Crest Beacon Lamp
  const centerPost = markNamedPart(makeMesh('tilt_center_post', makeRoundedBox(L.centerPostW, L.barrierH - 0.01, L.centerPostD, 0.012, 2, smooth), matWoodDark));
  centerPost.position.set(0, (L.barrierH - 0.01) * 0.5, 0);
  animGroup.add(centerPost);

  const centerPlinth = makeMesh('tilt_center_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.centerPostW + 0.036, 0.18, L.centerPostD + 0.036, 0.010, 1, 2.8, 0.92)), matIron);
  centerPlinth.position.set(0, 0.09, 0);
  animGroup.add(centerPlinth);

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.62, 0.044, 0.022, 0.006, 1, 3.0));
  for (const sz of [-1, 1]) {
    const fTag = sz > 0 ? 'f' : 'b';
    const strap = makeMesh(`tilt_iron_strap_${fTag}`, strapGeo, matIron);
    strap.position.set(0, L.sillH + L.plankSpanH * 0.50, sz * (L.plankD * 0.5 + 0.014));
    animGroup.add(strap);

    for (const rx of [-0.62, -0.26, 0.26, 0.62]) {
      const rv = makeMesh(`tilt_strap_rivet_${fTag}_${rx > 0 ? 'p' : 'n'}_${Math.round(Math.abs(rx) * 100)}`, rivetGeo, matBrass);
      rv.position.set(rx, L.sillH + L.plankSpanH * 0.50, sz * (L.plankD * 0.5 + 0.024));
      animGroup.add(rv);
    }
  }
  strapGeo.dispose();

  const centerLampSeat = makeMesh('tilt_center_lamp_seat', bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.036, 0.11, 0.008, 1, 2.8)), matBrass);
  centerLampSeat.position.set(0, L.barrierH + 0.016, 0);
  animGroup.add(centerLampSeat);

  const centerLampGem = markNamedPart(makeMesh('tilt_center_lamp_core', makeFaceted(new THREE.OctahedronGeometry(0.036, 0)), matFlame, false));
  centerLampGem.scale.set(0.95, 1.35, 0.95);
  centerLampGem.position.set(0, L.barrierH + 0.068, 0);
  animGroup.add(centerLampGem);

  // 4. Optional Heraldic Shields (Dual-Sided +Z / -Z) & Draped Tournament Banners
  if (hasHeraldry) {
    const shieldPts = [
      [-0.17, 0.20], [0.17, 0.20], [0.16, 0.02], [0.11, -0.11], [0.0, -0.22], [-0.11, -0.11], [-0.16, 0.02]
    ];
    const shieldRimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.034, 0.008, { axis: 'z', cornerRadius: 0.014, bevelSegments: 1 }));
    const shieldFacePts = shieldPts.map(([x, y]) => [x * 0.86, y * 0.86]);
    const shieldFaceGeo = makeBeveledExtrude(shieldFacePts, 0.020, 0.004, { axis: 'z', cornerRadius: 0.010, bevelSegments: 1 });

    const matHeraldryDecal = makeCanvasDecal('mat_tilt_heraldry_decal', (ctx2d, w, h) => {
      drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
        bgColor: clothHex, primaryColor: pal.clothAlt, accentColor: pal.brass
      });
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.14 });

    for (const sz of [-1, 1]) {
      const fTag = sz > 0 ? 'f' : 'b';
      const shieldZ = sz * (L.centerPostD * 0.5 + 0.020);
      const shieldRim = markNamedPart(makeMesh(`tilt_shield_rim_${fTag}`, shieldRimGeo, matBrass));
      shieldRim.position.set(0, L.shieldY, shieldZ);
      animGroup.add(shieldRim);

      const shieldFace = markNamedPart(makeMesh(`tilt_shield_face_${fTag}`, shieldFaceGeo, matCloth));
      shieldFace.position.set(0, L.shieldY, shieldZ + sz * 0.014);
      animGroup.add(shieldFace);

      mountSurfaceDecal(`tilt_shield_crest_${fTag}`, shieldFace, matHeraldryDecal, [0.22, 0.24], {
        face: sz > 0 ? '+z' : '-z',
        surfaceOffset: 0.0045,
        parent: animGroup
      });

      for (const [bIdx, bx] of [[1, -0.45], [2, 0.45]]) {
        const rodZ = sz * (L.plankD * 0.5 + 0.036);
        const rod = makeStrutBetween(
          `tilt_banner_rod_${fTag}_${bIdx}`,
          [bx - L.bannerW * 0.54, L.bannerTopY, rodZ],
          [bx + L.bannerW * 0.54, L.bannerTopY, rodZ],
          0.011,
          matBrass,
          { embed: 0.006, radialSeg: 8, parent: animGroup }
        );
        markNamedPart(rod);

        const drapeGeo = makeSubdividedSheet(L.bannerW, L.bannerH, 0.014, {
          segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.84,
          curveZ: sz * 0.024, pleatAmp: 0.014, pleatCount: 3, centered: false
        });
        const drapeRig = bindAutoSkinByAxis(`flag_banner_${fTag}_${bIdx}`, drapeGeo, matCloth, {
          boneCount: 3, bonePrefix: `flag_banner_${fTag}_${bIdx}`, axis: 'y',
          invert: true, pinRoot: true, parent: animGroup
        });
        drapeRig.group.position.set(bx, L.bannerTopY, rodZ + sz * 0.008);
        drapeGeo.dispose();

        const hemTrim = makeMesh(
          `tilt_banner_hem_${fTag}_${bIdx}`,
          makeRoundedBox(L.bannerW * 0.90, 0.038, 0.020, 0.006, 1, 2.6),
          matClothTrim
        );
        hemTrim.position.set(bx, L.bannerTopY - 0.045, rodZ + sz * 0.012);
        hemTrim.rotation.z = (rand() - 0.5) * 0.03;
        animGroup.add(hemTrim);
      }
    }
    shieldRimGeo.dispose();
    shieldFaceGeo.dispose();
  }
  rivetGeo.dispose();

  // 5. Modular 2.0m Snap Sockets, Shield Mount Socket & Analytical Collider
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('wall_mount', animGroup, [0, L.shieldY, L.centerPostD * 0.5 + 0.048], [0, 0, 0], { accepts: ['shield', 'prop_small'] });
  addAutoCollider(animGroup, { name: 'col_tilt_barrier', type: 'box', parentNode: animGroup, layer: 'architecture' });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}