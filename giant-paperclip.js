// Asset: giant_paperclip | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Sculptural 3D Gem-style Giant Paperclip on a Studio Plinth with Optional Clipped Memo Card & Orbital Badge
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'giant_paperclip',
  name: 'Giant Paperclip',
  pack: 'ui_3d_icons',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'office_sculpture', 'customizable_colorway'],
  sceneTags: ['paperclip', 'office', 'attachment', 'ui', 'icon', 'showcase', 'stationery', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above the giant paperclip arch for floating UI attachment badges or status signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'chrome_studio',
      options: ['chrome_studio', 'brass_executive', 'vinyl_coral']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wireThickness: {
      type: 'number',
      group: 'proportion',
      default: 0.056,
      min: 0.042,
      max: 0.074,
      step: 0.004
    },
    hasMemoCard: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasOrbitBadge: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Chrome Studio Paperclip',
      values: { colorway: 'chrome_studio', accentColor: '', wireThickness: 0.056, hasMemoCard: true, hasOrbitBadge: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Slim Coral Clip',
      values: { colorway: 'vinyl_coral', accentColor: '', wireThickness: 0.044, hasMemoCard: false, hasOrbitBadge: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Executive Brass Clip',
      values: { colorway: 'brass_executive', accentColor: '', wireThickness: 0.072, hasMemoCard: true, hasOrbitBadge: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Telemetry Attachment',
      values: { colorway: 'chrome_studio', accentColor: '#00E5FF', wireThickness: 0.060, hasMemoCard: true, hasOrbitBadge: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Chunky Coral Orbit Sculpture',
      values: { colorway: 'vinyl_coral', accentColor: '#FF9E2C', wireThickness: 0.064, hasMemoCard: false, hasOrbitBadge: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'giant_push_pin',
    'stylized_sticky_note_cube',
    'ui_folder_archive_icon',
    'desk_stapler_sculpture'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['chrome_studio', 'brass_executive', 'vinyl_coral'], 'chrome_studio');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wireThickness = clamp(options.wireThickness, 0.042, 0.074, 0.056);
  const hasMemoCard = options.hasMemoCard !== undefined ? Boolean(options.hasMemoCard) : true;
  const hasOrbitBadge = options.hasOrbitBadge !== undefined ? Boolean(options.hasOrbitBadge) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, wireThickness, hasMemoCard, hasOrbitBadge, nightMode, scale: S
  });

  const PALETTES = {
    chrome_studio:   { wire: '#CBD6E2', clamp: '#3A424E', plinth: '#242933', step: '#E6ECF2', memo: '#FFF6D6', fold: '#F2D680', glow: '#00E5FF' },
    brass_executive: { wire: '#DFB154', clamp: '#42362E', plinth: '#29221E', step: '#EFE6DA', memo: '#F7F1E3', fold: '#DFC798', glow: '#FF9E2C' },
    vinyl_coral:     { wire: '#F0635A', clamp: '#343D4B', plinth: '#232B36', step: '#F2EFE9', memo: '#E6F5EE', fold: '#A8DEC6', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.chrome_studio;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const rWire = wireThickness * 0.5 * S;
  const plinthW = 0.78 * S;
  const plinthH = 0.14 * S;
  const plinthD = 0.56 * S;
  const footH = 0.024 * S;
  const stepH = 0.036 * S;
  const plinthTopY = footH + plinthH + stepH;
  const outerX = 0.25 * S;
  const innerX = 0.115 * S;
  const zHalfGap = rWire + 0.018 * S;
  const yOuterBot = plinthTopY + 0.050 * S + outerX;
  const yInnerBot = yOuterBot + 0.025 * S;
  const yTopArch = yOuterBot + 0.54 * S;
  const yStartTip = yTopArch - 0.14 * S;
  const yEndTip = yTopArch - 0.06 * S;
  const rTopArch = (outerX + innerX) * 0.5;
  const xTopArchCenter = (innerX - outerX) * 0.5;
  const clipTopY = yTopArch + rTopArch + rWire;
  const clipCenterY = (plinthTopY + clipTopY) * 0.5;
  const cardW = 0.42 * S;
  const cardH = 0.50 * S;
  const cardThick = 0.022 * S;
  const cardCenterX = 0.02 * S;
  const cardCenterY = yOuterBot + 0.16 * S;

  const L = strictLayout({
    S, rWire, plinthW, plinthH, plinthD, footH, stepH, plinthTopY,
    outerX, innerX, zHalfGap, yOuterBot, yInnerBot, yTopArch, yStartTip, yEndTip,
    rTopArch, xTopArchCenter, clipTopY, clipCenterY,
    cardW, cardH, cardThick, cardCenterX, cardCenterY
  });

  const matWire = makeMat('mat_clip_wire', 'metal_hardware', {
    color: pal.wire, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.94, hdrClearcoat: 0.55
  });
  const matClamp = makeMat('mat_clip_clamp', 'metal_hardware', {
    color: pal.clamp, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86
  });
  const matPlinth = makeMat('mat_clip_plinth', 'secondary_trim', {
    color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
  });
  const matStep = makeMat('mat_clip_step', 'primary_surface', {
    color: pal.step, roughness: 0.44, metalness: 0.08, hdrClearcoat: 0.50
  });
  const matMemo = makeMat('mat_clip_memo', 'primary_surface', {
    color: pal.memo, roughness: 0.74, metalness: 0.02, microKind: 'cloth'
  });
  const matFold = makeMat('mat_clip_fold', 'cloth_accent', {
    color: pal.fold, roughness: 0.68, metalness: 0.02
  });
  const matGlow = makeMat('mat_clip_glow', 'emissive_core', {
    color: glowHex, roughness: 0.10, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.chrome_studio;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_clip_wire) matByName.mat_clip_wire.color.set(p.wire);
    if (matByName.mat_clip_clamp) matByName.mat_clip_clamp.color.set(p.clamp);
    if (matByName.mat_clip_plinth) matByName.mat_clip_plinth.color.set(p.plinth);
    if (matByName.mat_clip_step) matByName.mat_clip_step.color.set(p.step);
    if (matByName.mat_clip_memo) matByName.mat_clip_memo.color.set(p.memo);
    if (matByName.mat_clip_fold) matByName.mat_clip_fold.color.set(p.fold);
    if (matByName.mat_clip_glow) {
      matByName.mat_clip_glow.color.set(gHex);
      setDayEmissive(matByName.mat_clip_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_clip_glow, gHex, 1.45);
    }
    if (matByName.mat_clip_plaque_decal) {
      setDayEmissive(matByName.mat_clip_plaque_decal, gHex, 0.25);
      setNightEmissive(matByName.mat_clip_plaque_decal, gHex, 1.25);
    }
  });

  // 1. Studio Plinth, Feet, Upper Tier & Rear Hardware
  const plinth = markNamedPart(makeMesh(
    'showcase_plinth',
    makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
    matPlinth
  ));
  plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinth);

  const plinthStep = markNamedPart(makeMesh(
    'showcase_plinth_step',
    makeRoundedBox(L.plinthW - 0.08 * S, L.stepH, L.plinthD - 0.08 * S, 0.016 * S, 2, roleProfile.smoothness),
    matStep
  ));
  plinthStep.position.set(0, L.footH + L.plinthH + L.stepH * 0.5 - 0.004 * S, 0);
  animGroup.add(plinthStep);

  const trimRing = makeMesh(
    'showcase_plinth_trim_ring',
    bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.04 * S, 0.014 * S, L.plinthD - 0.04 * S, 0.010 * S, 2, 2.5)),
    matClamp
  );
  trimRing.position.set(0, L.footH + L.plinthH - 0.004 * S, 0);
  animGroup.add(trimRing);

  const glowStrip = makeMesh(
    'plinth_glow_strip',
    makeRoundedBox(0.38 * S, 0.010 * S, 0.014 * S, 0.004 * S, 1, 2.4),
    matGlow,
    false
  );
  glowStrip.position.set(0, L.footH + L.plinthH + L.stepH * 0.5, (L.plinthD - 0.08 * S) * 0.5 + 0.004 * S);
  animGroup.add(glowStrip);

  const footGeo = makeRoundedBox(0.11 * S, L.footH + 0.008 * S, 0.11 * S, 0.010 * S, 2, 2.5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`showcase_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matClamp);
      foot.position.set(sx * (L.plinthW * 0.40), L.footH * 0.5 + 0.002 * S, sz * (L.plinthD * 0.37));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plaqueHousing = markNamedPart(makeMesh(
    'showcase_plaque_bezel',
    bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.088 * S, 0.038 * S, 0.010 * S, 2, 2.6)),
    matClamp
  ));
  mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

  const matPlaque = makeCanvasDecal('mat_clip_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#121822';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(28, 34, 14, h - 68);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText('CLIP // 01', 62, 74, w - 92);
    ctx2d.fillStyle = '#9AA8B8';
    ctx2d.font = '600 24px monospace';
    ctx2d.fillText('ATTACH.OBJ · STUDIO', 62, 118, w - 92);
  }, {
    width: 512, height: 160, roughness: 0.28, metalness: 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
  });
  mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.275 * S, 0.064 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const rearBay = makeMesh(
    'showcase_rear_bay',
    makeRecessedPanel(0.34 * S, 0.076 * S, 0.026 * S, 0.018 * S, 0.014 * S, 0.005 * S),
    matClamp
  );
  rearBay.rotation.y = Math.PI;
  rearBay.position.set(0, L.footH + L.plinthH * 0.5, -L.plinthD * 0.5 - 0.003 * S);
  animGroup.add(rearBay);

  const boltGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.014 * S, 6);
  for (const sx of [-1, 1]) {
    const rBolt = makeMesh(`showcase_rear_bolt_${sx > 0 ? 'l' : 'r'}`, boltGeo, matWire);
    rBolt.rotation.x = Math.PI * 0.5;
    rBolt.position.set(sx * 0.22 * S, L.footH + L.plinthH * 0.5, -L.plinthD * 0.5 - 0.004 * S);
    animGroup.add(rBolt);
  }

  // 2. Twin Sculpted Cradle Clamps Securing the Bottom U-Arch
  const cradleBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.105 * S, 0.14 * S, 0.014 * S, 2, 2.5));
  const cradleCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.032 * S, 0.16 * S, 0.009 * S, 2, 2.5));
  const cradleSpanX = L.outerX * 0.52;
  const cradleArcY = L.yOuterBot - Math.sqrt(Math.max(0.001, L.outerX * L.outerX - cradleSpanX * cradleSpanX));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cradle = markNamedPart(makeMesh(`clip_cradle_${tag}`, cradleBaseGeo, matClamp));
    cradle.position.set(sx * cradleSpanX, L.plinthTopY + 0.040 * S, -L.zHalfGap);
    animGroup.add(cradle);

    const cap = makeMesh(`clip_cradle_cap_${tag}`, cradleCapGeo, matStep);
    cap.position.set(sx * cradleSpanX, cradleArcY + L.rWire + 0.004 * S, -L.zHalfGap);
    animGroup.add(cap);

    for (const sz of [-1, 1]) {
      const cBolt = makeMesh(`clip_cradle_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matWire);
      cBolt.position.set(sx * cradleSpanX, cradleArcY + L.rWire + 0.020 * S, -L.zHalfGap + sz * 0.052 * S);
      animGroup.add(cBolt);
    }
  }
  cradleBaseGeo.dispose();
  cradleCapGeo.dispose();
  boltGeo.dispose();

  // 3. Continuous 3D Gem Paperclip Wire Geometry
  const clipPts = [];
  const pushPt = (x, y, z) => clipPts.push([x, y, z]);

  // Leg 1: Inner-Left descending on Front (+zHalfGap)
  for (let i = 0; i <= 4; i++) {
    const t = i / 4;
    pushPt(-L.innerX, L.yStartTip + (L.yInnerBot - L.yStartTip) * t, L.zHalfGap);
  }
  // Turn 1: Small Bottom U-turn on Front (+zHalfGap)
  for (let i = 1; i <= 10; i++) {
    const ang = Math.PI + (Math.PI * i) / 10;
    pushPt(Math.cos(ang) * L.innerX, L.yInnerBot + Math.sin(ang) * L.innerX, L.zHalfGap);
  }
  // Leg 2: Inner-Right ascending on Front (+zHalfGap)
  for (let i = 1; i <= 5; i++) {
    const t = i / 5;
    pushPt(L.innerX, L.yInnerBot + (L.yTopArch - L.yInnerBot) * t, L.zHalfGap);
  }
  // Turn 2: Grand Top Arch transitioning smoothly from Front (+zHalfGap) to Back (-zHalfGap)
  for (let i = 1; i <= 14; i++) {
    const frac = i / 14;
    const ang = Math.PI * frac;
    const zBlend = L.zHalfGap * Math.cos(Math.PI * frac);
    pushPt(
      L.xTopArchCenter + Math.cos(ang) * L.rTopArch,
      L.yTopArch + Math.sin(ang) * L.rTopArch,
      zBlend
    );
  }
  // Leg 3: Outer-Left descending on Back (-zHalfGap)
  for (let i = 1; i <= 6; i++) {
    const t = i / 6;
    pushPt(-L.outerX, L.yTopArch + (L.yOuterBot - L.yTopArch) * t, -L.zHalfGap);
  }
  // Turn 3: Large Bottom U-turn seated in Cradle Clamps on Back (-zHalfGap)
  for (let i = 1; i <= 14; i++) {
    const ang = Math.PI + (Math.PI * i) / 14;
    pushPt(Math.cos(ang) * L.outerX, L.yOuterBot + Math.sin(ang) * L.outerX, -L.zHalfGap);
  }
  // Leg 4: Outer-Right ascending on Back (-zHalfGap)
  for (let i = 1; i <= 5; i++) {
    const t = i / 5;
    pushPt(L.outerX, L.yOuterBot + (L.yEndTip - L.yOuterBot) * t, -L.zHalfGap);
  }

  const wireGeo = makeTaperedTube(clipPts, L.rWire, 72, 14, { capEnds: true });
  const wireMesh = markNamedPart(makeMesh('giant_paperclip_wire', wireGeo, matWire));
  animGroup.add(wireMesh);
  wireGeo.dispose();

  // Machined Tip Ferrules & Decorative Leg Sleeve Collars
  const capGeo = new THREE.SphereGeometry(L.rWire * 1.04, 12, 10);
  const innerCap = makeMesh('clip_tip_cap_inner', capGeo, matClamp);
  innerCap.position.set(-L.innerX, L.yStartTip, L.zHalfGap);
  const outerCap = makeMesh('clip_tip_cap_outer', capGeo, matClamp);
  outerCap.position.set(L.outerX, L.yEndTip, -L.zHalfGap);
  animGroup.add(innerCap, outerCap);
  capGeo.dispose();

  const sleeveGeo = new THREE.CylinderGeometry(L.rWire * 1.18, L.rWire * 1.18, 0.055 * S, 14);
  const sleeveL = makeMesh('clip_collar_band_l', sleeveGeo, matClamp);
  sleeveL.position.set(-L.outerX, L.yOuterBot + 0.24 * S, -L.zHalfGap);
  const sleeveR = makeMesh('clip_collar_band_r', sleeveGeo, matClamp);
  sleeveR.position.set(L.outerX, L.yOuterBot + 0.24 * S, -L.zHalfGap);
  animGroup.add(sleeveL, sleeveR);
  sleeveGeo.dispose();

  // 4. Optional Clipped Memo Card (Structure Knob)
  if (hasMemoCard) {
    const memoGeo = makeRoundedBox(L.cardW, L.cardH, L.cardThick, 0.012 * S, 2, 2.5);
    const memoMesh = markNamedPart(makeMesh('memo_card_body', memoGeo, matMemo));
    memoMesh.position.set(L.cardCenterX, L.cardCenterY, 0);
    animGroup.add(memoMesh);
    memoGeo.dispose();

    const foldPts = [
      [0, 0],
      [0.095 * S, 0],
      [0, -0.095 * S]
    ];
    const foldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(foldPts, 0.012 * S, 0.003 * S, {
      axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
    }));
    const foldMesh = makeMesh('memo_card_corner_fold', foldGeo, matFold);
    foldMesh.position.set(L.cardCenterX + L.cardW * 0.5 - 0.095 * S, L.cardCenterY + L.cardH * 0.5, L.cardThick * 0.5 + 0.002 * S);
    animGroup.add(foldMesh);
    foldGeo.dispose();

    const matMemoFront = makeCanvasDecal('mat_memo_front_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.memo;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = pal.clamp;
      ctx2d.fillRect(36, 44, w * 0.56, 26);
      ctx2d.fillStyle = glowHex;
      ctx2d.fillRect(36, 92, w * 0.34, 14);
      ctx2d.fillStyle = '#B8B2A4';
      for (let r = 0; r < 5; r++) {
        const yRow = 154 + r * 58;
        ctx2d.fillRect(36, yRow, w - 72, 12);
        ctx2d.fillRect(36, yRow + 22, (w - 72) * (r % 2 === 0 ? 0.78 : 0.62), 8);
      }
      ctx2d.fillStyle = '#3B8C5A';
      ctx2d.beginPath();
      ctx2d.arc(w - 76, h - 76, 32, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#FFFFFF';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.moveTo(w - 92, h - 76);
      ctx2d.lineTo(w - 80, h - 62);
      ctx2d.lineTo(w - 58, h - 90);
      ctx2d.stroke();
    }, { width: 512, height: 512, roughness: 0.72, metalness: 0.02, transparent: false });
    mountSurfaceDecal('memo_card_front_decal', memoMesh, matMemoFront, [L.cardW * 0.86, L.cardH * 0.86], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const matMemoBack = makeCanvasDecal('mat_memo_back_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.memo;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D5CEBE';
      ctx2d.lineWidth = 4;
      for (let g = 32; g < w; g += 32) {
        ctx2d.beginPath();
        ctx2d.moveTo(g, 20);
        ctx2d.lineTo(g, h - 20);
        ctx2d.stroke();
      }
      for (let g = 32; g < h; g += 32) {
        ctx2d.beginPath();
        ctx2d.moveTo(20, g);
        ctx2d.lineTo(w - 20, g);
        ctx2d.stroke();
      }
    }, { width: 256, height: 256, roughness: 0.76, metalness: 0.02, transparent: false });
    mountSurfaceDecal('memo_card_back_decal', memoMesh, matMemoBack, [L.cardW * 0.86, L.cardH * 0.86], {
      face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Tactile pinch pads physically bridging the memo card to front & back wire loops
    const padGeo = makeRoundedBox(0.036 * S, 0.075 * S, L.zHalfGap + 0.012 * S, 0.008 * S, 1, 2.4);
    const padF = makeMesh('memo_pinch_pad_f', padGeo, matClamp);
    padF.position.set(L.innerX, L.cardCenterY + 0.04 * S, L.zHalfGap * 0.5);
    const padB = makeMesh('memo_pinch_pad_b', padGeo, matClamp);
    padB.position.set(-L.outerX + 0.06 * S, L.cardCenterY - 0.04 * S, -L.zHalfGap * 0.5);
    animGroup.add(padF, padB);
    padGeo.dispose();
  }

  // 5. Optional Orbiting Attachment Ring & Glowing Core Emblem (Structure Knob)
  if (hasOrbitBadge) {
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.clipCenterY, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rOrbit = 0.46 * S;
    const ringGeo = new THREE.TorusGeometry(rOrbit, 0.014 * S, 8, 28);
    const ringMesh = makeMesh('showcase_orbit_ring', ringGeo, matClamp);
    ringMesh.rotation.set(0.52, 0, -0.28);
    ringMesh.userData.allowFloat = true;
    ringPivot.add(ringMesh);
    ringGeo.dispose();

    const beadGeo = new THREE.SphereGeometry(0.026 * S, 10, 8);
    for (const [bIdx, bSign] of [[1, 1], [2, -1]]) {
      const bead = makeMesh(`orbit_bead_${bIdx}`, beadGeo, matGlow, false);
      bead.position.set(bSign * rOrbit * 0.96, bSign * 0.12 * S, 0);
      bead.userData.allowFloat = true;
      ringPivot.add(bead);
    }
    beadGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.outerX + 0.04 * S, L.yEndTip + 0.13 * S, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.016 * S, bobHz: 0.85 }
    }));
    const coreGem = makeMesh('showcase_core_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0))), matGlow, false);
    coreGem.userData.allowFloat = true;
    const coreCollar = makeMesh('showcase_core_collar', new THREE.TorusGeometry(0.088 * S, 0.010 * S, 8, 18), matWire);
    coreCollar.rotation.x = Math.PI * 0.5;
    coreCollar.userData.allowFloat = true;
    corePivot.add(coreGem, coreCollar);
  }

  addSocket('label_anchor', animGroup, [0, L.clipTopY + 0.12 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_giant_paperclip',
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