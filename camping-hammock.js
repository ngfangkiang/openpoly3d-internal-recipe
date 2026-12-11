// Asset: camping_hammock | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Cozy timber A-frame camping hammock with swaying catenary sling, optional sun canopy, and brass camp lantern.

export const meta = {
  id: 'camping_hammock',
  name: 'Camping Hammock',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'seating_rest', 'swaying_sling', 'customizable_colorway'],
  sceneTags: ['camping', 'hammock', 'outdoor', 'wood', 'canvas', 'cozy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Center of the swaying hammock sling for resting characters or plush props',
    slot_1: 'Wooden side tray surface on the right post for mugs, lanterns, or trail snacks',
    top_stack: 'Top crest of the hammock stand or sun canopy for hanging charms or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pine_canvas',
      options: ['pine_canvas', 'sunset_stripe', 'nordic_ash']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spanLength: {
      type: 'number',
      group: 'proportion',
      default: 2.50,
      min: 2.10,
      max: 2.90,
      step: 0.10
    },
    hasSunCanopy: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCampLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    swayAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
      max: 1.0,
      step: 0.2
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Pine Ridge Canopy Hammock',
      values: { colorway: 'pine_canvas', accentColor: '', spanLength: 2.50, hasSunCanopy: true, hasCampLantern: true, swayAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Trail Hammock',
      values: { colorway: 'sunset_stripe', accentColor: '', spanLength: 2.10, hasSunCanopy: false, hasCampLantern: false, swayAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Glamping Lounger',
      values: { colorway: 'pine_canvas', accentColor: '', spanLength: 2.90, hasSunCanopy: true, hasCampLantern: true, swayAmount: 0.4, nightMode: false }
    },
    night_or_state: {
      label: 'Starlight Camp Hammock',
      values: { colorway: 'sunset_stripe', accentColor: '#FF9E2C', spanLength: 2.50, hasSunCanopy: false, hasCampLantern: true, swayAmount: -0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Nordic Sun-Shade Lounger',
      values: { colorway: 'nordic_ash', accentColor: '#00E5FF', spanLength: 2.70, hasSunCanopy: true, hasCampLantern: false, swayAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'camp_tripod_kettle',
    'canvas_dome_tent',
    'folding_camp_chair',
    'wooden_picnic_cooler'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeCurvedPatch, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pine_canvas', 'sunset_stripe', 'nordic_ash'], 'pine_canvas');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spanLength = clamp(options.spanLength, 2.10, 2.90, 2.50);
  const hasSunCanopy = options.hasSunCanopy !== undefined ? Boolean(options.hasSunCanopy) : true;
  const hasCampLantern = options.hasCampLantern !== undefined ? Boolean(options.hasCampLantern) : true;
  const swayAmount = clamp(options.swayAmount, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({ colorway, accentColor, spanLength, hasSunCanopy, hasCampLantern, swayAmount, nightMode });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    pine_canvas:   { wood: '#8E5E36', canvas: '#3B7A57', blanket: '#C94A38', rope: '#E6D5B8', leather: '#5A3A22', iron: '#38404A', brass: '#D4A24C', glow: '#FF9E2C' },
    sunset_stripe: { wood: '#7A4B2A', canvas: '#D97B38', blanket: '#2F6F7E', rope: '#F2E5C6', leather: '#4C301E', iron: '#323842', brass: '#E2B454', glow: '#FFB347' },
    nordic_ash:    { wood: '#C8A982', canvas: '#4A6D8C', blanket: '#D9A74A', rope: '#EFE9DD', leather: '#6B4E37', iron: '#434C58', brass: '#B8C4D0', glow: '#FFF0A8' }
  };
  const pal = PALETTES[colorway] || PALETTES.pine_canvas;
  const glowHex = resolveHex(accentColor, pal.glow);

  const halfSpan = spanLength * 0.5;
  const footX = halfSpan * 0.66;
  const hookX = halfSpan - 0.08;
  const spreaderX = hookX - 0.30;
  const hookY = 1.14;
  const slingBottomY = 0.48;
  const L = strictLayout({
    spanLength,
    halfSpan,
    footX,
    standDepth: 0.96,
    footH: 0.068,
    beamY: 0.105,
    yokeX: footX + 0.06,
    yokeY: 0.56,
    hookX,
    hookY,
    postTopY: 1.24,
    spreaderX,
    spreaderHalfZ: 0.40,
    spreaderLocalY: -0.18,
    slingLocalBotY: slingBottomY - hookY,
    bedHalfW: 0.41,
    canopyHalfX: hookX + 0.04,
    canopyPeakY: 1.88,
    canopyDropY: 0.36,
    trayX: footX + 0.14,
    trayTopY: 0.58,
    trayZ: 0.18,
    rPost: 0.036,
    rStrut: 0.028,
    rRope: 0.0085,
    rBar: 0.021,
    rLantern: 0.068
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_hammock_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
  const matCanvas = makeMat('mat_hammock_canvas', 'cloth_accent', { color: pal.canvas, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
  const matBlanket = makeMat('mat_hammock_blanket', 'primary_surface', { color: pal.blanket, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
  const matRope = makeMat('mat_hammock_rope', 'secondary_trim', { color: pal.rope, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket' });
  const matLeather = makeMat('mat_hammock_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
  const matIron = makeMat('mat_hammock_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84 });
  const matBrass = makeMat('mat_hammock_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
  const matGlass = makeMat('mat_hammock_glass', 'glass_clear', {
    color: '#DDF4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_hammock_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pine_canvas;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_hammock_wood) matByName.mat_hammock_wood.color.set(p.wood);
    if (matByName.mat_hammock_canvas) matByName.mat_hammock_canvas.color.set(p.canvas);
    if (matByName.mat_hammock_blanket) matByName.mat_hammock_blanket.color.set(p.blanket);
    if (matByName.mat_hammock_rope) matByName.mat_hammock_rope.color.set(p.rope);
    if (matByName.mat_hammock_leather) matByName.mat_hammock_leather.color.set(p.leather);
    if (matByName.mat_hammock_iron) matByName.mat_hammock_iron.color.set(p.iron);
    if (matByName.mat_hammock_brass) matByName.mat_hammock_brass.color.set(p.brass);
    if (matByName.mat_hammock_glow) {
      matByName.mat_hammock_glow.color.set(gHex);
      setDayEmissive(matByName.mat_hammock_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_hammock_glow, gHex, 1.55);
    }
  });

  // --- Primary Stand: Spine Beam, Splayed Foot Skids, A-Frame Legs & Outrigger Posts ---
  const spineGeo = makeRoundedBox(L.footX * 2.04, 0.076, 0.088, 0.016, 2, smoothVal);
  const spineMesh = markNamedPart(makeMesh('hammock_base_beam', spineGeo, matWood));
  spineMesh.position.set(0, L.beamY, 0);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const badgeDecal = makeCanvasDecal('mat_camp_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3E2A1A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2E5C6';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PINE RIDGE', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.45, metalness: 0.15 });
  mountSurfaceDecal('hammock_beam_badge', spineMesh, badgeDecal, [0.22, 0.056], {
    face: '+z', surfaceOffset: 0.0045, parent: animGroup
  });

  const skidGeo = makeRoundedBox(0.112, L.footH, L.standDepth, 0.016, 2, smoothVal);
  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.124, 0.032, 0.12, 0.010, 1, 2.6));
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13, 0.11, 0.13, 0.018, 2, 2.4));
  const capGeo = makeLatheProfile([[0, 0], [L.rPost * 1.18, 0], [L.rPost * 1.18, 0.045], [L.rPost * 0.85, 0.068], [0, 0.072]], 10);
  const rivetGeo = new THREE.SphereGeometry(0.010, 8, 6);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const fx = sgn * L.footX;

    const skid = markNamedPart(makeMesh(`hammock_foot_skid_${tag}`, skidGeo, matWood));
    skid.position.set(fx, L.footH * 0.5, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const fTag = sz > 0 ? 'f' : 'b';
      const pad = makeMesh(`hammock_foot_pad_${tag}_${fTag}`, footPadGeo, matLeather);
      pad.position.set(fx, 0.016, sz * (L.standDepth * 0.5 - 0.055));
      animGroup.add(pad);

      makeStrutBetween(
        `hammock_aframe_leg_${tag}_${fTag}`,
        [fx, L.footH * 0.65, sz * (L.standDepth * 0.5 - 0.08)],
        [sgn * L.yokeX, L.yokeY, sz * 0.02],
        [L.rStrut * 1.05, L.rStrut * 0.92],
        matWood,
        { parent: animGroup, embed: 0.022 }
      );
    }

    const yoke = markNamedPart(makeMesh(`hammock_post_yoke_${tag}`, yokeGeo, matIron));
    yoke.position.set(sgn * L.yokeX, L.yokeY, 0);
    animGroup.add(yoke);

    for (const sz of [-1, 1]) {
      const riv = makeMesh(`hammock_yoke_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      riv.position.set(sgn * L.yokeX, L.yokeY, sz * 0.068);
      animGroup.add(riv);
    }

    makeStrutBetween(
      `hammock_post_${tag}`,
      [fx - sgn * 0.08, L.beamY, 0],
      [sgn * (L.hookX + 0.06), L.postTopY, 0],
      [L.rPost * 1.06, L.rPost * 0.92],
      matWood,
      { parent: animGroup, embed: 0.025 }
    );

    const postCap = makeMesh(`hammock_post_cap_${tag}`, capGeo, matBrass);
    postCap.position.set(sgn * (L.hookX + 0.06), L.postTopY - 0.015, 0);
    postCap.rotation.z = -sgn * 0.34;
    animGroup.add(postCap);

    const hookRing = makeMesh(`hammock_hook_ring_${tag}`, new THREE.TorusGeometry(0.036, 0.008, 8, 14), matIron);
    hookRing.position.set(sgn * L.hookX, L.hookY, 0);
    animGroup.add(hookRing);

    makeStrutBetween(
      `hammock_brace_${tag}`,
      [sgn * (L.footX - 0.24), L.beamY, 0],
      [sgn * L.yokeX, L.yokeY - 0.02, 0],
      0.018,
      matIron,
      { parent: animGroup, embed: 0.02 }
    );
  }
  skidGeo.dispose(); footPadGeo.dispose(); yokeGeo.dispose(); capGeo.dispose(); rivetGeo.dispose();

  // --- Side Utility Tray & Camp Mug on Right (-X) Stand Post ---
  const trayMesh = markNamedPart(makeMesh('hammock_side_tray', makeRoundedBox(0.24, 0.028, 0.20, 0.009, 2, 2.5), matWood));
  trayMesh.position.set(-L.trayX, L.trayTopY - 0.014, L.trayZ);
  animGroup.add(trayMesh);
  makeStrutBetween('hammock_tray_bracket', [-L.yokeX, L.yokeY - 0.04, 0.04], [-L.trayX, L.trayTopY - 0.02, L.trayZ], 0.012, matIron, { parent: animGroup, embed: 0.018 });

  const mugGeo = makeLatheProfile([[0, 0], [0.038, 0], [0.040, 0.088], [0.034, 0.088], [0.032, 0.012], [0, 0.012]], 12);
  const mugMesh = makeMesh('hammock_camp_mug', mugGeo, matBlanket);
  mugMesh.position.set(-L.trayX - 0.04, L.trayTopY, L.trayZ - 0.02);
  mugMesh.rotation.y = 0.55;
  animGroup.add(mugMesh);
  mugGeo.dispose();
  const mugHandle = makeMesh('hammock_mug_handle', new THREE.TorusGeometry(0.024, 0.006, 6, 10, Math.PI), matBrass);
  mugHandle.position.set(-L.trayX - 0.004, L.trayTopY + 0.045, L.trayZ - 0.02);
  mugHandle.rotation.z = -Math.PI * 0.5;
  animGroup.add(mugHandle);

  // --- Swaying Hammock Sling Assembly (Zeroed Rest Pose + Offset Sink) ---
  const slingPivot = markNamedPart(mountPivotAtLocal('hammock_sling_pivot', animGroup, [0, L.hookY, 0], {
    role: 'hammock_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-24, 24] },
    idleMotion: { swayAmpDeg: 5, swayHz: 0.42 }
  }));
  const slingOffset = makeOffsetGroup(slingPivot, 'hammock_sling_offset', { rot: [swayAmount * 0.28, 0, 0] });

  const evalSlingY = (u) => L.slingLocalBotY + (L.spreaderLocalY - L.slingLocalBotY) * u * u;
  const makeCradleProfile = (halfW, depth, thick) => {
    const pts = [];
    const segs = 6;
    for (let k = 0; k <= segs; k++) {
      const v = -1 + (k / segs) * 2;
      pts.push([depth * v * v + thick * 0.5, v * halfW]);
    }
    for (let k = segs; k >= 0; k--) {
      const v = -1 + (k / segs) * 2;
      pts.push([depth * v * v - thick * 0.5, v * halfW]);
    }
    return pts;
  };

  const bedPath = [];
  const bedStations = [];
  const bedSteps = 8;
  for (let i = 0; i <= bedSteps; i++) {
    const t = i / bedSteps;
    const u = -1 + t * 2;
    const x = u * L.spreaderX;
    const y = evalSlingY(u);
    const centerFactor = 1 - u * u;
    bedPath.push([x, y, 0]);
    bedStations.push({
      t,
      profile: makeCradleProfile(L.bedHalfW * (0.94 + 0.10 * centerFactor), 0.018 + 0.135 * centerFactor, 0.024)
    });
  }
  const slingGeo = makeLoftSurface(bedPath, bedStations, {
    tubularSeg: 16, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [0, 0, 1]
  });
  const slingMesh = markNamedPart(makeMesh('hammock_sling_bed', slingGeo, matCanvas));
  slingOffset.add(slingMesh);
  slingGeo.dispose();

  for (const sz of [-1, 1]) {
    const edgePts = [];
    for (let i = 0; i <= 8; i++) {
      const u = -1 + (i / 8) * 2;
      const cf = 1 - u * u;
      edgePts.push([u * L.spreaderX, evalSlingY(u) + (0.018 + 0.135 * cf), sz * L.bedHalfW * (0.94 + 0.10 * cf)]);
    }
    const trimGeo = makeTaperedTube(edgePts, 0.014, 14, 6, { capEnds: true });
    const trimMesh = makeMesh(`hammock_edge_piping_${sz > 0 ? 'f' : 'b'}`, trimGeo, matRope);
    slingOffset.add(trimMesh);
    trimGeo.dispose();

    for (let ti = -2; ti <= 2; ti++) {
      const u = ti * 0.32;
      const cf = 1 - u * u;
      const tx = u * L.spreaderX;
      const ty = evalSlingY(u) + (0.018 + 0.135 * cf);
      const tz = sz * L.bedHalfW * (0.94 + 0.10 * cf);
      const tasselGeo = makeLatheProfile([[0, -0.085], [0.014, -0.070], [0.008, -0.012], [0.011, 0], [0, 0]], 6);
      const tassel = makeMesh(`hammock_tassel_${sz > 0 ? 'f' : 'b'}_${ti + 3}`, tasselGeo, matRope);
      tassel.position.set(tx, ty, tz);
      tassel.rotation.z = (rand() - 0.5) * 0.12;
      slingOffset.add(tassel);
      tasselGeo.dispose();
    }
  }

  // Spreader Bars & Suspension Cords
  const spreaderGeo = makeLatheProfile([
    [0, -L.spreaderHalfZ], [L.rBar * 0.85, -L.spreaderHalfZ], [L.rBar, -L.spreaderHalfZ + 0.025],
    [L.rBar, L.spreaderHalfZ - 0.025], [L.rBar * 0.85, L.spreaderHalfZ], [0, L.spreaderHalfZ]
  ], 10);
  const grommetGeo = new THREE.TorusGeometry(L.rBar * 1.05, 0.0055, 6, 10);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const bar = markNamedPart(makeMesh(`hammock_spreader_${tag}`, spreaderGeo, matWood));
    bar.rotation.x = Math.PI * 0.5;
    bar.position.set(sgn * L.spreaderX, L.spreaderLocalY, 0);
    slingOffset.add(bar);

    const cordZs = [-0.34, -0.11, 0.11, 0.34];
    for (const [ci, cz] of cordZs.entries()) {
      const cordGeo = makeTaperedTube([
        [sgn * L.hookX, -0.015, cz * 0.08],
        [sgn * (L.hookX * 0.5 + L.spreaderX * 0.5), L.spreaderLocalY * 0.45, cz * 0.58],
        [sgn * L.spreaderX, L.spreaderLocalY, cz]
      ], L.rRope, 8, 6, { capEnds: true });
      const cordMesh = makeMesh(`hammock_cord_${tag}_${ci + 1}`, cordGeo, matRope);
      slingOffset.add(cordMesh);
      cordGeo.dispose();
    }

    for (const sz of [-1, 1]) {
      const grom = makeMesh(`hammock_grommet_${tag}_${sz > 0 ? 'f' : 'b'}`, grommetGeo, matBrass);
      grom.position.set(sgn * L.spreaderX, L.spreaderLocalY, sz * (L.spreaderHalfZ - 0.04));
      slingOffset.add(grom);
    }
  }
  spreaderGeo.dispose(); grommetGeo.dispose();

  // Quilted Camp Pillow (+X Head Side) & Draped Asymmetric Blanket (-X Foot Side)
  const pillowU = 0.56;
  const pillowMesh = markNamedPart(makeMesh('hammock_pillow', makeRoundedBox(0.28, 0.105, 0.44, 0.042, 3, 2.15), matBlanket));
  pillowMesh.position.set(pillowU * L.spreaderX, evalSlingY(pillowU) + 0.068, 0);
  pillowMesh.rotation.z = 0.42;
  slingOffset.add(pillowMesh);

  const pillowButton = makeMesh('hammock_pillow_button', new THREE.CylinderGeometry(0.018, 0.018, 0.012, 8), matBrass);
  pillowButton.position.set(pillowU * L.spreaderX - 0.022, evalSlingY(pillowU) + 0.116, 0);
  pillowButton.rotation.z = 0.42;
  slingOffset.add(pillowButton);

  const blanketGeo = makeCurvedPatch(0.46, 0.72, 0.026, 0.85, 0.45, { segX: 8, segY: 8, oval: 0.15 });
  const blanketMesh = markNamedPart(makeMesh('hammock_throw_blanket', blanketGeo, matBlanket));
  blanketMesh.position.set(-0.24 * L.spreaderX, evalSlingY(-0.24) + 0.075, 0.06);
  blanketMesh.rotation.set(Math.PI * 0.5 + 0.12, 0.08, -0.18);
  slingOffset.add(blanketMesh);
  blanketGeo.dispose();

  // Rear Hanging Canvas Gear Pocket (Back-3/4 Storytelling Detail)
  const pocketMesh = markNamedPart(makeMesh('hammock_rear_pocket', makeRoundedBox(0.24, 0.22, 0.055, 0.014, 2, 2.4), matLeather));
  pocketMesh.position.set(0.06, evalSlingY(0.06) + 0.02, -L.bedHalfW - 0.032);
  pocketMesh.rotation.x = 0.10;
  slingOffset.add(pocketMesh);
  const pocketFlap = makeMesh('hammock_pocket_flap', makeRoundedBox(0.25, 0.065, 0.062, 0.012, 1, 2.4), matBlanket);
  pocketFlap.position.set(0.06, evalSlingY(0.06) + 0.105, -L.bedHalfW - 0.036);
  slingOffset.add(pocketFlap);

  // --- Optional Overhead Arched Sun Canopy (Structure Knob 1) ---
  if (hasSunCanopy) {
    const canopyPath = [];
    const canopyStations = [];
    const makeArchProfile = (halfW, drop, thick) => {
      const pts = [];
      const segs = 6;
      for (let k = 0; k <= segs; k++) {
        const v = -1 + (k / segs) * 2;
        pts.push([-drop * v * v + thick * 0.5, v * halfW]);
      }
      for (let k = segs; k >= 0; k--) {
        const v = -1 + (k / segs) * 2;
        pts.push([-drop * v * v - thick * 0.5, v * halfW]);
      }
      return pts;
    };
    for (let i = 0; i <= 8; i++) {
      const t = i / 8;
      const u = -1 + t * 2;
      canopyPath.push([u * L.canopyHalfX, L.canopyPeakY - L.canopyDropY * u * u, 0]);
      canopyStations.push({ t, profile: makeArchProfile(0.56, 0.085, 0.018) });
    }
    const canopyGeo = makeLoftSurface(canopyPath, canopyStations, {
      tubularSeg: 14, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [0, 0, 1]
    });
    const canopyMesh = markNamedPart(makeMesh('hammock_sun_canopy', canopyGeo, matCanvas));
    animGroup.add(canopyMesh);
    canopyGeo.dispose();

    for (const sz of [-1, 1]) {
      const polePts = [];
      for (let i = 0; i <= 10; i++) {
        const u = -1 + (i / 10) * 2;
        const px = u * (L.hookX + 0.05);
        const py = L.canopyPeakY - 0.095 - (L.canopyPeakY - 0.095 - L.postTopY) * u * u;
        const pz = sz * (0.54 * (1 - 0.85 * u * u));
        polePts.push([px, py, pz]);
      }
      const archGeo = makeTaperedTube(polePts, 0.013, 14, 6, { capEnds: true });
      const archPole = makeMesh(`hammock_canopy_pole_${sz > 0 ? 'f' : 'b'}`, archGeo, matIron);
      animGroup.add(archPole);
      archGeo.dispose();
    }

    for (const sx of [-1, 1]) {
      const ribGeo = makeTaperedTube([
        [sx * L.canopyHalfX * 0.45, L.canopyPeakY - L.canopyDropY * 0.20 - 0.09, -0.54],
        [sx * L.canopyHalfX * 0.45, L.canopyPeakY - L.canopyDropY * 0.20 - 0.008, 0],
        [sx * L.canopyHalfX * 0.45, L.canopyPeakY - L.canopyDropY * 0.20 - 0.09, 0.54]
      ], 0.010, 8, 6, { capEnds: true });
      const rib = makeMesh(`hammock_canopy_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matLeather);
      animGroup.add(rib);
      ribGeo.dispose();
    }
  }

  // --- Optional Hanging Brass Camp Lantern (Structure Knob 2 + Night Focal) ---
  if (hasCampLantern) {
    const hookPtX = L.hookX + 0.20;
    const hookPtY = L.postTopY + 0.16;
    const armGeo = makeTaperedTube([
      [L.yokeX, L.yokeY + 0.02, 0.02],
      [L.hookX + 0.10, L.postTopY + 0.04, 0.10],
      [hookPtX, hookPtY, 0.16]
    ], 0.012, 10, 6, { capEnds: true });
    const armMesh = markNamedPart(makeMesh('hammock_lantern_arm', armGeo, matIron));
    animGroup.add(armMesh);
    armGeo.dispose();

    const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', animGroup, [hookPtX, hookPtY, 0.16], {
      role: 'lantern_sway',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-18, 18], z: [-18, 18] },
      idleMotion: { swayAmpDeg: 4, swayHz: 0.65 }
    }));

    const bail = makeMesh('hammock_lantern_bail', new THREE.TorusGeometry(0.032, 0.005, 6, 12), matBrass);
    bail.position.set(0, -0.028, 0);
    const hoodGeo = makeLatheProfile([[0, 0.02], [0.022, 0.018], [L.rLantern * 1.15, -0.024], [L.rLantern * 0.85, -0.032], [0, -0.032]], 12);
    const hood = makeMesh('hammock_lantern_hood', hoodGeo, matBrass);
    hood.position.set(0, -0.056, 0);
    const chimneyGeo = makeLatheProfile([[0.044, 0], [0.056, -0.065], [0.044, -0.130]], 12);
    const chimney = makeMesh('hammock_lantern_glass', chimneyGeo, matGlass, false);
    chimney.position.set(0, -0.082, 0);
    const mantle = makeMesh('hammock_lantern_mantle', new THREE.SphereGeometry(0.026, 8, 8), matGlow, false);
    mantle.position.set(0, -0.148, 0);
    const baseGeo = makeLatheProfile([[0, 0], [L.rLantern * 0.92, 0], [L.rLantern * 1.05, -0.042], [L.rLantern * 0.95, -0.052], [0, -0.052]], 12);
    const lanternBase = makeMesh('hammock_lantern_base', baseGeo, matBrass);
    lanternBase.position.set(0, -0.208, 0);
    lanternPivot.add(bail, hood, chimney, mantle, lanternBase);
    hoodGeo.dispose(); chimneyGeo.dispose(); baseGeo.dispose();
  }

  // --- Standard Sockets & Colliders ---
  addSocket('seat_point', slingOffset, [0, L.slingLocalBotY + 0.05, 0], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('slot_1', animGroup, [-L.trayX + 0.04, L.trayTopY, L.trayZ + 0.02], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, hasSunCanopy ? L.canopyPeakY + 0.02 : L.postTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, { name: 'col_hammock_stand', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(slingOffset, { name: 'col_hammock_sling', type: 'box', parentNode: slingOffset, layer: 'prop' });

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