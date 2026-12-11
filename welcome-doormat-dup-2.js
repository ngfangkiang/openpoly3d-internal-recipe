// Asset: welcome_doormat | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'welcome_doormat',
  name: 'Welcome Doormat',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['doormat', 'welcome', 'entryway', 'interior', 'rug', 'coir', 'porch', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center top surface of the coir mat for placing parcels, shoes, or entryway props',
    front_entry: 'Front threshold edge aligned to +Z for doorway snap placement'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_coir',
      options: ['classic_coir', 'coastal_navy', 'botanical_sage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    matWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.12,
      step: 0.04
    },
    hasCornerHardware: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBraidedTrim: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Coir Welcome Mat',
      values: { colorway: 'classic_coir', accentColor: '', matWidth: 0.86, hasCornerHardware: true, hasBraidedTrim: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Minimal Entry Mat',
      values: { colorway: 'coastal_navy', accentColor: '', matWidth: 0.68, hasCornerHardware: false, hasBraidedTrim: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Double-Door Mat',
      values: { colorway: 'botanical_sage', accentColor: '', matWidth: 1.12, hasCornerHardware: true, hasBraidedTrim: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Illuminated Porch Threshold',
      values: { colorway: 'coastal_navy', accentColor: '#FF9E2C', matWidth: 0.90, hasCornerHardware: true, hasBraidedTrim: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Artisan Braided Botanical Mat',
      values: { colorway: 'botanical_sage', accentColor: '#00E5FF', matWidth: 0.96, hasCornerHardware: false, hasBraidedTrim: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'entryway_shoe_bench',
    'ceramic_umbrella_stand',
    'wall_mounted_key_rack',
    'terracotta_porch_planter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_coir', 'coastal_navy', 'botanical_sage'], 'classic_coir');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const matWidth = clamp(options.matWidth, 0.68, 1.12, 0.86);
  const hasCornerHardware = options.hasCornerHardware !== undefined ? Boolean(options.hasCornerHardware) : true;
  const hasBraidedTrim = options.hasBraidedTrim !== undefined ? Boolean(options.hasBraidedTrim) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, matWidth, hasCornerHardware, hasBraidedTrim, nightMode, scale: scaleVal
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
    classic_coir: {
      coir: '#C59A62',
      rubber: '#343942',
      rope: '#9C6B3F',
      brass: '#D4A24C',
      ink: '#3A2618',
      glow: '#FF9E2C'
    },
    coastal_navy: {
      coir: '#D6B88D',
      rubber: '#263850',
      rope: '#E8DFCF',
      brass: '#B8C4D0',
      ink: '#1E324B',
      glow: '#00E5FF'
    },
    botanical_sage: {
      coir: '#BFA072',
      rubber: '#35483D',
      rope: '#6E8565',
      brass: '#D4A24C',
      ink: '#24382B',
      glow: '#FFE082'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_coir;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const matW = matWidth * S;
  const matD = Math.min(0.62 * S, Math.max(0.46 * S, matW * 0.62));
  const gripH = 0.014 * S;
  const trayBotY = 0.006 * S;
  const trayH = 0.030 * S;
  const trayTopY = trayBotY + trayH;
  const borderW = 0.068 * S;
  const recessD = 0.016 * S;
  const coirW = matW - borderW * 2 - 0.014 * S;
  const coirD = matD - borderW * 2 - 0.014 * S;
  const coirH = 0.024 * S;
  const coirBotY = trayTopY - recessD;
  const coirTopY = coirBotY + coirH;
  const rRivet = 0.0085 * S;
  const rRope = 0.0105 * S;
  const rKnot = 0.015 * S;
  const rLed = 0.010 * S;

  const L = strictLayout({
    S, matW, matD, gripH, trayBotY, trayH, trayTopY, borderW, recessD,
    coirW, coirD, coirH, coirBotY, coirTopY, rRivet, rRope, rKnot, rLed
  });

  const matCoir = makeMat('mat_doormat_coir', 'primary_surface', {
    color: pal.coir,
    roughness: 0.90,
    metalness: 0.0,
    microKind: 'woven_basket',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matRubber = makeMat('mat_doormat_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.84,
    metalness: 0.04,
    microKind: 'rubber'
  });
  const matRope = makeMat('mat_doormat_rope', 'cloth_accent', {
    color: pal.rope,
    roughness: 0.82,
    metalness: 0.02,
    microKind: 'woven_basket'
  });
  const matBrass = makeMat('mat_doormat_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGlow = makeMat('mat_doormat_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.12,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_coir;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_doormat_coir) matByName.mat_doormat_coir.color.set(p.coir);
    if (matByName.mat_doormat_rubber) matByName.mat_doormat_rubber.color.set(p.rubber);
    if (matByName.mat_doormat_rope) matByName.mat_doormat_rope.color.set(p.rope);
    if (matByName.mat_doormat_brass) matByName.mat_doormat_brass.color.set(p.brass);
    if (matByName.mat_doormat_glow) {
      matByName.mat_doormat_glow.color.set(gHex);
      setDayEmissive(matByName.mat_doormat_glow, gHex, 0.12);
      setNightEmissive(matByName.mat_doormat_glow, gHex, 1.45);
    }
  });

  const trayGeo = makeRecessedPanel(L.matW, L.trayH, L.matD, L.borderW, L.recessD, 0.008 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('doormat_rubber_tray', trayGeo, matRubber));
  trayMesh.position.set(0, L.trayBotY + L.trayH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const gripPadGeo = makeRoundedBox(L.matW * 0.24, L.gripH, L.matD * 0.22, 0.004 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pad = makeMesh(`doormat_grip_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, gripPadGeo, matRubber);
      pad.position.set(sx * (L.matW * 0.30), L.gripH * 0.5, sz * (L.matD * 0.28));
      animGroup.add(pad);
    }
  }
  gripPadGeo.dispose();

  const coirGeo = makeRoundedBox(L.coirW, L.coirH, L.coirD, 0.010 * S, 2, roleProfile.smoothness || 2.35);
  const coirMesh = markNamedPart(makeMesh('doormat_coir_pad', coirGeo, matCoir));
  coirMesh.position.set(0, L.coirBotY + L.coirH * 0.5, 0);
  animGroup.add(coirMesh);
  coirGeo.dispose();

  const innerFrameH = 0.012 * S;
  const innerFrameT = 0.012 * S;
  const innerFrameY = L.trayTopY + 0.002 * S;
  const innerRailFBGeo = makeRoundedBox(L.coirW + innerFrameT * 1.4, innerFrameH, innerFrameT, 0.004 * S, 1, 2.4);
  const innerRailLRGeo = makeRoundedBox(innerFrameT, innerFrameH, L.coirD - innerFrameT * 0.4, 0.004 * S, 1, 2.4);
  for (const sz of [-1, 1]) {
    const rail = makeMesh(`doormat_inner_trim_${sz > 0 ? 'f' : 'b'}`, innerRailFBGeo, matRope);
    rail.position.set(0, innerFrameY, sz * (L.coirD * 0.5 + innerFrameT * 0.55));
    animGroup.add(rail);
  }
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`doormat_inner_trim_${sx > 0 ? 'l' : 'r'}`, innerRailLRGeo, matRope);
    rail.position.set(sx * (L.coirW * 0.5 + innerFrameT * 0.55), innerFrameY, 0);
    animGroup.add(rail);
  }
  innerRailFBGeo.dispose();
  innerRailLRGeo.dispose();

  const ribW = L.matW * 0.16;
  const ribH = 0.010 * S;
  const ribD = 0.012 * S;
  const ribGeoFB = bakeConvexEdgeHighlight(makeRoundedBox(ribW, ribH, ribD, 0.003 * S, 1, 2.6));
  const ribXOffsets = [-L.matW * 0.24, 0, L.matW * 0.24];
  for (const sz of [-1, 1]) {
    const zTag = sz > 0 ? 'f' : 'b';
    for (const [idx, rx] of ribXOffsets.entries()) {
      const rib = makeMesh(`doormat_scraper_rib_${zTag}_${idx + 1}`, ribGeoFB, matRubber);
      rib.position.set(rx, L.trayTopY + 0.001 * S, sz * (L.matD * 0.5 - L.borderW * 0.46));
      animGroup.add(rib);
    }
  }
  ribGeoFB.dispose();

  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, ribH, L.matD * 0.22, 0.003 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const xTag = sx > 0 ? 'l' : 'r';
    for (const [idx, rz] of [-L.matD * 0.16, L.matD * 0.16].entries()) {
      const sRib = makeMesh(`doormat_side_rib_${xTag}_${idx + 1}`, sideRibGeo, matRubber);
      sRib.position.set(sx * (L.matW * 0.5 - L.borderW * 0.46), L.trayTopY + 0.001 * S, rz);
      animGroup.add(sRib);
    }
  }
  sideRibGeo.dispose();

  const ledBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.011 * S, 0.022 * S, 0.004 * S, 1, 2.6));
  const ledLensGeo = makeRoundedBox(0.030 * S, 0.008 * S, 0.011 * S, 0.003 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const xTag = sx > 0 ? 'l' : 'r';
    const lx = sx * (L.matW * 0.37);
    const lz = L.matD * 0.5 - L.borderW * 0.46;
    const bezel = markNamedPart(makeMesh(`doormat_led_bezel_${xTag}`, ledBezelGeo, matBrass));
    bezel.position.set(lx, L.trayTopY + 0.0015 * S, lz);
    const lens = makeMesh(`doormat_led_lens_${xTag}`, ledLensGeo, matGlow, false);
    lens.position.set(lx, L.trayTopY + 0.0055 * S, lz);
    animGroup.add(bezel, lens);
  }
  ledBezelGeo.dispose();
  ledLensGeo.dispose();

  const matWelcomeDecal = makeCanvasDecal('mat_doormat_welcome_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const padX = 24;
    const padY = 20;
    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(padX, padY, w - padX * 2, h - padY * 2);
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(padX + 12, padY + 12, w - (padX + 12) * 2, h - (padY + 12) * 2);

    ctx2d.fillStyle = pal.ink;
    for (const [cx, cy] of [[padX + 26, padY + 26], [w - padX - 26, padY + 26], [padX + 26, h - padY - 26], [w - padX - 26, h - padY - 26]]) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 6, 0, Math.PI * 2);
      ctx2d.fill();
    }

    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5 - 26, 62);
    ctx2d.lineTo(w * 0.5, 42);
    ctx2d.lineTo(w * 0.5 + 26, 62);
    ctx2d.lineTo(w * 0.5 + 18, 62);
    ctx2d.lineTo(w * 0.5 + 18, 80);
    ctx2d.lineTo(w * 0.5 - 18, 80);
    ctx2d.lineTo(w * 0.5 - 18, 62);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.font = 'bold 74px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WELCOME', w * 0.5, h * 0.58, w - 104);

    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.24, h * 0.78);
    ctx2d.lineTo(w * 0.76, h * 0.78);
    ctx2d.stroke();
  }, { width: 512, height: 256, roughness: 0.88, metalness: 0.0, alphaTest: 0.25 });

  mountSurfaceDecal('doormat_welcome_decal', coirMesh, matWelcomeDecal, [L.coirW * 0.86, L.coirD * 0.78], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (hasCornerHardware) {
    const cornerPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.060 * S, 0.010 * S, 0.060 * S, 0.006 * S, 1, 2.8));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const cx = sx * (L.matW * 0.5 - L.borderW * 0.44);
        const cz = sz * (L.matD * 0.5 - L.borderW * 0.44);
        const plate = markNamedPart(makeMesh(`doormat_corner_plate_${tag}`, cornerPlateGeo, matBrass));
        plate.position.set(cx, L.trayTopY + 0.001 * S, cz);
        const rivet = makeMesh(`doormat_corner_rivet_${tag}`, rivetGeo, matBrass);
        rivet.position.set(cx, L.trayTopY + 0.006 * S, cz);
        animGroup.add(plate, rivet);
      }
    }

    const frontBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.matW * 0.26, 0.011 * S, 0.022 * S, 0.004 * S, 1, 2.6));
    const frontBar = markNamedPart(makeMesh('doormat_front_brass_bar', frontBarGeo, matBrass));
    frontBar.position.set(0, L.trayTopY + 0.002 * S, L.matD * 0.5 - L.borderW * 0.20);
    animGroup.add(frontBar);
    for (const sx of [-1, 1]) {
      const bRivet = makeMesh(`doormat_bar_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      bRivet.position.set(sx * (L.matW * 0.10), L.trayTopY + 0.0075 * S, L.matD * 0.5 - L.borderW * 0.20);
      animGroup.add(bRivet);
    }
    cornerPlateGeo.dispose();
    frontBarGeo.dispose();
    rivetGeo.dispose();
  }

  if (hasBraidedTrim) {
    const rx = L.coirW * 0.5 + 0.006 * S;
    const rz = L.coirD * 0.5 + 0.006 * S;
    const ry = L.trayTopY + 0.005 * S;
    const ropeSegments = [
      ['doormat_rope_front', [[-rx, ry, rz], [0, ry + 0.002 * S, rz], [rx, ry, rz]]],
      ['doormat_rope_back', [[-rx, ry, -rz], [0, ry + 0.002 * S, -rz], [rx, ry, -rz]]],
      ['doormat_rope_left', [[rx, ry, -rz], [rx, ry + 0.002 * S, 0], [rx, ry, rz]]],
      ['doormat_rope_right', [[-rx, ry, -rz], [-rx, ry + 0.002 * S, 0], [-rx, ry, rz]]]
    ];
    for (const [rName, pts] of ropeSegments) {
      const ropeGeo = makeTaperedTube(pts, [L.rRope, L.rRope * 1.12, L.rRope], 12, 8, { capEnds: true });
      const ropeMesh = markNamedPart(makeMesh(rName, ropeGeo, matRope));
      animGroup.add(ropeMesh);
      ropeGeo.dispose();
    }

    const knotGeo = new THREE.TorusGeometry(L.rKnot, L.rRope * 0.68, 8, 12);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const knot = makeMesh(`doormat_rope_knot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, knotGeo, matRope);
        knot.rotation.x = Math.PI * 0.5;
        knot.position.set(sx * rx, ry + 0.003 * S, sz * rz);
        animGroup.add(knot);
      }
    }
    knotGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.coirTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, 0, L.matD * 0.5], [0, 0, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_doormat_body',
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