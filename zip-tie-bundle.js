// Asset: zip_tie_bundle | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Grounded horizontal bundle of stylized nylon zip ties with staggered ratchet heads,
// cinch-wrap ties, optional printed cardboard hardware sleeve, and loose pre-looped hero tie.

export const meta = {
  id: 'zip_tie_bundle',
  name: 'Bundle of Zip Ties',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_material', 'customizable_colorway'],
  sceneTags: ['workshop', 'hardware', 'cable_tie', 'zip_tie', 'crafting', 'tool_supply', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the zip tie bundle for stacking small tools or tape rolls',
    slot_1: 'Front-right workbench clearance spot beside the bundle for wire cutters or pliers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'workshop_black',
      options: ['workshop_black', 'neon_assorted', 'tactical_coyote']
    },
    tieLength: {
      type: 'number',
      group: 'proportion',
      default: 0.74,
      min: 0.56,
      max: 0.92,
      step: 0.04
    },
    tieCount: {
      type: 'number',
      group: 'structure',
      default: 11,
      min: 7,
      max: 15,
      step: 2
    },
    hasCardboardSleeve: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasLooseLoop: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Workshop Black Pack',
      values: { colorway: 'workshop_black', tieLength: 0.74, tieCount: 11, hasCardboardSleeve: true, hasLooseLoop: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Loose Bundle',
      values: { colorway: 'workshop_black', tieLength: 0.56, tieCount: 7, hasCardboardSleeve: false, hasLooseLoop: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Electrician Assorted Pro Pack',
      values: { colorway: 'neon_assorted', tieLength: 0.92, tieCount: 15, hasCardboardSleeve: true, hasLooseLoop: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Hi-Vis Night Electrician Pack',
      values: { colorway: 'neon_assorted', tieLength: 0.74, tieCount: 13, hasCardboardSleeve: true, hasLooseLoop: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tactical Field Bundle',
      values: { colorway: 'tactical_coyote', tieLength: 0.84, tieCount: 9, hasCardboardSleeve: false, hasLooseLoop: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'flush_wire_cutters',
    'electrical_tape_roll',
    'workshop_cable_spool',
    'hardware_parts_organizer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['workshop_black', 'neon_assorted', 'tactical_coyote'], 'workshop_black');
  const tieLength = clamp(options.tieLength, 0.56, 0.92, 0.74);
  const tieCount = clampInt(options.tieCount, 7, 15, 11);
  const hasCardboardSleeve = options.hasCardboardSleeve !== undefined ? Boolean(options.hasCardboardSleeve) : true;
  const hasLooseLoop = options.hasLooseLoop !== undefined ? Boolean(options.hasLooseLoop) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, tieLength, tieCount, hasCardboardSleeve, hasLooseLoop, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    workshop_black: {
      tieA: '#2D323A',
      tieB: '#3A414C',
      tieC: '#242930',
      cinch: '#4A525E',
      sleeve: '#C69A63',
      sleeveTrim: '#8E6639',
      metal: '#B8C4D0',
      pawl: '#1B1F26',
      glow: '#FF9E2C',
      labelBg: '#F6E7CF',
      labelBand: '#2D323A',
      labelAccent: '#FF9E2C'
    },
    neon_assorted: {
      tieA: '#2F6FD6',
      tieB: '#C93B4B',
      tieC: '#3B8C5A',
      cinch: '#E6B84C',
      sleeve: '#EEF5FB',
      sleeveTrim: '#2F6FD6',
      metal: '#C2CDD8',
      pawl: '#222831',
      glow: '#00E5FF',
      labelBg: '#FFFFFF',
      labelBand: '#1E4A96',
      labelAccent: '#00B8D4'
    },
    tactical_coyote: {
      tieA: '#B58E5A',
      tieB: '#536342',
      tieC: '#8E7348',
      cinch: '#3A414A',
      sleeve: '#3E454E',
      sleeveTrim: '#6B583E',
      metal: '#D4A24C',
      pawl: '#24282E',
      glow: '#FF6B2B',
      labelBg: '#2F353D',
      labelBand: '#B58E5A',
      labelAccent: '#FF6B2B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.workshop_black;

  const S = scaleVal;
  const halfLen = tieLength * 0.5 * S;
  const rTie = 0.0135 * S;
  const rRing1 = 0.031 * S;
  const rRing2 = 0.059 * S;
  const rBundle = (tieCount > 7 ? rRing2 : rRing1) + rTie;
  const sleeveW = 0.21 * S;
  const sleeveH = rBundle * 2 + 0.028 * S;
  const sleeveD = rBundle * 2 + 0.028 * S;
  const rCinchLoop = rBundle + 0.010 * S;
  const rCinchTube = 0.0085 * S;
  const cinchOffsetX = hasCardboardSleeve ? (sleeveW * 0.5 + 0.038 * S) : (0.095 * S);
  const bundleCenterY = hasCardboardSleeve ? (sleeveH * 0.5) : (rCinchLoop + rCinchTube * 0.72);
  const bundleTopY = bundleCenterY + (hasCardboardSleeve ? sleeveH * 0.5 + 0.048 * S : rCinchLoop + rCinchTube);
  const rLoop = 0.068 * S;
  const rLoopThick = rTie * 0.78;
  const loopCenterX = halfLen * 0.28;
  const loopCenterZ = (hasCardboardSleeve ? sleeveD * 0.5 : rCinchLoop) + rLoop + 0.052 * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, halfLen, rTie, rRing1, rRing2, rBundle,
    sleeveW, sleeveH, sleeveD, rCinchLoop, rCinchTube,
    cinchOffsetX, bundleCenterY, bundleTopY,
    rLoop, rLoopThick, loopCenterX, loopCenterZ, smoothness
  });

  const matTieA = makeMat('mat_ziptie_primary', 'primary_surface', {
    color: pal.tieA, roughness: 0.42, metalness: 0.04, weathering: 'subtle'
  });
  const matTieB = makeMat('mat_ziptie_secondary', 'secondary_trim', {
    color: pal.tieB, roughness: 0.44, metalness: 0.04, weathering: 'subtle'
  });
  const matTieC = makeMat('mat_ziptie_tertiary', 'cloth_accent', {
    color: pal.tieC, roughness: 0.46, metalness: 0.04, weathering: 'subtle'
  });
  const matCinch = makeMat('mat_ziptie_cinch', 'secondary_trim', {
    color: pal.cinch, roughness: 0.38, metalness: 0.06
  });
  const matSleeve = makeMat('mat_cardboard_sleeve', 'wood_natural', {
    color: pal.sleeve, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'cork', weathering: 'subtle'
  });
  const matSleeveTrim = makeMat('mat_sleeve_trim', 'stone_mineral', {
    color: pal.sleeveTrim, roughness: 0.82, metalness: 0.02
  });
  const matMetal = makeMat('mat_hardware_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matPawl = makeMat('mat_ratchet_pawl', 'metal_hardware', {
    color: pal.pawl, roughness: 0.34, metalness: 0.44, hdrMetalness: 0.72
  });
  const matGlow = makeMat('mat_hivis_marker', 'emissive_core', {
    color: pal.glow, roughness: 0.16, metalness: 0.10,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.25 : 0.12,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.12,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.25
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.workshop_black;
    if (matByName.mat_ziptie_primary) matByName.mat_ziptie_primary.color.set(p.tieA);
    if (matByName.mat_ziptie_secondary) matByName.mat_ziptie_secondary.color.set(p.tieB);
    if (matByName.mat_ziptie_tertiary) matByName.mat_ziptie_tertiary.color.set(p.tieC);
    if (matByName.mat_ziptie_cinch) matByName.mat_ziptie_cinch.color.set(p.cinch);
    if (matByName.mat_cardboard_sleeve) matByName.mat_cardboard_sleeve.color.set(p.sleeve);
    if (matByName.mat_sleeve_trim) matByName.mat_sleeve_trim.color.set(p.sleeveTrim);
    if (matByName.mat_hardware_metal) matByName.mat_hardware_metal.color.set(p.metal);
    if (matByName.mat_ratchet_pawl) matByName.mat_ratchet_pawl.color.set(p.pawl);
    if (matByName.mat_hivis_marker) {
      matByName.mat_hivis_marker.color.set(p.glow);
      setDayEmissive(matByName.mat_hivis_marker, p.glow, 0.12);
      setNightEmissive(matByName.mat_hivis_marker, p.glow, 1.25);
    }
  });

  // 1. Hexagonal/Concentric Bundled Zip Ties (Primary Massing)
  const tieOffsets = [[0, 0]];
  for (let i = 0; i < 6; i++) {
    const ang = (i * Math.PI) / 3;
    tieOffsets.push([Math.sin(ang) * L.rRing1, Math.cos(ang) * L.rRing1]);
  }
  const outerCount = Math.max(0, tieCount - 7);
  for (let i = 0; i < outerCount; i++) {
    const ang = ((i + 0.5) * Math.PI * 2) / outerCount;
    tieOffsets.push([Math.sin(ang) * L.rRing2, Math.cos(ang) * L.rRing2]);
  }

  const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.025 * S, 0.027 * S, 0.006 * S, 1, 2.4));
  const pawlGeo = makeRoundedBox(0.014 * S, 0.008 * S, 0.015 * S, 0.0025 * S, 1, 2.6);
  const tieMats = [matTieA, matTieB, matTieC];

  for (let i = 0; i < tieOffsets.length; i++) {
    const [oy, oz] = tieOffsets[i];
    const matThis = tieMats[i % tieMats.length];
    const staggerHead = (0.008 + (i % 3) * 0.014 + (rand() - 0.5) * 0.006) * S;
    const staggerTail = (0.006 + ((i + 1) % 3) * 0.012 + (rand() - 0.5) * 0.006) * S;
    const xHead = -L.halfLen + staggerHead;
    const xTail = L.halfLen - staggerTail;

    const splayHead = 1.12;
    const splayTail = 1.24;
    const minY = L.rTie * 0.75;
    const yHead = Math.max(minY, L.bundleCenterY + oy * splayHead);
    const yMid = Math.max(minY, L.bundleCenterY + oy);
    const yTail = Math.max(minY, L.bundleCenterY + oy * splayTail);
    const zHead = oz * splayHead;
    const zMid = oz;
    const zTail = oz * splayTail;

    const pts = [
      [xHead + 0.010 * S, yHead, zHead],
      [xHead * 0.52, L.bundleCenterY + oy * 1.04, oz * 1.04],
      [0, yMid, zMid],
      [xTail * 0.52, L.bundleCenterY + oy * 1.08, oz * 1.08],
      [xTail, yTail, zTail]
    ];
    const radii = [L.rTie, L.rTie, L.rTie, L.rTie * 0.94, L.rTie * 0.58];
    const strapGeo = makeTaperedTube(pts, radii, 8, 6, {
      profile: 'strap',
      aspect: 0.36,
      normalHint: [0, 1, 0],
      capEnds: true
    });
    const strapMesh = makeMesh(`ziptie_strap_${i + 1}`, strapGeo, matThis);
    if (i === 0) markNamedPart(strapMesh);
    animGroup.add(strapMesh);
    strapGeo.dispose();

    const headMesh = makeMesh(`ziptie_head_${i + 1}`, headGeo, matThis);
    headMesh.position.set(xHead, yHead, zHead);
    headMesh.rotation.set((rand() - 0.5) * 0.08, (rand() - 0.5) * 0.06, (rand() - 0.5) * 0.06);
    if (i === 0) markNamedPart(headMesh);
    animGroup.add(headMesh);

    const pawlMesh = makeMesh(`ziptie_pawl_${i + 1}`, pawlGeo, matPawl, false);
    pawlMesh.position.set(xHead - 0.004 * S, yHead + 0.010 * S, zHead);
    animGroup.add(pawlMesh);
  }
  headGeo.dispose();
  pawlGeo.dispose();

  // 2. Transverse Cinch-Wrap Zip Ties + Hi-Vis Marker Clips (Secondary Massing)
  const cinchHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.024 * S, 0.026 * S, 0.005 * S, 1, 2.35));
  const cinchMarkerGeo = makeRoundedBox(0.012 * S, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.5);
  const cinchXList = [-L.cinchOffsetX, L.cinchOffsetX];

  for (let c = 0; c < cinchXList.length; c++) {
    const cx = cinchXList[c];
    const loopPts = [];
    const segs = 16;
    for (let k = 0; k < segs; k++) {
      const a = (k / segs) * Math.PI * 2;
      loopPts.push([
        cx,
        L.bundleCenterY + Math.sin(a) * L.rCinchLoop,
        Math.cos(a) * L.rCinchLoop
      ]);
    }
    const cinchGeo = makeTaperedTube(loopPts, L.rCinchTube, 18, 6, {
      closed: true,
      profile: 'strap',
      aspect: 0.42,
      normalHint: [1, 0, 0]
    });
    const cinchMesh = markNamedPart(makeMesh(`bundle_cinch_band_${c + 1}`, cinchGeo, matCinch));
    animGroup.add(cinchMesh);
    cinchGeo.dispose();

    const headAng = c === 0 ? 0.68 : 0.92;
    const hx = cx;
    const hy = L.bundleCenterY + Math.sin(headAng) * (L.rCinchLoop + 0.006 * S);
    const hz = Math.cos(headAng) * (L.rCinchLoop + 0.006 * S);

    const cHead = makeMesh(`bundle_cinch_head_${c + 1}`, cinchHeadGeo, matCinch);
    cHead.position.set(hx, hy, hz);
    cHead.rotation.x = -headAng;
    animGroup.add(cHead);

    const stubDirY = Math.cos(headAng);
    const stubDirZ = -Math.sin(headAng);
    const stubGeo = makeTaperedTube([
      [hx, hy, hz],
      [hx, hy + stubDirY * 0.032 * S, hz + stubDirZ * 0.032 * S]
    ], [L.rCinchTube * 0.95, L.rCinchTube * 0.55], 4, 6, {
      profile: 'strap',
      aspect: 0.40,
      normalHint: [1, 0, 0],
      capEnds: true
    });
    const stubMesh = makeMesh(`bundle_cinch_tail_${c + 1}`, stubGeo, matCinch);
    animGroup.add(stubMesh);
    stubGeo.dispose();

    const marker = makeMesh(`bundle_hivis_clip_${c + 1}`, cinchMarkerGeo, matGlow, false);
    marker.position.set(hx, hy + Math.sin(headAng) * 0.013 * S, hz + Math.cos(headAng) * 0.013 * S);
    marker.rotation.x = -headAng;
    animGroup.add(marker);
  }
  cinchHeadGeo.dispose();
  cinchMarkerGeo.dispose();

  // 3. Optional Printed Cardboard Hardware Sleeve + Euro Peg Hang-Tab & Grommet
  if (hasCardboardSleeve) {
    const sleeveGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.sleeveW, L.sleeveH, L.sleeveD, 0.024 * S, 2, L.smoothness
    ));
    const sleeveMesh = markNamedPart(makeMesh('cardboard_sleeve', sleeveGeo, matSleeve));
    sleeveMesh.position.set(0, L.bundleCenterY, 0);
    animGroup.add(sleeveMesh);
    sleeveGeo.dispose();

    const rimGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      0.016 * S, L.sleeveH + 0.008 * S, L.sleeveD + 0.008 * S, 0.026 * S, 2, L.smoothness
    ));
    for (const [rIdx, sx] of [[1, -1], [2, 1]]) {
      const rim = makeMesh(`sleeve_collar_rim_${rIdx}`, rimGeo, matSleeveTrim);
      rim.position.set(sx * (L.sleeveW * 0.5 - 0.012 * S), L.bundleCenterY, 0);
      animGroup.add(rim);
    }
    rimGeo.dispose();

    const tabPts = [
      [-0.048 * S, 0],
      [0.048 * S, 0],
      [0.042 * S, 0.056 * S],
      [-0.042 * S, 0.056 * S]
    ];
    const tabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tabPts, 0.014 * S, 0.004 * S, {
      axis: 'z',
      cornerRadius: 0.012 * S,
      bevelSegments: 2
    }));
    const tabMesh = markNamedPart(makeMesh('sleeve_hang_tab', tabGeo, matSleeve));
    tabMesh.position.set(0, L.bundleCenterY + L.sleeveH * 0.5 - 0.008 * S, 0);
    animGroup.add(tabMesh);
    tabGeo.dispose();

    const grommetGeo = new THREE.TorusGeometry(0.015 * S, 0.0045 * S, 8, 16);
    const grommetMesh = markNamedPart(makeMesh('sleeve_grommet_ring', grommetGeo, matMetal));
    grommetMesh.position.set(0, L.bundleCenterY + L.sleeveH * 0.5 + 0.028 * S, 0);
    animGroup.add(grommetMesh);
    grommetGeo.dispose();

    const matLabelDecal = makeCanvasDecal('mat_sleeve_label_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.labelBg;
      ctx2d.fillRect(0, 0, w, h);

      ctx2d.fillStyle = pal.labelBand;
      ctx2d.fillRect(0, 0, w, h * 0.32);

      ctx2d.fillStyle = pal.labelAccent;
      ctx2d.fillRect(0, h * 0.32, w, h * 0.06);

      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('HEAVY DUTY', w * 0.5, h * 0.16, w - 40);

      ctx2d.fillStyle = colorway === 'tactical_coyote' ? '#F2F4F8' : '#1E242C';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.fillText('ZIP TIES', w * 0.5, h * 0.56, w - 40);

      ctx2d.font = 'bold 24px monospace';
      ctx2d.fillStyle = colorway === 'tactical_coyote' ? '#D4B483' : '#525964';
      ctx2d.fillText(`${Math.round(tieLength * 400)}mm · ${tieCount * 10} PCS`, w * 0.5, h * 0.78, w - 48);

      // Stylized barcode strip along bottom margin
      ctx2d.fillStyle = colorway === 'tactical_coyote' ? '#C2CDD8' : '#2D323A';
      for (let b = 0; b < 22; b++) {
        const bw = (b % 3 === 0) ? 7 : 3;
        ctx2d.fillRect(96 + b * 14, h * 0.87, bw, h * 0.09);
      }
    }, { width: 512, height: 256, roughness: 0.74, metalness: 0.02 });

    mountSurfaceDecal('sleeve_front_label', sleeveMesh, matLabelDecal, [L.sleeveW * 0.78, L.sleeveH * 0.66], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
    mountSurfaceDecal('sleeve_back_label', sleeveMesh, matLabelDecal, [L.sleeveW * 0.78, L.sleeveH * 0.66], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  // 4. Optional Loose Pre-Looped Hero Zip Tie (Classic Teardrop Loop + Serrated Tail)
  if (hasLooseLoop) {
    const loopPts = [];
    const lSegs = 20;
    for (let k = 0; k < lSegs; k++) {
      const t = (k / lSegs) * Math.PI * 2;
      const pinch = Math.pow(Math.sin(t * 0.5), 0.72);
      const lx = L.loopCenterX + Math.cos(t) * L.rLoop * 1.08;
      const lz = L.loopCenterZ + Math.sin(t) * L.rLoop * 0.82 * (0.55 + 0.45 * pinch);
      loopPts.push([lx, L.rLoopThick, lz]);
    }
    const loopGeo = makeTaperedTube(loopPts, L.rTie * 0.84, 22, 6, {
      closed: true,
      profile: 'strap',
      aspect: 0.38,
      normalHint: [0, 1, 0]
    });
    const loopMesh = markNamedPart(makeMesh('loose_ziptie_loop', loopGeo, matTieA));
    animGroup.add(loopMesh);
    loopGeo.dispose();

    const lockX = L.loopCenterX - L.rLoop * 1.06;
    const lockZ = L.loopCenterZ;
    const looseHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.022 * S, 0.026 * S, 0.005 * S, 1, 2.35));
    const looseHead = markNamedPart(makeMesh('loose_ziptie_head', looseHeadGeo, matTieA));
    looseHead.position.set(lockX, 0.011 * S, lockZ);
    looseHead.rotation.y = 0.24;
    animGroup.add(looseHead);
    looseHeadGeo.dispose();

    const loosePawlGeo = makeRoundedBox(0.012 * S, 0.008 * S, 0.014 * S, 0.002 * S, 1, 2.6);
    const loosePawl = makeMesh('loose_ziptie_pawl', loosePawlGeo, matPawl, false);
    loosePawl.position.set(lockX - 0.002 * S, 0.020 * S, lockZ);
    loosePawl.rotation.y = 0.24;
    animGroup.add(loosePawl);
    loosePawlGeo.dispose();

    const excessPts = [
      [lockX - 0.008 * S, L.rLoopThick, lockZ + 0.002 * S],
      [lockX - 0.085 * S, L.rLoopThick, lockZ + 0.022 * S],
      [lockX - 0.168 * S, L.rLoopThick, lockZ + 0.036 * S]
    ];
    const excessGeo = makeTaperedTube(excessPts, [L.rTie * 0.82, L.rTie * 0.78, L.rTie * 0.48], 8, 6, {
      profile: 'strap',
      aspect: 0.36,
      normalHint: [0, 1, 0],
      capEnds: true
    });
    const excessMesh = makeMesh('loose_ziptie_tail', excessGeo, matTieA);
    animGroup.add(excessMesh);
    excessGeo.dispose();

    const ribGeo = makeRoundedBox(0.006 * S, 0.004 * S, 0.018 * S, 0.0015 * S, 1, 2.6);
    for (let r = 0; r < 4; r++) {
      const f = 0.22 + r * 0.18;
      const rib = makeMesh(`loose_ziptie_serration_${r + 1}`, ribGeo, matTieB, false);
      rib.position.set(
        lockX - (0.012 + f * 0.145) * S,
        L.rLoopThick + 0.0045 * S,
        lockZ + (0.004 + f * 0.030) * S
      );
      rib.rotation.y = 0.22;
      animGroup.add(rib);
    }
    ribGeo.dispose();
  }

  // 5. Standard Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.bundleTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.halfLen * 0.55, 0, L.loopCenterZ], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_zip_tie_bundle',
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