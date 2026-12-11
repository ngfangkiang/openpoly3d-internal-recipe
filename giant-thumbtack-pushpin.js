// Asset: giant_thumbtack_pushpin | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'giant_thumbtack_pushpin',
  name: 'Giant Thumbtack Pushpin',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'obstacle_hazard', 'platform_top', 'customizable_colorway'],
  sceneTags: ['minigame', 'pushpin', 'thumbtack', 'giant', 'stationery', 'obstacle', 'toy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Flat recessed thumb crown on top of the pushpin head for stacking small props or pickups',
    slot_1: 'Corner deck beside the steel needle shaft for placing miniature props or markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_classic',
      options: ['crimson_classic', 'cobalt_studio', 'amber_hazard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pinHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.10,
      max: 1.90,
      step: 0.05
    },
    headWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.80,
      min: 0.60,
      max: 1.05,
      step: 0.05
    },
    hasCorkBase: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    gripRibCount: {
      type: 'number',
      group: 'structure',
      default: 8,
      min: 0,
      max: 12,
      step: 4
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Red Cork Pin',
      values: { colorway: 'crimson_classic', accentColor: '', pinHeight: 1.45, headWidth: 0.80, hasCorkBase: true, gripRibCount: 8, nightMode: false }
    },
    compact_min: {
      label: 'Smooth Cobalt Studio Pin',
      values: { colorway: 'cobalt_studio', accentColor: '', pinHeight: 1.10, headWidth: 0.62, hasCorkBase: false, gripRibCount: 0, nightMode: false }
    },
    grand_max: {
      label: 'Mega Hazard Barrier Pin',
      values: { colorway: 'amber_hazard', accentColor: '', pinHeight: 1.85, headWidth: 1.02, hasCorkBase: true, gripRibCount: 12, nightMode: false }
    },
    night_or_state: {
      label: 'Neon Beacon Pushpin',
      values: { colorway: 'cobalt_studio', accentColor: '#00E5FF', pinHeight: 1.50, headWidth: 0.84, hasCorkBase: true, gripRibCount: 8, nightMode: true }
    },
    alt_silhouette: {
      label: 'Tall Slim Floor Tack',
      values: { colorway: 'amber_hazard', accentColor: '#FF5A36', pinHeight: 1.65, headWidth: 0.68, hasCorkBase: false, gripRibCount: 4, nightMode: false }
    }
  },
  relatedAssets: [
    'giant_binder_clip',
    'oversized_eraser_block',
    'jumbo_pencil_barrier',
    'sticky_note_jump_pad'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_classic', 'cobalt_studio', 'amber_hazard'], 'crimson_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pinHeight = clamp(options.pinHeight, 1.10, 1.90, 1.45);
  const headWidth = clamp(options.headWidth, 0.60, 1.05, 0.80);
  const hasCorkBase = options.hasCorkBase !== undefined ? Boolean(options.hasCorkBase) : true;
  const gripRibCount = clampInt(options.gripRibCount, 0, 12, 8);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, pinHeight, headWidth, hasCorkBase, gripRibCount, nightMode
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
    crimson_classic: {
      body: '#D63344',
      bodyDark: '#9A1F2E',
      cork: '#B88856',
      frame: '#6E4726',
      steel: '#C2CDD8',
      brass: '#D4A24C',
      note: '#FFF6E5',
      glow: '#FF9E2C'
    },
    cobalt_studio: {
      body: '#2F6FD6',
      bodyDark: '#1E4A96',
      cork: '#C29562',
      frame: '#525964',
      steel: '#C4D0DC',
      brass: '#B8C4D0',
      note: '#F4F8FF',
      glow: '#00E5FF'
    },
    amber_hazard: {
      body: '#E8A828',
      bodyDark: '#B37814',
      cork: '#8C623D',
      frame: '#3A414A',
      steel: '#B2BECB',
      brass: '#D4A24C',
      note: '#FFF8E2',
      glow: '#FF5A36'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_classic;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = pinHeight / 1.45;
  const corkH = hasCorkBase ? 0.14 * S : 0;
  const corkW = hasCorkBase ? Math.max(headWidth * 1.42, 1.02 * S) : 0;
  const corkD = hasCorkBase ? Math.max(headWidth * 1.32, 0.96 * S) : 0;
  const noteThick = hasCorkBase ? 0.014 * S : 0;
  const entryY = hasCorkBase ? corkH + noteThick : 0;
  const washerH = 0.032 * S;
  const rWasher = 0.13 * S;
  const rPinTop = 0.056 * S;
  const rPinBot = 0.018 * S;
  const shaftVisibleH = pinHeight * 0.42;
  const headBaseY = entryY + shaftVisibleH;
  const headH = Math.max(pinHeight - headBaseY, 0.62 * S);
  const rCap = headWidth * 0.5;
  const rSkirt = rCap * 0.88;
  const rWaist = rCap * 0.44;
  const rInlay = rCap * 0.68;
  const rFerrule = rPinTop * 1.85;
  const ferruleH = 0.068 * S;

  const L = strictLayout({
    S, pinHeight, headWidth, hasCorkBase, gripRibCount,
    corkH, corkW, corkD, noteThick, entryY, washerH, rWasher,
    rPinTop, rPinBot, shaftVisibleH, headBaseY, headH,
    rCap, rSkirt, rWaist, rInlay, rFerrule, ferruleH
  });

  const matBody = makeMat('mat_pushpin_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.36,
    metalness: 0.04,
    clearcoat: 0.45,
    clearcoatRoughness: 0.18,
    hdrClearcoat: 0.78,
    aoBottom: 0.86,
    aoTop: 1.04
  });
  const matBodyTrim = makeMat('mat_pushpin_trim', 'secondary_trim', {
    color: pal.bodyDark,
    roughness: 0.44,
    metalness: 0.06,
    clearcoat: 0.25,
    clearcoatRoughness: 0.26
  });
  const matSteel = makeMat('mat_pushpin_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92,
    microTexture: true,
    microKind: 'metal',
    normalScale: 0.22
  });
  const matBrass = makeMat('mat_pushpin_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.28,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matCork = makeMat('mat_pushpin_cork', 'wood_natural', {
    color: pal.cork,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cork',
    normalScale: 0.55,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matFrame = makeMat('mat_pushpin_frame', 'wood_natural', {
    color: pal.frame,
    roughness: 0.74,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood',
    normalScale: 0.35
  });
  const matNote = makeMat('mat_pushpin_note', 'cloth_accent', {
    color: pal.note,
    roughness: 0.84,
    metalness: 0.0
  });
  const matGlow = makeMat('mat_pushpin_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_classic;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pushpin_body) matByName.mat_pushpin_body.color.set(p.body);
    if (matByName.mat_pushpin_trim) matByName.mat_pushpin_trim.color.set(p.bodyDark);
    if (matByName.mat_pushpin_steel) matByName.mat_pushpin_steel.color.set(p.steel);
    if (matByName.mat_pushpin_brass) matByName.mat_pushpin_brass.color.set(p.brass);
    if (matByName.mat_pushpin_cork) matByName.mat_pushpin_cork.color.set(p.cork);
    if (matByName.mat_pushpin_frame) matByName.mat_pushpin_frame.color.set(p.frame);
    if (matByName.mat_pushpin_note) matByName.mat_pushpin_note.color.set(p.note);
    if (matByName.mat_pushpin_glow) {
      matByName.mat_pushpin_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pushpin_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_pushpin_glow, gHex, 1.35);
    }
  });

  // 1. Base Assembly: Chunky Cork Pad + Pinned Note OR Compact Floor Grommet
  if (L.hasCorkBase) {
    const corkGeo = makeRoundedBox(L.corkW, L.corkH, L.corkD, 0.026 * S, {
      segments: 2, smoothness: 2.35, taper: 0.96
    });
    const corkMesh = markNamedPart(makeMesh('cork_pad_base', corkGeo, matCork));
    corkMesh.position.set(0, L.corkH * 0.5, 0);
    animGroup.add(corkMesh);
    corkGeo.dispose();

    const frameH = L.corkH - 0.014 * S;
    const frameGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.corkW + 0.044 * S, frameH, L.corkD + 0.044 * S, 0.024 * S,
      { segments: 2, smoothness: 2.45, taper: 0.98 }
    ));
    const frameMesh = markNamedPart(makeMesh('cork_frame_trim', frameGeo, matFrame));
    frameMesh.position.set(0, frameH * 0.5, 0);
    animGroup.add(frameMesh);
    frameGeo.dispose();

    const bradGeo = makeLatheProfile([
      [0, 0], [0.028 * S, 0], [0.032 * S, 0.010 * S], [0.022 * S, 0.022 * S], [0, 0.026 * S]
    ], lodSeg(12, 8));
    for (const [bi, bx, bz] of [
      [1, -L.corkW * 0.42, L.corkD * 0.41],
      [2, L.corkW * 0.42, L.corkD * 0.41],
      [3, -L.corkW * 0.42, -L.corkD * 0.41],
      [4, L.corkW * 0.42, -L.corkD * 0.41]
    ]) {
      const brad = makeMesh(`cork_corner_brad_${bi}`, bradGeo, matBrass);
      brad.position.set(bx, L.corkH - 0.004 * S, bz);
      animGroup.add(brad);
    }
    bradGeo.dispose();

    const noteW = L.corkW * 0.72;
    const noteD = L.corkD * 0.68;
    const noteGeo = makeRoundedBox(noteW, L.noteThick, noteD, 0.004 * S, { segments: 1, smoothness: 2.6 });
    const noteMesh = markNamedPart(makeMesh('pinned_memo_card', noteGeo, matNote));
    noteMesh.position.set(0.03 * S, L.corkH + L.noteThick * 0.5, 0.02 * S);
    noteMesh.rotation.y = 0.11;
    animGroup.add(noteMesh);
    noteGeo.dispose();

    const matMemoDecal = makeCanvasDecal('mat_pinned_memo_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#E04F5F';
      ctx2d.fillRect(0, 0, w, h * 0.18);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 40px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.fillText('STAGE PIN #01', 28, h * 0.125, w - 56);
      ctx2d.strokeStyle = '#C6D4E1';
      ctx2d.lineWidth = 4;
      for (let i = 1; i <= 5; i++) {
        const ly = h * (0.26 + i * 0.13);
        ctx2d.beginPath();
        ctx2d.moveTo(28, ly);
        ctx2d.lineTo(w - 28, ly);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#3A414A';
      ctx2d.font = 'bold 30px sans-serif';
      ctx2d.fillText('CHECKPOINT', 34, h * 0.75, w - 68);
      ctx2d.fillText('HOLD STEADY!', 34, h * 0.88, w - 68);
    }, { width: 512, height: 512, roughness: 0.78, metalness: 0.0 });
    mountSurfaceDecal('pinned_memo_decal', noteMesh, matMemoDecal, [noteW * 0.88, noteD * 0.86], {
      face: '+y',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const foldGeo = makeBeveledExtrude(
      [[0, 0], [0.11 * S, 0], [0, 0.11 * S]],
      0.010 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 }
    );
    const foldTab = makeMesh('pinned_memo_fold_tab', foldGeo, matNote);
    foldTab.position.set(noteW * 0.36, L.corkH + L.noteThick + 0.006 * S, noteD * 0.34);
    foldTab.rotation.set(0.18, 0.11 + Math.PI, 0.12);
    animGroup.add(foldTab);
    foldGeo.dispose();

    const clipPts = [
      [-0.08 * S, 0, 0.02 * S],
      [-0.08 * S, 0, -0.09 * S],
      [0.0, 0, -0.12 * S],
      [0.06 * S, 0, -0.08 * S],
      [0.06 * S, 0, 0.08 * S],
      [0.0, 0, 0.11 * S],
      [-0.045 * S, 0, 0.07 * S],
      [-0.045 * S, 0, -0.05 * S],
      [0.015 * S, 0, -0.06 * S],
      [0.015 * S, 0, 0.04 * S]
    ];
    const clipGeo = makeTaperedTube(clipPts, 0.011 * S, lodSeg(26, 16), lodSeg(8, 6));
    const clipMesh = markNamedPart(makeMesh('cork_paperclip_accent', clipGeo, matSteel));
    clipMesh.position.set(-L.corkW * 0.32, L.corkH + 0.010 * S, L.corkD * 0.25);
    clipMesh.rotation.y = -0.38;
    animGroup.add(clipMesh);
    clipGeo.dispose();
  } else {
    const grommetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rWasher * 1.48, 0],
      [L.rWasher * 1.42, 0.022 * S],
      [L.rWasher * 1.15, 0.042 * S],
      [L.rPinTop * 1.05, 0.042 * S],
      [0, 0.030 * S]
    ], lodSeg(24, 14)));
    const grommetMesh = markNamedPart(makeMesh('pushpin_floor_grommet', grommetGeo, matBrass));
    grommetMesh.position.set(0, 0, 0);
    animGroup.add(grommetMesh);
    grommetGeo.dispose();
  }

  // 2. Entry Washer & Tapered Brushed Steel Needle Shaft
  const washerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rWasher, 0],
    [L.rWasher, L.washerH * 0.55],
    [L.rWasher * 0.84, L.washerH],
    [L.rPinTop * 1.02, L.washerH],
    [0, L.washerH * 0.7]
  ], lodSeg(24, 14)));
  const washerMesh = markNamedPart(makeMesh('pushpin_floor_washer', washerGeo, matSteel));
  washerMesh.position.set(0, L.entryY, 0);
  animGroup.add(washerMesh);
  washerGeo.dispose();

  const shaftBotY = L.hasCorkBase ? L.corkH * 0.35 : 0.008 * S;
  const shaftTopY = L.headBaseY + 0.065 * S;
  const shaftLen = shaftTopY - shaftBotY;
  const shaftGeo = makeLatheProfile([
    [0, 0],
    [L.rPinBot, 0.02 * S],
    [L.rPinTop * 0.86, shaftLen * 0.28],
    [L.rPinTop, shaftLen * 0.78],
    [L.rPinTop * 1.08, shaftLen],
    [0, shaftLen]
  ], lodSeg(24, 14));
  const shaftMesh = markNamedPart(makeMesh('pushpin_needle_shaft', shaftGeo, matSteel));
  shaftMesh.position.set(0, shaftBotY, 0);
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  // 3. Machined Brass Mounting Ferrule & Accent Collar Ring
  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPinTop * 1.28, 0],
    [L.rFerrule * 0.82, L.ferruleH * 0.38],
    [L.rFerrule, L.ferruleH * 0.75],
    [L.rFerrule * 1.04, L.ferruleH],
    [0, L.ferruleH]
  ], lodSeg(24, 14)));
  const ferruleMesh = markNamedPart(makeMesh('pushpin_collar_ferrule', ferruleGeo, matBrass));
  ferruleMesh.position.set(0, L.headBaseY - L.ferruleH * 0.82, 0);
  animGroup.add(ferruleMesh);
  ferruleGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.018 * S, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const bolt = makeMesh(`pushpin_neck_flange_bolt_${i + 1}`, boltGeo, matSteel);
    bolt.position.set(
      Math.cos(ang) * (L.rFerrule * 0.94),
      L.headBaseY - L.ferruleH * 0.28,
      Math.sin(ang) * (L.rFerrule * 0.94)
    );
    bolt.rotation.set(Math.sin(ang) * 0.35, 0, -Math.cos(ang) * 0.35);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 4. Primary Hero Hourglass Pushpin Head (Watertight Lathe Profile)
  const evalHeadRadius = (u) => {
    if (u < 0.18) {
      const k = u / 0.18;
      return L.rFerrule * 0.92 + (L.rSkirt - L.rFerrule * 0.92) * Math.sin(k * Math.PI * 0.5);
    }
    if (u < 0.52) {
      const k = (u - 0.18) / 0.34;
      const s = 0.5 - 0.5 * Math.cos(k * Math.PI);
      return L.rSkirt + (L.rWaist - L.rSkirt) * s;
    }
    if (u < 0.86) {
      const k = (u - 0.52) / 0.34;
      const s = 0.5 - 0.5 * Math.cos(k * Math.PI);
      return L.rWaist + (L.rCap - L.rWaist) * s;
    }
    const k = (u - 0.86) / 0.14;
    return L.rCap * (1.0 - 0.06 * k * k);
  };

  const headProfile = [[0, 0]];
  const profileSteps = 18;
  for (let i = 0; i <= profileSteps; i++) {
    const u = i / profileSteps;
    headProfile.push([evalHeadRadius(u), u * L.headH]);
  }
  headProfile.push([L.rCap * 0.82, L.headH + 0.012 * S]);
  headProfile.push([L.rInlay * 1.03, L.headH - 0.008 * S]);
  headProfile.push([0, L.headH - 0.012 * S]);

  const headGeo = makeLatheProfile(headProfile, lodSeg(32, 20));
  const headMesh = markNamedPart(makeMesh('pushpin_head_body', headGeo, matBody));
  headMesh.position.set(0, L.headBaseY, 0);
  animGroup.add(headMesh);
  headGeo.dispose();

  // Skirt accent ring + 6 chunky perimeter lugs
  const skirtRingGeo = new THREE.TorusGeometry(L.rSkirt * 0.98, 0.018 * S, lodSeg(10, 6), lodSeg(28, 16));
  const skirtRing = markNamedPart(makeMesh('pushpin_collar_ring', skirtRingGeo, matBodyTrim));
  skirtRing.rotation.x = Math.PI * 0.5;
  skirtRing.position.set(0, L.headBaseY + L.headH * 0.18, 0);
  animGroup.add(skirtRing);
  skirtRingGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.052 * S, 0.036 * S, 0.010 * S, { segments: 1, smoothness: 2.5 }));
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const lug = makeMesh(`pushpin_skirt_lug_${i + 1}`, lugGeo, matBrass);
    lug.position.set(
      Math.cos(ang) * (L.rSkirt * 0.96),
      L.headBaseY + L.headH * 0.16,
      Math.sin(ang) * (L.rSkirt * 0.96)
    );
    lug.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(lug);
  }
  lugGeo.dispose();

  // 5. Optional Sculpted Ergonomic Waist Grip Ribs (Structure Knob)
  if (L.gripRibCount > 0) {
    for (let i = 0; i < L.gripRibCount; i++) {
      const ang = (i / L.gripRibCount) * Math.PI * 2;
      const ribPts = [];
      const ribRadii = [];
      const segs = 8;
      for (let j = 0; j <= segs; j++) {
        const u = 0.22 + (j / segs) * 0.58;
        const rSurf = evalHeadRadius(u) + 0.006 * S;
        ribPts.push([Math.cos(ang) * rSurf, L.headBaseY + u * L.headH, Math.sin(ang) * rSurf]);
        const swell = Math.sin((j / segs) * Math.PI);
        ribRadii.push((0.014 + 0.014 * swell) * S);
      }
      const ribGeo = makeTaperedTube(ribPts, ribRadii, lodSeg(12, 8), lodSeg(8, 6));
      const ribMesh = makeMesh(`pushpin_grip_rib_${i + 1}`, ribGeo, matBodyTrim);
      animGroup.add(ribMesh);
      ribGeo.dispose();
    }
  }

  // 6. Upper Crown Rim, Localized Glowing Light-Pipe Ring & 4 Indicator Pips
  const crownRimGeo = new THREE.TorusGeometry(L.rCap * 0.94, 0.024 * S, lodSeg(10, 6), lodSeg(30, 18));
  const crownRim = markNamedPart(makeMesh('pushpin_head_rim_lip', crownRimGeo, matBodyTrim));
  crownRim.rotation.x = Math.PI * 0.5;
  crownRim.position.set(0, L.headBaseY + L.headH * 0.95, 0);
  animGroup.add(crownRim);
  crownRimGeo.dispose();

  const glowRingGeo = new THREE.TorusGeometry(evalHeadRadius(0.78) + 0.008 * S, 0.016 * S, lodSeg(10, 6), lodSeg(28, 16));
  const glowRing = markNamedPart(makeMesh('pushpin_glow_ring', glowRingGeo, matGlow, false));
  glowRing.rotation.x = Math.PI * 0.5;
  glowRing.position.set(0, L.headBaseY + L.headH * 0.78, 0);
  animGroup.add(glowRing);
  glowRingGeo.dispose();

  const pipGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2;
    const rPip = evalHeadRadius(0.52) + 0.006 * S;
    const pip = makeMesh(`pushpin_waist_glow_pip_${i + 1}`, pipGeo, matGlow, false);
    pip.position.set(Math.cos(ang) * rPip, L.headBaseY + L.headH * 0.52, Math.sin(ang) * rPip);
    animGroup.add(pip);
  }
  pipGeo.dispose();

  // 7. Recessed Top Thumb Dish Inlay & Circular 512px Emblem Decal (Top-Down Hero Detail)
  const inlayH = 0.024 * S;
  const inlayGeo = makeLatheProfile([
    [0, 0],
    [L.rInlay, 0],
    [L.rInlay, inlayH * 0.72],
    [L.rInlay * 0.94, inlayH],
    [0, inlayH]
  ], lodSeg(28, 16));
  const inlayMesh = markNamedPart(makeMesh('pushpin_top_cap_inlay', inlayGeo, matSteel));
  inlayMesh.position.set(0, L.headBaseY + L.headH - inlayH * 0.85, 0);
  animGroup.add(inlayMesh);
  inlayGeo.dispose();

  const matTopEmblem = makeCanvasDecal('mat_pushpin_top_emblem', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.48;
    ctx2d.fillStyle = '#2B313B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 18;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.84, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.62, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#E04F5F';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.24, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PUSH', cx, cy - rOuter * 0.34, w * 0.52);
    ctx2d.fillText('PIN', cx, cy + rOuter * 0.50, w * 0.52);
  }, { width: 512, height: 512, roughness: 0.30, metalness: 0.22, clipCircle: true });

  const decalDiam = L.rInlay * 2 * 0.88;
  mountSurfaceDecal('pushpin_top_emblem_decal', inlayMesh, matTopEmblem, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 8. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.headBaseY + L.headH + 0.008 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [
    L.hasCorkBase ? L.corkW * 0.28 : L.rWasher * 1.1,
    L.hasCorkBase ? L.corkH + L.noteThick : 0.04 * S,
    L.hasCorkBase ? L.corkD * 0.26 : L.rWasher * 0.6
  ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([headMesh, crownRim, inlayMesh], {
    name: 'col_pushpin_head',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(L.hasCorkBase ? [shaftMesh, washerMesh] : [shaftMesh, washerMesh], {
    name: 'col_pushpin_shaft',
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