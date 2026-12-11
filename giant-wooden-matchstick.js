// Asset: giant_wooden_matchstick | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center
// Oversized stylized pine matchstick with dipped phosphorus head, optional matchbox striker plinth & sculpted flame

export const meta = {
  id: 'giant_wooden_matchstick',
  name: 'Giant Wooden Matchstick',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'camping_prop', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'matchstick', 'fire', 'wood', 'giant', 'diorama', 'light'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown of the matchstick head for flame, ember, or status VFX attachment',
    slot_1: 'Top corner of the striker plinth for small camp props or tinder pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_crimson',
      options: ['classic_crimson', 'forest_safety', 'vintage_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stickHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.4,
      min: 1.6,
      max: 3.4,
      step: 0.1
    },
    hasStrikerBase: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasFlame: {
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
      label: 'Classic Crimson Match',
      values: { colorway: 'classic_crimson', accentColor: '', stickHeight: 2.4, hasStrikerBase: true, hasFlame: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Unlit Camp Stake Match',
      values: { colorway: 'forest_safety', accentColor: '', stickHeight: 1.6, hasStrikerBase: false, hasFlame: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Vintage Beacon',
      values: { colorway: 'vintage_amber', accentColor: '', stickHeight: 3.4, hasStrikerBase: true, hasFlame: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Campfire Glow',
      values: { colorway: 'classic_crimson', accentColor: '#FF9E2C', stickHeight: 2.6, hasStrikerBase: true, hasFlame: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Iron-Staked Lit Match',
      values: { colorway: 'forest_safety', accentColor: '#00E5FF', stickHeight: 2.2, hasStrikerBase: false, hasFlame: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_giant_matchbox',
    'camp_kindling_bundle',
    'brass_flint_striker',
    'glowing_campfire_pit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_crimson', 'forest_safety', 'vintage_amber'], 'classic_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stickHeight = clamp(options.stickHeight, 1.6, 3.4, 2.4);
  const hasStrikerBase = options.hasStrikerBase !== undefined ? Boolean(options.hasStrikerBase) : true;
  const hasFlame = options.hasFlame !== undefined ? Boolean(options.hasFlame) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, stickHeight, hasStrikerBase, hasFlame, nightMode, scale: scaleVal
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
    classic_crimson: {
      wood: '#D9B178', char: '#3E291C', head: '#C93B4B', box: '#E6D2A8',
      striker: '#5A2B24', brass: '#D4A24C', iron: '#3A414A', flame: '#FF9E2C', outerFlame: '#FF4E1B', labelBg: '#2C3A4E'
    },
    forest_safety: {
      wood: '#CFA46A', char: '#35241A', head: '#3B8C5A', box: '#D9DFC8',
      striker: '#4F2D22', brass: '#C99B48', iron: '#323A42', flame: '#FFB340', outerFlame: '#FF6A1A', labelBg: '#244A34'
    },
    vintage_amber: {
      wood: '#C49256', char: '#3B2316', head: '#D97426', box: '#DEC49C',
      striker: '#5E3022', brass: '#E0AE4E', iron: '#433830', flame: '#FFAE33', outerFlame: '#FF5522', labelBg: '#4E2A1E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_crimson;
  const flameHex = resolveHex(accentColor, pal.flame);
  const outerFlameHex = resolveHex(accentColor, pal.outerFlame);

  const S = scaleVal;
  const totalH = stickHeight * S;
  const boxW = 0.72 * S;
  const boxH = 0.24 * S;
  const boxD = 0.50 * S;
  const plinthFootH = 0.028 * S;
  const collarH = 0.22 * S;
  const stickW = 0.145 * S;
  const headH = 0.42 * S;
  const rHead = 0.148 * S;
  const shaftBaseY = hasStrikerBase ? (plinthFootH + boxH * 0.36) : (0.04 * S);
  const shaftH = Math.max(0.85 * S, totalH - headH * 0.78 - shaftBaseY);
  const shaftTopY = shaftBaseY + shaftH;
  const headBaseY = shaftTopY - 0.045 * S;
  const headTopY = headBaseY + headH;
  const flameBaseY = headTopY - 0.04 * S;
  const rFlame = 0.125 * S;
  const flameH = 0.46 * S;
  const L = strictLayout({
    S, totalH, boxW, boxH, boxD, plinthFootH, collarH,
    stickW, headH, rHead, shaftBaseY, shaftH, shaftTopY,
    headBaseY, headTopY, flameBaseY, rFlame, flameH
  });

  const matWood = makeMat('mat_match_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matChar = makeMat('mat_match_char', 'wood_natural', {
    color: pal.char, roughness: 0.88, metalness: 0.02, microKind: 'bark'
  });
  const matHead = makeMat('mat_match_head', 'primary_surface', {
    color: pal.head, roughness: 0.44, metalness: 0.05, microKind: 'cork',
    dayEmissive: pal.head, dayEmissiveIntensity: 0.0,
    nightEmissive: flameHex, nightEmissiveIntensity: hasFlame ? 0.22 : 0.05
  });
  const matBox = makeMat('mat_box_cardboard', 'secondary_trim', {
    color: pal.box, roughness: 0.82, metalness: 0.02, microKind: 'cloth'
  });
  const matStriker = makeMat('mat_striker_strip', 'stone_mineral', {
    color: pal.striker, roughness: 0.90, metalness: 0.03, microKind: 'cork'
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_iron_base', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matEmberCore = makeMat('mat_ember_core', 'emissive_core', {
    color: '#FFF2B2', roughness: 0.14, metalness: 0.08,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.85,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.85,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matFlameOuter = makeMat('mat_flame_outer', 'emissive_core', {
    color: outerFlameHex, roughness: 0.18, metalness: 0.02,
    transparent: true, opacity: 0.76, depthWrite: false, renderOrder: 2,
    emissive: outerFlameHex, emissiveIntensity: nightMode ? 1.35 : 0.65,
    dayEmissive: outerFlameHex, dayEmissiveIntensity: 0.65,
    nightEmissive: outerFlameHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_crimson;
    const fHex = rHex(applied.accentColor, p.flame);
    const ofHex = rHex(applied.accentColor, p.outerFlame);
    const lit = applied.hasFlame !== undefined ? Boolean(applied.hasFlame) : true;
    if (matByName.mat_match_wood) matByName.mat_match_wood.color.set(p.wood);
    if (matByName.mat_match_char) matByName.mat_match_char.color.set(p.char);
    if (matByName.mat_match_head) {
      matByName.mat_match_head.color.set(p.head);
      setDayEmissive(matByName.mat_match_head, p.head, 0.0);
      setNightEmissive(matByName.mat_match_head, fHex, lit ? 0.22 : 0.05);
    }
    if (matByName.mat_box_cardboard) matByName.mat_box_cardboard.color.set(p.box);
    if (matByName.mat_striker_strip) matByName.mat_striker_strip.color.set(p.striker);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_iron_base) matByName.mat_iron_base.color.set(p.iron);
    if (matByName.mat_ember_core) {
      setDayEmissive(matByName.mat_ember_core, fHex, 0.85);
      setNightEmissive(matByName.mat_ember_core, fHex, 1.55);
    }
    if (matByName.mat_flame_outer) {
      matByName.mat_flame_outer.color.set(ofHex);
      setDayEmissive(matByName.mat_flame_outer, ofHex, 0.65);
      setNightEmissive(matByName.mat_flame_outer, ofHex, 1.35);
    }
  });

  const baseColliderNodes = [];
  const shaftColliderNodes = [];

  if (hasStrikerBase) {
    const boxGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, 0.052 * S, L.boxH * 0.56, 0.014 * S, { upAxis: '+y' });
    const boxMesh = markNamedPart(makeMesh('striker_plinth_box', boxGeo, matBox));
    boxMesh.position.set(0, L.plinthFootH + L.boxH * 0.5, 0);
    animGroup.add(boxMesh);
    baseColliderNodes.push(boxMesh);
    boxGeo.dispose();

    const innerBedGeo = makeRoundedBox(L.boxW - 0.115 * S, 0.04 * S, L.boxD - 0.115 * S, 0.008 * S, 1, 2.6);
    const innerBed = makeMesh('striker_inner_bed', innerBedGeo, matWood);
    innerBed.position.set(0, L.plinthFootH + L.boxH * 0.44, 0);
    animGroup.add(innerBed);
    innerBedGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.plinthFootH, 0.088 * S, 0.008 * S, 1, 2.8));
    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.boxH + 0.010 * S, 0.042 * S, 0.008 * S, 1, 2.8));
    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
        foot.position.set(sx * (L.boxW * 0.5 - 0.056 * S), L.plinthFootH * 0.5, sz * (L.boxD * 0.5 - 0.056 * S));
        animGroup.add(foot);

        const corner = makeMesh(`plinth_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matBrass);
        corner.position.set(sx * (L.boxW * 0.5 - 0.012 * S), L.plinthFootH + L.boxH * 0.5, sz * (L.boxD * 0.5 - 0.012 * S));
        animGroup.add(corner);

        const rivet = makeMesh(`plinth_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        rivet.position.set(sx * (L.boxW * 0.5 - 0.010 * S), L.plinthFootH + L.boxH * 0.80, sz * (L.boxD * 0.5 + 0.012 * S));
        animGroup.add(rivet);
      }
    }
    footGeo.dispose(); cornerGeo.dispose(); rivetGeo.dispose();

    const stripGeo = makeRoundedBox(0.016 * S, L.boxH * 0.64, L.boxD * 0.78, 0.004 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
      const strip = markNamedPart(makeMesh(`striker_strip_${sx > 0 ? 'l' : 'r'}`, stripGeo, matStriker));
      strip.position.set(sx * (L.boxW * 0.5 + 0.006 * S), L.plinthFootH + L.boxH * 0.5, 0);
      animGroup.add(strip);
    }
    stripGeo.dispose();

    const rearPullGeo = new THREE.TorusGeometry(0.036 * S, 0.008 * S, 8, 12);
    const rearPull = makeMesh('plinth_rear_pull_ring', rearPullGeo, matBrass);
    rearPull.position.set(0, L.plinthFootH + L.boxH * 0.52, -(L.boxD * 0.5 + 0.014 * S));
    animGroup.add(rearPull);
    rearPullGeo.dispose();

    const matFrontLabel = makeCanvasDecal('mat_matchbox_front_label', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.labelBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.strokeStyle = '#FFF6E5';
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(20, 20, w - 40, h - 40);
      ctx2d.fillStyle = '#FF9E2C';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.36, 22, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SAFETY MATCH', w * 0.5, h * 0.70, w - 64);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.10 });

    mountSurfaceDecal('plinth_front_label', boxMesh, matFrontLabel, [L.boxW * 0.62, L.boxH * 0.56], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });

    const matRearLabel = makeCanvasDecal('mat_matchbox_rear_label', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#3E2B1E';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('STRIKE ON SIDE', w * 0.5, h * 0.38, w - 56);
      ctx2d.fillStyle = '#E6B84C';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText('CAMPING GRADE', w * 0.5, h * 0.68, w - 56);
    }, { width: 256, height: 128, roughness: 0.46, metalness: 0.08 });

    mountSurfaceDecal('plinth_rear_label', boxMesh, matRearLabel, [L.boxW * 0.56, L.boxH * 0.48], {
      face: '-z',
      offsetUV: [0, 0.015 * S],
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });

    const spareStickGeo = makeRoundedBox(0.032 * S, 0.032 * S, 0.34 * S, 0.006 * S, 1, 2.4);
    const spareStick = makeMesh('plinth_spare_match_shaft', spareStickGeo, matWood);
    spareStick.position.set(0.20 * S, L.plinthFootH + L.boxH * 0.56, 0.02 * S);
    spareStick.rotation.set(0.04, 0.24, -0.02);
    animGroup.add(spareStick);
    spareStickGeo.dispose();

    const spareHeadGeo = makeSmoothBlob(0.028 * S, { wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.5, scaleX: 1.0, scaleY: 1.0, scaleZ: 1.35, seed: 11 });
    const spareHead = makeMesh('plinth_spare_match_head', spareHeadGeo, matHead);
    spareHead.position.set(0.242 * S, L.plinthFootH + L.boxH * 0.568, 0.185 * S);
    spareHead.rotation.set(0.04, 0.24, -0.02);
    animGroup.add(spareHead);
    spareHeadGeo.dispose();

    const socketCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stickW + 0.056 * S, 0.078 * S, L.stickW + 0.056 * S, 0.014 * S, 2, 2.6));
    const socketCollar = markNamedPart(makeMesh('match_plinth_collar', socketCollarGeo, matIron));
    socketCollar.position.set(0, L.plinthFootH + L.boxH * 0.56, 0);
    animGroup.add(socketCollar);
    socketCollarGeo.dispose();
  } else {
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stickW + 0.068 * S, L.collarH, L.stickW + 0.068 * S, 0.016 * S, 2, 2.6, 0.92));
    const collarMesh = markNamedPart(makeMesh('stake_socket_collar', collarGeo, matIron));
    collarMesh.position.set(0, 0.04 * S + L.collarH * 0.5, 0);
    animGroup.add(collarMesh);
    baseColliderNodes.push(collarMesh);
    collarGeo.dispose();

    const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.032 * S, 0.11 * S, 0.008 * S, 1, 2.6));
    const boltGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (let i = 0; i < 3; i++) {
      const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
      const fx = Math.cos(ang) * 0.28 * S;
      const fz = Math.sin(ang) * 0.28 * S;
      const cx = Math.cos(ang) * (L.stickW * 0.52);
      const cz = Math.sin(ang) * (L.stickW * 0.52);

      const leg = makeStrutBetween(`stake_leg_${i + 1}`, [cx, 0.18 * S, cz], [fx, 0.024 * S, fz], [0.022 * S, 0.018 * S], matIron, {
        embed: 0.018 * S, radialSeg: 8, parent: animGroup
      });
      baseColliderNodes.push(leg);

      const pad = makeMesh(`stake_foot_pad_${i + 1}`, footPadGeo, matIron);
      pad.position.set(fx, 0.016 * S, fz);
      pad.rotation.y = -ang;
      animGroup.add(pad);

      const bolt = makeMesh(`stake_collar_bolt_${i + 1}`, boltGeo, matBrass);
      bolt.position.set(Math.cos(ang) * (L.stickW * 0.5 + 0.036 * S), 0.16 * S, Math.sin(ang) * (L.stickW * 0.5 + 0.036 * S));
      animGroup.add(bolt);
    }
    footPadGeo.dispose(); boltGeo.dispose();
  }

  const shaftGeo = makeRoundedBox(L.stickW, L.shaftH, L.stickW, 0.020 * S, {
    segments: 2, smoothness: 2.35, taper: 0.94, taperAnchor: 'bottom'
  });
  const shaftMesh = markNamedPart(makeMesh('match_wood_shaft', shaftGeo, matWood));
  shaftMesh.position.set(0, L.shaftBaseY + L.shaftH * 0.5, 0);
  animGroup.add(shaftMesh);
  shaftColliderNodes.push(shaftMesh);
  shaftGeo.dispose();

  const bandY = L.shaftBaseY + L.shaftH * 0.22;
  const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stickW + 0.020 * S, 0.068 * S, L.stickW + 0.020 * S, 0.010 * S, 1, 2.6));
  const bandMesh = markNamedPart(makeMesh('match_brass_ferrule', bandGeo, matBrass));
  bandMesh.position.set(0, bandY, 0);
  animGroup.add(bandMesh);
  bandGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.088 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const claspMesh = makeMesh('match_ferrule_clasp', claspGeo, matBrass);
  claspMesh.position.set(0, bandY, L.stickW * 0.5 + 0.014 * S);
  animGroup.add(claspMesh);
  claspGeo.dispose();

  const charH = 0.20 * S;
  const charGeo = makeRoundedBox(L.stickW * 0.985, charH, L.stickW * 0.985, 0.022 * S, {
    segments: 2, smoothness: 2.30, taper: 0.90, taperAnchor: 'bottom'
  });
  const charMesh = markNamedPart(makeMesh('match_charred_neck', charGeo, matChar));
  charMesh.position.set(0, L.shaftTopY - charH * 0.48, 0);
  animGroup.add(charMesh);
  charGeo.dispose();

  const splinterGeo = makeRoundedBox(0.024 * S, 0.14 * S, 0.016 * S, 0.004 * S, 1, 2.5, 0.45);
  for (const [si, sx, syFrac, sz, rz] of [
    [1, L.stickW * 0.47, 0.46, 0.024 * S, -0.14],
    [2, -L.stickW * 0.47, 0.64, -0.028 * S, 0.12]
  ]) {
    const spl = makeMesh(`match_wood_splinter_${si}`, splinterGeo, matWood);
    spl.position.set(sx, L.shaftBaseY + L.shaftH * syFrac, sz);
    spl.rotation.set((rand() - 0.5) * 0.06, (rand() - 0.5) * 0.12, rz);
    animGroup.add(spl);
  }
  splinterGeo.dispose();

  const headPairs = [
    [0, 0.0],
    [L.rHead * 0.58, L.headH * 0.04],
    [L.rHead * 0.86, L.headH * 0.22],
    [L.rHead * 1.00, L.headH * 0.46],
    [L.rHead * 0.96, L.headH * 0.70],
    [L.rHead * 0.76, L.headH * 0.88],
    [L.rHead * 0.42, L.headH * 0.97],
    [0, L.headH]
  ];
  const headGeo = makeLatheProfile(headPairs, 18, [1.0, 1.0, 0.96], 55);
  const headMesh = markNamedPart(makeMesh('match_phosphorus_head', headGeo, matHead));
  headMesh.position.set(0, L.headBaseY, 0);
  animGroup.add(headMesh);
  shaftColliderNodes.push(headMesh);
  headGeo.dispose();

  const dripGeo = makeSmoothBlob(0.032 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 3.0, scaleX: 0.92, scaleY: 1.55, scaleZ: 0.92, seed: 23 });
  for (let d = 0; d < 4; d++) {
    const ang = (d * Math.PI) / 2 + 0.35;
    const drip = makeMesh(`match_head_drip_${d + 1}`, dripGeo, matHead);
    drip.position.set(
      Math.cos(ang) * (L.rHead * 0.62),
      L.headBaseY + 0.035 * S + (d % 2) * 0.018 * S,
      Math.sin(ang) * (L.rHead * 0.60)
    );
    drip.rotation.set((rand() - 0.5) * 0.10, ang, (rand() - 0.5) * 0.10);
    animGroup.add(drip);
  }
  dripGeo.dispose();

  const crownCapGeo = makeSmoothBlob(L.rHead * 0.52, { wSeg: 12, hSeg: 8, amp: 0.09, freq: 3.5, scaleX: 1.0, scaleY: 0.42, scaleZ: 1.0, seed: 31 });
  const crownCap = markNamedPart(makeMesh('match_head_ember_cap', crownCapGeo, hasFlame ? matEmberCore : matChar, false));
  crownCap.position.set(0, L.headTopY - 0.028 * S, 0);
  animGroup.add(crownCap);
  crownCapGeo.dispose();

  if (hasFlame) {
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.flameBaseY, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { bobAmpMeters: 0.022 * S, bobHz: 1.6, swayAmpDeg: 4, swayHz: 1.2 }
    }));

    const innerFlamePairs = [
      [0, 0.0],
      [L.rFlame * 0.48, L.flameH * 0.08],
      [L.rFlame * 0.64, L.flameH * 0.28],
      [L.rFlame * 0.46, L.flameH * 0.58],
      [L.rFlame * 0.18, L.flameH * 0.84],
      [0, L.flameH * 0.96]
    ];
    const innerFlameGeo = makeLatheProfile(innerFlamePairs, 14, [1.0, 1.0, 1.0], 60);
    const innerFlame = markNamedPart(makeMesh('match_flame_core', innerFlameGeo, matEmberCore, false));
    corePivot.add(innerFlame);
    innerFlameGeo.dispose();

    const outerFlamePairs = [
      [0, -0.015 * S],
      [L.rFlame * 0.82, L.flameH * 0.10],
      [L.rFlame * 1.04, L.flameH * 0.30],
      [L.rFlame * 0.86, L.flameH * 0.56],
      [L.rFlame * 0.48, L.flameH * 0.82],
      [L.rFlame * 0.14, L.flameH * 1.02],
      [0, L.flameH * 1.12]
    ];
    const outerFlameGeo = makeLatheProfile(outerFlamePairs, 16, [1.0, 1.0, 1.0], 60);
    const outerFlame = markNamedPart(makeMesh('match_flame_halo', outerFlameGeo, matFlameOuter, false));
    corePivot.add(outerFlame);
    outerFlameGeo.dispose();

    for (const [ti, sx, sz, leanX, leanZ, hMul] of [
      [1, 0.055 * S, 0.025 * S, 0.085 * S, 0.030 * S, 0.86],
      [2, -0.052 * S, -0.030 * S, -0.075 * S, -0.045 * S, 0.78]
    ]) {
      const tongueGeo = makeTaperedTube(
        [[sx * 0.6, L.flameH * 0.14, sz * 0.6], [sx, L.flameH * 0.46, sz], [leanX, L.flameH * hMul, leanZ]],
        [0.036 * S, 0.024 * S, 0.005 * S],
        10, 8, { capEnds: true }
      );
      const tongue = makeMesh(`match_flame_tongue_${ti}`, tongueGeo, matFlameOuter, false);
      corePivot.add(tongue);
      tongueGeo.dispose();
    }

    const sparkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
    for (const [ei, ex, ey, ez] of [
      [1, 0.075 * S, L.flameH * 1.18, 0.04 * S],
      [2, -0.068 * S, L.flameH * 1.32, -0.035 * S],
      [3, 0.022 * S, L.flameH * 1.44, -0.055 * S]
    ]) {
      const spark = makeMesh(`match_ember_spark_${ei}`, sparkGeo, matEmberCore, false);
      spark.position.set(ex, ey, ez);
      spark.rotation.set(0.5 * ei, 0.8 * ei, 0.3 * ei);
      spark.userData.allowFloat = true;
      corePivot.add(spark);
    }
    sparkGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.headTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  if (hasStrikerBase) {
    addSocket('slot_1', animGroup, [-L.boxW * 0.28, L.plinthFootH + L.boxH * 0.56, L.boxD * 0.12], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  }

  addAutoCollider(baseColliderNodes, {
    name: 'col_matchstick_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(shaftColliderNodes, {
    name: 'col_matchstick_shaft',
    type: 'capsule',
    axis: 'y',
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